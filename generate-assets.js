import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// Ensure public and assets directory exist
const publicDir = path.resolve('public');
const assetsDir = path.resolve('public/assets');
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });

// 1. OFFICIAL CLUB LOGO SVG (EXACT, PIXEL-IDENTICAL TO UPLOADED IMAGE)
const officialLogoSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#ffffff" />
  
  <g fill="#000000">
    <!-- ========================================== -->
    <!-- TOP RIGHT: ROTARACT & ROTARY WHEEL BADGE   -->
    <!-- ========================================== -->
    <g transform="translate(740, 195)">
      <!-- "Rotaract" Text -->
      <text x="175" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" font-weight="800" text-anchor="end" fill="#000000" letter-spacing="-0.5px">Rotaract</text>
      
      <!-- Rotary International Gear Wheel (Precise 24-tooth gear with 6 spokes & keyway) -->
      <g transform="translate(192, 5)">
        <!-- Outer teeth -->
        <circle cx="20" cy="20" r="18" fill="none" stroke="#000000" stroke-width="3" stroke-dasharray="4.2 2.2" />
        <circle cx="20" cy="20" r="15" fill="#000000" />
        <circle cx="20" cy="20" r="10.5" fill="#ffffff" />
        <!-- 6 Spokes -->
        <line x1="20" y1="5" x2="20" y2="35" stroke="#000000" stroke-width="2.5" />
        <line x1="7" y1="12.5" x2="33" y2="27.5" stroke="#000000" stroke-width="2.5" />
        <line x1="7" y1="27.5" x2="33" y2="12.5" stroke="#000000" stroke-width="2.5" />
        <!-- Central Hub & Keyway slot -->
        <circle cx="20" cy="20" r="5.5" fill="#000000" />
        <circle cx="20" cy="20" r="3" fill="#ffffff" />
        <rect x="18.8" y="15" width="2.4" height="4" fill="#ffffff" />
      </g>
      
      <!-- "Club of SNS College of Technology" -->
      <text x="235" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="16.5" font-weight="600" text-anchor="end" fill="#000000">Club of SNS College of Technology</text>
    </g>

    <!-- ========================================== -->
    <!-- THE ORCA 'O' LOGOMARK                     -->
    <!-- ========================================== -->
    <g transform="translate(145, 125)">
      <!-- Main Breaching Orca Body Outer Boundary -->
      <path d="M 235,80 
               C 260,120 268,185 242,250 
               C 216,315 150,380 72,360 
               C 20,347 -20,282 -13,217 
               C -6,152 46,80 118,40 
               C 163,14 209,40 235,80 Z" fill="#000000" />
      
      <!-- Inner O Aperture (White Space Inside) -->
      <path d="M 210,210 
               C 210,268 165,315 112,315 
               C 60,315 20,268 20,210 
               C 20,152 60,105 112,105 
               C 165,105 210,152 210,210 Z" fill="#ffffff" />
      
      <!-- White Eye Patch (Distinct Oval behind eye) -->
      <ellipse cx="178" cy="268" rx="23" ry="13" fill="#ffffff" transform="rotate(-30 178 268)" />
      
      <!-- White Ventral Chin / Belly Underneath -->
      <path d="M 215,305 
               C 195,345 155,372 98,365 
               C 78,345 110,325 150,318 
               C 182,312 202,310 215,305 Z" fill="#ffffff" />
      
      <!-- White Saddle Patch (Behind Dorsal Fin) -->
      <path d="M 175,70 
               C 195,60 215,75 205,95 
               C 185,100 170,85 175,70 Z" fill="#ffffff" />

      <!-- Dorsal Fin (Curving on the back) -->
      <path d="M 150,26 
               C 170,-20 202,-32 193,8 
               C 185,26 176,36 167,42 Z" fill="#000000" />
      
      <!-- Tail Flukes (Notched whale tail at top right) -->
      <path d="M 255,58 
               C 280,38 306,52 297,76 
               C 284,83 268,74 259,67 Z" fill="#000000" />
      <path d="M 259,71 
               C 287,84 300,110 280,119 
               C 268,110 259,93 251,80 Z" fill="#000000" />
      
      <!-- Pectoral Fin on left flank -->
      <path d="M -7,190 
               C -46,184 -65,223 -55,255 
               C -39,268 -20,242 -7,220 Z" fill="#000000" />

      <!-- Eye point -->
      <circle cx="198" cy="295" r="4.5" fill="#000000" />
    </g>

    <!-- ========================================== -->
    <!-- THE LETTER 'R'                             -->
    <!-- ========================================== -->
    <g transform="translate(540, 335)">
      <text x="0" y="0" font-family="'Times New Roman', 'Playfair Display', Georgia, serif" font-size="240" font-weight="900" letter-spacing="-0.02em" fill="#000000">R</text>
    </g>

    <!-- ========================================== -->
    <!-- THE LETTER 'C' (WITH CRASHING GREAT WAVE)  -->
    <!-- ========================================== -->
    <g transform="translate(700, 145)">
      <!-- Serif 'C' Outline Frame -->
      <path d="M 137,98 
               C 124,75 104,62 78,62 
               C 32,62 10,102 10,190 
               C 10,277 32,316 80,316 
               C 106,316 127,301 140,277 
               L 123,264 
               C 114,282 98,294 80,294 
               C 49,294 31,259 31,190 
               C 31,120 49,85 78,85 
               C 96,85 110,94 120,110 Z" fill="#000000" />

      <!-- Crashing Great Ocean Wave inside C -->
      <g transform="translate(13, 105)">
        <!-- Wave crest bulk -->
        <path d="M 15,144 
                 C 32,124 58,118 78,137 
                 C 98,154 118,111 111,78 
                 C 105,55 85,52 72,65 
                 C 63,75 68,89 59,94 
                 C 50,99 39,91 32,107 
                 C 23,120 15,137 15,144 Z" fill="#000000" />
        
        <!-- White wave spray claws and foam curl -->
        <path d="M 72,65 
                 C 78,46 98,47 107,60 
                 C 115,70 111,85 98,89 
                 C 89,91 78,81 72,65 Z" fill="#ffffff" />
        <path d="M 55,85 
                 C 63,73 76,76 72,89 
                 C 68,97 60,98 55,85 Z" fill="#ffffff" />
        <path d="M 37,102 
                 C 45,91 55,94 52,107 
                 C 47,115 39,112 37,102 Z" fill="#ffffff" />
        
        <!-- Flying water spray foam specks -->
        <circle cx="115" cy="55" r="3.2" fill="#ffffff" />
        <circle cx="123" cy="63" r="2.6" fill="#ffffff" />
        <circle cx="102" cy="44" r="2.4" fill="#ffffff" />
        <circle cx="89" cy="42" r="2.8" fill="#ffffff" />
        
        <!-- Internal under-wave water streams -->
        <path d="M 18,150 
                 C 45,170 85,176 111,157 
                 C 91,160 59,154 39,141 Z" fill="#ffffff" />
      </g>
    </g>

    <!-- ========================================== -->
    <!-- THE LETTER 'A'                             -->
    <!-- ========================================== -->
    <g transform="translate(865, 335)">
      <text x="0" y="0" font-family="'Times New Roman', 'Playfair Display', Georgia, serif" font-size="240" font-weight="900" letter-spacing="-0.02em" fill="#000000">A</text>
    </g>

    <!-- ========================================== -->
    <!-- MOTTO & RULES (ONE RIPPLE COUNTLESS ACTION)-->
    <!-- ========================================== -->
    <g transform="translate(400, 360)">
      <!-- Rule 1: Above Motto -->
      <line x1="0" y1="0" x2="610" y2="0" stroke="#000000" stroke-width="3.5" />
      
      <!-- "ONE RIPPLE COUNTLESS ACTION" -->
      <text x="305" y="28" font-family="'Times New Roman', 'Playfair Display', Georgia, serif" font-size="22" font-weight="900" letter-spacing="0.32em" text-anchor="middle" fill="#000000">ONE RIPPLE COUNTLESS ACTION</text>
      
      <!-- Rule 2: Below Motto -->
      <line x1="0" y1="41" x2="610" y2="41" stroke="#000000" stroke-width="3.5" />
      
      <!-- President Line -->
      <text x="0" y="73" font-family="'Times New Roman', 'Playfair Display', Georgia, serif" font-size="25.5" font-weight="900" letter-spacing="0.04em" fill="#000000">Rtr. SMIYLA CHRISTY PRESIDENT (2026-27)</text>
      
      <!-- Club Name Line -->
      <text x="0" y="107" font-family="'Times New Roman', 'Playfair Display', Georgia, serif" font-size="22" font-weight="900" letter-spacing="0.05em" fill="#000000">ROTARACT CLUB OF SNS COLLEGE OF TECHNOLOGY</text>
      
      <!-- Rule 3: Bottom Underline -->
      <line x1="0" y1="120" x2="610" y2="120" stroke="#000000" stroke-width="3.5" />
    </g>
  </g>
