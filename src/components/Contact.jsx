import "./Contact.css";
import { GrGithub } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {

     const [loading, setLoading] = useState(false);
     const [status, setStatus] = useState(null);
     const isSubmittingRef = useRef(false);

     const handleSubmit = async (e) => {
          e.preventDefault();

          if (isSubmittingRef.current) {
               return;
          }

          const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
          const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
          const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

          if (!serviceId || !templateId || !publicKey) {
               setStatus({
                    type: "error",
                    message: "Contact form is not configured properly. Please try again later."
               });
               return;
          }

          const form = e.currentTarget;
          isSubmittingRef.current = true;
          setLoading(true);
          setStatus(null);

          try {
               await emailjs.sendForm(
                    serviceId,
                    templateId,
                    form,
                    { publicKey }
               );

               setStatus({
                    type: "success",
                    message: "Message sent successfully!"
               });
               form.reset();

          } catch (error) {
               const errorStatus = error && typeof error === "object" ? error.status : undefined;
               const errorText = error && typeof error === "object" ? error.text : undefined;

               if (errorStatus || errorText) {
                    console.error("EmailJS Error:", errorStatus, errorText);
               } else {
                    console.error("EmailJS Error: Unable to send message.");
               }

               setStatus({
                    type: "error",
                    message: "Failed to send message. Please try again."
               });

          } finally {
               isSubmittingRef.current = false;
               setLoading(false);
          }
     };

     return (
          <section className="contact" id="contact">

               <div className="contact-heading">
                    <p>GET IN TOUCH</p>
                    <h2>Contact <span>Me</span></h2>
                    <h4>Have an opportunity or project? Let's connect!</h4>
               </div>

               <div className="contact-container">

                    <div className="contact-info">

                         <h3>Let's Talk</h3>

                         <p>
                              I am actively looking for opportunities as a
                              MERN Stack Developer. Feel free to contact me.
                         </p>

                         <div className="contact-item">
                              <span>Email</span>
                              <p>guptahimanshu6109@gmail.com</p>
                         </div>

                         <div className="contact-item">
                              <span>Location</span>
                              <p>Lucknow, India</p>
                         </div>

                         <div className="social-links">
                              <a
                                   href="https://github.com/himanshu-gupta1012"
                                   target="_blank"
                                   rel="noopener noreferrer"
                              >
                                   <GrGithub size={28} />
                              </a>

                              <a
                                   href="https://www.linkedin.com/in/himanshu-gupta1012/"
                                   target="_blank"
                                   rel="noopener noreferrer"
                              >
                                   <FaLinkedin size={28} />
                              </a>
                         </div>

                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>

                         <h3>Send Me a Message</h3>

                         <input
                              type="text"
                              name="name"
                              placeholder="Your Name"
                              required
                         />

                         <input
                              type="email"
                              name="email"
                              placeholder="Your Email"
                              required
                         />

                         <input
                              type="text"
                              name="subject"
                              placeholder="Subject"
                              required
                         />

                         <textarea
                              name="message"
                              placeholder="Your Message"
                              rows="5"
                              required
                         />

                         <button type="submit" disabled={loading}>
                              {loading ? "Sending..." : "Send Message"}
                         </button>

                         {status && (
                              <p
                                   className={`contact-status ${status.type}`}
                                   role={status.type === "error" ? "alert" : "status"}
                                   aria-live="polite"
                              >
                                   {status.message}
                              </p>
                         )}

                    </form>

               </div>

          </section>
     );
};

export default Contact;
