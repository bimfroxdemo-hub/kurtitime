import React from "react";

function Loader() {
  return (
    <div className="
      fixed
      inset-0
      bg-gradient-to-br
      from-pink-50
      via-white
      to-pink-100
      flex
      flex-col
      items-center
      justify-center
      z-[9999]
    ">
      {/* Logo */}
      <h1 className="
        text-5xl
        font-serif
        font-bold
        text-pink-600
        tracking-wide
        animate-pulse
      ">
        KurtiTimes
      </h1>
      {/* Fashion Loader */}
      <div className="
        relative
        mt-8
        w-28
        h-28
        flex
        items-center
        justify-center
      ">
        {/* Outer Ring */}
        <div className="
          absolute
          w-28
          h-28
          rounded-full
          border-4
          border-pink-200
          border-t-pink-600
          animate-spin
        ">
        </div>
        {/* Inner Circle */}
        <div className="
          w-16
          h-16
          rounded-full
          bg-pink-600
          flex
          items-center
          justify-center
          text-white
          text-2xl
          shadow-lg
        ">

          🛍️

        </div>

      </div>

      {/* Loading Text */}

      <p className="
        mt-6
        text-pink-500
        font-medium
        tracking-[3px]
        text-sm
        animate-bounce
      ">
        LOADING COLLECTION
      </p>

      {/* Dots */}

      <div className="
        flex
        gap-2
        mt-4
      ">
        <span className="w-3 h-3 bg-pink-600 rounded-full animate-bounce"></span>

        <span className="w-3 h-3 bg-pink-400 rounded-full animate-bounce [animation-delay:200ms]"></span>

        <span className="w-3 h-3 bg-pink-300 rounded-full animate-bounce [animation-delay:400ms]"></span>

      </div>


    </div>
  );
}
export default Loader;