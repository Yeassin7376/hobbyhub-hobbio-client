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
        <div className="slider-container">
            <Slider {...settings}>
                <div>
                    <img className='w-full max-h-[500px] object-cover' src="https://i.ibb.co.com/jk825LDs/pexels-belle-co-99483-1000445.jpg" alt="" />
                </div>
                <div>
                    <img className='w-full max-h-[500px] object-cover' src="https://i.ibb.co.com/CpqftC3w/pexels-fauxels-3184396.jpg" alt="" />
                </div>
                <div>
                    <img className='w-full max-h-[500px] object-cover' src="https://i.ibb.co.com/jk825LDs/pexels-belle-co-99483-1000445.jpg" alt="" />
                </div>
                <div>
                    <img className='w-full max-h-[500px] object-cover object-top' src="https://i.ibb.co.com/9mtT7c5G/pexels-elevate-1267321.jpg" alt="" />
                </div>
            </Slider>
        </div>
    );
};

export default BannerSlider;