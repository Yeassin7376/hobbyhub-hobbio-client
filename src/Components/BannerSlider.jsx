import React from 'react';
import Slider from 'react-slick';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BannerSlider = () => {

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true
      };

    return (
        <div className="slider-container my-12 md:my-20 p-5 md:p-10 border border-gray-300 rounded-2xl">
            <Slider {...settings}>
                <div>
                    <img className='w-full h-96 object-cover' src="https://i.ibb.co/fzD7vpdM/download-1.jpg" alt="" />
                </div>
                <div>
                    <img className='w-full h-96 object-cover' src="https://i.ibb.co/G37qBQqV/download-2.jpg" alt="" />
                </div>
                <div>
                    <img className='w-full h-96 object-cover' src="https://i.ibb.co/4gmZCF9k/download-3.jpg" alt="" />
                </div>
            </Slider>
        </div>
    );
};

export default BannerSlider;