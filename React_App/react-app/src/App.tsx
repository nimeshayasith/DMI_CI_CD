import { useState } from 'react'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <div className="logo-section">
          
          
        </div>

        <div className="info-card">
          <h2>Deployed by: <strong>Nimesha Yasith</strong></h2>
          <p>Date: <strong>15/09/2025</strong></p>
        </div>

        <h1 className="title">🚀 Vite + React</h1>

        <div className="card">
          <button className="counter-btn" onClick={() => setCount((count) => count + 1)}>
            Count is {count}
          </button>
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>

        {/* New About Section */}
        <div className="about-section">
          <h2>🌟 About Me & The Program</h2>
          <p>
            I am <strong>Nimesha Yasith</strong>, an undergraduate student at the <em>University of Ruhuna</em>, 
            passionate about <strong>DevOps, software engineering, and cybersecurity</strong>.  
          </p>
          <p>
            Currently, I’m following the <strong>Cohort Free DevOps Program</strong> conducted by <span className="highlight">Pravin Mishra</span>.  
            I have also gained knowledge through his <strong>Udemy courses</strong> and <strong>YouTube tutorials</strong>.  
          </p>
          <p className="thanks">🙏 Special thanks to Pravin Mishra for guiding me in this journey!</p>
        </div>

        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </div>
    </>
  )
}

export default App
