import React from 'react'
import Header from '../../../component/Header'
import Footer from '../../../component/Footer'

// LandingPage_Tailwind_Intro.jsx
// Single-file React component using Tailwind CSS
// Usage: Put this component into a React app with Tailwind configured.

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-sky-50 text-gray-800">
            {/* Container */}
            <Header />

            {/* Hero */}
            <main className="max-w-6xl mx-auto px-6">
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12">
                    <div className="space-y-6">
                        <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">Tiệm Tạp Hoá Thời Gian — <span className="text-amber-600">Gìn giữ khoảnh khắc</span></h2>
                        <p className="text-gray-600 max-w-xl">Chúng tôi kết hợp phong cách hoài cổ và thiết kế hiện đại để mang đến một không gian lưu trữ ký ức cho cộng đồng. Bài viết, hình ảnh, câu chuyện — tất cả đều có chỗ tại đây.</p>

                        <div className="flex gap-4">
                        </div>

                        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                            <div className="p-3 bg-white rounded-lg shadow-sm">
                                <p className="text-2xl font-bold">10k+</p>
                                <p className="text-xs text-gray-500">Bài viết lưu trữ</p>
                            </div>
                            <div className="p-3 bg-white rounded-lg shadow-sm">
                                <p className="text-2xl font-bold">5+</p>
                                <p className="text-xs text-gray-500">Chuyên mục độc đáo</p>
                            </div>
                            <div className="p-3 bg-white rounded-lg shadow-sm">
                                <p className="text-2xl font-bold">99%</p>
                                <p className="text-xs text-gray-500">Người dùng hài lòng</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-gradient-to-tr from-rose-100 via-white to-sky-100">
                            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop&s=1b3f6f5b0b6e" alt="vintage shop" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section id="features" className="py-12">
                    <h3 className="text-2xl font-bold mb-6">Tính năng nổi bật</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FeatureCard title="Lưu trữ an toàn" desc="Bảo vệ dữ liệu với cơ chế backup và phân quyền." icon={<ShieldIcon />} />
                        <FeatureCard title="Tìm kiếm thông minh" desc="Gắn tag và tìm theo thời gian, danh mục, từ khoá." icon={<SearchIcon />} />
                        <FeatureCard title="Giao diện hoài cổ" desc="Theme retro, tùy chỉnh ánh sáng và font chữ." icon={<PaletteIcon />} />
                    </div>
                </section>

                {/* About */}
                <section id="about" className="py-12 bg-white rounded-xl p-6 shadow-sm">
                    <div className="md:flex gap-6 items-center">
                        <div className="md:w-1/2">
                            <h4 className="text-xl font-bold">Về Tiệm Tạp Hoá Thời Gian</h4>
                            <p className="text-gray-600 mt-4">Chúng tôi bắt đầu với niềm tin rằng mọi câu chuyện đều xứng đáng được kể. Từ những mẩu chuyện đời thường đến sự kiện lịch sử, mọi thứ đều được lưu trữ cẩn thận và chia sẻ với cộng đồng.</p>
                            <ul className="mt-4 space-y-2 text-gray-600">
                                <li>• Hỗ trợ đa nền tảng</li>
                                <li>• Lọc bài viết theo danh mục và thời gian</li>
                                <li>• Tính năng đánh dấu và lưu trữ cá nhân</li>
                            </ul>
                        </div>
                        <div className="md:w-1/2 mt-4 md:mt-0 flex justify-center">
                            <div className="w-64 h-40 bg-amber-50 rounded-lg shadow-inner flex items-center justify-center border">
                                <p className="text-sm text-amber-700">Hãy để mỗi kỷ niệm có một chỗ để về.</p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />

        </div>
    )
}


/* ---------- Small subcomponents ---------- */

function FeatureCard({ title, desc, icon }) {
    return (
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <div className="w-12 h-12 rounded-md bg-amber-50 flex items-center justify-center mb-4">{icon}</div>
            <h5 className="font-semibold mb-2">{title}</h5>
            <p className="text-sm text-gray-500">{desc}</p>
        </div>
    )
}

function ProfileCard({ name, role, img }) {
    return (
        <div className="p-4 bg-white rounded-xl shadow flex flex-col items-center text-center">
            <img src={img} alt={name} className="w-24 h-24 rounded-full object-cover mb-3" />
            <h6 className="font-semibold">{name}</h6>
            <p className="text-sm text-gray-500">{role}</p>
        </div>
    )
}

/* ---------- Simple SVG icons ---------- */
function ShieldIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function SearchIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M21 21l-4.35-4.35" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="11" cy="11" r="6" stroke="#06B6D4" strokeWidth="1.5" />
        </svg>
    )
}

function PaletteIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M12 3C7 3 4 6 4 11s4 7 8 9c3-.5 6-2 6-6s-3-10-6-11z" stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}
