import React, { useEffect, useState } from 'react'
import { Modal, Button, Form } from 'react-bootstrap'
import { editUser, getAllCodeService } from '../../services/userService'
import { toast } from 'react-toastify'

const ModalEditUser = (props) => {
  const { isOpenModalEditUser, toogleUserModal, userEdit, loadTable } = props

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    genderCode: 'M',
    roleCode: 'USER',
  })

  const [listGender, setListGender] = useState([])
  const [listRole, setListRole] = useState([])

  // Fetch gender và role code
  useEffect(() => {
    const fetchAllCodes = async () => {
      try {
        const resGender = await getAllCodeService('GIOITINH')
        if (resGender && resGender.errCode === 0) {
          setListGender(resGender.data)
        }

        const resRole = await getAllCodeService('VAITRO')
        if (resRole && resRole.errCode === 0) {
          setListRole(resRole.data)
        }
      } catch (error) {
        console.log('Fetch all codes error:', error)
      }
    }

    fetchAllCodes()
  }, [])

  // Khi props.userEdit thay đổi → set lại formData
  useEffect(() => {
    if (userEdit && userEdit.id) {
      setFormData({
        username: userEdit.username || '',
        email: userEdit.email || '',
        password: '',
        genderCode: userEdit.genderCode || 'M',
        roleCode: userEdit.roleCode || 'USER',
      })
    }
  }, [userEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async () => {
    if (!formData.username) {
      alert('Vui lòng nhập đầy đủ thông tin!')
      return
    }

    const res = await editUser({
      id: userEdit.id,
      username: formData.username,
      genderCode: formData.genderCode,
      roleCode: formData.roleCode,
    })

    if (res && res.errCode === 0) {
      toast.success('Sửa thành công!')
      loadTable()
      toogleUserModal()
    } else {
      toast.error(res.errMessage)
    }
  }

  console.log('check user: ',userEdit);
  

  return (
    <Modal
      show={isOpenModalEditUser}
      onHide={toogleUserModal}
      backdrop="static"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Sửa người dùng</Modal.Title>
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
              disabled
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mật khẩu</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              disabled
              placeholder="Không thể sửa mật khẩu tại đây"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Giới tính</Form.Label>
            <Form.Select
              name="genderCode"
              value={formData.genderCode}
              onChange={handleChange}
            >
              {listGender &&
                listGender.map((item) => (
                  <option value={item.keyMap} key={item.keyMap}>
                    {item.valueVi}
                  </option>
                ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Quyền</Form.Label>
            <Form.Select
              name="roleCode"
              value={formData.roleCode}
              onChange={handleChange}
            >
              {listRole &&
                listRole.map((item) => (
                  <option value={item.keyMap} key={item.keyMap}>
                    {item.valueVi}
                  </option>
                ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={toogleUserModal}>
          Đóng
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Xác nhận
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default ModalEditUser
