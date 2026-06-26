import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";


export default function HeroBanner() {

  const banners = [
    "https://i.pinimg.com/1200x/ed/2f/d1/ed2fd135b54866d131af230d350ccd74.jpg",
    "https://i.pinimg.com/1200x/41/b5/ff/41b5ffb93e0c982515e312de103edc91.jpg",
    "https://i.pinimg.com/1200x/15/0a/53/150a532d9d93810bb61e42f681afbb22.jpg",
  ];


  return (

    <section className="
      relative
     mt-[40px]
sm:mt-[35px]
md:mt-[45px]
      h-[280px]
      sm:h-[420px]
      md:h-[520px]
      lg:h-[620px]
      xl:h-[700px]
      overflow-hidden
    ">


      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="h-full w-full"
      >


        {
          banners.map((img, index) => (

            <SwiperSlide key={index}>

              <div className="h-full w-full">


                <img
                  src={img}
                  alt={`Banner ${index + 1}`}
                  className="
                    w-full
                    h-full
                    object-cover
                    object-center
                    max-sm:object-contain
                    max-sm:bg-white
                  "
                />


              </div>

            </SwiperSlide>

          ))
        }


      </Swiper>



      {/* Wave */}

      <div className="
        absolute
        bottom-0
        left-0
        w-full
        overflow-hidden
        leading-none
        z-20
      ">


        <svg
          viewBox="0 0 1440 320"
          className="
            absolute
            bottom-0
            w-full
            h-[35px]
            sm:h-[75px]
            md:h-[110px]
            lg:h-[140px]
          "
          preserveAspectRatio="none"
        >

          <path
            fill="#f8dbe3"
            d="
            M0,160
            C120,40 240,260 480,180
            C720,100 960,260 1200,140
            C1320,80 1380,60 1440,100
            L1440,320
            L0,320
            Z
            "
          />

        </svg>



        <svg
          viewBox="0 0 1440 320"
          className="
            relative
            w-full
            h-[30px]
            sm:h-[65px]
            md:h-[90px]
            lg:h-[120px]
          "
          preserveAspectRatio="none"
        >

          <path
            fill="#ffffff"
            d="
            M0,120
            C120,20 240,220 480,140
            C720,60 960,220 1200,100
            C1320,40 1380,20 1440,60
            L1440,320
            L0,320
            Z
            "
          />

        </svg>


      </div>


    </section>

  );
}