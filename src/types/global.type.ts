export type ImageId =
  | "kamar"
  | "teras-kanan"
  | "teras-tengah"
  | "tampilan-depan";

export type PricePeriod = "year" | "month";

export type BedroomType = "nyaman" | "minimal" | "standar";

export type BedroomFacilities =
  | "bedroom"
  | "shelf"
  | "ac"
  | "fan"
  | "bathroom"
  | "wifi";

export type RoomPackages = {
  roomType: BedroomType;
  roomClassType: string;
  description: string;
  monthlyPackageAvailable: boolean;
  priceMonthly: number;
  priceYearly: number;
  facilities: BedroomFacilities[];
};
