import { Link } from "react-router-dom";


function About() {


    return (

        <div className="
bg-[#fff8fb]
min-h-screen
pt-24
">



            {/* HERO */}

            <section className="
max-w-7xl
mx-auto
px-6
py-16
grid
lg:grid-cols-2
gap-14
items-center
">



                <div>


                    <p className="
text-pink-600
tracking-[5px]
font-semibold
uppercase
text-sm
">

                        OUR STORY

                    </p>



                    <h1 className="
text-5xl
md:text-6xl
font-bold
text-gray-800
mt-5
leading-tight
">

                        Elegance

                        <span className="
text-pink-600
">

                            Every

                        </span>

                        <br />

                        Kurti


                    </h1>




                    <p className="
mt-6
text-gray-600
text-lg
leading-8
">

                        KurtiTimes brings modern ethnic fashion
                        with beautiful designs, premium fabrics
                        and comfortable styles for every occasion.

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
shadow-lg
hover:bg-pink-700
hover:scale-105
transition
"

                    >

                        Explore Collection

                    </Link>



                </div>





                <div className="
relative
">


                    <img

                        src="https://images.unsplash.com/photo-1610030469983-98e550d6193c"

                        className="
rounded-[45px]
shadow-2xl
h-[550px]
w-full
object-cover
"

                    />




                    <div className="
absolute
bottom-6
left-6
bg-white
rounded-3xl
shadow-xl
p-6
">


                        <h3 className="
text-3xl
font-bold
text-pink-600
">

                            500+

                        </h3>


                        <p className="
text-gray-500
">

                            Fashion Designs

                        </p>


                    </div>



                </div>


            </section>







            {/* FEATURES */}


            <section className="
bg-white
py-20
">


                <div className="
max-w-7xl
mx-auto
px-6
grid
md:grid-cols-3
gap-8
">



                    {
                        [
                            ["🌸", "Premium Fabric", "Soft & comfortable quality"],
                            ["✨", "Latest Designs", "Trending ethnic styles"],
                            ["🚚", "Fast Delivery", "Safe shopping experience"]

                        ].map((item, index) => (


                            <div

                                key={index}

                                className="
bg-[#fff7fa]
rounded-[35px]
p-8
text-center
shadow-sm
hover:-translate-y-3
transition
"

                            >


                                <div className="
text-4xl
">

                                    {item[0]}

                                </div>



                                <h3 className="
text-xl
font-bold
mt-5
text-gray-800
">

                                    {item[1]}

                                </h3>



                                <p className="
text-gray-500
mt-3
">

                                    {item[2]}

                                </p>



                            </div>


                        ))
                    }



                </div>


            </section>








            {/* DETAILS */}



            <section className="
max-w-7xl
mx-auto
px-6
py-20
grid
md:grid-cols-2
gap-12
">



                <div>


                    <h2 className="
text-4xl
font-bold
text-gray-800
">

                        Why Choose Us?

                    </h2>



                    <p className="
mt-5
text-gray-600
leading-8
">

                        We focus on quality, unique patterns
                        and fashionable ethnic wear.
                        Our collection is designed for daily wear,
                        festivals and special moments.

                    </p>




                    <ul className="
mt-8
space-y-4
text-gray-700
">


                        <li>✓ Premium quality kurtis</li>

                        <li>✓ New arrivals every season</li>

                        <li>✓ Affordable fashion</li>

                        <li>✓ Trusted shopping experience</li>


                    </ul>



                </div>






                <div className="
bg-white
rounded-[40px]
shadow-xl
p-10
">



                    <h2 className="
text-3xl
font-bold
text-pink-600
">

                        Our Collection

                    </h2>



                    <div className="
grid
grid-cols-2
gap-5
mt-8
">


                        <div className="
bg-[#fff0f5]
rounded-3xl
p-6
">

                            <h3 className="
text-3xl
font-bold
">

                                100+

                            </h3>

                            <p>
                                Kurtis
                            </p>

                        </div>



                        <div className="
bg-[#fff0f5]
rounded-3xl
p-6
">

                            <h3 className="
text-3xl
font-bold
">

                                50+

                            </h3>

                            <p>
                                Styles
                            </p>

                        </div>



                    </div>



                </div>



            </section>





        </div>


    )

}


export default About;