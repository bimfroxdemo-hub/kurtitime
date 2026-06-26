import {
  FaInstagram,
  FaWhatsapp,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white mt-20">

      <div className="
max-w-7xl
mx-auto
px-6
py-14
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-10
">

        {/* Brand */}
        <div>

          <h2 className="
text-3xl
font-serif
font-bold
text-pink-500
">
            Kurti Times
          </h2>

          <p className="
mt-4
text-gray-400
leading-7
text-sm
">
            Premium kurti collection with latest designs,
            comfortable fabrics and affordable prices for
            daily wear, party wear and designer kurtis.
          </p>

          <div className="
flex
gap-4
mt-6
">

            <FaInstagram className="
text-pink-500
text-2xl
cursor-pointer
" />

            <FaWhatsapp className="
text-green-500
text-2xl
cursor-pointer
" />

          </div>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="
text-lg
font-semibold
mb-5
">
            Quick Links
          </h3>

          <ul className="
space-y-3
text-gray-400
text-sm
">
            <li className="hover:text-pink-500 cursor-pointer">Home</li>
            <li className="hover:text-pink-500 cursor-pointer">Kurti Collection</li>
            <li className="hover:text-pink-500 cursor-pointer">Bulk Order</li>
            <li className="hover:text-pink-500 cursor-pointer">Contact</li>
          </ul>

        </div>

        {/* Categories (ONLY KURTI) */}
        <div>

          <h3 className="
text-lg
font-semibold
mb-5
">
            Kurti Categories
          </h3>

          <ul className="
space-y-3
text-gray-400
text-sm
">
            <li>Daily Wear Kurtis</li>
            <li>Party Wear Kurtis</li>
            <li>Designer Kurtis</li>
            <li>Festive Collection</li>
          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="
text-lg
font-semibold
mb-5
">
            Contact
          </h3>

          <div className="
space-y-3
text-gray-400
text-sm
">

            <p className="flex gap-3 items-center">
              <FaMapMarkerAlt className="text-pink-500" />
              Surat, Gujarat
            </p>

            <p className="flex gap-3 items-center">
              <FaPhone className="text-pink-500" />
              99999999999
            </p>

          </div>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            className="
inline-block
mt-6
bg-pink-600
px-6
py-3
rounded-full
hover:bg-pink-700
transition
text-sm
"
          >
            WhatsApp Us
          </a>

        </div>

      </div>

      {/* Bottom */}
      <div className="
border-t
border-gray-800
text-center
py-5
text-gray-500
text-sm
">
        © {new Date().getFullYear()} Kurti Collection. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;