import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    title: "",
    content: "",
    author: "",
  });

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/posts/${id}`
        );

        setData(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !data.title.trim() ||
      !data.content.trim() ||
      !data.author.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        `http://localhost:8080/api/posts/${id}`,
        data
      );

      console.log(response.data);

      navigate("/");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="shadow-xl rounded-lg w-[1000px] p-8">
        <h1 className="text-2xl text-center font-bold mb-8">
          Edit Post
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="text-lg">Title</label>
            <input
              value={data.title}
              name="title"
              onChange={handleChange}
              className="border border-black rounded-md p-2 w-full"
              type="text"
              placeholder="Enter Post Title"
            />
          </div>

          <div className="mb-5">
            <label className="text-lg">Content</label>
            <textarea
              value={data.content}
              name="content"
              onChange={handleChange}
              className="border border-black rounded-md p-2 w-full"
              rows="6"
              placeholder="Write your content here..."
            />
          </div>

          <div className="mb-5">
            <label className="text-lg">Author</label>
            <input
              value={data.author}
              name="author"
              onChange={handleChange}
              className="border border-black rounded-md p-2 w-full"
              type="text"
              placeholder="Your name"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white font-bold rounded-xl py-3 flex-1 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Post"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-gray-500 text-white font-bold rounded-xl py-3 flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPost;