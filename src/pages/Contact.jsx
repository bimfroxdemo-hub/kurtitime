import {
    FaWhatsapp,
    FaMapMarkerAlt,
    FaPhone
} from "react-icons/fa";

import products from "../data/products";


function Contact() {


    return (

 <section className="
min-h-screen
bg-[#fff8fb]
pt-28 md:pt-32
px-6
pb-16
">


            <div className="
max-w-7xl
mx-auto
">



                {/* Heading */}

                <div className="
text-center
mb-14
">


                    <p className="
text-pink-600
tracking-[5px]
uppercase
text-sm
font-semibold
">

                        WHOLESALE CONTACT

                    </p>


                    <h1 className="
text-5xl
font-bold
text-gray-800
mt-3
">

                        KurtiTimes

                    </h1>


                    <p className="
text-gray-500
mt-3
">

                        Premium Kurti Collection & Bulk Orders

                    </p>


                </div>






                <div className="
grid
lg:grid-cols-2
gap-10
">





                    {/* LEFT */}


                    <div>



                        <div className="
bg-white
rounded-[35px]
shadow-xl
p-8
">


                            <h2 className="
text-3xl
font-bold
">

                                Wholesale Store

                            </h2>



                            <p className="
text-gray-500
mt-4
leading-7
">

                                Latest ladies kurti designs,
                                premium fabric and best wholesale prices
                                for retailers.

                            </p>





                            <div className="
mt-8
space-y-4
">



                                <div className="
flex
items-center
gap-4
bg-[#fff0f5]
p-5
rounded-2xl
">

                                    <FaMapMarkerAlt
                                        className="text-pink-600 text-xl"
                                    />

                                    Surat, Gujarat

                                </div>





                                <div className="
flex
items-center
gap-4
bg-[#fff0f5]
p-5
rounded-2xl
">


                                    <FaPhone
                                        className="text-pink-600 text-xl"
                                    />


                                    99999999999


                                </div>



                            </div>






                            <a

                                href="https://wa.me/99999999999"

                                className="
mt-8
inline-flex
items-center
gap-3
bg-pink-600
text-white
px-8
py-3
rounded-full
hover:bg-pink-700
transition
"

                            >

                                <FaWhatsapp />

                                WhatsApp Order


                            </a>



                        </div>






                        {/* Products */}


                        <div className="
grid
grid-cols-2
sm:grid-cols-3
gap-5
mt-8
">


                            {

                                products.slice(0, 6).map(item => (


                                    <div

                                        key={item.id}

                                        className="
bg-white
rounded-2xl
overflow-hidden
shadow
hover:-translate-y-2
transition
"

                                    >


                                        <img

                                            src={item.image}

                                            className="
h-44
w-full
object-cover
"

                                        />


                                        <div className="p-3">


                                            <h3 className="
font-semibold
text-sm
">

                                                {item.title}

                                            </h3>


                                            <p className="
text-pink-600
font-bold
mt-1
">

                                                {item.price}

                                            </p>


                                        </div>


                                    </div>


                                ))

                            }



                        </div>



                    </div>









                    {/* FORM */}


                    <div className="
bg-white
rounded-[35px]
shadow-xl
p-8
">


                        <h2 className="
text-3xl
font-bold
mb-6
">

                            Send Enquiry

                        </h2>




                        <input

                            className="
w-full
border
p-4
rounded-xl
mb-4
outline-none
focus:ring-2
focus:ring-pink-300
"

                            placeholder="Your Name"

                        />




                        <input

                            className="
w-full
border
p-4
rounded-xl
mb-4
outline-none
focus:ring-2
focus:ring-pink-300
"

                            placeholder="Email"

                        />





                        <input

                            className="
w-full
border
p-4
rounded-xl
mb-4
outline-none
focus:ring-2
focus:ring-pink-300
"

                            placeholder="Mobile Number"

                        />





                        <textarea

                            className="
w-full
border
p-4
rounded-xl
h-32
outline-none
"

                            placeholder="Message"

                        />





                        <button

                            className="
mt-5
w-full
bg-pink-600
text-white
py-4
rounded-xl
font-semibold
hover:bg-pink-700
"

                        >

                            Send Enquiry

                        </button>







                        {/* MAP */}

                        <div className="
mt-8
rounded-3xl
overflow-hidden
h-64
">


                            <iframe

                                className="w-full h-full"

                                src="
https://www.google.com/maps?q=Surat,Gujarat&output=embed
"

                                loading="lazy"

                            />


                        </div>



                    </div>





                </div>



            </div>


        </section>


    )

}


export default Contact;