"use client";
import { useInView } from "react-intersection-observer";
import UnderHoverElement from "./design/UnderHoverElement";
import CalculatedWeather from "./design/CalculatedWeatherIcon";
import BestFlightsIcon from "./design/BestFlightsIcon";
import LocalEventsIcon from "./design/LocalEventsIcon";
import CustomizationReview from "./design/CustomizationReview";
import Pluses from "./design/Plues";

const services = [
  {
    icon: CalculatedWeather,
    title: "Calculated Weather",
    description: "Built Wicket longer admire do barton vanity itself do in it.",
    color: "#F1A501",
  },
  {
    icon: BestFlightsIcon,
    title: "Best Flights",
    description: "Engrossed listening. Park gate sell they west hard for the.",
    color: "#DF6951",
  },
  {
    icon: LocalEventsIcon,
    title: "Local Events",
    description:
      "Barton vanity itself do in it. Preferred to men it engrossed listening.",
    color: "#006380",
  },
  {
    icon: CustomizationReview,
    title: "Customization",
    description:
      "We deliver outsourced aviation services for military customers",
    color: "#F15A2B",
  },
];

export default function Services() {
  const { ref: headerRef, inView: headerInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  return (
    <section className="py-20 relative">
        <Pluses className="absolute top-20 right-20" />
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 ${
            headerInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-muted-foreground text-lg font-semibold font-['Poppins'] uppercase tracking-wider mb-3">
            Category
          </p>
          <h2 className="text-foreground text-4xl md:text-5xl lg:text-6xl font-bold font-['Volkhov'] capitalize">
            We Offer Best Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-[36px] hover:shadow-[0_100px_80px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-2"
            >
              {/* Hover Background */}
              <div
                className="absolute inset-0 bg-white rounded-[36px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ boxShadow: "0 100px 80px rgba(0, 0, 0, 0.07)" }}
              />

              <div className="relative z-10 space-y-6 text-center">
                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl"
                >
                  <service.icon
                    className="w-24 h-20"
                  />
                </div>

                {/* Content */}
                <div className="space-y-3 flex flex-col items-center">
                  <h3 className="text-xl text-[#1E1D4C]">{service.title}</h3>
                  <p className="text-[#5E6282] leading-relaxed max-w-44 text-center">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Decorative element on hover */}
              <UnderHoverElement className="absolute -left-10 -bottom-8 opacity-0 group-hover:opacity-95 transition-opacity -z-10" />
            </div>
          ))}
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

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out both;
        }
      `}</style>
    </section>
  );
}
