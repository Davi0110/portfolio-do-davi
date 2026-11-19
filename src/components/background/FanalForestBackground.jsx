export default function FanalForestBackground() {
  return (
<div id="fanal-universe" aria-hidden="true">
    
    <div id="layer-sky" className="forest-layer" data-depth="0.015">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="overcastSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDDCDA" />
            <stop offset="45%" stopColor="#D1D0C7" />
            <stop offset="80%" stopColor="#B9BAB0" />
            <stop offset="100%" stopColor="#96968C" />
          </linearGradient>
          <radialGradient id="cloudGlow" cx="35%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#E9E7DE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D1D0C7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#overcastSky)" />
        <rect width="1440" height="900" fill="url(#cloudGlow)" />
        
        <path d="M-40,560 Q220,515 480,545 T1020,520 T1480,550 L1480,900 L-40,900 Z" fill="#A9AAA0" opacity="0.45" />
      </svg>
    </div>

    
    <div id="layer-distant" className="forest-layer" data-depth="0.035">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <g fill="#8B8D82" opacity="0.52">
          
          <path d="M130,630 C135,580 120,545 100,520 C80,505 55,510 45,495 C38,480 62,462 90,468 C105,445 140,442 162,460 C190,452 222,468 220,490 C218,508 188,512 168,518 C154,545 152,585 156,630 Z" />
          
          <path d="M410,615 C415,575 402,545 385,525 C365,515 345,518 338,505 C332,492 355,478 378,482 C395,465 425,464 442,478 C465,472 490,485 488,502 C486,516 460,520 442,526 C430,552 430,582 434,615 Z" />
          
          <path d="M980,620 C985,575 970,540 945,515 C920,505 895,512 885,496 C878,480 905,462 935,468 C955,448 995,445 1020,465 C1052,456 1085,472 1082,496 C1080,515 1045,520 1022,526 C1006,554 1004,585 1008,620 Z" />
          
          <path d="M1260,640 C1265,595 1250,560 1230,540 C1210,530 1190,535 1182,520 C1176,505 1200,490 1225,495 C1242,476 1278,474 1298,490 C1325,482 1355,498 1352,518 C1350,535 1320,540 1300,546 C1286,572 1284,605 1288,640 Z" />
        </g>
      </svg>
    </div>

    
    <div id="layer-fog-back" className="forest-layer" data-depth="0.05">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full mist-band-1">
        <defs>
          <linearGradient id="fogGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E9E7DE" stopOpacity="0" />
            <stop offset="45%" stopColor="#D1D0C7" stopOpacity="0.72" />
            <stop offset="75%" stopColor="#E9E7DE" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#D1D0C7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-100,470 Q180,430 460,465 T1040,445 T1700,475 L1700,720 Q1250,695 820,725 T-100,700 Z" fill="url(#fogGrad1)" />
      </svg>
    </div>

    
    <div id="layer-midground" className="forest-layer" data-depth="0.075">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          
          <linearGradient id="meadowBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#767D68" />
            <stop offset="45%" stopColor="#626A55" />
            <stop offset="100%" stopColor="#41483B" />
          </linearGradient>
          <linearGradient id="meadowFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#555E49" />
            <stop offset="55%" stopColor="#41483B" />
            <stop offset="100%" stopColor="#242C24" />
          </linearGradient>
          
          <linearGradient id="ancientBark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#39372E" />
            <stop offset="50%" stopColor="#554B3D" />
            <stop offset="100%" stopColor="#242C24" />
          </linearGradient>
          <linearGradient id="laurelCanopy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#41483B" />
            <stop offset="60%" stopColor="#354735" />
            <stop offset="100%" stopColor="#242C24" />
          </linearGradient>
        </defs>

        
        <path d="M-40,625 Q320,585 720,615 T1480,590 L1480,900 L-40,900 Z" fill="url(#meadowBack)" />

        
        <g transform="translate(180, 175) scale(0.95)">
          
          <ellipse cx="330" cy="528" rx="145" ry="22" fill="#242C24" opacity="0.38" />
          
          <path d="M275,528 C295,495 305,455 302,415 C298,378 272,355 242,350 C215,346 205,375 182,388 C155,402 122,385 95,352 L106,342 C130,368 156,382 178,370 C198,358 205,330 238,332 C265,334 288,348 302,368 C306,332 292,292 268,262 C245,235 205,222 168,218 L172,204 C215,208 256,224 282,254 C298,274 308,298 315,322 C328,285 352,252 388,238 C425,224 475,228 525,222 L528,236 C478,242 432,240 398,254 C368,266 348,295 338,332 C368,312 412,302 465,306 L464,320 C414,316 372,326 344,348 C335,388 342,445 368,495 C378,512 390,522 405,528 Z" fill="url(#ancientBark)" />
          
          <path d="M312,330 C324,292 348,258 386,244 C418,232 458,234 502,230" stroke="#626A55" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
          <path d="M298,425 C304,385 284,356 248,346" stroke="#626A55" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.65" />

          
          
          <path d="M25,335 C12,315 32,285 68,282 C85,265 125,264 148,282 C175,284 195,306 184,328 C172,348 138,354 105,350 C68,354 36,352 25,335 Z" fill="url(#laurelCanopy)" />
          <path d="M36,322 C52,298 118,292 172,315" stroke="#626A55" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.45" />

          
          <path d="M72,205 C58,175 88,138 135,134 C158,108 212,106 244,132 C282,134 312,165 296,196 C280,224 232,232 185,226 C134,232 86,228 72,205 Z" fill="url(#laurelCanopy)" />
          <path d="M88,186 C118,154 214,148 278,182" stroke="#626A55" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.42" />

          
          <path d="M235,138 C222,108 254,75 302,72 C328,48 384,48 415,74 C452,78 480,108 462,136 C444,162 394,168 348,162 C298,168 250,164 235,138 Z" fill="url(#laurelCanopy)" />
          <path d="M252,120 C285,88 378,84 444,116" stroke="#626A55" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.4" />

          
          <path d="M435,225 C422,196 458,164 512,162 C542,138 605,138 638,165 C678,170 708,200 688,228 C668,254 612,260 562,252 C505,258 450,252 435,225 Z" fill="url(#laurelCanopy)" />
          <path d="M452,208 C492,178 598,174 668,206" stroke="#626A55" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.45" />

          
          <path d="M412,312 C402,292 428,270 465,268 C486,252 528,252 550,270 C578,274 598,294 584,314 C570,332 532,336 496,332 C458,336 422,332 412,312 Z" fill="url(#laurelCanopy)" />
        </g>

        
        <g transform="translate(965, 295) scale(0.68)">
          <ellipse cx="220" cy="465" rx="115" ry="18" fill="#242C24" opacity="0.34" />
          <path d="M185,465 C202,432 208,392 198,354 C188,318 152,295 112,288 L118,274 C162,282 198,306 212,342 C226,304 258,276 306,268 L310,282 C266,290 236,316 226,356 C222,394 232,434 256,465 Z" fill="url(#ancientBark)" />
          <path d="M45,275 C32,250 62,220 108,218 C132,196 184,196 212,220 C246,224 272,250 256,276 C240,300 194,306 150,300 C102,306 58,300 45,275 Z" fill="url(#laurelCanopy)" />
          <path d="M225,265 C214,242 242,214 286,212 C308,192 356,192 382,214 C414,218 438,242 422,266 C406,288 364,294 324,288 C280,294 238,288 225,265 Z" fill="url(#laurelCanopy)" />
        </g>

        
        <path d="M-40,685 Q280,645 640,678 T1480,648 L1480,900 L-40,900 Z" fill="url(#meadowFront)" />
        
        <path d="M360,900 C430,835 510,790 610,745 C685,710 740,685 785,668 C750,685 702,714 638,752 C552,802 485,845 435,900 Z" fill="#554B3D" opacity="0.58" />
        
        <ellipse cx="265" cy="742" rx="26" ry="11" fill="#39372E" />
        <path d="M244,740 Q265,728 286,740" stroke="#626A55" strokeWidth="4" fill="none" />
        <ellipse cx="1140" cy="726" rx="34" ry="13" fill="#39372E" />
        <path d="M1112,724 Q1140,710 1168,724" stroke="#626A55" strokeWidth="4.5" fill="none" />
      </svg>
    </div>

    
    <div id="layer-fog-front" className="forest-layer" data-depth="0.095">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full mist-band-2">
        <defs>
          <linearGradient id="fogGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E9E7DE" stopOpacity="0" />
            <stop offset="50%" stopColor="#D1D0C7" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#D1D0C7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-120,610 Q280,575 680,615 T1480,585 L1720,600 L1720,810 Q1120,775 560,815 T-120,785 Z" fill="url(#fogGrad2)" />
      </svg>
    </div>

    
    <div id="layer-foreground" className="forest-layer" data-depth="0.125">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        
        <g opacity="0.92">
          <path d="M-30,65 C65,78 165,98 268,92 C335,88 395,68 455,62 L458,72 C398,78 338,98 268,104 C165,112 65,92 -30,82 Z" fill="#242C24" />
          <path d="M180,96 C235,122 292,135 352,132 L350,140 C288,142 228,128 172,102 Z" fill="#39372E" />
          
          <path d="M-20,55 C-10,20 45,5 105,12 C145,-5 215,-2 248,25 C285,28 312,55 292,78 C272,98 212,96 155,88 C92,94 12,86 -20,55 Z" fill="#242C24" />
          <path d="M275,128 C268,108 296,90 335,90 C358,76 404,78 424,96 C448,100 462,120 446,136 C430,150 388,152 352,146 C314,150 282,144 275,128 Z" fill="#354735" />
        </g>

        
        <g opacity="0.86">
          <path d="M1470,95 C1375,105 1280,118 1190,104 L1194,95 C1282,108 1375,94 1470,82 Z" fill="#242C24" />
          <path d="M1145,98 C1135,72 1172,48 1225,48 C1256,28 1318,28 1352,52 C1396,54 1445,74 1435,102 C1424,126 1352,128 1292,120 C1230,126 1156,122 1145,98 Z" fill="#242C24" />
        </g>

        
        
        <g transform="translate(112, 748) scale(3)" className="pixel-art">
          
          <rect x="6" y="1" width="6" height="2" fill="#354735" />
          <rect x="4" y="3" width="10" height="2" fill="#41483B" />
          <rect x="2" y="5" width="14" height="3" fill="#354735" />
          <rect x="5" y="4" width="4" height="1" fill="#626A55" />
          <rect x="10" y="6" width="4" height="1" fill="#626A55" />
          
          <rect x="8" y="8" width="2" height="3" fill="#39372E" />
          <rect x="7" y="11" width="2" height="3" fill="#39372E" />
          <rect x="6" y="14" width="4" height="1" fill="#242C24" />
        </g>

        
        <g transform="translate(1245, 765) scale(3)" className="pixel-art">
          <rect x="2" y="4" width="1" height="3" fill="#626A55" />
          <rect x="4" y="2" width="1" height="5" fill="#41483B" />
          <rect x="6" y="3" width="1" height="4" fill="#626A55" />
          <rect x="8" y="5" width="1" height="2" fill="#354735" />
          <rect x="1" y="7" width="9" height="1" fill="#242C24" />
        </g>

        
        <g transform="translate(835, 365) scale(2.5)" className="pixel-art">
          <rect x="0" y="1" width="2" height="1" fill="#41483B" />
          <rect x="2" y="2" width="2" height="1" fill="#39372E" />
          <rect x="4" y="1" width="2" height="1" fill="#41483B" />
          <rect x="12" y="5" width="2" height="1" fill="#626A55" />
          <rect x="14" y="6" width="2" height="1" fill="#41483B" />
          <rect x="16" y="5" width="2" height="1" fill="#626A55" />
        </g>
      </svg>
    </div>
  </div>
  );
}
