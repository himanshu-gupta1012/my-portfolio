import "./Projects.css";

const Projects = () => {

     const projects = [
          {
               title: "H&B Fashion",
               image: "/images/h&b.png",
               category: "MERN Stack E-Commerce",

               description:
                    "A modern fashion e-commerce application where users can explore products, manage their cart and wishlist, and experience a seamless shopping journey.",

               technologies: [
                    "React.js",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "JWT"
               ],

               features: [
                    "User Authentication",
                    "Product Catalog API",
                    "Shopping Cart & Wishlist",
                    "Search, Filter & Sorting",
                    "Razorpay Test Mode & COD"
               ]
          },

          {
               title: "Foodie",
               image: "/images/foodiee.png",
               category: "Food Ordering Application",

               description:
                    "A food ordering application designed to provide users with a smooth food browsing and ordering experience.",

               technologies: [
                    "React.js",
                    "JavaScript",
                    "CSS3"
               ],

               features: [
                    "Food Browsing",
                    "Interactive User Interface",
                    "Shopping Cart",
                    "Razorpay Payment Integration"
               ],

               projectlink: [
                    "https://eclectic-banoffee-3fcd5b.netlify.app/"
               ]
          },

          {
               title: "Snake Game",
               image: "/images/snake.png",
               category: "JavaScript Game Development",

               description:
                    "A classic Snake Game built with interactive gameplay, where players control the snake, collect food and try to achieve a high score.",

               technologies: [
                    "HTML5",
                    "CSS3",
                    "JavaScript"
               ],

               features: [
                    "Keyboard Controls",
                    "Dynamic Snake Movement",
                    "Food Collection",
                    "Score Tracking",
                    "Game Over Detection"
               ],

               projectlink: [
                    "https://game-snake12.netlify.app/"
               ]
          }
     ];

     return (
          <section className="projects" id="projects">

               <div className="projects-heading">
                    <p>MY RECENT WORK</p>
                    <h2>My <span>Projects</span></h2>
                    <h4>Some projects I have built using modern technologies.</h4>
               </div>

               <div className="projects-container">

                    {projects.map((project, index) => (

                         <div className="project-card" key={index}>

                              <div className="project-image">
                                   <img src={project.image} alt={project.title} />

                                   {/* <div className="project-preview">
                                        <span>{project.title}</span>
                                        <h2>{project.category}</h2>
                                        <p>{project.description}</p>
                                   </div> */}

                                   {/* <span className="project-number">
                                        {project.index}
                                   </span> */}
                              </div>

                              <div className="project-details">

                                   <p className="project-category">
                                        {project.category}
                                   </p>

                                   <h3>{project.title}</h3>

                                   <p className="project-description">
                                        {project.description}
                                   </p>

                                   <h4>Key Features</h4>

                                   <ul className="project-features">
                                        {project.features.map((feature) => (
                                             <li key={feature}>{feature}</li>
                                        ))}
                                   </ul>

                                   <div className="project-technologies">
                                        {project.technologies.map((tech) => (
                                             <span key={tech}>{tech}</span>
                                        ))}
                                   </div>

                                   <div className="project-links">

                                        <span>GitHub link to be added</span>

                                        {project.projectlink && (
                                             <a
                                                  href={project.projectlink}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                             >
                                                  Live Demo <span>↗</span>
                                             </a>
                                        )}

                                   </div>

                              </div>

                         </div>

                    ))}

               </div>

          </section>
     );
};

export default Projects;
