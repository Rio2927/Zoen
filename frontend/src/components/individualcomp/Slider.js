import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../data/store";
import useEmblaCarousel from "embla-carousel-react";

const Slider = ({ api_url, data: localData = null }) => {
  const navigate = useNavigate();

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  
  const scrollPrev = () => {
      if (emblaApi) emblaApi.scrollPrev(); // Check if emblaApi is initialized
    };

  const scrollNext = () => {

    if (emblaApi) emblaApi.scrollNext(); // Check if emblaApi is initialized
    };

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (Array.isArray(localData)) {
      setData(localData);
      setLoading(false);
      return;
    }

    const FetchData = async () => {
      try {
        const response = await fetch(api_url);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (api_url) {
      FetchData();
    } else {
      setLoading(false);
    }
  }, [api_url, localData]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="relative max-w-screen-lg mx-auto">
      {/* Slider Container */}
      <div
        className="overflow-hidden"
        ref={emblaRef}
        style={{ maxWidth: "90%", margin: "0 auto" }}
      >
        <div className="flex">
          {data.map((product, index) => (
            <div
              key={index}
              className="flex-[0_0_80%] sm:flex-[0_0_50%] lg:flex-[0_0_33%] p-2"
            >
              <div className="bg-white text-slate-900 p-4 rounded-2xl shadow-lg border border-slate-200 hover-lift">
                <div className="bg-slate-100 rounded-xl h-36 overflow-hidden flex items-center justify-center group">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={`${product.brand} ${product.model}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-slate-400">Image</span>
                  )}
                </div>
                <div className="mt-4">
                  <h5 className="text-sm uppercase tracking-wide text-slate-500">{product.brand}</h5>
                  <h4 className="text-lg font-semibold">{product.model}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-slate-500">Release: {product.release_date}</p>
                    {product.price && (
                      <p className="text-lg font-bold text-slate-900">${product.price}</p>
                    )}
                  </div>
                </div>
                <div className="flex justify-between gap-3 mt-4">
                  <button
                    className="flex-1 border border-slate-300 p-2 rounded-lg hover:bg-slate-50 transition"
                    onClick={() => {
                      if (product.id) addToCart(product.id, 1);
                      navigate("/cart");
                    }}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="flex-1 bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition"
                    onClick={() => {
                      if (product.id) addToCart(product.id, 1);
                      navigate("/checkout");
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute top-1/2 left-2 -translate-y-1/2 z-10">
        <button
          onClick={scrollPrev}
          className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-slate-200 text-black"
        >
          ◀
        </button>
      </div>

      <div className="absolute top-1/2 right-2 -translate-y-1/2 z-10">
        <button
          onClick={scrollNext}
          className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-slate-200"
        >
          ▶
        </button>
      </div>
    </div>
  );
};

export default Slider;
