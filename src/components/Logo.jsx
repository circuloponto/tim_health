// Geometric Abstract Logo for Dr. Tim Health - Brain Surgery
// Inspired by neural pathways and geometric precision

const Logo = ({ size = 48, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Outer hexagon - represents precision and structure */}
        <path
          d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Inner geometric brain abstraction */}
        <path
          d="M32 12L48 22V42L32 52L16 42V22L32 12Z"
          fill="url(#logoGradient)"
          opacity="0.15"
        />
        
        {/* Neural connection lines */}
        <path
          d="M32 20V44M24 24L40 40M40 24L24 40"
          stroke="url(#logoGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        
        {/* Central node - focus point */}
        <circle
          cx="32"
          cy="32"
          r="6"
          fill="url(#logoGradient)"
        />
        
        {/* Satellite nodes - neural connections */}
        <circle cx="32" cy="20" r="3" fill="#5a7a8a" />
        <circle cx="32" cy="44" r="3" fill="#5a7a8a" />
        <circle cx="24" cy="26" r="2" fill="#7a9aaa" />
        <circle cx="40" cy="26" r="2" fill="#7a9aaa" />
        <circle cx="24" cy="38" r="2" fill="#7a9aaa" />
        <circle cx="40" cy="38" r="2" fill="#7a9aaa" />
        
        <defs>
          <linearGradient id="logoGradient" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5a7a8a" />
            <stop offset="1" stopColor="#b8a88a" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="flex flex-col">
        <span 
          className="text-xl font-semibold tracking-wide"
          style={{ 
            fontFamily: "'Playfair Display', Georgia, serif",
            color: 'var(--color-text-primary)'
          }}
        >
          Dr. Tim Health
        </span>
        <span 
          className="text-xs tracking-widest uppercase"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Neurosurgery
        </span>
      </div>
    </div>
  );
};

export default Logo;
