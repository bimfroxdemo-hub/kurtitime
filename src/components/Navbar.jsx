import { Link } from "react-router-dom";
import logo from "../assets/logo.png"
import {
  FaInstagram,
  FaWhatsapp,
  FaChevronLeft,
  FaChevronRight,
  FaBars,
  FaTimes
} from "react-icons/fa";

import {
  HiOutlineShoppingBag,
  HiOutlineSearch
} from "react-icons/hi";

import { HiChevronDown } from "react-icons/hi2";

import { useState } from "react";

function Navbar() {
  const offers = [
    "✨ Flat 20% Off On New Collection ✨",
    "🚚 Free Shipping Available 🚚",
    "💖 New Festive Kurti Collection 💖"
  ];

  const [slide, setSlide] = useState(0);

  const [open, setOpen] = useState(false);

  // ✅ FIX: separate dropdown states
  const [dropDesktop, setDropDesktop] = useState(false);
  const [dropMobile, setDropMobile] = useState(false);

  return (
  <header>

      {/* OFFER BAR */}
      <div className="bg-pink-600 text-white py-2 text-xs sm:text-sm fixed top-0 left-0 w-full z-[60]">
        <div className="flex justify-center items-center gap-5">

          <button onClick={() => setSlide((slide - 1 + offers.length) % offers.length)}>
            <FaChevronLeft />
          </button>

          <p>{offers[slide]}</p>

          <button onClick={() => setSlide((slide + 1) % offers.length)}>
            <FaChevronRight />
          </button>

        </div>
      </div>

      {/* NAVBAR */}
     <nav className="bg-white shadow-md fixed top-[30px] left-0 w-full z-50">

        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

          {/* LOGO */}
    <Link to="/" className="flex items-center gap-2">
  <img
    src={logo}
    alt="KurtiTimes"
    className="h-12 w-auto"
  />

  <span className="text-2xl font-bold text-pink-600">
    KurtiTimes
  </span>
</Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-8 items-center font-medium">

            <Link to="/">HOME</Link>

            {/* DROPDOWN */}
            <div className="relative">

              <button
                onClick={() => setDropDesktop(!dropDesktop)}
                className="flex items-center gap-1 hover:text-pink-600"
              >
                LADIES KURTIS
                <HiChevronDown />
              </button>

              {dropDesktop && (
                <div className="absolute top-8 left-0 bg-white shadow-xl rounded-xl w-52 p-3">

                  <Link
                    to="/ladies?category=Cotton"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Cotton Kurti
                  </Link>

                  <Link
                    to="/ladies?category=Printed"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Printed Kurti
                  </Link>

                  <Link
                    to="/ladies?category=KurtiSet"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Kurti Set
                  </Link>

                  <Link
                    to="/ladies?category=Straight"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Straight Kurti
                  </Link>

                  <Link
                    to="/ladies?category=Anarkali"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Anarkali Kurti
                  </Link>

                  <Link
                    to="/ladies?category=Designer"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Designer Kurti
                  </Link>

                  <Link
                    to="/ladies?category=Festive"
                    onClick={() => setDropDesktop(false)}
                    className="block p-3 hover:bg-pink-50 rounded"
                  >
                    Festive Kurti
                  </Link>

                </div>
              )}

            </div>

            <Link to="/collection">COLLECTION</Link>
            <Link to="/gallery">INSTA GALLERY</Link>
            <Link to="/about">ABOUT</Link>
            <Link to="/contact">CONTACT</Link>

          </div>

          {/* ICONS */}
          <div className="flex items-center gap-4 text-xl">

            <HiOutlineSearch className="hidden sm:block" />
            <FaInstagram className="hidden sm:block text-pink-600" />
            <FaWhatsapp className="hidden sm:block text-green-500" />

            <div className="relative">
              <HiOutlineShoppingBag />
              <span className="absolute -top-2 -right-3 bg-pink-600 text-white text-xs rounded-full px-1">
                0
              </span>
            </div>

            <button
              className="lg:hidden text-2xl"
              onClick={() => setOpen(!open)}
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="lg:hidden bg-white shadow-lg px-6 py-5 space-y-3">

            <Link to="/" onClick={() => setOpen(false)} className="block py-3 border-b">
              HOME
            </Link>

            {/* MOBILE DROPDOWN */}
            <button
              onClick={() => setDropMobile(!dropMobile)}
              className="w-full flex justify-between py-3 border-b"
            >
              LADIES KURTIS
              <HiChevronDown />
            </button>

            {dropMobile && (
              <div className="pl-4 space-y-2">

                <Link
                  to="/ladies?category=Cotton"
                  onClick={() => {
                    setOpen(false);
                    setDropMobile(false);
                  }}
                  className="block py-2"
                >
                  Cotton Kurti
                </Link>

                <Link
                  to="/ladies?category=Straight"
                  onClick={() => {
                    setOpen(false);
                    setDropMobile(false);
                  }}
                  className="block py-2"
                >
                  Straight Kurti
                </Link>

                <Link
                  to="/ladies?category=Anarkali"
                  onClick={() => {
                    setOpen(false);
                    setDropMobile(false);
                  }}
                  className="block py-2"
                >
                  Anarkali Kurti
                </Link>

                <Link
                  to="/ladies?category=Designer"
                  onClick={() => {
                    setOpen(false);
                    setDropMobile(false);
                  }}
                  className="block py-2"
                >
                  Designer Kurti
                </Link>

              </div>
            )}

            <Link to="/collection" onClick={() => setOpen(false)} className="block py-3 border-b">
              COLLECTION
            </Link>

            <Link to="/gallery" onClick={() => setOpen(false)} className="block py-3 border-b">
              INSTA GALLERY
            </Link>

            <Link to="/about" onClick={() => setOpen(false)} className="block py-3 border-b">
              ABOUT
            </Link>

            <Link to="/contact" onClick={() => setOpen(false)} className="block py-3">
              CONTACT
            </Link>

          </div>
        )}

      </nav>

    </header>
  );
}

export default Navbar;