import { CheckCircle2, Play } from 'lucide-react';
import { useState } from 'react';
import { openReservationDialog } from './WhatsAppReservation';

export interface SpiritualTrip {
  title: string;
  description: string;
  features: string[];
  videoUrl: string;
}

export const spiritualSectionCopy = {
  title: 'الرحلات الروحانية والدينية',
  subtitle: 'تجارب إيمانية مع مرافقة احترافية',
  reserve: 'احجز الآن',
  closeVideo: 'إغلاق الفيديو',
};

export const spiritualTrips: SpiritualTrip[] = [
  {
    title: 'عمرة شاملة',
    description: 'أداء مناسك العمرة إلى مكة المكرمة مع مرافقة مهنية، وإقامة متميزة، وإرشاد شامل لجميع المناسك.',
    features: ['تسهيل إجراءات التأشيرة', 'إقامة في فنادق خمس نجوم', 'مرشدون دينيون', 'وجبات حلال'],
    videoUrl: '/manus-storage/spiritual_omra_video_final_3f94fa38.mp4',
  },
  {
    title: 'زيارة المدن العتيقة المقدسة',
    description: 'اكتشفوا المعالم الروحانية في المغرب: فاس ومكناس ومراكش، بمساجدها التاريخية ومزاراتها العريقة.',
    features: ['جامع القرويين', 'مزارات عريقة', 'مدن عتيقة أصيلة', 'مرشدون ثقافيون'],
    videoUrl: '/manus-storage/spiritual_medinas_video_final_4555f460.mp4',
  },
  {
    title: 'خلوة روحانية',
    description: 'إقامة للتأمل والصلاة في الرياض المغربية التقليدية، مع دروس وإرشادات روحانية.',
    features: ['تأمل بإرشاد', 'دروس روحانية', 'رياض تقليدية', 'وجبات عضوية'],
    videoUrl: '/manus-storage/spiritual_retreat_video_final_1c65a1d1.mp4',
  },
];

export default function SpiritualTrips() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <section id="spirituel" lang="ar" dir="rtl" className="section-padding spiritual-arabic-section bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            {spiritualSectionCopy.title}
          </h2>
          <p className="text-muted-foreground text-lg">
            {spiritualSectionCopy.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {spiritualTrips.map((trip, index) => (
            <div key={index} className="card-bordered overflow-hidden !border-[#2F6B4F] !bg-[#2F6B4F] text-white">
              {/* Vidéo */}
              <div
                className="relative mb-4 bg-black rounded-lg overflow-hidden h-40 group cursor-pointer"
                onClick={() => setSelectedVideo(trip.videoUrl)}
              >
                <video
                  src={trip.videoUrl}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  muted
                  loop
                  autoPlay
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <Play size={40} className="text-white" fill="white" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {trip.title}
              </h3>
              <p className="text-white/85 text-sm mb-6 leading-8">
                {trip.description}
              </p>
              <ul className="space-y-3 mb-6">
                {trip.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                    <span className="text-white">{feature}</span>
                  </li>
                ))}
              </ul>
              <button type="button" className="w-full rounded-lg bg-white px-6 py-2 font-semibold text-[#2F6B4F] transition-all hover:bg-white/90 active:scale-95" onClick={openReservationDialog}>
                {spiritualSectionCopy.reserve}
              </button>
            </div>
          ))}
        </div>

        {/* Modal Vidéo */}
        {selectedVideo && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-10 right-0 text-white hover:text-gray-300 text-2xl"
                aria-label={spiritualSectionCopy.closeVideo}
              >
                ✕
              </button>
              <video
                src={selectedVideo}
                controls
                autoPlay
                className="w-full rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
