import About from "@/components/about";

export default function AboutContainer() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-5">
      <About className="md:col-span-3 lg:col-span-2" />
    </section>
  );
}
