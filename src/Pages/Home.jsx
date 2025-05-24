import React from "react";
import BannerSlider from "../Components/BannerSlider";
import Featured from "../Components/Featured";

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
    </div>
  );
};

export default Home;
