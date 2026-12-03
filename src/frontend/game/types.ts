export type OutfitId = "ao-dai-do" | "ao-vang-dau-troc" | "ao-ba-ba-xanh" | "ao-lam";

export interface CharacterCustomization {
  name: string;
  hairStyle: string;
  hairColor: number;
  shirtColor: number;
  pantsColor: number;
  accessory: string;
  skinColor: number;
}

export type StationId = "xin-que" | "can-xuong" | "tarot" | "hoang-dao" | "tu-vi";

export interface CircleObstacle {
  x: number;
  z: number;
  radius: number;
}
