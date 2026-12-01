import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, easeOut } from 'motion/react';

import {
  bg_pengurus2025,
  bg_pengurus2026,
} from '../../assets/LandingPage/index.js';

import FlipDown from '../Animation/FlipDown.jsx';
import ZoomIn from '../Animation/ZoomIn.jsx';
const Partnership = () => {
  const navigate = useNavigate();

  const [selectedYear, setSelectedYear] = useState('2026');

  const pengurus = {
  2025: {
    title: 'Badan Pengurus Harian BLUG 2025',
    image: bg_pengurus2025,
  },
  2026: {
    title: 'Badan Pengurus Harian BLUG 2026',
    image: bg_pengurus2026,
  },
};

  const currentPengurus = pengurus[selectedYear];

  return (
    <section>
      <div className="flex bg-primary w-full p-5 justify-center gap-30">
      </div>

      <div className="flex flex-col bg-secondary-dark pt-10 sm:pt-25 items-center">
        <FlipDown>
          <div className="bg-primary inline-block px-5 py-2 text-[0.5rem] sm:text-xs font-bold text-center">
            <p>Temui Tim Kami</p>
          </div>
        </FlipDown>

        <ZoomIn>
          <h3 className="text-white font-black text-md sm:text-4xl my-5 text-center px-4">
            {currentPengurus.title}
          </h3>
        </ZoomIn>

        {/* Tab pergantian pengurus */}
        <div className="flex items-center gap-2 mb-8 bg-white/5 p-2 rounded-full">
          {['2025', '2026'].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer ${
                selectedYear === year
                  ? 'bg-primary text-black'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {year === '2025' ? 'Pengurus Lama' : 'Pengurus Baru'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex w-full bg-secondary-dark relative overflow-hidden">
        <motion.img
          key={selectedYear}
          src={currentPengurus.image}
          alt={currentPengurus.title}
          className="w-full h-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: easeOut }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => navigate('/pengurus')}
            className="text-primary font-bold text-xs sm:text-sm border-2 sm:border-4 border-primary rounded-full px-4 py-2 bg-black/40 hover:bg-primary hover:text-black transition-all duration-300 cursor-pointer"
          >
            Lihat Lebih Lanjut
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partnership;