import { useEffect, useState } from "react";
import "./Hero.css";

const Hero = () => {

     const roles = [
          "MERN Stack Developer",
          "Backend Developer",
          "Frontend Developer",
          "Full Stack Developer"
     ];

     const [roleIndex, setRoleIndex] = useState(0);
     const [text, setText] = useState("");
     const [isDeleting, setIsDeleting] = useState(false);

     useEffect(() => {

          const currentRole = roles[roleIndex];

          const typingSpeed = isDeleting ? 100 : 100;

          const timer = setTimeout(() => {

               if (!isDeleting) {

                    setText(currentRole.substring(0, text.length + 1));

                    if (text.length + 1 === currentRole.length) {
                         setTimeout(() => setIsDeleting(true), 1000);
                    }

               } else {

                    setText(currentRole.substring(0, text.length - 1));

                    if (text.length === 1) {
                         setIsDeleting(false);
                         setRoleIndex((prev) => (prev + 1) % roles.length);
                    }

               }

          }, typingSpeed);

          return () => clearTimeout(timer);

     }, [text, isDeleting, roleIndex]);

     return (
          <section className="hero" id="home">

               <div className="hero-content">

                    <p className="hero-greeting">Hello, I'm</p>

                    <h1>
                         Himanshu <span>Gupta</span>
                    </h1>

                    <h2>
                         I am <span className="typing-text">{text}</span>
                         <span className="cursor">|</span>
                    </h2>

                    <p className="hero-description">
                         Passionate MERN Stack Developer focused on building
                         responsive, user-friendly and scalable web applications.
                         I love learning new technologies and solving problems.
                    </p>

                    <div className="hero-buttons">

                         <a href="#contact" className="primary-btn">
                              Contact Me
                         </a>

                         <a href="\images\himanshu_resume.pdf" download className="secondary-btn">
                              Download Resume
                         </a>

                    </div>

               </div>

               <div className="hero-image">

                    <div className="image-glow">
                         <img src="\images\profile.png" alt="Himanshu Gupta" />
                    </div>

               </div>

          </section>
     );
};

export default Hero;
