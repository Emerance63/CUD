import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStories, deleteStory } from "../services/storyService";
import { useAuth } from "../context/AuthContext";

function StoryList() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const data = await getStories();
      setStories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this story?")) return;
    try {
      await deleteStory(id);
      loadStories();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <h2 className="text-center mt-10 text-gray-500">Loading...</h2>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Stories</h2>
      {stories.length === 0 && (
        <p className="text-gray-500">No stories yet. Add one!</p>
      )}
      <div className="flex flex-col gap-4">
        {stories.map((story) => (
          <div key={story.id} className="bg-white rounded-xl shadow p-5 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">{story.authorName}</h3>
            <p className="text-gray-600 mt-2">{story.content}</p>
            {isAuthenticated && (
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => navigate(`/edit-story/${story.id}`)}
                  className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(story.id)}
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoryList;
