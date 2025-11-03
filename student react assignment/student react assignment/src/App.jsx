import React, { useState } from 'react'
import './App.css'
import Student from './components/Student'

function App() {
    const [students, setStudents] = useState([])

    const addStudent = (newStudent) => {
        setStudents([...students, newStudent])
    }

    return (
        <div className="App">
            <h1>Student Registration</h1>
            <Student onAddStudent={addStudent} />
            
            <div className="students-list">
                <h2>Registered Students</h2>
                {students.map((student, index) => (
                    <div key={index} className="student-card">
                        <h3>Name: {student.name}</h3>
                        <p>Age: {student.age}</p>
                        <p>Course: {student.course}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App