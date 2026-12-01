import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  easeInOut,
  easeOut,
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import { arrow, arrowYellow, blug} from "../../assets/LandingPage";

const TITLE = "BATAM LINUX USER GROUP";
const LETTER_DELAY = 0.05;
const BOX_FADE_DURATION = 0.125;

const Hero = ({ title, subTitle }) => {
  const ref = useRef(null);
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["75%", "0%"]);

  const handleClick = () => {
    navigate("/tentang");
  };

  return (
    <motion.section
      ref={ref}
className="relative flex min-h-0 items-start overflow-hidden bg-cover bg-center pt-6 pb-10 sm:min-h-[620px] sm:h-[85vh] sm:max-h-[850px] sm:items-center sm:py-0"
style={{
        backgroundImage: `url(/images/bgPoltek.webp)`,
        backgroundPositionY: bgY,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-yellow-50/20 via-white/70 to-white" />

      {/* Background Decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -right-32 -top-20 h-[650px] w-[650px] rounded-full bg-yellow-400/10 blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-screen-xl px-5 sm:px-8 lg:px-16">
  <div className="relative w-full max-w-3xl">
          {/* Welcome Text */}
          <motion.p
className="mb-2 w-fit bg-primary px-3 py-2 text-sm font-bold text-gray-800 sm:mb-3 sm:px-4 sm:text-lg"            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: easeOut }}
          >
            Selamat datang di
          </motion.p>

          {/* Heading */}
          <div className="w-full max-w-[38rem]">
            <h1 className="text-center text-[clamp(1.65rem,7vw,2.2rem)] font-black leading-[1.1] tracking-tight text-gray-800 sm:text-4xl md:text-5xl">
              {TITLE.split("").map((letter, index) => (
                <motion.span
                  className="relative inline-block"
                  key={`${TITLE}-${index}`}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: 0.6 + index * LETTER_DELAY,
                      duration: 0,
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>

                  {/* Letter Reveal */}
                  <motion.span
                    className="absolute inset-0 bg-neutral-950"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                      delay: 0.6 + index * LETTER_DELAY,
                      times: [0, 0.1, 1],
                      duration: BOX_FADE_DURATION,
                    }}
                  />
                </motion.span>
              ))}
            </h1>

            {/* Yellow Underline */}
            <svg
              viewBox="0 0 608 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mt-1 w-full"
            >
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: {
                    duration: 1.25,
                    delay: 0.6,
                    ease: easeOut,
                  },
                  opacity: {
                    duration: 0,
                    delay: 0.6,
                  },
                }}
                d="M2.00007 16.3963C134.888 7.83063 441.65 -5.66617 605.594 8.87163"
                stroke="#F9D00A"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            {/* Subtitle */}
            <motion.p
              className="mt-3 max-w-2xl text-left text-sm leading-6 text-gray-800 sm:text-base sm:leading-7"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5, ease: easeOut }}
            >
              {subTitle}
            </motion.p>
          </div>

          {/* Button */}
          <motion.div
            className="mt-7"
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1, duration: 0.5, ease: easeInOut }}
          >
            <button
              onClick={handleClick}
              className="group flex w-full max-w-[240px] cursor-pointer items-center justify-between rounded-full bg-gray-800 pr-1 text-sm text-gray-200 transition-all duration-500 ease-out hover:bg-primary hover:text-gray-800 sm:hover:max-w-[320px]"
            >
              <span className="px-6 py-3.5 font-bold whitespace-nowrap">
                Telusuri tentang kami!
              </span>

              {/* Arrow Container */}
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary transition-colors duration-500 group-hover:bg-gray-800">
                <img
                  src={arrow}
                  alt=""
                  className="absolute h-4.5 w-4.5 transition-all duration-300 group-hover:scale-0 group-hover:opacity-0"
                />

                <img
                  src={arrowYellow}
                  alt=""
                  className="absolute h-0 w-0 opacity-0 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5 group-hover:opacity-100"
                />
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Right Side Illustration */}
      <motion.div
        className="absolute right-0 top-0 z-0 hidden h-full w-[40%] items-end justify-end md:flex lg:w-[45%]"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.7, ease: easeOut }}
      >
        {/* Ellipse Background */}
        <div
          className="absolute inset-0 bg-contain bg-right-bottom bg-no-repeat brightness-80"
          style={{ backgroundImage: `url(/images/ellipse.webp)` }}
        />

        {/* Barelang */}
        <img
          src="/logo_blug 1.png"
          alt="Jembatan Barelang"
          className="relative z-10 h-auto w-full max-w-none object-contain object-bottom"
        />
      </motion.div>
    </motion.section>
  );
};

export default Hero;