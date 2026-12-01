import '../components/Hero.css'

const PetIllustration = () => {
  return (
    <div className="hero-art">
      <svg
        viewBox="0 0 560 480"
        width="100%"
        role="img"
        aria-label="Illustration of a friendly dog and cat sitting together"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative background */}
        <circle cx="280" cy="235" r="190" fill="#E7EDE2" />
        <circle cx="420" cy="100" r="28" fill="#D7C49D" />
        <circle cx="115" cy="335" r="17" fill="#C5D2BC" />

        {/* Ground */}
        <ellipse cx="280" cy="412" rx="185" ry="20" fill="#D4DCCF" />

        {/* Dog ears */}
        <path d="M190 180 C115 95 95 190 145 260Z" fill="#A97850" />
        <path d="M330 180 C400 95 425 190 370 260Z" fill="#A97850" />
        <path d="M190 185 C145 145 140 205 165 235Z" fill="#D9A98A" />
        <path d="M330 185 C375 145 380 205 355 235Z" fill="#D9A98A" />

        {/* Dog body */}
        <path
          d="M160 305 C160 245 190 220 260 220 C330 220 365 255 365 325 L350 395 L175 395Z"
          fill="#C99568"
        />

        {/* Dog face */}
        <ellipse cx="260" cy="210" rx="105" ry="100" fill="#D6A77E" />
        <ellipse cx="260" cy="252" rx="65" ry="48" fill="#F3DFC9" />

        {/* Dog eyes */}
        <ellipse cx="225" cy="210" rx="7" ry="9" fill="#263B30" />
        <ellipse cx="295" cy="210" rx="7" ry="9" fill="#263B30" />

        {/* Dog nose and mouth */}
        <path d="M247 239 Q260 228 273 239 Q260 254 247 239Z" fill="#263B30" />
        <path d="M260 251 V262 M260 262 Q245 277 233 263 M260 262 Q275 277 287 263"
          stroke="#263B30" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Dog collar */}
        <path d="M185 300 Q260 330 335 300" stroke="#244F3D" strokeWidth="13" fill="none" />
        <circle cx="260" cy="320" r="11" fill="#C5A36B" />

        {/* Cat tail */}
        <path
          d="M375 355 C445 355 450 285 420 275"
          stroke="#7D8F78"
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"
        />

        {/* Cat body */}
        <path
          d="M345 335 C350 285 385 275 420 300 C450 320 450 385 420 400 L350 400Z"
          fill="#A8B8A0"
        />

        {/* Cat ears */}
        <path d="M360 230 L365 160 L405 210Z" fill="#849A7F" />
        <path d="M415 210 L450 160 L455 240Z" fill="#849A7F" />
        <path d="M370 204 L370 178 L393 210Z" fill="#D9A6A0" />
        <path d="M425 208 L448 179 L444 225Z" fill="#D9A6A0" />

        {/* Cat face */}
        <circle cx="408" cy="245" r="55" fill="#A8B8A0" />
        <ellipse cx="408" cy="263" rx="34" ry="24" fill="#E9E7D9" />

        {/* Cat eyes */}
        <path d="M384 241 Q394 230 402 241" stroke="#263B30" strokeWidth="4" fill="none" />
        <path d="M414 241 Q424 230 432 241" stroke="#263B30" strokeWidth="4" fill="none" />

        {/* Cat nose and mouth */}
        <path d="M402 258 L414 258 L408 265Z" fill="#B87578" />
        <path d="M408 265 V273 M408 273 L400 278 M408 273 L416 278"
          stroke="#263B30" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Whiskers */}
        <path d="M380 260 L350 254 M380 270 L350 275 M436 260 L466 254 M436 270 L466 275"
          stroke="#526C55" strokeWidth="2" strokeLinecap="round" />

        {/* Decorative leaves */}
        <path d="M85 245 Q45 195 65 160 Q110 180 85 245Z" fill="#91A88A" />
        <path d="M85 245 Q110 185 135 190 Q130 230 85 245Z" fill="#B4C5A9" />
        <path d="M475 350 Q510 300 495 270 Q460 295 475 350Z" fill="#91A88A" />
      </svg>
    </div>
  );
}

export default PetIllustration
