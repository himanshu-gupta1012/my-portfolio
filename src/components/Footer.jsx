// import React from "react";
import "./Footer.css";
import { GrGithub } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
     return (
          <footer className="footer">
               <div className="footer-container">

                    <div className="footer-logo">
                         <h2>Himanshu<span>.</span></h2>
                         <p>MERN Stack Developer</p>
                    </div>

                    <div className="footer-links">
                         <a href="#home">Home</a>
                         <a href="#about">About</a>
                         <a href="#skills">Skills</a>
                         <a href="#projects">Projects</a>
                         <a href="#contact">Contact</a>
                    </div>

                    <div className="footer-social">
                         <a href="https://github.com/himanshu-gupta1012" target="_blank" rel="noreferrer">
                              <GrGithub size={28} />
                         </a>
                         <a href="https://www.linkedin.com/in/himanshu-gupta1012/" target="_blank" rel="noreferrer">
                              <FaLinkedin size={28} />
                         </a>
                    </div>

               </div>

               <div className="footer-bottom">
                    <p>
                         © {new Date().getFullYear()} Himanshu Gupta. All Rights Reserved.
                    </p>
               </div>
          </footer>
     );
};

export default Footer;