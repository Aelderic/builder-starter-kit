/*
 * FinalsPlanner scheduling logic: pure functions, no DOM, no dependencies.
 * Works in the browser (window.Planner) and in Node (require('./planner.js')).
 * See SPEC.md for the acceptance criteria (AC1–AC6) these functions satisfy.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Planner = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Study blocks are 1 hour and start at these local times (lunch and dinner breaks built in).
  var SLOT_HOURS = [9, 10, 11, 13, 14, 15, 16, 19, 20, 21];
  var MAX_PER_COURSE_PER_DAY = 3; // keeps days varied and helps spaced review (AC5)

  // ---------- dates (always local calendar dates, never UTC midnight) ----------
  function pad(n) { return String(n).padStart(2, '0'); }

  function parseDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    if (d.getFullYear() !== p[0] || d.getMonth() !== p[1] - 1 || d.getDate() !== p[2]) return null;
    return d;
  }

  function toISODate(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }

  function daysBetween(a, b) {
    var ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    var ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((ub - ua) / 86400000);
  }

  // ---------- validation (AC6) ----------
  function validate(exams, options) {
    var errors = [];
    var opts = options || {};
    var start = parseDate(opts.startDate);
    if (!start) errors.push('Choose a valid start date.');
    var cap = Number(opts.dailyCap);
    if (!Number.isInteger(cap) || cap < 1 || cap > SLOT_HOURS.length) {
      errors.push('Daily study hours must be a whole number from 1 to ' + SLOT_HOURS.length + '.');
    }
    if (!Array.isArray(exams) || exams.length === 0) errors.push('Add at least one exam.');
    (exams || []).forEach(function (e, i) {
      var name = e && String(e.course || '').trim();
      var label = name ? '"' + name + '"' : 'Exam ' + (i + 1);
      if (!name) errors.push('Exam ' + (i + 1) + ' needs a course name.');
      var d = parseDate(e && e.date);
      if (!d) errors.push(label + ' needs a valid exam date.');
      else if (start && daysBetween(start, d) < 1) {
        errors.push(label + ' is on or before your start date. Exams must be after ' + opts.startDate + '.');
      }
      if ([1, 2, 3].indexOf(Number(e && e.difficulty)) === -1) errors.push(label + ' needs a difficulty of 1, 2 or 3.');
    });
    return errors;
  }

  // Split the hour budget by difficulty weight (AC4). An exam never gets more than its own
  // window allows; hours it cannot use become free time instead of piling onto other courses.
  function allocateTargets(weights, limits, total) {
    var wsum = weights.reduce(function (s, w) { return s + w; }, 0);
    return weights.map(function (w, i) {
      return Math.min(limits[i], Math.floor(total * w / wsum + 1e-9));
    });
  }

  // ---------- scheduler (AC1, AC2, AC4, AC5) ----------
  function makePlan(examsIn, options) {
    var errors = validate(examsIn, options);
    if (errors.length) return { ok: false, errors: errors };

    var start = parseDate(options.startDate);
    var cap = Number(options.dailyCap);
    var exams = examsIn
      .map(function (e) {
        var date = parseDate(e.date);
        return {
          course: String(e.course).trim(),
          date: toISODate(date),
          dateObj: date,
          difficulty: Number(e.difficulty),
          window: daysBetween(start, date) // study days available before the exam
        };
      })
      .sort(function (a, b) { return a.dateObj - b.dateObj || b.difficulty - a.difficulty; });

    var lastExam = exams[exams.length - 1].dateObj;
    var totalDays = daysBetween(start, lastExam);
    var budget = totalDays * cap;

    // Target hours per course: weighted by difficulty (AC4), limited by its own window.
    var limits = exams.map(function (e) { return e.window * Math.min(cap, MAX_PER_COURSE_PER_DAY); });
    var targets = allocateTargets(exams.map(function (e) { return e.difficulty; }), limits, budget);
    exams.forEach(function (e, i) {
      e.target = Math.min(limits[i], Math.max(targets[i], e.window >= 2 ? 2 : 1));
      e.scheduled = 0;
      e.studyDays = 0;
    });

    var days = [];
    for (var k = 0; k < totalDays; k++) {
      var day = addDays(start, k);
      var today = exams.map(function () { return 0; });
      // Even pacing: today a course gets at most its remaining hours / days left (rounded up).
      var dayLimit = exams.map(function (e) {
        var daysLeft = daysBetween(day, e.dateObj);
        if (daysLeft < 1) return 0;
        if (e.studyDays === 0 && daysLeft >= 2) return 1; // AC5: first study day is 1 hour, so it comes back
        return Math.min(MAX_PER_COURSE_PER_DAY, Math.ceil((e.target - e.scheduled) / daysLeft));
      });
      var picks = [];
      for (var slot = 0; slot < cap; slot++) {
        var best = -1;
        var bestNeed = -Infinity;
        exams.forEach(function (e, i) {
          var daysLeft = daysBetween(day, e.dateObj);
          if (daysLeft < 1) return; // AC2: nothing on or after exam day
          if (e.scheduled >= e.target) return;
          if (today[i] >= dayLimit[i]) return;
          var need = (e.target - e.scheduled) / daysLeft - 0.25 * today[i];
          if (need > bestNeed + 1e-9) { bestNeed = need; best = i; }
        });
        if (best === -1) break; // nothing left to schedule today
        today[best] += 1;
        exams[best].scheduled += 1;
        picks.push(best);
      }
      exams.forEach(function (e, i) { if (today[i] > 0) e.studyDays += 1; });

      // Interleave courses within the day so the same course is not back-to-back when avoidable.
      picks = interleave(picks);
      var blocks = picks.map(function (i, s) {
        var h = SLOT_HOURS[s];
        return { course: exams[i].course, start: pad(h) + ':00', end: pad(h + 1) + ':00' };
      });
      days.push({ date: toISODate(day), blocks: blocks }); // AC1: at most `cap` blocks per day
    }

    return {
      ok: true,
      errors: [],
      startDate: toISODate(start),
      dailyCap: cap,
      days: days,
      exams: exams.map(function (e) {
        return { course: e.course, date: e.date, difficulty: e.difficulty, target: e.target, scheduled: e.scheduled, studyDays: e.studyDays };
      }),
      totalHours: exams.reduce(function (s, e) { return s + e.scheduled; }, 0)
    };
  }

  function interleave(picks) {
    var counts = {};
    picks.forEach(function (i) { counts[i] = (counts[i] || 0) + 1; });
    var out = [];
    var last = null;
    while (out.length < picks.length) {
      var keys = Object.keys(counts).filter(function (k) { return counts[k] > 0; });
      keys.sort(function (a, b) { return counts[b] - counts[a] || a - b; });
      var next = keys.find(function (k) { return String(k) !== String(last); });
      if (next === undefined) next = keys[0];
      out.push(Number(next));
      counts[next] -= 1;
      last = next;
    }
    return out;
  }

  // ---------- calendar export (AC3) ----------
  function icsEscape(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  }

  // RFC 5545: fold lines longer than 75 octets with CRLF + one space.
  function fold(line) {
    var enc = new TextEncoder();
    var out = '';
    var count = 0;
    for (var ch of line) {
      var len = enc.encode(ch).length;
      if (count + len > 75) { out += '\r\n '; count = 1; }
      out += ch;
      count += len;
    }
    return out;
  }

  function utcStamp(d) {
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
  }

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'course';
  }

  function toICS(plan, opts) {
    if (!plan || !plan.ok) throw new Error('Generate a valid plan first.');
    var stamp = utcStamp((opts && opts.now) || new Date());
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FinalsPlanner//EN',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Finals study plan'
    ];
    var counter = {};
    plan.days.forEach(function (day) {
      var ymd = day.date.replace(/-/g, '');
      day.blocks.forEach(function (b) {
        counter[b.course] = (counter[b.course] || 0) + 1;
        var total = plan.exams.filter(function (e) { return e.course === b.course; })[0].scheduled;
        lines.push(
          'BEGIN:VEVENT',
          'UID:fp-' + ymd + '-' + b.start.replace(':', '') + '-' + slug(b.course) + '@finalsplanner',
          'DTSTAMP:' + stamp,
          'DTSTART:' + ymd + 'T' + b.start.replace(':', '') + '00',
          'DTEND:' + ymd + 'T' + b.end.replace(':', '') + '00',
          'SUMMARY:' + icsEscape('Study: ' + b.course),
          'DESCRIPTION:' + icsEscape('FinalsPlanner block ' + counter[b.course] + ' of ' + total + ' for ' + b.course + '.'),
          'END:VEVENT'
        );
      });
    });
    plan.exams.forEach(function (e) {
      var d = parseDate(e.date);
      lines.push(
        'BEGIN:VEVENT',
        'UID:fp-exam-' + e.date.replace(/-/g, '') + '-' + slug(e.course) + '@finalsplanner',
        'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + e.date.replace(/-/g, ''),
        'DTEND;VALUE=DATE:' + toISODate(addDays(d, 1)).replace(/-/g, ''),
        'SUMMARY:' + icsEscape('EXAM: ' + e.course),
        'TRANSP:TRANSPARENT',
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  return {
    SLOT_HOURS: SLOT_HOURS,
    parseDate: parseDate,
    toISODate: toISODate,
    daysBetween: daysBetween,
    validate: validate,
    makePlan: makePlan,
    toICS: toICS
  };
});
