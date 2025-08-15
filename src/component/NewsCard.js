import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPostLimitService } from "../services/userService";

const NewsCard = () => {
  const [listPost, setListPost] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    fetchTopPosts();
  }, []);

  const fetchTopPosts = async () => {
    try {
      const res = await getPostLimitService(4);
      if (res?.errCode === 0) {
        setListPost(res.data);
      }
    } catch (error) {
      console.error("Lỗi khi lấy danh sách bài viết:", error);
    }
  };

  const handleDeltailPost = (post) => {
    navigate(`/system/post-detail/${post}`);
  }

  if (!listPost.length) {
    return <div className="text-center">Đang tải bài viết...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Bài viết nổi bật */}
      <div onClick={() => handleDeltailPost(listPost[0].id)} className="rounded-lg overflow-hidden shadow-md">
        <div className="h-[350px] overflow-hidden">
          <img
            src={listPost[0].image}
            alt={listPost[0].title}
            className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
          />
        </div>
        <div className="p-4 bg-white">
          <h2 className="text-2xl font-bold leading-snug hover:text-cyan-600">
            {listPost[0].title}
          </h2>
          <div className="text-sm text-gray-500 mt-2">
            {new Date(listPost[0].createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Các bài viết nhỏ */}
      <div className="grid grid-cols-1 gap-4">
        {listPost.slice(1).map((item) => (
          <div onClick={() => handleDeltailPost(item.id)} key={item.id} className="flex gap-4 border-b pb-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="text-base font-medium hover:text-cyan-600">
                {item.title}
              </h3>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(item.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsCard;
