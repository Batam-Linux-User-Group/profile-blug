import { easeOut, motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { bgInti } from '../../assets/Pengurus';
import FadeDown from '../Animation/FadeDown';
import ZoomOut from '../Animation/ZoomOut';

const IntiDivision = ({ imageBaru, imageLama }) => {
  const [showLama, setShowLama] = useState(false);

  const imageSettings = {
    baru: {
      width: '100%',
      maxWidth: '1000px',
      scale: 1,
      x: -50,
      y: 0,
    },

    lama: {
      width: '100%',
      maxWidth: '1000px',
      scale: 1,
      x: 0,
      y: 0,
    },
  };

  const currentSettings = showLama
    ? imageSettings.lama
    : imageSettings.baru;

  const image = showLama ? imageLama : imageBaru;

  return (
    <section
      className="w-full pt-20 pb-0 flex flex-col justify-center items-center text-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${bgInti})` }}
    >
      {/* Heading */}
      <ZoomOut delay={0.3}>
        <h2 className="text-gray-200 text-3xl md:text-4xl font-black">
          Divisi Inti
        </h2>
      </ZoomOut>

      {/* Yellow line */}
      <svg
        width="175"
        height="5"
        viewBox="0 0 230 5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0 2.5H230"
          stroke="#F9D00A"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
            ease: easeOut,
            delay: 0.3,
          }}
        />
      </svg>

      {/* Description */}
      <FadeDown delay={0.3}>
        <p className="text-gray-200 mt-5 px-4 max-w-3xl">
          Divisi yang bertanggung jawab dalam menjaga organisasi tetap
          berjalan, mengurus administrasi dan kearsipan, serta menjaga
          permasalahan internal & eksternal.
        </p>
      </FadeDown>

      {/* Period switch button */}
      <button
        onClick={() => setShowLama((prev) => !prev)}
        className="mt-8 px-6 py-3 border border-[#F9D00A] text-[#F9D00A]
          hover:bg-[#F9D00A] hover:text-black transition-all duration-300
          font-semibold rounded-md"
      >
        {showLama
          ? '← Kembali ke Pengurus Baru'
          : 'Lihat Pengurus Lama →'}
      </button>

      {/* Image */}
      <div className="w-full mt-8 flex justify-center items-center overflow-visible">
        <AnimatePresence mode="wait">
          <motion.img
            key={showLama ? 'pengurus-lama' : 'pengurus-baru'}
            src={image}
            alt={showLama ? 'Pengurus Inti Lama' : 'Pengurus Inti Baru'}
            className="h-auto object-contain"
            style={{
              width: currentSettings.width,
              maxWidth: currentSettings.maxWidth,
              transformOrigin: 'center center',
            }}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: currentSettings.scale,
              x: currentSettings.x,
              y: currentSettings.y,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.4,
              ease: easeOut,
            }}
          />
        </AnimatePresence>
      </div>
    </section>
  );
};

export default IntiDivision;