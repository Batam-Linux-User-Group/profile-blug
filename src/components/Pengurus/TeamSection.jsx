import { easeOut, motion } from 'motion/react';
import React, { useState } from 'react';

import {
  inti,
  lurus,
  medin,
  poltek,
  programming,
  siber,
} from '../../assets/Pengurus';

import hrdLogo from '../../assets/Pengurus/team/logo/hrd.png';
import medinLogo from '../../assets/Pengurus/team/logo/medin.png';
import programmingLogo from '../../assets/Pengurus/team/logo/prog.png';
import siberLogo from '../../assets/Pengurus/team/logo/siber.png';

import siberOld from '../../assets/Pengurus/team/SiberOld.png';
import programmingOld from '../../assets/Pengurus/team/ProgrammingOld.png';
import medinOld from '../../assets/Pengurus/team/medinOld.png';
import hrdOld from '../../assets/Pengurus/team/hrdOld.png';

import PopupWithPagination from '../Modal/Popup';

const icons = [siberLogo, programmingLogo, medinLogo, hrdLogo];

const rightVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const leftVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};
const divisions = [
  {
    title: 'siber',
    label: 'Divisi Siber',
    image: siber,
    oldImage: siberOld,
    icon: icons[0],
    newSize: '100%',
    oldSize: '85%',
    variants: rightVariants,
  },
  {
    title: 'programming',
    label: 'Divisi Programming',
    image: programming,
    oldImage: programmingOld,
    icon: icons[1],
    newSize: '92%',
    oldSize: '90%',
    variants: leftVariants,
  },
  {
    title: 'medinfo',
    label: 'Divisi Medinfo',
    image: medin,
    oldImage: medinOld,
    icon: icons[2],
    newSize: '90%',
    oldSize: '70%',
    variants: rightVariants,
  },
  {
    title: 'HRD',
    label: 'Divisi HRD',
    image: inti,
    oldImage: hrdOld,
    icon: icons[3],
    newSize: '100%',
    oldSize: '80%',
    variants: leftVariants,
  },
];

const TeamSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDivisi, setSelectedDivisi] = useState(null);

  // Satu state untuk semua divisi
  const [showOld, setShowOld] = useState(false);

  const handleOpenModal = (divisiKey) => {
    setSelectedDivisi(divisiKey);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDivisi(null);
  };

  return (
    <section className="py-20 md:py-28">
      <div className="w-full max-w-5xl mx-auto px-5">

        {/* Tombol global Pengurus Lama / Baru */}
        <div className="flex justify-center mb-16">
          <button
            onClick={() => setShowOld((prev) => !prev)}
            className="px-6 py-3 rounded-full bg-yellow-400 text-black
              font-bold text-sm md:text-base shadow-lg
              hover:bg-yellow-300 hover:scale-105
              transition-all duration-300"
          >
            {showOld
              ? '← Kembali ke Pengurus Baru'
              : 'Lihat Pengurus Lama →'}
          </button>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          {divisions.map((div) => (
            <motion.div
              key={div.title}
              onClick={() => handleOpenModal(div.title)}
              className="relative group h-[420px] md:h-[500px] cursor-pointer rounded-3xl border-4 border-transparent hover:border-yellow-400 transition-all duration-500 hover:shadow-2xl"
              variants={div.variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: easeOut }}
            >
              {/* Background */}
              <div className="absolute inset-0 overflow-hidden rounded-[20px]">
                <img
                  src={poltek}
                  alt="Background Polibatam"
                  className="w-full h-full object-cover object-center grayscale"
                />

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-500" />

                {/* Yellow ambient glow */}
                <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-yellow-400 rounded-full blur-[100px] opacity-30 group-hover:opacity-50 transition-all duration-500" />

                <div className="absolute -top-32 -right-20 w-80 h-80 bg-yellow-400 rounded-full blur-[100px] opacity-30 group-hover:opacity-50 transition-all duration-500" />

                <div className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-400 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-all duration-500" />
              </div>

              {/* Division icon */}
              <div className="absolute z-30 -top-8 -left-8 md:-top-10 md:-left-10">
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-yellow-400 flex items-center justify-center shadow-xl transition-transform duration-500 group-hover:scale-110">
                  <img
                    src={div.icon}
                    alt={`${div.label} icon`}
                    className="w-[65%] h-[65%] object-contain"
                  />
                </div>
              </div>

              {/* Title */}
              <div className="absolute z-20 top-8 md:top-10 left-1/2 -translate-x-1/2 text-center w-full px-4 transition-transform duration-500 group-hover:scale-105">
                <h3 className="text-white font-black text-2xl md:text-4xl">
                  {div.label}
                </h3>

                <div className="flex justify-center mt-2">
                  <img src={lurus} alt="" className="w-24 md:w-28" />
                </div>
              </div>

              {/* Gambar pengurus */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-[72%] flex items-end justify-center px-4 md:px-8 overflow-hidden">
                <img
                  key={`${div.title}-${showOld ? 'old' : 'new'}`}
                  src={showOld ? div.oldImage : div.image}
                  alt={`${div.label} ${showOld ? 'Pengurus Lama' : 'Pengurus Baru'}`}
                  className="h-auto max-w-none object-contain object-bottom
      transition-transform duration-700 ease-in-out
      group-hover:scale-110"
                  style={{
                    width: showOld ? div.oldSize : div.newSize,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
    <PopupWithPagination
  isOpen={isModalOpen}
  onClose={handleCloseModal}
  divisiSelect={selectedDivisi}
  showOld={showOld}
/>
    </section>
  );
};

export default TeamSection;