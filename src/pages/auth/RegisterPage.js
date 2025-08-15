import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { getAllCodeService, registUser } from '../../services/userService';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        genderCode: 'M',
    });
    const navigate = useNavigate()
    const [listGender, setListGender] = useState([])

    useEffect(() => {
        fetchGender();
    }, [])

    const fetchGender = async () => {
        let res = await getAllCodeService('GIOITINH')
        if (res?.errCode === 0) {
            setListGender(res.data)
        }
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        let res = await registUser({
            username: form.username,
            email: form.email,
            password: form.password,
            genderCode: form.genderCode,
        });
        console.log('check res: ',res);
        
        if(res && res.errCode === 0){
            toast.success('Bạn đã đăng ký thành công')
            navigate('/login')
        }else{
            toast.error(res.Message)
        }
    };

    console.log('check state: ',form);
    

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex items-center justify-center px-4">
            <motion.div
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Tạo Tài Khoản Mới</h2>
                <form  className="space-y-4">
                    <div className="flex gap-3 items-center mb-4">
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Họ và tên"
                            className="w-3/4 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                        <select
                            name="genderCode"
                            value={form.genderCode}
                            onChange={handleChange}
                            className="w-1/4 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            {listGender && listGender.length &&
                                listGender.map((item, index) => {
                                    return (
                                        <option key={index} value={item.keyMap}>{item.valueVi}</option>
                                    )
                                })
                            }

                        </select>

                    </div>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Mật khẩu"
                        className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Mật khẩu"
                        className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition"
                        onClick={() => handleSubmit()}
                    >
                        Đăng ký
                    </button>
                </form>
                <p className="text-center text-gray-500 text-sm mt-6">Đã có tài khoản? <a href="/login" className="text-blue-500 hover:underline">Đăng nhập</a></p>
            </motion.div>
        </div>
    );
}