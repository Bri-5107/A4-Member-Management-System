"use client";

import { useState } from "react";
import { createPerson } from "@/app/actions";

export default function TestPage() {
  const [output, setOutput] = useState<string>("Click the button to test...");

  async function handleTest() {
    setOutput("Loading...");
    try {
      const formData = new FormData();
      formData.append("full name", "Juan Dela Cruz");
      formData.append("mobile number", "09171234567");

      const result = await createPerson(formData);
      setOutput(JSON.stringify(result, null, 2));
    } catch (err) {
      setOutput(`Crash: ${String(err)}`);
    }
  }

  return (
    <div className="p-4 space-y-4">
      <button onClick={handleTest} className="p-2 bg-blue-500 text-white rounded">
        Test Insert Person
      </button>
      <pre className="p-4 bg-gray-900 text-green-400 rounded text-sm">
        {output}
      </pre>
    </div>
  );
}