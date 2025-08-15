import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPost } from "../services/userService";

const NewsList = () => {
  const [listPost, setListPost] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    let res = await getPost();
    if (res?.errCode === 0) {
      setListPost(res.data);
    }
  };

  const handleDeltailPost = (post) => {
    navigate(`/system/post-detail/${post}`);
  }

  return (
    <div className="flex flex-col gap-4">
      {listPost.map((item) => (
        <div onClick={() => handleDeltailPost(item.id)} key={item.id} className="flex items-start gap-3 cursor-pointer">
          <img
            src={item.image}
            alt={item.title}
            className="w-20 h-14 object-cover rounded-md"
          />
          <div>
            <h4 className="text-sm font-medium hover:text-cyan-600">
              {item.title}
            </h4>
            <div className="text-xs text-gray-400 mt-1">
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsList;
