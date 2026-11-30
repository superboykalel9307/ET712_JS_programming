function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">WELCOME TO MY WEBSITE</p>
        <h1>Hi, I'm <span>Kal-el Rohttis.</span></h1>
        <h2>Student • Learner • Future Developer</h2>
        <p className="intro">
          Welcome to my personal portfolio. This website introduces me,
          shares a little about my interests, and shows how I am learning
          to build websites with React.
        </p>
        <a className="primary-button" href="/about">Learn About Me</a>
      </div>
      <div className="hero-card" aria-label="Portfolio welcome card">
        <div className="card-icon">{"</>"}</div>
        <h3>Learning by creating</h3>
        <p>Building skills one project at a time.</p>
      </div>
    </section>
  );
}

export default Home;
