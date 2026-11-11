import About from "@/components/about";
import AboutPreviewKost from "@/components/about-preview-kost";

export default function AboutContainer() {
  return (
    <section className="grid grid-cols-1 gap-12 md:grid-cols-6 lg:grid-cols-5">
      <About className="md:col-span-3 lg:col-span-2" />
      <AboutPreviewKost className="md:col-span-3 lg:col-span-3" />
    </section>
  );
}
