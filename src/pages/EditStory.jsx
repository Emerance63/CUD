import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById, updateStory } from "../services/storyService";

function EditStory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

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
    setLoading(true);
    try {
      await updateStory(id, { authorName, content });
      navigate("/");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6 sm:p-8 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Story</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Author Name
            <input value={authorName} onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Author Name" required
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Story Content
            <textarea value={content} onChange={(e) => setContent(e.target.value)}
              placeholder="Story Content" required rows={6}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full resize-none" />
          </label>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button type="button" onClick={() => navigate("/")}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 font-medium">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold disabled:opacity-50">
              {loading ? "Updating..." : "Update Story"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditStory;
