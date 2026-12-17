"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "./ProductCard";

export default function ProductRail({ products }) {
  if (!products?.length) return null;

  return (
    <div className="relative">
      <Swiper
        spaceBetween={12}
        slidesPerView={1.3}
        breakpoints={{
          640: { slidesPerView: 2.2, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 3.2, spaceBetween: 20 },
          1280: { slidesPerView: 4.2, spaceBetween: 20 },
        }}
        navigation={{ nextEl: ".rail-next", prevEl: ".rail-prev" }}
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        // The slides are clipped inside the rail, so a long product list never
        // widens the page. The arrows sit outside the rail on purpose.
        wrapperClass="overflow-hidden"
        className="!overflow-visible"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        aria-label="Previous products"
        className="rail-prev absolute -left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition hover:bg-ink hover:text-white lg:flex"
      >
        <FiChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next products"
        className="rail-next absolute -right-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition hover:bg-ink hover:text-white lg:flex"
      >
        <FiChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
