"use client";
import { useState } from "react";
import { createPerson } from "./actions";


export default function AddGuestModal() {
    const[open, setOpen] = useState(false);
    const[isUnder18, setIsUnder18] = useState(false);

    async function handleSubmit(formData: FormData){
        const result = await createPerson(formData)
        if (!result?.error) {
            setOpen(false);
        } else
            console.log(result.error); // TODO: or save into an error state to show in screen. But leave this for now
    }

    //open/close modal
    if(!open) {
        return <button onClick = {() => setOpen(true)} className="border p-2 rounded-lg"> Add Guest </button>;
    } 
    

    return(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <form 
                action={handleSubmit} 
                className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            >
                
                {/* Header */}
                <div className="border-b px-6 py-5">
                    <p className="text-sm text-slate-500"> Sunday Service · Step 1 of 2 </p>
                    <h2 className="mt-1 text-3xl font-serif text-slate-900"> Add Guest </h2>
                </div>

                {/* Fields */}
                <div className="px-6 py-5">

                    {/* full name */}
                    <div>
                        <label className="text-slate-600 block text-sm font-medium py-1">
                            Full Name <span className="text-red-500"> * </span>
                        </label>
                        <input 
                            name="full_name" 
                            placeholder="Juan Dela Cruz" 
                            className="border p-2 w-full rounded-xl text-gray-500" required
                        />
                    </div>
                    
                    {/* under 18 */}
                    <div>
                        <div className="flex items-center gap-2 cursor-pointer py-4 text-gray-500">
                            <label>
                                <input 
                                    type="checkbox" 
                                    checked={isUnder18}
                                    onChange={(e) => setIsUnder18(e.target.checked)}
                                />  Guest is under 18
                            </label>
                        </div>

                        {/* Guardian Section */}
                        
                        {isUnder18 && 
                            <div className="w-full max-w-2xl mx-auto py-6 bg-slate-50 border border-gray-200 rounded-md flex">
                                <label className="text-sm text-slate-600">
                                    PARENT OR GUARDIAN
                                </label>
                                <label className="text-slate-600 text-xs font-medium py-1">
                                    Parent/Guardian Name
                                </label>
                                <input 
                                    name=""
                                />
                            </div>
                        }
                    </div>
                    
                    <input name="mobile_number" placeholder="0917 123 4567" className="border py-4 w-full rounded-xl text-gray-500" required/>
                </div>
                
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setOpen(false)}>Cancel</button>
            </form>
        </div>
    );
};


