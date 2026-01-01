"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Navbar from "./NavBar";
import HeroRightBlog from "./design/HeroRightBlog";
import Airplane from "./design/Airplane";
import Underline from "./design/Underline";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      <Navbar />
      {/* Background Decorative Blobs */}
      <div className="absolute inset-0 -z-10">
        {/* Purple blob - left side */}
        <div className="absolute left-0 top-20 md:top-32 w-64 h-64 md:w-96 md:h-96 lg:w-40 lg:h-40 opacity-30 bg-accent rounded-full blur-3xl animate-blob" />

        {/* Orange blob - right side */}
        <HeroRightBlog className="hidden lg:block absolute right-0 top-0 w-full md:w-3/5 lg:w-191.5 h-full bg-linear-to-l from-orange-100 to-transparent animate-blob-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 md:pt-28 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-block mb-4">
              <span className="text-primary text-sm md:text-base lg:text-xl font-bold uppercase tracking-wide animate-pulse-subtle">
                Best Destinations around the world
              </span>
            </div>

            {/* Heading with decorative underline */}
            <div className="relative">
              <h1 className="text-foreground text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Volkhov'] leading-tight tracking-tighter">
                Travel, <span className="relative inline-block">
                  enjoy
                  <Underline className="absolute left-5 bottom-0 lg:left-10 w-full h-3 md:h-4 lg:h-5 scale-150 -z-10" />
                </span>
                <br />
                  and live a new
                <br />
                and full life
              </h1>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md animate-fade-in-up-delayed">
              Built Wicket longer admire do barton vanity itself do in it.
              Preferred to sportsmen it engrossed listening. Park gate sell they
              west hard for the.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-white text-lg font-medium px-8 py-6 rounded-xl shadow-[0px_20px_35px_0px_rgba(241,165,1,0.15)] hover:shadow-[0px_25px_40px_0px_rgba(241,165,1,0.25)] transition-all duration-300 hover:scale-105 animate-fade-in-up-more-delayed"
              >
                Find out more
              </Button>

              <button className="flex items-center gap-4 group animate-fade-in-up-more-delayed">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary rounded-full shadow-[0px_15px_30px_0px_rgba(223,105,81,0.30)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-5 h-5 text-white fill-white ml-1" />
                  </div>
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20" />
                </div>
                <span className="text-zinc-500 text-base font-normal group-hover:text-primary transition-colors duration-300">
                  Play Demo
                </span>
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:h-175 h-125 animate-fade-in-right">
            <div className="relative w-full h-full rounded-3xl overflow-hidden">
              <Image
                src="/images/hero-image.png"
                alt="Travel destination - beautiful landscape"
                fill
                className="object-contain z-20 lg:scale-125"
                priority
              />
            </div>

            {/* Decorative Elements - Top Right */}
            <div className="absolute top-10 opacity-90 animate-float w-full">
                  <Airplane className="w-28 h-16 md:w-32 md:h-20 opacity-100 lg:scale-150 rotate-[11.36deg]" />
                  <Airplane className="w-16 h-16 md:w-20 md:h-20 mt-2 ml-10 rotate-[11.36deg] absolute -right-25 lg:scale-150" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideIn {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes pulseSub {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-fade-in-up-delayed {
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .animate-fade-in-up-more-delayed {
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .animate-fade-in-right {
          animation: fadeInRight 1s ease-out 0.3s both;
        }

        .animate-slide-in {
          animation: slideIn 0.8s ease-out 0.6s both;
        }

        .animate-slide-in-delayed {
          animation: slideIn 0.8s ease-out 0.8s both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 6s ease-in-out 2s infinite;
        }

        .animate-float-card {
          animation: float 4s ease-in-out infinite;
        }

        .animate-pulse-subtle {
          animation: pulseSub 3s ease-in-out infinite;
        }

        .animate-blob {
          animation: blob 20s ease-in-out infinite;
        }

        .animate-blob-delayed {
          animation: blob 20s ease-in-out 10s infinite;
        }
      `}</style>
    </section>
  );
}
