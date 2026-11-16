import { BedroomType, PricePeriod } from "@/types/global.type";

export function getLinkPackages({
  pricePeriod,
  roomType,
}: {
  pricePeriod: PricePeriod;
  roomType: BedroomType;
}) {
  return `https://wa.me/6287862438067?text=Halo%2C%20saya%20ingin%20mengonfirmasi%20harga%20dan%20fasilitas%20kamar%20tipe%20${roomType.toUpperCase()}%20untuk%20sewa%20${pricePeriod === "month" ? "bulanan" : "tahunan"}%20di%20Pondok%20Alam%20Sejati.`;
}
