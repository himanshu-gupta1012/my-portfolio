import { useEffect, useState } from "react";
import "./ScrollToTop.css";

const ScrollToTop = () => {
     const [visible, setVisible] = useState(false);

     useEffect(() => {
          const handleScroll = () => {
               setVisible(window.scrollY > 300);
          };

          window.addEventListener("scroll", handleScroll);

          return () => {
               window.removeEventListener("scroll", handleScroll);
          };
     }, []);

     const scrollToTop = () => {
          window.scrollTo({
               top: 0,
               behavior: "smooth"
          });
     };

     return (
          visible && (
               <button
                    className="scroll-top"
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
               >
                    ↑
               </button>
          )
     );
};

export default ScrollToTop;