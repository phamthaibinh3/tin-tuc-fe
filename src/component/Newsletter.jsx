import React, { useState } from 'react'
import './Newsletter.scss'
import { sendEmail } from '../services/userService'
import { toast } from 'react-toastify'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  let handleSendEmail = async () => {
    let res = await sendEmail({
      email: email
    })
    console.log(res);
    if (res && res.errCode === 0) {
      toast.success('Bạn đã đăng ký thành công')
    } else {
      toast.error('Gửi đăng ký không thành công')
    }
  }

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter__content">
          <h3>Đăng ký nhận tin tức</h3>
          <p>Nhận những tin tức mới nhất và quan trọng nhất qua email của bạn</p>

          {isSubscribed ? (
            <div className="newsletter__success">
              ✅ Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi tin tức mới nhất đến email của bạn.
            </div>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Nhập email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter__input"
              />
              <button type="submit" className="newsletter__button" onClick={() => handleSendEmail()}>
                Đăng ký
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Newsletter
