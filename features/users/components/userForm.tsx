"use client"

import { useState } from "react";
import { createUser } from "../actions";
import { CreateUserPayload } from "../types"

type UserFormProps = {
    onSuccess?: () => void;
};

const UserForm = ({ onSuccess }: UserFormProps) =>{
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');


    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        try{
            const userData: CreateUserPayload = {
                name: name,
                password: password,
                email: email,
                username: ""
            }
            await createUser(userData)
            if(onSuccess)
                onSuccess();
        }catch(error){
            console.error("Error when create an user frontend", error);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
                Nombre Completo
            </label>
            <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Email
            </label>
            <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded w-full"
            />
                        <label className="block">
                Contraseña
            </label>
            <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <button type="submit" className="bg-amber-500 text-black px-4 rounded">
                Registrarse
            </button>
        </form>
    );
}

export default UserForm;