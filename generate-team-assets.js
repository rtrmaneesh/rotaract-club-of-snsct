import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const teamMembers = [
  { file: 'president.jpg', name: 'Rtr. Smiyla Christy S E', role: 'President (2026-27)', initials: 'SC', color: '#002855', accent: '#F7A81B' },
  { file: 'president.png', name: 'Rtr. Smiyla Christy S E', role: 'President (2026-27)', initials: 'SC', color: '#002855', accent: '#F7A81B' },
  { file: 'Smilya.png', name: 'Rtr. Smiyla Christy S E', role: 'President (2026-27)', initials: 'SC', color: '#002855', accent: '#F7A81B' },
  
  { file: 'secretary-admin.jpg', name: 'Rtr. Vishal P C', role: 'Secretary - Admin', initials: 'VP', color: '#0f172a', accent: '#38bdf8' },
  { file: 'secretary-admin.png', name: 'Rtr. Vishal P C', role: 'Secretary - Admin', initials: 'VP', color: '#0f172a', accent: '#38bdf8' },
  { file: 'sec-admin.png', name: 'Rtr. Vishal P C', role: 'Secretary - Admin', initials: 'VP', color: '#0f172a', accent: '#38bdf8' },
  { file: 'Vishal___sec-_admin_.png', name: 'Rtr. Vishal P C', role: 'Secretary - Admin', initials: 'VP', color: '#0f172a', accent: '#38bdf8' },
  
  { file: 'secretary-comm.jpg', name: 'Rtr. Vishmitha B', role: 'Secretary - Comm', initials: 'VB', color: '#1e1b4b', accent: '#818cf8' },
  { file: 'sec-comm.jpg', name: 'Rtr. Vishmitha B', role: 'Secretary - Comm', initials: 'VB', color: '#1e1b4b', accent: '#818cf8' },
  { file: 'Vishmitha___sec_-_commu_.jpg', name: 'Rtr. Vishmitha B', role: 'Secretary - Comm', initials: 'VB', color: '#1e1b4b', accent: '#818cf8' },
  
  { file: 'treasurer.jpg', name: 'Rtr. Vishnu Varshini J', role: 'Treasurer', initials: 'VV', color: '#064e3b', accent: '#34d399' },
  { file: 'Varshini__treasurer_.jpg', name: 'Rtr. Vishnu Varshini J', role: 'Treasurer', initials: 'VV', color: '#064e3b', accent: '#34d399' },
  
  { file: 'all-avenue.jpg', name: 'Rtr. Srivel T', role: 'All Avenue Director', initials: 'ST', color: '#312e81', accent: '#a78bfa' },
  { file: 'Srivel__all_Avenue_.jpg', name: 'Rtr. Srivel T', role: 'All Avenue Director', initials: 'ST', color: '#312e81', accent: '#a78bfa' },
  
  { file: 'club-director.jpg', name: 'Rtr. Sanjay G', role: 'Club Service Director', initials: 'SG', color: '#701a75', accent: '#f472b6' },
  { file: 'Sanjay___club_director_.jpg', name: 'Rtr. Sanjay G', role: 'Club Service Director', initials: 'SG', color: '#701a75', accent: '#f472b6' },
  
  { file: 'community-director.jpg', name: 'Rtr. Pradeepkumar', role: 'Community Service Dir', initials: 'PK', color: '#0c4a6e', accent: '#38bdf8' },
  { file: 'Pradeep__community_.jpg', name: 'Rtr. Pradeepkumar', role: 'Community Service Dir', initials: 'PK', color: '#0c4a6e', accent: '#38bdf8' },
  
  { file: 'isd-director.jpg', name: 'Rtr. Rosvi', role: 'ISD Director', initials: 'RV', color: '#14532d', accent: '#4ade80' },
  { file: 'Rosvi___isd_.jpg', name: 'Rtr. Rosvi', role: 'ISD Director', initials: 'RV', color: '#14532d', accent: '#4ade80' },
  
  { file: 'prof-director.jpg', name: 'Rtr. Rakshana', role: 'Prof Service Director', initials: 'RK', color: '#7c2d12', accent: '#fb923c' },
  { file: 'Rakshana.jpg', name: 'Rtr. Rakshana', role: 'Prof Service Director', initials: 'RK', color: '#7c2d12', accent: '#fb923c' },
  
  { file: 'dpp.jpg', name: 'Rtr. Navaneedhan', role: 'DPP', initials: 'NN', color: '#1e293b', accent: '#94a3b8' },
  { file: 'Navaneethan__DPP_.jpg', name: 'Rtr. Navaneedhan', role: 'DPP', initials: 'NN', color: '#1e293b', accent: '#94a3b8' },
  
  { file: 'media-chair.jpg', name: 'Rtr. Dikshan', role: 'Media Chair', initials: 'DK', color: '#581c87', accent: '#c084fc' },
  { file: 'Dikshan___media_chair_.jpg', name: 'Rtr. Dikshan', role: 'Media Chair', initials: 'DK', color: '#581c87', accent: '#c084fc' },
  
  { file: 'editorial-head.jpg', name: 'Rtr. Thusshara K', role: 'Editorial Head', initials: 'TK', color: '#831843', accent: '#f472b6' },
  { file: 'Thusshara__editorial_head_.jpg', name: 'Rtr. Thusshara K', role: 'Editorial Head', initials: 'TK', color: '#831843', accent: '#f472b6' },
  
  { file: 'young-leader.jpg', name: 'Rtr. Shamyuktha', role: 'Young Leader Contact', initials: 'SY', color: '#1e3a8a', accent: '#60a5fa' },
  { file: 'Shamyuktha___young_leader_contact_.jpg', name: 'Rtr. Shamyuktha', role: 'Young Leader Contact', initials: 'SY', color: '#1e3a8a', accent: '#60a5fa' },
  
  { file: 'sgt-arms.jpg', name: 'Rtr. Rohit T', role: 'Sergeant at Arms', initials: 'RT', color: '#3b0764', accent: '#d8b4fe' },
  { file: 'Rohit___sgt_st_arms_.jpg', name: 'Rtr. Rohit T', role: 'Sergeant at Arms', initials: 'RT', color: '#3b0764', accent: '#d8b4fe' },
  
  { file: 'blood-chair.jpg', name: 'Rtr. Praveen J', role: 'Blood Donor Cell Chair', initials: 'PJ', color: '#881337', accent: '#fb7185' },
  { file: 'Praveen___blood_donor_cell_chair_.jpg', name: 'Rtr. Praveen J', role: 'Blood Donor Cell Chair', initials: 'PJ', color: '#881337', accent: '#fb7185' },
  
  { file: 'membership-chair.jpg', name: 'Rtr. PAVAN KALYAN K', role: 'Membership Chair', initials: 'PK', color: '#134e4a', accent: '#2dd4bf' },
  { file: 'Pavan___club_membership_chair_.jpg', name: 'Rtr. PAVAN KALYAN K', role: 'Membership Chair', initials: 'PK', color: '#134e4a', accent: '#2dd4bf' },
  
  { file: 'foundation-chair.jpg', name: 'Rtr. Ravi Pranesh', role: 'Foundation Chair', initials: 'RP', color: '#78350f', accent: '#f59e0b' },
  { file: 'Pranesh___club_foundation_chair_.jpg', name: 'Rtr. Ravi Pranesh', role: 'Foundation Chair', initials: 'RP', color: '#78350f', accent: '#f59e0b' },
  
  { file: 'pr-chair.jpg', name: 'Rtr. Anjana R S', role: 'Public Relations Chair', initials: 'AR', color: '#042f2e', accent: '#14b8a6' },
  { file: 'Anjana__pr_.jpg', name: 'Rtr. Anjana R S', role: 'Public Relations Chair', initials: 'AR', color: '#042f2e', accent: '#14b8a6' },
  
  { file: 'ipp.png', name: 'Rtr. Dharani Shree', role: 'IPP (2025-26)', initials: 'DS', color: '#1e293b', accent: '#38bdf8' },
  { file: 'Dharani__ipp_.png', name: 'Rtr. Dharani Shree', role: 'IPP (2025-26)', initials: 'DS', color: '#1e293b', accent: '#38bdf8' },
  
  { file: 'club-advisor.jpg', name: 'Dr. Pattavaraya Ganapathy', role: 'Club Advisor', initials: 'PG', color: '#0f172a', accent: '#F7A81B' },
  { file: 'Pattavaraya_Ganapathy___club_advisor_.jpg', name: 'Dr. Pattavaraya Ganapathy', role: 'Club Advisor', initials: 'PG', color: '#0f172a', accent: '#F7A81B' },
  
  { file: 'joint-treasurer.jpg', name: 'Rtr. Marimuthu P', role: 'Joint Treasurer', initials: 'MP', color: '#14532d', accent: '#86efac' },
  { file: 'Marimuthu___joint_treasurer_.jpg', name: 'Rtr. Marimuthu P', role: 'Joint Treasurer', initials: 'MP', color: '#14532d', accent: '#86efac' },
  
  { file: 'prof-chair.jpg', name: 'Rtr. Maneeshwar S R', role: 'Prof Service Chair', initials: 'MS', color: '#451a03', accent: '#fdba74' },
  { file: 'Maneeshwar___prof_chair_.jpg', name: 'Rtr. Maneeshwar S R', role: 'Prof Service Chair', initials: 'MS', color: '#451a03', accent: '#fdba74' },
  
  { file: 'community-chair.jpg', name: 'Rtr. Fathima Nifous M', role: 'Community Service Chair', initials: 'FN', color: '#064e3b', accent: '#6ee7b7' },
  { file: 'Nifous_Fathima__Community_chair_.jpg', name: 'Rtr. Fathima Nifous M', role: 'Community Service Chair', initials: 'FN', color: '#064e3b', accent: '#6ee7b7' },
  
  { file: 'creative-chair.jpg', name: 'Rtr. Vinith Kumar K K', role: 'Creative Chair', initials: 'VK', color: '#3b0764', accent: '#e9d5ff' },
  { file: 'Vinith___creative_chair_.jpg', name: 'Rtr. Vinith Kumar K K', role: 'Creative Chair', initials: 'VK', color: '#3b0764', accent: '#e9d5ff' },
  
  { file: 'photo-chair.jpg', name: 'Rtr. Gokul Krishnan', role: 'Photography Chair', initials: 'GK', color: '#082f49', accent: '#7dd3fc' },
  { file: 'Gokula_krishnan___photo_graphy_chair_.jpg', name: 'Rtr. Gokul Krishnan', role: 'Photography Chair', initials: 'GK', color: '#082f49', accent: '#7dd3fc' },
  
  { file: 'video-chair.jpg', name: 'Rtr. Dinesh Shravan D', role: 'Videography Chair', initials: 'DS', color: '#4c0519', accent: '#fda4af' },
  { file: 'Dinesh_shravan___videography_Chair_.jpg', name: 'Rtr. Dinesh Shravan D', role: 'Videography Chair', initials: 'DS', color: '#4c0519', accent: '#fda4af' },
  
  { file: 'club-chair.jpg', name: 'Rtr. Rasmitha', role: 'Club Service Chair', initials: 'RS', color: '#701a75', accent: '#fbcfe8' },
  { file: 'Rasmitha__club_chair_.jpg', name: 'Rtr. Rasmitha', role: 'Club Service Chair', initials: 'RS', color: '#701a75', accent: '#fbcfe8' },
  
  { file: 'member1.jpg', name: 'Rotaract Member', role: 'Active Member', initials: 'RM', color: '#002855', accent: '#F7A81B' }
];

