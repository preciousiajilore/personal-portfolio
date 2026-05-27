import { motion } from "motion/react";

function ScenicLayer({
  src,
  alt,
  className,
  animate,
  transition,
}: {
  src: string;
  alt: string;
  className: string;
  animate?: Record<string, unknown>;
  transition?: Record<string, unknown>;
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={`pointer-events-none select-none ${className}`}
      animate={animate}
      transition={transition}
      draggable={false}
    />
  );
}

export function HeroSceneDecor() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-x-0 top-0 h-[22rem] sm:h-[24rem]">
        <div
          className="absolute left-[12%] top-[5.8rem] hidden h-[110px] w-[110px] rounded-full blur-2xl md:block"
          style={{
            background:
              "radial-gradient(circle, rgba(255,244,187,0.55) 0%, rgba(255,244,187,0.16) 58%, transparent 78%)",
          }}
        />

        <ScenicLayer
          src="/website-assets/7.svg"
          alt="Pixel moon"
          className="absolute left-[12%] top-[6.5rem] hidden h-auto w-[58px] opacity-80 md:block xl:w-[70px]"
          animate={{ y: [0, -4, 0], opacity: [0.72, 0.9, 0.72] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <ScenicLayer
          src="/website-assets/6.svg"
          alt="Pixel cloud"
          className="absolute left-[5%] top-[7rem] hidden h-auto w-[270px] opacity-95 md:block xl:w-[340px]"
          animate={{ x: [0, 14, 0], y: [0, -5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <ScenicLayer
          src="/website-assets/6.svg"
          alt="Pixel cloud"
          className="absolute left-1/2 top-[5.8rem] hidden h-auto w-[220px] -translate-x-1/2 opacity-80 md:block xl:w-[280px]"
          animate={{ x: [0, 10, 0], y: [0, -4, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        />
        <ScenicLayer
          src="/website-assets/6.svg"
          alt="Pixel cloud"
          className="absolute right-[4%] top-[7.5rem] hidden h-auto w-[250px] scale-x-[-1] opacity-92 md:block xl:w-[320px]"
          animate={{ x: [0, -14, 0], y: [0, -5, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        />
      </div>

      <div className="absolute inset-x-0 bottom-[9.5rem] hidden h-[18rem] md:block">
        <div
          className="absolute left-1/2 top-[3.8rem] h-[150px] w-[720px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(170,207,241,0.28) 0%, rgba(170,207,241,0.12) 54%, transparent 78%)",
          }}
        />

        <ScenicLayer
          src="/website-assets/8.svg"
          alt="Pixel mountain range"
          className="absolute left-1/2 top-[1.5rem] h-auto w-[620px] -translate-x-1/2 opacity-70 xl:w-[760px]"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <ScenicLayer
          src="/website-assets/8.svg"
          alt="Pixel mountain range"
          className="absolute left-[6%] top-[4.5rem] h-auto w-[320px] opacity-38 lg:w-[380px]"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
        <ScenicLayer
          src="/website-assets/8.svg"
          alt="Pixel mountain range"
          className="absolute right-[6%] top-[4.8rem] h-auto w-[320px] scale-x-[-1] opacity-38 lg:w-[380px]"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        />

        <ScenicLayer
          src="/website-assets/4.svg"
          alt="Pixel meadow"
          className="absolute bottom-0 left-[8%] h-auto w-[250px] opacity-88 lg:w-[320px]"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <ScenicLayer
          src="/website-assets/5.svg"
          alt="Pixel blossom mound"
          className="absolute bottom-0 right-[8%] h-auto w-[230px] opacity-88 lg:w-[300px]"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        />

        <ScenicLayer
          src="/website-assets/9.svg"
          alt="Pixel flower"
          className="absolute bottom-[1.2rem] left-[12%] h-auto w-[26px] opacity-90 lg:w-[34px]"
          animate={{ y: [0, -2, 0], rotate: [0, -1, 0, 1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <ScenicLayer
          src="/website-assets/12.svg"
          alt="Pixel flower"
          className="absolute bottom-[1.2rem] left-[17%] h-auto w-[24px] opacity-84 lg:w-[32px]"
          animate={{ y: [0, -2, 0], rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />
        <ScenicLayer
          src="/website-assets/10.svg"
          alt="Pixel flower"
          className="absolute bottom-[1.2rem] right-[16%] h-auto w-[26px] opacity-88 lg:w-[34px]"
          animate={{ y: [0, -2, 0], rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        />
        <ScenicLayer
          src="/website-assets/11.svg"
          alt="Pixel flower"
          className="absolute bottom-[1.1rem] right-[11%] h-auto w-[24px] opacity-84 lg:w-[32px]"
          animate={{ y: [0, -2, 0], rotate: [0, -1, 0, 1, 0] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>
    </div>
  );
}
