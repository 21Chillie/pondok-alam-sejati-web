// import { ArrowRight } from "lucide-react";
import Link from "next/link";

import ButtonToast from "@/components/reusable/button-toast";
import Leaf from "@/components/reusable/leaf";

export default function Navbar() {
  return (
    <nav className="border-b border-border pb-4">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1">
          <Leaf className="size-10 text-accent" />
          <div className="flex flex-col font-serif font-bold text-primary uppercase">
            <span className="sm:text-lg">pondok</span>
            <span className="text-sm sm:text-base">alam sejati</span>
          </div>
        </Link>

        {/* TODO: Placeholder link for now */}
        <ButtonToast
          buttonTitleMessage="Belum Tersedia"
          buttonMessage="Fitur ini sedang dalam tahap pengembangan."
          buttonText="Login admin"
        />

        {/*<Link
          className="group flex items-center gap-3 transition-colors hover:text-accent"
          href="https://wa.me/6287862438067?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20kamar%20Pondok%20Alam%20Sejati."
          target="_blank"
          rel="noopener">
          <span className="text-sm sm:text-base">Mari terhubung</span>
          <ArrowRight className="size-4 transition-transform group-hover:-rotate-45" />
        </Link>*/}
      </div>
    </nav>
  );
}
