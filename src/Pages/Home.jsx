import React from "react";
import BannerSlider from "../Components/BannerSlider";
import Featured from "../Components/Featured";
import SectionCard1 from "../Components/SectionCard1";
import PopularCity from "../Components/PopularCity";

const Home = () => {
  return (
    <div>
      {/* slider section */}
      <section>
        <BannerSlider></BannerSlider>
      </section>
      {/* Featured Groups section */}
      <section>
        <Featured></Featured>
      </section>

      {/* PopularCity to meet up */}
      <section>
        <PopularCity></PopularCity>
      </section>

      <section>
        <SectionCard1></SectionCard1>
      </section>
    </div>
  );
};

export default Home;
