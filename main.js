/* ============================================================
   CareLink — application logic
   ============================================================ */

const P = (d, e = '') =>
    `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ${e}>${d}</svg>`;

const I = {
    chat: P('<path d="M20.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.4-4.9A7.5 7.5 0 1 1 20.5 11.5Z"/>'),
    home: P('<path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19Z"/><path d="M9.6 20.4v-6h4.8v6"/>'),
    pill: P('<rect x="3.2" y="8.4" width="17.6" height="7.2" rx="3.6"/><path d="M12 8.4v7.2"/>'),
    calendar: P('<rect x="3.5" y="5.2" width="17" height="15.3" rx="2.4"/><path d="M3.5 10h17M8.4 3.5v3.4M15.6 3.5v3.4"/>'),
    heart: P('<path d="M12 20s-7.4-4.6-7.4-9.6A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.4 2.7c0 5-7.4 9.6-7.4 9.6Z"/>'),
    pulse: P('<path d="M3 12.4h3.7l2-5.3 3 10.6 2.2-6.5 1.6 3.4H21"/>'),
    chart: P('<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16.5V13M12.4 16.5V8.5M16.8 16.5v-5.4"/>'),
    file: P('<path d="M13.6 3.5H7.4A1.9 1.9 0 0 0 5.5 5.4v13.2a1.9 1.9 0 0 0 1.9 1.9h9.2a1.9 1.9 0 0 0 1.9-1.9V8.2Z"/><path d="M13.4 3.6v4.5h4.9"/><path d="M8.8 13h6.4M8.8 16.4h4.2"/>'),
    car: P('<path d="M4.4 15.6h15.2M6.6 15.6v2.2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4.3l2-4.6a2 2 0 0 1 1.8-1.2h8.4a2 2 0 0 1 1.8 1.2l2 4.6v4.3a1 1 0 0 1-1 1h-.6a1 1 0 0 1-1-1v-2.2"/><path d="M7.4 12.4h.02M16.6 12.4h.02"/>'),
    user: P('<circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 20.2a7.4 7.4 0 0 1 14.4 0"/>'),
    cog: P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.5 1.5 0 0 0 .3 1.6 1.8 1.8 0 1 1-2.5 2.5 1.5 1.5 0 0 0-2.6 1v.3a1.8 1.8 0 1 1-3.6 0 1.5 1.5 0 0 0-2.6-1 1.8 1.8 0 1 1-2.5-2.5 1.5 1.5 0 0 0-1-2.6h-.3a1.8 1.8 0 1 1 0-3.6 1.5 1.5 0 0 0 1-2.6 1.8 1.8 0 1 1 2.5-2.5 1.5 1.5 0 0 0 2.6-1v-.3a1.8 1.8 0 1 1 3.6 0 1.5 1.5 0 0 0 2.6 1 1.8 1.8 0 1 1 2.5 2.5 1.5 1.5 0 0 0 1 2.6h.3a1.8 1.8 0 1 1 0 3.6 1.5 1.5 0 0 0-1.3.9Z"/>'),
    send: P('<path d="M20.4 3.6 3.9 10.2a.6.6 0 0 0 .05 1.13l6.35 2.1 2.1 6.35a.6.6 0 0 0 1.13.05Z"/><path d="M20.4 3.6 10.3 13.4"/>'),
    mic: P('<rect x="9.4" y="3.4" width="5.2" height="10.4" rx="2.6"/><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0"/><path d="M12 17.6v3"/>'),
    book: P('<path d="M4.6 4.6A1.6 1.6 0 0 1 6.2 3h12.2v18H6.2a1.6 1.6 0 0 1-1.6-1.6Z"/><path d="M4.6 17.2h13.8"/>'),
    alert: P('<path d="M12 4.4 2.9 19.6h18.2Z"/><path d="M12 10v3.6M12 16.6h.02"/>'),
    phone: P('<path d="M20.5 16.9v2.6a1.7 1.7 0 0 1-1.9 1.7 17 17 0 0 1-7.4-2.6 16.7 16.7 0 0 1-5.2-5.2A17 17 0 0 1 3.4 5.9 1.7 1.7 0 0 1 5.1 4h2.6a1.7 1.7 0 0 1 1.7 1.5c.1.9.3 1.7.6 2.5a1.7 1.7 0 0 1-.4 1.8l-1.1 1.1a13.6 13.6 0 0 0 5.1 5.1l1.1-1.1a1.7 1.7 0 0 1 1.8-.4c.8.3 1.6.5 2.5.6a1.7 1.7 0 0 1 1.5 1.8Z"/>'),
    clock: P('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 1.7"/>'),
    check: P('<path d="M5 12.8 9.6 17.4 19 8"/>'),
    right: P('<path d="M5.4 12h13.2M13 6.4 18.6 12 13 17.6"/>'),
    left: P('<path d="M18.6 12H5.4M11 17.6 5.4 12 11 6.4"/>'),
    plus: P('<path d="M12 5.4v13.2M5.4 12h13.2"/>'),
    close: P('<path d="M6.6 6.6 17.4 17.4M17.4 6.6 6.6 17.4"/>'),
    spark: P('<path d="M12 3.4 13.8 9l5.6 1.8-5.6 1.8L12 18.2l-1.8-5.6L4.6 10.8 10.2 9Z"/>'),
    shield: P('<path d="M12 3.4 5 6.2v5c0 4.3 3 7.5 7 9.4 4-1.9 7-5.1 7-9.4v-5Z"/><path d="M9.4 11.9 11.3 14l3.4-3.7"/>'),
    down: P('<path d="M12 4.6v11.8M6.8 11.4 12 16.6l5.2-5.2"/><path d="M4.6 19.4h14.8"/>'),
    chev: P('<path d="M8.4 5.4 15 12l-6.6 6.6"/>'),
    users: P('<circle cx="9.4" cy="8.2" r="3.2"/><path d="M3.6 19.6a5.9 5.9 0 0 1 11.6 0"/><path d="M16.2 5.2a3.2 3.2 0 0 1 0 6.1M17.4 14.4a5.9 5.9 0 0 1 3 5.2"/>'),
    star: P('<path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8Z"/>'),
    dots: P('<circle cx="5.4" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.6" cy="12" r="1.2"/>'),
    watch: P('<rect x="7" y="7" width="10" height="10" rx="2.6"/><path d="M9.2 7 9.6 3.6h4.8L14.8 7M9.2 17l.4 3.4h4.8l.4-3.4"/>'),
    info: P('<circle cx="12" cy="12" r="8.4"/><path d="M12 11.2v5M12 8.2h.02"/>')
};

/* ---------- Utilities ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const store = {
    get(k, d) { try { const v = localStorage.getItem('cl.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('cl.' + k, JSON.stringify(v)); } catch { } }
};

function md(src) {
    return String(src).trim().split(/\n{2,}/).map((b) => {
        b = b.trim();
        if (b.startsWith('- ')) return `<ul>${b.split('\n').map((l) => `<li>${inline(l.replace(/^-\s*/, ''))}</li>`).join('')}</ul>`;
        if (b.startsWith('_') && b.endsWith('_')) return `<em>${inline(b.slice(1, -1))}</em>`;
        return `<p>${inline(b)}</p>`;
    }).join('');
}
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/* ---------- State ---------- */
const state = {
    mode: 'patient',
    day: 3,          // actual recovery day — never changed by browsing the plan
    viewDay: 3,      // the day the plan screen is currently showing
    patient: { name: 'Andrew Mitchell', first: 'Andrew', initials: 'AM', age: 68, id: 'PT-8924A', condition: 'Post-cardiac arrest', hospital: 'Cardiac Care Associates' },
    caregiver: { name: 'Sarah Mitchell', rel: 'Daughter' },

    tasks: [
        { id: 't1', title: 'Morning medications', sub: 'Aspirin · Metoprolol', when: '8:00 AM', done: true },
        { id: 't2', title: 'Ten-minute walk indoors', sub: 'Keep heart rate under 90', when: 'Afternoon', done: false },
        { id: 't3', title: 'Log your weight', sub: 'Before breakfast, same scale', when: 'Morning', done: false },
        { id: 't4', title: 'Evening medications', sub: 'Lisinopril · Metoprolol', when: '8:00 PM', done: false },
        { id: 't5', title: 'Confirm Thursday cardiology visit', sub: 'Dr. Sarah Smith · 11:30 AM', when: 'Today', done: false }
    ],
    meds: [
        { id: 'm1', name: 'Lisinopril', dose: '10 mg', sched: 'Once daily · 8:00 PM', taken: false, remind: true, stock: 5, why: 'Relaxes your blood vessels so your heart works against less resistance.', watch: 'A dry cough or lightheadedness on standing is common early on.' },
        { id: 'm2', name: 'Aspirin', dose: '81 mg', sched: 'Once daily · 8:00 AM', taken: true, remind: true, stock: 45, why: 'Stops platelets clumping, lowering the chance of another clot.', watch: 'Report unusual bruising or black stools.' },
        { id: 'm3', name: 'Metoprolol', dose: '25 mg', sched: 'Twice daily · 8:00 AM & 8:00 PM', taken: true, remind: true, stock: 12, why: 'Slows your heart so it needs less oxygen. It is why your resting rate sits near 72.', watch: 'Never stop this one suddenly.' },
        { id: 'm4', name: 'Atorvastatin', dose: '40 mg', sched: 'Once daily · bedtime', taken: false, remind: false, stock: 28, why: 'Lowers LDL and stabilises existing plaque.', watch: 'Report new muscle aches, especially in the thighs.' }
    ],
    appts: [
        { id: 'a1', doctor: 'Dr. Sarah Smith', spec: 'Cardiology', when: 'Thu, Sept 3 · 11:30 AM', kind: 'In person', place: 'Main Campus, Suite 402', prep: ['Every pill bottle, including vitamins', 'Your home blood pressure readings', 'Three written questions'] },
        { id: 'a2', doctor: 'Dr. Alan Chen', spec: 'Pulmonology', when: 'Tue, Sept 8 · 2:00 PM', kind: 'Video visit', place: 'Link sent 15 min before', prep: ['Test your camera the day before', 'Have your watch nearby'] }
    ],
    past: [
        { id: 'p1', doctor: 'Dr. Emerson', spec: 'Emergency & Critical Care', when: 'Aug 24, 2026', kind: 'Discharge', notes: 'Stabilised after out-of-hospital cardiac arrest. Ejection fraction 45%. Discharged on ACE inhibitor, beta blocker, antiplatelet and statin. Cardiac rehab referral placed.', docs: ['Discharge summary', 'ECG report', 'Echocardiogram'] },
        { id: 'p2', doctor: 'Dr. Sarah Smith', spec: 'Cardiology', when: 'Jul 15, 2026', kind: 'Routine review', notes: 'Hypertension follow-up. BP 130/85. Advised sodium reduction.', docs: ['Lipid panel'] }
    ],

    vitals: {
        groups: [
            { title: 'Cardiac', items: [
                { k: 'Resting heart rate', v: '72', u: 'bpm', t: 'good', n: '4 lower than yesterday' },
                { k: 'Blood pressure', v: '118/76', u: 'mmHg', t: 'good', n: 'In target range' },
                { k: 'Heart rate variability', v: '42', u: 'ms', t: 'good', n: 'Recovering' },
                { k: 'Blood oxygen', v: '98', u: '%', t: 'good', n: 'Normal' }
            ] },
            { title: 'Rest', items: [
                { k: 'Time asleep', v: '6h 40m', u: '', t: 'good', n: '+35 min' },
                { k: 'Deep sleep', v: '1h 45m', u: '', t: 'flat', n: 'Steady' },
                { k: 'Respiratory rate', v: '14', u: 'br/min', t: 'good', n: 'Normal' },
                { k: 'Stress index', v: 'Low', u: '', t: 'good', n: 'Improved' }
            ] },
            { title: 'Activity & body', items: [
                { k: 'Steps', v: '2,140', u: '', t: 'good', n: 'Target 2,000' },
                { k: 'Active minutes', v: '18', u: 'min', t: 'good', n: 'Within limit' },
                { k: 'Weight', v: '174.2', u: 'lb', t: 'good', n: 'No fluid gain' },
                { k: 'Hydration', v: '48', u: 'fl oz', t: 'warn', n: 'Aim for 60' }
            ] }
        ]
    },

    plan: {
        1: [{ block: 'Morning', title: 'Discharged from hospital', desc: 'Sent home on four medicines with strict rest instructions.' }],
        2: [{ block: 'All day', title: 'Complete rest', desc: 'Bed and chair only. No stairs.' }],
        3: [
            { block: 'Morning', title: 'Medicines and weight check', desc: 'Take the 8 AM pair, then weigh before breakfast.' },
            { block: 'Afternoon', title: 'Ten minutes of indoor walking', desc: 'Flat ground. Stop above 90 bpm.' },
            { block: 'Evening', title: 'Rest and breathing', desc: 'No exertion after 6 PM.' }
        ],
        4: [
            { block: 'Morning', title: 'Nurse video check-in', desc: 'Ten minutes at 10:00 AM. Wear your watch.' },
            { block: 'Afternoon', title: 'Walking rises to 15 minutes', desc: 'Split into two blocks if easier.' }
        ],
        5: [{ block: 'All day', title: 'Sodium tracking', desc: 'Log every meal so we can find where the salt is hiding.' }],
        6: [{ block: 'Morning', title: 'Cardiac rehab intake call', desc: 'Twelve-week supervised programme. The highest-value item on this plan.' }],
        7: [{ block: 'All day', title: 'Week one review', desc: 'CareLink sends Dr. Smith a summary of adherence, vitals and symptoms.' }]
    },

    /* conversation memory — later answers reference earlier ones */
    seen: new Set(),
    turns: 0,
    questions: [],
    flags: { reminder: false, ride: false, refill: false, rehab: false, rebooked: false }
};

