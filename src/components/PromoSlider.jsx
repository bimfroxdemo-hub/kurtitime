import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


function PromoSlider() {


const banners = [

{
img:"https://i.pinimg.com/736x/d8/d6/ba/d8d6ba81651a3d40240f86507b6babea.jpg"
},

{
img:"https://i.pinimg.com/1200x/2b/39/e4/2b39e4296a4a653a9b315e6091f81f50.jpg"
},

{
img:"https://i.pinimg.com/1200x/34/a2/09/34a2095d6178ac8abb3371121787645b.jpg"
}

];


return (
<>
<section className="
bg-[#fff8f6]
px-0
py-0
relative
">


<div className="
w-full
">



<Swiper

modules={[
Autoplay,
Pagination,
Navigation
]}

loop

autoplay={{
delay:3000,
disableOnInteraction:false
}}

pagination={{
clickable:true
}}

navigation={{
nextEl:".next-btn",
prevEl:".prev-btn"
}}

className="
h-[280px]
sm:h-[420px]
md:h-[550px]
"


>


{
banners.map((item,index)=>(


<SwiperSlide key={index}>


<div className="
w-full
h-full
">


<img

src={item.img}

className="
w-full
h-full
object-cover
"

 />


</div>


</SwiperSlide>


))
}



</Swiper>






{/* LEFT ARROW */}

<button

className="
prev-btn
absolute
z-30
left-5
top-1/2
-translate-y-1/2
w-12
h-12
rounded-full
bg-white
text-pink-600
text-4xl
shadow-xl
hover:bg-pink-600
hover:text-white
transition
flex
items-center
justify-center
"

>

‹

</button>






{/* RIGHT ARROW */}

<button

className="
next-btn
absolute
z-30
right-5
top-1/2
-translate-y-1/2
w-12
h-12
rounded-full
bg-white
text-pink-600
text-4xl
shadow-xl
hover:bg-pink-600
hover:text-white
transition
flex
items-center
justify-center
"

>

›

</button>




</div>


</section>
<section className="
py-16
px-5
bg-white
">


<div className="
max-w-7xl
mx-auto
text-center
">


<p className="
text-pink-600
tracking-[5px]
font-semibold
text-sm
">

KURTITIMES COLLECTION

</p>



<h2 className="
text-4xl
md:text-6xl
font-bold
text-gray-800
mt-4
">

Discover Your

<span className="
text-pink-600
">
 Perfect Style
</span>

</h2>



<p className="
text-gray-500
mt-5
max-w-xl
mx-auto
leading-7
">

Explore our latest collection of
beautiful kurtis crafted for every occasion.

</p>




<Link

to="/collection"

className="
inline-block
mt-8
bg-pink-600
text-white
px-10
py-4
rounded-full
font-semibold
shadow-lg
hover:bg-pink-700
hover:scale-105
transition
"

>

Explore Collection

</Link>



</div>


</section>


</>
)

}


export default PromoSlider;