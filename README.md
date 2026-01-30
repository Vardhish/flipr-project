<h1>Flipr Full-Stack Assignment – 2026</h1>

<h2>📌 Project Overview</h2>
<p>
This project is a <b>full-stack web application</b> developed for the
<b>Flipr Placement Drive (2026 Batch)</b>.  
It consists of a public <b>Landing Page</b> for users and an <b>Admin Panel</b> for managing content.
</p>

<p>
Users can view projects, read client testimonials, submit contact requests,
and subscribe to a newsletter. All data is dynamically fetched from the backend
and stored in a database, ensuring real-time updates across the application.
</p>

<p>
The Admin Panel allows administrators to add and manage projects and clients,
and view all contact form and newsletter submissions.
</p>

<hr/>

<h2>🛠 Tech Stack</h2>
<ul>
  <li><b>Frontend:</b> React.js, HTML, CSS</li>
  <li><b>Backend:</b> Node.js, Express.js</li>
  <li><b>Database:</b> MongoDB Atlas</li>
  <li><b>API:</b> RESTful APIs</li>
  <li><b>Styling:</b> Custom Golden & Cream Theme</li>
</ul>

<hr/>

<h2>🚀 Features</h2>

<h3>Landing Page</h3>
<ul>
  <li>Our Projects (Fetched from backend)</li>
  <li>Happy Clients section</li>
  <li>Contact form</li>
  <li>Newsletter subscription</li>
  <li>Smooth animations and elegant UI</li>
</ul>

<h3>Admin Panel</h3>
<ul>
  <li>Add and manage projects</li>
  <li>Add and manage clients</li>
  <li>View contact form submissions</li>
  <li>View newsletter subscribers</li>
</ul>

<hr/>

<h2>⚙️ How to Run Locally</h2>

<h3>1️⃣ Clone the Repository</h3>
<pre>
git clone &lt;your-github-repo-url&gt;
</pre>

<h3>2️⃣ Backend Setup</h3>
<pre>
cd backend
npm install
</pre>

<p>Create a <b>.env</b> file inside the <b>backend</b> folder and add:</p>

<pre>
MONGO_URI=your_mongodb_connection_string
</pre>

<pre>
node index.js
</pre>

<p>Backend runs at: <b>http://localhost:5000</b></p>

<h3>3️⃣ Frontend Setup</h3>
<pre>
cd frontend
npm install
npm start
</pre>

<p>Frontend runs at: <b>http://localhost:3000</b></p>

<hr/>

<h2>📂 Folder Structure</h2>
<pre>
FliprProject
│
├── backend
│   ├── models
│   ├── routes
│   ├── index.js
│   └── .env
│
└── frontend
    ├── src
    ├── App.js
    ├── Admin.js
    └── style.css
</pre>

<hr/>

<h2>✅ Conclusion</h2>
<p>
This project demonstrates full-stack development skills including frontend UI design,
backend API development, database integration, and real-time data handling.  
It is designed to resemble a real-world production-ready web application.
</p>
