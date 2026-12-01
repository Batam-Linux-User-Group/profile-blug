import React, { useState, useEffect } from "react";
import { motion, easeOut, stagger } from "motion/react";

import {
  Bintang,
  BintangBesar,
  ArrowVisiMisi,
  FotoBlug,
  Lingkaran,
  Next,
  FotoBlugNew,
} from "../../assets/LandingPage/index";

import FlipDown from "../Animation/FlipDown";
import FadeUp from "../Animation/FadeUp";
import FadeRight from "../Animation/FadeRight";
import FadeLeft from "../Animation/FadeLeft";

const VisiMisiBlug = () => {
  const [showNew, setShowNew] = useState(true);
  const [isImageOpen, setIsImageOpen] = useState(false);

  // Data foto lama dan baru
  const currentImage = showNew ? FotoBlugNew : FotoBlug;
  const currentYear = showNew ? "2026" : "2025";
  const currentLabel = showNew ? "Pengurus BLUG 2026" : "Pengurus BLUG 2025";

  // Animasi list misi
  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(0.2),
        when: "beforeChildren",
        ease: easeOut,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: easeOut,
      },
    },
  };

  // Keyboard shortcut pada lightbox
  useEffect(() => {
    if (!isImageOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsImageOpen(false);
      }

      if (event.key === "ArrowLeft") {
        setShowNew(false);
      }

      if (event.key === "ArrowRight") {
        setShowNew(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageOpen]);

  return (
    <>
      <div className="relative flex min-h-screen items-center overflow-hidden bg-white py-12 md:py-20">
        {/* Background Decorations */}
        <div
          className="absolute top-132 left-32 w-48 h-48 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${BintangBesar})` }}
        />

        <div
          className="absolute top-24 right-24 w-36 h-36 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${Bintang})` }}
        />

        <section className="relative z-10 w-full lg:max-w-screen-lg mx-auto px-5">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch justify-center gap-8 md:gap-4">
            {/* Left Column - Image & Year Badge */}
            <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center">
              {/* Image Container */}
              <div className="relative w-full max-w-md">
                {/* Foto */}
                <motion.button
                  type="button"
                  onClick={() => setIsImageOpen(true)}
                  className="relative block w-full aspect-[4/3] overflow-hidden rounded-2xl shadow-lg z-10 cursor-zoom-in group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, ease: easeOut }}
                  aria-label="Klik untuk memperbesar foto BLUG"
                >
                  <motion.img
                    key={showNew ? "new" : "old"}
                    src={currentImage}
                    alt={currentLabel}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: easeOut }}
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                      Perbesar Foto
                    </span>
                  </div>
                </motion.button>

                {/* Year Badge */}
                <motion.div
                  className="pointer-events-none absolute -top-10 -left-8 z-20 w-28 sm:w-40 md:-top-30 md:-left-20 md:w-48"
                  initial={{ opacity: 0, scale: 1.2 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                    ease: easeOut,
                  }}
                >
                  <div
                    className="w-full aspect-square bg-contain bg-center bg-no-repeat relative"
                    style={{ backgroundImage: `url(${Lingkaran})` }}
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <h2 className="text-yellow-500 font-bold text-3xl sm:text-4xl">
                      {currentYear}
                    </h2>

                    <p className="text-xs sm:text-sm font-semibold text-gray-900">
                      BPH BLUG
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Toggle Button */}
              <div className="relative z-20 mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowNew(false)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    !showNew
                      ? "bg-yellow-400 text-gray-900 shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  2025
                </button>

                <button
                  type="button"
                  onClick={() => setShowNew(true)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    showNew
                      ? "bg-yellow-400 text-gray-900 shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  2026
                </button>
              </div>

              {/* Current Photo Label */}
              <p className="mt-3 text-sm text-gray-500 font-medium">
                {currentLabel}
              </p>
            </div>

            {/* Right Column - Visi & Misi */}
            <div className="w-full md:w-1/2 relative z-10 flex items-center">
              <div className="max-w-xl w-full">
                {/* Arrow Decoration */}
                <FadeUp>
                  <div
                    className="absolute -right-12 top-48 w-24 h-48 bg-contain bg-center bg-no-repeat hidden lg:block"
                    style={{ backgroundImage: `url(${ArrowVisiMisi})` }}
                  />
                </FadeUp>

                {/* Section Label */}
                <FlipDown>
                  <span className="inline-block bg-yellow-300 text-xs font-bold px-3 py-1 mb-2 rounded">
                    Siapa Kami?
                  </span>
                </FlipDown>

                {/* Visi */}
                <FadeRight>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                    Visi BLUG
                  </h2>
                </FadeRight>

                <FadeLeft delay={0.2}>
                  <p className="text-gray-700 mb-6 text-justify leading-relaxed">
                    Menjadikan BLUG sebagai organisasi yang memprioritaskan
                    kepedulian terhadap setiap anggota, membantu mereka
                    berkembang dalam hard skill & soft skill, serta memberikan
                    kontribusi yang bermakna bagi masyarakat luas.
                  </p>
                </FadeLeft>

                {/* Misi */}
                <FadeRight>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">
                    Misi BLUG
                  </h2>
                </FadeRight>

                <motion.ul
                  className="space-y-3 text-gray-700"
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                >
                  {[
                    "Melibatkan semua anggota dalam kolaborasi setiap kegiatan BLUG",
                    "Aktif dalam pengembangan mutu anggota",
                    "Memberikan kontribusi yang bermanfaat bagi masyarakat luas, terutama di kalangan mahasiswa Polibatam",
                  ].map((text, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start gap-3"
                      variants={itemVariants}
                    >
                      <img
                        src={Next}
                        alt=""
                        className="w-10 h-10 mt-1 shrink-0"
                      />

                      <span className="pt-2">{text}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Image Lightbox */}
      {isImageOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsImageOpen(false)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute top-5 right-5 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white text-3xl flex items-center justify-center transition-colors"
            aria-label="Tutup foto"
          >
            &times;
          </button>

          {/* Previous Photo */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setShowNew(false);
            }}
            className="absolute left-4 sm:left-8 z-50 bg-white/10 hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors"
            aria-label="Foto tahun 2025"
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="relative max-w-6xl w-full flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <motion.img
              key={showNew ? "lightbox-new" : "lightbox-old"}
              src={currentImage}
              alt={currentLabel}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            />

            <p className="text-white text-sm sm:text-base mt-4 font-medium">
              {currentLabel}
            </p>
          </div>

          {/* Next Photo */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setShowNew(true);
            }}
            className="absolute right-4 sm:right-8 z-50 bg-white/10 hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors"
            aria-label="Foto tahun 2026"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
};

export default VisiMisiBlug;