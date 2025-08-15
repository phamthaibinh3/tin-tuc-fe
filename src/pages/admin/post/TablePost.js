import React, { useEffect, useState } from 'react'
import './TablePost.scss'
import { HeaderAdmin } from '../HeaderAdmin'
import Sidebar from '../Sidebar'
import { browsePost, deleteUser, getAllUser, getPost, rejectPost } from '../../../services/userService'
import ModalAddUser from '../ModalAddUser'
import { toast } from 'react-toastify'
import ModalEditUser from '../ModaleEditUser'
import { useNavigate } from 'react-router-dom'

export const TablePost = () => {
    const [listPost, setListPost] = useState('')
    const [isOpenModalUser, setIsOpenModalUser] = useState(false)
    const [isOpenModalEditUser, setIsOpenModalEditUser] = useState(false)
    const [userEdit, setUserEdit] = useState({})
    const navigate = useNavigate()
    useEffect(() => {
        loadTable()
    }, [])

    const loadTable = async () => {
        let res = await getPost()
        console.log('check get post: ',res);
        
        if (res && res.errCode === 0) {
            setListPost(res.data)
        }
    }



    const handleOpenModal = () => {
        navigate('/system/create-post')
    }

    const handleOnclickReject = async (item) => {
         let res = await rejectPost({
            id: item.id
        })
        if(res && res.errCode === 0){
            toast.success('Đã duyệt thành công')
            loadTable()
        }else{
            toast.error(res.errMessage)
        }
    }

    const handleOnclickBrowse = async(item) => {
        let res = await browsePost({
            id: item.id
        })
        if(res && res.errCode === 0){
            toast.success('Đã duyệt thành công')
            loadTable()
        }else{
            toast.error(res.errMessage)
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
                    <div className="flex justify-end mb-4">

                        <button
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                            onClick={handleOpenModal}
                        >
                            Tạo bài viết
                        </button>
                    </div>

                    <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left border-b">STT</th>
                                <th className="p-3 text-left border-b">Tiêu đề</th>
                                <th className="p-3 text-left border-b">Trạng thái</th>
                                <th className="p-3 text-left border-b">Thể loại</th>
                                <th className="p-3 text-left border-b">Người đăng</th>
                                <th className="p-3 text-left border-b">Hành động</th>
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
                                        <td className="p-3 border-b">{item.author.username}</td>
                                        <td className="p-3 border-b">
                                            {item.statusCode === 'S1' ? (
                                                <div className="flex space-x-2">
                                                    <button
                                                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
                                                        onClick={() => handleOnclickBrowse(item)}
                                                    >
                                                        Duyệt
                                                    </button>
                                                    <button
                                                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
                                                        onClick={() => handleOnclickReject(item)}
                                                    >
                                                        Từ chối
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 italic">Không khả dụng</span>
                                            )}
                                        </td>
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
