import FlavorTitle from "../components/FlavorTitle";
import FlavorSlider from "../components/FlavorSlider";

const FlavorSection = () => {
  return (
    <section className="flavor-section">
      <div className="h-full flex lg:flex-row flex-col items-center relative">
        <div className="lg:w-[57%] w-full flex-none min-h-[18rem] lg:h-full md:mt-20 mt-12 xl:mt-0 px-5 md:px-0">
          <FlavorTitle />
        </div>
        <div className="h-full w-full">
          <FlavorSlider />
        </div>
      </div>
    </section>
  );
};

export default FlavorSection;