/* ---------- Theme ---------- */
function applyTheme(v) {
    const sys = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = v === 'system' ? sys : v;
    store.set('theme', v);
}
const applySize = (v) => { document.documentElement.dataset.size = v; store.set('size', v); };
let themePref = store.get('theme', 'system');
applyTheme(themePref);
applySize(store.get('size', 'md'));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (themePref === 'system') applyTheme('system'); });

/* ---------- Reveal — must run after EVERY render, not only navigation ---------- */
const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -6% 0px' });

function reveal() {
    requestAnimationFrame(() => {
        $$('.reveal:not(.in)').forEach((el, i) => {
            el.style.transitionDelay = Math.min(i * 40, 240) + 'ms';
            io.observe(el);
            setTimeout(() => el.classList.add('in'), 1000); // failsafe: never leave content invisible
        });
    });
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg, icon = 'check') {
    $('#toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast'; el.id = 'toast';
    el.innerHTML = `${I[icon]}<span>${esc(msg)}</span>`;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), 3400);
}

/* ---------- Layers ---------- */
function layer(html, opts = {}) {
    const v = document.createElement('div');
    v.className = 'veil' + (opts.center ? ' veil--center' : '');
    v.innerHTML = html;
    v.addEventListener('click', (e) => { if (e.target === v || e.target.closest('[data-close]')) v.remove(); });
    $('#layers').appendChild(v);
    return v;
}

/* ---------- Navigation ---------- */
const NAV = [
    { id: 's-chat', label: 'Chat', icon: 'chat', tab: true },
    { id: 's-today', label: 'Today', icon: 'home', tab: true },
    { id: 's-meds', label: 'Meds', icon: 'pill', tab: true },
    { id: 's-appts', label: 'Visits', icon: 'calendar', tab: true },
    { id: 's-vitals', label: 'Vitals', icon: 'pulse', tab: false, group: 'Monitoring' },
    { id: 's-timeline', label: 'Recovery plan', icon: 'chart', tab: false },
    { id: 's-reports', label: 'Results', icon: 'file', tab: false },
    { id: 's-transport', label: 'Rides', icon: 'car', tab: false, group: 'Support' },
    { id: 's-profile', label: 'Profile', icon: 'user', tab: false }
];

let current = 's-welcome';

function go(id) {
    if (id !== 's-vitals') stopWatch();
    current = id;
    $$('.screen').forEach((s) => { s.hidden = s.id !== id; });
    $('#app').dataset.chrome = id === 's-welcome' ? 'off' : 'on';
    $$('[data-nav]').forEach((b) => b.setAttribute('aria-current', b.dataset.nav === id ? 'page' : 'false'));
    ({ 's-today': renderToday, 's-meds': renderMeds, 's-appts': renderAppts, 's-vitals': renderVitals,
       's-timeline': renderTimeline, 's-reports': renderReports, 's-transport': renderTransport,
       's-profile': renderProfile }[id] || (() => { }))();
    if (id === 's-chat') { scrollThread(); if (innerWidth > 900) $('#composer').focus({ preventScroll: true }); }
    reveal();
}
window.go = go;

/* Ask from anywhere — always lands in chat first */
function ask(text) {
    const wasElsewhere = current !== 's-chat';
    if (wasElsewhere) go('s-chat');
    setTimeout(() => send(text), wasElsewhere ? 220 : 0);
}

function buildNav() {
    $('#rail-nav').innerHTML = NAV.map((n) =>
        `${n.group ? `<div class="rail__group">${n.group}</div>` : ''}
     <button class="navitem" data-nav="${n.id}">${I[n.icon]}<span>${n.label}</span><span class="tally hidden" data-tally="${n.id}"></span></button>`
    ).join('');
    $('#tabbar').innerHTML = NAV.filter((n) => n.tab).map((n) =>
        `<button class="tab" data-nav="${n.id}">${I[n.icon]}<span>${n.label}</span><span class="tally hidden" data-tally-m="${n.id}"></span></button>`
    ).join('') + `<button class="tab" data-open="more">${I.dots}<span>More</span></button>`;
    $$('[data-nav]').forEach((b) => b.addEventListener('click', () => go(b.dataset.nav)));
    syncBadges();
}

function syncBadges() {
    const due = state.meds.filter((m) => !m.taken).length;
    $('#rail-due').textContent = due;
    $('#rail-day').textContent = 'Day ' + state.day;
    $$('[data-tally="s-meds"], [data-tally-m="s-meds"]').forEach((el) => {
        el.textContent = due; el.classList.toggle('hidden', due === 0);
    });
}

/* ============================================================
   Chat engine
   ============================================================ */

const thread = () => $('#thread');
const stamp = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const saw = (id) => state.seen.has(id);
const addQ = (q) => { if (!state.questions.includes(q)) state.questions.push(q); };

/* ---------- Attachment cards ---------- */
const att = {
    shell: (icon, title, badge, body, foot, cls = '') => `
    <div class="att ${cls}">
      <div class="att__top"><span class="mark mark--sm">${I[icon]}</span><h4>${title}</h4>${badge || ''}</div>
      ${body ? `<div class="att__body">${body}</div>` : ''}
      ${foot ? `<div class="att__foot">${foot}</div>` : ''}
    </div>`,
    row: (k, v, tone) => `<div class="att__row"><span class="k">${k}</span><span class="v"${tone ? ` style="color:var(--${tone})"` : ''}>${v}</span></div>`,
    list: (items) => `<ul>${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`,

    triage: () => att.shell('alert', 'Call 911 if any of these', '<span class="badge badge--urgent">Now</span>',
        att.list([
            'Chest pressure lasting more than a few minutes',
            'Breathless at rest, or waking up gasping',
            'Fainting or repeated near-fainting',
            'Weakness on one side, slurred speech, drooping face'
        ]),
        `<button class="btn btn--urgent btn--sm" data-act="call911">${I.phone} Call 911</button>
     <button class="btn btn--ghost btn--sm" data-act="nurse">Nurse line</button>
     <button class="btn btn--ghost btn--sm" data-say="None of those, but I feel off">None of those</button>`,
        'att--urgent'),

    med: (m) => att.shell('pill', `${m.name} ${m.dose}`,
        `<span class="badge ${m.stock <= 7 ? 'badge--urgent' : 'badge--mute'}">${m.stock} left</span>`,
        att.row('Schedule', m.sched) + att.row('Today', m.taken ? 'Taken' : 'Not yet', m.taken ? 'ok' : 'warn'),
        `<button class="btn btn--primary btn--sm" data-act="take" data-id="${m.id}"${m.taken ? ' disabled' : ''}>${m.taken ? 'Taken' : 'Mark as taken'}</button>
     <button class="btn btn--ghost btn--sm" data-say="Refill my ${m.name}">Refill</button>`),

    slots: () => att.shell('calendar', 'Open cardiology slots', '<span class="badge badge--brand">Live</span>',
        `<div class="slotgrid">${[['Fri, Sept 4', '9:00 AM · in person'], ['Fri, Sept 4', '3:30 PM · video'], ['Mon, Sept 7', '10:15 AM · in person']]
            .map(([d, t]) => `<button class="slot" data-act="pick" data-slot="${d} · ${t}"><b>${d}</b><span>${t}</span></button>`).join('')}</div>`),

    ride: () => att.shell('car', 'Medical transport', '<span class="badge badge--ok">No cost</span>',
        `<div class="mapfaux"></div>` + att.row('Pick-up', 'Home · 10:45 AM') + att.row('Drop-off', 'Main Campus, Suite 402'),
        `<button class="btn btn--primary btn--sm" data-act="confirm-ride">Confirm</button>
     <button class="btn btn--ghost btn--sm" data-say="Change my ride pick-up time">Change time</button>
     <button class="btn btn--ghost btn--sm" data-say="I need wheelchair access">Wheelchair</button>`),

    ticket: () => att.shell('shield', 'Sent to your care team', '<span class="badge badge--info">Ticket 842-A</span>',
        att.row('Routed to', 'Dr. Smith · triage') + att.row('Attached', 'Vitals, medication log, this thread') + att.row('Reply by', 'One working day'),
        `<button class="btn btn--ghost btn--sm" data-act="urgent-ticket">This cannot wait</button>`),

    vitals: () => att.shell('pulse', 'Last 24 hours', '<span class="badge badge--ok">Stable</span>',
        att.row('Resting HR', '72 bpm · down 4', 'ok') + att.row('Blood pressure', '118/76', 'ok') + att.row('Weight', 'No change', 'ok'),
        `<button class="btn btn--ghost btn--sm" data-act="goto" data-to="s-vitals">Open Vitals ${I.right}</button>`),

    adherence: () => att.shell('users', "Andrew's week", '<span class="badge badge--warn">1 gap</span>',
        att.row('Doses taken', '17 of 19') + att.row('Missed', 'Sept 1 · evening Lisinopril', 'warn') + att.row('Symptoms logged', 'None', 'ok'),
        `<button class="btn btn--ghost btn--sm" data-act="goto" data-to="s-meds">Medication log ${I.right}</button>`),

    refill: (m) => att.shell('pill', 'Refill sent', '<span class="badge badge--ok">Confirmed</span>',
        att.row('Medication', `${m.name} ${m.dose}`) + att.row('Pharmacy', 'CVS · Elm Street') + att.row('Ready', 'Tomorrow before noon')),

    questions: () => att.shell('book', 'Your questions for Thursday', `<span class="badge badge--brand">${state.questions.length}</span>`,
        att.list(state.questions),
        `<button class="btn btn--ghost btn--sm" data-say="Print my questions">Send to my phone</button>`),

    checklist: (title, items, badge) => att.shell('check', title, badge || '', att.list(items))
};

/* ---------- Suggestion chips ---------- */
const CHIPS = {
    patient: ["What's my plan today?", "I've missed a dose", 'What can I eat?', 'When can I drive?'],
    caregiver: ['How is Andrew doing?', 'What should I watch for?', 'Did he take his medicines?', 'How do I help without nagging?']
};

/* ---------- Intents ----------
   Short answers. Cards carry the detail. Later turns reference earlier ones. */
