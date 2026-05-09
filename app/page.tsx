'use client'
import { useEffect, useState } from 'react'
export default function HerbalTeaLandingPage() {
  const [timeLeft, setTimeLeft] = useState({
  hours: 23,
  minutes: 59,
  seconds: 59,
})

 useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      let { hours, minutes, seconds } = prev

      if (seconds > 0) {
        seconds--
      } else {
        if (minutes > 0) {
          minutes--
          seconds = 59
        } else {
          if (hours > 0) {
            hours--
            minutes = 59
            seconds = 59
          }
        }
      }

      return { hours, minutes, seconds }
    })
  }, 1000)

  return () => clearInterval(timer)
}, [])

  return (
    <div className="min-h-screen bg-[#f5f2ea] text-gray-800 overflow-x-hidden scroll-smooth">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] to-[#f5f2ea]">
        <div className="absolute inset-0 bg-gradient-to-b from-green-100 to-transparent opacity-60"></div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-green-200 text-sm font-medium mb-5">
                Trà thảo dược thiên nhiên
              </div>

              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                Uống trà sạch
                <span className="block text-green-700">Sống nhẹ mỗi ngày</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Trà thảo dược tuyển chọn từ nguyên liệu tự nhiên.
                Hương vị dễ uống, phù hợp sử dụng hằng ngày.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-7 py-4 rounded-2xl bg-green-700 text-white font-semibold shadow-lg hover:scale-105 transition">
                  Đặt hàng ngay
                </button>

                <button className="px-7 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-100 transition">
                  Xem sản phẩm
                </button>
              </div>
            </div>

            <div className="relative mt-8 md:mt-0">
              <div className="bg-white rounded-[32px] p-6 shadow-2xl rotate-2">
                <img
                  src="TX004.jpeg"
                  alt="Herbal Tea"
                  className="rounded-[24px] w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Vì sao khách hàng chọn chúng tôi?
          </h2>
          <p className="text-gray-600 text-lg">
            Nguyên liệu thiên nhiên – dễ uống – phù hợp nhịp sống hiện đại.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Tiêu Chuẩn Chất Lượng',
              text: 'Chứng chỉ An Toàn Thực Phẩm ISO22000:2018,Đã đăng ký với FDA Hoa Kỳ.'
            },
            {
              title: 'Nguyên liệu tự nhiên',
              text: 'Tuyển chọn nguyên liệu thảo mộc tự nhiên, hương vị hài hòa dễ dùng.'
            },
            {
              title: 'Đóng gói tiện lợi',
              text: 'Dễ pha, dễ mang theo, phù hợp dân văn phòng.'
            },
            {
              title: 'Hương vị dễ uống',
              text: 'Vị thanh nhẹ, phù hợp thưởng thức mỗi ngày.'
            }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-1 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-2xl mb-5">
                🍃
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="bg-white py-16 md:py-20 rounded-t-[40px]">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-4xl font-bold mb-4">
              Sản phẩm nổi bật
            </h2>
            <p className="text-gray-600 text-lg">
              Các dòng trà thảo mộc phù hợp nhiều nhu cầu sử dụng khác nhau.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
  {[
              {
                name: 'Trà Lá Sen Lục Vị',
                desc: 'là sự kết hợp từ các thảo mộc tự nhiên, hỗ trợ thanh lọc cơ thể, giúp cơ thể nhẹ nhàng và hỗ trợ kiểm soát chế độ ăn uống lành mạnh. Hương vị thanh nhẹ dễ uống, phù hợp cho người muốn duy trì vóc dáng và lối sống lành mạnh mỗi ngày.',
                price: '149.000đ',
                image: '/TX003.jpeg',
              },
              {
                name: 'Trà Lạc Tiên Tâm Sen',
                desc: 'Hương thơm dịu nhẹ,hỗ trợ thư giãn tinh thần và tạo cảm giác thoải mái, mang lại cảm giác thư giãn và dễ chịu sau ngày dài căng thẳng, thích hợp thưởng trà buổi tối hoặc những lúc cần nghỉ ngơi và cân bằng nhịp sinh hoạt hằng ngày.',
                price: '149.000đ',
                image: '/TX001.jpeg',
              },
              {
                name: 'Trà Cà Gai Leo',
                desc: 'Hương vị thảo mộc mộc mạc dễ dùng, hỗ trợ duy trì chức năng gan, tăng cương sức khỏe, phù hợp cho người, hay uống rượu bia, thức đêm hoặc quan tâm đến lối sống lành mạnh và chăm sóc sức khỏe mỗi ngày.',
                price: '149.000đ',
                image: '/TX002.jpeg',
              },
            ].map((product, index) => (
    <div
      key={index}
      className="rounded-[32px] overflow-hidden bg-[#faf9f6] shadow-2xl"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-[260px] object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-3">
          {product.name}
        </h3>

        <p className="text-gray-600 mb-4">
          {product.desc}
        </p>

        <p className="text-xl font-bold text-[#6b7a4b]">
          {product.price}
        </p>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <div className="bg-gradient-to-r from-green-700 to-green-900 rounded-[36px] p-8 md:p-12 text-white shadow-2xl text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-white/20 mb-5 text-sm font-semibold">
            FLASH SALE HÔM NAY
          </div>

          <h2 className="text-3xl md:text-5xl font-black mb-5">
            Giảm giá đến 30%
          </h2>

          <p className="text-lg opacity-90 mb-8">
            Ưu đãi dành cho khách đặt hàng trong hôm nay.
          </p>

          <div className="flex justify-center gap-3 md:gap-5 mb-8">
            {[
  String(timeLeft.hours).padStart(2, '0'),
  String(timeLeft.minutes).padStart(2, '0'),
  String(timeLeft.seconds).padStart(2, '0'),
].map((item, index) => (
              <div
                key={index}
                className="w-20 h-20 md:w-28 md:h-28 rounded-3xl bg-white text-green-800 flex flex-col items-center justify-center shadow-xl"
              >
                <div className="text-3xl md:text-5xl font-black">
                  {item}
                </div>
                <div className="text-xs md:text-sm font-medium mt-1">
                  {index === 0 ? 'Giờ' : index === 1 ? 'Phút' : 'Giây'}
                </div>
              </div>
            ))}
          </div>

          <button className="px-8 py-4 rounded-2xl bg-white text-green-800 font-bold text-lg hover:scale-105 transition">
            Mua ngay
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Khách hàng nói gì?
          </h2>
          <p className="text-gray-600 text-lg">
            Phản hồi thực tế từ người dùng.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            'Uống dễ chịu, thơm tự nhiên, mình dùng thay nước ngọt mỗi ngày.',
            'Đóng gói đẹp, hợp làm quà biếu hoặc bán online rất ổn.',
            'Pha nhanh tiện lợi, khách bên mình phản hồi khá tốt.'
          ].map((text, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <div className="text-4xl mb-4">⭐</div>

              <p className="text-gray-700 leading-relaxed mb-5">
                {text}
              </p>

              <div className="font-semibold">
                Khách hàng #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 md:px-6 pb-20">
        <div className="max-w-5xl mx-auto bg-green-700 rounded-[40px] p-12 text-white text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bắt đầu xây dựng thương hiệu trà của bạn
          </h2>

          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tạo dấu ấn riêng với các dòng trà thảo dược thiên nhiên.
            Bán online, livestream, TikTok Shop hoặc làm thương hiệu cá nhân.
          </p>

          <button className="px-8 py-4 rounded-2xl bg-white text-green-700 font-bold text-lg hover:scale-105 transition shadow-xl">
            Đặt hàng ngay
          </button>
        </div>
      </section>

      {/* Order Form */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 pb-20">
        <div className="bg-white rounded-[36px] shadow-2xl p-6 md:p-10 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Đặt hàng nhanh
            </h2>
            <p className="text-gray-600 text-lg">
              Điền thông tin để được tư vấn và xác nhận đơn hàng.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Họ và tên"
              className="h-14 rounded-2xl border border-gray-200 px-5 outline-none focus:border-green-700"
            />

            <input
              type="text"
              placeholder="Số điện thoại"
              className="h-14 rounded-2xl border border-gray-200 px-5 outline-none focus:border-green-700"
            />
          </div>

          <textarea
            placeholder="Địa chỉ nhận hàng"
            className="w-full mt-5 rounded-2xl border border-gray-200 p-5 h-32 outline-none focus:border-green-700"
          />

          <button className="w-full mt-6 h-14 rounded-2xl bg-green-700 text-white font-bold text-lg hover:scale-[1.01] transition shadow-xl">
            Xác nhận đặt hàng
          </button>
        </div>
      </section>

      {/* Floating Buttons */}
      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-4">
        <a
          href="https://zalo.me/0355501352"
          className="w-16 h-16 rounded-full bg-[#0068FF] text-white shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition"
        >
          💬
        </a>

        <a
          href="https://www.facebook.com/61575361817829"
          className="w-16 h-16 rounded-full bg-[#0084FF] text-white shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition"
        >
          ✉️
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10 text-center text-gray-500">
        <p>© 2026 Herbal Tea Brand. All rights reserved.</p>
      </footer>
    </div>
  )
}
