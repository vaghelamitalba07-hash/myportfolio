import { useState } from "react"
import HackerBackground from "./components/HackerBackground"
import Navbar from "./components/Navbar"

import shubham from "./assets/shubham.jpeg"

import {
  FaGithub,
  FaLinkedin,
  FaHackerrank
} from "react-icons/fa"
import {
  SiLeetcode,
  SiTryhackme
} from "react-icons/si"

export default function App() {
  const [section, setSection] = useState("home")
  const [openCert, setOpenCert] = useState(null)

  return (
    <>
      <HackerBackground />
      <Navbar setSection={setSection} />

      <div className="card">
        {section === "home" && (
          <div className="hero">
            <div className="hero-left">
              <h1>Hi, I’m <span>Vaghela Mitalba</span></h1>
              <h2>Aspiring Cloud & DevOps Engineer</h2>

              <p>
                B.Tech CSE student with hands-on experience in AWS, Azure,
                Cyber Security and DevOps fundamentals.
              </p>

              <div className="buttons">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary"
                >
                  Resume
                </a>

                <button
                  className="btn outline"
                  onClick={() => setSection("contact")}
                >
                  Contact
                </button>
              </div>

              <div className="icons">
                <a href="https://github.com/vaghelamitalba07-hash" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/vaghela-mitalba-987b8a321" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href="https://leetcode.com/u/GlG6W2hfjh/" target="_blank" rel="noopener noreferrer"><SiLeetcode /></a>
                <a href="https://www.hackerrank.com/profile/vaghelamitalba07" target="_blank" rel="noopener noreferrer"><FaHackerrank /></a>
                <a href="https://tryhackme.com/p/vaghelamitalba07" target="_blank" rel="noopener noreferrer"><SiTryhackme /></a>
              </div>
            </div>

            <div className="hero-right">
              <img src={shubham} alt="Shubham Kumar" />
            </div>
          </div>
        )}

        {section === "about" && (
          <p>
            B.Tech CSE student at PIET with strong foundation in Cloud Computing.
            Certified in AWS, Networking & Cyber Security (Quick Heal).
            Cyber Security Intern at Hacktify and Python Intern at YBI Foundation.
            Open for Cloud & DevOps roles.
          </p>
        )}

        {section === "projects" && (
          <div className="projects">
            <div className="project-card">
              <h3>Automation Cost Optimization Tool</h3>
              <p>AWS resource analysis & unused resource cleanup tool.</p>
              <span>AWS • Python • Boto3</span>
              <a href="https://github.com/vaghelamitalba07-hash" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>

            <div className="project-card">
              <h3>CloudSecX Platform UI</h3>
              <p>Hacker-style cloud security monitoring dashboard.</p>
              <span>React • Cloud • Security</span>
              <a href="https://github.com/vaghelamitalba07-hash" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>

            <div className="project-card">
              <h3>Terraform State Management</h3>
              <p>Infrastructure state automation using Terraform.</p>
              <span>Terraform • DevOps</span>
              <a href="https://github.com/vaghelamitalba07-hash" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>

            <div className="project-card">
              <h3>Hash Identifier Tool</h3>
              <p>Identify hash types using pattern & length analysis.</p>
              <span>Python • Security</span>
              <a href="https://github.com/vaghelamitalba07-hash" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        )}

        {section === "cert" && (
          <ul className="cert-list">
            <li onClick={() => setOpenCert("AWS Certification")}>AWS Certification</li>
            <li onClick={() => setOpenCert("Cyber Security – Quick Heal")}>Cyber Security – Quick Heal</li>
            <li onClick={() => setOpenCert("Computer Networking")}>Computer Networking</li>
            <li onClick={() => setOpenCert("Python – YBI Foundation")}>Python – YBI Foundation</li>
          </ul>
        )}

        {section === "exp" && (
          <ul>
            <li>Cyber Security Intern – Hacktify (Remote)</li>
            <li>Python Intern – YBI Foundation</li>
            <li>Cloud & DevOps Self Projects</li>
          </ul>
        )}

        {section === "contact" && (
          <div>
            <p>Name: Vaghela mitalba</p>
            <p>Email: 2303031550047@paruluniversity.ac.in</p>
            <p>Mobile: 9737937859</p>
          </div>
        )}
      </div>

      {openCert && (
        <div className="modal">
          <div className="modal-box">
            <h2>{openCert}</h2>
            <button onClick={() => setOpenCert(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}
