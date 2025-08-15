import axios from "./axiosClient";

export const getAllUser = () => {
  return axios.get('/api/getAllUser');
}

export const login = (userEmail, userPassword) => {
  return axios.post('/api/login', { email: userEmail, password: userPassword })
}

export const createUser = (data) => {
  return axios.post('/api/create-new-user', data)
}

export const getAllCodeService = (inputType) => {
  return axios.get(`/api/allcode?type=${inputType}`)
}

export const deleteUser = (inputId) => {
  return axios.post(`/api/deleteUser?id=${inputId}`)
}

export const editUser = (data) => {
  return axios.post(`/api/edit-user`, data)
}

// export const getPost = () => {
//     return axios.get(`/api/get-post`)
// }

// export const createPost = (data) => {
//     return axios.post('/api/create-post', data)
// }

export const browsePost = (data) => {
  return axios.post(`/api/browse-article`, data)
}

export const rejectPost = (data) => {
  return axios.post(`/api/reject-acticle`, data)
}

export const getDetailPostService = (id) => {
  return axios.get(`/api/get-detail-post-by-id?id=${id}`)
}

export const getAuthorDetailPosted = (data) => {
  return axios.post(`/api/get-author-post-by-id`, data)
}

export const editPost = (data) => {
  return axios.post('/api/edit-post', data)
}

export const getBrowsePost = (id) => {
  return axios.get(`/api/browse-post?id=${id}`)
}

export const getPostLimitService = (id) => {
  return axios.get(`/api/get-post-limit`)
}


//
export const uploadImage = (formData) => {
  return axios.post("/api/upload-image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const createPost = (data) => {
  return axios.post("/api/create-post", data);
};

export const getPost = () => {
  return axios.get("/api/get-post");
};

export const registUser = (data) => {
  return axios.post(`/api/register-user`, data)
}

export const getComment = async (postId) => {
  try {
    const res = await axios.get(`/api/get-comment`, {
      params: { postId },
    });
    return res;
  } catch (error) {
    console.error("Lỗi khi lấy bình luận:", error);
    return null;
  }
};

export const createComment = (data) => {
  return axios.post(`/api/create-comment`, data)
}

export const deleteComment = (id) => {
  return axios.post(`/api/delete-comment`, id)
}

export const updateComment = (data) => {
  return axios.post(`/api/update-comment`, data)
}

export const getPostCategory = (data) => {
  return axios.post(`/api/get-post-category`,data)
}

export const getPostsByCategory = (id) => {
  return axios.get(`/api/get-post-by-category?categoryId=${id}`);
};

export const getViewPostLimit = () => {
  return axios.get('/api/get-view-limit')
}

export const sendEmail = (data) => {
  return axios.post('/api/send-remedy',data)
}