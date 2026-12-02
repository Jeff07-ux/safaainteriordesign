export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  isPortrait: boolean;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: "Residential" | "Lobby & Amenity" | "Outdoor & Terrace";
  thumbnail: string;
  workThumbnail: string;
  gallery: ProjectImage[];
}

export const HOME_ASSETS = {
  heroImage: "/images/7c381667_Loft17_SafaeBen.Lobby-View02.Final_1JPEG.jpg",
  heroAlt: "Warm contemporary architectural interior designed by SAFAE Interior Design",
  featuredProjectSlug: "modern-upper-east-side-nyc-prewar-apartment",
  featuredMainImage: "/images/123650bf_2544_SB_150_East_72nd_457.jpg",
  featuredMainAlt: "Modern Upper East Side NYC Prewar Apartment — Living Room",
  featuredSupportingLeft: "/images/4016bb02_2544_SB_150_East_72nd_742.jpg",
  featuredSupportingLeftAlt: "Modern Upper East Side NYC Prewar Apartment — Architectural Gallery",
  featuredSupportingRight: "/images/2d6f6fbf_2544_SB_150_East_72nd_219.jpg",
  featuredSupportingRightAlt: "Modern Upper East Side NYC Prewar Apartment — Primary Bedroom",
  ctaImage: "/images/55548361_Loft17_SafaeBen.Lobby-View01.Final_JPEG.jpg",
  ctaAlt: "Curated lounge seating and bespoke architectural interior by SAFAE Interior Design",
};

export const ABOUT_CONTENT = {
  heading: "About Us",
  lead: "Interior design is about more than how a home looks. It’s about understanding how people live, then shaping space around that life. For us, that makes design an inherently intimate process — one that asks for trust, close observation, and, ultimately, strong creative leadership.",
  paragraphs: [
    "Born in Morocco, raised in Brooklyn and South Florida, and shaped by two decades in New York City, Safae has spent those years dedicated to the craft of interior design. She studied Interior Design and Art History at the Fashion Institute of Technology, then built her career at Rees Roberts + Partners and Selldorf Architects. That foundation informs an approach that is both artistic and technical, grounded in interior architecture, space planning, construction, materials, and detail.",
    "Safae founded Safae Interior Design in 2015. Today, we lead projects from the inside out — considering architecture and function alongside furniture, art, color, and material. We listen closely, but we also believe in the value of an experienced point of view: knowing what to edit, what to pursue, when to push an idea further, and how to bring hundreds of decisions into a coherent whole.",
    "Over the years, we’ve built a trusted network of architects, artisans, craftspeople, contractors, and industry partners. Together, we approach each project with rigor and care, creating homes that belong to the people who live in them."
  ],
  portrait: "/images/9a974f7e_SafaeBae_Fav_Finals_5.jpg",
  portraitAlt: "Portrait of Safae, founder of SAFAE Interior Design",
  ctaExcerpt: "Interior design is about more than how a home looks. It’s about understanding how people live, then shaping space around that life — creating homes that belong to the people who live in them.",
};

