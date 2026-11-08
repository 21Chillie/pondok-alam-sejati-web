import Navbar from "@/components/navigation/navbar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col">
        <header className="pt-6 max-2xl:px-4">
          <Navbar />
        </header>

        <main className="flex-1 max-2xl:px-4 my-12">{children}</main>

        <footer>Landing Footer</footer>
      </div>
    </div>
  );
}
