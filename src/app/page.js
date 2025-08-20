"use client";
import { useState } from "react";
import api from "@/lib/axios";

export default function Home() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    departement: "",
    yearsInCompany: "",
  });

  const [scores, setScores] = useState({
    rules: 0,
    clarity: 0,
    comfort: 0,
    respect: 0,
    interest: 0,
    accessible: 0,
    competence: 0,
    motivation: 0,
    responsibility: 0,
    realisticExpectations: 0,
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/createEvaluation", { ...formData, scores });
      setResult(res.data.summary);
    } catch (err) {
      console.error(err);
      alert("❌ Gagal menyimpan data");
    }
  };

  const questions = [
    { key: "rules", text: "Management is capable and competent" },
    { key: "clarity", text: "Management clearly explains strategies and goals" },
    { key: "comfort", text: "I feel comfortable speaking with management" },
    { key: "respect", text: "Management treats employees with respect" },
    { key: "interest", text: "Management takes a personal interest in my success" },
    { key: "accessible", text: "Management is accessible for questions and advice" },
    { key: "competence", text: "Management positively motivates employees to achieve goals" },
    { key: "motivation", text: "Management has realistic performance expectations" },
    { key: "responsibility", text: "Management takes responsibility for their actions" },
    { key: "realisticExpectations", text: "Management follows company rules and policies" },
  ];

  const resetForm = () => {
  setFormData({
    firstname: "",
    lastname: "",
    departement: "",
    yearsInCompany: "",
  });
  setScores({
    rules: 0,
    clarity: 0,
    comfort: 0,
    respect: 0,
    interest: 0,
    accessible: 0,
    competence: 0,
    motivation: 0,
    responsibility: 0,
    realisticExpectations: 0,
  });
  setResult(null);
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl text-gray-900">
        <h2 className="text-2xl font-bold mb-4 text-center">Supervisor Evaluation Form</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Biodata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="firstname"
                className="block text-lg font-semibold after:content-['*'] after:ml-1 after:text-red-500"
              >
                First Name
              </label>
              <input
                id="firstname"
                type="text"
                name="firstname"
                placeholder="First Name"
                value={formData.firstname}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lastname"
                className="block text-lg font-semibold after:content-['*'] after:ml-1 after:text-red-500"
              >
                Last Name
              </label>
              <input
                id="lastname"
                type="text"
                name="lastname"
                placeholder="Last Name"
                value={formData.lastname}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          
            <label className="text-lg font-semibold col-span-2">
              Department <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="departement"
              placeholder="Department"
              value={formData.departement}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
            <label className="text-lg font-semibold col-span-2">
              How many year have you been with this company <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="yearsInCompany"
              placeholder="Years in Company"
              value={formData.yearsInCompany}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">How do you feel about management? *</h3>
            {questions.map((q) => (
              <div key={q.key} className="flex items-center justify-between border-b py-3">
                <p className="text-sm font-medium w-1/2">{q.text}</p>
                <div className="flex justify-between w-1/2">
                  {["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"].map(
                    (label, idx) => (
                      <label key={idx} className="flex flex-col items-center text-xs w-1/5">
                        <input
                          type="radio"
                          name={q.key}
                          value={idx + 1}
                          checked={scores[q.key] === idx + 1}
                          onChange={(e) =>
                            setScores({ ...scores, [q.key]: parseInt(e.target.value) })
                          }
                          className="form-radio text-blue-600"
                          required
                        />
                        <span className="mt-1">{label}</span>
                      </label>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>

        {/* Result */}
        {/* Popup Modal */}
{result && (
  <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm z-50">
  <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md text-center">
      <h3 className="text-xl font-bold mb-2">Evaluation Result</h3>
      <div
        className={`p-4 rounded-lg mb-4 ${
          result.averageCategory === "Excellent"
            ? "bg-green-100 text-green-700"
            : result.averageCategory === "Good"
            ? "bg-blue-100 text-blue-700"
            : result.averageCategory === "Average"
            ? "bg-yellow-100 text-yellow-700"
            : result.averageCategory === "Below Average"
            ? "bg-orange-100 text-orange-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        <div className="flex justify-center mb-2">
  {[1, 2, 3, 4, 5].map((star) => {
    const score = result.averageNumericScore;
    const fill = Math.min(Math.max(score - star + 1, 0), 1) * 100; 
    // hitung persen fill bintang
    return (
      <div key={star} className="relative text-6xl">
        <span className="text-gray-300">★</span>
        <span
          className="absolute top-0 left-0 text-yellow-400 overflow-hidden"
          style={{ width: `${fill}%` }}
        >
          ★
        </span>
      </div>
    );
  })}
</div>

        <p className="text-lg font-semibold">
          {result.averageCategory} ({result.averageNumericScore.toFixed(1)})
        </p>
        <p>{result.message}</p>
      </div>
      <button
        onClick={resetForm}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Close
      </button>
    </div>
  </div>
)}

      </div>
    </div>
  );
}
