import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStories, deleteStory } from "../services/storyService";
import { useAuth } from "../context/AuthContext";

function StoryList() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => { loadStories(); }, []);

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

  if (loading) return (
    <div className="flex justify-center items-center mt-20">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">All Stories</h2>
        {isAuthenticated && (
          <button onClick={() => navigate("/add-story")}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 text-sm w-full sm:w-auto">
            + Add Story
          </button>
        )}
      </div>

      {stories.length === 0 && (
        <p className="text-gray-500 text-center mt-10">No stories yet. Be the first to add one!</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stories.map((story) => (
          <div key={story.id} className="bg-white rounded-xl shadow p-5 border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{story.authorName}</h3>
              <p className="text-gray-600 mt-2 text-sm line-clamp-4">{story.content}</p>
            </div>
            {isAuthenticated && (
              <div className="flex gap-2 mt-4">
                <button onClick={() => navigate(`/edit-story/${story.id}`)}
                  className="flex-1 bg-blue-500 text-white py-1.5 rounded-lg hover:bg-blue-600 text-sm font-medium">
                  Edit
                </button>
                <button onClick={() => handleDelete(story.id)}
                  className="flex-1 bg-red-500 text-white py-1.5 rounded-lg hover:bg-red-600 text-sm font-medium">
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
