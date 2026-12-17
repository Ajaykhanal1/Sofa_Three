"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useStorefront } from "../context/StorefrontContext";

export default function HeroCarousel() {
  const { heroSlides } = useStorefront();

  return (
    <section aria-label="Featured promotions" className="container-page pt-4 pb-8 sm:pt-6 sm:pb-12">
      {/* One heading for the page - the slides rotate, so their titles stay
          second level headings. */}
      <h1 className="sr-only">
        SofaShop — sofas, armchairs and modern home furniture
      </h1>
      <div className="relative overflow-hidden rounded-3xl bg-ink shadow-card">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          loop
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
          className="swiper-container"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              {/* The slide grows instead of clipping when the copy is long, so
                  nothing is ever cut off on a narrow phone. */}
              <div className="relative flex min-h-[440px] items-center py-8 sm:min-h-[480px] sm:py-0 lg:min-h-[520px]">
                {slide.background && !slide.artwork && (
                  <img
                    src={slide.background}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                {slide.artwork ? (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_50%,#1B4351_0%,#0D1F26_60%)]" />
                    <img
                      src={slide.background}
                      alt=""
                      aria-hidden="true"
                      className="absolute right-0 top-1/2 hidden h-[92%] -translate-y-1/2 object-contain pr-6 md:block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-transparent md:hidden" />
                  </>
                ) : (
                  <div
                    className={`absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/90 sm:bg-gradient-to-r sm:from-ink/95 sm:via-ink/90 sm:via-75% sm:to-ink/10 ${
                      // A slide aligned to the right keeps its dark edge, so
                      // the copy on that side still reads over the photo.
                      slide.align === "right" ? "sm:to-[rgb(13_31_38_/_0.7)]" : ""
                    }`}
                  />
                )}

                <div
                  className={`relative z-10 w-full max-w-xl px-5 sm:px-10 lg:px-14 ${
                    slide.artwork ? "md:max-w-md" : ""
                  }`}
                >
                  <span className="chip bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-400/30">
                    {slide.eyebrow}
                  </span>

                  <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                    {slide.body}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={slide.cta.href}
                      className="btn-primary h-12 w-full px-6 text-sm sm:w-auto sm:text-base"
                    >
                      {slide.cta.label}
                      <FiArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/60">
                    <span className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} className="h-3.5 w-3.5 text-brand-400" />
                      ))}
                    </span>
                    <span className="font-semibold text-white">4.8/5</span>
                    <span>from 2,300+ verified buyers</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous slide"
          className="hero-prev absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/30 backdrop-blur transition hover:bg-white hover:text-ink sm:flex"
        >
          <FiChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className="hero-next absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/30 backdrop-blur transition hover:bg-white hover:text-ink sm:flex"
        >
          <FiChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
