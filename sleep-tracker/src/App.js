import './App.css';
import React, { useState } from 'react';
import Statistics from './Statistics';
import Button from './Button';

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const App = () => {
  const [day, setDay] = useState(days[new Date().getDay()]); // Gets the current day of the week

  const [good, setGood] = useState({}); 
  const [neutral, setNeutral] = useState({});
  const [bad, setBad] = useState({});

  const addOne = (setter) => {
    setter((prev) => ({ ...prev, [day]: (prev[day] || 0) + 1 }));
  };    

  const delOne = (setter) => {
    setter((prev) => ({ ...prev, [day]: Math.max(0, (prev[day] || 0) - 1) })); //Makes the minimum 0 and undos a previious button click
  };

  const incrementGood = () => addOne(setGood);
  const incrementNeutral = () => addOne(setNeutral);
  const incrementBad = () => addOne(setBad);

  const decrementGood = () => delOne(setGood);
  const decrementNeutral = () => delOne(setNeutral);
  const decrementBad = () => delOne(setBad);

  const sum = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);
  
  return (
    <div className="App">
      
      <h1>Sleep Quality Tracker</h1>  

      <h3>How Was Your Sleep Today?</h3>
      
      <select value={day} onChange={(e) => setDay(e.target.value)}>
        {days.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select> 

      <Button handleClick={incrementGood} text="Good" />
      <Button handleClick={incrementNeutral} text="Neutral" />
      <Button handleClick={incrementBad} text="Bad" />  

      <Statistics
        day={day}
        good={good[day] || 0}
        neutral={neutral[day] || 0}
        bad={bad[day] || 0}
        totalGood={sum(good)}
        totalNeutral={sum(neutral)}
        totalBad={sum(bad)}
      />

      <Button handleClick={() => {decrementGood(); decrementNeutral(); decrementBad();}} text="Undo" />

    </div>
  );
};

export default App;