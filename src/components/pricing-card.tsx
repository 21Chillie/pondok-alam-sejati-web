import { cn } from "cn";
import { Bath, Bed, Fan, Archive, Wifi, AirVent } from "lucide-react";
import Link from "next/link";

import {
  PricePeriod,
  RoomPackages,
  BedroomFacilities,
} from "@/types/global.type";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { getLinkPackages } from "@/lib/package-link";

const FACILITIES = {
  bedroom: { icon: Bed, label: "Tempat Tidur" },
  shelf: { icon: Archive, label: "Lemari" },
  ac: { icon: AirVent, label: "AC" },
  fan: { icon: Fan, label: "Kipas Angin" },
  bathroom: { icon: Bath, label: "Kamar Mandi Dalam" },
  wifi: { icon: Wifi, label: "WiFi Gratis" },
} as const satisfies Record<
  BedroomFacilities,
  { icon: typeof Bed; label: string }
>;

export default function PricingCard({
  roomType,
  roomClassType,
  description,
  priceMonthly,
  priceYearly,
  facilities,
  className,
  pricePeriod,
}: RoomPackages & { className?: string; pricePeriod: PricePeriod }) {
  const formatPrice = (n: number) => `Rp. ${n.toLocaleString("id-ID")}`;

  const priceDiscount = Math.round(
    ((priceMonthly * 12 - priceYearly) / (priceMonthly * 12)) * 100
  );

  return (
    <Card
      className={cn(
        roomType === "nyaman" && "bg-success text-white",
        "relative flex flex-col ring-border",
        className
      )}>
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs uppercase">Tipe {roomClassType}</p>
          {roomType === "nyaman" && (
            <div className="absolute top-4 right-4 border px-1.5 py-1">
              <span className="text-xs uppercase">dengan ac</span>
            </div>
          )}
        </div>

        <div>
          <CardTitle
            className={cn(
              roomType === "nyaman" ? "text-white" : "text-primary",
              "font-serif text-2xl text-[30px] leading-tight font-normal capitalize"
            )}>
            {roomType}
          </CardTitle>
          <CardDescription
            className={
              roomType === "nyaman" ? "text-white/80" : "text-muted-foreground"
            }>
            {description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-6">
        <div className={cn("border-b pb-6")}>
          <h3 className={cn("mb-3 text-xl font-semibold")}>
            {formatPrice(pricePeriod === "month" ? priceMonthly : priceYearly)}
            <span className="font-sans text-xs font-normal">
              {" "}
              / {pricePeriod === "month" ? "Bulan" : "Tahun"}
            </span>
          </h3>

          <p
            className={cn(
              roomType === "nyaman" ? "text-white/80" : "text-muted-foreground",
              "text-xs"
            )}>
            {pricePeriod === "year" &&
              roomType !== "minimal" &&
              `Lebih hemat mulai ${priceDiscount}%, setara ${formatPrice(Math.round(priceYearly / 12))} / bulan.`}

            {pricePeriod === "month" &&
              roomType !== "minimal" &&
              `Ambil pertahun lebih hemat ${priceDiscount}%.`}

            {roomType === "minimal" && "Paket kamar paling ekonomis."}
          </p>
        </div>

        <div className="my-6">
          <p
            className={cn(
              roomType === "nyaman" ? "text-white" : "text-muted-foreground",
              "text-xs uppercase"
            )}>
            Fasilitas kamar
          </p>

          <ul className="mt-3 space-y-2">
            {facilities.map((facility) => {
              const { icon: Icon, label } = FACILITIES[facility];
              return (
                <li
                  key={facility}
                  className="flex items-center gap-2">
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      roomType !== "nyaman" && "text-accent"
                    )}
                  />
                  <span className="text-sm">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="bg-transparent">
        <Link
          className={
            "w-full border border-border bg-secondary py-2 text-center text-primary transition-colors hover:bg-accent hover:text-white"
          }
          href={getLinkPackages({ pricePeriod, roomType })}
          target="_blank"
          rel="noopener">
          <span>Tanyakan kamar ini</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
