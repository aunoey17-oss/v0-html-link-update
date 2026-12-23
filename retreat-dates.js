/*
 * KinnSoul retreat dates: the single source for every retreat page.
 *
 * Edit dates here only. Dates use YYYY-MM-DD. A date range disappears from
 * the site automatically once its end date has passed. A retreat with no
 * upcoming dates shows its `toBeConfirmed` text instead.
 *
 * Pages mark where dates appear with:
 *   data-retreat="<retreat key>"  data-retreat-format="<format>"
 * Formats:
 *   lines   "26th – 28th March" (one per line, no year)
 *   year    "2027 · Provisional, subject to venue confirmation" (hidden when no dates)
 *   summary "26–28 March & 28–30 May 2027"
 *   next    "15 – 26 Nov 2027" (the next upcoming range)
 *   stack   every upcoming range, one per line
 *   list    "15 – 26 Nov 2027 · 15 – 26 Dec 2027 · …"
 *   window  "November 2027 – February 2028" (availability window)
 *   status  the retreat's status note
 */
window.KINNSOUL_RETREAT_DATES = {
  'north-devon': {
    name: 'North Devon',
    duration: '3 days / 2 nights',
    status: 'Provisional, subject to venue confirmation',
    toBeConfirmed: 'Dates to be confirmed',
    dates: [
      { start: '2027-03-26', end: '2027-03-28' },
      { start: '2027-05-28', end: '2027-05-30' }
    ]
  },

  cornwall: {
    name: 'Cornwall',
    duration: '3 days / 2 nights',
    status: '',
    toBeConfirmed: 'Dates to be confirmed',
    dates: []
  },

  'chiang-mai': {
    name: 'Chiang Mai',
    duration: '12 days / 11 nights',
    status: '',
    toBeConfirmed: 'Dates to be confirmed',
    dates: [
      { start: '2027-11-15', end: '2027-11-26' },
      { start: '2027-12-15', end: '2027-12-26' },
      { start: '2028-01-15', end: '2028-01-26' },
      { start: '2028-02-15', end: '2028-02-26' }
    ]
  },

  'chiang-mai-private': {
    name: 'Private & Bespoke Retreats, Chiang Mai',
    duration: 'Private 5–7 nights · Bespoke 7–12 nights',
    status: 'Subject to availability',
    toBeConfirmed: 'Dates to be confirmed',
    window: { start: '2027-11-01', end: '2028-02-29' }
  }
};

(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  function parse(iso) {
    var p = iso.split('-');
    return { y: +p[0], m: +p[1] - 1, d: +p[2] };
  }

  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function isUpcoming(range) {
    var e = parse(range.end);
    var endOfDay = new Date(e.y, e.m, e.d, 23, 59, 59);
    return endOfDay >= new Date();
  }

  function shortMonth(m) { return MONTHS[m].slice(0, 3); }

  function formatLine(r) {
    var s = parse(r.start), e = parse(r.end);
    if (s.m === e.m) return ordinal(s.d) + ' &ndash; ' + ordinal(e.d) + ' ' + MONTHS[s.m];
    return ordinal(s.d) + ' ' + MONTHS[s.m] + ' &ndash; ' + ordinal(e.d) + ' ' + MONTHS[e.m];
  }

  function formatShort(r) {
    var s = parse(r.start), e = parse(r.end);
    if (s.y !== e.y) return s.d + ' ' + shortMonth(s.m) + ' ' + s.y + ' &ndash; ' + e.d + ' ' + shortMonth(e.m) + ' ' + e.y;
    if (s.m !== e.m) return s.d + ' ' + shortMonth(s.m) + ' &ndash; ' + e.d + ' ' + shortMonth(e.m) + ' ' + e.y;
    return s.d + ' &ndash; ' + e.d + ' ' + shortMonth(s.m) + ' ' + e.y;
  }

  function formatSummary(ranges) {
    var years = uniqueYears(ranges);
    var sameYear = years.length === 1;
    var parts = ranges.map(function (r) {
      var s = parse(r.start), e = parse(r.end);
      var text = s.m === e.m
        ? s.d + '&ndash;' + e.d + ' ' + MONTHS[s.m]
        : s.d + ' ' + MONTHS[s.m] + ' &ndash; ' + e.d + ' ' + MONTHS[e.m];
      return sameYear ? text : text + ' ' + e.y;
    });
    var joined = parts.length > 1
      ? parts.slice(0, -1).join(', ') + ' &amp; ' + parts[parts.length - 1]
      : parts[0];
    return sameYear ? joined + ' ' + years[0] : joined;
  }

  function formatWindow(w) {
    var s = parse(w.start), e = parse(w.end);
    return MONTHS[s.m] + ' ' + s.y + ' &ndash; ' + MONTHS[e.m] + ' ' + e.y;
  }

  function uniqueYears(ranges) {
    var years = [];
    ranges.forEach(function (r) {
      var y = parse(r.end).y;
      if (years.indexOf(y) === -1) years.push(y);
    });
    return years;
  }

  function render(el) {
    var retreat = window.KINNSOUL_RETREAT_DATES[el.getAttribute('data-retreat')];
    if (!retreat) return;
    var format = el.getAttribute('data-retreat-format') || 'list';
    var upcoming = (retreat.dates || []).filter(isUpcoming);
    var tbc = retreat.toBeConfirmed;
    var html;

    switch (format) {
      case 'lines':
        html = upcoming.length ? upcoming.map(formatLine).join('<br>') : tbc;
        break;
      case 'year':
        if (!upcoming.length) { el.hidden = true; return; }
        html = uniqueYears(upcoming).join(' / ') + (retreat.status ? ' &middot; ' + retreat.status : '');
        break;
      case 'stack':
        html = upcoming.length ? upcoming.map(formatShort).join('<br>') : tbc;
        break;
      case 'summary':
        html = upcoming.length ? formatSummary(upcoming) : tbc;
        break;
      case 'next':
        html = upcoming.length ? formatShort(upcoming[0]) : tbc;
        break;
      case 'window':
        html = retreat.window ? formatWindow(retreat.window) : tbc;
        break;
      case 'status':
        if (!retreat.status) { el.hidden = true; return; }
        html = retreat.status;
        break;
      default:
        html = upcoming.length ? upcoming.map(formatShort).join(' &middot; ') : tbc;
    }
    el.innerHTML = html;
  }

  function renderAll() {
    document.querySelectorAll('[data-retreat]').forEach(render);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
