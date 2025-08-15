import React, { useEffect, useState } from 'react'
import { Modal, Button, Form } from 'react-bootstrap'
import { createUser, getAllCodeService } from '../../services/userService'
import { toast } from 'react-toastify'

const ModalAddUser = (props) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        genderCode: 'M',
        roleCode: 'R1',
    })

    const [listGender, setListGender] = useState([])
    const [listRole, setListRole] = useState([])

    useEffect(() => {
        const fetchAllCodes = async () => {
            try {
                let resGender = await getAllCodeService('GIOITINH')
                if (resGender && resGender.errCode === 0) {
                    setListGender(resGender.data)
                }

                let resRole = await getAllCodeService('VAITRO')
                if (resRole && resRole.errCode === 0) {
                    setListRole(resRole.data)
                }
            } catch (error) {
                console.log('Fetch all codes error:', error)
            }
        }

        fetchAllCodes()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async () => {
        if (!formData.username || !formData.email || !formData.password) {
            alert('Vui lòng nhập đầy đủ thông tin!')
            return
        }
        let res = await createUser({
            username: formData.username,
            email: formData.email,
            password: formData.password,
            genderCode: formData.genderCode,
            roleCode: formData.roleCode,
        })

        if (res && res.data.errCode === 0) {
            toast.success('Thêm người dùng thành công')
            setFormData(prev => ({
                ...prev,
                username: '',
                email: '',
                password: '',
                genderCode: 'M',
                roleCode: 'R1',
            }));
        } else {
            toast.error(res.data.errMesssage)
        }
        props.loadTable();
        props.toogleUserModal();
    }

    console.log('check gioi tinh: ', listGender);


    return (
        <Modal show={props.isOpenModalUser} onHide={props.toogleUserModal} backdrop="static" centered>
            <Modal.Header closeButton>
                <Modal.Title>Thêm người dùng mới</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Tên người dùng</Form.Label>
                        <Form.Control
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Nhập tên người dùng"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Nhập email"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Mật khẩu</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Nhập mật khẩu"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Giới tính</Form.Label>
                        <Form.Select
                            name="genderCode"
                            value={formData.genderCode}
                            onChange={handleChange}
                        >
                            {listGender && listGender.length > 0 &&
                                listGender.map((item, index) => {
                                    return (
                                        <option value={item.keyMap} key={index}>{item.valueVi}</option>
                                    )
                                })
                            }
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Quyền</Form.Label>
                        <Form.Select
                            name="roleCode"
                            value={formData.roleCode}
                            onChange={handleChange}
                        >
                            {listRole && listRole.length > 0 &&
                                listRole.map((item, index) => {
                                    return (
                                        <option value={item.keyMap} key={index}>{item.valueVi}</option>
                                    )
                                })
                            }

                        </Form.Select>
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={props.toogleUserModal}>
                    Đóng
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    Thêm mới
                </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default ModalAddUser
