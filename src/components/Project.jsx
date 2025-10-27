// ...existing code...
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import project1 from "../assets/images/kk.e09177a600be2c727af1.png";
import project2 from "../assets/images/DD07FF1A-7D31-40DD-A1D7-01A6BC7B0B1C_1_105_c.jpeg";
import project3 from "../assets/images/72E3F24F-4882-487F-9BE1-A7FF6CF7F2DA.jpeg";
import project4 from "../assets/images/ac9424e1-c16f-447a-b168-51edb996e4a4.jpeg";
import project5 from "../assets/images/project-5.png";
import project_person from "../assets/images/_DSC9862-removebg-preview.png";
import "swiper/css";
import { Autoplay } from "swiper";

const Project = () => {
  const [flipped, setFlipped] = useState(null); // index of flipped card (or null)

  const projects = [
    {
      img: project1,
      name: "Awesome To Do's",
      description:
        "A task management app built with React. Features include add/edit/delete tasks and local persistence.",
    },
    {
      img: project2,
      name: "Emergency App",
      description:
        "Emergency assistance app prototype with quick-dial and resource mapping for urgent situations.",
    },
    {
      img: project3,
      name: "Succor",
      description:
        "A community help platform connecting volunteers to people in need, with request tracking.",
    },
    {
      img: project4,
      name: "UI/UX Challenge",
      description:
        "Custom responsive navigation components built with React and Tailwind for seamless UX.",
    },
    
  ];

  return (
    <section id="projects" className="py-10 text-white">
      <div className="text-center">
        <h3 className="text-4xl font-semibold">
          My <span className="text-cyan-600">Projects</span>
        </h3>
        <p className="text-gray-400 mt-3 text-lg">My awesome works</p>
      </div>
      <br />
      <div className="flex max-w-6xl gap-6 px-5 mx-auto items-center relative overflow-visible">
        <div className="lg:w-3/4 w-full">
          <Swiper
            slidesPerView={1.2}
            spaceBetween={20}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
          >
            {projects.map((project_info, i) => (
              <SwiperSlide key={i}>
                {/* perspective container */}
                <div style={{ perspective: "1200px" }} className="w-full h-96 md:h-80 lg:h-96">
                  {/* flipping card */}
                  <div
                    className="relative w-full h-full cursor-pointer"
                    onClick={() => setFlipped(flipped === i ? null : i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setFlipped(flipped === i ? null : i);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div
                      className="w-full h-full transition-transform duration-500"
                      style={{
                        transform: flipped === i ? "rotateY(180deg)" : "rotateY(0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* front side */}
                      <div
                        className="absolute inset-0 bg-slate-700 rounded-xl p-6 flex flex-col items-center justify-start"
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                        }}
                      >
                        <img
                          src={project_info.img}
                          alt={project_info.name}
                          className="h-48 md:h-56 object-contain rounded-lg mb-4"
                        />
                        <h3 className="text-xl text-center">{project_info.name}</h3>
                      </div>

                      {/* back side */}
                      <div
                        className="absolute inset-0 bg-slate-800 rounded-xl p-6 flex flex-col items-start justify-center"
                        style={{
                          transform: "rotateY(180deg)",
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                        }}
                      >
                        <h3 className="text-xl mb-2">{project_info.name}</h3>
                        <p className="text-sm text-gray-300">{project_info.description}</p>
                        <div className="mt-4 flex gap-3">
                          
                        </div>
                        <p className="mt-3 text-xs text-gray-400">Click card to flip</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="lg:block hidden">
          {/* wrapper is animated so image transforms are not overridden */}
          <div className="overflow-visible animate-bounce-slow">
            <img
              src={project_person}
              alt=""
              className="lg:max-h-[100vh] max-h-[85vh] max-w-full h-auto w-auto object-contain transform lg:-translate-y-10 -translate-y-6 lg:scale-[1.5]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
// ...existing code...