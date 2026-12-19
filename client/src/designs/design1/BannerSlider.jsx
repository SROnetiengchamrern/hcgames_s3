import { useEffect, useState } from 'react';
import { BANNERS, imageUrl } from './images';

export default function BannerSlider() {
  const [slide, setSlide] = useState(0);
  const total = BANNERS.length;

  useEffect(() => {
    const timer = setInterval(() => setSlide((index) => (index + 1) % total), 5500);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <section className="d1-hero">
      {BANNERS.map((file, index) => {
        const offset = (index - slide + total) % total;
        const pos = offset === 0 ? 'center' : offset === 1 ? 'next' : offset === total - 1 ? 'prev' : 'idle';
        return (
          <button
            key={file}
            type="button"
            className={`d1-slide ${pos}`}
            aria-label={`Banner ${index + 1}`}
            onClick={() => setSlide(index)}
          >
            <img src={imageUrl(file)} alt="" />
          </button>
        );
      })}
      <div className="d1-dots">
        {BANNERS.map((file, index) => (
          <button key={file} type="button" className={index === slide ? 'on' : ''} aria-label={`Banner ${index + 1}`} onClick={() => setSlide(index)} />
        ))}
      </div>
    </section>
  );
}
