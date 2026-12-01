import type { Locale } from "./locales";
import type { ProgramId } from "@/data/programs";

type Dictionary = {
  metadata: {
    title: string;
    description: string;
    imageAlt: string;
  };
  header: {
    location: string;
    navigationLabel: string;
    navigation: {
      href: string;
      label: string;
    }[];
    contact: string;
  };
    hero: {
    eyebrow: string;
    titleFirst: string;
    titleSecond: string;
    description: string;
    listen: string;
    enquire: string;
    genres: string;
    imageAlt: string;
  };
  performance: {
    eyebrow: string;
    heading: string;
    directions: string;
    emptyHeading: string;
    emptyDescription: string;
  };
  music: {
    heading: string;
    description: string;
    filterLabel: string;
    filters: {
      all: string;
      relax: string;
      swing: string;
      dance: string;
    };
    imageAlt: string;
    audioFallback: string;
    emptyTracks: string;
  };
  programs: {
    eyebrow: string;
    heading: string;
    description: string;
    enquire: string;
    items: Record<
      ProgramId,
      {
        title: string;
        description: string;
        lineup: string;
        imageAlt: string;
        enquireLabel: string;
      }
    >;
  };
  family: {
    eyebrow: string;
    heading: string;
    imageAlt: string;
    paragraphs: [string, string, string];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    description: string;
    modeLabel: string;
    photosButton: string;
    videosButton: string;
    photoAlts: Record<string, string>;
    videoTitle: string;
    playVideoLabel: string;
    watchVideoLabel: string;
  };
  booking: {
    eyebrow: string;
    heading: string;
    description: string;
    reassurance: string;
    requiredNote: string;
    fields: {
      name: string;
      email: string;
      date: string;
      location: string;
      program: string;
      message: string;
      website: string;
    };
    placeholders: {
      chooseProgram: string;
      message: string;
    };
    submit: string;
    sending: string;
    validation: {
      requiredName: string;
      requiredEmail: string;
      invalidEmail: string;
      summary: string;
    };
    success: string;
    error: string;
    networkError: string;
    serverErrors: Record<string, string>;
    rateLimit: (seconds: number) => string;
  };
  contacts: {
    eyebrow: string;
    heading: string;
    description: string;
    emailLabel: string;
    emailLinkLabel: string;
    socialHeading: string;
    socialLinkLabels: Record<"Instagram" | "YouTube" | "Facebook", string>;
  };
  footer: {
    location: string;
    copyright: (year: number) => string;
  };
  backToTop: string;
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    metadata: {
      title: "Sunny Family Band | Live Music in Split, Croatia",
      description:
        "Live jazz, swing and pop music for weddings, private events and celebrations in Split, Croatia.",
      imageAlt: "Sunny Family Band performing together",
    },
    header: {
      location: "Split, Croatia",
      navigationLabel: "Main navigation",
      navigation: [
        { href: "#music", label: "Music" },
        { href: "#family", label: "Our family" },
        { href: "#live", label: "Live dates" },
        { href: "#booking", label: "Your event" },
      ],
      contact: "Get in touch",
    },
    hero: {
        eyebrow: "Live music · Split, Croatia",
        titleFirst: "Good music.",
        titleSecond: "Great company.",
        description:
            "Jazz, swing & feel-good favourites. Played by our family, for your people.",
        listen: "Listen to our music",
        enquire: "Enquire about a date",
        genres: "Jazz / Swing / Soul / Pop",
        imageAlt:
            "Sunny Family Band performing with keyboard, saxophone, trumpet and guitar",
    },
    performance: {
      eyebrow: "See you live",
      heading: "Our next performance",
      directions: "Get directions",
      emptyHeading: "New performances coming soon!",
      emptyDescription: "Stay tuned for our upcoming live shows.",
    },
    music: {
      heading: "How does your evening sound?",
      description: "Explore a little of our sound.",
      filterLabel: "Filter music by mood",
      filters: {
        all: "All music",
        relax: "Relax & unwind",
        swing: "A little swing",
        dance: "Time to dance",
      },
      imageAlt: "Sunny Family Band",
      audioFallback: "Your browser does not support audio playback.",
      emptyTracks: "No tracks are available for this mood.",
    },
    programs: {
      eyebrow: "Music for your occasion",
      heading: "Find your kind of live music",
      description:
        "From a relaxed lounge atmosphere to a lively celebration, choose the sound that suits your event.",
      enquire: "Enquire about this format",
      items: {
        "full-band": {
          title: "Sunny Family Band",
          description:
            "Jazz, swing and feel-good favourites for a warm welcome or a lively celebration.",
          lineup:
            "4 musicians · Vocals, keys, guitar, saxophone & trumpet",
          imageAlt: "Sunny Family Band performing together",
          enquireLabel: "Enquire about Sunny Family Band",
        },
        "solo-saxophone": {
          title: "Solo Saxophone",
          description:
            "Laid-back lounge or upbeat dance favourites, with saxophone taking the lead.",
          lineup: "Solo saxophone · With backing tracks",
          imageAlt: "Saxophone solo performance",
          enquireLabel: "Enquire about Solo Saxophone",
        },
        "lounge-vocals": {
          title: "Lounge Vocals",
          description:
            "Warm vocals and relaxed favourites to set the mood for your evening.",
          lineup: "Solo vocals · With backing tracks",
          imageAlt: "Natalia singing with a microphone",
          enquireLabel: "Enquire about Lounge Vocals",
        },
      },
    },
    family: {
      eyebrow: "Our family",
      heading: "Four musicians. One family.",
      imageAlt:
        "The four members of Sunny Family Band laughing together, with three holding the fourth",
      paragraphs: [
        "We started as a duo—Natalia and Oleg. In late 2022, our daughters joined us: Daria was eleven, and Maria just nine. We wanted a richer sound and to move beyond backing tracks—to make the music ourselves, together.",
        "Over time, we found our sound as a family. With Natalia on vocals and keys, Oleg on guitar, Daria on saxophone and Maria on trumpet, we each bring something of our own. Our keyboard parts combine bass lines in the left hand with accompaniment in the right, while the saxophone and trumpet take centre stage.",
        "Playing together gives us more than music. On stage, we listen to one another, find the same rhythm and share the moment. That connection follows us home—and it’s what we love sharing with our audience.",
      ],
    },
    gallery: {
      eyebrow: "Moments with us",
      heading: "See Sunny Family Band in action.",
      description:
        "A little glimpse of our performances, rehearsals and musical moments.",
      modeLabel: "Choose gallery type",
      photosButton: "Photos",
      videosButton: "Videos",
      photoAlts: {
        "live-demo": "Sunny Family Band performing together",
        "our-family": "Sunny Family Band family portrait",
        "full-band": "Sunny Family Band full ensemble",
        "lounge-vocals": "Sunny Family Band lounge performance",
        "solo-saxophone": "Saxophone performance by Sunny Family Band",
      },
      videoTitle: "Sunny Family Band — live demo",
      playVideoLabel: "Play video: Sunny Family Band — live demo",
      watchVideoLabel: "Watch us live",
    },
    booking: {
      eyebrow: "Your event",
      heading: "Let’s make it a musical one.",
      description:
        "Planning an intimate gathering, a wedding or a lively celebration? Tell us what you have in mind.",
      reassurance:
        "You don’t need to have every detail worked out. We’ll help you find the right musical format for your event.",
      requiredNote: "Fields marked with * are required.",
      fields: {
        name: "Your name *",
        email: "Email *",
        date: "Event date",
        location: "Venue or city",
        program: "Performance format",
        message: "Tell us about your event",
        website: "Leave this field empty",
      },
      placeholders: {
        chooseProgram: "Help me choose",
        message:
          "The occasion, your guests and the atmosphere you have in mind…",
      },
      submit: "Send enquiry",
      sending: "Sending…",
      validation: {
        requiredName: "Please enter your name.",
        requiredEmail: "Please enter your email address.",
        invalidEmail: "Please enter a valid email address.",
        summary: "Please check the form fields and try again.",
      },
      success: "Thank you! Your enquiry has been sent.",
      error: "We couldn’t send your enquiry. Please try again.",
      networkError:
        "We couldn’t confirm delivery. Please try again later or contact us by email.",
      serverErrors: {
        "Please submit the enquiry form.":
          "Please submit the enquiry form.",
        "Your enquiry is too large.": "Your enquiry is too large.",
        "Unable to process this enquiry.":
          "Unable to process this enquiry.",
        "Please check the form fields.": "Please check the form fields.",
        "Please check the text in your enquiry.":
          "Please check the text in your enquiry.",
        "One of the fields is too long.": "One of the fields is too long.",
        "Please enter your name.": "Please enter your name.",
        "Please enter a valid email address.":
          "Please enter a valid email address.",
        "Please check your name and email.":
          "Please check your name and email.",
        "Please enter a valid event date.":
          "Please enter a valid event date.",
        "Please choose today or a future date.":
          "Please choose today or a future date.",
        "Please choose a format from the list.":
          "Please choose a format from the list.",
        "The enquiry form is temporarily unavailable. Please try again later.":
          "The enquiry form is temporarily unavailable. Please try again later.",
        "We couldn’t send your enquiry. Please try again later.":
          "We couldn’t send your enquiry. Please try again later.",
      },
      rateLimit: (seconds) =>
        `Please wait ${seconds} seconds before sending another enquiry.`,
    },
    contacts: {
      eyebrow: "Get in touch",
      heading: "Let’s stay connected.",
      description:
        "For collaborations, questions or just to say hello, feel free to contact us directly.",
      emailLabel: "Email",
      emailLinkLabel: "Email Sunny Family Band",
      socialHeading: "Follow us",
      socialLinkLabels: {
        Instagram: "Follow Sunny Family Band on Instagram",
        YouTube: "Follow Sunny Family Band on YouTube",
        Facebook: "Follow Sunny Family Band on Facebook",
      },
    },
    footer: {
      location: "Split, Croatia",
      copyright: (year) => `© ${year}`,
    },
    backToTop: "Back to top",
  },
  hr: {
    metadata: {
      title: "Sunny Family Band | Glazba uživo u Splitu",
      description:
        "Jazz, swing i pop glazba uživo za vjenčanja, privatne događaje i proslave u Splitu.",
      imageAlt: "Sunny Family Band tijekom nastupa uživo",
    },
    header: {
      location: "Split, Hrvatska",
      navigationLabel: "Glavna navigacija",
      navigation: [
        { href: "#music", label: "Glazba" },
        { href: "#family", label: "Naša obitelj" },
        { href: "#live", label: "Nastupi" },
        { href: "#booking", label: "Vaš događaj" },
      ],
      contact: "Javite nam se",
    },
    hero: {
        eyebrow: "Glazba uživo · Split, Hrvatska",
        titleFirst: "Dobra glazba.",
        titleSecond: "Odlično društvo.",
        description:
            "Jazz, swing i omiljene pjesme za dobro raspoloženje. Naša obitelj svira za vas i vaše goste.",
        listen: "Poslušajte našu glazbu",
        enquire: "Pošaljite upit za termin",
        genres: "Jazz / Swing / Soul / Pop",
        imageAlt:
            "Sunny Family Band nastupa uz klavijature, saksofon, trubu i gitaru",
    },
    performance: {
      eyebrow: "Vidimo se uživo",
      heading: "Naš sljedeći nastup",
      directions: "Upute za dolazak",
      emptyHeading: "Uskoro novi nastupi!",
      emptyDescription:
        "Pratite nas za informacije o nadolazećim nastupima.",
    },
    music: {
      heading: "Kako zvuči vaša večer?",
      description: "Poslušajte kako zvučimo.",
      filterLabel: "Filtrirajte glazbu prema ugođaju",
      filters: {
        all: "Sva glazba",
        relax: "Za opuštanje",
        swing: "Malo swinga",
        dance: "Vrijeme je za ples",
      },
      imageAlt: "Sunny Family Band",
      audioFallback: "Vaš preglednik ne podržava reprodukciju zvuka.",
      emptyTracks: "Nema pjesama za ovaj ugođaj.",
    },
    programs: {
      eyebrow: "Glazba za vašu prigodu",
      heading: "Odaberite glazbu uživo po svom ukusu",
      description:
        "Od opuštenog lounge ugođaja do živahnog slavlja, odaberite zvuk koji odgovara vašem događaju.",
      enquire: "Pošaljite upit za ovaj sastav",
      items: {
        "full-band": {
          title: "Sunny Family Band",
          description:
            "Jazz, swing i omiljene pjesme za dobro raspoloženje – za toplu dobrodošlicu ili živahno slavlje.",
          lineup:
            "4 glazbenika · Vokal, klavijature, gitara, saksofon i truba",
          imageAlt: "Sunny Family Band nastupa zajedno",
          enquireLabel: "Pošaljite upit za Sunny Family Band",
        },
        "solo-saxophone": {
          title: "Solo saksofon",
          description:
            "Opuštene lounge melodije ili vedre plesne pjesme uz saksofon u prvom planu.",
          lineup: "Solo saksofon · Uz matricu",
          imageAlt: "Solo izvedba na saksofonu",
          enquireLabel: "Pošaljite upit za solo saksofon",
        },
        "lounge-vocals": {
          title: "Lounge vokali",
          description:
            "Topli vokali i opuštene melodije za ugodnu atmosferu vaše večeri.",
          lineup: "Solo vokal · Uz matricu",
          imageAlt: "Natalia pjeva uz mikrofon",
          enquireLabel: "Pošaljite upit za lounge vokale",
        },
      },
    },
    family: {
      eyebrow: "Naša obitelj",
      heading: "Četvero glazbenika. Jedna obitelj.",
      imageAlt:
        "Četvero članova benda Sunny Family Band smije se zajedno, dok troje drži četvrtu članicu",
      paragraphs: [
        "Počeli smo kao duo – Natalia i Oleg. Krajem 2022. pridružile su nam se naše kćeri: Daria je imala jedanaest, a Maria tek devet godina. Željeli smo bogatiji zvuk i više se nismo htjeli oslanjati na matrice – željeli smo stvarati glazbu zajedno, vlastitim rukama.",
        "S vremenom smo kao obitelj pronašli svoj zvuk. Natalia pjeva i svira klavijature, Oleg gitaru, Daria saksofon, a Maria trubu – svatko od nas unosi nešto svoje. Na klavijaturama lijevom rukom sviramo bas-dionice, a desnom pratnju, dok saksofon i truba dolaze u prvi plan.",
        "Zajedničko muziciranje pruža nam više od same glazbe. Na pozornici slušamo jedni druge, pronalazimo zajednički ritam i dijelimo trenutak. Ta povezanost prati nas i kod kuće – i upravo to volimo dijeliti s publikom.",
      ],
    },
    gallery: {
      eyebrow: "Trenuci s nama",
      heading: "Pogledajte Sunny Family Band uživo.",
      description:
        "Zavirite u naše nastupe, probe i glazbene trenutke.",
      modeLabel: "Odaberite vrstu galerije",
      photosButton: "Fotografije",
      videosButton: "Videozapisi",
      photoAlts: {
        "live-demo": "Sunny Family Band svira zajedno",
        "our-family": "Obiteljski portret benda Sunny Family Band",
        "full-band": "Cijeli sastav Sunny Family Banda",
        "lounge-vocals": "Lounge nastup benda Sunny Family Band",
        "solo-saxophone": "Nastup na saksofonu benda Sunny Family Band",
      },
      videoTitle: "Sunny Family Band — snimka nastupa uživo",
      playVideoLabel:
        "Pokrenite video: Sunny Family Band — snimka nastupa uživo",
      watchVideoLabel: "Pogledajte nas uživo",
    },
    booking: {
      eyebrow: "Vaš događaj",
      heading: "Unesimo glazbu u vaše slavlje.",
      description:
        "Planirate intimno okupljanje, vjenčanje ili veselo slavlje? Recite nam što ste zamislili.",
      reassurance:
        "Ne morate još imati sve detalje. Pomoći ćemo vam odabrati glazbeni sastav koji najbolje odgovara vašem događaju.",
      requiredNote: "Polja označena zvjezdicom (*) obavezna su.",
      fields: {
        name: "Vaše ime *",
        email: "E-pošta *",
        date: "Datum događaja",
        location: "Mjesto ili grad",
        program: "Vrsta glazbenog sastava",
        message: "Recite nam nešto o svom događaju",
        website: "Ostavite ovo polje praznim",
      },
      placeholders: {
        chooseProgram: "Pomozite mi odabrati",
        message:
          "Povod, vaši gosti i ugođaj koji želite stvoriti…",
      },
      submit: "Pošaljite upit",
      sending: "Slanje…",
      validation: {
        requiredName: "Unesite svoje ime.",
        requiredEmail: "Unesite svoju adresu e-pošte.",
        invalidEmail: "Unesite valjanu adresu e-pošte.",
        summary: "Provjerite unesene podatke i pokušajte ponovno.",
      },
      success: "Hvala vam! Vaš upit je poslan.",
      error: "Upit nije moguće poslati. Pokušajte ponovno.",
      networkError:
        "Nismo uspjeli potvrditi slanje. Pokušajte ponovno kasnije ili nam se javite e-poštom.",
      serverErrors: {
        "Please submit the enquiry form.":
          "Pošaljite upit putem obrasca.",
        "Your enquiry is too large.": "Vaš upit sadrži previše podataka.",
        "Unable to process this enquiry.":
          "Upit nije moguće obraditi.",
        "Please check the form fields.":
          "Provjerite podatke u obrascu.",
        "Please check the text in your enquiry.":
          "Provjerite tekst upita.",
        "One of the fields is too long.": "Jedno od polja je predugo.",
        "Please enter your name.": "Unesite svoje ime.",
        "Please enter a valid email address.":
          "Unesite valjanu adresu e-pošte.",
        "Please check your name and email.":
          "Provjerite svoje ime i adresu e-pošte.",
        "Please enter a valid event date.":
          "Unesite valjan datum događaja.",
        "Please choose today or a future date.":
          "Odaberite današnji ili neki budući datum.",
        "Please choose a format from the list.":
          "Odaberite jednu od ponuđenih vrsta sastava.",
        "The enquiry form is temporarily unavailable. Please try again later.":
          "Obrazac je trenutačno nedostupan. Pokušajte ponovno kasnije.",
        "We couldn’t send your enquiry. Please try again later.":
          "Upit nije moguće poslati. Pokušajte ponovno kasnije.",
      },
      rateLimit: (seconds) => {
        const lastTwoDigits = seconds % 100;
        const lastDigit = seconds % 10;
        const unit =
          lastTwoDigits >= 11 && lastTwoDigits <= 14
            ? "sekundi"
            : lastDigit === 1
              ? "sekundu"
              : lastDigit >= 2 && lastDigit <= 4
                ? "sekunde"
                : "sekundi";

        return `Pričekajte ${seconds} ${unit} prije slanja novog upita.`;
      },
    },
    contacts: {
      eyebrow: "Javite nam se",
      heading: "Ostanimo povezani.",
      description:
        "Za suradnju, pitanja ili samo pozdrav, slobodno nam se javite izravno.",
      emailLabel: "E-pošta",
      emailLinkLabel: "Pošaljite e-poštu bendu Sunny Family Band",
      socialHeading: "Pratite nas",
      socialLinkLabels: {
        Instagram: "Pratite Sunny Family Band na Instagramu",
        YouTube: "Pratite Sunny Family Band na YouTubeu",
        Facebook: "Pratite Sunny Family Band na Facebooku",
      },
    },
    footer: {
      location: "Split, Hrvatska",
      copyright: (year) => `© ${year}`,
    },
    backToTop: "Povratak na vrh",
  },
};
