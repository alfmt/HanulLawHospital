'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const doctors = [
  {
    name: '김한울',
    title: '대표원장',
    specialty: '내과 전문의',
    image: '/images/doctors/doctor-1.webp',
    career: [
      '서울대학교 의과대학 졸업',
      '서울대병원 내과 전공의',
      '대한내과학회 정회원',
      '전) 삼성서울병원 내과 전임의',
    ],
  },
  {
    name: '이서연',
    title: '부원장',
    specialty: '정형외과 전문의',
    image: '/images/doctors/doctor-2.webp',
    career: [
      '연세대학교 의과대학 졸업',
      '세브란스병원 정형외과 전공의',
      '대한정형외과학회 정회원',
      '전) 분당서울대병원 정형외과',
    ],
  },
  {
    name: '박정민',
    title: '과장',
    specialty: '정신건강의학과 전문의',
    image: '/images/doctors/doctor-3.webp',
    career: [
      '고려대학교 의과대학 졸업',
      '고려대병원 정신건강의학과 전공의',
      '대한신경정신의학회 정회원',
      '전) 국립정신건강센터 전임의',
    ],
  },
  {
    name: '최윤아',
    title: '과장',
    specialty: '영상의학과 전문의',
    image: '/images/doctors/doctor-4.webp',
    career: [
      '성균관대학교 의과대학 졸업',
      '삼성서울병원 영상의학과 전공의',
      '대한영상의학회 정회원',
      '전) 아산병원 영상의학과 전임의',
    ],
  },
]

export default function DoctorSection() {
  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Medical Staff
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            한울법무병원 의료진
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto">
            각 분야 최고의 전문의가 환자 한 분 한 분에게 최선의 진료를 제공합니다.
          </p>
        </div>

        {/* Doctor Cards - Swiper for mobile, Grid for desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc, i) => (
            <DoctorCard key={i} doctor={doc} />
          ))}
        </div>

        <div className="md:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1.2}
            centeredSlides
            className="doctor-swiper pb-12"
          >
            {doctors.map((doc, i) => (
              <SwiperSlide key={i}>
                <DoctorCard doctor={doc} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

function DoctorCard({ doctor }: { doctor: typeof doctors[0] }) {
  return (
    <div className="bg-gray-50 rounded-lg overflow-hidden group hover:shadow-xl transition-shadow">
      <div className="aspect-[3/4] bg-gradient-to-b from-navy/5 to-navy/20 relative overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
          }}
        />
        {/* Fallback placeholder */}
        <div className="absolute inset-0 flex items-center justify-center text-navy/30">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-navy/10 mx-auto mb-3 flex items-center justify-center">
              <span className="text-3xl">👨‍⚕️</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded">{doctor.title}</span>
        </div>
        <h3 className="text-xl font-bold text-navy mb-1">{doctor.name}</h3>
        <p className="text-gold font-medium text-sm mb-3">{doctor.specialty}</p>
        <ul className="space-y-1">
          {doctor.career.map((item, i) => (
            <li key={i} className="text-xs text-gray-500 flex items-start gap-1">
              <span className="text-gold mt-0.5">·</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
