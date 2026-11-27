import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReelFeed from '../../components/ReelFeed';

const Home = () => {
  const [videos, setVideos] = useState([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    axios
     .get(`${import.meta.env.VITE_API_URL}/api/food`, { withCredentials: true })
      .then((response) => {
        setVideos(response.data.foodItems || []);
      })
      .catch((err) => {
        console.error('Fetch food error:', err);
      });
  }, []);

  /* ================= LIKE ================= */
  const handleLike = async (item) => {
    try {
      const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/food/like`,
        { foodId: item._id },
        { withCredentials: true }
      );

      setVideos((prev) =>
        prev.map((v) =>
          v._id === item._id
            ? { ...v, likeCount: response.data.like ? v.likeCount + 1 : Math.max(0, v.likeCount - 1) }
            : v
        )
      );
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  /* ================= SAVE ================= */
  const handleSave = async (item) => {
    try {
      const response = await axios.post(
     `${import.meta.env.VITE_API_URL}/api/food/save`,
        { foodId: item._id },
        { withCredentials: true }
      );

      setVideos((prev) =>
        prev.map((v) =>
          v._id === item._id
            ? { ...v, savesCount: response.data.save ? v.savesCount + 1 : Math.max(0, v.savesCount - 1), isSaved: !v.isSaved }
            : v
        )
      );
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  return (
    <ReelFeed
      items={videos}
      onLike={handleLike}
      onSave={handleSave}
      emptyMessage="No videos available."
    />
  );
};

export default Home;
