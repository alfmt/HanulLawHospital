export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/60 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
          {/* Logo & Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo.webp" alt="한울법무병원" className="w-8 h-8 rounded-full object-cover" />
              <span className="text-white font-serif font-bold">한울법무병원</span>
            </div>
            <div className="space-y-1 text-xs">
              <p>서울특별시 강남구 테헤란로 123 한울빌딩 2~5층</p>
              <p>대표: 김한울 | 사업자등록번호: 123-45-67890</p>
              <p>TEL: 02-123-4567 | FAX: 02-123-4568</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex gap-8 text-xs">
            <div>
              <h4 className="text-white font-medium mb-3">진료안내</h4>
              <ul className="space-y-1.5">
                <li><a href="#departments" className="hover:text-gold transition-colors">진료과목</a></li>
                <li><a href="#doctors" className="hover:text-gold transition-colors">의료진 소개</a></li>
                <li><a href="#treatments" className="hover:text-gold transition-colors">치료 프로그램</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">이용안내</h4>
              <ul className="space-y-1.5">
                <li><a href="#map" className="hover:text-gold transition-colors">오시는 길</a></li>
                <li><a href="#facilities" className="hover:text-gold transition-colors">시설안내</a></li>
                <li><a href="#contact" className="hover:text-gold transition-colors">상담문의</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
          <p>© 2024 한울법무병원. All rights reserved.</p>
          <p className="text-white/40">
            본 사이트는 포트폴리오 목적으로 제작된 데모 사이트입니다. |{' '}
            <a href="#" className="hover:text-gold">개인정보처리방침</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
