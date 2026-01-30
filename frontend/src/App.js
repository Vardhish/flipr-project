import { useEffect, useState } from "react";
import axios from "axios";
import Admin from "./Admin";

function App() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects").then(res => setProjects(res.data));
    axios.get("http://localhost:5000/api/clients").then(res => setClients(res.data));
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const sendNewsletter = (email) => {
    axios.post("http://localhost:5000/api/newsletter", { email });
    showToast("Subscribed Successfully!");
  };

  return (
    <>
      <div className="navbar">
        <h2>Real Trust</h2>
        <div>Home | Projects | Contact</div>
      </div>

      <div className="hero">
        <h1>Consultation, Design & Marketing</h1>
        <p>Get a Free Consultation</p>
      </div>

      <h2 style={{ textAlign: "center" }}>Our Projects</h2>
      <div className="card-grid">
        {projects.map(p => (
          <div className="card" key={p._id}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>

      <h2 style={{ textAlign: "center" }}>Happy Clients</h2>
      <div className="card-grid">
        {clients.map(c => (
          <div className="card" key={c._id}>
            <img src={c.image} alt="" />
            <h4>{c.name}</h4>
            <p>{c.description}</p>
            <small>{c.designation}</small>
          </div>
        ))}
      </div>

      <div className="newsletter">
        <span>Subscribe Us</span>
        <input id="nemail" placeholder="Enter Email" />
        <button onClick={() => sendNewsletter(document.getElementById("nemail").value)}>
          Subscribe
        </button>
      </div>

      <Admin />

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

export default App;
