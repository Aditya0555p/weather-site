import React from 'react'
import Navbar from './Navbar'
import './about.css'

function About() {
  return (
    <div className="about">
      <Navbar />
      <section className="about-container">
        <h1>🌦️ About Weather App</h1>

        <p>
          This Weather App is a simple and responsive web application built
          using React.js. It provides real-time weather
          information for any city around the world by fetching data from a
          weather API.
        </p>

        <h2>✨ Features</h2>
        <ul>
          <li>🔍 Search weather by city name.</li>
          <li>🌡️ Displays current temperature.</li>
          <li>💧 Shows humidity level.</li>
          <li>💨 Displays wind speed.</li>
          <li>☁️ Shows weather condition (Clouds, Rain, Clear, etc.).</li>
          <li>📱 Fully responsive design.</li>
          <li>⚡ Fast and user-friendly interface.</li>
        </ul>

        <h2>🛠️ Technologies Used</h2>
        <ul>
          <li>React.js</li>
          <li>JavaScript (ES6)</li>
          <li>HTML5</li>
          <li>CSS3</li>
          <li>Weather API</li>
        </ul>

        <h2>🎯 Project Objective</h2>

        <p>
          The main goal of this project is to learn how to work with APIs,
          manage state in React, handle user input, and build responsive web
          applications. It also demonstrates how real-time data can be
          displayed using modern frontend technologies.
        </p>

        <h2>📌 Why This Project?</h2>

        <p>
          Weather information is useful in our daily lives. This application
          helps users quickly check the current weather conditions of any city,
          making it a practical project while improving React development
          skills.
        </p>

      </section>

    </div>
  );
}

export default About;