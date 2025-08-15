import React, { useEffect, useState } from 'react'
import './PostBrowse.scss'
import { HeaderAdmin } from '../HeaderAdmin'
import Sidebar from '../Sidebar'
import { browsePost, deleteUser, getAllUser, getBrowsePost, getPost, rejectPost } from '../../../services/userService'
import ModalAddUser from '../ModalAddUser'
import { toast } from 'react-toastify'
import ModalEditUser from '../ModaleEditUser'
import { useNavigate } from 'react-router-dom'

export const PostBrowse = () => {
    const [listPost, setListPost] = useState('')
    const navigate = useNavigate()
    useEffect(() => {
        loadTable()
    }, [])

    const loadTable = async () => {
        let userInfoString = localStorage.getItem('userInfo')
        let userInfo = userInfoString ? JSON.parse(userInfoString) : null
        let res = await getBrowsePost(userInfo.id)
        console.log('check res: ',res);
        
        if (res && res.errCode === 0) {
            setListPost(res.data)
        }
    }

    const handleDeltailPost = (item) => {
        navigate(`/system/post-detail/${item.id}`);
    }

    return (
        <div className="admin-container">
            <HeaderAdmin />
            <div className="admin-body flex">
                <Sidebar />
                <div className="table-container p-6 w-full">
                    

                    <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left border-b">STT</th>
                                <th className="p-3 text-left border-b">Tiêu đề</th>
                                <th className="p-3 text-left border-b">Trạng thái</th>
                                <th className="p-3 text-left border-b">Thể loại</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listPost && listPost.length > 0 ? (
                                listPost.map((item, index) => (

                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="p-3 border-b">{index + 1}</td>
                                        <td className="p-3 border-b cursor-pointer" onClick={() => handleDeltailPost(item)}>{item.title}</td>
                                        <td className="p-3 border-b">
                                            <span className={
                                                item.statusCode === 'S1' ? 'text-yellow-600 font-semibold'
                                                    : item.statusCode === 'S2' ? 'text-green-600 font-semibold'
                                                        : item.statusCode === 'S3' ? 'text-red-700 font-semibold'
                                                            : 'text-gray-600'
                                            }>
                                                {item.statusCode === 'S1' ? 'Đang chờ duyệt'
                                                    : item.statusCode === 'S2' ? 'Đã duyệt'
                                                        : item.statusCode === 'S3' ? 'Đã từ chối'
                                                            : 'Không xác định'}
                                            </span>
                                        </td>
                                        <td className="p-3 border-b">{item.categoryId}</td>
                                        
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-4 text-center text-gray-500">
                                        Không có bài đăng
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
