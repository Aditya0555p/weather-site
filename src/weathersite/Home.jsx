import React from 'react'
import Navbar from './Navbar'
import './home.css'
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="home">
<Navbar />
      <section className="first">
        <h1>Hi, I'm Aditya Pandey 👋</h1>

        <h2>MERN Stack Developer | React Learner</h2>

        <p>
          Welcome to my Weather App project. This application is built using
          React.js and allows users to search for real-time weather information
          for any city in the world.
        </p>

        <div className="first-buttons">
          <Link to="/about">
            <button>Learn More</button>
          </Link>

          <Link to="/weather">
            <button>Check Weather</button>
          </Link>
        </div>
      </section>


      <section className="aboutme">
        <h2>About Me</h2>

        <p>
          I'm Aditya Pandey, a BCA student and MERN Stack learner. I enjoy
          building responsive and interactive web applications using modern web
          technologies like React, JavaScript, HTML, CSS, Node.js, Express.js,
          and MongoDB.
        </p>
      </section>


      <section className="skills">
        <h2>Skills</h2>

        <div className="allskill">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>React Router</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>Git & GitHub</span>
        </div>
      </section>

  
      <section className="project">
        <h2>Featured Project</h2>

        <div className="project-card">
          <h3>Weather App</h3>

          <p>
            A React-based weather application that fetches live weather data
            using an API. Search any city to view temperature, humidity,
            wind speed, weather condition, and more.
          </p>

          <Link to="/weather">
            <button>Open Weather App</button>
          </Link>
        </div>
      </section>


      <footer>
        <p>Made with ❤️ by Aditya Pandey</p>
      </footer>

    </div>
  );
}

export default Home;
