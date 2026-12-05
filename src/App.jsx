import { useState } from "react";
import { motion } from "framer-motion";
import "./index.css";
import ScrollToTop from "./ScrollToTop";
import Intro from "./Intro";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
function App() {
  return (
    <>
      <Intro />
      <main className="main-container">
        {/* sidebar */}
        <motion.aside
          className="sidebar"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div
            className="profile"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              src="abdul rehman.png"
              alt="Abdul Rehman"
              width="150"
              height="150"
              style={{
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid #d6a71a",
              }}
            />
            <h2>Abdul Rehman Gull</h2>
            <p>Frontend Developer</p>
            <div className="downloadresume">
              <a
                href="/Abdul Rehman Gull Frontend Developer Resume.pdf"
                target="_blank"
                className="cv"
              >
                Download Resume
              </a>
            </div>
            <div className="github">
              <a
                href="https://github.com/abdulrehmangull495"
                target="_blank"
                className="cv"
              >
                Github
              </a>
            </div>
          </motion.div>
          <motion.div
            className="contact"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
          >
            <div className="mail">
              <h2 className="label">Email</h2>
              <a className="value" href="mailto:abdulrehmangull495@gmail.com">
                abdulrehmangull495@gmail.com
              </a>
            </div>
            <div className="phone">
              <h2 className="label">Phone</h2>
              <a className="value" href="tel:03141458867">
                03141458867
              </a>
            </div>
            <div className="location">
              <h2 className="label">Location</h2>
              <p className="value">Faisalabad.</p>
            </div>
          </motion.div>
          <motion.div
            className="social"
            initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <h3 className="contactme">Contact me</h3>
            {/* <a
              href="https://www.facebook.com/profile.php?id=100028939350475"
              target="_blank"
              aria-label="Facebook profile"
            >
              <img src="facebook.svg" alt="facebook" />
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-rehman-gull-1802b0246"
              target="_blank"
              aria-label="Linkedin profile"
            >
              <img
                src="https://www.svgrepo.com/show/204944/linkedin.svg"
                alt="linkedin"
                aria-label="linkedin profile"
              />
            </a>
            <a href="https://wa.me/923141458867" target="_blank">
              <img src="what.png" alt="whatsapp" />
            </a> */}

            <div className="social-links">
              <a
                href="https://www.facebook.com/profile.php?id=100028939350475"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook profile"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.linkedin.com/in/abdul-rehman-gull-1802b0246"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/923141458867"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </motion.div>
        </motion.aside>
        {/*  main content */}
        <div className="main-content">
          {/* navigation */}
          <motion.div
            id="navigation"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
          >
            <nav>
              <a href="#about" className="active">
                About
              </a>
              <a href="#skills">Skills</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#education">Education</a>
            </nav>
          </motion.div>
          {/* about me */}
          <motion.div
            id="about"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="headingabout">About Me</h2>
            <div className="line"></div>
            <p className="content">
              Most websites look good but don't bring business visitors leave
              without calling or booking. I build websites that fix that. I'm a
              Frontend Developer with 5 to 6 months of hands-on experience in
              React.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap 5,
              WordPress and WooCommerce. I focus on clean, responsive
              interfaces and reusable components, with clear calls to action and
              easy booking so a visitor always knows what to do next.
            </p>
          </motion.div>
          {/* Experience */}
          <motion.div
            id="about"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="headingabout">Experience</h2>
            <div className="line"></div>
            <h4>Frontend Developer Intern | GMZ</h4>
            <h4 className="june">Dec 2024 to April 2025</h4>
            <p className="content">
              During this internship, I built 3 React-based dashboard interfaces
              with reusable components and a responsive company landing page
              using HTML5, CSS3, and Bootstrap 5. I worked directly with designs
              and requirements, converting them into functional, mobile-first
              interfaces and spent time debugging cross-browser issues as they
              came up.
            </p>
            <h4 className="key">Key Work:</h4>
            <p>• Built 2 responsive landing pages</p>
            <p>• Developed 3 dashboard interfaces</p>
            <p>• Created responsive layouts for different screen sizes</p>
            <p>
              • Converted designs and requirements into functional interfaces
            </p>
            <p>• Worked on frontend debugging and UI improvements</p>
          </motion.div>
          {/* skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div id="skills"></div>
            <h2 className="headingskills">Skills</h2>
            <div className="line"></div>
            <div className="grid-container">
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/html5/E34F26"
                  alt="HTML5"
                  width="100px"
                  height="100px"
                  style={{ filter: "none" }}
                />
                <h3>HTML5</h3>
              </motion.div>
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/css/1572B6"
                  alt="CSS3"
                  width="100px"
                  height="100px"
                  style={{ filter: "none" }}
                />
                <h3>CSS3</h3>
              </motion.div>
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/javascript/F7DF1E"
                  alt="JavaScript"
                  style={{ filter: "none" }}
                  width="100"
                  height="100"
                />
                <h3>JavaScript</h3>
              </motion.div>
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/tailwindcss/06B6D4"
                  alt="Tailwind CSS"
                  width="100px"
                  height="100px"
                  style={{ filter: "none" }}
                />
                <h3>Tailwind CSS</h3>
              </motion.div>
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/bootstrap/7952B3"
                  alt="Bootstrap 5"
                  width="100px"
                  height="100px"
                  style={{ filter: "none" }}
                />
                <h3>Bootstrap5</h3>
              </motion.div>
              <motion.div
                className="item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.23 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <img
                  src="https://cdn.simpleicons.org/react/61DAFB"
                  alt="React.js"
                  width="100px"
                  height="100px"
                  style={{ filter: "none" }}
                />
                <h3>Reactjs</h3>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "30px",
              textAlign: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <div>
              <h2 style={{ color: "#f5c518", fontSize: "24px", margin: 0 }}>
                8+
              </h2>
              <p style={{ margin: 0, color: "#aaa" }}>Projects</p>
            </div>
            <div>
              <h2 style={{ color: "#f5c518", fontSize: "24px", margin: 0 }}>
                6
              </h2>
              <p style={{ margin: 0, color: "#aaa" }}>Technologies</p>
            </div>
            <div>
              <h2 style={{ color: "#f5c518", fontSize: "24px", margin: 0 }}>
                5 Months
              </h2>
              <p style={{ margin: 0, color: "#aaa" }}>Internship</p>
            </div>
          </motion.div>

          {/* <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
  className="flex justify-around text-center flex-wrap gap-5 mt-12"
>
  <div>
    <h2 className="text-yellow-400 text-2xl font-bold m-0">8</h2>
    <p className="text-gray-400 m-0">Projects</p>
  </div>
  <div>
    <h2 className="text-yellow-400 text-2xl font-bold m-0">6</h2>
    <p className="text-gray-400 m-0">Technologies</p>
  </div>
  <div>
    <h2 className="text-yellow-400 text-2xl font-bold m-0">5 Months</h2>
    <p className="text-gray-400 m-0">Internship</p>
  </div>
</motion.div> */}
          {/* Certifications */}
          <motion.div id="portfolio">
            <motion.h1
              className="headingportfolio"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              Projects
            </motion.h1>
            <div className="line"></div>
            <div className="project-container">
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://arecom.vercel.app" target="_blank">
                  <img
                    className="ads"
                    src="hero section.png"
                    alt="arecom"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Arecom | React.js E Commerce Frontend</h3>
                  <a
                    href="https://arecom.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Built a responsive React.js e-commerce frontend with
                    reusable product components, search and filtering, a
                    functional cart, dark mode, and smooth Framer Motion
                    animations.
                  </p>
                  <span>React.js</span>
                  <span>JavaScript</span>
                  <span>React Router</span>
                  <span>Framer Motion</span>
                  <span>Bootstrap 5</span>
                  <span>CSS3</span>
                </div>
              </motion.div>

              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://brightsmilestudio.surge.sh/" target="_blank">
                  <img
                    className="ads"
                    src="dentist studio.png"
                    alt="dentist studio"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>BrightSmile Dental Studio- Demo Website</h3>
                  <a
                    href="https://brightsmilestudio.surge.sh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    A conversion-focused demo website for a dental clinic in
                    London. Built in one day with online booking, WhatsApp
                    appointment flow, fixed treatment prices, and a mobile-first
                    responsive design. Made to show clinic owners how a modern
                    website turns visitors into bookings.
                  </p>
                  <span>HTML5</span>
                  <span>CSS3</span>
                  <span>JavaScript</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://apex-school-ten.vercel.app/" target="_blank">
                  <img
                    className="ads"
                    src="apexbuilding.png"
                    alt="schoolmanagemant"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Apex School Management</h3>
                  <a
                    href="https://apex-school-ten.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    A responsive school management website built with React.js
                    and CSS3, featuring admission page, about section and a
                    mobile friendly layout with smooth navigation.
                  </p>
                  <span>React.js</span>
                  <span>CSS3</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://adsliticsdash.vercel.app/" target="_blank">
                  <img
                    className="ads"
                    src="adsl.png"
                    alt="adsliticsdashboard"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Adslitics Dashboard</h3>
                  <a
                    href="https://adsliticsdash.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Developed a responsive React.js dashboard featuring reusable
                    components, a clean user interface and an optimized layout
                    for seamless mobile and desktop experiences.
                  </p>
                  <span>React.js</span>
                  <span>Css3</span>
                  <span>Bootstrap5</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://brarchitct.surge.sh/" target="_blank">
                  <img
                    src="brarch.png"
                    alt="brarchitects"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>BR Architecture</h3>

                  <a
                    href="https://brarchitct.surge.sh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Built a fully responsive architecture landing page using
                    HTML5, CSS3 & Bootstrap 5 with a modern layout and smooth
                    user experience across all devices.
                  </p>
                  <span>Html5</span>
                  <span>Css3</span>
                  <span>Bootstrap5</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://kitemens.surge.sh/" target="_blank">
                  <img
                    src="kite.png"
                    alt="kitmens"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Kitemens Landing Page</h3>
                  <a
                    href="https://kitemens.surge.sh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Developed a fully responsive landing page using HTML5, CSS3
                    and Bootstrap 5 with a modern layout and mobile friendly
                    design.
                  </p>
                  <span>Html5</span>
                  <span>Css3</span>
                  <span>Bootstrap5</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://coffeenest.surge.sh/" target="_blank">
                  <img
                    className="coffee"
                    src="coffee.png"
                    alt="coffee"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Coffee Nest</h3>
                  <a
                    href="https://coffeenest.surge.sh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Built a responsive multi page website using HTML5, CSS3 and
                    Bootstrap 5 with a clean UI and smooth navigation across all
                    screen sizes.
                  </p>
                  <span>Html5</span>
                  <span>Css3</span>
                  <span>Bootstrap5</span>
                </div>
              </motion.div>
              <motion.div
                className="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <a href="https://inkomoko.surge.sh/" target="_blank">
                  <img
                    className="ads"
                    src="inkomoko.png"
                    alt="inkomoko"
                    width={"100px"}
                    height={"100px"}
                  />
                </a>
                <div className="card">
                  <h3>Inkomoko Dashboard</h3>
                  <a
                    href="https://inkomoko.surge.sh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-link"
                  >
                    Live Preview ↗
                  </a>
                  <p>
                    Developed a responsive dashboard using HTML5, CSS3 and
                    Bootstrap 5 with well structured components and consistent
                    performance across all devices.
                  </p>
                  <span>Html5</span>
                  <span>Css3</span>
                  <span>Bootstrap5</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            id="portfolio"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="whywork">Why Work With Me</h1>
            <div className="line"></div>
            <div className="">
              <p className="goodfrontend">
                Good frontend work isn't just about looking good it has to work
                smoothly too. Here's what I focus on:
              </p>
              <h4 className="points">1. Responsive by Default:</h4>
              <p>
                Every interface I build works properly across desktop, tablet
                and mobile not just as an afterthought.
              </p>
              <h4 className="points">2. Clean,Reusable Code:</h4>
              <p>
                I write React components that are easy to maintain and reuse not
                throwaway code for a single page.
              </p>
              <h4 className="points">3.Details matter:</h4>
              <p>
                Spacing, typography, hover states, small transitions the little
                things are what make an interface feel finished instead of just
                functional.
              </p>
              <h4 className="points">4.Still learning, every project:</h4>
              <p>
                Every project I build teaches me something new about React,
                JavaScript, or frontend patterns I hadn't used before.
              </p>
            </div>
          </motion.div>
          <motion.div
            id="portfolio"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="headingportfolio">How I Build</h1>
            <div className="line"></div>
            <div className="">
              {/* <p className="firstidea"> 
              </p> */}
              <h4 className="points">1.Understand the goal:</h4>
              <p>What is this page for and who's using it?</p>
              <h4 className="points">2.Plan before I code:</h4>
              <p>
                Layout, components and responsive behavior get sketched out
                before I write anything.
              </p>
              <h4 className="points">3.Build it:</h4>
              <p>
                HTML, CSS, JavaScript, Reactjs and modern CSS get put together
                into a working interface.
              </p>
              <h4 className="points">4.Test and refine:</h4>
              <p>
                I check it across screen sizes, fix what's broken and polish
                what's rough.
              </p>
            </div>
          </motion.div>
          <motion.div
            id="portfolio"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="headingportfolio">Certification</h1>
            <div className="line"></div>
            <div className="project-container">
              <div className="project">
                <img
                  className="ads"
                  src="/Reactjs certification.png"
                  alt="schoolmanagemant"
                  width={"70px"}
                  height={"70px"}
                />
                <div className="card">
                  <h3>Reactjs Certification</h3>
                  <p>
                    React.js Certificate of Completion W3Schools· Issued June
                    2024 Passed W3Schools' React exams and earned the Certified
                    React Developer credential, demonstrating fundamental
                    knowledge of web development using the React Framework.
                  </p>
                  <span>React.js</span>
                </div>
              </div>
            </div>
          </motion.div>
          {/* education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="headingeducation">Education</h2>
            <div className="line"></div>
            <div className="edtech">
              <div className="edfirst">
                <div className="year">2019-2023</div>
                <h3 className="degree">Bachelors in Computer Science</h3>
                <p className="college">
                  Government Postgraduate College Of Science Faisalabad.
                </p>
                <p className="work">
                  Focused on Web Development during my studies, especially using
                  WordPress for building and managing websites.
                </p>
                <div className="goal"></div>
              </div>
              <div className="liner"></div>
            </div>
          </motion.div>
          
        </div>
        <ScrollToTop />
      </main>
      {/* Let's build something */}
{/* <motion.div
  id="contact"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="contact-band"
>
  <h2>Let's build something that brings you business.</h2>
  <p>Looking for a Frontend Developer? Or a website for your business? Let's talk.</p>
  <div className="contact-buttons">
    <a className="btn-gold" href="mailto:abdulrehmangull495@gmail.com">Email Me</a>
    <a className="btn-outline" href="https://wa.me/923141458867" target="_blank" rel="noopener noreferrer">WhatsApp Me</a>
  </div>
  <div className="contact-lines">
    <span>✉️ <a href="mailto:abdulrehmangull495@gmail.com">abdulrehmangull495@gmail.com</a></span>
    <span>📞 <a href="tel:03141458867">0314 1458867</a></span>
    <span>💻 <a href="https://github.com/abdulrehmangull495" target="_blank" rel="noopener noreferrer">GitHub</a></span>
    <span>🔗 <a href="https://www.linkedin.com/in/abdul-rehman-gull-1802b0246" target="_blank" rel="noopener noreferrer">LinkedIn</a></span>
  </div>
</motion.div> */}
    </>
  );
}

export default App;
