"use client";
import { useState } from "react";

export default function Page() {
  // ✅ Type define
  type PageKey = "home" | "about" | "contact";

  // ✅ State
  const [page, setPage] = useState<PageKey>("home");

  // ✅ Images mapping
  const img: Record<PageKey, string> = {
    home: "home.jpg",
    about: "about.jpg",
    contact: "contact.jpg",
  };

  // ✅ Pages array (FIXED ERROR HERE)
  const pages: PageKey[] = ["home", "about", "contact"];

  // ✅ Header
  const Header = () => (
    <nav className="flex justify-between items-center px-6 py-4 bg-white/20 backdrop-blur-lg text-white">
      <h1 className="font-bold text-xl">K-POP FEST</h1>
      <div className="flex gap-6">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className="hover:text-pink-300 transition capitalize"
          >
            {p}
          </button>
        ))}
      </div>
    </nav>
  );

  // ✅ Footer
  const Footer = () => (
    <footer className="text-center p-4 bg-white/20 backdrop-blur text-white mt-auto">
      © 2026 K-POP FEST
    </footer>
  );

  // ✅ Section Props Type
  type SectionProps = {
    title: string;
    text: string;
    image: string;
  };

  // ✅ Section Component
  const Section = ({ title, text, image }: SectionProps) => (
    <div className="flex flex-col items-center justify-center h-full text-white">
      <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl text-center transition hover:scale-105 shadow-lg">
        <img
          src={image}
          className="w-80 h-52 object-cover rounded mb-4"
          alt={title}
        />
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-2">{text}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-r from-purple-500 to-pink-500">
      <Header />

      {/* Background Section */}
      <div
        className="flex-1 flex items-center justify-center bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url(${img[page]})` }}
      >
        {page === "home" && (
          <Section
            title="Welcome to Concert"
            text="Experience K-pop Live"
            image={img.home}
          />
        )}

        {page === "about" && (
          <Section
            title="About Event"
            text="Amazing performances & vibes"
            image={img.about}
          />
        )}

        {page === "contact" && (
          <Section
            title="Contact Us"
            text="kpop@gmail.com"
            image={img.contact}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}