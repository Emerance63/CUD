import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStory } from "../services/storyService";

function AddStory() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createStory({ authorName, content });
      alert("Story Created!");
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Story</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Author Name"
          required
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your story..."
          required
          rows={6}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
        >
          Save Story
        </button>
      </form>
    </div>
  );
}

export default AddStory;
