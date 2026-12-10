const Wedding = (() => {
  const copy = {
    pageTitle: ['Ravindu and Nisalki | Our Wedding', 'නිසල්කි සහ රවිදු | අපේ විවාහ මංගල්‍යය'],
    description: ['Join Ravindu and Nisalki on 27 January 2027 at Ligness Green Odyssey, Wanduramba. The Poruwa ceremony begins at 9:29 a.m.', '2027 ජනවාරි 27 දින වඳුරඹ ලිග්නස් ග්‍රීන් ඔඩිසි හි පැවැත්වෙන නිසල්කි සහ රවිදුගේ විවාහ මංගල්‍යයට ඔබට ආරාධනා. පෝරුවේ චාරිත්‍ර පෙ.ව. 9:29 ට ආරම්භ වේ.'],
    bride: ['Nisalki', 'නිසල්කි'],
    firstName: ['Ravindu', 'නිසල්කි'],
    secondName: ['Nisalki', 'රවිදු'],
    and: ['&', 'සහ'],
    groom: ['Ravindu', 'රවිදු'],
    initials: ['R · N', 'නි · ර'],
    familyOne: ['Mr. & Mrs. Liyanagama', 'ලියනගම මහත්මයා සහ මහත්මිය'],
    familyTwo: ['Mr. & Mrs. Samarathunga', 'සමරතුංග මහත්මයා සහ මහත්මිය'],
    togetherWith: ['together with', 'සමඟ'],
    familyRequest: ['Warmly request the pleasure of your company at the wedding celebration of Ravindu and Nisalki.', 'නිසල්කි සහ රවිදුගේ විවාහ මංගල්‍යයට සහභාගි වීමට ඔබට සාදරයෙන් ආරාධනා කරති.'],
    language: ['Invitation language', 'ආරාධනා පත්‍රයේ භාෂාව'],
    skip: ['Skip to invitation', 'ආරාධනයට පිවිසෙන්න'],
    weddingOf: ['The wedding of', 'විවාහ මංගල්‍යය'],
    introAlt: ['An illustrated Sri Lankan bride and groom meet beneath a golden floral arch', 'රන් පැහැති මල් තොරණක් යට හමුවන ශ්‍රී ලාංකික මනාල යුවළක චිත්‍රයක්'],
    tap: ['Tap anywhere to open', 'විවෘත කිරීමට තිරය ස්පර්ශ කරන්න'],
    home: ['Back to the beginning', 'නැවත මුලට'],
    menu: ['Menu', 'මෙනුව'],
    navigation: ['Main navigation', 'ප්‍රධාන මෙනුව'],
    story: ['Our families', 'අපේ පවුල්'],
    theDay: ['The day', 'මංගල දිනය'],
    venue: ['Venue', 'ස්ථානය'],
    album: ['Album', 'ඡායාරූප'],
    rsvp: ['RSVP', 'පැමිණීම තහවුරු කරන්න'],
    soundOpen: ['Open with music', 'සංගීතය සමඟ විවෘත කරන්න'],
    soundPlay: ['Play music', 'සංගීතය අරඹන්න'],
    soundPause: ['Pause music', 'සංගීතය නවත්වන්න'],
    soundRetry: ['Try music again', 'සංගීතය නැවත උත්සාහ කරන්න'],
    tour: ['Auto-scroll', 'ස්වයං ධාවනය'],
    tourStart: ['Start auto-scroll', 'ස්වයං ධාවනය අරඹන්න'],
    tourPause: ['Pause auto-scroll', 'ස්වයං ධාවනය නවත්වන්න'],
    tourResume: ['Resume auto-scroll', 'ස්වයං ධාවනය යළි අරඹන්න'],
    tourReplay: ['Replay auto-scroll', 'ස්වයං ධාවනය නැවත මුල සිට'],
    together: ['Together with their families', 'දෙපාර්ශ්වයේ පවුල් සමඟ'],
    date: ['Wednesday, 27 January 2027', '2027 ජනවාරි 27 බදාදා'],
    heroNote: ['Join us at Ligness Green Odyssey, Galle Road, Wanduramba.', 'වඳුරඹ ගාලු පාරේ ලිග්නස් ග්‍රීන් ඔඩිසි හිදී අප සමඟ එක්වන්න.'],
    view: ['View invitation', 'ආරාධනය බලන්න'],
    portraitAlt: ['Sample portrait of the couple smiling at one another on a garden path', 'උද්‍යාන මාවතක එකිනෙකා දෙස බලා සිනාසෙන යුවළකගේ ආදර්ශ ඡායාරූපයක්'],
    note: ['A warm invitation', 'සාදර ආරාධනයයි'],
    signature: ['With love,', 'ආදරයෙන්,'],
    receptionTitle: ['Wedding details', 'මංගල උත්සවයේ විස්තර'],
    estate: ['Ligness Green Odyssey', 'ලිග්නස් ග්‍රීන් ඔඩිසි'],
    city: ['Wanduramba', 'වඳුරඹ'],
    weekday: ['Wednesday', 'බදාදා'],
    month: ['January', 'ජනවාරි'],
    times: ['Wedding day times', 'මංගල දිනයේ වේලාවන්'],
    arrival: ['Celebration begins', 'මංගල උත්සවය ආරම්භය'],
    poruwa: ['Poruwa ceremony', 'පෝරුවේ චාරිත්‍ර'],
    departure: ['Celebration concludes', 'මංගල උත්සවය අවසන්'],
    eventHours: ['8:00 a.m. – 4:30 p.m.', 'පෙ.ව. 8:00 – ප.ව. 4:30'],
    welcomeTime: ['8:00 a.m.', 'පෙ.ව. 8:00'],
    ceremonyTime: ['9:29 a.m.', 'පෙ.ව. 9:29'],
    endTime: ['4:30 p.m.', 'ප.ව. 4:30'],
    poruwaAt: ['Poruwa ceremony at 9:29 a.m.', 'පෝරුවේ චාරිත්‍ර පෙ.ව. 9:29 ට'],
    countdown: ['Countdown to the Poruwa ceremony', 'පෝරුවේ චාරිත්‍ර ආරම්භයට තව'],
    days: ['Days', 'දින'],
    hours: ['Hours', 'පැය'],
    minutes: ['Minutes', 'මිනිත්තු'],
    seconds: ['Seconds', 'තත්පර'],
    mon: ['Mon', 'සඳු'],
    tue: ['Tue', 'අඟ'],
    wed: ['Wed', 'බදා'],
    thu: ['Thu', 'බ්‍රහ'],
    fri: ['Fri', 'සිකු'],
    sat: ['Sat', 'සෙන'],
    sun: ['Sun', 'ඉරි'],
    weddingDay: ['January 27, wedding day', 'ජනවාරි 27, විවාහ මංගල්‍ය දිනය'],
    addCalendar: ['Add to your calendar', 'දින දර්ශනයට එක් කරන්න'],
    confirm: ['Confirm attendance', 'පැමිණීම තහවුරු කරන්න'],
    schedule: ['On the wedding day', 'මංගල දිනයේ වැඩසටහන'],
    addressLine1: ['Galle Road, Wanduramba', 'ගාලු පාර, වඳුරඹ'],
    addressLine2: ['Sri Lanka', 'ශ්‍රී ලංකාව'],
    maps: ['Open in Maps', 'සිතියමේ බලන්න'],
    mapAlt: ['Map of Ligness Green Odyssey in Wanduramba', 'වඳුරඹ ලිග්නස් ග්‍රීන් ඔඩිසි ස්ථානයේ සිතියම'],
    gallery: ['Photo gallery', 'ඡායාරූප එකතුව'],
    illustrationNote: ['Illustrative images', 'නිදර්ශන රූප'],
    weddingPhotos: ['Wedding photos', 'මංගල ඡායාරූප'],
    carousel: ['Carousel', 'ඡායාරූප පෙළ'],
    previousPhoto: ['Previous photo', 'පෙර ඡායාරූපය'],
    nextPhoto: ['Next photo', 'ඊළඟ ඡායාරූපය'],
    choosePhoto: ['Choose a photo', 'ඡායාරූපයක් තෝරන්න'],
    photoTree: ['Under the rain tree', 'මාර ගස යට'],
    photoShore: ['Along the shore', 'වෙරළ තීරයේ'],
    photoDinner: ['Dinner in the garden', 'උද්‍යානයේ රාත්‍රී භෝජනය'],
    photoRings: ['The invitation and rings', 'ආරාධනා පත්‍රය සහ මුදු'],
    photoVeranda: ['The estate veranda', 'පරිශ්‍රයේ ඉස්තෝප්පුව'],
    altTree: ["The bride leaning her head on the groom's shoulder under a rain tree", 'මාර ගසක් යට මනාලයාගේ උරහිසට හිස තබා සිටින මනාලිය'],
    altShore: ['The couple walking barefoot beside the sea at golden hour', 'හිරු බැස යන වේලාවේ වෙරළේ පාවහන් නොමැතිව ඇවිදින යුවළ'],
    altDinner: ['An outdoor dinner table set with linen and ivory flowers', 'ලිනන් රෙදි සහ ඇත්දළ පැහැති මල්වලින් සැරසූ එළිමහන් භෝජන මේසයක්'],
    altRings: ['Wedding rings beside flowers and an invitation card', 'මල් සහ ආරාධනා පත්‍රයක් අසල ඇති මංගල මුදු'],
    altVeranda: ['The couple walking hand in hand across the estate veranda', 'පරිශ්‍රයේ ඉස්තෝප්පුව හරහා අතින් අල්ලාගෙන ඇවිදින යුවළ'],
    photoCount: ['{current} of {total}', '{total} න් {current}'],
    showNumbered: ['Show photo {current}: {caption}', '{current} වන ඡායාරූපය බලන්න: {caption}'],
    showPhoto: ['Show photo: {caption}', 'ඡායාරූපය බලන්න: {caption}'],
    fullPhoto: ['Open full-size photo: {alt}', 'සම්පූර්ණ ඡායාරූපය විවෘත කරන්න: {alt}'],
    closePhoto: ['Close photo', 'ඡායාරූපය වසන්න'],
    previous: ['Previous', 'පෙර'],
    next: ['Next', 'ඊළඟ'],
    contacts: ['Contact', 'සම්බන්ධ කරගන්න'],
    contactIntro: ['Phone Ravindu or Nisalki with any questions or to let us know you can join us.', 'විමසීම් සඳහා හෝ ඔබේ පැමිණීම දැනුම් දීමට රවිදු හෝ නිසල්කි අමතන්න.'],
    footer: ['27 January 2027 · Wanduramba, Sri Lanka', '2027 ජනවාරි 27 · වඳුරඹ, ශ්‍රී ලංකාව'],
    guestHeading: ['Especially invited', 'විශේෂයෙන් ආරාධිත'],
    inviteSingle: ['Invitation for you only', 'මෙම ආරාධනය ඔබට පමණි'],
    inviteCouple: ['Invitation for two', 'මෙම ආරාධනය ඔබ දෙපළටයි'],
    inviteFamily: ['Invitation for the whole family', 'මෙම ආරාධනය ඔබ ඇතුළු පවුලේ සැමටයි'],
    calendarSummary: ['{names} - Wedding', '{names} - විවාහ මංගල්‍යය'],
    calendarDescription: ['Celebration from 8:00 a.m. to 4:30 p.m. Sri Lanka time. Poruwa ceremony at 9:29 a.m.', 'ශ්‍රී ලංකා වේලාවෙන් පෙ.ව. 8:00 සිට ප.ව. 4:30 දක්වා මංගල උත්සවය පැවැත්වේ. පෝරුවේ චාරිත්‍ර පෙ.ව. 9:29 ට.'],
  };
  const invitations = Object.freeze({ single: 'inviteSingle', couple: 'inviteCouple', family: 'inviteFamily' });
  const eventDate = '2027-01-27';
  const sriLankaOffset = '+05:30';
  const toCalendarUTC = (localTime) => new Date(eventDate + 'T' + localTime + sriLankaOffset)
    .toISOString().replace(/[-:]|\.\d+/g, '');
  const event = Object.freeze({
    date: eventDate,
    ceremony: eventDate + 'T09:29:00' + sriLankaOffset,
    calendarStart: toCalendarUTC('08:00:00'),
    calendarEnd: toCalendarUTC('16:30:00'),
  });
  const contacts = Object.freeze({
    groom: Object.freeze({ number: '071-7602138', tel: '+94717602138' }),
    bride: Object.freeze({ number: '071-3231031', tel: '+94713231031' }),
  });

  function isLanguage(language) {
    return language === 'en' || language === 'si';
  }

  function text(language, key, substitutions = {}) {
    const value = copy[key]?.[language === 'si' ? 1 : 0];
    if (value === undefined) throw new Error('Missing translation: ' + key);
    return value.replace(/\{(\w+)\}/g, (match, name) => substitutions[name] ?? match);
  }

  function names(language) {
    return ['firstName', 'and', 'secondName'].map((key) => text(language, key)).join(' ');
  }

  function cleanName(value) {
    const name = String(value ?? '').normalize('NFC')
      .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
      .replace(/\s+/gu, ' ').trim();
    return Array.from(name).slice(0, 100).join('').trim();
  }

  function guestFromURL(url) {
    const values = url.searchParams;
    const type = values.get('invite');
    const en = cleanName(values.get('guest'));
    const si = cleanName(values.get('guest-si'));
    if (!Object.hasOwn(invitations, type) || !(en || si)) return null;
    return { type, en, si };
  }

  function guestDisplay(guest, language) {
    if (!guest) return '';
    return guest[language] || guest[language === 'si' ? 'en' : 'si'];
  }

  function invitationURL(base, guest, language) {
    const url = new URL(base);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Use an HTTP or HTTPS invitation URL.');
    url.hash = '';
    for (const key of ['guest', 'guest-si', 'invite', 'lang']) url.searchParams.delete(key);
    if (guest.en) url.searchParams.set('guest', guest.en);
    if (guest.si) url.searchParams.set('guest-si', guest.si);
    url.searchParams.set('invite', guest.type);
    url.searchParams.set('lang', language);
    return url;
  }

  return { text, names, cleanName, isLanguage, invitations, event, contacts, guestFromURL, guestDisplay, invitationURL };
})();
