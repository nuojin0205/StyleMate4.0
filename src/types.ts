export type StyleChoice =
  | "any"
  | "casual"
  | "gentle"
  | "formal"
  | "fitness"
  | "elegant";

export type SceneChoice =
  | "any"
  | "class"
  | "work"
  | "date"
  | "outdoor"
  | "weekend"
  | "family";

export type WardrobeCategory =
  | "top"
  | "bottom"
  | "dress"
  | "outer"
  | "shoes"
  | "bag"
  | "accessory";

export interface WardrobeItem {
  id: string;
  imageUrl: string;
  name: string;
  category: WardrobeCategory;
  subCategory?: string;
  color: string;
  material?: string;
  thickness?: string;
  styleTags: string[];
  seasons: string[];
  tempRange?: string;
  frequency: "often" | "sometimes" | "rare";
  excludeFromRecommend?: boolean;
}

export interface BodyMeasurements {
  heightCm?: number;
  weightKg?: number;
  bustCm?: number;
  waistCm?: number;
  hipCm?: number;
  shoulderCm?: number;
  legLengthCm?: number;
  size?: "S" | "M" | "L" | "XL";
  bodyPreference?: string[];
}

export interface OutfitLook {
  id: string;
  title: string;
  usedItemIds: string[];
  missingPieces: string[];
  reason: string;
  weatherNote: string;
  sceneNote: string;
  bodyNote: string;
  preview: {
    topColor: string;
    bottomColor: string;
    outerColor?: string;
    shoeColor: string;
    silhouette: "straight" | "a-line" | "layered";
  };
}

export interface InspirationCard {
  id: string;
  title: string;
  sourceType: "editorial" | "trend";
  styleTags: string[];
  weatherText: string;
  sceneText: string;
  structure: string;
  replicateTip: string;
  wardrobeMatch: string;
  missingItems: string;
  searchKeyword: string;
}

export type TabId = "daily" | "wardrobe" | "inspiration";
