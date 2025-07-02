import { useState } from "react";
import "./Contact.css";
import"./Home.css";
import LinkedIn from '../assets/LinkedIn.jpg'; 
import GitHub from '../assets/GitHub.jpg'; 

function Contact({darkMode}) {
  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`}>
    <div className="Contact">
      <div className="left5">
        <div className="social-icons">
          <div className="icon-container">
            <img src={LinkedIn} alt="LinkedIn" className="mypic2" />
            <a
              href="https://www.linkedin.com/in/shraddha-desai-3b8102327"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="button">Connect</button>
            </a>
          </div>

          <div className="icon-container">
            <img src={GitHub} alt="GitHub" className="mypic2" />
            <a
              href="https://github.com/ShraddhaDesai15" 
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="button">Connect</button>
            </a>
          </div>
        </div>
      </div>
      </div>

      <div className="right5">
        <Feedback />
      </div>
    </div>
  );
}

function Feedback() {
  const [Arr, setArr] = useState([]);//stores the feeddback form entries
  const [Name, setName] = useState("");//stores name
  const [Task, setTask] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }// when user types in the input field  the state is updated 

  function handleFeedbackChange(event) {
    setTask(event.target.value);
  }

  function addTask(event) {
    event.preventDefault();//prevents default behaviour of reloding the pg when submitted
    if (Name.trim() !== "" && Task.trim() !== "") { //only if both input fields are filled then only it is added  in array
      setArr((prevArr) => [...prevArr, { name: Name, feedback: Task }]); //instead of replacing previous feedback entries 
      // Instead of replacing the entire array, it copies the existing values and adds a new one.
      setName("");
      setTask("");//after cliking on submit the inputfield is set to null 
    }
  }

  function removeTask(index) {
    setArr((prevArr) => prevArr.filter((_, i) => i !== index));//setArr() updates the state (Arr).
    /* .
    prevArr is the previous state of the array before the update.
    
    It's passed as an argument inside the arrow function.
    prevArr contains all the existing feedback entries.
    .filter() is a Higher-Order Function
    
    It creates a new array containing only elements that pass the condition.
    It does not modify the original array (prevArr) but returns a new filtered array.
    Breakdown of prevArr.filter((_, i) => i !== index)
    filter() loops through prevArr, checking each element.
   ///// _ is a throwaway variable (it represents the element but isn't used here).
    i is the index of each element in prevArr.
    i !== index ensures that the element with the matching index is removed.
    */
  }

  return (
    <div className="container2">
      <h2 className="h2">Feedback</h2>
      <form onSubmit={addTask}>
        <input
          type="text"
          value={Name}
          onChange={handleNameChange}
          placeholder="Enter your name"
        />
        <input
          type="text"
          value={Task}
          onChange={handleFeedbackChange}
          placeholder="Enter your feedback"
        />
        <button className="add-btn" type="submit">
          Submit
        </button>
      </form>

      <div className="bottom feedback-list">
        {Arr.length > 0 ? (//terniary operator //name displayed in bold
          Arr.map((element, index) => (
            <div key={index} className="card">
              <div className="task-text">
                <strong>{element.name}:</strong>
                {element.feedback}
              </div>
              
              <button onClick={() => removeTask(index)} className="delete-btn">
                Delete
              </button>
            </div>
          ))//map fun provides jsx structure   <div key={index} className="card"> for each element
        ) : (
          <p className="h2">No feedback added yet.</p>
        )//2nd condn for terniary operator
        }
      </div>
    </div>
  );
}

export default Contact;
