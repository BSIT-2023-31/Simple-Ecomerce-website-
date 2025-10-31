import React from "react";
import { useState } from "react";
import axios from "axios";
const CreateProduct = () => {
    const [data, setdata] = useState({
        name: "",
        price: "",
        image: "",
    });

    const handleChange = (e) => {
        setdata(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', data);
            setdata({ name: "", price: "", image: "" });
            alert('Data sent successfully!');
        } catch (error) {
            console.error('Error sending data:', error);
        }
    };



    return (
        <div className="w-full h-screen bg-zinc-900 text-white p-20">
            <h1 className="text-5xl mb-10">Create a Product</h1>
            <form onSubmit={handleSubmit}>
                <input
                    value={data.name}
                    className="w-full p-5 bg-zinc-700 rounded-lg mb-6"
                    type="text"
                    placeholder="Enter a Product name"
                    name="name"
                    onChange={handleChange}
                />
                <input
                    value={data.price}
                    className="w-full p-5 bg-zinc-700 rounded-lg mb-6"
                    type="text"
                    placeholder="Enter a prodct price"
                    name="price"
                    onChange={handleChange}
                />
                <input
                    value={data.image}
                    className="w-full p-5 bg-zinc-700 rounded-lg mb-6"
                    type="text"
                    placeholder="Enter a product image"
                    name="image"
                    onChange={handleChange}
                />

                <input
                    className="p-5 bg-blue-500 rounded-lg cursor-pointer"
                    type="submit"
                />
            </form>
        </div>
    );
};

export default CreateProduct;
