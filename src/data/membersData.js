// src/data/membersData.js

// ✅ Menu list
export const MENU = [
  { id: "leads", label: "leads" },
  { id: "cdpc", label: "cdpc" },
  { id: "technical", label: "technical" },
  { id: "inaugural", label: "inaugural" },
  { id: "cultural", label: "cultural" },
  { id: "crlr", label: "cr lr" },
  { id: "iqac", label: "iqac" },
  { id: "other", label: "other" },
];


export const MEMBERS = {
  leads: {
    president: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/chrysalis2024_1_a6qydh.jpg",
      title: "President Name",
      subtitle: "President",
      url: "https://instagram.com/",
    },

    vicePresidents: [
      {
        image:
          "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/chrysalis2024_1_a6qydh.jpg",
        title: "Vice President 1",
        subtitle: "Vice President",
        url: "https://instagram.com/",
      },
      {
        image:
          "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/Chrysalis2024_2_ogltg1.jpg",
        title: "Vice President 2",
        subtitle: "Vice President",
        url: "https://instagram.com/",
      },
    ],
  },

  cdpc: Array.from({ length: 12 }).map((_, i) => ({
    image: `https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_1_blzalr.jpg`, // replace each properly
    title: `CDPC Member ${i + 1}`,
    subtitle: "CDPC",
    url: "https://instagram.com/",
  })),

  technical: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_2_h7tztm.jpg",
      title: "Technical Head",
      subtitle: "Technical Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 8 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_3_uhc8gz.jpg", // replace each properly
      title: `Tech Member ${i + 1}`,
      subtitle: "Technical Team",
      url: "https://instagram.com/",
    })),
  },

  inaugural: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_3_bjiqbi.jpg",
      title: "Inaugural Head",
      subtitle: "Inaugural Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_4_zuarry.jpg", // replace each properly
      title: `Inaugural Member ${i + 1}`,
      subtitle: "Inaugural Team",
      url: "https://instagram.com/",
    })),
  },

  cultural: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/Chrysalis2024_2_ogltg1.jpg",
      title: "Cultural Head",
      subtitle: "Cultural Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 8 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/chrysalis2024_1_a6qydh.jpg", // replace each properly
      title: `Cultural Member ${i + 1}`,
      subtitle: "Cultural Team",
      url: "https://instagram.com/",
    })),
  },

  crlr: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_2_h7tztm.jpg",
      title: "CR/LR Head",
      subtitle: "CR/LR Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 5 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_1_blzalr.jpg", // replace each properly
      title: `CR/LR Member ${i + 1}`,
      subtitle: "CR/LR Team",
      url: "https://instagram.com/",
    })),
  },

  iqac: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_3_uhc8gz.jpg",
      title: "IQAC Head",
      subtitle: "IQAC Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 5 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_3_bjiqbi.jpg", // replace each properly
      title: `IQAC Member ${i + 1}`,
      subtitle: "IQAC Team",
      url: "https://instagram.com/",
    })),
  },

  other: {
    head: {
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/chrysalis2024_1_a6qydh.jpg",
      title: "Other Head",
      subtitle: "Management Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 5 }).map((_, i) => ({
      image:
        "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_4_zuarry.jpg", // replace each properly
      title: `Other Member ${i + 1}`,
      subtitle: "Support Team",
      url: "https://instagram.com/",
    })),
  },
};
