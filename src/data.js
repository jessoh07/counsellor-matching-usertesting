/* Mock data for UserTesting prototype. Fictional counsellors only. No network calls.
   Language is the only hard filter; other preferences affect ranking (Best fit) only. */
const DATA = (function () {
  'use strict';
  const LANGUAGES_POPULAR = ['Arabic', 'Cantonese', 'Farsi', 'Hindi', 'Mandarin', 'Portuguese', 'Spanish', 'Tamil', 'Ukrainian', 'Vietnamese'];
  const LANGUAGES_MORE = [
    'Afrikaans', 'Albanian', 'Amharic', 'Armenian', 'Bengali', 'Bosnian', 'Bulgarian', 'Croatian', 'Czech', 'Dutch',
    'Filipino (Tagalog)', 'Finnish', 'German', 'Greek', 'Gujarati', 'Hebrew', 'Hungarian', 'Italian', 'Japanese', 'Korean',
    'Malay', 'Nepali', 'Polish', 'Punjabi', 'Romanian', 'Russian', 'Serbian', 'Somali', 'Swahili', 'Swedish',
    'Turkish', 'Urdu', 'American Sign Language', 'Langue des signes qu\u00e9b\u00e9coise',
  ];
  const CATEGORIES = [
    { id: 'format', label: 'Modality', weight: 0, required: true, helper: 'Select at least one: Video or Voice.', options: ['Video', 'Voice'] },
    { id: 'language', label: 'Language', weight: 0, required: true, search: 'Search languages',
      helper: 'Select at least one: English or French. You can also select additional languages.',
      options: ['English', 'French'].concat(LANGUAGES_POPULAR, LANGUAGES_MORE) },
    { id: 'availability', label: 'Availability', weight: 1, options: ['Weekday daytime', 'Weekday evening', 'Weekend day', 'Weekend evening'] },
    { id: 'specialty', label: 'Specialty', weight: 2, search: 'Search specialties',
      options: ['Anxiety', 'Body Positivity', 'Chronic illness or pain', 'Continuous displacement or homelessness', 'Depression',
        'Eating Disorders', 'Gender-affirming care (TGNB)', 'Grief and Loss', 'Learning or intellectual disabilities',
        'Life Coaching', 'Parenting', 'Trauma', 'Addiction', 'Anger management', 'Career stress', 'Couples and relationships',
        'Perinatal mental health', 'Sleep', 'Stress', 'Work-life balance'] },
    { id: 'gender', label: 'Gender identity', weight: 1, options: ['Woman', 'Man', 'Non-Binary', 'Trans Woman', 'Trans Man', 'Two-Spirit', 'Genderqueer'] },
    { id: 'designation', label: 'Designation', weight: 0, options: ['Registered Psychotherapist', 'Clinical Counsellor', 'Social Worker', 'Psychologist', 'Marriage and Family Therapist'] },
    { id: 'lived', label: 'Lived experience', weight: 1, search: 'Search lived experience',
      options: ['2SLGBTQIA+ experience', 'Lived experience as a caregiver', 'Lived experience as a person with a disability',
        'Lived experience as a parent', 'Lived experience as an immigrant or refugee', 'Lived experience with addiction recovery',
        'Lived experience with chronic illness', 'Neurodivergent experience'] },
    { id: 'diagnosis', label: 'Diagnosis', weight: 2, search: 'Search diagnoses',
      options: ['Adjustment Disorder', 'ADHD', 'Anxiety Disorder', 'Autism Spectrum Disorder', 'Bipolar Disorder',
        'Borderline Personality Disorder', 'Eating Disorder', 'Major Depressive Disorder', 'Obsessive-Compulsive Disorder',
        'Panic Disorder', 'Post-Traumatic Stress Disorder', 'Social Anxiety Disorder'] },
    { id: 'approach', label: 'Approach to care', weight: 1, search: 'Search approaches',
      options: ['Acceptance and Commitment Therapy', 'Cognitive Behavioural Therapy', 'Dialectical Behaviour Therapy', 'EMDR',
        'Mindfulness-based', 'Narrative therapy', 'Person-centred', 'Psychodynamic', 'Solution-focused', 'Trauma-informed'] },
    { id: 'religion', label: 'Religious or spirituality expertise', weight: 1,
      options: ['Buddhist', 'Christian', 'Hindu', 'Indigenous spirituality', 'Jewish', 'Muslim', 'Sikh', 'Spiritual but not religious'] },
    { id: 'race', label: 'Racial or ethnic background', weight: 1,
      options: ['Black', 'East Asian', 'Indigenous', 'Latin American', 'Middle Eastern or North African', 'South Asian',
        'Southeast Asian', 'White', 'Mixed heritage'] },
  ];
  const DESIGNATION_DISPLAY = { 'Registered Psychotherapist': 'Psychotherapist', 'Social Worker': "Social Worker - Master's" };
  const FIELD = { format: 'format', language: 'languages', availability: 'availability', specialty: 'specialties', gender: 'gender',
    designation: 'designations', lived: 'lived', diagnosis: 'diagnosis', approach: 'approach', religion: 'religion', race: 'race' };

  /* First-time instant matching: required defaults only (D-01 / ALL-ENT-004). */
  const INITIAL_STATE = {
    format: ['Video', 'Voice'],
    language: ['English'],
    availability: [],
    specialty: [],
    gender: [],
    designation: [],
    lived: [],
    diagnosis: [],
    approach: [],
    religion: [],
    race: [],
  };

  const PORTRAITS = {
    c01: 'assets/portraits/c01.jpg',
    c02: 'assets/portraits/c02.jpg',
    c03: 'assets/portraits/c03.jpg',
    c04: 'assets/portraits/c04.jpg',
    c05: 'assets/portraits/c05.jpg',
    c06: 'assets/portraits/c06.jpg',
    c07: 'assets/portraits/c07.jpg',
    c08: 'assets/portraits/c08.jpg',
    c09: 'assets/portraits/c09.jpg',
    c10: 'assets/portraits/c10.jpg',
  };

  const RP = 'Registered Psychotherapist', CC = 'Clinical Counsellor', SW = 'Social Worker', PSY = 'Psychologist';
  const FB = 'Weekday daytime', FE = 'Weekday evening', WD = 'Weekend day', WE = 'Weekend evening';
  function c(id, name, pronouns, gender, languages, designations, specialties, extra) {
    return Object.assign({ id, name, pronouns, gender, languages, designations, specialties,
      diagnosis: [], approach: [], religion: [], race: [], lived: [], availability: [], format: ['Video', 'Voice'],
      next: '2025-03-04T09:00', effectiveness: 0.6, capacity: 0.6 }, extra);
  }
  const COUNSELLORS = [
    c('c01', 'Maren Ellison', 'She/Her', ['Woman'], ['English', 'Spanish', 'Portuguese'], [RP, SW],
      ['Anxiety', 'Life Coaching', 'Grief and Loss', 'Depression'], { availability: [FB, FE], next: '2025-02-26T09:00', effectiveness: 0.9, capacity: 0.9, diagnosis: ['Anxiety Disorder'], approach: ['Mindfulness-based'] }),
    c('c02', 'Tobias Wren', 'He/Him', ['Man'], ['English', 'French'], [RP, CC],
      ['Eating Disorders', 'Anxiety', 'Trauma', 'Life Coaching'], { availability: [FE, WE], format: ['Video'], next: '2025-02-25T14:00', effectiveness: 0.9, capacity: 0.5 }),
    c('c03', 'Imani Castellan', 'She/Her', ['Woman'], ['English', 'French', 'Italian'], [CC, SW],
      ['Anxiety', 'Life Coaching', 'Body Positivity', 'Trauma'], { availability: [FE, WD], next: '2025-02-27T10:30', effectiveness: 0.7, capacity: 0.8 }),
    c('c04', 'Jules Verrault', 'They/Them', ['Non-Binary'], ['French'], [CC, SW],
      ['Life Coaching', 'Parenting', 'Body Positivity'], { availability: [FB], format: ['Voice'], next: '2025-03-03T11:00', effectiveness: 0.6, capacity: 0.9 }),
    c('c05', 'Priyanka Dovar', 'She/Her', ['Woman'], ['English', 'Hindi', 'Tamil'], [RP],
      ['Gender-affirming care (TGNB)', 'Anxiety', 'Life Coaching', 'Trauma'], { availability: [FE, WD], next: '2025-02-28T16:00', effectiveness: 0.85, capacity: 0.4 }),
    c('c06', 'Callum Ardent', 'He/Him', ['Man'], ['English'], [RP, CC],
      ['Anger management', 'Depression', 'Life Coaching', 'Anxiety'], { availability: [FE, WD, WE], next: '2025-02-26T11:00', effectiveness: 0.7, capacity: 0.9 }),
    c('c07', 'Noor Alvarez', 'She/Her, They/Them', ['Woman', 'Non-Binary'], ['English', 'French', 'Arabic'], [CC, SW],
      ['Chronic illness or pain', 'Life Coaching', 'Parenting', 'Stress'], { availability: [FB, FE, WD], format: ['Voice'], next: '2025-03-01T09:30', effectiveness: 0.8, capacity: 0.5 }),
    c('c08', 'Theo Brandt', 'He/Him', ['Man'], ['English', 'German'], [SW, CC],
      ['Body Positivity', 'Anxiety', 'Continuous displacement or homelessness', 'Learning or intellectual disabilities'], { availability: [FE, WE], next: '2025-03-02T15:00', effectiveness: 0.65, capacity: 0.7 }),
    c('c09', 'Esme Calloway', 'She/Her', ['Woman'], ['English'], [PSY, RP],
      ['Trauma', 'Depression', 'Grief and Loss', 'Anxiety'], { availability: [FB, FE, WD], next: '2025-02-27T13:00', effectiveness: 0.95, capacity: 0.5 }),
    c('c10', 'Wren Sutherland', 'They/Them', ['Non-Binary'], ['English', 'Spanish'], [SW, CC],
      ['Gender-affirming care (TGNB)', 'Anxiety', 'Body Positivity', 'Depression'], { availability: [FE, WE], next: '2025-02-28T12:00', effectiveness: 0.75, capacity: 0.6 }),
  ];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ordinal = (n) => { const v = n % 100; return (v >= 11 && v <= 13) ? n + 'th' : n + (['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
  function nextLabel(iso) {
    const m = iso.match(/(\d+)-(\d+)-(\d+)T(\d+):(\d+)/);
    const d = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    const h = d.getHours();
    return DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + ordinal(d.getDate()) + ', ' + (h % 12 === 0 ? 12 : h % 12) + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM');
  }
  const hasRequiredLanguage = (l) => l.includes('English') || l.includes('French');
  const hasRequiredFormat = (f) => f.includes('Video') || f.includes('Voice');
  function categoryDraftError(catId, draft) {
    if (catId === 'language' && !hasRequiredLanguage(draft.language)) return 'language';
    if (catId === 'format' && !hasRequiredFormat(draft.format)) return 'modality';
    return null;
  }
  function evaluate(cn, applied) {
    let raw = 0; let meets = 0;
    CATEGORIES.forEach((cat) => {
      const sel = applied[cat.id];
      if (!sel.length) return;
      const hit = sel.filter((v) => cn[FIELD[cat.id]].includes(v));
      if (cat.id === 'language' || cat.id === 'format') { meets += hit.length; return; }
      raw += cat.weight * (hit.length / sel.length);
      meets += hit.length;
    });
    raw += cn.effectiveness + cn.capacity;
    return { c: cn, raw, meets };
  }
  function computeResults(applied, sort) {
    const rows = COUNSELLORS.filter((cn) => applied.language.some((l) => cn.languages.includes(l))).map((cn) => evaluate(cn, applied));
    const byName = (a, b) => a.c.name.localeCompare(b.c.name);
    const byNext = (a, b) => a.c.next.localeCompare(b.c.next) || byName(a, b);
    if (sort === 'next') rows.sort(byNext); else rows.sort((a, b) => (b.raw - a.raw) || byNext(a, b));
    return rows;
  }
  function portraitSrc(id) { return PORTRAITS[id] || 'assets/portraits/avatar.png'; }
  return { CATEGORIES, COUNSELLORS, INITIAL_STATE, DESIGNATION_DISPLAY, computeResults, categoryDraftError, nextLabel, portraitSrc };
})();