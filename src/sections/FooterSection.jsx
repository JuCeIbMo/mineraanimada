import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  return (
    <section id="contacto" className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5">
            Hablemos de abastecimiento
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="footer-media absolute top-0 object-contain"
          />
        ) : (
          <video
            src="/videos/splash.mp4"
            autoPlay
            playsInline
            muted
            className="footer-media absolute top-0 object-contain mix-blend-lighten"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5 flex-wrap">
          <a
            href="mailto:kdarlach58@gmail.com"
            className="social-btn md:w-auto md:px-8 text-milk font-paragraph uppercase tracking-[0.2em]"
          >
            Correo comercial
          </a>
          <a
            href="https://wa.me/59172980655?text=Hola%20SO%27C%2C%20quisiera%20informacion%20sobre%20sal%20rosada%20industrial."
            target="_blank"
            rel="noreferrer"
            className="social-btn md:w-auto md:px-8 text-milk font-paragraph uppercase tracking-[0.2em]"
          >
            WhatsApp directo
          </a>
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex items-start md:gap-16 gap-5 md:flex-row flex-col">
            <div>
              <p>Productos</p>
            </div>
            <div>
              <p>Sal fina alimentaria</p>
              <p>Sal gruesa premium</p>
              <p>Sal industrial a pedido</p>
            </div>
            <div>
              <p>Operacion</p>
              <p>500+ t/mes</p>
              <p>Sacos 25 / 50 kg</p>
              <p>Big Bags 1000 kg</p>
              <p>Granel por camion</p>
            </div>
          </div>

          <div className="md:max-w-lg">
            <p>
              Enviamos muestras sin costo, coordinamos visitas tecnicas y
              respondemos en menos de 24 horas habiles.
            </p>
            <div className="border-b border-[#D9D9D9] py-5 md:mt-10 space-y-3">
              <p>Tarija, Bolivia / Domingo Paz Esq. 286</p>
              <p>kdarlach58@gmail.com</p>
              <p>WhatsApp: +591 72980655</p>
              <p>Registro SENASAG Bolivia / ISO en proceso</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center relative z-10 md:mt-16 mt-10 px-5">
          <a
            href="https://wa.me/59172980655?text=Hola%20SO%27C%2C%20quiero%20cotizar%20sal%20rosada%20para%20mi%20empresa."
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp-btn"
          >
            Cotizar por WhatsApp
          </a>
        </div>

        <div className="copyright-box">
          <p>Salinas O&apos;Connor SRL (SO&apos;C) / Tarija, Bolivia</p>
          <div className="flex items-center gap-7">
            <p>Sal rosada natural de origen andino</p>
            <p>Trazabilidad por lote</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