const INTENTS = [
    {
        id: 'emergency', re: /\b(911|ambulance|emergency|can'?t breathe|cannot breathe|collapsed|unconscious|passed out|i have called)\b/i,
        reply: () => ({
            text: `**Call 911 now.** Do not drive, and do not let anyone drive you.\n\nUnlock the front door and sit down. I am alerting ${state.caregiver.name} and sending your medication list to the paramedics.`,
            att: att.triage(), chips: ['I have called', 'Show my medication list']
        })
    },
    {
        id: 'redflag', re: /\b(chest (pain|pressure|tight\w*)|short(ness)? of breath|breathless|dizzy|dizziness|faint|palpitation|swelling|swollen|ankle|racing heart|irregular|cold sweat)\b/i,
        reply: () => ({
            text: `Read this list before anything else. You are on day ${state.day} after a cardiac arrest, so one true line means 911, not a chat message.`,
            att: att.triage(), chips: ['None of those, but I feel off', 'Call the nurse line', 'Log this for Dr. Smith']
        })
    },
    {
        id: 'offkey', re: /\b(none of those|feel off|feel weird|not myself|tired|fatigue|exhaust|weak|drained|how long (does|will) (this|it))\b/i,
        reply: () => ({
            text: `Logged with a timestamp and today's readings, so Dr. Smith sees a pattern rather than one complaint.\n\nFlat and tired on day ${state.day} is expected — that is largely the Metoprolol${saw('activity') ? `, and it is also why I capped your walk at ten minutes` : ''}.`,
            att: att.vitals(), chips: ['Is my heart rate too low?', 'How long does this last?', 'Message Dr. Smith']
        })
    },
    {
        id: 'plan', re: /\b(care plan|what should i do|my plan|today|plan for|instructions|schedule)\b/i,
        reply: () => state.mode === 'caregiver'
            ? {
                text: `Day ${state.day}, in order. The 8 PM pair is the part that matters.`,
                att: att.checklist(`Day ${state.day}`, state.plan[state.day].map((p) => `**${p.block}** — ${p.title}`)),
                chips: ['What should I watch for?', 'Did he take his medicines?', 'What if he refuses to rest?']
            }
            : {
                text: `Three things today. Nothing else is required of you.${state.flags.reminder ? '\n\nYour 8 PM reminder is already set.' : ''}`,
                att: att.checklist(`Day ${state.day}`, state.plan[state.day].map((p) => `**${p.block}** — ${p.title}. ${p.desc}`)),
                chips: ['Why does walking help?', 'What can I eat?', state.flags.reminder ? 'How am I doing?' : 'Remind me at 8 PM']
            }
    },
    {
        id: 'missed', re: /\b(miss(ed|ing)?|forg(ot|et|etting)|skip|didn'?t take|late dose|double)\b/i,
        reply: () => ({
            text: `Common in the first fortnight. The rule is simple:\n\n- Less than halfway to your next dose — take it now.\n- More than halfway — skip it.\n- Never double up, especially Metoprolol.\n\nOne miss changes nothing. A pattern does, which is why I track it.`,
            att: att.med(state.meds[0]),
            chips: [state.flags.reminder ? 'Make the reminder louder' : 'Set a reminder for 8 PM', 'I keep forgetting the evening one', 'How is my adherence so far?']
        })
    },
    {
        id: 'adherence-self', re: /\b(adherence|how many doses|my record|streak|so far)\b/i,
        reply: () => ({
            text: `17 of 19 doses since discharge. The one gap was Sept 1, evening Lisinopril.\n\nThat is a good record for week one, and the first fortnight is the part that predicts the year.`,
            att: att.adherence(), chips: ['Set a reminder for 8 PM', 'Why does Lisinopril matter most?', "What's next today?"]
        })
    },
    {
        id: 'sideeffect', re: /\b(side effect|cough|muscle|ache\w*|makes me|reaction|allerg)\b/i,
        reply: (t) => /cough/i.test(t) ? {
            text: `That is the Lisinopril. A dry cough affects about one in ten people on it, and it is harmless but persistent.\n\nThere is a direct swap — an ARB — that does the same job without the cough. Dr. Smith can make that change on Thursday.`,
            att: (addQ('Can I switch off Lisinopril because of the cough?'), att.questions()),
            chips: ['Add it to my questions', 'What is an ARB?', 'Should I stop taking it meanwhile?']
        } : {
            text: `Each of your four has a signature:\n\n- **Lisinopril** — dry cough, lightheadedness\n- **Metoprolol** — tiredness, cold hands, vivid dreams\n- **Atorvastatin** — thigh muscle aches\n- **Aspirin** — stomach upset, bruising\n\nNone is a reason to stop on your own.`,
            chips: ['It is the cough', 'My legs ache', 'Send this to Dr. Smith']
        }
    },
    {
        id: 'stopmeanwhile', re: /\b(stop taking|should i stop|quit taking|meanwhile)\b/i,
        reply: () => ({
            text: `No. Keep taking it until Dr. Smith swaps it.\n\nStopping an ACE inhibitor unsupervised lets your blood pressure climb back against a heart that is still healing. The cough is annoying; the gap is not worth it.`,
            chips: ['Add it to my questions', 'When is Thursday exactly?', 'What else should I ask?']
        })
    },
    {
        id: 'meds', re: /\b(lisinopril|metoprolol|aspirin|atorvastatin|statin|medicine|medication|pill|dose|drug|tablet)\b/i,
        reply: (t) => {
            const m = state.meds.find((x) => t.toLowerCase().includes(x.name.toLowerCase())) || state.meds[0];
            return {
                text: `**${m.name} ${m.dose}** — ${m.sched}.\n\n${m.why}\n\n_${m.watch}_`,
                att: att.med(m),
                chips: m.stock <= 7 ? [`Refill my ${m.name}`, 'What if I miss it?', 'Show all four'] : ['What if I miss it?', 'Any side effects?', 'Show all four']
            };
        }
    },
    {
        id: 'allmeds', re: /\b(all four|show all|every medicine|full list|medication list)\b/i,
        reply: () => ({
            text: `Four medicines, four different jobs.`,
            att: att.checklist('Your regimen', state.meds.map((m) => `**${m.name} ${m.dose}** — ${m.why}`)),
            chips: ['Which one matters most?', 'Refill my Lisinopril', 'What if I miss one?']
        })
    },
    {
        id: 'mostimportant', re: /\b(matters most|most important|which one)\b/i,
        reply: () => ({
            text: `Metoprolol, narrowly — because stopping it suddenly is the one that can cause immediate harm.\n\nBut the honest answer is that they work as a set. Missing any one consistently undoes part of the others.`,
            chips: ['Set a reminder for 8 PM', 'How is my adherence so far?', "What's next today?"]
        })
    },
    {
        id: 'refill', re: /\b(refill|run(ning)? out|pharmacy|prescription|reorder)\b/i,
        reply: (t) => {
            const m = state.meds.find((x) => t.toLowerCase().includes(x.name.toLowerCase())) || state.meds.slice().sort((a, b) => a.stock - b.stock)[0];
            state.flags.refill = true;
            return {
                text: `${m.name} — ${m.stock} left, so about ${m.stock} days.\n\nSent to CVS Elm Street and flagged post-discharge, which moves it up their queue. I requested the 90-day fill: same copay as 30 days on your plan.`,
                att: att.refill(m),
                chips: ['Refill everything else', 'Can it be delivered?', 'What will it cost?']
            };
        }
    },
    {
        id: 'refill-all', re: /\b(everything else|refill all|refill everything|the others)\b/i,
        reply: () => {
            state.meds.forEach((m) => { m.stock = 90; });
            return {
                text: `All four synced to a single 90-day cycle, refilling on the same date. One pharmacy trip instead of four.`,
                att: att.checklist('Next refill', ['All four medicines · Dec 1', 'Delivery included, no charge'], '<span class="badge badge--ok">Set</span>'),
                chips: ['Can it be delivered?', "What's next today?"]
            };
        }
    },
    {
        id: 'delivery', re: /\b(deliver\w*|bring it|drop off)\b/i,
        reply: () => ({
            text: `Yes, and it is free. You should not be driving for at least four weeks anyway, which is the same reason your appointment ride is already booked.`,
            chips: ['When can I drive?', 'Confirm my ride', "What's next today?"]
        })
    },
    {
        id: 'reminder', re: /\b(remind\w*|alarm|notify|alert me|louder|8 ?pm|same for the morning|caregiver alert)\b/i,
        reply: () => {
            const first = !state.flags.reminder;
            state.flags.reminder = true;
            state.meds[0].remind = true;
            return {
                text: first
                    ? `Set for 8:00 PM daily, on your phone and watch. It repeats every ten minutes until you mark it done.\n\n${state.caregiver.name} gets a quiet mirror alert at 8:30 PM only if the dose is still outstanding.`
                    : `Escalated. It now vibrates the watch and repeats every five minutes, and ${state.caregiver.name} is alerted at 8:15 PM instead of 8:30.`,
                att: att.checklist('Reminder', ['8:00 PM · Lisinopril 10 mg', '8:00 PM · Metoprolol 25 mg', `Caregiver alert · ${first ? '8:30' : '8:15'} PM if missed`], '<span class="badge badge--ok">Active</span>'),
                chips: ['Do the same for the morning', 'Turn off the caregiver alert', "What's next today?"]
            };
        }
    },
    {
        id: 'appointment', re: /\b(appointment|book|reschedule|follow.?up|visits?|cardiologist|thursday|video visit|prefer video)\b/i,
        reply: (t) => {
            const a = state.appts[0];
            if (/book|new|another|reschedule|change|move/i.test(t)) return {
                text: `Dr. Smith keeps two post-discharge slots open each morning. Pick one and I move the visit, the ride and ${state.caregiver.name}'s calendar together.`,
                att: att.slots(), chips: ['Keep my Thursday slot', 'I prefer video visits']
            };
            return {
                text: `**${a.when}** with ${a.doctor}, ${a.place}. Your ride is booked for 10:45 AM.${state.questions.length ? `\n\nYou have ${state.questions.length} question${state.questions.length > 1 ? 's' : ''} saved for it.` : ''}`,
                att: state.questions.length ? att.questions() : att.checklist('Bring these', a.prep),
                chips: ['What will they check?', 'Help me write questions', 'Confirm my ride']
            };
        }
    },
    {
        id: 'visit-content', re: /\b(what (will|do) they check|what happens at|prepare|prep me)\b/i,
        reply: () => ({
            text: `Forty minutes, five things: an ECG, blood pressure sitting and standing, a medication review, bloods for kidneys and potassium, and a cardiac rehab check.\n\nThe pill bottles matter more than a written list — they check what you are actually taking.`,
            chips: ['Help me write questions', 'Confirm my ride', 'What is cardiac rehab?']
        })
    },
    {
        id: 'questions', re: /\b(write (my )?questions|my questions|add (it|this|something) |else should i ask|ask (him|her|the doctor)|print my questions)\b/i,
        reply: () => {
            ['Can I switch off Lisinopril because of the cough?', 'When can I start driving again?', 'Is my LDL of 135 coming down?']
                .forEach((q) => { if (state.questions.length < 3) addQ(q); });
            return {
                text: `Here is what has come up between us so far. I will push this to your phone the night before so you are not relying on memory in the room.`,
                att: att.questions(), chips: ['Add something else', 'What will they check?', 'Confirm my ride']
            };
        }
    },
    {
        id: 'transport', re: /\b(ride|transport|driver|uber|lyft|taxi|pick.?up|get there|wheelchair|daughter come|companion|come too)\b/i,
        reply: (t) => {
            if (/change|time|earlier|later/i.test(t)) return {
                text: `Moved to **10:15 AM** — thirty minutes earlier, which gives you time to check in without rushing.\n\n${state.caregiver.name} has been told.`,
                att: att.checklist('Thursday ride', ['10:15 AM · pick-up at home', 'Main Campus, Suite 402', 'Return trip booked for 1:00 PM'], '<span class="badge badge--ok">Updated</span>'),
                chips: ['Can my daughter come too?', 'I need wheelchair access', "What's next today?"]
            };
            if (/wheelchair|walker|mobility/i.test(t)) return {
                text: `Switched to a wheelchair-accessible vehicle with a driver trained in transfer assistance. No change to the time or cost.`,
                att: att.checklist('Thursday ride', ['Wheelchair-accessible vehicle', 'Driver assists door to door', 'Same 10:45 AM pick-up'], '<span class="badge badge--ok">Updated</span>'),
                chips: ['Can my daughter come too?', 'Change the pick-up time', "What's next today?"]
            };
            if (/daughter|wife|companion|come too|with me/i.test(t)) return {
                text: `Yes. One companion travels free on medical transport, and ${state.caregiver.name} is already listed on your record.\n\nI have added her seat and sent her the pick-up time.`,
                chips: ['Change the pick-up time', 'Confirm my ride', "What's next today?"]
            };
            state.flags.ride = true;
            return {
                text: `Already arranged, and it costs you nothing — non-emergency medical transport is a covered benefit.\n\nThe driver arrives 45 minutes early and walks you to the clinic door.`,
                att: att.ride(), chips: ['Change the pick-up time', 'I need wheelchair access', 'Can my daughter come too?']
            };
        }
    },
    {
        id: 'driving', re: /\b(driv(e|ing)|behind the wheel|licence|license)\b/i,
        reply: () => {
            addQ('When can I start driving again?');
            return {
                text: `Not yet. The usual rule after a cardiac arrest is **no driving for at least four weeks**, then only with your cardiologist's sign-off. The risk is losing consciousness at the wheel, not comfort.\n\nEarliest realistic date: **around September 21**. I have added it to your Thursday questions so you get a decision.`,
                att: att.questions(), chips: ['How do I get around until then?', 'What about short trips?', 'What else should I ask?']
            };
        }
    },
    {
        id: 'getaround', re: /\b(get around|until then|how do i travel|short trips)\b/i,
        reply: () => ({
            text: `Medical transport covers every appointment, free. Pharmacy delivery covers your medicines${state.flags.refill ? ' — already set up for all four' : ''}. ${state.caregiver.name} is nearby for anything else.\n\nBetween those three, driving is not actually blocking anything for four weeks.`,
            chips: ['Confirm my ride', 'Can it be delivered?', "What's next today?"]
        })
    },
    {
        id: 'diet', re: /\b(eat|food|diet|sodium|salt|meal|cook|recipe|shopping)\b/i,
        reply: (t) => /shopping|list/i.test(t) ? {
            text: `Built around your two targets: under 1,500 mg sodium, and more potassium because your last panel came back at 3.4.`,
            att: att.checklist('Shopping list', ['Fresh or frozen fish and chicken', 'Bananas, spinach, white beans — potassium', 'Plain oats, unsalted nuts', 'No-salt-added tinned tomatoes', 'Skip: deli meat, tinned soup, bread over 150 mg a slice'], '<span class="badge badge--brand">Sept 2</span>'),
            chips: ['Can I drink coffee?', 'What about alcohol?', 'Why does potassium matter?']
        } : {
            text: `Target: **under 1,500 mg sodium a day**. The salt shaker is not the problem — about 70% arrives inside packaged food.\n\nThe four culprits: bread, deli meat, tinned soup, and anything labelled "reduced sodium".`,
            att: att.checklist('A day that works', ['Oats and berries', 'Chicken salad wrap on fresh bread', 'Fish, rice, greens'], '<span class="badge badge--ok">≈1,100 mg</span>'),
            chips: ['Give me a shopping list', 'Can I drink coffee?', 'What about alcohol?']
        }
    },
    {
        id: 'potassium-why', re: /\b(potassium)\b/i,
        reply: () => ({
            text: `Your Lisinopril and your heart rhythm both depend on it. Yours came back at 3.4, just under the normal floor of 3.6.\n\nIt is expected on your combination and Dr. Smith dosed around it. Food fixes it; supplements are not needed and can overshoot.`,
            chips: ['Give me a shopping list', 'Show my full results', 'When is my next blood test?']
        })
    },
    {
        id: 'alcohol', re: /\b(alcohol|drink(ing)?|beer|wine|smok|cigarette|vape|coffee|caffeine)\b/i,
        reply: (t) => /coffee|caffeine/i.test(t) ? {
            text: `One or two cups is fine. Keep it before noon — caffeine late will fight the sleep your heart rate variability depends on, and yours is only just recovering.`,
            chips: ['What about alcohol?', 'How is my sleep?', 'Give me a shopping list']
        } : {
            text: `**Alcohol** — none for now. It compounds the blood pressure drop from Lisinopril and wrecks sleep.\n\n**Smoking** — stopping after a cardiac event roughly halves the risk of another within a year. That is a bigger effect than any medicine on your list.`,
            chips: ['Refer me to the stop-smoking programme', 'Add alcohol to my questions', 'Can I drink coffee?']
        }
    },
    {
        id: 'activity', re: /\b(walk\w*|exercis\w*|activity|lift|carry|stairs|gym|move|sex|intimacy|overdid)\b/i,
        reply: (t) => {
            if (/sex|intimacy/i.test(t)) return {
                text: `Fair question, and most people are too embarrassed to ask.\n\nThe usual test: if you can climb two flights briskly without chest pain or breathlessness, your heart can handle it. That is typically **two to four weeks** after discharge, so not yet on day ${state.day}.\n\nMetoprolol can affect erections. Never combine nitrates with ED medication.`,
                att: (addQ('Is it safe to resume intimacy, and what about the Metoprolol effect?'), att.questions()),
                chips: ['What about stairs?', 'When can I exercise properly?', 'What else should I ask?']
            };
            if (/overdid|too much|know if/i.test(t)) return {
                text: `Three signs you went too far: breathlessness that does not settle within five minutes of stopping, a heart rate still above 100 ten minutes later, or feeling wiped out the next morning.\n\nNone of those today — your watch shows 18 active minutes and a resting rate of 72.`,
                att: att.vitals(), chips: ['What is cardiac rehab?', 'Log my walk', "What's next today?"]
            };
            return {
                text: `Ten minutes of flat indoor walking, once or twice a day, staying under 90 bpm. Nothing heavier than 10 lb — that includes shopping bags and grandchildren.\n\nThe real answer to this question is cardiac rehab.`,
                chips: ['What is cardiac rehab?', 'How do I know if I overdid it?', 'Why does walking help?']
            };
        }
    },
    {
        id: 'walkwhy', re: /\b(why (does )?walk|walking help|why walk)\b/i,
        reply: () => ({
            text: `Gentle movement keeps blood from pooling, lowers clot risk, and trains your heart to do more work at a lower rate. That is the number your watch has already picked up — 72 today, down four.\n\nRest protects the muscle. Movement rebuilds it. Week one needs both.`,
            att: att.vitals(), chips: ['What is cardiac rehab?', 'How do I know if I overdid it?', "What's next today?"]
        })
    },
    {
        id: 'rehab', re: /\b(cardiac rehab|rehab|programme|program)\b/i,
        reply: () => {
            state.flags.rehab = true;
            return {
                text: `Twelve weeks, three sessions a week: monitored exercise, diet and medicine education, and counselling.\n\nAttendance is associated with roughly **25% lower cardiac mortality**. Fewer than half of eligible patients go, mostly because of transport and inertia — both of which I can remove.\n\nYour intake call is day 6.`,
                att: att.checklist('Your referral', ['Placed at discharge, Aug 24', 'Intake call · day 6', 'Transport covered for all 36 sessions'], '<span class="badge badge--ok">Active</span>'),
                chips: ['Book transport for rehab', 'What happens in session one?', 'Will it be covered?']
            };
        }
    },
    {
        id: 'rehab-session', re: /\b(session one|first session|what happens in)\b/i,
        reply: () => ({
            text: `A six-minute walk test, an ECG while you move, and a conversation about what frightens you about exertion. No equipment you have to know how to use.\n\nA nurse is in the room the whole time. For most people that is the point — it is the first time exertion feels safe again.`,
            chips: ['Book transport for rehab', 'Will it be covered?', "What's next today?"]
        })
    },
    {
        id: 'labs', re: /\b(lab|test|results?|blood|panel|ecg|echo|cholesterol|ldl|135|too high)\b/i,
        reply: (t) => {
            if (/ldl|cholesterol|135/i.test(t)) return {
                text: `**LDL 135 mg/dL.** After a cardiac event your target drops to under 70, not the usual 100 — so this is roughly double where it needs to be.\n\nThat gap is exactly why you were started on Atorvastatin 40 mg. Recheck in three months.`,
                att: (addQ('Is my LDL of 135 coming down?'), att.questions()),
                chips: ['What lowers it fastest?', 'What about the potassium?', 'Open my full results']
            };
            return {
                text: `Two things stand out from Aug 24.\n\n- **LDL 135** — too high for someone post-arrest. Target is under 70.\n- **Potassium 3.4** — slightly low, expected, already dosed around.\n\nKidneys, sodium and thyroid all normal.`,
                att: att.checklist('Aug 24 bloods', ['LDL cholesterol · 135 mg/dL · high', 'Potassium · 3.4 mEq/L · low', 'Kidney function · normal'], '<span class="badge badge--warn">2 flagged</span>'),
                chips: ['Why is 135 too high for me?', 'Why does potassium matter?', 'Open my full results']
            };
        }
    },
    {
        id: 'ldl-fix', re: /\b(lowers it fastest|bring it down|reduce (my )?ldl|what lowers)\b/i,
        reply: () => ({
            text: `In order of effect for you:\n\n- **Taking the Atorvastatin nightly** — 40 to 50% reduction on its own.\n- **Cutting saturated fat** — mostly cheese, butter, fatty meat.\n- **Cardiac rehab exercise** — modest on LDL, large on everything else.\n\nThe statin does most of the work. It is also the one you have not taken today.`,
            att: att.med(state.meds[3]), chips: ['Mark Atorvastatin taken', 'Give me a shopping list', 'What is cardiac rehab?']
        })
    },
    {
        id: 'results-open', re: /\b(open (my )?(full )?results|full results|see the report|download)\b/i,
        reply: () => ({ text: `Opening Results. Each panel expands into the full reference ranges, and everything is downloadable as PDF.`, chips: ['Why is 135 too high for me?', 'Why does potassium matter?'], then: () => go('s-reports') })
    },
    {
        id: 'vitals', re: /\b(vitals?|heart rate|blood pressure|bpm|oxygen|how am i doing|progress|too low)\b/i,
        reply: (t) => {
            if (/too low|72|bradycard/i.test(t)) return {
                text: `No. 72 is exactly where Metoprolol should hold you. Below 50, or dizziness with it, would be a concern — you have neither.\n\nA lower resting rate here means the muscle is doing less work to achieve the same output. That is the goal.`,
                chips: ['Show my full vitals', 'How is my sleep?', "What's next today?"]
            };
            return {
                text: `Better than day 3 usually looks. Resting rate down four to 72, blood pressure 118/76, weight flat — that last one matters most, because a 2 lb overnight jump is the earliest sign of fluid.\n\nOnly gap is water: 48 fl oz against 60.`,
                att: att.vitals(), chips: ['Is 72 too low?', 'Why does weight matter?', 'Show my full vitals']
            };
        }
    },
    {
        id: 'weight-why', re: /\b(weight|fluid)\b/i,
        reply: () => ({
            text: `A weakened heart pumps less efficiently, so fluid backs up into the lungs and legs. It shows on the scale a day or two before you feel breathless.\n\nUp 2 lb overnight or 5 lb in a week means call the clinic that day. That is why weighing is on your morning list.`,
            chips: ['Show my full vitals', "What's next today?"]
        })
    },
    {
        id: 'sleep', re: /\b(sleep|asleep|insomnia|awake|dreams|rest at night)\b/i,
        reply: () => ({
            text: `6h 40m last night, up 35 minutes. Vivid dreams are a known Metoprolol effect and usually settle by week three.\n\nYour heart rate variability climbs with sleep, and it is up to 42 — that is the number I watch for recovery.`,
            chips: ['Can I drink coffee?', 'Show my full vitals', "What's next today?"]
        })
    },
    {
        id: 'mood', re: /\b(scared|anxious|anxiety|depress|worried|afraid|low|down|panic|alone|cry|frighten)\b/i,
        reply: () => ({
            text: `Thank you for saying it. About a third of people feel this way in the first month after a cardiac event, and it is the part nobody warns you about.\n\nIt also matters clinically — low mood is one of the strongest predictors of whether someone keeps taking their medicines. So this gets treated, not pushed through.\n\nCardiac rehab includes counselling.\n\n_If you ever feel unable to keep going, call or text 988. Someone picks up._`,
            chips: ['Tell Dr. Smith about this', 'What is cardiac rehab?', 'How do others cope?']
        })
    },
    {
        id: 'cope', re: /\b(how do others|other people|cope|normal to feel)\b/i,
        reply: () => ({
            text: `Most describe the same three things: replaying the event, checking their pulse constantly, and fear of being alone.\n\nWhat helps is structure — knowing what today requires and that someone is watching the numbers. That is most of what this app is for.\n\nRehab groups help more than people expect, largely because everyone in the room has had the same week you have.`,
            chips: ['Tell Dr. Smith about this', 'What is cardiac rehab?', "What's next today?"]
        })
    },
    {
        id: 'work', re: /\b(work|job|office|back to work|sick pay|employer|letter)\b/i,
        reply: () => ({
            text: `Typically **four to six weeks** for desk work, longer if it is physical or involves driving. Your ejection fraction is 45%, which is reduced but usually improves over three months.\n\nDr. Smith's office can issue a fitness-to-work letter after Thursday.`,
            chips: ['Request the letter', 'What else should I ask?', 'When can I drive?']
        })
    },
    {
        id: 'cost', re: /\b(cost|pay|insurance|bill\w*|copay|afford|expensive|money|covered)\b/i,
        reply: () => ({
            text: `- **Medicines** — all generic, $10 copay each. 90-day fill costs the same as 30.\n- **Transport** — fully covered. You should never see a bill.\n- **Cardiac rehab** — 36 sessions covered after a cardiac event.\n- **Thursday** — billed as post-discharge follow-up, usually covered in full.\n\nIf a bill arrives that does not match this, send me a photo before paying it.`,
            chips: ['Refill everything else', 'What is cardiac rehab?', "What's next today?"]
        })
    },
    {
        id: 'caregiver-status', re: /\b(how is (he|andrew|dad|my father)|is he (ok|doing)|did he|his (medicine|dose|vital)\w*|take his|status|update|check on)\b/i,
        reply: () => ({
            text: `Steady. 17 of 19 doses, one gap on Sept 1. Vitals stable and weight unchanged, which is the reassuring one — that is the earliest fluid signal.\n\nNo symptoms logged. He mentioned tiredness yesterday, which is expected on a beta blocker.`,
            att: att.adherence(), chips: ['What should I watch for?', 'How do I help without nagging?', 'When should I call the doctor?']
        })
    },
    {
        id: 'caregiver-watch', re: /\b(watch for|warning sign|red flag|when should i (call|worry)|call the doctor)\b/i,
        reply: () => ({
            text: `**911:** chest pressure lasting minutes, breathless at rest, fainting, slurred speech.\n\n**Clinic same day:** weight up 2 lb overnight or 5 lb in a week, swollen ankles, waking breathless, resting rate under 50 or over 100, two missed doses in a row.\n\nThe weight one is the most useful and the most ignored.`,
            att: att.checklist('Daily check', ['Did he weigh himself?', 'Any ankle swelling?', 'Did he sleep flat?', 'Both evening doses taken?']),
            chips: ['Send me this every morning', 'How is Andrew doing?', 'How do I help without nagging?']
        })
    },
    {
        id: 'caregiver-daily', re: /\b(send me this|every morning|daily summary|brief me)\b/i,
        reply: () => ({
            text: `Set. 7:30 AM daily: overnight weight, doses due, anything he logged.\n\nYou will also get the 8:30 PM alert only if the evening dose is still outstanding — nothing on the nights he takes it on time.`,
            att: att.checklist('Your alerts', ['7:30 AM · daily summary', '8:30 PM · only if a dose is missed', 'Immediate · any red-flag symptom logged'], '<span class="badge badge--ok">Active</span>'),
            chips: ['How is Andrew doing?', 'How do I help without nagging?']
        })
    },
    {
        id: 'caregiver-help', re: /\b(nagging|nag|help him|without|refus|resist|argue|rest)\b/i,
        reply: () => ({
            text: `The common failure is becoming the enforcer. That turns medication into a fight within a fortnight.\n\n- Let the app do the reminding — you only hear about misses.\n- Take the logistics, not the compliance: rides, refills, appointment prep.\n- Walk with him rather than telling him to walk. Adherence roughly doubles when activity is social.\n\nHe has been independent for 68 years and has just had the worst week of them.`,
            chips: ['Send me this every morning', 'How is Andrew doing?', 'What should I watch for?']
        })
    },
    {
        id: 'escalate', re: /\b(doctor|nurse|dr\.? smith|message|contact|escalate|speak to|human|cannot wait|can'?t wait|tell (him|her|them))\b/i,
        reply: () => ({
            text: `Packaged and sent — your last 72 hours of vitals, your medication log and this thread, not a bare question.\n\nThat context is why these usually come back the same day.`,
            att: att.ticket(), chips: ['This cannot wait', 'Call the nurse line', "What's next today?"]
        })
    },
    {
        id: 'next', re: /\b(what'?s next|next today|anything else|what now|remaining)\b/i,
        reply: () => {
            const left = state.tasks.filter((t) => !t.done);
            return {
                text: left.length
                    ? `${left.length} left today. The 8 PM pair is the one that matters.${state.questions.length ? `\n\nYou also have ${state.questions.length} question${state.questions.length > 1 ? 's' : ''} saved for Thursday.` : ''}`
                    : `Nothing left. Rest is the plan.`,
                att: att.checklist('Remaining', left.length ? left.map((t) => `**${t.when}** — ${t.title}`) : ['All done for today']),
                chips: state.questions.length ? ['Show my questions', 'How am I doing?'] : ['How am I doing?', 'What can I eat?']
            };
        }
    },
    {
        id: 'ejection', re: /\b(ejection fraction|45%|ef of|pumping)\b/i,
        reply: () => ({
            text: `It is the share of blood your heart pushes out with each beat. Normal is 55–70%. Yours is **45%** — reduced, not failing.\n\nIt commonly improves over three months on the medicines you are already taking. It is the single number Dr. Smith will be watching on Thursday.`,
            att: att.checklist('Ejection fraction', ['Yours · 45% · reduced', 'Normal · 55–70%', 'Rechecked at three months'], '<span class="badge badge--warn">Watching</span>'),
            chips: ['What improves it?', 'Add it to my questions', 'Open my full results']
        })
    },
    {
        id: 'ef-improve', re: /\b(what improves it|improve it|get it up)\b/i,
        reply: () => ({
            text: `Three things, in order of effect: taking the beta blocker and ACE inhibitor without gaps, cardiac rehab, and keeping fluid off — which is what the daily weight is for.\n\nNone of them is dramatic on its own. Together they are why most people in your position see the number move.`,
            chips: ['What is cardiac rehab?', 'How is my adherence so far?', 'Why does weight matter?']
        })
    },
    {
        id: 'arb', re: /\b(arb|angiotensin)\b/i,
        reply: () => ({
            text: `An ARB does the same job as Lisinopril — relaxing blood vessels — through a slightly different route that does not trigger the cough.\n\nSame protection, same evidence base. For most people the swap is uneventful.`,
            chips: ['Add it to my questions', 'Should I stop taking it meanwhile?', 'When is Thursday exactly?']
        })
    },
    {
        id: 'vitals-detail', re: /\b(respiratory|stress index|steps|active minutes|hydration|variability|hrv|deep sleep|time asleep)\b/i,
        reply: (t) => {
            const l = t.toLowerCase();
            if (/hydration|water/.test(l)) return { text: `48 fl oz yesterday against a target of 60.\n\nDehydration on an ACE inhibitor makes the lightheadedness worse and nudges your kidney numbers. It is the easiest thing on your list to fix.`, chips: ['Show my full vitals', "What's next today?"] };
            if (/steps|active/.test(l)) return { text: `2,140 steps and 18 active minutes — above your 2,000 target and inside your limit.\n\nThat is the right amount for day ${state.day}. More is not better this week.`, chips: ['How do I know if I overdid it?', 'What is cardiac rehab?'] };
            if (/stress/.test(l)) return { text: `Low, and improved since yesterday. It is derived from your heart rate variability rather than anything you reported.\n\nIt tends to track sleep more than mood, so treat it as a rest signal, not a verdict on how you feel.`, chips: ['How is my sleep?', 'I feel anxious about all of this'] };
            if (/respiratory/.test(l)) return { text: `14 breaths a minute, which is normal. This is the number that would rise first if fluid were building in your lungs — alongside your weight.`, chips: ['Why does weight matter?', 'Show my full vitals'] };
            return { text: `42 ms, up from 38. Heart rate variability is the gap between beats, and a rising number generally means your recovery system is coming back online.\n\nIt climbs with sleep and falls with alcohol, caffeine late in the day, and stress.`, chips: ['How is my sleep?', 'Can I drink coffee?'] };
        }
    },
    {
        id: 'greeting', re: /^(hi|hey|hello|good (morning|afternoon|evening)|thanks|thank you|ok|okay|yes|sure)\b/i,
        reply: () => ({
            text: state.mode === 'caregiver'
                ? `Nothing needs you urgently. Andrew's day ${state.day} summary is ready when you want it.`
                : `Nothing urgent outstanding. Next is your 8 PM pair, and Thursday is cardiology.`,
            chips: state.mode === 'caregiver' ? CHIPS.caregiver.slice(0, 3) : CHIPS.patient.slice(0, 3)
        })
    }
];

/* ---------- Resolver ---------- */
/* Specific intents must be tested before broad ones that contain their keywords.
   Without this, "Refill everything else" is swallowed by 'refill', and
   "Why does weight matter?" is swallowed by 'vitals'. */
const PRIORITY = ['emergency', 'redflag', 'next', 'refill-all', 'refill', 'delivery', 'weight-why', 'sleep',
    'vitals-detail', 'ldl-fix', 'potassium-why', 'ejection', 'ef-improve', 'arb', 'stopmeanwhile',
    'mostimportant', 'allmeds', 'adherence-self', 'rehab-session', 'cope', 'getaround', 'walkwhy',
    'results-open', 'visit-content', 'questions'];

function byPriority(list) {
    const rank = (i) => { const p = PRIORITY.indexOf(i.id); return p === -1 ? PRIORITY.length : p; };
    return list.slice().sort((a, b) => rank(a) - rank(b));
}

function respond(text) {
    const order = state.mode === 'caregiver'
        ? [...INTENTS.filter((i) => i.id.startsWith('caregiver-')), ...byPriority(INTENTS.filter((i) => !i.id.startsWith('caregiver-')))]
        : byPriority(INTENTS.filter((i) => !i.id.startsWith('caregiver-') || /caregiver|daughter|sarah/i.test(text)));

    for (const it of order) {
        if (it.re.test(text)) {
            const r = it.reply(text);
            state.seen.add(it.id);
            return r;
        }
    }
    return {
        text: `I would rather not guess at that one.\n\nLogged with your vitals and medication history and routed to Dr. Smith's triage team. I can help with medicines, today's plan, food, activity, appointments, rides or costs in the meantime.`,
        att: att.ticket(),
        chips: state.mode === 'caregiver' ? CHIPS.caregiver.slice(0, 3) : CHIPS.patient.slice(0, 3)
    };
}

/* ---------- Rendering the thread ---------- */
function pushMsg(m) {
    const el = document.createElement('div');
    el.className = 'msg msg--' + m.role;
    if (m.role === 'user') {
        el.innerHTML = `<div class="bubble">${esc(m.text)}</div><div class="stamp">${stamp()}</div>`;
    } else {
        el.innerHTML = `
      <div class="who"><span class="mark mark--sm">${I.spark}</span> CareLink
        ${state.mode === 'caregiver' ? '<span class="badge badge--info">Caregiver</span>' : ''}</div>
      <div class="bubble">${md(m.text)}${m.att || ''}</div>
      <div class="stamp">${stamp()}</div>`;
    }
    thread().appendChild(el);
    scrollThread();
    return el;
}

function scrollThread() { requestAnimationFrame(() => { const t = thread(); if (t) t.scrollTop = t.scrollHeight; }); }

function setChips(list) {
    $('#suggest').innerHTML = (list || CHIPS[state.mode]).map((c, i) =>
        `<button class="chip" data-say="${esc(c)}" style="animation-delay:${i * 55}ms">${esc(c)}</button>`).join('');
}

let busy = false;
async function send(text) {
    const t = String(text || '').trim();
    if (!t || busy) return;
    busy = true;
    state.turns++;
    $('#composer').value = ''; autoGrow(); syncSend();
    pushMsg({ role: 'user', text: t });
    $('#suggest').innerHTML = '';

    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    thread().appendChild(typing);
    scrollThread();

    const r = respond(t);
    await wait(Math.min(1500, 600 + r.text.length * 1.6));
    typing.remove();
    pushMsg({ role: 'ai', text: r.text, att: r.att });
    setChips(r.chips);
    busy = false;
    if (r.then) setTimeout(r.then, 700);
}

/* ---------- Delegated actions ---------- */
document.addEventListener('click', (e) => {
    const say = e.target.closest('[data-say]');
    if (say) { ask(say.dataset.say); return; }

    const back = e.target.closest('[data-back]');
    if (back) { go(back.dataset.back); return; }

    const a = e.target.closest('[data-act]');
    if (!a) return;
    const m = state.meds.find((x) => x.id === a.dataset.id);

    switch (a.dataset.act) {
        case 'take':
            if (m) {
                m.taken = true;
                const map = { m1: 't4', m3: 't1' };
                const t = state.tasks.find((x) => x.id === map[m.id]);
                if (t) t.done = true;
                syncBadges(); toast(`${m.name} marked as taken`);
                if (current === 's-meds') renderMeds(); else { a.textContent = 'Taken'; a.disabled = true; }
            }
            break;
        case 'remind':
            if (m) { m.remind = !m.remind; toast(m.remind ? `${m.name} reminder on` : `${m.name} reminder off`); if (current === 's-meds') renderMeds(); }
            break;
        case 'pick': {
            const slot = a.dataset.slot;
            $$('.slot').forEach((s) => { s.dataset.picked = s === a ? '1' : '0'; });
            state.appts[0].when = slot.split(' · ').slice(0, 2).join(' · ');
            state.flags.rebooked = true;
            const t5 = state.tasks.find((x) => x.id === 't5'); if (t5) t5.done = true;
            toast('Appointment moved, ride rebooked');
            ask(`Confirm ${slot}`);
            break;
        }
        case 'confirm-ride': state.flags.ride = true; toast('Ride confirmed'); a.textContent = 'Confirmed'; a.disabled = true; break;
        case 'call911': toast('Dialling emergency services', 'phone'); break;
        case 'nurse': toast('Connecting to the 24/7 nurse line', 'phone'); break;
        case 'urgent-ticket': toast('Escalated — triage nurse will call within the hour', 'shield'); break;
        case 'goto': go(a.dataset.to); break;
        case 'day': state.viewDay = +a.dataset.day; renderTimeline(); break;
        case 'today-day': state.viewDay = state.day; renderTimeline(); break;
        case 'panel': {
            const p = a.closest('.panel');
            const open = p.dataset.open === '1';
            p.dataset.open = open ? '0' : '1';
            a.setAttribute('aria-expanded', String(!open));
            break;
        }
        case 'download': toast(`${a.dataset.doc} saved to your device`, 'down'); break;
        case 'task': {
            const t = state.tasks.find((x) => x.id === a.dataset.id);
            if (t) { t.done = !t.done; renderToday(); }
            break;
        }
    }
});

/* ---------- Composer ---------- */
function autoGrow() {
    const c = $('#composer');
    c.style.height = 'auto';
    c.style.height = Math.min(c.scrollHeight, 128) + 'px';
}
const syncSend = () => { $('#btn-send').disabled = $('#composer').value.trim().length === 0; };

/* ---------- Prompt library ---------- */
const LIBRARY = {
    patient: [
        { g: 'Right now', q: ['I have chest tightness', 'I feel dizzy when I stand up', "I've missed my evening dose", 'My ankles look swollen'] },
        { g: 'My medicines', q: ['Which one matters most?', 'What does Metoprolol do?', 'The Lisinopril gives me a cough', 'Refill my Lisinopril', 'Show all four'] },
        { g: 'Day to day', q: ['What can I eat?', 'Give me a shopping list', 'When can I drive?', 'Is it safe to resume intimacy?', 'When can I go back to work?', 'Can I drink coffee?'] },
        { g: 'Visits and money', q: ['What will they check on Thursday?', 'Help me write questions', 'Confirm my ride', 'Will any of this be billed to me?'] },
        { g: 'How I am doing', q: ['How am I doing?', 'Is 72 bpm too low?', 'Why is my LDL of 135 too high?', 'I feel anxious about all of this'] }
    ],
    caregiver: [
        { g: 'Status', q: ['How is Andrew doing?', 'Did he take his medicines?', 'Show me his vitals'] },
        { g: 'Warning signs', q: ['What should I watch for?', 'When should I call the doctor?', 'Why does weight matter?'] },
        { g: 'Supporting him', q: ['How do I help without nagging?', 'What if he refuses to rest?', 'How do I bring up cardiac rehab?'] },
        { g: 'Logistics', q: ['Send me a summary every morning', 'What happens at his next appointment?', 'Can I come on the ride too?'] }
    ]
};

function openPrompts() {
    layer(`<div class="sheet sheet--wide">
    <div class="sect-h"><h3>What can I ask?</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
    <p>Written for ${state.mode === 'caregiver' ? 'caregivers' : 'the first weeks after a cardiac event'}. Tap to ask.</p>
    <div class="plib">${LIBRARY[state.mode].map((g) => `<div class="plib__grp"><h4>${g.g}</h4><div class="plib__list">
      ${g.q.map((q) => `<button data-say="${esc(q)}" data-close>${esc(q)}</button>`).join('')}</div></div>`).join('')}</div>
  </div>`);
}

/* ---------- Mode switch ---------- */
function setMode(mode) {
    state.mode = mode;
    state.seen.clear();
    $$('#mode-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    $('#chat-status').textContent = mode === 'caregiver'
        ? `Viewing as ${state.caregiver.name} · read-only`
        : `Synced with ${state.patient.hospital}`;
    $('#composer').placeholder = mode === 'caregiver'
        ? 'Ask how Andrew is doing…'
        : 'Ask about meds, symptoms, appointments…';
    pushMsg({
        role: 'ai',
        text: mode === 'caregiver'
            ? `Now viewing as **${state.caregiver.name}**. Read-only: you can see the plan, adherence and vitals, but cannot change his medicines or appointments.\n\nDay ${state.day} has been steady.`
            : `Back to **${state.patient.first}'s** view.`
    });
    setChips();
}

/* ============================================================
   Screens
   ============================================================ */

const ring = (pct, colour, label, unit, cap) => {
    const C = 2 * Math.PI * 42;
    return `<div class="ring"><svg viewBox="0 0 100 100">
    <circle class="bg" cx="50" cy="50" r="42" stroke-width="8"/>
    <circle class="fg" cx="50" cy="50" r="42" stroke-width="8" stroke="${colour}"
      stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/></svg>
    <div class="ring__mid"><div><b>${label}${unit ? `<small>${unit}</small>` : ''}</b><span>${cap}</span></div></div></div>`;
};

function renderToday() {
    const h = new Date().getHours();
    $('#today-greet').textContent = `Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}, ${state.patient.first}`;
    const left = state.tasks.filter((t) => !t.done).length;
    $('#today-sub').textContent = `Day ${state.day} · ${left === 0 ? 'everything done' : `${left} left`}`;
    const a = state.appts[0];
    const nextMed = state.meds.find((x) => !x.taken);

    $('#today-body').innerHTML = `
    <div class="bento">
      <div class="bezel reveal"><div class="core"><div class="hero">
        <span class="eyebrow">${I.spark} Day ${state.day} of 84</span>
        <h2>${left === 0 ? "You're done for today." : nextMed ? `Next: ${nextMed.name} ${nextMed.dose}` : 'Keep going.'}</h2>
        <p>${left === 0 ? 'Rest is the plan now.' : `${nextMed ? nextMed.sched.split('·').pop().trim() + '. ' : ''}Cardiology with ${a.doctor} on ${a.when.split('·')[0].trim()}.`}</p>
        <button class="btn" data-act="goto" data-to="s-chat">Ask CareLink <span class="nub">${I.right}</span></button>
      </div></div></div>

      <div class="sp8 reveal"><div class="card">
        <div class="sect-h"><h3>Today's plan</h3><button data-act="goto" data-to="s-timeline">Full plan</button></div>
        <div class="tasks">${state.tasks.map((t) => `
          <button class="task" data-act="task" data-id="${t.id}" data-done="${t.done ? 1 : 0}">
            <span class="tick">${I.check}</span>
            <span class="task__body"><b>${t.title}</b><span>${t.sub}</span></span>
            <span class="when">${t.when}</span></button>`).join('')}</div>
      </div></div>

      <div class="sp4 reveal"><div class="card">
        <div class="sect-h"><h3>Recovery</h3></div>
        ${ring(75, 'var(--ok)', '75', '%', 'On track')}
        <p class="tc sm">Steady vitals, no fluid gain, 17 of 19 doses.</p>
      </div></div>

      <div class="sp6 reveal"><div class="card">
        <div class="sect-h"><h3>Next visit</h3><button data-act="goto" data-to="s-appts">All visits</button></div>
        <button class="rowlink" data-act="goto" data-to="s-appts">
          <span class="avatar avatar--sq">${I.calendar}</span>
          <span class="rowlink__body"><b>${a.doctor} · ${a.spec}</b><span>${a.when}</span></span>${I.right}</button>
        <button class="rowlink" data-act="goto" data-to="s-transport">
          <span class="avatar avatar--sq">${I.car}</span>
          <span class="rowlink__body"><b>Ride booked · 10:45 AM</b><span>Door to door, no cost</span></span>${I.right}</button>
      </div></div>

      <div class="sp6 reveal"><div class="card">
        <div class="sect-h"><h3>Care team</h3><button data-act="goto" data-to="s-profile">Manage</button></div>
        <button class="rowlink" data-act="nurse">
          <span class="avatar">${I.phone}</span>
          <span class="rowlink__body"><b>24/7 cardiac nurse line</b><span>Answers in about 40 seconds</span></span>${I.right}</button>
        <button class="rowlink" data-say="How is Andrew doing?">
          <span class="avatar">SM</span>
          <span class="rowlink__body"><b>${state.caregiver.name}</b><span>${state.caregiver.rel} · read-only access</span></span>${I.right}</button>
      </div></div>
    </div>`;
    syncBadges();
    reveal();
}

function renderMeds() {
    const taken = state.meds.filter((m) => m.taken).length, total = state.meds.length;
    $('#meds-sub').textContent = `${taken} of ${total} taken today`;
    $('#meds-body').innerHTML = `
    <div class="card reveal">
      <div class="sect-h"><h3>Today's doses</h3><span class="badge ${taken === total ? 'badge--ok' : 'badge--warn'}">${taken}/${total}</span></div>
      <div class="meter"><i style="transform:scaleX(${taken / total})"></i></div>
      <p class="sm mt">${taken === total ? 'All done. Adherence in the first fortnight predicts the year.' : 'The 8 PM pair matters most — Lisinopril and Metoprolol together.'}</p>
    </div>
    ${state.meds.map((m) => `
      <div class="card med reveal">
        <div class="med__top">
          <span class="avatar avatar--sq">${I.pill}</span>
          <div class="grow"><div class="med__name">${m.name} ${m.dose}</div><div class="med__meta">${m.sched}</div></div>
          <span class="badge ${m.stock <= 7 ? 'badge--urgent' : 'badge--mute'}">${m.stock} left</span>
        </div>
        <div class="med__why"><strong>Why you take it —</strong> ${m.why}</div>
        <div class="med__foot">
          <button class="btn ${m.taken ? 'btn--ghost' : 'btn--primary'} btn--sm" data-act="take" data-id="${m.id}"${m.taken ? ' disabled' : ''}>${m.taken ? 'Taken today' : 'Mark as taken'}</button>
          <button class="btn btn--line btn--sm" data-say="Refill my ${m.name}">Refill</button>
          <button class="btn btn--line btn--sm" data-say="Tell me about ${m.name}">Ask about it</button>
          <span class="switchwrap"><button class="switch" role="switch" aria-checked="${m.remind}" data-act="remind" data-id="${m.id}" aria-label="Reminder for ${m.name}"></button> Reminder</span>
        </div>
      </div>`).join('')}
    <button class="btn btn--ghost btn--full reveal" data-say="How is my adherence so far?">${I.spark} How am I doing on my medicines?</button>`;
    syncBadges();
    reveal();
}

function renderAppts() {
    $('#appts-body').innerHTML = `
    <div class="sect-h"><h3>Upcoming</h3></div>
    ${state.appts.map((a) => `
      <div class="card reveal">
        <div class="med__top">
          <span class="avatar avatar--sq">${I.calendar}</span>
          <div class="grow"><div class="med__name">${a.doctor}</div><div class="med__meta">${a.spec} · ${a.kind}</div></div>
          <span class="badge badge--brand">${a.when.split('·')[0].trim()}</span>
        </div>
        <div class="med__why"><strong>${a.when}</strong> · ${a.place}</div>
        <div class="med__foot">
          <button class="btn btn--primary btn--sm" data-say="What will they check on Thursday?">Prepare me</button>
          <button class="btn btn--line btn--sm" data-say="Reschedule my appointment">Reschedule</button>
          <button class="btn btn--line btn--sm" data-say="Confirm my ride">Ride</button>
        </div>
      </div>`).join('')}
    ${state.questions.length ? `<div class="card reveal">
      <div class="sect-h"><h3>Your questions</h3><span class="badge badge--brand">${state.questions.length}</span></div>
      <ul class="plain">${state.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
      <button class="btn btn--ghost btn--sm mt" data-say="Help me write questions">Add another</button>
    </div>` : `<button class="btn btn--ghost btn--full reveal" data-say="Help me write questions">${I.book} Prepare my questions for Thursday</button>`}
    <button class="btn btn--ghost btn--full reveal" data-say="Book a new appointment">${I.plus} Book something new</button>
    <div class="sect-h mt2"><h3>Past visits</h3></div>
    ${state.past.map((p) => `
      <button class="card reveal w100 tl-left" data-visit="${p.id}">
        <div class="med__top"><span class="avatar avatar--sq">${I.file}</span>
        <div class="grow"><div class="med__name">${p.kind}</div><div class="med__meta">${p.when} · ${p.doctor}</div></div>${I.right}</div>
      </button>`).join('')}`;
    $$('[data-visit]').forEach((b) => b.addEventListener('click', () => openVisit(b.dataset.visit)));
    reveal();
}

function openVisit(id) {
    const p = state.past.find((x) => x.id === id);
    if (!p) return;
    $('#visit-title').textContent = p.kind;
    $('#visit-sub').textContent = `${p.when} · ${p.doctor}`;
    $('#visit-body').innerHTML = `
    <div class="card reveal">
      <div class="sect-h"><h3>${p.doctor}</h3><span class="badge badge--mute">${p.spec}</span></div>
      <p>${p.notes}</p>
    </div>
    <div class="insight reveal"><div class="hd">${I.spark} In plain language</div>
      <p>Your heart pumps at about 45% of full strength — reduced, but it often improves over three months. Your four medicines each protect it a different way while it recovers.</p>
      <button class="btn btn--ghost btn--sm mt" data-say="What does an ejection fraction of 45% mean?">Ask about this</button>
    </div>
    <div class="sect-h"><h3>Documents</h3></div>
    ${p.docs.map((d) => `<div class="card reveal"><div class="med__top">
      <span class="avatar avatar--sq">${I.file}</span>
      <div class="grow"><div class="med__name">${d}</div><div class="med__meta">PDF</div></div>
      <button class="btn btn--line btn--sm" data-act="download" data-doc="${d}">${I.down} Download</button></div></div>`).join('')}`;
    go('s-visit');
}

/* ---------- Vitals: live Apple Watch prototype ---------- */
let watchTimer = null;
function stopWatch() { if (watchTimer) { clearInterval(watchTimer); watchTimer = null; } }

function startWatch() {
    stopWatch();
    let hr = 72, spo = 98, hrv = 42, t = 0;
    watchTimer = setInterval(() => {
        const el = $('#w-hr');
        if (!el) return stopWatch();
        t++;
        hr = Math.max(68, Math.min(77, hr + (Math.random() < 0.5 ? -1 : 1)));
        el.textContent = hr;
        if (t % 3 === 0) { spo = Math.random() < 0.5 ? 98 : 97; $('#w-spo').textContent = spo; }
        if (t % 4 === 0) { hrv = 40 + Math.round(Math.random() * 5); $('#w-hrv').textContent = hrv; }
        $('#w-sec').textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }, 1400);
}

const watchSvg = () => `
<div class="watch">
  <div class="watch__crown"></div>
  <div class="watch__band watch__band--t"></div>
  <div class="watch__band watch__band--b"></div>
  <div class="watch__body"><div class="watch__screen">
    <div class="watch__top"><span class="dot dot--live"></span><span id="w-sec">--:--</span></div>
    <div class="watch__hr"><span class="watch__beat">${I.heart}</span><b id="w-hr">72</b><small>BPM</small></div>
    <svg class="watch__ecg" viewBox="0 0 120 34" preserveAspectRatio="none">
      <path d="M0 20 H16 l4 -12 l5 22 l5 -14 l4 4 H60 l4 -12 l5 22 l5 -14 l4 4 H120"
        fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="watch__foot"><span>SpO<sub>2</sub> <b id="w-spo">98</b>%</span><span>HRV <b id="w-hrv">42</b>ms</span></div>
  </div></div>
</div>`;

function renderVitals() {
    $('#vitals-body').innerHTML = `
    <div class="bezel reveal"><div class="core"><div class="livepanel">
      ${watchSvg()}
      <div class="livepanel__copy">
        <span class="eyebrow">${I.watch} Streaming</span>
        <h3>Your watch is reporting</h3>
        <p>Heart rate, rhythm and oxygen every few seconds. If anything moves outside your safe range, your care team is alerted before you would notice it yourself.</p>
        <div class="livepanel__stats">
          <div class="statlet"><b>Continuous</b><span>Since Aug 24</span></div>
          <div class="statlet"><b>0 alerts</b><span>Last 72 hours</span></div>
        </div>
      </div>
    </div></div></div>

    <div class="insight reveal"><div class="hd">${I.spark} What this means today</div>
      <p>Nothing needs action. Resting rate is where a beta blocker should hold it, weight is flat, oxygen is normal. The only number below target is water.</p>
      <button class="btn btn--ghost btn--sm mt" data-say="How am I doing?">Ask CareLink to explain these</button>
    </div>

    ${state.vitals.groups.map((g) => `
      <div class="reveal"><div class="sect-h"><h3>${g.title}</h3></div>
        <div class="vgrid">${g.items.map((i) => `
          <button class="vtile" data-say="Tell me about my ${i.k.toLowerCase()}">
            <div class="lbl">${i.k}</div>
            <div class="val">${i.v}${i.u ? `<small>${i.u}</small>` : ''}</div>
            <div class="trend trend--${i.t}">${i.n}</div>
          </button>`).join('')}</div></div>`).join('')}`;
    startWatch();
    reveal();
}

/* ---------- Recovery plan ---------- */
function renderTimeline() {
    const d = state.viewDay, days = [1, 2, 3, 4, 5, 6, 7];
    const cards = state.plan[d] || [];
    const isToday = d === state.day;
    $('#timeline-body').innerHTML = `
    <div class="dayrail">${days.map((n) => `
      <button class="daychip" data-act="day" data-day="${n}" aria-pressed="${n === d}" data-today="${n === state.day ? 1 : 0}">
        <small>${n === state.day ? 'Today' : n < state.day ? 'Done' : 'Day'}</small><b>${n}</b></button>`).join('')}
    </div>
    ${!isToday ? `<button class="btn btn--ghost btn--sm reveal" data-act="today-day">${I.left} Back to today (day ${state.day})</button>` : ''}
    <div class="card reveal">
      <div class="sect-h"><h3>Day ${d}</h3>
        <span class="badge ${isToday ? 'badge--brand' : d < state.day ? 'badge--mute' : 'badge--info'}">${isToday ? 'Today' : d < state.day ? 'Completed' : 'Upcoming'}</span></div>
      <div class="tl">${cards.map((c) => `<div class="tl__item" data-past="${d < state.day ? 1 : 0}">
        <div class="tl__block">${c.block}</div><h4>${c.title}</h4><p>${c.desc}</p></div>`).join('')}</div>
      <button class="btn btn--ghost btn--sm" data-say="${isToday ? "What's my plan today?" : `What happens on day ${d}?`}">Ask about day ${d}</button>
    </div>
    <div class="insight reveal"><div class="hd">${I.spark} The one that matters</div>
      <p>Cardiac rehab on day 6. Roughly a quarter lower risk of cardiac death, and fewer than half of eligible patients attend. Transport is covered.</p>
      <button class="btn btn--ghost btn--sm mt" data-say="What is cardiac rehab?">Tell me more</button>
    </div>`;
    reveal();
}

/* ---------- Results ---------- */
const PANELS = [
    {
        id: 'lipid', name: 'Lipid panel', date: 'Aug 24, 2026', flag: 'warn', flagText: '1 out of range',
        summary: 'Cholesterol and fats in your blood. The number that matters after a cardiac event is LDL.',
        rows: [
            { k: 'LDL cholesterol', v: '135', u: 'mg/dL', tone: 'urgent', ref: 'Target < 70 after a cardiac event', pos: 78, grad: 'linear-gradient(90deg,var(--ok) 38%,var(--warn) 38% 68%,var(--urgent) 68%)' },
            { k: 'HDL cholesterol', v: '44', u: 'mg/dL', tone: 'warn', ref: 'Ideal > 50', pos: 34, grad: 'linear-gradient(90deg,var(--urgent) 25%,var(--warn) 25% 50%,var(--ok) 50%)' },
            { k: 'Triglycerides', v: '162', u: 'mg/dL', tone: 'warn', ref: 'Normal < 150', pos: 58, grad: 'linear-gradient(90deg,var(--ok) 48%,var(--warn) 48% 76%,var(--urgent) 76%)' },
            { k: 'Total cholesterol', v: '214', u: 'mg/dL', tone: 'warn', ref: 'Desirable < 200', pos: 62, grad: 'linear-gradient(90deg,var(--ok) 52%,var(--warn) 52% 80%,var(--urgent) 80%)' }
        ],
        insight: 'LDL at 135 is roughly double your post-event target of 70. That gap is exactly why Atorvastatin 40 mg was started at discharge. Expect a meaningful drop by the three-month recheck; if it has not moved, the dose goes up.',
        ask: 'Why is my LDL of 135 too high?'
    },
    {
        id: 'bmp', name: 'Metabolic panel', date: 'Aug 24, 2026', flag: 'warn', flagText: '1 out of range',
        summary: 'Kidney function, salts and sugar. Your ACE inhibitor affects two of these directly.',
        rows: [
            { k: 'Potassium', v: '3.4', u: 'mEq/L', tone: 'warn', ref: 'Normal 3.6 – 5.2', pos: 16, grad: 'linear-gradient(90deg,var(--warn) 22%,var(--ok) 22% 82%,var(--urgent) 82%)' },
            { k: 'Sodium', v: '139', u: 'mEq/L', tone: 'ok', ref: 'Normal 135 – 145', pos: 46, grad: 'linear-gradient(90deg,var(--warn) 15%,var(--ok) 15% 85%,var(--warn) 85%)' },
            { k: 'Creatinine', v: '1.0', u: 'mg/dL', tone: 'ok', ref: 'Normal 0.7 – 1.3', pos: 48, grad: 'linear-gradient(90deg,var(--warn) 15%,var(--ok) 15% 85%,var(--urgent) 85%)' },
            { k: 'eGFR', v: '78', u: 'mL/min', tone: 'ok', ref: 'Normal > 60', pos: 62, grad: 'linear-gradient(90deg,var(--urgent) 20%,var(--warn) 20% 40%,var(--ok) 40%)' },
            { k: 'Fasting glucose', v: '104', u: 'mg/dL', tone: 'warn', ref: 'Normal < 100', pos: 54, grad: 'linear-gradient(90deg,var(--ok) 48%,var(--warn) 48% 74%,var(--urgent) 74%)' }
        ],
        insight: 'Potassium at 3.4 is just under the floor and is an expected effect of your combination. Dr. Smith set the Lisinopril dose around it. Food corrects this; supplements can overshoot into dangerous territory.',
        ask: 'Why does potassium matter?'
    },
    {
        id: 'cardiac', name: 'Cardiac markers', date: 'Aug 24, 2026', flag: 'ok', flagText: 'Trending down',
        summary: 'Proteins released when heart muscle is stressed or damaged. These fall as you recover.',
        rows: [
            { k: 'Troponin I', v: '0.09', u: 'ng/mL', tone: 'warn', ref: 'Peak was 4.2 on admission', pos: 22, grad: 'linear-gradient(90deg,var(--ok) 30%,var(--warn) 30% 60%,var(--urgent) 60%)' },
            { k: 'BNP', v: '210', u: 'pg/mL', tone: 'warn', ref: 'Normal < 100', pos: 56, grad: 'linear-gradient(90deg,var(--ok) 40%,var(--warn) 40% 72%,var(--urgent) 72%)' }
        ],
        insight: 'Troponin has fallen from 4.2 to 0.09, which is the clearest sign the acute injury is over. BNP at 210 reflects a heart still working harder than normal, and it is the number your daily weight is really tracking.',
        ask: 'What does a BNP of 210 mean?'
    },
    {
        id: 'echo', name: 'Echocardiogram', date: 'Aug 23, 2026', flag: 'warn', flagText: 'Reduced function',
        summary: 'An ultrasound of your heart pumping. It measures how much blood leaves with each beat.',
        rows: [
            { k: 'Ejection fraction', v: '45', u: '%', tone: 'warn', ref: 'Normal 55 – 70', pos: 40, grad: 'linear-gradient(90deg,var(--urgent) 25%,var(--warn) 25% 50%,var(--ok) 50%)' },
            { k: 'Valve function', v: 'Normal', u: '', tone: 'ok', ref: 'No significant leak or narrowing' }
        ],
        insight: 'An ejection fraction of 45% is reduced but far from the worst case, and it commonly improves over three months on your current medicines. It is the single number Dr. Smith will be watching on Thursday.',
        ask: 'What does an ejection fraction of 45% mean?'
    }
];

function renderReports() {
    $('#reports-body').innerHTML = `
    <div class="card reveal">
      <div class="sect-h"><h3>Since your discharge</h3><span class="badge badge--warn">3 flagged</span></div>
      <p class="sm">Four sets of results from ${state.patient.hospital}. Every value is compared with the target for someone recovering from a cardiac arrest, which is stricter than the general population range.</p>
      <div class="med__foot mt">
        <button class="btn btn--primary btn--sm" data-say="Explain my results in plain English">${I.spark} Explain these to me</button>
        <button class="btn btn--line btn--sm" data-act="download" data-doc="Full results pack">${I.down} Download all</button>
      </div>
    </div>

    ${PANELS.map((p) => `
      <div class="card panel reveal" data-open="0">
        <button class="panel__head" data-act="panel" aria-expanded="false">
          <span class="avatar avatar--sq">${I.file}</span>
          <span class="grow tl-left">
            <span class="med__name">${p.name}</span>
            <span class="med__meta">${p.date}</span>
          </span>
          <span class="badge badge--${p.flag}">${p.flagText}</span>
          <span class="panel__chev">${I.chev}</span>
        </button>
        <div class="panel__body">
          <p class="sm">${p.summary}</p>
          ${p.rows.map((r) => `
            <div class="result">
              <div class="result__top"><span>${r.k}</span><span class="v" style="color:var(--${r.tone})">${r.v}<small>${r.u}</small></span></div>
              ${r.grad ? `<div class="range"><div class="range__bar" style="background:${r.grad}"><div class="range__pin" style="left:${r.pos}%"></div></div></div>` : ''}
              <div class="result__ref">${r.ref}</div>
            </div>`).join('')}
          <div class="insight"><div class="hd">${I.spark} What it means for you</div><p>${p.insight}</p></div>
          <div class="med__foot">
            <button class="btn btn--primary btn--sm" data-say="${esc(p.ask)}">Ask about this</button>
            <button class="btn btn--line btn--sm" data-act="download" data-doc="${p.name}">${I.down} Download PDF</button>
            <button class="btn btn--line btn--sm" data-say="Add ${esc(p.name.toLowerCase())} to my questions">Add to my questions</button>
          </div>
        </div>
      </div>`).join('')}

    <div class="insight reveal"><div class="hd">${I.clock} Next scheduled</div>
      <p>Repeat lipid and metabolic panels in three months, around November 24. Dr. Smith may order kidney and potassium bloods sooner given your ACE inhibitor.</p>
      <button class="btn btn--ghost btn--sm mt" data-say="When is my next blood test?">Ask about timing</button>
    </div>`;
    reveal();
}

/* ---------- Rides ---------- */
function renderTransport() {
    $('#transport-body').innerHTML = `
    <div class="card reveal">
      <div class="sect-h"><h3>Thursday's ride</h3><span class="badge badge--ok">${state.flags.ride ? 'Confirmed' : 'Booked'}</span></div>
      <div class="mapfaux"></div>
      <div class="mt">
        <div class="att__row"><span class="k">Pick-up</span><span class="v">Home · 10:45 AM</span></div>
        <div class="att__row"><span class="k">Drop-off</span><span class="v">Main Campus, Suite 402</span></div>
        <div class="att__row"><span class="k">Return</span><span class="v">Booked for 1:00 PM</span></div>
        <div class="att__row"><span class="k">Cost to you</span><span class="v" style="color:var(--ok)">None — covered benefit</span></div>
      </div>
      <div class="med__foot mt">
        <button class="btn btn--primary btn--sm" data-say="Confirm my ride">Confirm</button>
        <button class="btn btn--line btn--sm" data-say="Change my ride pick-up time">Change time</button>
        <button class="btn btn--line btn--sm" data-say="I need wheelchair access">Wheelchair access</button>
        <button class="btn btn--line btn--sm" data-say="Can my daughter come too?">Add a companion</button>
      </div>
    </div>

    <div class="insight reveal"><div class="hd">${I.shield} Why this is booked for you</div>
      <p>You should not drive for at least four weeks after a cardiac arrest. Missed appointments due to transport are one of the most common reasons recovery goes off track, so CareLink books a ride whenever a visit is scheduled.</p>
      <button class="btn btn--ghost btn--sm mt" data-say="When can I drive?">When can I drive again?</button>
    </div>

    <div class="card reveal">
      <div class="sect-h"><h3>Coming up</h3></div>
      <button class="rowlink" data-say="Book transport for rehab">
        <span class="avatar avatar--sq">${I.heart}</span>
        <span class="rowlink__body"><b>Cardiac rehab · day 6 onward</b><span>36 sessions, transport covered</span></span>${I.right}</button>
      <button class="rowlink" data-say="Book a ride to my pulmonology appointment">
        <span class="avatar avatar--sq">${I.calendar}</span>
        <span class="rowlink__body"><b>Dr. Chen · Sept 8</b><span>Video visit — no ride needed</span></span>${I.right}</button>
    </div>

    <button class="btn btn--primary btn--full reveal" data-say="Book me a ride">Book another ride <span class="nub">${I.right}</span></button>`;
    reveal();
}

/* ---------- Profile ---------- */
function renderProfile() {
    $('#profile-body').innerHTML = `
    <div class="card reveal"><div class="med__top">
      <span class="avatar avatar--lg">${state.patient.initials}</span>
      <div><div class="med__name lg">${state.patient.name}</div>
        <div class="med__meta">${state.patient.age} · ${state.patient.condition}</div>
        <span class="badge badge--brand mt-xs">${state.patient.id}</span></div>
    </div></div>

    <div class="card reveal">
      <div class="sect-h"><h3>Care team</h3></div>
      <div class="rowlink"><span class="avatar">SM</span>
        <span class="rowlink__body"><b>${state.caregiver.name}</b><span>${state.caregiver.rel} · read-only</span></span>
        <span class="badge badge--ok">Active</span></div>
      <div class="rowlink"><span class="avatar">${I.heart}</span>
        <span class="rowlink__body"><b>Dr. Sarah Smith</b><span>Lead cardiologist</span></span>
        <button class="btn btn--ghost btn--sm" data-say="Message Dr. Smith">Message</button></div>
      <div class="rowlink"><span class="avatar">${I.phone}</span>
        <span class="rowlink__body"><b>24/7 nurse line</b><span>Answers in about 40 seconds</span></span>
        <button class="btn btn--ghost btn--sm" data-act="nurse">Call</button></div>
    </div>

    <div class="card reveal">
      <div class="sect-h"><h3>Conditions</h3></div>
      <ul class="plain">
        <li><b>Cardiac arrest</b> — August 2026 · ejection fraction 45%</li>
        <li><b>Hypertension</b> — diagnosed 2018</li>
        <li><b>Type 2 diabetes</b> — diet controlled</li>
      </ul>
    </div>

    <div class="card reveal">
      <div class="sect-h"><h3>Connected</h3></div>
      <div class="rowlink"><span class="avatar avatar--sq">${I.watch}</span>
        <span class="rowlink__body"><b>Apple Watch</b><span>Streaming since Aug 24</span></span>
        <span class="badge badge--ok"><span class="dot dot--live"></span> Live</span></div>
      <div class="rowlink"><span class="avatar avatar--sq">${I.pill}</span>
        <span class="rowlink__body"><b>CVS · Elm Street</b><span>Delivery enabled</span></span>
        <span class="badge badge--mute">Linked</span></div>
    </div>

    <button class="btn btn--ghost btn--full reveal" data-open="settings">${I.cog} Settings and accessibility</button>`;
    reveal();
}

/* ============================================================
   Overlays
   ============================================================ */

function openSettings() {
    const v = layer(`<div class="sheet">
    <div class="sect-h"><h3>Settings</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
    <div class="setrow"><div class="setrow__body"><b>Appearance</b><span>Follows your device by default</span></div>
      <div class="segmented" id="set-theme">${['light', 'dark', 'system'].map((t) =>
        `<button data-theme="${t}" aria-pressed="${themePref === t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div></div>
    <div class="setrow"><div class="setrow__body"><b>Text size</b><span>Larger text across the app</span></div>
      <div class="segmented" id="set-size">${[['md', 'A'], ['lg', 'A+'], ['xl', 'A++']].map(([s, l]) =>
        `<button data-size="${s}" aria-pressed="${document.documentElement.dataset.size === s}">${l}</button>`).join('')}</div></div>
    <div class="setrow"><div class="setrow__body"><b>Caregiver alerts</b><span>${state.caregiver.name} hears only about missed doses</span></div>
      <button class="switch" role="switch" aria-checked="true" data-toggle aria-label="Caregiver alerts"></button></div>
    <div class="setrow"><div class="setrow__body"><b>Reminder sound</b><span>Repeats until the dose is marked done</span></div>
      <button class="switch" role="switch" aria-checked="true" data-toggle aria-label="Reminder sound"></button></div>
    <button class="btn btn--ghost btn--full" data-close>Done</button>
  </div>`);
    v.querySelectorAll('#set-theme button').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation(); themePref = b.dataset.theme; applyTheme(themePref);
        v.querySelectorAll('#set-theme button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
    v.querySelectorAll('#set-size button').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation(); applySize(b.dataset.size);
        v.querySelectorAll('#set-size button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
    v.querySelectorAll('[data-toggle]').forEach((s) => s.addEventListener('click', (e) => {
        e.stopPropagation(); s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
    }));
}

function openFeedback() {
    let rating = 0;
    const v = layer(`<div class="sheet">
    <div class="sect-h"><h3>How is CareLink doing?</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
    <p>This goes to the team building it, not to your doctors.</p>
    <div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button class="icon-btn" data-star="${n}" aria-label="${n} stars">${I.star}</button>`).join('')}</div>
    <textarea class="field" rows="3" placeholder="What would make this more useful?"></textarea>
    <button class="btn btn--primary btn--full" data-close data-submit>Send feedback</button>
  </div>`);
    v.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation(); rating = +b.dataset.star;
        v.querySelectorAll('[data-star]').forEach((x) => x.classList.toggle('on', +x.dataset.star <= rating));
    }));
    v.querySelector('[data-submit]').addEventListener('click', () => toast('Thank you — feedback sent'));
}

function openMore() {
    layer(`<div class="sheet">
    <div class="sect-h"><h3>More</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
    ${NAV.filter((n) => !n.tab).map((n) => `<button class="rowlink w100" data-act="goto" data-to="${n.id}" data-close>
      <span class="avatar avatar--sq">${I[n.icon]}</span><span class="rowlink__body"><b>${n.label}</b></span>${I.right}</button>`).join('')}
    <hr class="hair">
    <button class="rowlink w100" data-open="settings" data-close><span class="avatar avatar--sq">${I.cog}</span><span class="rowlink__body"><b>Settings</b></span>${I.right}</button>
    <button class="rowlink w100" data-open="feedback" data-close><span class="avatar avatar--sq">${I.star}</span><span class="rowlink__body"><b>Feedback</b></span>${I.right}</button>
  </div>`);
}

document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (!o) return;
    const fn = { settings: openSettings, feedback: openFeedback, prompts: openPrompts, more: openMore }[o.dataset.open];
    if (fn) setTimeout(fn, o.hasAttribute('data-close') ? 60 : 0);
});

/* ============================================================
   Onboarding
   ============================================================ */

const OB = [
    { art: 'shield', title: 'Let’s find your records', body: 'Enter the patient ID from your discharge papers. CareLink pulls your care plan straight from the hospital.', form: `<input class="field tc mono" id="pid" placeholder="PT-8924A" />`, cta: 'Find my records', act: 'fetch' },
    { art: 'spark', title: 'Welcome home, Andrew', body: 'Four medicines, two appointments and a twelve-week plan have synced from Cardiac Care Associates.\n\nI will keep track of all of it so you can concentrate on getting better.', cta: 'Continue', act: 'next' },
    { art: 'watch', title: 'Connect your watch', body: 'Heart rate, rhythm and oxygen stream into your record, so a change gets noticed early rather than at your next appointment.', cta: 'Connect', alt: 'Not now', act: 'watch' },
    { art: 'users', title: 'Add someone to your corner', body: 'They get read-only access and are alerted only if a dose is missed — not every time you take one.', form: `<input class="field" placeholder="Their email" /><input class="field mt-xs" placeholder="Their phone (optional)" />`, cta: 'Send invite', alt: 'Skip', act: 'finish' }
];

let obStep = 0;

function renderOb() {
    const s = OB[obStep];
    $('#ob-body').innerHTML = `
    <div class="ob__step on">
      <span class="mark mark--lg pulse-ring" id="ob-art">${I[s.art]}</span>
      <h1>${s.title}</h1>
      ${s.body.split('\n\n').map((p) => `<p>${p}</p>`).join('')}
      ${s.form || ''}
      <div class="ob__row">
        ${s.alt ? `<button class="btn btn--ghost btn--full" id="ob-alt">${s.alt}</button>` : ''}
        <button class="btn btn--primary btn--full" id="ob-cta">${s.cta}<span class="nub">${I.right}</span></button>
      </div>
    </div>`;
    $('#ob-dots').innerHTML = OB.map((_, i) => `<i class="${i === obStep ? 'on' : ''}"></i>`).join('');
    $('#ob-cta').onclick = () => obAct(OB[obStep].act);
    const alt = $('#ob-alt');
    if (alt) alt.onclick = () => (obStep === OB.length - 1 ? finishOb() : (obStep++, renderOb()));
    const pid = $('#pid');
    if (pid) pid.onkeydown = (e) => { if (e.key === 'Enter') obAct('fetch'); };
}

async function obAct(act) {
    if (act === 'fetch') {
        const v = $('#pid').value.trim();
        if (v.length < 3) { $('#pid').classList.add('bad'); $('#pid').placeholder = 'Enter your patient ID'; return; }
        $('#ob-body').innerHTML = `<div class="ob__step on tc pad">
      <div class="spinner"></div><h1 class="sm-h">Locating your records</h1>
      <p>Connecting securely to Cardiac Care Associates.</p></div>`;
        await wait(1800);
        obStep = 1; renderOb(); return;
    }
    if (act === 'watch') {
        $('#ob-art').classList.add('live');
        $('#ob-cta').textContent = 'Pairing…'; $('#ob-cta').disabled = true;
        await wait(2000);
        $('#ob-art').classList.remove('live');
        obStep = 3; renderOb(); return;
    }
    if (act === 'finish') { toast(`Invite sent to ${state.caregiver.name}`); finishOb(); return; }
    obStep++; renderOb();
}

function finishOb() {
    go('s-chat');
    thread().innerHTML = `<div class="daysep">Today</div>`;
    pushMsg({
        role: 'ai',
        text: `Good morning ${state.patient.first}. **Day ${state.day}** since you came home, and everything looks steady.\n\n- **Medicines** — 2 of 4 taken. Evening pair at 8 PM.\n- **Vitals** — heart rate 72, blood pressure 118/76, weight unchanged.\n- **Thursday** — cardiology with Dr. Smith. Ride booked.\n\nAsk me anything. The questions people keep to themselves — food, driving, money, feeling low — are the ones worth asking.`
    });
    setChips();
}

/* ============================================================
   Boot
   ============================================================ */

buildNav();
$('#chat-mark').innerHTML = I.spark;
$('#btn-prompts').innerHTML = I.book;
$('#btn-send').innerHTML = I.send;
$('#btn-mic').innerHTML = I.mic;
$('#btn-settings-top').innerHTML = I.cog;
$('#btn-visit-back').innerHTML = I.left;

$('#composer').addEventListener('input', () => { autoGrow(); syncSend(); });
$('#composer').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send($('#composer').value); }
});
$('#btn-send').addEventListener('click', () => send($('#composer').value));
$('#btn-mic').addEventListener('click', () => toast('Voice input is not enabled in this demo', 'mic'));
$$('#mode-switch button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('.veil')?.remove(); });

renderOb();
go('s-welcome');
