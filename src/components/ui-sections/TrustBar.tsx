import { Link } from 'react-router-dom';

const items = [
  { name: 'Passport', type: 'Ảnh hộ chiếu', img: '/doc-passport.png' },
  { name: 'Visa', type: 'Ảnh Visa', img: '/doc-visa.jpg' },
  { name: 'Work Permit', type: 'Work Permit', img: '/workpermit.jfif' },
  { name: 'Hồ sơ xin việc', type: 'Ảnh xin việc', img: '/75.png' },
  { name: 'CV', type: 'CV', img: '/74.png' },
  { name: 'Giấy phép lái xe', type: 'Giấy phép lái xe', img: '/71.png' },
  { name: 'Thẻ sinh viên', type: 'Thẻ sinh viên', img: '/58.png' },
  { name: 'Ảnh 3x4', type: 'Ảnh 3x4', img: '/3x4.png' },
];

export function TrustBar() {
  return (
    <section className="relative z-10 bg-white py-10 md:py-12" aria-label="Các loại giấy tờ được hỗ trợ">
      <style>{`
        @keyframes trustbar-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .trustbar-track { animation: trustbar-marquee 40s linear infinite; }
        .trustbar-marquee:hover .trustbar-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .trustbar-track { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Logo-style marquee, faded at both edges */}
        <div
          className="trustbar-marquee relative overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
          }}
        >
          <ul className="trustbar-track flex w-max items-center">
            {[...items, ...items].map((item, i) => (
              <li key={`${item.name}-${i}`} className="px-6 md:px-8" aria-hidden={i >= items.length || undefined}>
                <Link
                  to={`/upload?type=${encodeURIComponent(item.type)}`}
                  tabIndex={i >= items.length ? -1 : undefined}
                  className="group flex items-center gap-2.5 opacity-80 grayscale-[30%] transition hover:opacity-100 hover:grayscale-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <img src={item.img} alt="" loading="lazy" className="h-6 w-6 rounded-[4px] object-cover" />
                  <span className="whitespace-nowrap text-[13.5px] font-semibold tracking-tight text-slate-700 group-hover:text-slate-950">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
