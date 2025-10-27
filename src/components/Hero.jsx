import React from "react";
import hero from "../assets/images/567712164_1490991648833898_7272489850033323916_n-removebg-preview.png";
const Hero = () => {
 const social_media = [
    { name: "logo-instagram", url: "https://www.instagram.com/" },
    { name: "logo-facebook", url: "https://www.facebook.com/share/16mcSYauG5" },
    { name: "logo-linkedin", url: "https://www.linkedin.com/feed/" },
    { name: "logo-github", url: "https://github.com/CarlJohnBulacan" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex py-10 md:flex-row flex-col items-center"
    >
      <div className="flex-1 flex items-center justify-center h-full">  
        <img src={hero} alt="" className="md:w-3/4 w-full h-auto max-w-md object-cover" />
      </div>
      <div className="flex-1">
        <div className="md:text-left text-center">
          <h1 className="md:text-5xl text-2xl md:leading-normal leading-10 text-white font-bold">
            <span className="text-cyan-600 md:text-6xl text-5xl">
              Hello!
              <br />
            </span>
            I'm <span>Carl John</span>
          </h1>
          <h4 className="md:text-2xl text-lg md:leading-normal leading-5 mt-4 font-bold text-white-600">
            A 3rd Year BSIT Student
          </h4>
          <button className="btn-primary mt-8">Follow Me</button>
          <div className="mt-8 text-3xl flex items-center md:justify-start justify-center gap-5">
            {social_media?.map((icon) => (
              <a 
                key={icon.name}
                href={icon.url}
                target="_blank" // Opens the link in a new tab
                rel="noopener noreferrer" // Security best practice for target="_blank"
                className="text-gray-400 hover:text-cyan-500 transition duration-300 cursor-pointer"
                aria-label={`Link to ${icon.name.replace('logo-', '')}`}
              >
                <ion-icon name={icon.name}></ion-icon>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
