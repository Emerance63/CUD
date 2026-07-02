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

  if (!story) return <h2 className="text-center mt-10 text-gray-500">Loading...</h2>;

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{story.authorName}</h2>
        <p className="text-gray-600 leading-relaxed">{story.content}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
           Back to Stories
        </button>
      </div>
    </div>
  );
}

export default StoryDetails;
