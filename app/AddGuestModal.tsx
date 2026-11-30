"use client";
import { useState } from "react";
import { createPerson } from "./actions";


export default function AddGuestModal() {
    const[open, setOpen] = useState(false);

    async function handleSubmit(formData: FormData){
        const result = await createPerson(formData)
        if (!result?.error) {
            setOpen(false);
        } else
            console.log(result.error); // TODO: or save into an error state to show in screen. But leave this for now
    }

    if(!open) {
        return <button onClick = {() => setOpen(true)} className="border p-2 rounded-lg"> Add Guest </button>;
    } 

    return(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <form action={handleSubmit} className="bg-black p-6 rounded-lg space-y-3">
                <input name="full_name" placeholder="Juan Dela Cruz" className="border p-2 w-full" required/>
                <input name="mobile_number" placeholder="0917 xxx xxx" className="border p-2 w-full" required/>
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setOpen(false)}>Cancel</button>
            </form>
        </div>
    );
};


