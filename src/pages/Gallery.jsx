import { FaInstagram } from "react-icons/fa";

function Gallery() {
  const posts = [
    "https://i.pinimg.com/1200x/8b/7b/f0/8b7bf00f8193400aba7cb80982c84736.jpg",
    "https://i.pinimg.com/736x/ef/75/ac/ef75ac1d079ba4f56a3cfc2ff80f6669.jpg",
    "https://i.pinimg.com/736x/c9/b6/6c/c9b66c0c51dccf01e180e9ae298f37d1.jpg",
    "https://i.pinimg.com/736x/72/9a/99/729a99f6f2d3af83bf867674013a299c.jpg",
    "https://i.pinimg.com/736x/75/f0/c9/75f0c920568d5bea4944354288eb0053.jpg",
    "https://i.pinimg.com/736x/8d/6a/1a/8d6a1a7435bca9a36b9cacc7fd7c2626.jpg",
    "https://i.pinimg.com/736x/c8/67/39/c86739d166fa616fc2370d17384f3774.jpg",
    "https://i.pinimg.com/736x/70/ca/ae/70caae18134a14f3dd56d52d70471d8a.jpg",
    "https://i.pinimg.com/736x/4c/f0/75/4cf075f0c8d33dba39090d631e6b6a2f.jpg",
    "https://i.pinimg.com/1200x/ec/7e/06/ec7e060a161b943fe8ee30b7a58411ab.jpg",
    "https://i.pinimg.com/1200x/98/67/7b/98677bb27ef8f2bf3868f881513029b3.jpg",
    "https://i.pinimg.com/1200x/d8/ad/a8/d8ada8b0e93884c9c1d4001e60cd52a7.jpg",
  ];

  return (
    <>
<div className="text-center mt-20 mb-14 pt-24">
  <span className="text-[#ba1591] tracking-[8px] uppercase text-sm">
    Follow Us On Instagram
  </span>

  <h2 className="mt-4 text-5xl md:text-7xl font-serif text-[#e6238b]">
    @KURTIHOUSE
  </h2>

  <p className="mt-4 text-gray-500">
    Elegance • Tradition • Timeless Beauty
  </p>
</div>
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">

          {/* Instagram Card */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="aspect-square bg-[#d71490] flex flex-col items-center justify-center text-white group"
          >
            <FaInstagram className="text-5xl mb-4 group-hover:scale-110 transition" />

            <h3 className="text-lg md:text-xl font-medium">
              View On
            </h3>

            <h2 className="text-2xl md:text-3xl font-bold">
              Instagram
            </h2>
          </a>

          {posts.map((img, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <img
                src={`${img}?auto=format&fit=crop&w=800&q=80`}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-500 flex items-center justify-center">
                <FaInstagram className="text-white text-4xl opacity-0 group-hover:opacity-100 transition duration-500" />
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
    </>
  );
}

export default Gallery;