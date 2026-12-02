import type { StrandId } from '../types/directory';

export type AppLanguage = 'en' | 'fil';

export interface TranslationBundle {
  nav: {
    home: string;
    tracks: string;
    schools: string;
    tesda: string;
    about: string;
    explore: string;
    commute: string;
    searchPlaceholder: string;
    searchShortPlaceholder: string;
    openMenu: string;
    closeMenu: string;
    langToggleAria: string;
  };
  home: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroProofLine: string;
    infographic: {
      ariaLabel: string;
      badge: string;
      tracksLabel: string;
      hubTitle: string;
      hubSub: string;
      collegeTitle: string;
      collegeSub: string;
      tesdaTitle: string;
      tesdaSub: string;
      commuteTitle: string;
      commuteSub: string;
    };
    btnExplore: string;
    btnTutorial: string;
    btnCommute: string;
    scrollHint: string;
    showcaseIntroLabel: string;
    showcaseIntroTitle: string;
    showcaseIntroSub: string;
    showcaseItems: ReadonlyArray<{
      eyebrow: string;
      title: string;
      subtitle: string;
      statLabel: string;
      statValue: string;
    }>;
    closingTitle: string;
    closingSub: string;
    closingCta: string;
  };
  strands: {
    breadcrumbCurrent: string;
    backHome: string;
    kicker: string;
    title: string;
    subtitle: string;
    matcherBtn: string;
    searchBtn: string;
    tutorialBtn: string;
    explorePrefix: string;
    coursesSingular: string;
    coursesPlural: string;
    trackCopy: Record<
      StrandId,
      {
        name: string;
        trackLabel: string;
        summary: string;
        tagline: string;
      }
    >;
  };
  programDetail: {
    backToTrack: string;
    backToAllTracks: string;
    saveCourse: string;
    savedCourse: string;
    applyAndLetter: string;
    fullDirectory: string;
    statTrack: string;
    statFreeTuition: string;
    statBataan: string;
    statPampanga: string;
    courseGuideTitle: string;
    courseNameLabel: string;
    aboutCourseLabel: string;
    topicsLabel: string;
    availabilityLabel: string;
    licenseCardTitle: string;
    boardStatusLabel: string;
    sampleCareersLabel: string;
    budgetTipLabel: string;
    checklistTitle: string;
    checklistCta: string;
    schoolsHeading: string;
    provinceAll: string;
    sectorAll: string;
    sectorPublic: string;
    sectorPrivate: string;
    relatedTitle: string;
  };
  commute: {
    title: string;
    subtitle: string;
    originTitle: string;
    gpsBtn: string;
    gpsLocating: string;
    originPlaceholder: string;
    presetLabel: string;
    destinationTitle: string;
    fareLabel: string;
    roundTripPrefix: string;
    monthlyPrefix: string;
    regularOneWayPrefix: string;
    timeLabel: string;
    oneWayEstimateSub: string;
    dormEstimatePrefix: string;
    commuteTypeLabel: string;
    routeTitle: string;
    openMapsBtn: string;
  };
  footer: {
    desc: string;
    disclaimer: string;
    aboutLink: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      tracks: 'SHS Tracks',
      schools: 'Schools',
      tesda: 'TESDA',
      about: 'About',
      explore: 'Explore Pathways',
      commute: 'Commute',
      searchPlaceholder: 'Search courses, TESDA, schools...',
      searchShortPlaceholder: 'Search courses, schools...',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langToggleAria: 'Switch language to Filipino',
    },
    home: {
      kicker: 'MMDBCSI · Grade 12 College & Skills Guide',
      heroTitle: 'Find your college path from your SHS track.',
      heroSubtitle:
        'Match your Grade 12 track to real Bataan & Pampanga degrees, free-tuition schools, TESDA skills, and commute fares.',
      heroProofLine:
        '90 College Courses · 60+ Local Schools · 18 Tuition-Free TESDA Skills',
      infographic: {
        ariaLabel:
          'Roadmap: the 6 MMDBCSI SHS tracks (ABM, HUMSS, STEM, HE, ICT, SPORTS) lead to the SHS graduate, who can choose college degrees, free TESDA skills, or plan their commute and fares.',
        badge: 'SHS Exit Roadmap',
        tracksLabel: 'MMDBCSI SHS tracks',
        hubTitle: 'SHS Graduate',
        hubSub: 'Grade 12 · 6 tracks',
        collegeTitle: 'College',
        collegeSub: '90 degrees · 60+ schools',
        tesdaTitle: 'TESDA Skills',
        tesdaSub: '18 free NC II courses',
        commuteTitle: 'Commute & Fares',
        commuteSub: '20% student discount',
      },
      btnExplore: 'Explore Pathways',
      btnTutorial: 'Tutorial',
      btnCommute: 'Commute & Fares',
      scrollHint: 'Scroll to see what SHS Exit gives you',
      showcaseIntroLabel: 'Built for MMDBCSI Seniors',
      showcaseIntroTitle: 'Everything after Grade 12. In one calm guide.',
      showcaseIntroSub:
        'Made so every student and parent can plan with real local facts—no guesswork.',
      showcaseItems: [
        {
          eyebrow: '01 · Track-to-College Match',
          title: '6 MMDBCSI tracks. 90 aligned degrees.',
          subtitle:
            'See every college course connected to ABM, HUMSS, STEM, HE, ICT, or SPORTS—including PRC board exam info and career outcomes.',
          statLabel: 'Aligned Programs',
          statValue: '90 Courses',
        },
        {
          eyebrow: '02 · Bataan & Pampanga Schools',
          title: 'Spot Free Tuition (RA 10931) at a glance.',
          subtitle:
            'Instantly see which state universities, city colleges, and private campuses offer your degree—plus scholarship programs and CET windows.',
          statLabel: 'Local Institutions',
          statValue: '60+ Schools',
        },
        {
          eyebrow: '03 · Real Transit & Monthly Budget',
          title: 'Know your fare before enrollment day.',
          subtitle:
            'Type any barangay or drop your GPS pin to see jeep and bus steps, 20%-off student fares, monthly transit cost, and a Google Maps link.',
          statLabel: 'Live Origin Routes',
          statValue: 'Bataan ↔ Pampanga',
        },
        {
          eyebrow: '04 · TESDA & Family Ready',
          title: 'Free NC II skills, letters, and family printouts.',
          subtitle:
            'Explore short tuition-free TESDA courses, generate a clean Letter of Intent, or print a one-page shortlist for your family.',
          statLabel: 'TESDA Tracks & Grants',
          statValue: '18 Skills + 5 Grants',
        },
      ],
      closingTitle: 'Ready to choose your path?',
      closingSub:
        'Pick your current SHS track or search any college course, TESDA skill, or school above.',
      closingCta: 'Explore Pathways',
    },
    strands: {
      breadcrumbCurrent: 'SHS Tracks',
      backHome: 'Back to Home',
      kicker: 'MMDBCSI Senior High School Tracks',
      title: 'Choose Your SHS Track',
      subtitle:
        'Pick your Grade 12 track below to open all aligned college courses, PRC board info, and Bataan/Pampanga schools.',
      matcherBtn: 'Quick Track Matcher',
      searchBtn: 'Search Courses & Schools',
      tutorialBtn: 'How It Works',
      explorePrefix: 'View',
      coursesSingular: 'course',
      coursesPlural: 'courses',
      trackCopy: {
        abm: {
          name: 'Accountancy, Business & Management',
          trackLabel: 'Academic Track · Business & Leadership',
          summary:
            'For future CPAs, entrepreneurs, financial analysts, marketing leads, and hospitality managers.',
          tagline: 'Finance · Commerce · Management',
        },
        humss: {
          name: 'Humanities & Social Sciences',
          trackLabel: 'Academic Track · People, Law & Society',
          summary:
            'For future educators, lawyers, psychologists, criminologists, journalists, and public leaders.',
          tagline: 'Education · Law · Psychology',
        },
        stem: {
          name: 'Science, Technology, Engineering & Math',
          trackLabel: 'Academic Track · Medicine, Engineering & Labs',
          summary:
            'For future nurses, doctors, civil/IT engineers, architects, pharmacists, and scientists.',
          tagline: 'Healthcare · Engineering · Science',
        },
        he: {
          name: 'Home Economics',
          trackLabel: 'TVL / Technical Track · Hospitality & Culinary',
          summary:
            'For future chefs, hotel & cruise managers, nutritionists, tourism officers, and entrepreneurs.',
          tagline: 'Culinary · Tourism · Hospitality',
        },
        ict: {
          name: 'Information & Communications Technology',
          trackLabel: 'TVL / Technical Track · Software & Digital Media',
          summary:
            'For future software developers, data analysts, cybersecurity specialists, and multimedia artists.',
          tagline: 'Software · Networks · Creative Tech',
        },
        sports: {
          name: 'Sports Track',
          trackLabel: 'Sports Track · Coaching, Fitness & Rehab',
          summary:
            'For future PE educators, coaches, physical therapists, sports scientists, and wellness directors.',
          tagline: 'Athletics · Coaching · Movement',
        },
      },
    },
    programDetail: {
      backToTrack: 'Courses',
      backToAllTracks: 'Browse SHS Tracks',
      saveCourse: 'Save Course',
      savedCourse: 'Saved to Shortlist',
      applyAndLetter: 'How to Apply & Letter',
      fullDirectory: 'Full School Directory',
      statTrack: 'SHS Track',
      statFreeTuition: 'Free Tuition Schools',
      statBataan: 'In Bataan',
      statPampanga: 'In Pampanga',
      courseGuideTitle: 'Course Guide',
      courseNameLabel: 'Course Name',
      aboutCourseLabel: 'What This Course Is About',
      topicsLabel: "Skills & Topics You'll Study",
      availabilityLabel: 'Where You Can Study',
      licenseCardTitle: 'Licensure, Career & Allowance Guide',
      boardStatusLabel: 'Board Exam & PRC License',
      sampleCareersLabel: 'Common Careers After Graduation',
      budgetTipLabel: 'Typical School & Living Prep',
      checklistTitle: 'Before You Apply (Grade 12 Checklist)',
      checklistCta: 'How to Submit Application & Sample Letter',
      schoolsHeading: 'Colleges & Universities Offering This Course',
      provinceAll: 'All Provinces',
      sectorAll: 'All Sectors',
      sectorPublic: 'Public (Free Tuition Check)',
      sectorPrivate: 'Private Schools',
      relatedTitle: 'Related Courses in This Track',
    },
    commute: {
      title: 'Commute Route & Fare Planner',
      subtitle:
        'Enter your current location to get predicted one-way, round-trip, and monthly fares plus Google Maps transit directions.',
      originTitle: '1. Your Current Location (Barangay, Street, or Landmark)',
      gpsBtn: 'Use My GPS Location',
      gpsLocating: 'Detecting GPS...',
      originPlaceholder: 'e.g., Brgy. Gabon, Abucay, Bataan or SM City Bataan',
      presetLabel:
        'Or Quick-Pick Nearest Town / Hub (used when custom location is blank)',
      destinationTitle: '2. Destination School or TESDA Training Center',
      fareLabel: 'Predicted Fare (20% Off)',
      roundTripPrefix: 'Back & forth:',
      monthlyPrefix: 'Monthly (20 days):',
      regularOneWayPrefix: 'Regular one-way:',
      timeLabel: 'Estimated Travel Time',
      oneWayEstimateSub: 'One-way PUV / bus estimate',
      dormEstimatePrefix: 'Nearby dorm option:',
      commuteTypeLabel: 'Commute Type',
      routeTitle: 'Suggested Transit Route',
      openMapsBtn: 'Open Commute Route in Google Maps',
    },
    footer: {
      desc: 'College Pathways, TESDA & Bataan/Pampanga University Directory for Grade 12 Students of MMDBCSI.',
      disclaimer:
        'Confirm active campus offerings, entrance schedules, and CHED/TESDA recognition directly with each institution.',
      aboutLink: 'About Project',
    },
  },
  fil: {
    nav: {
      home: 'Home',
      tracks: 'Mga Track',
      schools: 'Mga Paaralan',
      tesda: 'TESDA',
      about: 'Tungkol',
      explore: 'Simulan ang Gabay',
      commute: 'Biyahe',
      searchPlaceholder: 'Maghanap ng kurso, TESDA, o paaralan...',
      searchShortPlaceholder: 'Hanapin ang kurso o school...',
      openMenu: 'Buksan ang menu',
      closeMenu: 'Isara ang menu',
      langToggleAria: 'Ilipat ang wika sa English',
    },
    home: {
      kicker: 'MMDBCSI · Gabay para sa Grade 12',
      heroTitle: 'Hanapin ang tamang kurso mula sa iyong SHS track.',
      heroSubtitle:
        'Itugma ang iyong Grade 12 track sa mga kurso sa Bataan at Pampanga, free-tuition na paaralan, TESDA skills, at pamasahe.',
      heroProofLine:
        '90 Kursong Kolehiyo · 60+ Lokal na Paaralan · 18 Libreng TESDA Skills',
      infographic: {
        ariaLabel:
          'Mapa ng landas: ang 6 na SHS track ng MMDBCSI (ABM, HUMSS, STEM, HE, ICT, SPORTS) ay patungo sa SHS graduate, na maaaring pumili ng kurso sa kolehiyo, libreng TESDA skills, o magplano ng biyahe at pamasahe.',
        badge: 'Mapa ng SHS Exit',
        tracksLabel: 'Mga SHS track ng MMDBCSI',
        hubTitle: 'SHS Graduate',
        hubSub: 'Grade 12 · 6 na track',
        collegeTitle: 'Kolehiyo',
        collegeSub: '90 kurso · 60+ paaralan',
        tesdaTitle: 'TESDA Skills',
        tesdaSub: '18 libreng NC II',
        commuteTitle: 'Biyahe at Pamasahe',
        commuteSub: '20% diskwento sa pasahe',
      },
      btnExplore: 'Tuklasin ang mga Kurso',
      btnTutorial: 'Gabay / Tutorial',
      btnCommute: 'Biyahe at Pamasahe',
      scrollHint: 'Mag-scroll upang makita ang mga gamit ng website',
      showcaseIntroLabel: 'Gawa para sa mga Senior ng MMDBCSI',
      showcaseIntroTitle: 'Lahat ng kailangan pagkatapos ng Grade 12. Sa isang malinaw na gabay.',
      showcaseIntroSub:
        'Ginawa upang makapagplano ang bawat estudyante at magulang gamit ang totoong lokal na impormasyon.',
      showcaseItems: [
        {
          eyebrow: '01 · Tugma sa Iyong Track',
          title: '6 na MMDBCSI track. 90 tugmang kurso.',
          subtitle:
            'Makita agad ang bawat kursong bagay sa ABM, HUMSS, STEM, HE, ICT, o SPORTS—kasama ang board exam at trabahong naghihintay.',
          statLabel: 'Nakahandang Kurso',
          statValue: '90 Kurso',
        },
        {
          eyebrow: '02 · Paaralan sa Bataan at Pampanga',
          title: 'Madaling makita ang Free Tuition (RA 10931).',
          subtitle:
            'Alamin kung aling state university, city college, at pribadong kolehiyo ang may gusto mong kurso—pati scholarship at petsa ng aplikasyon.',
          statLabel: 'Mga Lokal na Paaralan',
          statValue: '60+ Paaralan',
        },
        {
          eyebrow: '03 · Biyahe at Buwanang Pamasahe',
          title: 'Alamin ang pamasahe bago pa mag-enroll.',
          subtitle:
            'Ilagay ang iyong barangay o GPS para makita ang sakay ng jeep at bus, 20% student discount, buwanang budget, at link sa Google Maps.',
          statLabel: 'Gabay sa Biyahe',
          statValue: 'Bataan ↔ Pampanga',
        },
        {
          eyebrow: '04 · TESDA at Plano para sa Pamilya',
          title: 'Libreng TESDA NC II, liham pang-aplikasyon, at printout.',
          subtitle:
            'Tingnan ang maiikling libreng TESDA training, gumawa ng Letter of Intent, o mag-print ng buod na maipapakita sa pamilya.',
          statLabel: 'TESDA at Iskolarsyip',
          statValue: '18 Kurso + 5 Grant',
        },
      ],
      closingTitle: 'Handa ka na bang pumili ng landas?',
      closingSub:
        'Piliin ang iyong SHS track o maghanap ng anumang kurso, TESDA, o paaralan sa itaas.',
      closingCta: 'Tuklasin ang mga Kurso',
    },
    strands: {
      breadcrumbCurrent: 'Mga SHS Track',
      backHome: 'Balik sa Home',
      kicker: 'Mga Senior High School Track sa MMDBCSI',
      title: 'Piliin ang Iyong SHS Track',
      subtitle:
        'Pindutin ang iyong Grade 12 track upang makita ang mga tugmang kurso sa kolehiyo, board exam info, at mga paaralan sa Bataan at Pampanga.',
      matcherBtn: 'Quick Track Matcher',
      searchBtn: 'Maghanap ng Kurso',
      tutorialBtn: 'Paano Gamitin',
      explorePrefix: 'Tingnan ang',
      coursesSingular: 'kurso',
      coursesPlural: 'kurso',
      trackCopy: {
        abm: {
          name: 'Accountancy, Business & Management',
          trackLabel: 'Academic Track · Negosyo at Pamamahala',
          summary:
            'Para sa mga magiging CPA, negosyante, financial analyst, marketing leader, at hotel manager.',
          tagline: 'Pananalapi · Komersyo · Pamamahala',
        },
        humss: {
          name: 'Humanities & Social Sciences',
          trackLabel: 'Academic Track · Edukasyon, Batas at Lipunan',
          summary:
            'Para sa mga magiging guro, abogado, psychologist, criminologist, mamamahayag, at lingkod-bayan.',
          tagline: 'Edukasyon · Batas · Sikolohiya',
        },
        stem: {
          name: 'Science, Technology, Engineering & Math',
          trackLabel: 'Academic Track · Medisina, Inhinyeriya at Agham',
          summary:
            'Para sa mga magiging nars, doktor, civil/IT engineer, arkitekto, pharmacist, at siyentipiko.',
          tagline: 'Kalusugan · Inhinyeriya · Agham',
        },
        he: {
          name: 'Home Economics',
          trackLabel: 'TVL / Technical Track · Culinary at Turismo',
          summary:
            'Para sa mga magiging chef, hotel at cruise manager, nutritionist, tourism officer, at food entrepreneur.',
          tagline: 'Pagluluto · Turismo · Ospitalidad',
        },
        ict: {
          name: 'Information & Communications Technology',
          trackLabel: 'TVL / Technical Track · Software at Digital Media',
          summary:
            'Para sa mga magiging software developer, data analyst, cybersecurity specialist, at multimedia artist.',
          tagline: 'Software · Network · Digital Design',
        },
        sports: {
          name: 'Sports Track',
          trackLabel: 'Sports Track · Coaching, Fitness at Rehab',
          summary:
            'Para sa mga magiging PE teacher, coach, physical therapist, sports scientist, at wellness coordinator.',
          tagline: 'Palakasan · Coaching · Kalusugan',
        },
      },
    },
    programDetail: {
      backToTrack: 'Mga Kurso',
      backToAllTracks: 'Tingnan ang mga Track',
      saveCourse: 'I-save ang Kurso',
      savedCourse: 'Naka-save sa Listahan',
      applyAndLetter: 'Paano Mag-apply at Liham',
      fullDirectory: 'Lahat ng Paaralan',
      statTrack: 'SHS Track',
      statFreeTuition: 'May Free Tuition',
      statBataan: 'Sa Bataan',
      statPampanga: 'Sa Pampanga',
      courseGuideTitle: 'Gabay sa Kurso',
      courseNameLabel: 'Pangalan ng Kurso',
      aboutCourseLabel: 'Tungkol sa Kursong Ito',
      topicsLabel: 'Mga Pag-aaralan at Kasanayan',
      availabilityLabel: 'Kung Saan Maaaring Mag-aral',
      licenseCardTitle: 'Board Exam, Trabaho at Gastos Guide',
      boardStatusLabel: 'PRC Board Exam at Lisensya',
      sampleCareersLabel: 'Mga Karaniwang Trabaho Pagkatapos',
      budgetTipLabel: 'Paalala sa Gastos at Kagamitan',
      checklistTitle: 'Mga Dapat Ihanda Bago Mag-apply',
      checklistCta: 'Paano Magpasa at Gumawa ng Application Letter',
      schoolsHeading: 'Mga Kolehiyo at Unibersidad na May Ganitong Kurso',
      provinceAll: 'Lahat ng Probinsya',
      sectorAll: 'Lahat ng Uri',
      sectorPublic: 'Pampubliko (Free Tuition)',
      sectorPrivate: 'Pribadong Paaralan',
      relatedTitle: 'Mga Kaugnay na Kurso sa Track na Ito',
    },
    commute: {
      title: 'Gabay sa Biyahe at Pamasahe',
      subtitle:
        'Ilagay ang iyong kasalukuyang lokasyon upang makita ang tinatayang pamasahe (isang biyahe, balikan, at buwanan) at ruta sa Google Maps.',
      originTitle: '1. Iyong Kasalukuyang Lokasyon (Barangay, Kalye, o Landmark)',
      gpsBtn: 'Gamitin ang Aking GPS',
      gpsLocating: 'Hinahanap ang GPS...',
      originPlaceholder: 'hal., Brgy. Gabon, Abucay, Bataan o SM City Bataan',
      presetLabel: 'O Pumili ng Pinakamalapit na Bayan (kapag walang nakatype)',
      destinationTitle: '2. Papuntang Paaralan o TESDA Training Center',
      fareLabel: 'Tinatayang Pamasahe (20% Off)',
      roundTripPrefix: 'Balikan:',
      monthlyPrefix: 'Buwanan (20 araw):',
      regularOneWayPrefix: 'Regular na isang biyahe:',
      timeLabel: 'Tinatayang Oras ng Biyahe',
      oneWayEstimateSub: 'Isang biyaheng PUV / bus',
      dormEstimatePrefix: 'Tinatayang dorm malapit dito:',
      commuteTypeLabel: 'Uri ng Biyahe',
      routeTitle: 'Mungkahing Sakay at Ruta',
      openMapsBtn: 'Buksan ang Ruta sa Google Maps',
    },
    footer: {
      desc: 'Gabay sa Kolehiyo, TESDA at mga Paaralan sa Bataan at Pampanga para sa Grade 12 ng MMDBCSI.',
      disclaimer:
        'Kumpirmahin ang aktwal na kurso, iskedyul ng entrance exam, at pagkilala ng CHED/TESDA direkta sa bawat paaralan.',
      aboutLink: 'Tungkol sa Proyekto',
    },
  },
};
