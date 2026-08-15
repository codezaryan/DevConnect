import React, { useState, useRef } from 'react';

export default function Card({ profile, onSwipeLeft, onSwipeRight, style = {} }) {
  const cardRef = useRef(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  const handlePointerDown = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const handleMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      const rot = deltaX * 0.015;
      setDrag({ x: deltaX, y: deltaY });
      setRotation(rot);
    };

    const handleUp = () => {
      const currentDragX = drag.x;
      if (Math.abs(currentDragX) > 100) {
        if (currentDragX > 0) {
          onSwipeRight?.();
        } else {
          onSwipeLeft?.();
        }
      }
      setDrag({ x: 0, y: 0 });
      setRotation(0);
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerup', handleUp);
    };

    document.addEventListener('pointermove', handleMove);
    document.addEventListener('pointerup', handleUp);
  };

  const avatarFallback = profile.firstName?.[0]?.toUpperCase() || '?';

  return (
    <div
      ref={cardRef}
      className="w-96 h-[80vh] rounded-3xl shadow-2xl overflow-hidden relative bg-[var(--color-surface)] cursor-grab active:cursor-grabbing transition-all duration-300"
      style={{
        transform: `translate(${drag.x}px, ${drag.y}px) rotate(${rotation}deg)`,
        opacity: Math.max(0.7, 1 - Math.abs(drag.x) / 400),
        ...style
      }}
      onPointerDown={handlePointerDown}
    >
      {/* Hero Image */}
      <div className="h-3/4 relative bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-surface-hover)] flex items-center justify-center overflow-hidden">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`${profile.firstName} ${profile.lastName}`}
            className="w-full h-full object-cover rounded-t-3xl"
          />
        ) : (
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[var(--color-signal)] to-[var(--color-match)] flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
            {avatarFallback}
          </div>
        )}
      </div>

      {/* Info Overlay */}
      <div className="h-1/5 p-6 flex flex-col justify-between bg-gradient-to-t from-[var(--color-surface)]/95 to-transparent">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-ink)] mb-1">
            {profile.firstName} {profile.lastName}
          </h2>
          <p className="text-lg text-[var(--color-muted)] mb-2">
            {profile.age ? `${profile.age}, ` : ''}{profile.gender || 'N/A'}
          </p>
          {profile.about && (
            <p className="text-sm text-[var(--color-faint)] line-clamp-2">{profile.about}</p>
          )}
        </div>
        {profile.skills && profile.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {profile.skills.slice(0, 3).map((skill, i) => (
              <span key={i} className="px-3 py-1 bg-[var(--color-signal)]/20 text-[var(--color-signal)] rounded-full text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Swipe Indicators */}
      {Math.abs(drag.x) > 80 && (
        <>
          {drag.x > 0 && (
            <div className="absolute inset-0 bg-[var(--color-merge)]/20 flex items-center justify-center rounded-3xl">
              <div className="text-4xl">👍</div>
            </div>
          )}
          {drag.x < 0 && (
            <div className="absolute inset-0 bg-[var(--color-reject)]/20 flex items-center justify-center rounded-3xl">
              <div className="text-4xl">👎</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
