'use client';

import { useState } from "react";
import {Swiper as SwiperObject} from 'swiper'
import {Swiper, SwiperSlide} from "swiper/react"
import { Autoplay, FreeMode, Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import './slideshow.css';

interface ProductSlideShowProps {
    images: string[];
    title: string;
    className?: string;
}

export const ProductSlideShow = ({images, title, className}: ProductSlideShowProps) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperObject | null>(null);

  return (
    <div className={className}>
        <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
        } as React.CSSProperties}
        spaceBetween={10}
        navigation={true}
        autoplay={{
            delay: 2500
        }}
        thumbs={{ 
            swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null
        }}
        modules={[FreeMode, Navigation, Thumbs, Autoplay]}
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
