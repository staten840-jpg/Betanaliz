export type Role = "vip" | "std" | "trial" | "admin";
export type Lang = "uz" | "ru" | "en";

export interface AccessKey {
  id: string;
  code: string;
  role: Role;
  note: string;
  days: number;
  price: number;
  active: boolean;
  created_at: string;
  expires_at: string;
  used_count: number;
}

export interface Ad {
  id: string;
  title: string;
  url: string;
  image_url: string;
  position: "top" | "mid" | "bottom";
  active: boolean;
  clicks: number;
  created_at: string;
}

export interface Referee {
  name: string;
  yA: number;
  rA: number;
  pen: number;
  lvl: string;
}

export interface Injury {
  n: string;
  s: string;
  r: string;
}

export interface Match {
  id: string;
  league: string;
  league_flag: string;
  league_color: string;
  home_team: string;
  home_short: string;
  away_team: string;
  away_short: string;
  match_date: string;
  match_time: string;
  stadium: string;
  home_form: string[];
  away_form: string[];
  home_ppg: number;
  away_ppg: number;
  home_rank: number;
  away_rank: number;
  home_gf: number;
  home_ga: number;
  away_gf: number;
  away_ga: number;
  h2h: { hW: number; d: number; aW: number; goals: number[] };
  corners: { hA: number; aA: number; o9: number; o11: number };
  yellow_cards: { hA: number; aA: number; o3: number; o4: number };
  red_cards: { h: number; a: number };
  referee: Referee;
  injuries: { home: Injury[]; away: Injury[] };
  tactics: { h: string; a: string };
  weather: { t: number; w: string; wind: number };
  odds: { h: number; d: number; a: number; btts: number; o25: number };
  predictions: {
    res: string; conf: number; btts: number; o25: number; o35: number;
    co9: number; co11: number; y3: number; ht: number; both: number; wtn: number;
  };
  similar: { m: string; res: string; h2h: string }[];
  lineup_key: string | null;
  week_number: number;
}

export interface PastResult {
  id: string;
  home_team: string;
  away_team: string;
  prediction: string;
  actual: string;
  correct: boolean;
  confidence: number;
  match_date: string;
}

export interface Player {
  pos: string;
  rating: number;
  price: string;
  age: number;
  nat: string;
  clubs: string[];
  started: string;
  caps: number;
}

export interface Session {
  code: string;
  role: Role;
  expiresAt: string;
}
