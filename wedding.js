const Wedding = (() => {
  const copy = {
    pageTitle: ['Nisalki and Ravindu | Our Wedding', 'නිසල්කි සහ රවිදු | අපේ විවාහ මංගල්‍යය'],
    description: ['Join Nisalki and Ravindu for a garden wedding in Bentota on February 14, 2027.', '2027 පෙබරවාරි 14 වන දින බෙන්තොටදී පැවැත්වෙන නිසල්කි සහ රවිදුගේ විවාහ මංගල්‍යයට ඔබට ආරාධනා.'],
    bride: ['Nisalki', 'නිසල්කි'],
    and: ['and', 'සහ'],
    groom: ['Ravindu', 'රවිදු'],
    initials: ['N · R', 'නි · ර'],
    language: ['Invitation language', 'ආරාධනා පත්‍රයේ භාෂාව'],
    skip: ['Skip to invitation', 'ආරාධනයට පිවිසෙන්න'],
    weddingOf: ['The wedding of', 'විවාහ මංගල්‍යය'],
    introAlt: ['An illustrated Sri Lankan bride and groom meet beneath a golden floral arch', 'රන් පැහැති මල් තොරණක් යට හමුවන ශ්‍රී ලාංකික මනාල යුවළක චිත්‍රයක්'],
    tap: ['Tap anywhere to open', 'විවෘත කිරීමට තිරය ස්පර්ශ කරන්න'],
    home: ['Back to the beginning', 'නැවත මුලට'],
    menu: ['Menu', 'මෙනුව'],
    navigation: ['Main navigation', 'ප්‍රධාන මෙනුව'],
    story: ['Our story', 'අපේ කතාව'],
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
    date: ['Sunday, 14 February 2027', '2027 පෙබරවාරි 14 ඉරිදා'],
    heroNote: ['Please join us for our wedding in Bentota, Sri Lanka.', 'ශ්‍රී ලංකාවේ බෙන්තොටදී පැවැත්වෙන අපේ විවාහ මංගල්‍යයට සහභාගි වීමට ඔබට ආරාධනා.'],
    view: ['View invitation', 'ආරාධනය බලන්න'],
    portraitAlt: ['Sample portrait of the couple smiling at one another on a garden path', 'උද්‍යාන මාවතක එකිනෙකා දෙස බලා සිනාසෙන යුවළකගේ ආදර්ශ ඡායාරූපයක්'],
    note: ['A note from us', 'අපෙන් ඔබට'],
    welcomeTitle: ['We’d love to have you there.', 'ඔබත් අප සමඟ එක්වන්න.'],
    welcomeBody: ['With the blessing of our families, we invite you to celebrate our wedding. It means a lot to spend this day with the people who have been part of our lives.', 'අපේ පවුල්වල ආශීර්වාදය සමඟ අපේ විවාහ මංගල්‍යය සැමරීමට ඔබට ආරාධනා කරමු. අපේ ජීවිතයට සමීප වූ ඔබ සමඟ මේ දිනය ගත කිරීම අපට මහත් සතුටක්.'],
    signature: ['With love,', 'ආදරයෙන්,'],
    hello: ['The first hello', 'මුල් හමුවීම'],
    helloBody: ['A rainy afternoon, one borrowed umbrella, and coffee that lasted until closing time.', 'වැසි වැටුණු සවසක එක කුඩයක් යට හමු වී, කෝපිහල වසන තුරු අපි කතා කළෙමු.'],
    trip: ['Our first big trip', 'අපේ පළමු දිගු ගමන'],
    tripBody: ['We packed two bags, missed three trains, and still talk about that trip.', 'බෑග් දෙකක් අරගෙන පිටත් වුණත් දුම්රිය තුනක් මඟ හැරුණා. අදත් අපි ඒ ගමන ගැන කතා කරමු.'],
    engaged: ['The easiest yes', 'අපේ විවාහ ගිවිස ගැනීම'],
    engagedBody: ['On a quiet stretch of coast, under a sky full of stars, we got engaged.', 'තරු පිරුණු අහසක් යට, නිහඬ වෙරළ තීරයකදී අපි විවාහ ගිවිස ගත්තෙමු.'],
    receptionTitle: ['Reception details', 'මංගල උත්සවයේ විස්තර'],
    estate: ['Willowmere Garden Estate', 'විලෝමියර් උද්‍යාන පරිශ්‍රය'],
    city: ['Bentota', 'බෙන්තොට'],
    evening: ['PM', 'ප.ව.'],
    sunday: ['Sunday', 'ඉරිදා'],
    month: ['February', 'පෙබරවාරි'],
    times: ['Wedding day times', 'මංගල දිනයේ වේලාවන්'],
    welcome: ['Welcome', 'පිළිගැනීම'],
    ceremony: ['Ceremony', 'විවාහ චාරිත්‍ර'],
    reception: ['Reception', 'මංගල සාදය'],
    welcomeTime: ['4:00 PM', 'ප.ව. 4:00'],
    ceremonyTime: ['4:30 PM', 'ප.ව. 4:30'],
    receptionTime: ['6:30 PM', 'ප.ව. 6:30'],
    countdown: ['Countdown to the ceremony', 'විවාහ චාරිත්‍ර ආරම්භයට තව'],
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
    weddingDay: ['February 14, wedding day', 'පෙබරවාරි 14, විවාහ මංගල්‍ය දිනය'],
    addCalendar: ['Add to your calendar', 'දින දර්ශනයට එක් කරන්න'],
    confirm: ['Confirm attendance', 'පැමිණීම තහවුරු කරන්න'],
    schedule: ['On the wedding day', 'මංගල දිනයේ වැඩසටහන'],
    drinks: ['Welcome drinks', 'පිළිගැනීමේ පාන'],
    courtyard: ['The Rose Courtyard', 'රෝස මල් අංගණය'],
    gardenCeremony: ['Garden ceremony', 'උද්‍යානයේ විවාහ චාරිත්‍ර'],
    willow: ['The Willow Garden', 'විලෝ උද්‍යානය'],
    dinner: ['Dinner & dancing', 'රාත්‍රී භෝජනය සහ නර්තනය'],
    glasshouse: ['The Glasshouse', 'වීදුරු මණ්ඩපය'],
    estateName: ['Willowmere', 'විලෝමියර්'],
    estateKind: ['Garden Estate', 'උද්‍යාන පරිශ්‍රය'],
    addressLine1: ['Lake Road, Bentota', 'වැව පාර, බෙන්තොට'],
    addressLine2: ['Southern Province, Sri Lanka', 'දකුණු පළාත, ශ්‍රී ලංකාව'],
    travel: ['Complimentary shuttles leave central Bentota from 3:15 PM. Pick-up details will follow.', 'නොමිලේ ප්‍රවාහන සේවාව ප.ව. 3:15 සිට බෙන්තොට නගර මධ්‍යයෙන් පිටත් වේ. රැගෙන යන ස්ථාන පසුව දැනුම් දෙන්නෙමු.'],
    maps: ['Open in Maps', 'සිතියමේ බලන්න'],
    askTravel: ['Ask about travel', 'ගමන් විස්තර විමසන්න'],
    travelSubject: ['Wedding travel question', 'විවාහ මංගල්‍යයේ ගමන් විස්තර'],
    mapAlt: ['Sample venue location near Bentota, Sri Lanka', 'ශ්‍රී ලංකාවේ බෙන්තොට අසල ආදර්ශ උත්සව ස්ථානයේ සිතියම'],
    gallery: ['Photo gallery', 'ඡායාරූප එකතුව'],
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
    dress: ['Dress code', 'ඇඳුම් පැළඳුම්'],
    dressTitle: ['Garden formal', 'එළිමහන් උත්සවයට ගැළපෙන විධිමත් ඇඳුම්'],
    dressBody: ['Think flowing silhouettes, tailored suits, and colours drawn from the garden. The ceremony is outdoors, so choose shoes that are comfortable on grass.', 'සැහැල්ලු උත්සව ඇඳුම්, මනා ලෙස මැසූ ඇඳුම් කට්ටල සහ උද්‍යානයේ ස්වාභාවික වර්ණ සුදුසුයි. චාරිත්‍ර එළිමහනේ පැවැත්වෙන බැවින් තණබිමේ ඇවිදීමට පහසු පාවහන් තෝරන්න.'],
    palette: ['Suggested colours: cinnamon, dusty rose, olive, champagne and cocoa', 'යෝජිත වර්ණ: කුරුඳු, මඳ රෝස, ඔලිව් කොළ, ෂැම්පේන් සහ කොකෝවා'],
    cinnamon: ['Cinnamon', 'කුරුඳු'],
    rose: ['Dusty rose', 'මඳ රෝස'],
    olive: ['Olive', 'ඔලිව් කොළ'],
    champagne: ['Champagne', 'ෂැම්පේන්'],
    cocoa: ['Cocoa', 'කොකෝවා'],
    reserve: ['Please reserve ivory and white for the couple.', 'කරුණාකර ඇත්දළ පැහැය සහ සුදු පැහැය මනාල යුවළ වෙනුවෙන් වෙන් කරන්න.'],
    faq: ['Guest questions', 'අමුත්තන්ගේ ප්‍රශ්න'],
    plusOne: ['Can I bring a guest?', 'තවත් කෙනෙකු කැඳවාගෙන ආ හැකිද?'],
    plusOneAnswer: ['Your invitation will say if it includes a guest. Please get in touch if you’re unsure.', 'අමතර අමුත්තෙකුට ආරාධනා කර ඇත්නම් එය ඔබේ ආරාධනාවේ සඳහන් වේ. සැකයක් ඇත්නම් අප අමතන්න.'],
    children: ['Are children invited?', 'දරුවන්ටත් ආරාධනා කර තිබේද?'],
    childrenAnswer: ['If your invitation is for the whole family, children are welcome. If you’re unsure, please get in touch.', 'ඔබේ ආරාධනය පවුලේ සැමට නම් දරුවන් ද සාදරයෙන් පිළිගනිමු. සැකයක් ඇත්නම් කරුණාකර අප අමතන්න.'],
    rain: ['What if it rains?', 'වැස්සොත් කුමක් සිදුවේද?'],
    rainAnswer: ['We’ll move the ceremony to the Glasshouse.', 'විවාහ චාරිත්‍ර වීදුරු මණ්ඩපයේ පැවැත්වේ.'],
    stay: ['Where should I stay?', 'නවාතැන් ගත හැක්කේ කොහේද?'],
    stayAnswer: ['We’ve reserved rooms at two nearby hotels and will share a booking guide with confirmed guests.', 'අසල හෝටල් දෙකක කාමර වෙන් කර ඇත. පැමිණීම තහවුරු කළ අමුත්තන්ට වෙන්කර ගැනීමේ විස්තර ලබා දෙන්නෙමු.'],
    join: ['Will you join us?', 'ඔබ අප සමඟ එක්වනවාද?'],
    respondBy: ['Please respond by 10 January 2027.', 'කරුණාකර 2027 ජනවාරි 10 වන දිනට පෙර පිළිතුරු දෙන්න.'],
    sendRsvp: ['Send your RSVP', 'ඔබේ පිළිතුර ලබා දෙන්න'],
    footer: ['14 February 2027 · Bentota, Sri Lanka', '2027 පෙබරවාරි 14 · බෙන්තොට, ශ්‍රී ලංකාව'],
    sample: ['Invitation preview with sample wedding details.', 'ආදර්ශ මංගල විස්තර සහිත ආරාධනා පෙරදසුනකි.'],
    closeRsvp: ['Close RSVP form', 'පැමිණීම තහවුරු කිරීමේ පෝරමය වසන්න'],
    rsvpTitle: ['Will we see you there?', 'ඔබ සහභාගි වනවාද?'],
    rsvpIntro: ['Kindly respond by 10 January 2027. Please send one response per household.', 'කරුණාකර 2027 ජනවාරි 10 වන දිනට පෙර පිළිතුරු දෙන්න. එක් නිවසකින් එක් පිළිතුරක් ප්‍රමාණවත්ය.'],
    fullName: ['Full name', 'සම්පූර්ණ නම'],
    nameHint: ['Your name', 'ඔබේ නම'],
    attendance: ['Will you be joining us?', 'ඔබ සහභාගි වනවාද?'],
    accept: ['Joyfully accepts', 'සතුටින් සහභාගි වෙමි'],
    decline: ['Regretfully declines', 'කනගාටුවෙන් සහභාගි විය නොහැක'],
    count: ['Number attending', 'සහභාගි වන සංඛ්‍යාව'],
    meal: ['Meal preference', 'ආහාර තේරීම'],
    gardenMenu: ['Garden menu', 'ප්‍රධාන ආහාර මෙනුව'],
    vegetarian: ['Vegetarian menu', 'නිර්මාංශ මෙනුව'],
    vegan: ['Vegan menu', 'සත්ව නිෂ්පාදන රහිත මෙනුව'],
    diet: ['Dietary notes', 'ආහාර පිළිබඳ සටහන්'],
    optional: ['(optional)', '(අත්‍යවශ්‍ය නොවේ)'],
    dietHint: ['Allergies or dietary requirements', 'අසාත්මිකතා හෝ විශේෂ ආහාර අවශ්‍යතා'],
    saveRsvp: ['Save response', 'පිළිතුර සුරකින්න'],
    rsvpLocal: ['This demo saves the response on this device only.', 'මෙම පෙරදසුනේ පිළිතුර සුරකෙන්නේ මෙම උපාංගයේ පමණි.'],
    rsvpError: ['Browser storage is unavailable. Your response could not be saved.', 'බ්‍රවුසරයේ ගබඩාව ලබාගත නොහැකි නිසා ඔබේ පිළිතුර සුරැකිය නොහැකි විය.'],
    thanks: ['Thank you, {name}.', 'ස්තුතියි, {name}.'],
    saved: ['Your demo RSVP is saved on this device.', 'ඔබේ ආදර්ශ පිළිතුර මෙම උපාංගයේ සුරකින ලදී.'],
    done: ['Done', 'අවසන්'],
    guestHeading: ['Especially invited', 'විශේෂයෙන් ආරාධිත'],
    inviteSingle: ['Invitation for you only', 'මෙම ආරාධනය ඔබට පමණි'],
    inviteCouple: ['Invitation for two', 'මෙම ආරාධනය ඔබ දෙපළටයි'],
    inviteFamily: ['Invitation for the whole family', 'මෙම ආරාධනය ඔබ ඇතුළු පවුලේ සැමටයි'],
    calendarSummary: ['{names} - Wedding', '{names} - විවාහ මංගල්‍යය'],
    calendarDescription: ['Garden ceremony followed by dinner and dancing. Garden formal attire.', 'උද්‍යානයේ විවාහ චාරිත්‍රවලින් පසු රාත්‍රී භෝජනය සහ නර්තනය පැවැත්වේ. එළිමහන් උත්සවයට ගැළපෙන විධිමත් ඇඳුම් සුදුසුයි.'],
  };
  const invitations = Object.freeze({ single: 'inviteSingle', couple: 'inviteCouple', family: 'inviteFamily' });
  const event = Object.freeze({
    ceremony: '2027-02-14T16:30:00+05:30',
    calendarStart: '20270214T103000Z',
    calendarEnd: '20270214T173000Z',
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
    return ['bride', 'and', 'groom'].map((key) => text(language, key)).join(' ');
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

  return { text, names, cleanName, isLanguage, invitations, event, guestFromURL, guestDisplay, invitationURL };
})();
