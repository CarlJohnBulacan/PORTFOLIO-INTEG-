import React from "react";
import aboutImg from "../assets/images/FF997150-C5F7-4BC8-B1C7-692F1031CFAC_1_105_c.jpeg";
const About = () => {
  const info = [
    //{ text: "Years experience", count: "" },
  ];
  return (
    <section id="about" className="py-10 text-white">
      <div className="text-center mt-8">
        <h3 className="text-4xl font-semibold">
          About <span className="text-white-600">Me</span>
        </h3>
        <p className="text-whites-400 my-3 text-lg">My introduction</p>
        <div className="flex md:flex-row flex-col-reverse items-center md:gap-6 gap-12 px-10 max-w-6xl mx-auto">
          <div className="p-2">
            <div className="text-white-300 my-3">
              <p className="text-justify leading-7 w-11/12 mx-auto">
                Hello!
                  I am Carl John Bulacan, a 3rd Year student of Western Institute of Technology taking a Bachelor of Science in Information Technology. I am passionate about web and mobile development, constantly seeking to enhance my skills and stay updated with the latest industry trends. Some of the the projects I just created are portfolio's, web application, mobile application and UI/UX designs. And I am eager to contribute my knowledge and enthusiasm to a dynamic team.
              </p>
              <div className="flex mt-10 items-center gap-7">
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
              <br />
              <br />
            </div>
          </div>
          <div className="flex-1 md:mt-0 mt-6 flex justify-center items-center">
            <div className="lg:w-96 h-full relative sm:w-10/12 w-11/12 max-w-sm aboutImg ">
              <img
                src={aboutImg}
                alt=""
                className="w-full object-cover bg-cyan-600 rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
