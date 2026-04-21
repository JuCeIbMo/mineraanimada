import { useRef } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const TestimonialSection = () => {
  const vdRef = useRef([]);
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    if (isMobile) {
      gsap.set(".testimonials-section", {
        clearProps: "marginTop",
      });

      gsap.from(".mobile-use-card", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "top 80%",
        },
      });

      return;
    }

    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
      },
    });

    tl.to(".testimonials-section .first-title", {
      xPercent: 70,
    })
      .to(
        ".testimonials-section .sec-title",
        {
          xPercent: 25,
        },
        "<"
      )
      .to(
        ".testimonials-section .third-title",
        {
          xPercent: -50,
        },
        "<"
      );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    pinTl.from(".vd-card", {
      yPercent: 150,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  }, [isMobile]);

  const handlePlay = (index) => {
    const video = vdRef.current[index];

    if (video && !isMobile) {
      video.play();
    }
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];

    if (video && !isMobile) {
      video.pause();
    }
  };

  if (isMobile) {
    return (
      <section className="testimonials-section mobile-testimonials">
        <div className="px-5 pt-16 pb-8 text-center">
          <p className="font-paragraph uppercase tracking-[0.24em] text-[#7f3b2d] text-xs">
            Aplicaciones
          </p>
          <h2 className="mt-3 text-[#222123] text-4xl font-bold uppercase leading-[0.92] tracking-[-0.05em]">
            Usos industriales clave
          </h2>
        </div>

        <div className="px-5 pb-16 grid gap-4">
          {cards.map((card, index) => (
            <article
              key={index}
              className="mobile-use-card overflow-hidden rounded-[2rem] border border-[#52312214] bg-white shadow-[0_18px_45px_rgba(82,49,34,0.08)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <video
                  ref={(el) => (vdRef.current[index] = el)}
                  src={card.src}
                  playsInline
                  muted
                  loop
                  autoPlay
                  className="size-full object-cover"
                />
              </div>
              <div className="px-5 py-4">
                <p className="font-paragraph text-[11px] uppercase tracking-[0.24em] text-[#7f3b2d]">
                  Aplicacion industrial
                </p>
                <h3 className="mt-2 text-[#222123] text-xl font-bold uppercase leading-tight">
                  {card.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="testimonials-section">
      <div className="absolute size-full flex flex-col items-center pt-[5vw]">
        <h1 className="text-black first-title">Usos</h1>
        <h1 className="text-light-brown sec-title">Industriales</h1>
        <h1 className="text-black third-title">Clave</h1>
      </div>

      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation} ${card.rotation}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
            <div className="absolute left-4 right-4 bottom-4 rounded-full bg-[#222123cc] px-4 py-3 text-milk">
              <p className="font-paragraph text-xs md:text-sm uppercase tracking-[0.2em]">
                {card.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
