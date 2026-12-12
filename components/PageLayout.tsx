import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