function generateMemberSvg(member) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${member.color}" />
      <stop offset="60%" stop-color="#020617" />
      <stop offset="100%" stop-color="#000000" />
    </linearGradient>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${member.accent}" />
      <stop offset="100%" stop-color="#F7A81B" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000000" flood-opacity="0.6" />
    </filter>
  </defs>

  <!-- Background -->
  <rect width="600" height="600" fill="url(#bgGrad)" />

  <!-- Subtle Rotary Gear / Tech Circles in Background -->
  <g opacity="0.08" stroke="#ffffff" stroke-width="2" fill="none">
    <circle cx="300" cy="300" r="260" stroke-dasharray="10 8" />
    <circle cx="300" cy="300" r="200" />
    <circle cx="300" cy="300" r="140" stroke-dasharray="6 4" />
  </g>

  <!-- Avatar Halo -->
  <circle cx="300" cy="240" r="130" fill="none" stroke="url(#badgeGrad)" stroke-width="6" opacity="0.8" />

  <!-- Avatar Silhouette / Icon -->
  <g filter="url(#shadow)">
    <!-- Head -->
    <circle cx="300" cy="200" r="65" fill="#ffffff" />
    <!-- Shoulders & Torso -->
    <path d="M 180,330 C 180,270 230,265 300,265 C 370,265 420,270 420,330 C 420,350 400,360 300,360 C 200,360 180,350 180,330 Z" fill="#ffffff" />
    <!-- Lapel Accent / Tie -->
    <polygon points="300,265 285,340 300,360 315,340" fill="${member.color}" />
    <!-- Lapel Rotary Pin -->
    <circle cx="260" cy="295" r="9" fill="url(#badgeGrad)" />
  </g>

  <!-- Initials Floating Pill -->
  <g transform="translate(300, 200)">
    <circle cx="0" cy="0" r="45" fill="${member.color}" />
    <text x="0" y="14" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="40" font-weight="900" text-anchor="middle" fill="#ffffff" letter-spacing="1px">${member.initials}</text>
  </g>

  <!-- Bottom Info Container Card -->
  <g transform="translate(40, 410)">
    <rect width="520" height="150" rx="20" fill="#0f172a" fill-opacity="0.9" stroke="${member.accent}" stroke-width="2" />
    
    <!-- Rotaract Club Pill -->
    <rect x="25" y="18" width="160" height="24" rx="6" fill="#002855" />
    <text x="105" y="34" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="#F7A81B" letter-spacing="0.5px">ROTARACT SNSCT</text>
    
    <!-- Member Name -->
    <text x="25" y="78" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="900" fill="#ffffff">${member.name}</text>
    
    <!-- Role / Avenue -->
    <text x="25" y="112" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="${member.accent}">${member.role}</text>
    
    <!-- District Badge Right -->
    <text x="495" y="112" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="800" text-anchor="end" fill="#94a3b8">RID 3206</text>
  </g>
</svg>`;
}

async function run() {
  console.log("Generating high-resolution team member assets...");
  const teamDir = path.resolve('public/assets/team');
  const membersDir = path.resolve('public/members');
  
  if (!fs.existsSync(teamDir)) fs.mkdirSync(teamDir, { recursive: true });
  if (!fs.existsSync(membersDir)) fs.mkdirSync(membersDir, { recursive: true });

  for (const m of teamMembers) {
    const svg = generateMemberSvg(m);
    const svgBuffer = Buffer.from(svg);

    const isPng = m.file.endsWith('.png');
    const imageBuffer = isPng
      ? await sharp(svgBuffer).png({ quality: 95 }).toBuffer()
      : await sharp(svgBuffer).jpeg({ quality: 95 }).toBuffer();

    fs.writeFileSync(path.join(teamDir, m.file), imageBuffer);
    fs.writeFileSync(path.join(membersDir, m.file), imageBuffer);
    console.log(`Generated: ${m.file}`);
  }

  console.log("All team member assets generated successfully!");
}

run().catch(console.error);
