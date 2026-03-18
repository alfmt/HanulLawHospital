'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

const facilities = [
  { image: '/images/facilities/facility-lobby.webp', title: '로비 · 접수대' },
  { image: '/images/facilities/facility-waiting.webp', title: '대기실' },
  { image: '/images/facilities/facility-office.webp', title: '진료실' },
  { image: '/images/facilities/facility-xray.webp', title: '영상검사실' },
  { image: '/images/facilities/facility-physio.webp', title: '물리치료실' },
  { image: '/images/facilities/facility-rehab.webp', title: '재활치료실' },
  { image: '/images/facilities/facility-vip.webp', title: 'VIP 입원실' },
  { image: '/images/facilities/facility-pharmacy.webp', title: '약국 · 처방실' },
]

export default function FacilityGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="facilities" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Facilities
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            시설 둘러보기
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto">
            쾌적하고 현대적인 시설에서 편안한 진료를 받으실 수 있습니다.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {facilities.map((facility, i) => (
            <div
              key={i}
              className="gallery-item relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(i)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-navy/10 to-navy/30" />
              <img
                src={facility.image}
                alt={facility.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              {/* Placeholder background */}
              <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-gold/10 -z-10" />

              {/* Overlay */}
              <div className="gallery-overlay absolute inset-0 bg-navy/60 flex items-center justify-center opacity-0 transition-opacity duration-300">
                <span className="text-white font-medium text-sm">{facility.title}</span>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <span className="text-white text-xs font-medium">{facility.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gold"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-4xl w-full">
            <img
              src={facilities[selectedImage].image}
              alt={facilities[selectedImage].title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-center text-white mt-4 text-lg">
              {facilities[selectedImage].title}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