export const CONTACT_CONTENT = {
  heading: "Let’s work together",
  email: "SAFAE@SAFAEINTERIORDESIGN.COM",
  phone: "917-306-2882",
  phoneHref: "tel:9173062882",
  referralOptions: ["Referral", "Google", "Social Media", "Other"] as const,
  images: [
    {
      src: "/images/6ea05005_JPEGs_for_Website2.jpg",
      alt: "Modern Upper East Side NYC Apartment living space",
    },
    {
      src: "/images/6523b57e_2111_SB_70HenrySt_379.jpg",
      alt: "Brooklyn Heights NYC Penthouse interior",
    },
    {
      src: "/images/675221c7_UWS_NY_AptReno3.jpg",
      alt: "Upper West Side NYC Flat architectural detail",
    },
    {
      src: "/images/3b939321_Berkowitz2.jpg",
      alt: "Upper West Side NYC Prewar Apartment living room",
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    "slug": "modern-upper-east-side-nyc-prewar-apartment",
    "title": "Modern Upper East Side NYC Prewar Apartment",
    "location": "Upper East Side, New York",
    "category": "Residential",
    "thumbnail": "/images/58045ec4_REDUCED_EDIT_DiningRoomWide_East_72nd.jpeg",
    "workThumbnail": "/images/123650bf_2544_SB_150_East_72nd_457.jpg",
    "gallery": [
      {
        "src": "/images/4016bb02_2544_SB_150_East_72nd_742.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 1"
      },
      {
        "src": "/images/8220dada_2544_SB_150_East_72nd_422.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 2"
      },
      {
        "src": "/images/52621b2a_2544_SB_150_East_72nd_813.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 3"
      },
      {
        "src": "/images/47d494b9_2544_SB_150_East_72nd_803.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 4"
      },
      {
        "src": "/images/5fef5a24_2544_SB_150_East_72nd_778.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 5"
      },
      {
        "src": "/images/123650bf_2544_SB_150_East_72nd_457.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 6"
      },
      {
        "src": "/images/a27f88d1_2544_SB_150_East_72nd_621.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 7"
      },
      {
        "src": "/images/2021963e_2544_SB_150_East_72nd_597.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 8"
      },
      {
        "src": "/images/20359268_LivingRoom_Persp2_2.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 9"
      },
      {
        "src": "/images/58045ec4_REDUCED_EDIT_DiningRoomWide_East_72nd.jpeg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 10"
      },
      {
        "src": "/images/2d6f6fbf_2544_SB_150_East_72nd_219.jpg",
        "width": 1500,
        "height": 1200,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 11"
      },
      {
        "src": "/images/3f2282b0_2544_SB_150_East_72nd_227.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 12"
      },
      {
        "src": "/images/2583a3a7_2544_SB_150_East_72nd_190.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 13"
      },
      {
        "src": "/images/7be005e5_2544_SB_150_East_72nd_163.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 14"
      },
      {
        "src": "/images/105d4cf7_2544_SB_150_East_72nd_095.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 15"
      },
      {
        "src": "/images/c5537a53_2544_SB_150_East_72nd_836.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 16"
      },
      {
        "src": "/images/c9903acc_2544_SB_150_East_72nd_245.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 17"
      },
      {
        "src": "/images/f8683b17_2544_SB_150_East_72nd_398.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Prewar Apartment — View 18"
      }
    ]
  },
  {
    "slug": "modern-upper-east-side-nyc-apartment",
    "title": "Modern Upper East Side NYC Apartment",
    "location": "Upper East Side, New York",
    "category": "Residential",
    "thumbnail": "/images/57e2769d_PSEDIT_2022_SB_47E88th_529.jpg",
    "workThumbnail": "/images/57e2769d_PSEDIT_2022_SB_47E88th_529.jpg",
    "gallery": [
      {
        "src": "/images/f7e6607b_JPEGs_for_Website7.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 1"
      },
      {
        "src": "/images/c5cd6e76_JPEGs_for_Website5.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 2"
      },
      {
        "src": "/images/5c94dc6a_2022_SB_47E88th_770-2.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 3"
      },
      {
        "src": "/images/249b7930_2022_SB_47E88th_778.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 4"
      },
      {
        "src": "/images/105fc401_2022_SB_47E88th_836.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 5"
      },
      {
        "src": "/images/7a8c9b73_PSEDIT_2022_SB_47E88th_529.jpg",
        "width": 1500,
        "height": 1072,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 6"
      },
      {
        "src": "/images/206f6bfc_JPEGs_for_Website9.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 7"
      },
      {
        "src": "/images/349a8aad_2022_SB_47E88th_448.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 8"
      },
      {
        "src": "/images/da44af7d_JPEGs_for_Website10.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 9"
      },
      {
        "src": "/images/4f1aaa21_2022_SB_47E88th_498.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 10"
      },
      {
        "src": "/images/ba08f88a_JPEGs_for_Website12.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 11"
      },
      {
        "src": "/images/2832864e_2022_SB_47E88th_069.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 12"
      },
      {
        "src": "/images/741fba14_2022_SB_47E88th_754_1_.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 13"
      },
      {
        "src": "/images/ad498ca4_JPEGs_for_Website17.jpg",
        "width": 1500,
        "height": 1072,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 14"
      },
      {
        "src": "/images/bf73acc0_2022_SB_47E88th_148.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Modern Upper East Side NYC Apartment — View 15"
      },
      {
        "src": "/images/84c45e26_JPEGs_for_Website22.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 16"
      },
      {
        "src": "/images/80e94732_JPEGs_for_Website21.jpg",
        "width": 1500,
        "height": 1279,
        "isPortrait": false,
        "alt": "Modern Upper East Side NYC Apartment — View 17"
      }
    ]
  },
  {
    "slug": "upper-west-side-nyc-prewar-apartment",
    "title": "Upper West Side NYC Prewar Apartment",
    "location": "Upper West Side, New York",
    "category": "Residential",
    "thumbnail": "/images/477b7a70_1920_SB_325W71ST_517_EDITED.jpg",
    "workThumbnail": "/images/477b7a70_1920_SB_325W71ST_517_EDITED.jpg",
    "gallery": [
      {
        "src": "/images/8f96fd04_1920_SB_325W71ST_517_EDITED__1_.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Prewar Apartment — View 1"
      },
      {
        "src": "/images/b8553c54_1920_SB_325W71ST_517_EDITED-02.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 2"
      },
      {
        "src": "/images/2d8bc815_2025-09-03_at_21.32.19.png",
        "width": 1048,
        "height": 1584,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 3"
      },
      {
        "src": "/images/d6e7e332_Berkowitz5.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Prewar Apartment — View 4"
      },
      {
        "src": "/images/ed8450e1_1920_SB_325W71ST_275.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 5"
      },
      {
        "src": "/images/7ff91654_1920_SB_325W71ST_266.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 6"
      },
      {
        "src": "/images/1f1c63b2_1920_SB_325W71ST_238.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 7"
      },
      {
        "src": "/images/a5b72858_test.jpg",
        "width": 1500,
        "height": 1205,
        "isPortrait": false,
        "alt": "Upper West Side NYC Prewar Apartment — View 8"
      },
      {
        "src": "/images/f5736b0a_1920_SB_325W71ST_471.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 9"
      },
      {
        "src": "/images/74f79b0d_1920_SB_325W71ST_080.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 10"
      },
      {
        "src": "/images/8b49139d_1920_SB_325W71ST_093.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 11"
      },
      {
        "src": "/images/ae33cae1_1920_SB_325W71ST_326.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 12"
      },
      {
        "src": "/images/7ea26a1b_1920_SB_325W71ST_422.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Prewar Apartment — View 13"
      },
      {
        "src": "/images/4beaf89c_1920_SB_325W71ST_298.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 14"
      },
      {
        "src": "/images/85559c6c_1920_SB_325W71ST_763-2.jpg",
        "width": 1500,
        "height": 1799,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 15"
      },
      {
        "src": "/images/0ca9a2fb_1920_SB_325W71ST_731_EDITED.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Prewar Apartment — View 16"
      },
      {
        "src": "/images/ae024182_Berkowitz14.jpg",
        "width": 1500,
        "height": 1260,
        "isPortrait": false,
        "alt": "Upper West Side NYC Prewar Apartment — View 17"
      }
    ]
  },
  {
    "slug": "brooklyn-heights-nyc-rooftop",
    "title": "Brooklyn Heights NYC Rooftop",
    "location": "Brooklyn Heights, New York",
    "category": "Outdoor & Terrace",
    "thumbnail": "/images/a67a84f6_2635_SB_79_OrangeSt_Rooftop_160.jpg",
    "workThumbnail": "/images/a67a84f6_2635_SB_79_OrangeSt_Rooftop_160.jpg",
    "gallery": [
      {
        "src": "/images/b59f9c99_2635_SB_79_OrangeSt_Rooftop_223.jpg",
        "width": 1500,
        "height": 1001,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Rooftop — View 1"
      },
      {
        "src": "/images/3fe9753d_2635_SB_79_OrangeSt_Rooftop_178.jpg",
        "width": 1500,
        "height": 2100,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Rooftop — View 2"
      },
      {
        "src": "/images/c36e2a9f_2635_SB_79_OrangeSt_Rooftop_238.jpg",
        "width": 1500,
        "height": 1875,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Rooftop — View 3"
      },
      {
        "src": "/images/c09cc0b6_2635_SB_79_OrangeSt_Rooftop_287.jpg",
        "width": 1500,
        "height": 1875,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Rooftop — View 4"
      },
      {
        "src": "/images/ccc9bbc7_2635_SB_79_OrangeSt_Rooftop_326.jpg",
        "width": 1500,
        "height": 2249,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Rooftop — View 5"
      },
      {
        "src": "/images/a67a84f6_2635_SB_79_OrangeSt_Rooftop_160.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Rooftop — View 6"
      },
      {
        "src": "/images/3f93383d_2635_SB_79_OrangeSt_Rooftop_347.jpg",
        "width": 1500,
        "height": 2249,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Rooftop — View 7"
      },
      {
        "src": "/images/54b6fe67_2635_SB_79_OrangeSt_Rooftop_017.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Rooftop — View 8"
      }
    ]
  },
  {
    "slug": "brooklyn-heights-nyc-penthouse",
    "title": "Brooklyn Heights NYC Penthouse",
    "location": "Brooklyn Heights, New York",
    "category": "Residential",
    "thumbnail": "/images/f14d6a2b_2111_SB_70HenrySt_308.jpg",
    "workThumbnail": "/images/f14d6a2b_2111_SB_70HenrySt_308.jpg",
    "gallery": [
      {
        "src": "/images/f14d6a2b_2111_SB_70HenrySt_308.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Penthouse — View 1"
      },
      {
        "src": "/images/9b41c9b7_2111_SB_70HenrySt_244.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Penthouse — View 2"
      },
      {
        "src": "/images/3b1cc7f8_2111_SB_70HenrySt_211.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Penthouse — View 3"
      },
      {
        "src": "/images/89319bd8_2111_SB_70HenrySt_163.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Penthouse — View 4"
      },
      {
        "src": "/images/2e3b0586_2111_SB_70HenrySt_263.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Penthouse — View 5"
      },
      {
        "src": "/images/da85fe00_2111_SB_70HenrySt_330.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Penthouse — View 6"
      },
      {
        "src": "/images/ab6a4dc1_2111_SB_70HenrySt_379_1.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Brooklyn Heights NYC Penthouse — View 7"
      },
      {
        "src": "/images/245af9d9_2111_SB_70HenrySt_028_edit.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Penthouse — View 8"
      },
      {
        "src": "/images/f89dc01b_2111_SB_70HenrySt_093_edit.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Brooklyn Heights NYC Penthouse — View 9"
      }
    ]
  },
  {
    "slug": "tribeca-nyc-apartment",
    "title": "Tribeca NYC Apartment",
    "location": "Tribeca, New York",
    "category": "Residential",
    "thumbnail": "/images/1e192c73_Tribeca2.png",
    "workThumbnail": "/images/1e192c73_Tribeca2.png",
    "gallery": [
      {
        "src": "/images/1e192c73_Tribeca2.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 1"
      },
      {
        "src": "/images/33e30cbc_Tribeca4.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 2"
      },
      {
        "src": "/images/7e9f6ec1_Tribeca7.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 3"
      },
      {
        "src": "/images/e0bf133a_Tribeca5.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 4"
      },
      {
        "src": "/images/59c60223_Tribeca6.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 5"
      },
      {
        "src": "/images/65b912ee_Tribeca9.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Tribeca NYC Apartment — View 6"
      }
    ]
  },
  {
    "slug": "upper-east-side-nyc-lobby-lounge",
    "title": "Upper East Side NYC Lobby Lounge",
    "location": "Upper East Side, New York",
    "category": "Lobby & Amenity",
    "thumbnail": "/images/55548361_Loft17_SafaeBen.Lobby-View01.Final_JPEG.jpg",
    "workThumbnail": "/images/55548361_Loft17_SafaeBen.Lobby-View01.Final_JPEG.jpg",
    "gallery": [
      {
        "src": "/images/52039c45_Loft17_Safae_Ben.Lobby.Draft03.V01.jpg",
        "width": 1500,
        "height": 1071,
        "isPortrait": false,
        "alt": "Upper East Side NYC Lobby Lounge — View 1"
      },
      {
        "src": "/images/7c381667_Loft17_SafaeBen.Lobby-View02.Final_1JPEG.jpg",
        "width": 1500,
        "height": 1071,
        "isPortrait": false,
        "alt": "Upper East Side NYC Lobby Lounge — View 2"
      },
      {
        "src": "/images/6ae7ac3c_Loft17_SafaeBen.Lobby_Stair.Final_JPEG.jpg",
        "width": 1500,
        "height": 1071,
        "isPortrait": false,
        "alt": "Upper East Side NYC Lobby Lounge — View 3"
      }
    ]
  },
  {
    "slug": "prospect-park-west-brooklyn-prewar",
    "title": "Prospect Park West Brooklyn Prewar",
    "location": "Park Slope, Brooklyn",
    "category": "Residential",
    "thumbnail": "/images/26807dd4_1901_SB_44_ProspectParkWest_012-2.jpg",
    "workThumbnail": "/images/26807dd4_1901_SB_44_ProspectParkWest_012-2.jpg",
    "gallery": [
      {
        "src": "/images/d7565848_REducedREPLACEMENT_1901_SB_44_ProspectParkWest_012.jpg",
        "width": 1500,
        "height": 1177,
        "isPortrait": false,
        "alt": "Prospect Park West Brooklyn Prewar — View 1"
      },
      {
        "src": "/images/d20dff7a_1901_SB_44_ProspectParkWest_023.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 2"
      },
      {
        "src": "/images/e7b7d773_1901_SB_44_ProspectParkWest_108.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 3"
      },
      {
        "src": "/images/714e8d84_Tompkins6.jpg",
        "width": 1500,
        "height": 1910,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 4"
      },
      {
        "src": "/images/ec377d06_1901_SB_44_ProspectParkWest_033.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 5"
      },
      {
        "src": "/images/0d1af8ca_1901_SB_44_ProspectParkWest_061.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 6"
      },
      {
        "src": "/images/10d532ef_1901_SB_44_ProspectParkWest_067.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 7"
      },
      {
        "src": "/images/abe03dce_1901_SB_44_ProspectParkWest_078.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 8"
      },
      {
        "src": "/images/54175688_1901_SB_44_ProspectParkWest_101.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 9"
      },
      {
        "src": "/images/dfbf8884_Tompkins2.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 10"
      },
      {
        "src": "/images/17854367_Tompkins12.jpg",
        "width": 1237,
        "height": 1862,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 11"
      },
      {
        "src": "/images/73c19680_1901_SB_44_ProspectParkWest_114.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Prospect Park West Brooklyn Prewar — View 12"
      }
    ]
  },
  {
    "slug": "upper-west-side-nyc-flat",
    "title": "Upper West Side NYC Flat",
    "location": "Upper West Side, New York",
    "category": "Residential",
    "thumbnail": "/images/8ebcaaed_UWS_NY_AptReno4.jpg",
    "workThumbnail": "/images/8ebcaaed_UWS_NY_AptReno4.jpg",
    "gallery": [
      {
        "src": "/images/fb1cfc00_UWS_NY_AptReno4.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Flat — View 1"
      },
      {
        "src": "/images/c4353dd3_UWS_NY_Reno_Apt.6.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Flat — View 2"
      },
      {
        "src": "/images/769bc3a2_UWS_NY_AptReno2.jpg",
        "width": 1500,
        "height": 2927,
        "isPortrait": true,
        "alt": "Upper West Side NYC Flat — View 3"
      },
      {
        "src": "/images/ff91c001_UWS_NY_AptReno3.jpg",
        "width": 1500,
        "height": 1857,
        "isPortrait": true,
        "alt": "Upper West Side NYC Flat — View 4"
      },
      {
        "src": "/images/5e2fef92_UWS_NY_APT_RENO4.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Flat — View 5"
      },
      {
        "src": "/images/fb50c9f0_UWS_NY_APT_RENO6.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Flat — View 6"
      },
      {
        "src": "/images/08c6a1ee_250W75_-_8.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Flat — View 7"
      },
      {
        "src": "/images/62be599b_PSEDIT_250W75_-_12.jpg",
        "width": 1500,
        "height": 1691,
        "isPortrait": true,
        "alt": "Upper West Side NYC Flat — View 8"
      },
      {
        "src": "/images/de3ff8e5_250W75_-_11.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Upper West Side NYC Flat — View 9"
      },
      {
        "src": "/images/280ad1ad_UWS_NY_APT_RENO11.jpg",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Upper West Side NYC Flat — View 10"
      }
    ]
  },
  {
    "slug": "midtown-east-nyc-lobby",
    "title": "Midtown East NYC Lobby",
    "location": "Midtown East, New York",
    "category": "Lobby & Amenity",
    "thumbnail": "/images/ca16fbef_Update_1941_SB_347_E53_111-Recovered.png",
    "workThumbnail": "/images/ca16fbef_Update_1941_SB_347_E53_111-Recovered.png",
    "gallery": [
      {
        "src": "/images/e6ab74b9_Update_1941_SB_347_E53_111-Recovered.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Midtown East NYC Lobby — View 1"
      },
      {
        "src": "/images/b7be58ea_1941_SB_347_E53_043.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Midtown East NYC Lobby — View 2"
      },
      {
        "src": "/images/bafb6349_Update_Lobby_347E.53rdSt.5.png",
        "width": 1500,
        "height": 2251,
        "isPortrait": true,
        "alt": "Midtown East NYC Lobby — View 3"
      },
      {
        "src": "/images/294f7ca0_1941_SB_347_E53_100.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Midtown East NYC Lobby — View 4"
      },
      {
        "src": "/images/1f61b43d_1941_SB_347_E53_024.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Midtown East NYC Lobby — View 5"
      },
      {
        "src": "/images/a9b3c9a9_Update_Lobby_347E.53rdSt.14.png",
        "width": 1500,
        "height": 1000,
        "isPortrait": false,
        "alt": "Midtown East NYC Lobby — View 6"
      },
      {
        "src": "/images/4c9de99a_1941_SB_347_E53_001.jpg",
        "width": 1500,
        "height": 2250,
        "isPortrait": true,
        "alt": "Midtown East NYC Lobby — View 7"
      }
    ]
  }
];
