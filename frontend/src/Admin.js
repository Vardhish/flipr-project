import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [pname, setPname] = useState("");
  const [pdesc, setPdesc] = useState("");
  const [pimg, setPimg] = useState("");

  const [cname, setCname] = useState("");
  const [cdesc, setCdesc] = useState("");
  const [cdesig, setCdesig] = useState("");
  const [cimg, setCimg] = useState("");

  const [contacts, setContacts] = useState([]);
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/contact")
      .then(res => setContacts(res.data));

    axios.get("http://localhost:5000/api/newsletter")
      .then(res => setSubs(res.data));
  }, []);

  const addProject = () => {
    axios.post("http://localhost:5000/api/projects", {
      name: pname,
      description: pdesc,
      image: pimg
    });
    alert("Project added");
  };

  const addClient = () => {
    axios.post("http://localhost:5000/api/clients", {
      name: cname,
      description: cdesc,
      designation: cdesig,
      image: cimg
    });
    alert("Client added");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Project</h2>
      <input placeholder="Name" onChange={e => setPname(e.target.value)} /><br/>
      <input placeholder="Description" onChange={e => setPdesc(e.target.value)} /><br/>
      <input placeholder="Image URL" onChange={e => setPimg(e.target.value)} /><br/>
      <button onClick={addProject}>Add Project</button>

      <h2>Add Client</h2>
      <input placeholder="Name" onChange={e => setCname(e.target.value)} /><br/>
      <input placeholder="Description" onChange={e => setCdesc(e.target.value)} /><br/>
      <input placeholder="Designation" onChange={e => setCdesig(e.target.value)} /><br/>
      <input placeholder="Image URL" onChange={e => setCimg(e.target.value)} /><br/>
      <button onClick={addClient}>Add Client</button>

      <hr />

      <h2>Contact Requests</h2>
      {contacts.map(c => (
        <p key={c._id}>
          {c.name} | {c.email} | {c.phone} | {c.city}
        </p>
      ))}

      <h2>Subscribed Emails</h2>
      {subs.map(s => (
        <p key={s._id}>{s.email}</p>
      ))}
    </div>
  );
}
