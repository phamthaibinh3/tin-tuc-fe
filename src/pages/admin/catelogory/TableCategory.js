import React, { useEffect, useState } from 'react'
import './TableCategory.scss'
import { HeaderAdmin } from '../HeaderAdmin'
import Sidebar from '../Sidebar'
import { deleteUser, getAllUser } from '../../../services/userService'
import ModalAddUser from '../ModalAddUser'
import { toast } from 'react-toastify'
import ModalEditUser from '../ModaleEditUser'

export const TableCategory = () => {
    const [listUser, setListUser] = useState('')
    const [isOpenModalUser, setIsOpenModalUser] = useState(false)
    const [isOpenModalEditUser, setIsOpenModalEditUser] = useState(false)
    const [userEdit, setUserEdit] = useState({})

    useEffect(() => {
        loadTable()
    }, [])

    const loadTable = async () => {
        let res = await getAllUser()
        if (res && res.errCode === 0) {
            setListUser(res.data)
        }
    }

    const toogleUserModal = () => {
        setIsOpenModalUser(false)
        setIsOpenModalEditUser(false)
    }

    const handleOpenModal = () => {
        setIsOpenModalUser(true)
    }

    const handleDleteUser = async (user) => {
        let res = await deleteUser(user.id)
        if (res && res.errCode === 0) {
            toast.success('Xóa người dùng thành công');
        } else {
            toast.error(res.errMessage)
        }

        loadTable()
    }

    const handleEditUser = (user) => {
        setIsOpenModalEditUser(true)
        setUserEdit(user)
    }

    return (
        <div className="admin-container">
            <HeaderAdmin />
            <div className="admin-body flex">
                <Sidebar />
                <div className="table-container p-6 w-full">
                    <div className="flex justify-end mb-4">
                        {/* <ModalAddUser
                            isOpenModalUser={isOpenModalUser}
                            toogleUserModal={toogleUserModal}
                            loadTable={loadTable}
                        /> */}
                        {/* <ModalEditUser
                            isOpenModalEditUser={isOpenModalEditUser}
                            toogleUserModal={toogleUserModal}
                            loadTable={loadTable}
                            userEdit={userEdit}
                        /> */}
                        <button
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                            onClick={handleOpenModal}
                        >
                            Thêm người dùng
                        </button>
                    </div>

                    <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left border-b">STT</th>
                                <th className="p-3 text-left border-b">Tên</th>
                                <th className="p-3 text-left border-b">Email</th>
                                <th className="p-3 text-left border-b">Giới tính</th>
                                <th className="p-3 text-left border-b">Quyền</th>
                                <th className="p-3 text-left border-b">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listUser && listUser.length > 0 ? (
                                listUser.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="p-3 border-b">{index + 1}</td>
                                        <td className="p-3 border-b">{item.username}</td>
                                        <td className="p-3 border-b">{item.email}</td>
                                        <td className="p-3 border-b">{item.genderCode}</td>
                                        <td className="p-3 border-b">{item.roleCode}</td>
                                        <td className="p-3 border-b">
                                            <div className="flex space-x-2">
                                                <button
                                                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
                                                    onClick={() => handleEditUser(item)}
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
                                                    onClick={() => handleDleteUser(item)}
                                                >
                                                    Xóa
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-4 text-center text-gray-500">
                                        Không có người dùng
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
