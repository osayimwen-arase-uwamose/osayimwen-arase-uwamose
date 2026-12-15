import { useState } from 'react';
import { profile } from '../data/profile.js';

const sizes = {
  xs: 'size-9 rounded-xl text-xs',
  sm: 'size-16 rounded-2xl text-lg',
  md: 'size-28 rounded-[1.75rem] text-3xl',
  lg: 'size-36 sm:size-44 rounded-[2.25rem] text-5xl',
};

/** Portrait picture. Shows a monogram until public/images/portrait.jpg exists. */
export default function Portrait({ size = 'md', className = '' }) {
  const [failed, setFailed] = useState(false);
  const { src, alt } = profile.portrait;

  return (
    <div className={`relative shrink-0 bg-gradient-to-br from-aqua via-iris to-sun p-[2px] ${sizes[size]} ${className}`}>
      <div className={`grid size-full place-items-center overflow-hidden bg-ink-800 ${sizes[size].match(/rounded-\S+/)[0]}`}>
        {failed ? (
          <span className="font-display font-extrabold tracking-tight text-aqua">{profile.initials}</span>
        ) : (
          <img src={src} alt={alt} onError={() => setFailed(true)} className="size-full object-cover" />
        )}
      </div>
    </div>
  );
}