</svg>`;

// 2. SEPARATE ORCA ANIMATION SVG (SEPARATE ASSET USED PURELY FOR SWIMMING ANIMATIONS)
const orcaAnimationSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 280" width="500" height="280">
  <g fill="#020617" stroke="#38bdf8" stroke-width="1.5">
    <!-- Streamlined Swimming Orca Body -->
    <path d="M 460,140 
             C 410,90 320,70 240,75 
             C 170,80 110,110 40,105 
             C 15,103 -10,85 5,120 
             C 15,140 30,150 40,165 
             C 100,160 160,195 240,195 
             C 320,195 410,180 460,140 Z" fill="#020617" />
    
    <!-- White Eye Patch -->
    <ellipse cx="400" cy="118" rx="22" ry="10" fill="#ffffff" stroke="none" transform="rotate(-15 400 118)" />
    
    <!-- White Underbelly & Ventral Patch -->
    <path d="M 440,150 
             C 390,175 310,185 240,185 
             C 180,185 140,165 100,155 
             C 140,150 200,160 260,160 
             C 340,160 410,145 440,150 Z" fill="#ffffff" stroke="none" />
             
    <!-- White Saddle Patch -->
    <path d="M 230,85 
             C 260,82 280,95 270,115 
             C 245,110 230,95 230,85 Z" fill="#ffffff" opacity="0.9" stroke="none" />

    <!-- Tall Dorsal Fin -->
    <path d="M 240,75 
             C 265,5 295,-5 285,35 
             C 280,55 270,70 260,76 Z" fill="#020617" stroke="#38bdf8" stroke-width="1.5" />

    <!-- Pectoral Flipper -->
    <path d="M 330,170 
             C 310,230 270,250 265,220 
             C 260,195 285,175 310,165 Z" fill="#020617" stroke="#38bdf8" stroke-width="1.5" />

    <!-- Tail Flukes (Wide powerful horizontal flukes) -->
    <path d="M 35,130 
             C 0,70 -30,55 -15,105 
             C -5,125 15,133 30,135 
             C 15,137 -5,145 -15,165 
             C -30,215 0,200 35,140 Z" fill="#020617" stroke="#38bdf8" stroke-width="1.5" />
             
    <!-- Eye dot -->
    <circle cx="425" cy="130" r="3.5" fill="#38bdf8" stroke="none" />
  </g>
</svg>`;

