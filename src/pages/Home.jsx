import React, { useState } from 'react';
import Card from '../components/common/Card';

const mockProfiles = [
  {
    id: 1,
    firstName: 'Alice',
    lastName: 'Johnson',
    age: 28,
    gender: 'female',
    photoUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop',
    about: 'Frontend developer who loves hiking and coffee ☕',
    skills: ['React', 'Tailwind', 'JavaScript'],
    location: 'San Francisco',
  },
  {
    id: 2,
    firstName: 'Bob',
    lastName: 'Smith',
    age: 32,
    gender: 'male',
    photoUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    about: 'Fullstack engineer passionate about open source and gaming 🎮',
    skills: ['Node.js', 'Python', 'Docker'],
    location: 'New York',
  },
  {
    id: 3,
    firstName: 'Charlie',
    lastName: 'Lee',
    age: 26,
    gender: 'male',
    photoUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
    about: 'UI/UX designer creating beautiful experiences 🌟',
    skills: ['Figma', 'Framer', 'Design Systems'],
    location: 'Berlin',
  },
  {
    id: 4,
    firstName: 'Diana',
    lastName: 'Martinez',
    age: 30,
    gender: 'female',
    photoUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
    about: 'DevOps engineer who loves travel and photography ✈️📸',
    skills: ['Kubernetes', 'AWS', 'CI/CD'],
    location: 'London',
  },
  {
    id: 5,
    firstName: 'Eve',
    lastName: 'Wilson',
    age: 27,
    gender: 'female',
    photoUrl:
        'https://images.unsplash.com/photo-1508186225823-0963cf9a94c7?w=400&h=600&fit=crop',
    about: 'Mobile developer building the future of apps 🚀',
    skills: ['React Native', 'Swift', 'Flutter'],
    location: 'Toronto',
  },
];

export default function Home() {
  const [profiles, setProfiles] = useState(mockProfiles);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipeLeft = () => {
    // Dismiss / dislike
    const newProfiles = profiles.filter(
        (_, idx) => idx !== currentIndex
    );

    setProfiles(newProfiles);

    // Keep index valid after removing profile
    setCurrentIndex((prevIndex) =>
        Math.min(prevIndex, Math.max(newProfiles.length - 1, 0))
    );
  };

  const handleSwipeRight = () => {
    // Like / match logic
    const newProfiles = profiles.filter(
        (_, idx) => idx !== currentIndex
    );

    setProfiles(newProfiles);

    // Keep index valid after removing profile
    setCurrentIndex((prevIndex) =>
        Math.min(prevIndex, Math.max(newProfiles.length - 1, 0))
    );

    // TODO: Call API for match/request
  };

  // No profiles remaining
  if (profiles.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-[90vh] text-center p-8">
          <div className="text-6xl mb-4">❤️</div>

          <h2 className="text-2xl font-bold text-[var(--color-ink)] mb-2">
            No more profiles!
          </h2>

          <p className="text-[var(--color-muted)] mb-8">
            Check back later for new matches.
          </p>

          <button
              className="btn btn-primary px-8"
              onClick={() => window.location.reload()}
          >
            Refresh
          </button>
        </div>
    );
  }

  return (
      <div className="w-full h-screen flex flex-col items-center justify-center p-8 pt-24 gap-8 relative overflow-hidden bg-[var(--color-canvas)]">

        {/* Card Stack */}
        <div className="flex-1 flex items-center justify-center relative w-full">
          {profiles.map((profile, idx) => {
            // Only render cards around the current card
            if (
                idx < currentIndex - 1 ||
                idx > currentIndex + 2
            ) {
              return null;
            }

            const isTop = idx === currentIndex;
            const zIndex = profiles.length - idx;
            const scale = isTop ? 1 : 0.92;
            const opacity = isTop ? 1 : 0.6;

            return (
                <div
                    key={profile.id}
                    className="absolute"
                    style={{
                      zIndex,
                      transform: `scale(${scale})`,
                      opacity,
                    }}
                >
                  <Card
                      profile={profile}
                      onSwipeLeft={
                        isTop ? handleSwipeLeft : undefined
                      }
                      onSwipeRight={
                        isTop ? handleSwipeRight : undefined
                      }
                  />
                </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-8 z-50">

          {/* Dislike Button */}
          <button
              onClick={handleSwipeLeft}
              className="w-20 h-20 bg-[var(--color-reject)]/20 hover:bg-[var(--color-reject)]/40 text-[var(--color-reject)] hover:text-[var(--color-reject-dim)] rounded-full border-2 border-[var(--color-reject)]/50 transition-all duration-200 flex items-center justify-center text-2xl shadow-xl hover:scale-110"
              aria-label="Reject profile"
          >
            👎
          </button>

          {/* Like Button */}
          <button
              onClick={handleSwipeRight}
              className="w-20 h-20 bg-[var(--color-merge)]/20 hover:bg-[var(--color-merge)]/40 text-[var(--color-merge)] hover:text-[var(--color-merge-dim)] rounded-full border-2 border-[var(--color-merge)]/50 transition-all duration-200 flex items-center justify-center text-3xl shadow-2xl hover:scale-110 font-bold"
              aria-label="Like profile"
          >
            ❤️
          </button>

        </div>
      </div>
  );
}