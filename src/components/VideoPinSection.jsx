import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const VideoPinSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    }
  }, [isMobile]);

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video src="/videos/pin-video.mp4" playsInline muted loop autoPlay />

        <div className="abs-center md:scale-100 scale-100">
          <div className="play-btn flex-col gap-2 text-center text-milk px-4">
            <p className="font-bold uppercase md:text-2xl text-base leading-none">
              Proceso SO&apos;C
            </p>
            <p className="font-paragraph md:text-sm text-[10px] uppercase tracking-[0.2em]">
              Extraccion / Triturado / QC / Despacho
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;
