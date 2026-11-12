import { useState } from "react";

import { PricePeriod } from "@/types/global.type";

export function usePriceSelector() {
  const [pricePeriod, setPricePeriod] = useState<PricePeriod>("year");

  const changePricePeriod = (value: PricePeriod) => {
    setPricePeriod(value);
  };

  return { pricePeriod, changePricePeriod };
}
