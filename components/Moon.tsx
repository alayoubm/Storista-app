export default function Moon() {
  return (
    <div className="moon-float flex justify-center mb-6">
      <div className="relative w-24 h-24">
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(253,230,138,0.25) 0%, transparent 70%)",
            transform: "scale(2)",
          }}
        />
        {/* Moon body */}
        <svg
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_18px_rgba(253,230,138,0.6)]"
        >
          <defs>
            <radialGradient id="moonGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="50%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
            <radialGradient id="craterGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.12)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          {/* Full circle moon */}
          <circle cx="48" cy="48" r="44" fill="url(#moonGrad)" />
          {/* Crescent shadow */}
          <ellipse cx="60" cy="44" rx="26" ry="34" fill="rgba(180,120,20,0.18)" />
          {/* Craters */}
          <circle cx="30" cy="38" r="5" fill="url(#craterGrad)" />
          <circle cx="55" cy="60" r="3.5" fill="url(#craterGrad)" />
          <circle cx="38" cy="62" r="2.5" fill="url(#craterGrad)" />
          <circle cx="20" cy="56" r="3" fill="url(#craterGrad)" />
        </svg>
      </div>
    </div>
  );
}
