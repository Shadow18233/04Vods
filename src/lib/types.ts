export type Video = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  category: string;
  duration?: string; // "12:30"
  platform: "YouTube" | "Twitch" | "TikTok" | "Otra";
  url: string;
  thumbnail?: string;
  tags: string[];
  featured?: boolean;
  sample?: boolean; // marca un elemento de ejemplo (se muestra como "Ejemplo" y no cuenta en las estadísticas)
};

export type Moment = { time: string; label: string };

export type Vod = {
  slug: string;
  title: string;
  player: string;
  date: string;
  rank: string;
  mode: string;
  region: string;
  season: string;
  matchType: string;
  result?: string;
  problem: string; // categoría del problema analizado, para filtrar
  summary: string;
  errors: string[];
  goodDecisions: string[];
  improvements: string[];
  finalTips: string[];
  moments: Moment[];
  tags: string[];
  url: string;
  embed?: string;
  thumbnail?: string;
  featured?: boolean;
  sample?: boolean; // marca un elemento de ejemplo (se muestra como "Ejemplo" y no cuenta en las estadísticas)
};

export type GuideSection = {
  title: string;
  body: string; // párrafos separados por línea en blanco; "- " para listas; **negrita**
  image?: string;
  video?: string;
};

export type Guide = {
  slug: string;
  title: string;
  date: string;
  category: string;
  readMinutes?: number;
  summary: string;
  image?: string;
  tags: string[];
  sections: GuideSection[];
  featured?: boolean;
  sample?: boolean; // marca un elemento de ejemplo (se muestra como "Ejemplo" y no cuenta en las estadísticas)
};
