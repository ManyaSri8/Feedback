import React, { useState } from "react";

const Feedback = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    workedWell: [],
    comments: "",
    recommend: "",
    rating: 0,
    pace: 5,
    agree: false,
  });

  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name === "workedWell") {
      setForm((prev) => ({
        ...prev,
        workedWell: checked
          ? [...prev.workedWell, value]
          : prev.workedWell.filter((w) => w !== value),
      }));
    } else if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRating = (val) => setForm({ ...form, rating: val });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.agree) {
      alert("Please agree to share feedback!");
      return;
    }

    const timestamp = new Date().toLocaleString();
    setSubmissions([...submissions, { ...form, submittedAt: timestamp }]);
    setForm({
      name: "",
      email: "",
      course: "",
      workedWell: [],
      comments: "",
      recommend: "",
      rating: 0,
      pace: 5,
      agree: false,
    });
  };

  const courses = ["DBMS", "Operating Systems", "DSA", "AI", "Networks"];

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-slate-900 to-indigo-900 text-white p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-3xl"
      >
        <h2 className="text-2xl font-bold text-teal-300 text-center mb-6">
          Student Course Feedback
        </h2>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="p-2 rounded bg-slate-700 text-white"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="p-2 rounded bg-slate-700 text-white"
          />
          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            className="p-2 rounded bg-slate-700 text-white"
          >
            <option value="">Select a course</option>
            {courses.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* What worked well */}
        <p className="font-semibold mb-2 text-center">What worked well?</p>
        <div className="flex flex-wrap gap-4 justify-center mb-4">
          {["Lectures", "Labs", "Assignments", "Projects", "Others"].map(
            (item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  name="workedWell"
                  value={item}
                  checked={form.workedWell.includes(item)}
                  onChange={handleChange}
                  className="mr-1"
                />
                {item}
              </label>
            )
          )}
        </div>

        <textarea
          name="comments"
          value={form.comments}
          onChange={handleChange}
          placeholder="Comments (min 50 chars)"
          rows="3"
          className="w-full p-2 mb-4 rounded bg-slate-700 text-white"
        ></textarea>

        {/* Recommendation and Rating */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-4">
          <div>
            <p>Would you recommend this course?</p>
            <label className="mr-3">
              <input
                type="radio"
                name="recommend"
                value="Yes"
                checked={form.recommend === "Yes"}
                onChange={handleChange}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="recommend"
                value="No"
                checked={form.recommend === "No"}
                onChange={handleChange}
              />{" "}
              No
            </label>
          </div>

          <div>
            <p>Overall Rating:</p>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-2xl cursor-pointer ${
                    form.rating >= star ? "text-yellow-400" : "text-gray-500"
                  }`}
                  onClick={() => handleRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div>
            <p>Pace: {form.pace}</p>
            <input
              type="range"
              name="pace"
              min="1"
              max="10"
              value={form.pace}
              onChange={handleChange}
              className="w-full accent-teal-400"
            />
          </div>
        </div>

        {/* Agreement */}
        <label className="block mb-4">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            className="mr-2"
          />
          I agree to share this feedback
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded disabled:bg-gray-500"
          disabled={!form.agree}
        >
          SUBMIT
        </button>
      </form>

      {/* Submissions Table */}
      {submissions.length > 0 && (
        <div className="w-full max-w-3xl mt-8">
          <h3 className="text-xl font-semibold text-teal-300 mb-3 text-center">
            Recent Submissions
          </h3>
          <table className="w-full border-collapse">
            <thead className="bg-cyan-600 text-black font-bold">
              <tr>
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Course</th>
                <th className="p-2">Rating</th>
                <th className="p-2">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s, idx) => (
                <tr
                  key={idx}
                  className="odd:bg-slate-700 even:bg-slate-600 text-center"
                >
                  <td className="p-2">{s.name}</td>
                  <td className="p-2">{s.email}</td>
                  <td className="p-2">{s.course}</td>
                  <td className="p-2">{s.rating}</td>
                  <td className="p-2">{s.submittedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Feedback;
