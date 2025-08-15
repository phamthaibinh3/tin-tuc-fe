import React, { useState, useEffect } from 'react'
import MarkdownIt from 'markdown-it'
import MdEditor from 'react-markdown-editor-lite'
import 'react-markdown-editor-lite/lib/index.css'
import './CreatePost.scss'
import { HeaderAdmin } from '../HeaderAdmin'
import Sidebar from '../Sidebar'
import { createPost, getAllCodeService, uploadImage } from '../../../services/userService'
import { marked } from 'marked';
import { toast } from 'react-toastify'

const mdParser = new MarkdownIt()

const CreatePost = () => {
    const [title, setTitle] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [imageUrl, setImageUrl] = useState("");
    const [imagePreview, setImagePreview] = useState('')
    const [contentMarkdown, setContentMarkdown] = useState('')
    const [categoryList, setCategoryList] = useState([])

    useEffect(() => {
        const fetchCategory = async () => {
            let res = await getAllCodeService('CHUYENMUC')
            if (res && res.errCode === 0) {
                setCategoryList(res.data)
            }
        }
        fetchCategory()
    }, [])

    const handleEditorChange = ({ text }) => {
        setContentMarkdown(text)
    }

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        try {
            const res = await uploadImage(formData);
            console.log("check res upload:", res);
            if (res?.imageUrl) {
                setImageUrl(res.imageUrl);
                setImagePreview(res.imageUrl);
                toast.success("Tải ảnh thành công");
            } else {
                toast.error("Không nhận được đường dẫn ảnh");
            }
        } catch (error) {
            toast.error("Tải ảnh thất bại");
            console.error("Upload Error:", error);
        }
    };

    const handleCreatePost = async () => {
        const userInfoString = localStorage.getItem('userInfo');
        const userInfo = userInfoString ? JSON.parse(userInfoString) : null;
        const htmlContent = marked(contentMarkdown);
        let res = await createPost({
            title: title,
            contentMarkdown: contentMarkdown,
            contentHTML: htmlContent,
            categoryId: categoryId,
            authorId: userInfo.id,
            image: imageUrl
        })
        if (res && res.errCode === 0) {
            toast.success('Tạo bài viết thành công')
            setTitle('')
            setCategoryId('')
            setContentMarkdown('')
            setImageUrl('')
            setImagePreview('')
        } else {
            toast.error(res.errMessage)
        }
    }

    console.log('check image: ', imageUrl);


    return (
        <div className="admin-container">
            <HeaderAdmin />
            <div className="admin-body flex">
                <Sidebar />
                <div className="create-post p-8 w-full">
                    <h2 className="page-title">📄 Tạo bài viết mới</h2>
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
                                {categoryList && categoryList.length > 0 && categoryList.map((item, index) => (
                                    <option key={index} value={item.keyMap}>
                                        {item.valueVi}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Chọn ảnh bìa</label>
                            <div className="upload-wrapper">
                                <label htmlFor="upload-image" className="upload-btn">
                                    📸 Chọn ảnh bìa
                                </label>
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
                                        style={{ width: 200, marginTop: 10 }}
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
                                onClick={handleCreatePost}
                            >
                                💾 Lưu bài viết
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CreatePost
