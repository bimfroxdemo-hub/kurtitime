import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";
import BulkPriceCalculator from "../components/BulkPriceCalculator"
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import PromoSlider from "../components/PromoSlider";



import {
  FaTruck,
  FaAward,
  FaBoxOpen,
  FaHeadset
} from "react-icons/fa";
import { useEffect, useRef } from "react";
import Hero from "../components/Hero"
function Home() {
  const scrollRef = useRef(null);
  const newArrivals = [
    {
      title: "Pink Designer Kurti",
      price: "₹2499",
      img: "https://i.pinimg.com/736x/64/a2/8d/64a28d3f3a873f4395d650931ee92862.jpg"
    },
    {
      title: "Blue Cotton Kurti",
      price: "₹1999",
      img: "https://i.pinimg.com/1200x/ad/dd/27/addd277ac559f301979135635833ce1b.jpg"
    },
    {
      title: "Festive Wear Kurti",
      price: "₹2999",
      img: "https://i.pinimg.com/1200x/71/d7/45/71d745483fdccf1dd86abfa3aff05f18.jpg"
    },
    {
      title: "Anarkali Kurti",
      price: "₹3499",
      img: "https://i.pinimg.com/1200x/3c/68/7f/3c687f12e9b94d0f1d7be94340a7bd26.jpg"
    },
    {
      title: "Designer Party Kurti",
      price: "₹4299",
      img: "https://i.pinimg.com/1200x/60/bf/ee/60bfee989b53eb84ba0bf95465782d6a.jpg"
    },
    {
      title: "Printed Daily Wear Kurti",
      price: "₹1599",
      img: "https://i.pinimg.com/1200x/ef/85/e5/ef85e5d89423638983675f2e69c36baf.jpg"
    }
  ];
  const reviews = [
    {
      name: "Priya Sharma",
      review:
        "Beautiful collection! Fabric quality is amazing and kurti looks exactly like the pictures.",
      rating: 5
    },
    {
      name: "Neha Patel",
      review:
        "Loved the festive collection. Perfect fitting and fast delivery experience.",
      rating: 5
    },
    {
      name: "Riya Mehta",
      review:
        "KurtiTimes has such elegant designs. My favourite online store now.",
      rating: 5
    }
  ];
 
  useEffect(() => {

    const slider = scrollRef.current;

    let animation;


    const move = () => {

      slider.scrollLeft += 1;


      if (slider.scrollLeft >= slider.scrollWidth / 2) {

        slider.scrollLeft = 0;

      }
      animation = requestAnimationFrame(move);
    };
    animation = requestAnimationFrame(move);
    return () => cancelAnimationFrame(animation);
  }, []);
  return (

    <>
      <Hero />
      <section className="bg-white -mt-1 relative z-20">

        <div className="
    max-w-7xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    py-6
    grid
    grid-cols-2
    lg:grid-cols-4
    gap-5
    lg:gap-8
  ">
          <div className="
      flex 
      items-center 
      gap-3
      lg:gap-4
    ">

            <div className="
        bg-pink-100 
        text-pink-600 
        p-3
        lg:p-4
        rounded-full 
        text-lg
        lg:text-xl
        shrink-0
      ">
              <FaTruck />
            </div>

            <div>
              <h3 className="font-semibold text-sm lg:text-base">
                Free Shipping
              </h3>

              <p className="text-xs lg:text-sm text-gray-500">
                On all orders above ₹999
              </p>
            </div>

          </div>
          <div className="
      flex 
      items-center 
      gap-3
      lg:gap-4
    ">
            <div className="
        bg-pink-100 
        text-pink-600 
        p-3
        lg:p-4
        rounded-full 
        text-lg
        lg:text-xl
        shrink-0
      ">
              <FaAward />
            </div>
            <div>
              <h3 className="font-semibold text-sm lg:text-base">
                Premium Quality
              </h3>

              <p className="text-xs lg:text-sm text-gray-500">
                Best fabric & fine stitching
              </p>
            </div>
          </div>
          <div className="
      flex 
      items-center 
      gap-3
      lg:gap-4
    ">
            <div className="
        bg-pink-100 
        text-pink-600 
        p-3
        lg:p-4
        rounded-full 
        text-lg
        lg:text-xl
        shrink-0
      ">
              <FaBoxOpen />
            </div>

            <div>
              <h3 className="font-semibold text-sm lg:text-base">
                Easy Returns
              </h3>

              <p className="text-xs lg:text-sm text-gray-500">
                Hassle free returns
              </p>
            </div>
          </div>
          <div className="
      flex 
      items-center 
      gap-3
      lg:gap-4
    ">
            <div className="
        bg-pink-100 
        text-pink-600 
        p-3
        lg:p-4
        rounded-full 
        text-lg
        lg:text-xl
        shrink-0
      ">
              <FaHeadset />
            </div>

            <div>
              <h3 className="font-semibold text-sm lg:text-base">
                Customer Support
              </h3>

              <p className="text-xs lg:text-sm text-gray-500">
                We're here to help you
              </p>
            </div>

          </div>
        </div>

      </section>
      {/* Products */}

      <section className=" py-16 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}

          <div className="flex justify-between items-center mb-10">

            <div>

              <p className="text-pink-600 uppercase tracking-widest font-semibold">
                Latest Collection
              </p>

              <h2 className="text-4xl font-bold text-gray-800 mt-2">
                Trending Kurtis
              </h2>

            </div>
            <button className="
border
border-pink-600
text-pink-600
px-6
py-2
rounded-full
hover:bg-pink-600
hover:text-white
transition
">
              View All

            </button>
          </div>
          {/* Products */}

          <div className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-8
">
            {
              products.slice(0, 4).map(p => (


                <ProductCard

                  key={p.id}

                  product={p}

                />


              ))

            }
          </div>
        </div>

      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-gradient-to-b from-white to-pink-50 overflow-hidden">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="
text-pink-700
tracking-[5px]
uppercase
text-sm
font-semibold
">
              New Arrivals
            </p>


            <h2 className="
text-4xl
md:text-5xl
font-bold
mt-3
text-gray-800
">
              Latest Kurti Collection
            </h2>

            <p className="text-gray-500 mt-3">
              Fresh designs for your customers ✨
            </p>


          </div>

          <div
            ref={scrollRef}
            className="
flex
gap-8
overflow-hidden
scroll-smooth
"
          >
            {
              [...newArrivals, ...newArrivals].map((item, index) => (

                <div
                  key={index}
                  className="
min-w-[260px]
md:min-w-[300px]
bg-white
rounded-3xl
shadow-lg
overflow-hidden
group
hover:-translate-y-3
transition
duration-500
"
                >



                  <div className="
h-[380px]
overflow-hidden
relative
">

                    <img
                      src={item.img}
                      className="
w-full
h-full
object-cover
group-hover:scale-110
transition
duration-700
"
                    />



                    <div className="
absolute
top-5
left-5
bg-pink-700
text-white
px-4
py-1
rounded-full
text-xs
">
                      NEW
                    </div>


                  </div>
                  <div className="p-5">


                    <h3 className="
font-bold
text-lg
">
                      {item.title}
                    </h3>


                    <div className="
flex
justify-between
items-center
mt-4
">
                      <span className="
text-pink-700
font-bold
">
                        {item.price}
                      </span>


                      <button className="
bg-pink-700
text-white
px-5
py-2
rounded-full
text-sm
">
                        View
                      </button>


                    </div>


                  </div>


                </div>


              ))
            }

          </div>

        </div>
      </section>
      <BulkPriceCalculator />
      <section className="
      bg-[#fff8f6]
      py-20
      px-6
    ">


        <div className="
        max-w-7xl
        mx-auto
      ">


          {/* Heading */}

          <div className="text-center mb-14">

            <p className="
            text-pink-600
            tracking-widest
            text-sm
            font-semibold
          ">
              CUSTOMER LOVE
            </p>


            <h2 className="
            text-4xl
            font-bold
            text-gray-800
            mt-3
          ">
              What Our Customers Say
            </h2>


            <div className="
            w-20
            h-1
            bg-pink-600
            mx-auto
            mt-5
            rounded-full
          "></div>


          </div>




          {/* Cards */}

          <div className="
          grid
          md:grid-cols-3
          gap-8
        ">


            {reviews.map((item, index) => (

              <div
                key={index}
                className="
              bg-white
              rounded-3xl
              p-8
              shadow-lg
              hover:-translate-y-3
              transition
              duration-300
              relative
            "
              >


                <FaQuoteLeft className="
                text-4xl
                text-pink-200
                absolute
                top-5
                right-6
              "/>



                <div className="
                flex
                gap-1
                text-yellow-400
                mb-5
              ">

                  {[...Array(item.rating)].map((_, i) => (

                    <FaStar key={i} />

                  ))}

                </div>



                <p className="
                text-gray-600
                leading-7
              ">
                  {item.review}
                </p>



                <div className="
                mt-6
                flex
                items-center
                gap-4
              ">


                  <div className="
                  w-12
                  h-12
                  rounded-full
                  bg-pink-100
                  flex
                  items-center
                  justify-center
                  text-pink-600
                  font-bold
                ">
                    {item.name[0]}
                  </div>


                  <h3 className="
                  font-semibold
                  text-gray-800
                ">
                    {item.name}
                  </h3>


                </div>


              </div>

            ))}


          </div>


        </div>


      </section>
     <PromoSlider/>
    </>
  )
}
export default Home;