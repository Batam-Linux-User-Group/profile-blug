import { easeOut, motion } from 'motion/react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  background,
  decorativeImage,
  ic_eye,
  ic_target,
  misiBackground,
  visiBackground,
} from '../../assets/LandingPage/index';
import FadeRight from '../Animation/FadeRight';
import FadeUp from '../Animation/FadeUp';
import FlipDown from '../Animation/FlipDown';
import ZoomIn from '../Animation/ZoomIn';

const TujuanSection = () => {
  const variantsVisi = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: { opacity: 1, rotateY: 0 },
  };
  const variantsMisi = {
    hidden: { opacity: 0, rotateY: 90 },
    visible: { opacity: 1, rotateY: 0 },
  };

  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/tentang');
  };

  return (
    <div
      className="text-white relative bg-cover bg-center bg-no-repeat py-10"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url(${background})`,
        filter: 'blur(px)',
      }}
    >
      {/* Overlay untuk menghilangkan blur dari konten utama */}
      <div className="inset-0" style={{ filter: 'blur(0px)' }}>
        {/* Background decorative elements dengan blur */}
        <div
          className="absolute bottom-40 right-40 hidden h-30 w-45 bg-cover bg-center opacity-60 md:block"
          style={{
            backgroundImage: `url(${decorativeImage})`,
            filter: 'blur(2px)',
          }}
        ></div>

        {/* Main container */}
        <div className="relative z-10 mx-auto w-full px-4 py-12 sm:px-6 md:py-20 lg:max-w-screen-lg lg:px-0">
          {/* Header section */}
          <div className="text-center mb-12">
            {/* Yellow tag */}
            <FlipDown>
              <div className="inline-block bg-primary text-gray-800 px-3 py-1 text-xs mb-4 font-bold">
                Pandangan pada Masa Depan
              </div>
            </FlipDown>

            {/* Main title */}
            <FadeUp>
              <h1 className="mb-6 text-3xl font-black sm:text-4xl md:text-5xl">
                Tujuan Utama <span className="text-primary">BLUG</span>
              </h1>
            </FadeUp>

            {/* Quote marks and description */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex items-start gap-3">
                <div
                  className="absolute top-48 left-16 hidden h-16 w-22 rotate-180 bg-cover bg-center md:block"
                  style={{
                    backgroundImage: `url(${decorativeImage})`,
                  }}
                ></div>
                <FadeRight>
                  <p className="pt-2 text-sm leading-relaxed text-gray-200 sm:text-base">
                    Menjadikan BLUG sebagai ruang belajar dan berkembang untuk
                    semua, baik anggota internal maupun eksternal, yang ingin
                    mendalami Linux dan ekosistem open source. Kami mendorong
                    semangat eksplorasi, kontribusi, dan berbagi ilmu melalui
                    berbagai program edukatif dan komunitas yang suportif.
                  </p>
                </FadeRight>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
            {/* Card Template */}
            {[
              {
                title: 'Visi Kami',
                icon: <img src={ic_eye} className="w-12 h-12 text-gray-800" />,
                bg: visiBackground,
                desc: 'Menjadikan BLUG sebagai organisasi yang memprioritaskan kepedulian terhadap setiap anggota, membantu mereka berkembang dalam hard skill & soft skill. serta memberikan kontribusi yang bermakna bagi masyarakat luas',
                variants: variantsVisi,
              },
              {
                title: 'Misi Kami',
                icon: (
                  <img src={ic_target} className="w-12 h-12 text-gray-800" />
                ),
                bg: misiBackground,
                desc: `Melibatkan semua anggota dalam kolaborasi setiap kegiatan BLUG, aktif dalam pengembangan mutu anggota, dan memberikan kontribusi yang bermanfaat bagi masyarakat luas, terutaman di kalangan Mahasiswa Politeknik Negei Batam `,
                variants: variantsMisi,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="group relative flex min-h-72 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-4 border-transparent bg-[#3e3e3e] p-5 transition-colors duration-700 hover:border-primary md:h-80 md:p-0"
                variants={item.variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.75,
                  ease: easeOut,
                  animationDirection: 'normal',
                }}
                style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
              >
                <div
                  className="absolute inset-0 hidden bg-cover bg-center opacity-0 transition-opacity duration-700 md:block md:group-hover:opacity-100"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.7)), url(${item.bg})`,
                  }}
                />
                <p className="w-full text-center text-sm text-gray-200 md:absolute md:start-1/2 md:top-1/2 md:w-3/4 md:-translate-x-1/2 md:-translate-y-1/2 md:text-xs md:opacity-0 md:transition-opacity md:duration-700 md:group-hover:opacity-100">
                  {item.desc}
                </p>
                {/* Overlay */}
                <div className="bg-primary w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="mb-2 transform text-xl font-black text-white transition-transform duration-700 sm:text-2xl md:group-hover:-translate-y-25">
                  {item.title}
                </h3>
                <div className="z-1 mx-auto h-1 w-10 rounded bg-primary"></div>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <ZoomIn>
            <div className="text-center">
              <button
                onClick={handleClick}
                className="bg-transparent border-3 border-primary text-primary  px-6 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-gray-800 hover:border-3 hover:shadow-md hover:shadow-primary hover:border-secondary-dark transition-all duration-300 cursor-pointer"
              >
                Lihat Lebih Lanjut
              </button>
            </div>
          </ZoomIn>
        </div>
      </div>
    </div>
  );
};

export default TujuanSection;
