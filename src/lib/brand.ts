// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "restoration-groups",
  displayName: "The Restoration Group",
  shortName: "The Restoration Group",
  legalName: "The Restoration Group",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "The Group",
  domain: "therestorationgroup.com",
  canonicalUrl: "https://therestorationgroup.com",
  phone: "(844) 808-8838",
  phoneRaw: "+18448088838",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(908) 341-9611",
  trackingPhoneRaw: "+19083419611",
  email: "office@restorationgroups.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2021",
  responseMinutes: "60",
  primaryCity: "Fair Lawn",
  primaryState: "NJ",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Fair Lawn, NJ & North Jersey",
  serviceRegionDetail: "Bergen, Passaic, Essex, Union and Middlesex Counties, plus NYC boroughs",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Fair Lawn",
  addressState: "NJ",
  streetAddress: "8 Harlow Crescent",
  postalCode: "07410",
  lat: "40.9403",
  lng: "-74.1318",
  placeId: "ChIJWYxcvlr6wokRi9KZOyNx400",
  googleCid: "5612453956771500683",
  imagesBase: "https://images.therestorationgroup.com",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-E4FC6VR918",
  clarityProjectId: "zmcj27fhyq",
  logoUrl: "/images/logo.png",
  licenseNumbers: [] as string[],
  licenseAuthority: "NJ Division of Consumer Affairs",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "NJ Licensed Home Improvement Contractor",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm #210213"] as string[],
  trustBadges: ["IICRC Certified Firm #210213", "NJ Licensed Home Improvement Contractor", "24/7 Emergency Response", "Serving NJ Since 2021"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMpb_Jq1ehNWfUCWy4f3GbgFwx7wDGQvPOU6dB0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMTGty-B3nzi8hgMlsgp6LaH6gubCHqcTZ_AoPI.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipNk769KIUbw05mSA7L3bqF4ajnMd0mjn0Aqr0a2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipO0AYq5poFmN0s-WUISaFChBa2dpXbrvuYzei1-.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMbHPYoA9W6vjJgQ3wRyCLOXXb8t5kal80qExVZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipND0RqBgi-WQWrk5EwmuWXwnu0QYuxtwvULiFCk.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMiuacYpoA6Pm63U2hMi9WROaSqBShqE-h-2IXH.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipOtsUiiN5poVP5qvlIlVxocb2Sd5pn1_1nrvmyl.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipPLJ0p4-RXl4atbbFm9csr_um9R7htEYysnGBsV.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipPc6Q0CRsARJya6sO3SfIfokGlI_jDxo8ZQk9ND.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipNHvyh5n1_nipgaDhwOBaN0QYaHckW3D6VIEH1w.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipOWBs4M6wHJVxb1e3ngo746QWlqoocvYUde2R31.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/r1793829722_gbp-AF1QipMT7reP5G43TQY7TvIsS7cnWAU0JCPGnJ6525UD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/r1792612522_gbp-AF1QipOvbRphL-4s4s2HBcHNSAUVJmUE73jUHrqHEFok.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipPzPSzIX5dvZD638-rIwRrEfldtlEourOh-_1sX.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMOgD-xHr3gRbqOElwFL_XD-E4-UAiLrwaVFXfD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipPL5EVHdJpU3Spb64wmmfbc02EGGMre4aT9srJT.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipMrmDh0WtXqYlP9kkfRmOS39YTziMN1YUyBKiN3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/r1792008847_gbp-AF1QipOKahQMSb_AIsG4VND5MWULWT9oPg6p1_jd-s1x.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipN-avWt91U36YGQd5Aak63HDTLZYhev-JZDQURP.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipOQRcPtLjaKR4TAQ2tLuszuAZ7H_O3PameFfmjW.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipM3t8PqpHPqbsIBvzjYkUFTosv4B9qGYghuwtF3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipOhqRZauq7MaIUhzVAT5skyOS1ZcU__IQPa76iJ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/job-photos/posted/gbp-AF1QipNSjXaF4r5J0GeqFFhqdH3kBmlZBjwVmJbpT2pV.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=5612453956771500683", "https://www.yelp.com/biz/the-restoration-group-highland-park", "https://www.homeadvisor.com/rated.DivineRestorationGroup.146130937.html", "https://www.facebook.com/media/set/?vanity=restorationgroupcentralnj&set=a.108116711980491", "https://homeguide.com/nj/paterson/water-damage-restoration/the-restoration-group-vhnT_n48y"] as string[],
  credentials: [{"name": "IICRC Certified Firm #210213", "kind": "certification", "authority": "IICRC", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "IICRC Certified Firm #210213"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.8",
  gbpReviewCount: "175",
  gbpReviews: [
    { author: "Ashley", rating: 5, text: "Came quickly, everyone was very friendly and professional.", when: "December 2026" },
    { author: "Rina", rating: 5, text: "The Restoration Group was great in communicating each step of my remediation process and they always kept to the window of time we agreed on for being on site. Thank you Restoration Group!", when: "November 2026" },
    { author: "Kimberly", rating: 5, text: "They were quick thorough and patient with all my questions.", when: "November 2026" },
    { author: "Harry", rating: 5, text: "We would like to take this moment to commend the professionalism and high quality work delivered by The Group. Having fortunately never dealed with a flood in the past this was all very much new to us. They worked with great care protecting our furniture and ensuring all of our goods were…", when: "November 2026" },
    { author: "Ashley", rating: 4, text: "Everyone was professional. However the communication was not the best.", when: "November 2026" },
    { author: "Cindy", rating: 5, text: "I had a very positive experience working with The Restoration Group. From the beginning, their team was professional, responsive, courteous, and attentive to my concerns. They took the time to explain the restoration process, answer my questions, and make sure I understood each step along the way…", when: "November 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 water, fire & mold damage restoration across New Jersey.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "The Restoration Group has been restoring New Jersey homes and businesses since 2021, with crews across northern and central New Jersey, the New York City metro and eastern Pennsylvania. We specialize in rapid-response water, fire, storm and mold damage restoration through full reconstruction, and as an IICRC Certified Firm we answer the phone 24/7. When disaster strikes, our team returns your property to its pre-loss condition quickly and safely.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
