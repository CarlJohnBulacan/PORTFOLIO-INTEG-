import React from "react";
import hireMe from "../assets/images/cj-removebg-preview.png";
const Hireme = () => {
  const info = [
  { text: "Completed Projects", count: "7" },
];
  return (
    <section id="hireme" className="py-10 px-3 text-white">
      <div className="text-center">
        <h3 className="text-4xl font-semibold">
         <span className="text-cyan-600">Experience</span>
        </h3>
        <p className="text-gray-400 mt-3 text-lg"></p>
      </div>
      <div className="bg-gray-700 relative px-8 rounded-2xl py-5 lg:max-w-4xl mx-auto min-h-[24rem] mt-24 flex gap-6 lg:flex-row flex-col-reverse items-center">
        <div>
          <h2 className="text-2xl font-semibold">
          </h2>
          <p className="lg:text-left text-justify max-w-lg text-sm mt-4 text-gray-200 leading-6">
            I have a keen and comprehensive understanding of modern web and mobile development, demonstrated by my expertise in JavaScript, HTML, and CSS. My proficiency extends to advanced frameworks and technologies, including Flutter for cross-platform mobile development and the full MERN stack (MongoDB, Express, React, Node.js) for robust full-stack applications. Furthermore, my strong foundation in Java equips me with versatile programming skills applicable to enterprise systems and Android development.
          </p>
          <div className="flex mt-10 items-center gap-7 w-full lg:justify-end justify-center">
                {info.map((content) => (
                  <div key={content.text}>
                    <h3 className="md:text-4xl text-2xl font-semibold text-white">
                      {content.count}
                      <span className="text-cyan-600">+</span>{" "}
                    </h3>
                    <span className="md:text-base text-xs">{content.text}</span>
                  </div>
                ))}
              </div>
        </div>
        <img
          src={hireMe}
          alt=""
          className="lg:h-[32rem] h-80 lg:absolute bottom-0 -right-12 object-cover"
        />
      </div>
    </section>
  );
};

export default Hireme;
