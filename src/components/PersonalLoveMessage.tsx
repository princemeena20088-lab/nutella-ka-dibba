import React from 'react';
import { motion } from 'motion/react';
import { FlowerSparkleAccent, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

const PERSONAL_LOVE_MESSAGE = `I REALLY LOVE YOUUU, ISHIKA!! 🥹❤️

Me hamesa aapko hi pyar karunga, chahe kuch bhi ho jae. 🥺💗

Meko aapke alava kuch nhi chahiye.

Me apni life ka every second aapke sath enjoy karna chahta hu.

I want to experience every little happiness, every silly moment, every adventure and every beautiful memory with you. 🧿

I LOVEEE U SOOOO MUCHHHH!! MWAAAAAAH!! 💋💋

MY SHONAAA, MY CUTU SA BACHA, MY FUTURE WIFE!! 😭🎀🧸💍❤️`;

export const PersonalLoveMessage: React.FC = () => {
  return (
    <section
      id="personal-love-message"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-pink-300/30 bg-gradient-to-br from-[#1d0f1b] via-[#110910] to-[#1a0d17] p-7 sm:p-12 shadow-[0_22px_68px_-20px_rgba(244,114,182,0.28)]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute right-6 top-6 opacity-75">
          <FlowerSparkleAccent className="w-5 h-5 animate-pulse" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-6 bottom-6 opacity-70">
          <GlowingHeartSvg className="w-6 h-6 animate-heart-pulse" />
        </div>

        <div className="flex flex-col items-center text-center">
          <PinkRibbonBow className="w-14 h-9 mb-4 animate-float-slow" />
          <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
            From My Heart To Yours
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-pink-50">
            Just For My Shonaaa 💌💗
          </h2>
          <div className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-pink-300/45 to-transparent" />
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-pink-200/20 bg-[#fff7fb] p-6 sm:p-9 text-[#26111c] shadow-inner">
          <p className="whitespace-pre-line font-display text-base sm:text-lg leading-relaxed font-medium text-[#2c1220]">
            {PERSONAL_LOVE_MESSAGE}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
