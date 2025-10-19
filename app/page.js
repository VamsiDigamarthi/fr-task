"use client";
import Email from "@/components/Email";
import Timer from "@/components/Timer";
import { Facebook, Twitter } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "../public/logo.png";

export default function Home() {
  const images = ["/flower.jpg", "/coconut.jpg"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden text-white px-[clamp(1rem,5vw,3rem)] py-[clamp(1rem,4vw,2rem)]">
      {images.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 w-full h-full bg-center bg-cover transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${src})`,
            opacity: i === index ? 1 : 0,
          }}
        ></div>
      ))}

      <div className="absolute inset-0 bg-black/40"></div>

      <section className="relative z-10">
        <div className="w-full flex justify-between items-center">
          <Image src={logo} alt="Logo" width={50} height={50} />
          <button
            style={{ fontFamily: "var(--font-playfair-display)" }}
            className="bg-white hover:bg-white/20 w-[130px] h-[50px] rounded-full text-black font-semibold transition-colors duration-300 cursor-pointer"
          >
            Sign In
          </button>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-start pt-[200px] md:pt-[210px]">
          <div className="w-full md:w-[80%] h-fit md:h-[550px] flex flex-col justify-between items-start gap-5 md:gap-0 p-1">
            <div className="w-full flex justify-start md:justify-center items-center">
              <div className="flex flex-col gap-4">
                <h1
                  className="text-white p-0 m-0 font-playfair-display"
                  style={{
                    fontFamily: "var(--font-playfair-display)",
                    fontSize: "clamp(3rem, 8vw, 7.5rem)",
                    lineHeight: "1.1",
                    fontWeight: 700,
                  }}
                >
                  Coming Soon
                </h1>

                <p className="text-2xl font-semibold text-gray-300">
                  Follow us for updates now!
                </p>

                <Email />
              </div>
            </div>

            <div className="flex flex-row md:flex-col gap-3 mt-4">
              <span className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-sm flex justify-center items-center text-black">
                <Facebook />
              </span>
              <span className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-sm flex justify-center items-center text-black">
                <Twitter />
              </span>
            </div>
          </div>

          <Timer />
        </div>
      </section>
    </main>
  );
}
