import React from "react";
import { Link, useNavigate } from "react-router-dom";

function App() {

    const navigate = useNavigate();
    
    return (
    <div>

     <h1>Student List</h1>
        
        <ul>
          <li>
            <Link to="/student/Alexa">Alexa</Link>
          </li>

          <li>
            <Link to="/student/Riya">Riya</Link>
          </li>

          <li>
            <Link to="/student/John">John</Link>
          </li>
        </ul>
          
          <button className="btn btn-primary" onClick={() => navigate("/student/Riya")}>Go to Default Student</button>
                </div>
    );
}

export default App;