import "./Skills.css";
import {
     SiHtml5,
     SiJavascript,
     SiReact,
     SiNodedotjs,
     SiExpress,
     SiJsonwebtokens,
     SiMongodb,
     SiMongoose,
     SiMysql,
     SiGit,
     SiGithub
} from "react-icons/si";
import { FaCss3Alt, FaJava } from "react-icons/fa6";
import { MdDevices } from "react-icons/md";
import { TbApi, TbBinaryTree2 } from "react-icons/tb";

const Skills = () => {

     const skills = [
          { name: "HTML5", key: "html5", Icon: SiHtml5 },
          { name: "CSS3", key: "css3", Icon: FaCss3Alt },
          { name: "JavaScript", key: "javascript", Icon: SiJavascript },
          { name: "React.js", key: "react", Icon: SiReact },
          { name: "Responsive Design", key: "responsive", Icon: MdDevices },
          { name: "Node.js", key: "nodejs", Icon: SiNodedotjs },
          { name: "Express.js", key: "express", Icon: SiExpress },
          { name: "REST APIs", key: "rest-api", Icon: TbApi },
          { name: "JWT", key: "jwt", Icon: SiJsonwebtokens },
          { name: "MongoDB", key: "mongodb", Icon: SiMongodb },
          { name: "Mongoose", key: "mongoose", Icon: SiMongoose },
          { name: "MySQL", key: "mysql", Icon: SiMysql },
          { name: "Java", key: "java", Icon: FaJava },
          { name: "DSA", key: "dsa", Icon: TbBinaryTree2 },
          { name: "Git", key: "git", Icon: SiGit },
          { name: "GitHub", key: "github", Icon: SiGithub }
     ];

     return (
          <section className="skills" id="skills">

               <div className="skills-heading">
                    <p>WHAT I KNOW</p>
                    <h2>My <span>Skills</span></h2>
                    <h4>Technologies and tools I work with</h4>
               </div>

               <div className="skills-grid">
                    {skills.map((skill) => {
                         const IconComponent = skill.Icon;
                         return (
                              <div className="skill-card" key={skill.name}>
                                   <div className={`skill-icon skill-icon--${skill.key}`} aria-hidden="true">
                                        <IconComponent />
                                   </div>
                                   <span className="skill-name">{skill.name}</span>
                              </div>
                         );
                    })}
               </div>

          </section>
     );
};

export default Skills;
