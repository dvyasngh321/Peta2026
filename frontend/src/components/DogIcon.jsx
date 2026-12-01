const DogIcon = () => {
    return (
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Dog's head and floppy ears */}
        <path d="M9 7 C6 4 3 6 3 11 C3 15 5 18 9 18 C9 24 12 28 16 28 C20 28 23 24 23 18 C27 18 29 15 29 11 C29 6 26 4 23 7 C19 4 13 4 9 7Z" />
  
        {/* Eyes */}
        <circle cx="12" cy="15" r="1" fill="currentColor" />
        <circle cx="20" cy="15" r="1" fill="currentColor" />
  
        {/* Nose */}
        <path d="M14 19 Q16 17 18 19 L16 21 Z" fill="currentColor" />
  
        {/* Mouth */}
        <path d="M16 21 V23 M16 23 Q14 25 12 23 M16 23 Q18 25 20 23" />
      </svg>
    );
  };

  export default DogIcon