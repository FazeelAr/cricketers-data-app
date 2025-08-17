import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from "react";

function Form({ mode = 'add', initialData = {}, id = null }) {
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: initialData.name || '',
        age: initialData.age || '',
        speciality: initialData.speciality || 'batter',
    });

    useEffect(() => {
        if (mode === 'edit') {
            setForm({
                name: initialData.name || '',
                age: initialData.age || '',
                speciality: initialData.speciality || 'batter',
            });
        }
        // Do not reset form in add mode
    }, [initialData, mode]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        const data = {
            name: form.name,
            age: form.age,
            speciality: form.speciality,
        };
        if (mode === 'edit' && id) {
            axios.put(`/api/cricketer/${id}/`, data, {
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken'),
                }
            })
                .then(() => navigate('/'))
                .catch((error) => console.log(error));
        } else {
            axios.post('/api/cricketer/', data, {
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken'),
                }
            })
                .then(() => navigate('/'))
                .catch((error) => console.log(error));
        }
    };

    return (
        <div className="flex justify-center items-center mt-8">
            <form onSubmit={submitHandler} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-blue-600 text-center">{mode === 'edit' ? 'Edit Cricketer' : 'Add Cricketer'}</h2>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-1">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="name" className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />

                <label htmlFor="age" className="block text-gray-700 font-semibold mb-1">Age</label>
                <input type="number" name="age" value={form.age} onChange={handleChange} placeholder="age" className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />

                <label htmlFor="speciality" className="block text-gray-700 font-semibold mb-1">Role</label>
                <select name="speciality" id="special" value={form.speciality} onChange={handleChange} className="w-full mb-6 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <option value="batter">Batter</option>
                    <option value="bowler">Bowler</option>
                    <option value="keeper">Keeper</option>
                    <option value="allrounder">Allrounder</option>
                </select>
                <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition duration-200">{mode === 'edit' ? 'Update' : 'Submit'}</button>
            </form>
        </div>
    );
}

export default Form;