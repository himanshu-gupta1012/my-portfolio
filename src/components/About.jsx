import "./About.css";
import {
     FiUser,
     FiCode,
     FiBookOpen,
     FiMapPin,
     FiBriefcase,
     FiLayers,
     FiArrowRight
} from "react-icons/fi";

const About = () => {

     const profileDetails = [
          {
               label: "Name",
               value: "Himanshu Gupta",
               Icon: FiUser
          },
          {
               label: "Role",
               value: "MERN Stack Developer",
               Icon: FiCode
          },
          {
               label: "Education",
               value: "Bachelor of Computer Applications (BCA)",
               Icon: FiBookOpen
          },
          {
               label: "Location",
               value: "Lucknow, Uttar Pradesh, India",
               Icon: FiMapPin
          },
          {
               label: "Experience",
               value: "Fresher / Entry-Level Developer",
               Icon: FiBriefcase
          }
     ];

     const focusAreas = [
          "Full Stack Web Development",
          "REST APIs & Authentication",
          "Problem Solving & DSA"
     ];

     return (
          <section className="about" id="about">

               <div className="about-heading">
                    <p>GET TO KNOW ME</p>
                    <h2>About <span>Me</span></h2>
                    <h4>A brief overview of my background, skills and career goals</h4>
               </div>

               <div className="about-content">

                    <div className="about-text">

                         <h3>
                              Building Modern Web Applications as a
                              <span> MERN Stack Developer</span>
                         </h3>

                         <p>
                              I am a motivated fresher with a strong interest in Full Stack Web
                              Development and hands-on knowledge of React.js, JavaScript, Node.js,
                              Express.js and MongoDB. I focus on building clean, responsive and
                              user-friendly applications that deliver a smooth experience across
                              devices.
                         </p>

                         <p>
                              I have a solid understanding of REST APIs, authentication workflows
                              and database integration, which I apply through practical projects —
                              including <strong>H&amp;B Fashion</strong>, a MERN Stack E-Commerce
                              application featuring product browsing, cart and wishlist management,
                              filtering and checkout integration.
                         </p>

                         <p>
                              I actively work on strengthening my problem-solving skills and
                              exploring new technologies, with the goal of starting my career as a
                              professional software developer where I can contribute to real-world
                              products and grow alongside an experienced engineering team.
                         </p>

                         <div className="about-highlights">
                              {focusAreas.map((area) => (
                                   <span className="about-highlight-chip" key={area}>
                                        {area}
                                   </span>
                              ))}
                         </div>

                         <div className="about-actions">
                              <a href="#contact" className="about-btn">
                                   Let's Connect
                                   <FiArrowRight aria-hidden="true" />
                              </a>

                              <a href="#projects" className="about-btn-secondary">
                                   View Projects
                              </a>
                         </div>

                    </div>

                    <aside className="about-profile-card" aria-label="Developer profile summary">

                         <div className="profile-header">
                              <div className="profile-avatar" aria-hidden="true">HG</div>
                              <div className="profile-title">
                                   <h3>Himanshu Gupta</h3>
                                   <p>MERN Stack Developer</p>
                              </div>
                              <span className="profile-status">
                                   <span className="status-dot" aria-hidden="true" />
                                   Open to Work
                              </span>
                         </div>

                         <div className="profile-details">
                              {profileDetails.map((item) => {
                                   const IconComponent = item.Icon;
                                   return (
                                        <div className="profile-detail-row" key={item.label}>
                                             <div className="profile-detail-icon" aria-hidden="true">
                                                  <IconComponent />
                                             </div>
                                             <div className="profile-detail-copy">
                                                  <span className="profile-detail-label">{item.label}</span>
                                                  <p className="profile-detail-value">{item.value}</p>
                                             </div>
                                        </div>
                                   );
                              })}
                         </div>

                         <div className="profile-featured">
                              <div className="profile-featured-icon" aria-hidden="true">
                                   <FiLayers />
                              </div>
                              <div>
                                   <span className="profile-detail-label">Hands-On Project</span>
                                   <p className="profile-detail-value">
                                        H&amp;B Fashion — MERN Stack E-Commerce
                                   </p>
                              </div>
                         </div>

                    </aside>

               </div>

          </section>
     );
};

export default About;
