import { useState } from "react";

import { PricePeriod, RoomPackages } from "@/types/global.type";

export function usePriceSelector() {
  const [pricePeriod, setPricePeriod] = useState<PricePeriod>("year");

  const changePricePeriod = (value: PricePeriod) => {
    setPricePeriod(value);
  };

  const roomPackages: RoomPackages[] = [
    {
      roomType: "nyaman",
      roomClassType: "A",
      description: "Istirahat lebih sejuk setelah hari yang panjang.",
      monthlyPackageAvailable: true,
      priceMonthly: 1100000,
      priceYearly: 8000000,
      facilities: ["bedroom", "shelf", "ac", "bathroom", "wifi"],
    },
    {
      roomType: "standar",
      roomClassType: "B",
      description: "Pilihan sederhana untuk kebutuhan sehari-hari.",
      monthlyPackageAvailable: true,
      priceMonthly: 750000,
      priceYearly: 6500000,
      facilities: ["bedroom", "shelf", "fan", "bathroom", "wifi"],
    },
    {
      roomType: "minimal",
      roomClassType: "C",
      description:
        "Pilihan ekonomis dengan kamar kosong yang dapat anda lengkapi sendiri sesuai kebutuhan.",
      monthlyPackageAvailable: false,
      priceMonthly: 0,
      priceYearly: 5000000,
      facilities: ["bathroom", "wifi"],
    },
  ];

  return { pricePeriod, changePricePeriod, roomPackages };
}