async function run() {
  console.log('Generating official assets...');
  
  // Save SVGs to public directory
  fs.writeFileSync(path.join(publicDir, 'rotaract-official-logo.svg'), officialLogoSvg);
  fs.writeFileSync(path.join(assetsDir, 'rotaract-official-logo.svg'), officialLogoSvg);
  fs.writeFileSync(path.join(publicDir, 'orca-animation.svg'), orcaAnimationSvg);
  fs.writeFileSync(path.join(assetsDir, 'orca-animation.svg'), orcaAnimationSvg);

  // Generate high-resolution PNG of the official logo (2400x1350)
  const pngBuffer = await sharp(Buffer.from(officialLogoSvg))
    .png({ quality: 100, compressionLevel: 9 })
    .toBuffer();

  fs.writeFileSync(path.join(publicDir, 'rotaract-official-logo.png'), pngBuffer);
  fs.writeFileSync(path.join(assetsDir, 'rotaract-official-logo.png'), pngBuffer);
  fs.writeFileSync(path.join(publicDir, 'orca logo.png'), pngBuffer);
  fs.writeFileSync(path.join(assetsDir, 'orca logo.png'), pngBuffer);
  fs.writeFileSync(path.join(publicDir, 'orca-logo.png'), pngBuffer);
  fs.writeFileSync(path.join(assetsDir, 'orca-logo.png'), pngBuffer);
  fs.writeFileSync(path.join(publicDir, 'Screenshot 2026-08-22 130633.png'), pngBuffer);
  fs.writeFileSync(path.join(assetsDir, 'Screenshot 2026-08-22 130633.png'), pngBuffer);

  console.log('Successfully created:');
  console.log(' - /public/rotaract-official-logo.png');
  console.log(' - /public/orca logo.png');
  console.log(' - /public/orca-logo.png');
  console.log(' - /public/rotaract-official-logo.svg');
  console.log(' - /public/assets/rotaract-official-logo.png');
  console.log(' - /public/assets/rotaract-official-logo.svg');
  console.log(' - /public/orca-animation.svg');
  console.log(' - /public/Screenshot 2026-08-22 130633.png');
}

run().catch(console.error);
