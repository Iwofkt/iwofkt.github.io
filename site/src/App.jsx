import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Simon Johansson</h1>
        <p>
          CS student @ LiU. Working across the stack – from embedded systems
          to cloud and mobile development.
        </p>
      </header>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>DopeSlope – TDDD78 Project</strong>
            <br />
            A skiing game built with Java Swing. Features two game modes,
            particle effects, and a highscore system.
            <br />
            <a href="https://github.com/Iwofkt/dopeslope">Repository</a> •{' '}
            <a href="https://www.ida.liu.se/~TDDD78/">Course page</a>
          </li>
          <li>
            <strong>Capture the Flag – TDDE25 Project</strong>
            <br />
            A multiplayer tank game with AI opponents, destructible
            environments, and dynamic lighting.
            <br />
            <a href="https://github.com/Iwofkt/tdde25-ctf">Repository</a> •{' '}
            <a href="https://www.ida.liu.se/~TDDE25/">Course page</a>
          </li>
          <li>
            <strong>TDDE23 – Functional and Imperative Programming (Part 1)</strong>
            <br />
            Lab solutions covering Python basics, recursion, and image
            processing with OpenCV.
            <br />
            <a href="https://github.com/Iwofkt/tdde23">Repository</a>
          </li>
          <li>
            <strong>TDDE24 – Functional and Imperative Programming (Part 2)</strong>
            <br />
            Advanced Python labs focusing on data structures, algorithms, and
            problem-solving.
            <br />
            <a href="https://github.com/Iwofkt/tdde24">Repository</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <p>
          <strong>Languages:</strong> Python, Java, JavaScript
          <br />
          <strong>Tools:</strong> Pygame, Pymunk, Java Swing, Git
        </p>
      </section>

      {/* GitHub Stats – these are just images */}
      <section>
        <h2>GitHub Stats</h2>
        <img
          src="https://github-readme-stats.vercel.app/api?username=Iwofkt&show_icons=true"
          alt="GitHub stats"
        />
        <img
          src="https://github-readme-stats.vercel.app/api/top-langs/?username=Iwofkt&layout=compact"
          alt="Top languages"
        />
        <img
          src="https://github-readme-streak-stats.herokuapp.com/?user=Iwofkt"
          alt="GitHub streak"
        />
        <p>
          <img
            src="https://komarev.com/ghpvc/?username=Iwofkt&color=blue"
            alt="Profile views"
          />
        </p>
      </section>

      <footer>
        <h2>Contact</h2>
        <p>
          Email: <a href="mailto:simon.8.johansson@gmail.com">simon.8.johansson@gmail.com</a>
          <br />
          GitHub: <a href="https://github.com/iwofkt">iwofkt</a>
        </p>
      </footer>
    </div>
  );
}

export default App;