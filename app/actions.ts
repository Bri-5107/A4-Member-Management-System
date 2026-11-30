"use server";
import supabase from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function createPerson(formData: FormData) {
    const full_name = String(formData.get("full_name") ?? "").trim();
    const mobile_number = String(formData.get("mobile_number") ?? "").trim();
    const current_status = "not yet regular";

    if(!full_name || !mobile_number){
        return { error: "Please fill in all required fields."}
    }
    
    const { data: profiles } = await supabase
        .from('profiles')
        .select('profile_id')
        .limit(1)
        .single();
    const created_by = profiles?.profile_id ?? null;
    

    const {data, error} = await supabase
        .from('people')
        .insert({full_name, mobile_number,current_status,created_by})
        .select();

    if (error) {
        return {
            error: error.message,
        };
    }   

    revalidatePath("/");

    return { data };
}



/**
 * TODO NExt:
 * 3. Build the whole form
 */