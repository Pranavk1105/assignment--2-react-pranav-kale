import React, { useState } from 'react'

const Student = ({ onAddStudent }) => {
    const [formData, setFormData] = useState({ name: '', age: '', course: '' })

    const handleSubmit = (e) => {
        e.preventDefault()
        onAddStudent(formData)
        setFormData({ name: '', age: '', course: '' })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
            />
            <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
                required
            />
            <input
                type="text"
                placeholder="Course"
                value={formData.course}
                onChange={e => setFormData({...formData, course: e.target.value})}
                required
            />
            <button type="submit">Add Student</button>
        </form>
    )
}

export default Student