import React from "react";

import "./App.css";

function App() {
  // Personal information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Favorite hobbies
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Heading background color
  const headingColor = "lightblue";

  // Function to handle button click
  const showEnthusiasm = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  };

  // Hobbies list using a for loop
  const hobbiesUsingForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesUsingForLoop.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  return (
    <div className="container mt-4">
      {/* Heading */}
      <h1 id="mainHeading" className="text-center p-2">
        My Personal Info & Hobbies
      </h1>

      {/* Bootstrap Card */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Personal Details</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <h4>Hobbies (Using for loop)</h4>
      <ul>
        {hobbiesUsingForLoop}
      </ul>

      {/* Hobbies using map */}
      <h4>Hobbies (Using map)</h4>
      <ul>
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      {/* Button */}
      <button
        className="btn btn-primary mt-3"
        onClick={showEnthusiasm}
      >
        Show Enthusiasm
      </button>

      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>
    </div>
  );
}

export default App;
