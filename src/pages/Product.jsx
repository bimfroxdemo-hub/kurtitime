import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

import ladies from "../data/ladies";
import products from "../data/products";


function Product() {


    const { id } = useParams();
    const navigate = useNavigate();


    const allProducts = [
        ...(products || []),
        ...(ladies || [])
    ];



    const product = allProducts.find(
        p => p?.id == id
    );



    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);


    const [mainImage, setMainImage] = useState(
        product?.images?.[0] || product?.image
    );




    if (!product) {

        return (

            <h1 className="text-center p-20 text-3xl">
                Product Not Found
            </h1>

        )

    }




    const whatsappOrder = () => {


        const message = `
Hello, I want to order:

Product : ${product.title}

Price : ${product.price}

Color : ${selectedColor || "Not Selected"}

Quantity : ${quantity}

Category : ${product.category}
`;


        const phone = "91XXXXXXXXXX";


        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
        );


    };
    return (

 <div className="min-h-screen bg-gray-50 p-6 md:p-10 relative top-[90px]">   {/* BACK BUTTON */}

            <button

                onClick={() => navigate(-1)}

                className="
mb-6
bg-black
text-white
px-6
py-3
rounded-xl
hover:bg-pink-600
"

            >
                ← Back

            </button>
            <div className="
grid
md:grid-cols-2
gap-10
max-w-7xl
mx-auto
">
                {/* IMAGE AREA */}


                <div className="
bg-white
p-5
rounded-3xl
shadow
">
                    <img

                        src={mainImage}

                        className="
w-full
h-[650px]
object-cover
rounded-2xl
transition
"
                    />



                    {/* SMALL IMAGES */}


                    <div className="
flex
gap-4
mt-5
overflow-x-auto
">
                        {

                            product.images?.map((img, index) => (


                                <img

                                    key={index}

                                    src={img}

                                    onClick={() => setMainImage(img)}

                                    className={`
h-24
w-24
object-cover
rounded-xl
cursor-pointer
border-2

${mainImage === img
                                            ?
                                            "border-pink-600"
                                            :
                                            "border-gray-200"
                                        }

`}

                                />


                            ))


                        }
                    </div>
                </div>

                {/* DETAILS */}
                <div className="
bg-white
rounded-3xl
shadow
p-8
">
                    <p className="text-gray-500">

                        {product.category}

                    </p>

                    <h1 className="
text-4xl
font-bold
mt-3
">

                        {product.title}

                    </h1>
                    <h2 className="
text-pink-600
text-3xl
font-bold
mt-5
">
                        {product.price}

                    </h2>
                    <p className="
text-gray-600
mt-5
">
                        {product.description}

                    </p>
                    {/* COLOR */}
                    <h3 className="font-semibold mt-8">

                        Select Color

                    </h3>


                    <div className="
flex
gap-3
flex-wrap
mt-3
">
                        {

                            product.colors?.map(color => (


                                <button

                                    key={color}

                                    onClick={() => setSelectedColor(color)}

                                    className={`
px-5
py-2
rounded-full
border

${selectedColor === color
                                            ?
                                            "bg-pink-600 text-white"
                                            :
                                            ""
                                        }

`}

                                >

                                    {color}

                                </button>


                            ))

                        }

                    </div>
                    {/* SIZE */}
                    <h3 className="font-semibold mt-8">

                        Size

                    </h3>
                    <div className="flex gap-3 mt-3">
                        {

                            product.sizes?.map(size => (


                                <button

                                    key={size}

                                    className="
border
px-5
py-2
rounded-lg
hover:bg-gray-100
"

                                >

                                    {size}

                                </button>


                            ))

                        }


                    </div>
                    {/* QUANTITY */}
                    <h3 className="font-semibold mt-8">

                        Quantity

                    </h3>


                    <div className="
flex
items-center
gap-5
mt-3
">
                        <button

                            onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}

                            className="
border
px-5
py-2
rounded-lg
"
                        >
                            -
                        </button>



                        <span className="text-2xl font-bold">

                            {quantity}

                        </span>
                        <button

                            onClick={() => setQuantity(q => q + 1)}

                            className="
border
px-5
py-2
rounded-lg
"
                        >
                            +
                        </button>
                    </div>
                    <p className="text-green-600 mt-6">

                        Stock Available : {product.stock}

                    </p>

                    <button

                        onClick={whatsappOrder}

                        className="
mt-8
w-full
bg-green-600
text-white
py-4
rounded-xl
text-lg
font-semibold
hover:bg-green-700
"
                    >

                        Order On WhatsApp

                    </button>

                </div>
            </div>
        </div>
    )
}


export default Product;