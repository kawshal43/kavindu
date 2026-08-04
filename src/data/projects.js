const photographyGlob = import.meta.glob("../assets/photography/*.{jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default"
});

function sortByNumber(files) {
  return Object.entries(files)
    .sort(([firstPath], [secondPath]) => {
      const firstNumber = Number(firstPath.match(/(\d+)/)?.[1] || 99999);
      const secondNumber = Number(secondPath.match(/(\d+)/)?.[1] || 99999);
      return firstNumber - secondNumber;
    })
    .map(([, url]) => url);
}

export const galleries = {
  photography: sortByNumber(photographyGlob)
};

export const projects = [
  {
    id: "rawana-story-ai-video",
    title: "Rawana Story AI Video",
    category: "AI Video",
    description:
      "A cinematic documentary series exploring the mystery, legacy, knowledge, and technology associated with Rawana.",
    tags: ["AI Documentary", "Cinematic", "Sri Lankan History"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=b_C1xqq50nQ&t=3s",
    youtubeId: "b_C1xqq50nQ",
    details: {
      long:
        "ශ්‍රී ලංකාවේ ඉතිහාසයේ වඩාත්ම අභිරහස් චරිතයක් වූ රාවණා සැබවින්ම කවුද? මෙම සිනමාමය AI වාර්තාමය මාලාව පුරාවෘත්ත, ජනප්‍රවාද, පුරාවිද්‍යාත්මක සාක්ෂි සහ පුරාණ දැනුම අතරින් රාවණාගේ සැඟවුණු ලෝකය සොයා යයි."
    }
  },
  {
    id: "waduru-uruma-ai-video",
    title: "Waduru Uruma AI Video",
    category: "AI Video",
    description:
      "An imaginative story about inherited strength, intelligence, unity, and the courage to protect a legacy.",
    tags: ["AI Storytelling", "Adventure", "Cinematic"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=-_JhQiywX4U",
    youtubeId: "-_JhQiywX4U",
    details: {
      long:
        "වඳුරු උරුම යනු පරම්පරාවෙන් පැවත එන ශක්තිය, බුද්ධිය සහ එකමුතුවේ වටිනාකම කියාදෙන අද්විතීය AI කතාවකි. අභියෝග සහ වික්‍රමාන්විත ගමන් සමඟ මෙම නිර්මාණය නරඹන්නන්ව අලුත් ලෝකයකට රැගෙන යයි."
    }
  },
  {
    id: "monkey-king-legend-golden-warrior",
    title: "The Monkey King — Legend of the Golden Warrior",
    category: "AI Video",
    description:
      "A fantasy adventure about a legendary warrior, magical battles, courage, friendship, and discovering true strength.",
    tags: ["AI Fantasy", "Adventure", "Action"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=yDrmM2GuVJw",
    youtubeId: "yDrmM2GuVJw",
    thumbnail: "https://img.youtube.com/vi/yDrmM2GuVJw/maxresdefault.jpg",
    details: {
      long:
        "Deep inside an ancient mystical world, a legendary warrior awakens. Born with extraordinary power and an unbreakable spirit, the Monkey King begins a journey to discover his true destiny.\n\n" +
        "Facing powerful enemies, magical battles, and impossible challenges, he learns that true strength does not come from power alone — it comes from courage, friendship, and protecting those who cannot protect themselves.\n\n" +
        "With his golden staff, fearless heart, and unstoppable determination, the Monkey King rises against darkness and becomes a symbol of hope for the entire kingdom.\n\n" +
        "A legendary adventure filled with magic, action, fantasy, and the power of believing in yourself."
    }
  },
  {
    id: "after-effects-line-follow-transition",
    title: "After Effects Line Follow Transition",
    category: "Motion Design",
    description:
      "A motion graphics technique demonstrating a smooth line-follow transition created in Adobe After Effects.",
    tags: ["After Effects", "Motion Graphics", "Transitions"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=WxUQlTKfjTg",
    youtubeId: "WxUQlTKfjTg",
    thumbnail: "https://img.youtube.com/vi/WxUQlTKfjTg/maxresdefault.jpg",
    details: {
      long:
        "A focused After Effects project exploring line-follow animation, timing, shape movement, and transition design for clean, energetic visual sequences."
    }
  },
  {
    id: "keying-and-color-correction",
    title: "Working with Keying and Color Correction",
    category: "Video Editing",
    description:
      "A practical compositing and finishing workflow covering keying, cleanup, and color correction for polished video output.",
    tags: ["Keying", "Color Correction", "Video Editing"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=wUVa0YkQeoQ",
    youtubeId: "wUVa0YkQeoQ",
    thumbnail: "https://img.youtube.com/vi/wUVa0YkQeoQ/maxresdefault.jpg",
    details: {
      long:
        "A video editing workflow focused on working with keys and color correction. The project demonstrates how to isolate subjects, refine the composite, balance the image, and achieve a cleaner final look."
    }
  },
  {
    id: "professional-color-grading",
    title: "Professional Color Grading",
    category: "Video Editing",
    description:
      "A professional color-grading workflow focused on creating balanced tones, cinematic mood, and a polished final image.",
    tags: ["Color Grading", "DaVinci Resolve", "Cinematic Look"],
    type: "video",
    youtube: "https://www.youtube.com/watch?v=Iw2CeeqGugU",
    youtubeId: "Iw2CeeqGugU",
    thumbnail: "https://img.youtube.com/vi/Iw2CeeqGugU/maxresdefault.jpg",
    details: {
      long:
        "A professional color-grading project exploring tonal balance, contrast, color harmony, skin-tone control, and cinematic mood. The workflow transforms the raw image into a polished visual designed for a consistent and professional final presentation."
    }
  },
  {
    id: "bloom-capture-photography",
    title: "Bloom Capture Photography",
    category: "Photography",
    description:
      "A warm, cinematic portrait collection focused on atmosphere, natural emotion, and expressive light.",
    tags: ["Portraits", "Cinematic Light", "Retouching"],
    type: "photos",
    gallery: galleries.photography,
    details: {
      long:
        "A curated photography collection featuring expressive portraits, soft natural settings, and cinematic lighting. Each frame is edited to preserve mood, texture, and the personality of the subject."
    }
  }
];

export const categories = ["All", "AI Video", "Motion Design", "Video Editing", "Photography"];

export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}
