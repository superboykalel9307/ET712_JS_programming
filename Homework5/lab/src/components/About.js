function About() {
  return (
    <section className="content-card">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1>About Me</h1>
      <p>
        My name is Kal-el Rohttis. I am a student learning web development
        and how to create websites using HTML, CSS, JavaScript, and React.
      </p>
      <h2>What I'm learning</h2>
      <div className="skill-grid">
        <div className="skill-item"><strong>HTML</strong><span>Page structure</span></div>
        <div className="skill-item"><strong>CSS</strong><span>Design and layout</span></div>
        <div className="skill-item"><strong>JavaScript</strong><span>Interactive features</span></div>
        <div className="skill-item"><strong>React</strong><span>Components and routing</span></div>
      </div>
      <p>
        My goal is to keep practicing, improve my coding skills, and create
        projects that are useful and easy to navigate.
      </p>
    </section>
  );
}

export default About;
