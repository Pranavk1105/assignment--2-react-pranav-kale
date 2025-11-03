import React from "react";
import Student from "./components/Student.jsx";

const App = () => {
    const students = [
        { name: "Alice", age: 20, course: "Mathematics" },
        { name: "Bob", age: 22, course: "Physics" },
        { name: "Charlie", age: 21, course: "Computer Science" },
    ];

    return (
        <div className="App">
            <h1>Students</h1>
            {students.map((s, idx) => (
                <Student key={idx} {...s} />
            ))}
        </div>
    );
};

export default App;