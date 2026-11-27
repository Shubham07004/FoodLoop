import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReelFeed from '../../components/ReelFeed';
import '../../styles/reels.css';

const Saved = () => {
  const [videos, setVideos] = useState([]);

  /* ================= FETCH SAVED ================= */
  useEffect(() => {
    axios
    .get(`${import.meta.env.VITE_API_URL}/api/food/save`, { withCredentials: true })
      .then((response) => {
        const savedFoods = (response.data.savedFoods || []).map((item) => ({
          _id: item.food._id,
          video: item.food.video,
          description: item.food.description,
          likeCount: item.food.likeCount,
          savesCount: item.food.savesCount,
          commentsCount: item.food.commentsCount,
          foodPartner: item.food.foodPartner,
        }));
        setVideos(savedFoods);
      })
      .catch((err) => {
        console.error('Fetch saved videos error:', err);
      });
  }, []);

  /* ================= REMOVE SAVED ================= */
  const handleRemoveSaved = async (item) => {
    try {
      await axios.post(
      `${import.meta.env.VITE_API_URL}/api/food/save`,
        { foodId: item._id },
        { withCredentials: true }
      );

      // Remove from Saved state only
      setVideos((prev) => prev.filter((v) => v._id !== item._id));
    } catch (err) {
      console.error('Remove saved error:', err);
    }
  };

  return (
    <ReelFeed
      items={videos}
      onSave={handleRemoveSaved} // Unsaved removes only from Saved page
      emptyMessage="No saved videos yet."
    />
  );
};

export default Saved;
