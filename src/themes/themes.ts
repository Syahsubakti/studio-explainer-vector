export type TopicKey = "sains" | "kesehatan" | "sejarah";

export interface CalmPalette {
  name: string;
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  muted: string;
  textPrimary: string;
  textSecondary: string;
}

export const CALM_THEMES: Record<TopicKey, CalmPalette> = {
  sains: {
    name: "Sains & Alam",
    background: "#F7E7B4",
    surface: "#F3C69F",
    primary: "#317087",
    secondary: "#7EB6CE",
    accent: "#6DA36C",
    muted: "#847A91",
    textPrimary: "#243B4A",
    textSecondary: "#4F6472",
  },
  kesehatan: {
    name: "Kesehatan & Tubuh",
    background: "#F4EFE6",
    surface: "#E6DFD3",
    primary: "#3A5A40",
    secondary: "#6DA36C",
    accent: "#DD6E4F",
    muted: "#7EB6CE",
    textPrimary: "#26382B",
    textSecondary: "#526658",
  },
  sejarah: {
    name: "Sejarah & Budaya",
    background: "#EFE7DA",
    surface: "#E2D5C1",
    primary: "#2B3F66",
    secondary: "#4D648D",
    accent: "#C96A4B",
    muted: "#7A5C49",
    textPrimary: "#2A2420",
    textSecondary: "#5C5047",
  },
};