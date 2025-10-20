"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [popup, setPopup] = useState<{ show: boolean; text: string }>({
    show: false,
    text: "",
  });

  const [bling, setBling] = useState<
    { top: string; left: string; duration: string }[]
  >([]);

  useEffect(() => {
    const arr = Array.from({ length: 25 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${2 + Math.random() * 3}s`,
    }));
    setBling(arr);
  }, []);

  const projects = [
    {
      title: "Bouquet Management Product",
      tech: "Laravel · PostgreSQL",
      desc: "Aplikasi pengelolaan produk buket bunga dengan sistem admin dan user.",
    },
    {
      title: "Stopwatch Countdown",
      tech: "Node.js · Express.js",
      desc: "Proyek backend dengan fitur stopwatch dan countdown menggunakan EJS.",
    },
    {
      title: "Heap & Huffman Coding",
      tech: "Java",
      desc: "Algoritma untuk kompresi data dan struktur heap.",
    },
    {
      title: "Trie Dictionary",
      tech: "Java",
      desc: "Struktur data untuk pencarian kata cepat dan efisien.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-yellow-200 to-sky-200 flex flex-col items-center justify-start text-gray-800 p-8">
      {/* Latar belakang gradasi lembut */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.7),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(255,182,193,0.5),transparent_60%)] blur-2xl animate-pulse"></div>

      {/* Efek bintang/bling */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bling.map((b, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-ping opacity-60"
            style={{
              top: b.top,
              left: b.left,
              animationDuration: b.duration,
            }}
          ></span>
        ))}
      </div>

      {/* Avatar */}
      <div className="relative mt-10">
        <div className="absolute inset-0 rounded-full blur-md bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400 animate-spin-slow opacity-60"></div>
        <img
          src="/jeongwoo.jpeg"
          alt="avatar"
          width={130}
          height={130}
          className="rounded-full border-4 border-white shadow-[0_0_30px_rgba(255,255,255,0.8)] relative z-10"
        />
      </div>

      {/* Nama & Deskripsi */}
      <h1 className="mt-6 text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 drop-shadow-md">
        Adelia Sassy Mulya
      </h1>
      <p className="mt-2 text-lg text-gray-700">
        🌸 Web Developer · Creative Coder · Design Enthusiast
      </p>

      {/* Tentang */}
      <section className="mt-10 max-w-2xl text-center bg-white/50 backdrop-blur-md p-6 rounded-[2rem] shadow-md border border-white/30">
        <h2 className="text-2xl font-semibold mb-3 text-pink-700">About Me</h2>
        <p>
          Mahasiswa Informatika yang suka menggabungkan logika dan estetika.
          Fokus pada pengembangan web, algoritma, dan desain UI interaktif.
        </p>
      </section>

      {/* Project */}
      <section className="mt-14 w-full max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-8 text-sky-700">
          🌈 My Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              onClick={() => setPopup({ show: true, text: p.desc })}
              className="p-6 bg-white/60 rounded-[2rem] shadow-lg hover:scale-105 hover:bg-pink-200/60 transition cursor-pointer backdrop-blur-md border border-white/40"
            >
              <h3 className="text-xl font-semibold text-pink-700 mb-2">
                {p.title}
              </h3>
              <p className="italic text-sm text-gray-600 mb-2">{p.tech}</p>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-14 max-w-2xl text-center bg-white/50 p-6 rounded-[2rem] shadow-md border border-white/30 backdrop-blur-md">
        <h2 className="text-2xl font-semibold mb-4 text-sky-700">✨ Skills</h2>
        <p>
          Java · Laravel · Node.js · PostgreSQL · React · TailwindCSS · MongoDB
        </p>
      </section>

      {/* Contact */}
      <section className="mt-14 text-center text-gray-700">
        <h2 className="text-2xl font-semibold mb-3 text-pink-700">Contact</h2>
        <p>📧 adelia.535240083@stu.untar.ac.id</p>
        <p>📱 0881-9168-888</p>
      </section>

      <footer className="mt-14 text-sm text-gray-600 mb-6">
        © 2025 Adelia Sassy Mulya · All rights reserved 🌸
      </footer>

      {/* Popup */}
      {popup.show && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-[1.5rem] shadow-lg max-w-sm text-center">
            <p className="text-gray-700 mb-4">{popup.text}</p>
            <button
              onClick={() => setPopup({ show: false, text: "" })}
              className="px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
