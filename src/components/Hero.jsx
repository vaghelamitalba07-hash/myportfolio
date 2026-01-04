export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Hi, I’m <span>Shubham Kumar</span></h1>

        <h2>Aspiring Cloud & DevOps Engineer</h2>

        <p>
          B.Tech CSE student with hands-on experience in AWS, Azure,
          Cyber Security and DevOps fundamentals. Open for Cloud &
          DevOps roles.
        </p>

        <div className="buttons">
          <a href="/resume.pdf" target="_blank" className="btn primary">
            Resume
          </a>
          <a href="#contact" className="btn outline">
            Contact
          </a>
        </div>

        <div className="socials">
          <a href="https://github.com/USERNAME">GitHub</a>
          <a href="https://linkedin.com/in/USERNAME">LinkedIn</a>
          <a href="https://leetcode.com/USERNAME">LeetCode</a>
          <a href="https://tryhackme.com/p/USERNAME">TryHackMe</a>
        </div>
      </div>

      <div className="hero-right">
        <img src="/shubham.jpeg" alt="Shubham" />
      </div>
    </section>
  )
}
