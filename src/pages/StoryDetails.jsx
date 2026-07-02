import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById } from "../services/storyService";

function StoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getStoryById(id);
        setStory(data);
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, [id]);

  if (!story) return (
    <div className="flex justify-center items-center mt-20">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6 sm:p-8 border border-gray-100">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">{story.authorName}</h2>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{story.content}</p>
        <button onClick={() => navigate("/")}
          className="mt-8 w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium">
          ← Back to Stories
        </button>
      </div>
    </div>
  );
}

export default StoryDetails;
