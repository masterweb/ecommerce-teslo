'use client';

import { useState } from "react";
import {Swiper as SwiperObject} from 'swiper'
import {Swiper, SwiperSlide} from "swiper/react"
import { Autoplay, FreeMode, Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import './slideshow.css';

interface ProductSlideShowProps {
    images: string[];
    title: string;
    className?: string;
}

export const ProductMobileSlideShow = ({images, title, className}: ProductSlideShowProps) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperObject | null>(null);

  return (
    <div className={className}>
        <Swiper
        style={{
          width: '100vh',
          height: '500px'
        }}
        pagination
        autoplay={{
            delay: 2500
        }}
        modules={[FreeMode, Autoplay, Pagination]}
        className="mySwiper2"
      >
        {
            images.map((img, index) => (
                <SwiperSlide key={index}>
                <Image
                    src={`/products/${img}`}
                    alt={title}
                    width={1024}
                    height={800}
                    className="rounded-lg object-fill"
                />
                </SwiperSlide>
            ))
        }
        
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper"
      >
        {
            images.map((img, index) => (
                <SwiperSlide key={index}>
                <Image
                    src={`/products/${img}`}
                    alt={title}
                    width={300}
                    height={300}
                    className="rounded-lg object-fill"
                />
                </SwiperSlide>
            ))
        }
      </Swiper>
    </div>
  ) 
}
