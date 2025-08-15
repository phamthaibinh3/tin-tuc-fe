import React, { useState, useEffect } from 'react'
import MarkdownIt from 'markdown-it'
import MdEditor from 'react-markdown-editor-lite'
import 'react-markdown-editor-lite/lib/index.css'
import './EditPost.scss'
import { HeaderAdmin } from '../HeaderAdmin'
import Sidebar from '../Sidebar'
import { editPost, getDetailPostService, getAllCodeService, uploadImage } from '../../../services/userService'
import { marked } from 'marked'
import { toast } from 'react-toastify'
import { useParams, useNavigate } from 'react-router-dom'

const mdParser = new MarkdownIt()

const EditPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [contentMarkdown, setContentMarkdown] = useState('')
  const [categoryList, setCategoryList] = useState([])
  const [image, setImage] = useState('')
  const [imagePreview, setImagePreview] = useState('')

  useEffect(() => {
    fetchCategory()
    loadPostDetail()
  }, [])

  const fetchCategory = async () => {
    let res = await getAllCodeService('CHUYENMUC')
    if (res && res.errCode === 0) {
      setCategoryList(res.data)
    }
  }

  const loadPostDetail = async () => {
    try {
      let res = await getDetailPostService(id);
      if (res && res.errCode === 0) {
        const data = res.data;
        setTitle(data.title);
        setCategoryId(data.categoryId);
        setContentMarkdown(data.contentMarkdown);

        setImagePreview(data.image);
      }
    } catch (error) {
      console.error('Failed to load post detail:', error);
    }
  }

  const handleEditorChange = ({ text }) => {
    setContentMarkdown(text)
  }

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file)

    try {
      let res = await uploadImage(formData);
      if (res && res.errCode === 0) {
        setImagePreview(res.imageUrl)
        setImage(res.imageUrl)
        toast.success('Tải ảnh thành công')
      }
    } catch (e) {
      toast.error('Tải ảnh thất bại')
    }
  }

  const handleEditPost = async () => {
    if (!title || !categoryId || !contentMarkdown) {
      toast.error('Vui lòng điền đầy đủ thông tin')
      return
    }

    const htmlContent = marked(contentMarkdown)

    let res = await editPost({
      id: id,
      title: title,
      contentMarkdown: contentMarkdown,
      contentHTML: htmlContent,
      categoryId: categoryId,
      image: image
    })

    if (res && res.errCode === 0) {
      toast.success('Cập nhật bài viết thành công 🎉')
      navigate('/system/manage-post')
    } else {
      toast.error(res.errMessage)
    }
  }

  return (
    <div className="admin-container">
      <HeaderAdmin />
      <div className="admin-body flex">
        <Sidebar />
        <div className="edit-post p-8 w-full">
          <h2 className="page-title">📝 Chỉnh sửa bài viết</h2>
          <form className="form-wrapper">
            <div className="form-group">
              <label>Tiêu đề bài viết</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nhập tiêu đề..."
              />
            </div>

            <div className="form-group">
              <label>Thể loại</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                <option value="">-- Chọn thể loại --</option>
                {categoryList.map((item, index) => (
                  <option key={index} value={item.keyMap}>
                    {item.valueVi}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Ảnh bìa bài viết</label>
              <div className="upload-wrapper">
                <label htmlFor="upload-image" className="upload-btn">📸 Chọn ảnh bìa</label>
                <input
                  id="upload-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="preview-img"
                  />
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Nội dung bài viết (Markdown)</label>
              <MdEditor
                style={{ height: '400px' }}
                renderHTML={(text) => mdParser.render(text)}
                value={contentMarkdown}
                onChange={handleEditorChange}
              />
            </div>

            <div className="form-group">
              <button
                type="button"
                className="btn-save"
                onClick={handleEditPost}
              >
                💾 Lưu cập nhật
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditPost
