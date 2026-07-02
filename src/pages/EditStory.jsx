import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById, updateStory } from "../services/storyService";

function EditStory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const story = await getStoryById(id);
        setAuthorName(story.authorName);
        setContent(story.content);
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStory(id, { authorName, content });
      alert("Story Updated!");
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Story</h2>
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
          placeholder="Story Content"
          required
          rows={6}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-green-600 text-white py-2 rounded hover:bg-green-700 font-semibold"
        >
          Update Story
        </button>
      </form>
    </div>
  );
}

export default EditStory;
