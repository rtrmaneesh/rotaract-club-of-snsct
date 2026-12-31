import { AvenueDetail, BoardMember, GeneralBoardMember, BulletinIssue, ClubYearRecord, EventItem, GalleryPhoto, ScrapbookEdition } from '../types';
export { CLUB_ASSETS } from './assets';

export const CLUB_INFO = {
  name: "Rotaract Club of SNS College of Technology",
  shortName: "RCSNSCT",
  collegeName: "SNS College of Technology",
  district: "Rotaract District 3206",
  zone: "Zone 1 / Coimbatore",
  charterNo: "8825947",
  charteredDate: "October 12, 2022",
  sponsoredBy: "Rotary Club of Coimbatore Green City",
  currentTenure: "2026–2027",
  tenureTheme: "ORCA - ONE RIPPLE COUNTLESS ACTION",
  meetingSchedule: "Every Saturday • 4:00 PM to 5:30 PM",
  meetingVenue: "Seminar Hall 2, Mechanical & Mechatronics Block / Campus Amphitheatre",
  contactEmail: "rotaract@snsct.edu.in",
  socials: {
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    youtube: "https://youtube.com/@rotaractclubofsnsct?si=AmDNgairW6EQC6Bw",
    email: "mailto:rotaract@snsct.edu.in",
  },
  facultyAdvisor: "Dr. S. Karthikeyan, M.E., Ph.D. (Associate Professor)",
  parentRotaryPresident: "Rtn. PHF K. Sundararajan",
  presidentName: "Rtr. Smiyla Christy S E",
  secretaryAdminName: "Rtr. Vishal P C",
  secretaryCommName: "Rtr. Vishmitha B",
  activeMembersCount: 50,
  alumniCount: 165,
  bloodUnitsCount: 20,
  volunteerHoursCount: 50,
  logoUrl: "https://lh3.googleusercontent.com/d/1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH",
};

export const ANNOUNCEMENTS = [
  {
    id: "ann-1",
    tag: "Completed",
    text: "Uyiralai – Phase 2: Bone & Joint Health awareness session with Dr. Hari Prasath P concluded successfully.",
    date: "Aug 07, 2026",
  },
  {
    id: "ann-2",
    tag: "Completed",
    text: "FEMORA – Phase 02: Multi-club joint women empowerment mission at Sri Sankara Sevalayam, Karuvalur.",
    date: "Aug 09, 2026",
  },
  {
    id: "ann-3",
    tag: "Notice",
    text: "The Detective Scroll: Board mystery bonding activity & personalized plant gifting chapter successfully executed.",
    date: "Aug 12, 2026",
  },
  {
    id: "ann-4",
    tag: "Live",
    text: "பாதை (Paathai): Road Safety Awareness Initiative with Regional Transport Office, Coimbatore.",
    date: "Aug 24, 2026",
  }
];

export const EVENTS: EventItem[] = [
  // =========================================================================
  // OFFICIAL UPCOMING EVENT (2026–2027)
  // =========================================================================
  {
    id: "peralai-4th-installation-ceremony",
    title: "பேரலை (Peralai) – 4th Installation Ceremony of Rtr. Smiyla Christy as President",
    tamilTitle: "பேரலை",
    theme: "4th Installation Ceremony • CREATE LASTING IMPACT • FLY BEYOND LIMITS",
    resourcePerson: "Harish Ravichandran (Founder & CEO of Mindful AI & Mindful EDU) & Rtn. Ashok Kumar (President, RC Coimbatore Greencity)",
    avenue: "Club Service",
    date: "August 27, 2026",
    time: "10:30 AM – 12:00 PM",
    venue: "C-Block Seminar Hall, SNS College of Technology",
    isUpcoming: true,
    isFlagship: true,
    collaboratingClubs: [
      "Rotaract Club of SNS College of Technology",
      "Rotary Club of Coimbatore Greencity (Parent Club)"
    ],
    shortDescription: "அனைவரையும் அன்புடன் வரவேற்கிறோம் • Landmark 4th Installation Ceremony of Rtr. Smiyla Christy as President (2026-2027) & Executive Board investiture (27.08.2026).",
    fullDescription: "ROTARACT CLUB OF SNS COLLEGE OF TECHNOLOGY\nParented by: Rotary Club of Coimbatore Greencity\nClub ID: 8825947 | Group IV | Rotaract District 3206\n\nஅனைவரையும் அன்புடன் வரவேற்கிறோம்\n\nRotaract Club of SNS College of Technology proudly presents the landmark 4th Installation Ceremony \"பேரலை (Peralai)\" celebrating the formal investiture of Incoming President Rtr. Smiyla Christy and her Executive Board of Directors for the R.I. Year 2026–2027.\n\n• Chief Guest: Harish Ravichandran (Founder & CEO of Mindful AI & Mindful EDU)\n• Guest of Honour: Rtn. Ashok Kumar (President, Rotary Club of Coimbatore Greencity)\n• Outgoing President: Rtr. Dharani Shree\n• Incoming President: Rtr. Smiyla Christy\n• District Theme: CREATE LASTING IMPACT • FLY BEYOND LIMITS • Rotaract District 3206\n• Date: 27-August-2026 | Timing: 10:30 AM to 12:00 PM\n• Venue: C-Block Seminar Hall, SNS College of Technology\n\nAll club board members, student delegates, faculty advisors, and Rotaract leaders are cordially invited to witness this memorable investiture.",
    posterUrl: "/assets/events/peralai-poster.svg",
    seatsTotal: 250,
    seatsBooked: 210,
    attendeeCount: 210,
    registrationFee: "Open Invitation for Members & Rotaractors",
    leads: [
      { name: "Rtr. Smiyla Christy S E", role: "Incoming President", contact: "+91 94881 12345" },
      { name: "Rtr. IPP. Dharani Shree", role: "Outgoing President" },
      { name: "Rtr. Vishal P C", role: "Secretary - Administration", contact: "+91 97890 12389" },
      { name: "Rtr. Sanjay G", role: "Club Service Director", contact: "+91 94883 21900" },
      { name: "Rtr. Rasmitha", role: "Club Service Chair" }
    ],
    impactStats: "4th Presidential Investiture • Rotaract District 3206 Group IV • 2026-2027 Executive Board Induction",
    tags: ["Club Service", "பேரலை", "Peralai", "Installation Ceremony", "Smiyla Christy", "Dharani Shree", "Rotary Coimbatore Greencity", "Harish Ravichandran", "Ashok Kumar", "27.08.2026", "Upcoming"]
  },

  // =========================================================================
  // CLUB SERVICE PROJECTS
  // =========================================================================
  {
    id: "the-detective-scroll",
    title: "The Detective Scroll",
    theme: "The Chapter Begins – Mystery, Friendship & Thoughtful Interaction",
    avenue: "Club Service",
    date: "August 12, 2026",
    time: "03:30 PM – 06:30 PM",
    venue: "College Main Campus & Board Assembly Arena",
    isUpcoming: false,
    isFlagship: true,
    shortDescription: "A mystery-infused fellowship activity for board members with secret chits, discreet inquiry, and personalized plant gifting (12.08.2026).",
    fullDescription: "The activity began with all the board members assembling together, where a set of chits containing the names of the board members was prepared. Each participant was asked to randomly pick one chit, and the name they received became their secret person for the activity. Participants were instructed not to reveal the identity of the person they had selected, adding an exciting element of mystery to the activity. The main task was to discreetly learn more about the person mentioned in the chit, including their interests, preferences, personality, and favourite plant. Through casual conversations and interactions, participants had to gather these details without making the secret person aware of the purpose behind their questions. The most thoughtful part of the activity was the final surprise. Each participant was expected to gift their secret person the exact plant they liked or had mentioned. This transformed a simple gift into a personalized and meaningful gesture, showing the importance of paying attention to the interests and preferences of others. The activity created an atmosphere filled with excitement, curiosity, laughter, and friendly investigation. Members interacted with one another more closely while trying to collect clues without revealing their identity. It also encouraged members to step beyond their usual circles and understand their fellow board members better. The Detective Scroll successfully combined mystery, friendship, and thoughtful interaction. More than just an entertaining activity, it encouraged members to observe, listen, connect, and appreciate one another. The event concluded with great enthusiasm, as members looked forward to revealing their secret identities and presenting their carefully chosen plant gifts. Overall, “The Detective Scroll – The Chapter Begins” was a memorable bonding experience that strengthened relationships among the board members and created a sense of excitement for the mystery that would unfold in the coming days.",
    posterUrl: "https://lh3.googleusercontent.com/d/1BZ0juwVqGhVt2aNlIh2a6Jxq07fJbzwK",
    posterDriveId: "1BZ0juwVqGhVt2aNlIh2a6Jxq07fJbzwK",
    fallbackPosterUrl: "/assets/events/event5.jpg",
    seatsTotal: 100,
    seatsBooked: 100,
    attendeeCount: 88,
    registrationFee: "Free for Board Members",
    leads: [
      { name: "Rtr. Rasmitha", role: "Club Service Chair" },
      { name: "Rtr. Sanjay G", role: "Club Service Director", contact: "+91 94883 21900" },
      { name: "Rtr. Vishal P C", role: "Secretary - Admin" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "All Executive Board Members • Personalized Plant Gifting Completed",
    tags: ["Club Service", "The Detective Scroll", "Fellowship", "Secret Identity", "Plant Gifting", "12.08.2026"]
  },

  // =========================================================================
  // COMMUNITY SERVICE PROJECTS
  // =========================================================================
  {
    id: "femora-phase-2",
    title: "Femora Phase - 2",
    theme: "Strength, Transformation, Dignity & Women Empowerment",
    avenue: "Community Service",
    date: "August 09, 2026",
    time: "10:00 AM – 03:00 PM",
    venue: "Sri Sankara Sevalayam, Karuvalur",
    isUpcoming: false,
    isFlagship: true,
    collaboratingClubs: [
      "Rotaract Club of Info Institute of Engineering",
      "Rotaract Club of Coimbatore Central",
      "Rotaract Club of Coimbatore City",
      "Rotaract Club of Adithya",
      "Rotaract Club of PSG CAS",
      "Rotaract Club of Cug (Covai User Group)",
      "Rotaract Club of Akshaya College of Arts and Science",
      "Rotaract Club of Coimbatore Comito",
      "Rotaract Club of SNS College of Technology",
      "Rotaract Club of Coimbatore Royals",
      "Rotaract Club of SIET",
      "Rotaract Club of Coimbatore Main"
    ],
    shortDescription: "Joint community service initiative focused on women, dignity, self-confidence, awareness, and empowerment at Sri Sankara Sevalayam, Karuvalur (09.08.2026).",
    fullDescription: "FEMORA – Phase 02 is a community service initiative jointly organized by the Rotaract Club of Info Institute of Engineering along with participating Rotaract clubs from the Coimbatore region. The project is designed to create a meaningful impact in the community by focusing on women, dignity, self-confidence, awareness, and empowerment. The project will be conducted at Sri Sankara Sevalayam, Karuvalur, providing an opportunity for Rotaractors to connect with the community, understand their needs, and contribute through meaningful service. The initiative aims to create a supportive and positive environment where participants can share knowledge, encouragement, care, and essential resources. FEMORA represents the idea of strength, transformation, and growth—similar to the butterfly featured in the project's visual identity. Through this initiative, the team seeks to encourage women to recognize their potential, build confidence, and move towards a more empowered and independent future. The project also emphasizes the importance of community participation and collective service. By bringing together multiple Rotaract clubs, FEMORA – Phase 02 promotes collaboration, fellowship, and the spirit of “Service Above Self.”",
    posterUrl: "/assets/events/event3.jpg",
    fallbackPosterUrl: "/assets/events/event3.jpg",
    seatsTotal: 250,
    seatsBooked: 250,
    attendeeCount: 220,
    registrationFee: "Free Community Service",
    leads: [
      { name: "Rtr. Fathima Nifous M", role: "Community Service Chair" },
      { name: "Rtr. Pradeepkumar", role: "Community Service Director (RCSNSCT)", contact: "+91 98422 11099" },
      { name: "Rotaract Club of Info Institute of Engineering", role: "Joint Lead Organizing Club" },
      { name: "Rtr. Smiyla Christy S E", role: "President (RCSNSCT)" }
    ],
    impactStats: "12 Participating Rotaract Clubs • Sri Sankara Sevalayam, Karuvalur Outreach",
    tags: ["Community Service", "Femora Phase 2", "Women Empowerment", "Sri Sankara Sevalayam", "Multi-Club Joint Project", "09.08.2026"]
  },

  // =========================================================================
  // PROFESSIONAL SERVICE PROJECTS
  // =========================================================================
  {
    id: "thirai-minnal",
    title: "Thirai Minnal",
    theme: "Creative Editorial, Digital Media Arts & Content Creation Competition",
    avenue: "Professional Service",
    date: "July 10, 2026",
    time: "11:00 AM – 04:45 PM",
    venue: "D Block Seminar Hall, SNS College of Technology",
    isUpcoming: false,
    isFlagship: true,
    shortDescription: "Editorial competition providing a creative platform for students in photography, graphic design, video editing, and content creation (10.07.2026).",
    fullDescription: "Thirai Minnal, an editorial competition organized by the Rotaract Club of SNS College of Technology, was successfully conducted on 10th July 2026 at the D Block Seminar Hall, SNS College of Technology, from 11:00 AM to 4:45 PM. The event provided a platform for students to showcase their creativity and skills in photography, graphic design, video editing, and content creation. With an overwhelming response of 100+ registrations, participants enthusiastically took part in the competition, demonstrating innovation, technical skills, and originality through their submissions. The event created an engaging environment where students explored their creative potential while learning from one another. Thirai Minnal concluded successfully with enthusiastic participation and positive feedback, making it a memorable event that celebrated talent, encouraged creative expression, and inspired aspiring editors and content creators.",
    posterUrl: "https://lh3.googleusercontent.com/d/1TVejPalbO2radCY9c01BubC0fFYq5FX1",
    posterDriveId: "1TVejPalbO2radCY9c01BubC0fFYq5FX1",
    photoUrl: "https://lh3.googleusercontent.com/d/1TbtkdbyRjh8J3DJISt61FFdBNkfNcZLi",
    photoDriveId: "1TbtkdbyRjh8J3DJISt61FFdBNkfNcZLi",
    photos: ["https://lh3.googleusercontent.com/d/1TbtkdbyRjh8J3DJISt61FFdBNkfNcZLi"],
    fallbackPosterUrl: "/assets/events/event2.jpg",
    seatsTotal: 120,
    seatsBooked: 120,
    attendeeCount: 115,
    registrationFee: "Free Competition Entry",
    leads: [
      { name: "Rtr. Maneeshwar S R", role: "Professional Service Chair" },
      { name: "Rtr. Thusshara K", role: "Editorial Head & Chair" },
      { name: "Rtr. Rakshana", role: "Professional Service Director", contact: "+91 97890 44321" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "100+ student registrations • Photography, Graphic Design, Video Editing & Content Creation submissions",
    tags: ["Professional Service", "Thirai Minnal", "Editorial Competition", "Graphic Design", "Video Editing", "Content Creation", "Photography", "10.07.2026", "24.07.2026"]
  },
  {
    id: "mind-matters",
    title: "MIND MATTERS",
    theme: "Mental Health Awareness & Emotional Resilience",
    resourcePerson: "Ms. Sakthimeena SenthilKumar, Clinical Psychologist (UK)",
    avenue: "Professional Service",
    date: "July 24, 2026",
    time: "06:00 PM – 07:45 PM",
    venue: "Virtual Session via Google Meet",
    isUpcoming: false,
    isFlagship: true,
    collaboratingClubs: [
      "Rotaract Club of LIA (Lead India Ahead)",
      "Rotaract Club of SNS College of Technology"
    ],
    shortDescription: "Mental Health Awareness Programme delivered by Ms. Sakthimeena SenthilKumar (Clinical Psychologist, UK) on emotional patterns and resilience via Google Meet (24.07.2026).",
    fullDescription: "The Rotaract Club of LIA (Lead India Ahead), in association with the Rotaract Club of SNS College of Technology, successfully organized MIND MATTERS, a Mental Health Awareness Programme, on 24th July 2026 via Google Meet. The session was delivered by Ms. Sakthimeena SenthilKumar, Clinical Psychologist (UK), who spoke about the importance of mental well-being and adopting a healthy mindset. The speaker guided participants through recognizing emotional patterns, overcoming negative thought cycles, and embracing three shifts worth trying to build a healthier perspective towards life. She also discussed self-love, self-belief, healthy boundaries, attention-seeking behaviour, online validation, and practical ways to strengthen emotional resilience. The interactive session encouraged participants to share their thoughts and ask questions, all of which were answered with empathy and clarity. The program left participants with a renewed perspective on mental health, inspiring them to prioritize emotional wellness.",
    posterUrl: "https://lh3.googleusercontent.com/d/1S3RCrGlN6Bazo_PWy_u0KbMzCkhy2paR",
    posterDriveId: "1S3RCrGlN6Bazo_PWy_u0KbMzCkhy2paR",
    photoUrl: "https://lh3.googleusercontent.com/d/180WfXBzglxK1zp5LBZ2D4qP9HuElr_sy",
    photoDriveId: "180WfXBzglxK1zp5LBZ2D4qP9HuElr_sy",
    photos: ["https://lh3.googleusercontent.com/d/180WfXBzglxK1zp5LBZ2D4qP9HuElr_sy"],
    fallbackPosterUrl: "/assets/events/event4.jpg",
    seatsTotal: 150,
    seatsBooked: 150,
    attendeeCount: 142,
    registrationFee: "Free Virtual Programme",
    leads: [
      { name: "Rtr. Maneeshwar S R", role: "Professional Service Chair" },
      { name: "Ms. Sakthimeena SenthilKumar", role: "Clinical Psychologist (UK) & Resource Speaker" },
      { name: "Rtr. Rakshana", role: "Professional Service Director", contact: "+91 97890 44321" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "142+ participants • Interactive Q&A on emotional resilience, healthy boundaries & self-love",
    tags: ["Professional Service", "MIND MATTERS", "Mental Health", "Sakthimeena SenthilKumar", "Clinical Psychologist", "Emotional Wellness", "Google Meet", "24.07.2026"]
  },
  {
    id: "uyiralai-phase-2",
    title: "Uyiralai Phase - 2",
    theme: "Bone & Joint Health, Musculoskeletal Wellness & Preventive Healthcare",
    resourcePerson: "Dr. Hari Prasath P, Orthopaedic Surgeon",
    avenue: "Professional Service",
    date: "August 07, 2026",
    time: "10:00 AM – 01:00 PM",
    venue: "Main Seminar Hall & Health Arena, SNS College of Technology",
    isUpcoming: false,
    isFlagship: true,
    shortDescription: "Health awareness initiative on bone and joint health, preventive healthcare, posture, and musculoskeletal wellness by Dr. Hari Prasath P (07.08.2026).",
    fullDescription: "UYIRALAI – Phase 2 is a health awareness initiative organized by the Rotaract Club of SNS College of Technology, aimed at creating awareness among students about the importance of bone and joint health and encouraging preventive healthcare practices. The awareness session will be conducted by Dr. Hari Prasath P, Orthopaedic Surgeon, who will share valuable insights into maintaining strong and healthy bones and joints. The session will cover common bone and joint problems, their causes, early warning signs, preventive measures, and the importance of proper posture, physical activity, nutrition, and lifestyle habits. The event is designed to help students understand how everyday habits can affect their musculoskeletal health and how simple preventive measures can reduce the risk of injuries and orthopedic problems in the future. It will also provide participants with an opportunity to gain professional medical guidance and clarify their basic concerns related to bone and joint health. Through UYIRALAI – Phase 2, the Rotaract Club aims to promote a culture of health awareness, prevention, and informed lifestyle choices among the student community.",
    posterUrl: "https://lh3.googleusercontent.com/d/1cWVS13IG6cg2NAQ4_o8aYhGgFDuac9i1",
    posterDriveId: "1cWVS13IG6cg2NAQ4_o8aYhGgFDuac9i1",
    photoUrl: "https://lh3.googleusercontent.com/d/1UAWpGUpu_dNB7I6k-fET6gM2N4lvVPxL",
    photoDriveId: "1UAWpGUpu_dNB7I6k-fET6gM2N4lvVPxL",
    photos: ["https://lh3.googleusercontent.com/d/1UAWpGUpu_dNB7I6k-fET6gM2N4lvVPxL"],
    fallbackPosterUrl: "/assets/events/event1.jpg",
    seatsTotal: 180,
    seatsBooked: 180,
    attendeeCount: 165,
    registrationFee: "Free Awareness Session",
    leads: [
      { name: "Rtr. Maneeshwar S R", role: "Professional Service Chair" },
      { name: "Rtr. Praveen J", role: "Blood Donor Cell & Health Chair" },
      { name: "Dr. Hari Prasath P", role: "Orthopaedic Surgeon (Keynote Resource Person)" },
      { name: "Rtr. Rakshana", role: "Professional Service Director", contact: "+91 97890 44321" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "165+ students & faculty • Orthopaedic consultation & posture ergonomics",
    tags: ["Professional Service", "Uyiralai Phase 2", "Bone & Joint Health", "Dr. Hari Prasath P", "Orthopaedic Care", "07.08.2026"]
  },
  // =========================================================================
  // INTERNATIONAL SERVICE / FELLOWSHIP PROJECTS
  // =========================================================================
  {
    id: "dheema",
    title: "DHEEMA – Defeat Hepatitis, Empower Every Mind",
    theme: "Defeat Hepatitis, Empower Every Mind – Liver Health & Hepatitis Awareness",
    resourcePerson: "Rtn. Prof. Dr. V. G. Mohan Prasad",
    avenue: "International Service",
    date: "July 28, 2026",
    time: "10:30 AM – 01:30 PM",
    venue: "SNS College of Technology & Joint Interactive Hall",
    isUpcoming: false,
    isFlagship: true,
    collaboratingClubs: [
      "Rotaract Club of SNS College of Technology",
      "Rotaract Club of Coimbatore Unity",
      "Rotaract Club of LIA (Lead India Ahead)"
    ],
    shortDescription: "Hepatitis & liver health awareness session by Rtn. Prof. Dr. V. G. Mohan Prasad in collaboration with RC Coimbatore Unity and RC LIA (28.07.2026).",
    fullDescription: "The Rotaract Club of SNS College of Technology, in collaboration with the Rotaract Clubs of Coimbatore Unity and LIA (Lead India Ahead), successfully organized DHEEMA – Defeat Hepatitis, Empower Every Mind to raise awareness about hepatitis and liver health. The session was led by Rtn. Prof. Dr. V. G. Mohan Prasad, who shared valuable insights on hepatitis, its causes, prevention, early diagnosis, vaccination, and the importance of maintaining a healthy lifestyle. Students actively participated in the interactive session, gaining practical knowledge on protecting liver health. As a special takeaway, participants received books authored by Rtn. Dr. V. G. Mohan Prasad, featuring his Tamil poems and informative content on liver health. The program concluded with a vote of thanks, leaving participants better informed and inspired to promote hepatitis awareness in their communities.",
    posterUrl: "https://lh3.googleusercontent.com/d/1p2SYqs2c1AXGoVPIBnNy7wDBrapcEOBD",
    posterDriveId: "1p2SYqs2c1AXGoVPIBnNy7wDBrapcEOBD",
    photoUrl: "https://lh3.googleusercontent.com/d/19KGtut7xuPgVldYUm-V9Ey1cLo12N-gS",
    photoDriveId: "19KGtut7xuPgVldYUm-V9Ey1cLo12N-gS",
    photos: ["https://lh3.googleusercontent.com/d/19KGtut7xuPgVldYUm-V9Ey1cLo12N-gS"],
    fallbackPosterUrl: "/assets/events/event6.jpg",
    seatsTotal: 180,
    seatsBooked: 180,
    attendeeCount: 175,
    registrationFee: "Free Awareness Initiative",
    leads: [
      { name: "Rtr. Ravi Pranesh", role: "Club Foundation Chair" },
      { name: "Rtn. Prof. Dr. V. G. Mohan Prasad", role: "Keynote Medical Speaker & Author" },
      { name: "Rtr. Rosvi", role: "International Service Director", contact: "+91 96291 88402" },
      { name: "Rtr. Pradeepkumar", role: "Community Service Director", contact: "+91 98422 11099" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "Joint initiative of 3 Rotaract clubs • Distribution of liver health books & Tamil poetry authored by Dr. Mohan Prasad",
    tags: ["Community Service", "DHEEMA", "Hepatitis Awareness", "Dr. V. G. Mohan Prasad", "Liver Health", "RC Coimbatore Unity", "RC LIA", "28.07.2026"]
  },
  {
    id: "better-call-paarthaa",
    title: "BETTER CALL PAARTHAA",
    theme: "International Friendship Day – Reconnect, Heal Distances & Revive Friendships",
    avenue: "International Service",
    date: "July 30, 2026",
    time: "04:30 PM – 07:30 PM",
    venue: "Race Course, Coimbatore & Community Public Space",
    isUpcoming: false,
    isFlagship: true,
    collaboratingClubs: [
      "Rotaract Club of SNS College of Technology",
      "Participating Rotaract Clubs"
    ],
    shortDescription: "Unique Friendship Day initiative at Race Course inviting members of the public to call a long-lost friend and reconnect through meaningful conversations (30.07.2026).",
    fullDescription: "About the Event:\nBETTER CALL PAARTHAA was a unique Friendship Day initiative organized by the participating Rotaract Clubs to encourage people to reconnect with friends they had lost touch with over the years. The event aimed to remind participants that a single phone call has the power to revive friendships, heal distances, and create unforgettable moments. In a world where people often stay connected through social media but rarely have meaningful conversations, this project inspired individuals to take the first step by making a heartfelt call to someone they truly missed.\n\nEvent Description:\nAs part of BETTER CALL PAARTHAA, the organizing team approached strangers and members of the public at Race Course and invited them to call a friend they had not spoken to in a long time. Participants were encouraged to share memories, express gratitude, apologize if needed, or simply reconnect through a genuine conversation. The event created an emotional and heartwarming atmosphere as many participants smiled, laughed, and even became emotional while speaking to their long-lost friends. Every phone call became a reminder that friendships are not measured by how often we meet but by the willingness to reconnect and cherish one another. The initiative celebrated International Friendship Day by transforming ordinary phone calls into meaningful memories.\n\nImpact of the Event:\nBETTER CALL PAARTHAA successfully inspired people to reconnect with friends they had been meaning to call for months or even years. The project encouraged participants to set aside hesitation and take the first step toward rebuilding valuable relationships. The event highlighted the importance of communication, emotional well-being, and human connection in today's fast-paced world. It reminded everyone that even a short conversation can strengthen friendships, bring closure, create happiness, and make someone feel remembered and valued. Through countless heartfelt conversations and genuine smiles, the initiative beautifully captured the true spirit of International Friendship Day and demonstrated that sometimes, one phone call is all it takes to bring people closer again.",
    posterUrl: "https://lh3.googleusercontent.com/d/1jPSr0PPRLWOTCjxOZlFmdZqUFHF-LtFO",
    posterDriveId: "1jPSr0PPRLWOTCjxOZlFmdZqUFHF-LtFO",
    photoUrl: "https://lh3.googleusercontent.com/d/1uBfc1z9JNqm23tX7H77KAseBSpHeF4On",
    photoDriveId: "1uBfc1z9JNqm23tX7H77KAseBSpHeF4On",
    photos: ["https://lh3.googleusercontent.com/d/1uBfc1z9JNqm23tX7H77KAseBSpHeF4On"],
    fallbackPosterUrl: "/assets/events/event6.jpg",
    seatsTotal: 150,
    seatsBooked: 150,
    attendeeCount: 138,
    registrationFee: "Free Friendship Day Initiative",
    leads: [
      { name: "Rtr. PAVAN KALYAN K", role: "Club Membership & Outreach Chair" },
      { name: "Rtr. Rosvi", role: "International Service Director", contact: "+91 96291 88402" },
      { name: "Rtr. Vishal P C", role: "Secretary - Admin" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "Countless heartfelt phone calls & reconnections with long-lost friends at Race Course, Coimbatore",
    tags: ["International Service", "Friendship Day", "BETTER CALL PAARTHAA", "Race Course", "Community Outreach", "30.07.2026"]
  },

  // =========================================================================
  // DPP (DISTRICT PRIORITY PROJECTS)
  // =========================================================================
  {
    id: "uyiralai-dpp",
    title: "Uyir Alai (Uyiralai)",
    theme: "Road Accident Medical Awareness, Emergency First Aid & Life-Saving Preparedness",
    avenue: "DPP",
    date: "July 01, 2026",
    time: "10:00 AM – 02:00 PM",
    venue: "SNS College of Technology Campus & Health Hub",
    isUpcoming: false,
    isFlagship: true,
    shortDescription: "Road accident medical awareness initiative educating students on emergency first aid, ambulance activation, victim safety, and life-saving actions before medical help arrives (01.07.2026).",
    fullDescription: "Uyir alai is a road accident medical awareness initiative designed to educate students on how to respond effectively during road emergencies. The program focuses on emergency first aid, ambulance activation, victim safety, and life-saving actions before professional medical help arrives. By promoting awareness and practical knowledge, the initiative aims to build a community that is prepared to act quickly and responsibly during accidents.",
    posterUrl: "https://lh3.googleusercontent.com/d/1j9BnH4uoCicSKvg0iScRD6hci6-Ea8aJ",
    posterDriveId: "1j9BnH4uoCicSKvg0iScRD6hci6-Ea8aJ",
    photoUrl: "https://lh3.googleusercontent.com/d/1TmYaQ6bI4Qj8Com1vgZhuPDXy4n4Svdg",
    photoDriveId: "1TmYaQ6bI4Qj8Com1vgZhuPDXy4n4Svdg",
    photos: ["https://lh3.googleusercontent.com/d/1TmYaQ6bI4Qj8Com1vgZhuPDXy4n4Svdg"],
    fallbackPosterUrl: "/assets/events/event1.jpg",
    seatsTotal: 300,
    seatsBooked: 300,
    attendeeCount: 280,
    registrationFee: "Free Life-Saving Training",
    leads: [
      { name: "Rtr. Navaneedhan", role: "District Priority Project Chair", contact: "+91 98422 33455" },
      { name: "Rtr. Praveen J", role: "Blood Donor Cell & Emergency First Aid Chair" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "Emergency first aid training, ambulance activation protocol & emergency preparedness for students",
    tags: ["DPP", "District 3206", "Uyir Alai", "Road Accident Awareness", "Emergency First Aid", "Life Saving", "Ambulance Activation", "01.07.2026"]
  },
  {
    id: "pathai",
    title: "Paathai (பாதை)",
    tamilTitle: "பாதை",
    theme: "Safe Roads, Responsible Lives",
    resourcePerson: "Regional Transport Officer, Coimbatore",
    avenue: "DPP",
    date: "August 24, 2026",
    time: "09:30 AM – 04:30 PM",
    venue: "Main Auditorium & Placement Center, SNS College of Technology",
    isUpcoming: false,
    isFlagship: true,
    shortDescription: "Road safety awareness initiative conducted in association with the Regional Transport Office, Coimbatore on traffic rules, safe driving, and accident prevention (24.08.2026).",
    fullDescription: "பாதை is a road safety awareness initiative conducted in association with the Regional Transport Office, Coimbatore. The project aims to educate students about traffic rules, road discipline, safe driving practices, pedestrian safety, and accident prevention. Through an interactive awareness session led by a Regional Transport Officer, participants will learn how responsible behaviour on the road can help prevent accidents and save lives.\n\n• Theme: Safe Roads, Responsible Lives\n• Target Audience: College students\n• Handled by: Regional Transport Officer, Coimbatore",
    posterUrl: "https://lh3.googleusercontent.com/d/1C6oLn02JeR-QAZ7g70FnYGbo0Ko5qoy_",
    posterDriveId: "1C6oLn02JeR-QAZ7g70FnYGbo0Ko5qoy_",
    photoUrl: "https://lh3.googleusercontent.com/d/1r14sft9WgmzHgAR6ggU8FgNlVazBg_Pk",
    photoDriveId: "1r14sft9WgmzHgAR6ggU8FgNlVazBg_Pk",
    photos: ["https://lh3.googleusercontent.com/d/1r14sft9WgmzHgAR6ggU8FgNlVazBg_Pk"],
    fallbackPosterUrl: "/assets/events/event2.jpg",
    seatsTotal: 200,
    seatsBooked: 195,
    attendeeCount: 195,
    registrationFee: "Free Interactive Session",
    leads: [
      { name: "Rtr. Navaneedhan", role: "District Priority Project Chair", contact: "+91 98422 33455" },
      { name: "Rtr. Maneeshwar S R", role: "Professional Service Chair" },
      { name: "Regional Transport Officer, Coimbatore", role: "Government Keynote Speaker & Transport Authority" },
      { name: "Rtr. Rakshana", role: "Professional Service Director" },
      { name: "Rtr. Vishal P C", role: "Secretary - Admin" },
      { name: "Rtr. Smiyla Christy S E", role: "President" }
    ],
    impactStats: "195+ student drivers & commuters educated • RTO Coimbatore Road Safety Certification",
    tags: ["DPP", "District Priority Project", "Paathai", "பாதை", "Road Safety", "RTO Coimbatore", "Accident Prevention", "24.08.2026"]
  }
];

export const AVENUES: AvenueDetail[] = [
  {
    id: "Club Service",
    title: "Club Service",
    tagline: "Building unbreakable fellowship, discipline, and member bonding",
    directorName: "Rtr. Sanjay G",
    directorPhoto: "https://lh3.googleusercontent.com/d/1q6Nthp_8H8NUjiMpxjvPl_BNjjSNUIY-",
    directorFallbackPhoto: "/assets/team/club-director.jpg",
    directorRole: "Director of Club Service",
    chairName: "Rtr. Rasmitha",
    chairPhoto: "https://lh3.googleusercontent.com/d/17c94TULXW1NcSM3DPD4f_EOm5o8W3NvO",
    chairFallbackPhoto: "/assets/team/club-chair.jpg",
    chairRole: "Club Service Chair",
    description: "Club Service ensures that every member feels empowered and connected. We organize General Body Meetings, team fellowship challenges, internal sports leagues, and interactive bonding quests.",
    keyProjects: [
      {
        name: "The Detective Scroll",
        description: "Board mystery bonding activity with secret chits, discreet interest inquiry, and personalized plant gifting (12.08.2026).",
        impact: "All Executive Board Members • Personalized Plant Gifting"
      }
    ],
    statNumber: "1",
    statLabel: "Featured Signature Project"
  },
  {
    id: "Community Service",
    title: "Community Service",
    tagline: "Direct grassroots action for neighborhood welfare & public health",
    directorName: "Rtr. Pradeepkumar",
    directorPhoto: "https://lh3.googleusercontent.com/d/17ZPf8hv3kc5wt_IsxAFyr-WQ9htmf3TN",
    directorFallbackPhoto: "/assets/team/community-director.jpg",
    directorRole: "Director of Community Service",
    chairName: "Rtr. Fathima Nifous M",
    chairPhoto: "https://lh3.googleusercontent.com/d/1UXRaEbeDD0dXziyh_JYNonCIZeo4108I",
    chairFallbackPhoto: "/assets/team/community-chair.jpg",
    chairRole: "Community Service Chair",
    description: "The heartbeat of our club. We identify local community challenges, organizing menstrual hygiene awareness campaigns, health check-ups, and grassroots welfare programs.",
    keyProjects: [
      {
        name: "Femora Phase - 2",
        description: "Joint women empowerment & dignity initiative at Sri Sankara Sevalayam, Karuvalur with 12 collaborating Rotaract clubs (09.08.2026).",
        impact: "12 Participating Clubs • Sri Sankara Sevalayam Outreach"
      }
    ],
    statNumber: "1",
    statLabel: "Flagship Outreach Drive"
  },
  {
    id: "Professional Service",
    title: "Professional Service",
    tagline: "Bridging the classroom with industry skills & career mentorship",
    directorName: "Rtr. Rakshana",
    directorPhoto: "https://lh3.googleusercontent.com/d/1l5ovZSedmRV5WkKPH6kZuHIHCFTwO3-T",
    directorFallbackPhoto: "/assets/team/prof-director.jpg",
    directorRole: "Director of Professional Service",
    chairName: "Rtr. Maneeshwar S R",
    chairPhoto: "https://lh3.googleusercontent.com/d/1uunF4gV3R-a-eW8IX7QMsFWRW274K3lw",
    chairFallbackPhoto: "/assets/team/prof-chair.jpg",
    chairRole: "Professional Service Chair",
    description: "We equip students with real-world skills through interactive career guidance workshops, creative editorial competitions, mental wellness forums, and industry career mentorship.",
    keyProjects: [
      {
        name: "Thirai Minnal",
        description: "Creative editorial, photography, graphic design, video editing & content creation competition (10.07.2026).",
        impact: "100+ registrations • Student creative showcase"
      },
      {
        name: "MIND MATTERS",
        description: "Mental Health Awareness Programme with Ms. Sakthimeena SenthilKumar (Clinical Psychologist, UK) via Google Meet (24.07.2026).",
        impact: "142+ participants • Emotional resilience & mindset shifts"
      },
      {
        name: "Uyiralai Phase - 2",
        description: "Bone & Joint Health awareness session by Dr. Hari Prasath P (Orthopaedic Surgeon) on musculoskeletal wellness (07.08.2026).",
        impact: "165+ students & faculty • Orthopaedic Guidance"
      }
    ],
    statNumber: "3",
    statLabel: "Professional Skill Programs"
  },
  {
    id: "International Service",
    title: "International Service",
    tagline: "Connecting with youth worldwide to broaden global perspectives",
    directorName: "Rtr. Rosvi",
    directorPhoto: "https://lh3.googleusercontent.com/d/1ERPp1-Iq_bgN9vOFLQOEMYKMQIBRfVKV",
    directorFallbackPhoto: "/assets/team/isd-director.jpg",
    directorRole: "Director of International Service",
    description: "Promoting international understanding, emotional connection, and friendship. We organize cross-club initiatives and impactful outreach campaigns.",
    keyProjects: [
      {
        name: "DHEEMA",
        description: "Defeat Hepatitis, Empower Every Mind – Liver health awareness with Rtn. Prof. Dr. V. G. Mohan Prasad in collaboration with RC Coimbatore Unity & RC LIA (28.07.2026).",
        impact: "3 Partner Clubs • Liver health book distribution"
      },
      {
        name: "BETTER CALL PAARTHAA",
        description: "International Friendship Day initiative at Race Course inviting people to call and reconnect with long-lost friends (30.07.2026).",
        impact: "Countless heartfelt phone calls & friendships revived"
      }
    ],
    statNumber: "2",
    statLabel: "International Initiatives"
  },
  {
    id: "DPP",
    title: "DPP (District Priority Projects)",
    tagline: "District-aligned flagship humanitarian missions & strategic outreach",
    directorName: "Rtr. Navaneedhan",
    directorPhoto: "https://lh3.googleusercontent.com/d/1UtW8vI127nWwV3vApCeDnEoJZNGKIItT",
    directorFallbackPhoto: "/assets/team/dpp.jpg",
    directorRole: "Director of District Priority Projects",
    description: "Spearheading high-impact district thrust areas defined by Rotaract District 3206. DPP coordinates multi-club humanitarian initiatives, road safety education, and life-saving health awareness.",
    keyProjects: [
      {
        name: "Uyir Alai",
        description: "Road accident medical awareness initiative educating students on emergency first aid, ambulance activation, and life-saving preparedness (01.07.2026).",
        impact: "Emergency first aid & life-saving action protocol"
      },
      {
        name: "Paathai (பாதை)",
        description: "Road safety awareness initiative conducted with Regional Transport Office, Coimbatore on 'Safe Roads, Responsible Lives' (24.08.2026).",
        impact: "195+ student drivers • RTO Coimbatore Certification"
      }
    ],
    statNumber: "2",
    statLabel: "District 3206 Priority Missions"
  }
];

export const BOARD_MEMBERS: BoardMember[] = [
  // 1. Rtr. Smiyla Christy
  {
    id: "bm-1",
    name: "Rtr. Smiyla Christy S E",
    role: "PRESIDENT",
    category: "President",
    highlightLevel: "president",
    driveId: "1d6y9J4UyLOys2Ks6UZFLA77Dk0h8zpjT",
    photoUrl: "https://lh3.googleusercontent.com/d/1d6y9J4UyLOys2Ks6UZFLA77Dk0h8zpjT",
    fallbackPhotoUrl: "/assets/team/president.jpg",
    department: "Executive Committee",
    email: "rtr.smiyla@gmail.com",
    linkedin: "https://www.linkedin.com/in/smiyla-christy-s-e-5b1285292",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Leading under the theme ORCA — ONE RIPPLE COUNTLESS ACTION. Fostering community outreach, student empowerment, and impactful district collaborations.",
    badges: ["President", "Rotaract District 3206", "ORCA Leader"]
  },

  // 2. Rtr. Vishal
  {
    id: "bm-2",
    name: "Rtr. Vishal P C",
    role: "SECRETARY - ADMINISTRATION",
    category: "Secretariat Administration",
    highlightLevel: "office-bearer",
    driveId: "1yX1NpCAe6UfHHIGcAzIwgWijqtnSpSfO",
    photoUrl: "https://lh3.googleusercontent.com/d/1yX1NpCAe6UfHHIGcAzIwgWijqtnSpSfO",
    fallbackPhotoUrl: "/assets/team/secretary-admin.jpg",
    department: "Secretariat Administration",
    email: "rtr.vishal19@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Managing overall administrative records, reporting, official resolutions, and district correspondences.",
    badges: ["Secretary - Administration", "Executive Council"]
  },

  // 3. Rtr. Vishmitha
  {
    id: "bm-3",
    name: "Rtr. Vishmitha B",
    role: "SECRETARY - COMMUNICATION",
    category: "Communications",
    highlightLevel: "office-bearer",
    driveId: "1OZVtiXXb2u-alhOGAF6hRtgkuTm-Vg3D",
    photoUrl: "https://lh3.googleusercontent.com/d/1OZVtiXXb2u-alhOGAF6hRtgkuTm-Vg3D",
    fallbackPhotoUrl: "/assets/team/secretary-comm.jpg",
    department: "Communications",
    email: "rtr.vishmitha@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Directing intra-club and inter-club communication streams, media releases, and official announcements.",
    badges: ["Secretary - Communication", "Communications"]
  },

  // 4. Rtr. IPP. Dharani Shree
  {
    id: "bm-4",
    name: "Rtr. IPP. Dharani Shree",
    role: "IMMEDIATE PAST PRESIDENT",
    category: "Past Leadership",
    highlightLevel: "office-bearer",
    driveId: "1Cm1raMwSDTd6uB45HiUVGTY3Z4lhzf8-",
    photoUrl: "https://lh3.googleusercontent.com/d/1Cm1raMwSDTd6uB45HiUVGTY3Z4lhzf8-",
    fallbackPhotoUrl: "/assets/team/ipp.png",
    department: "Past Leadership",
    email: "rtr.dharanishree@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Providing strategic guidance and historical continuity for the club leadership.",
    badges: ["Immediate Past President", "Council Guide"]
  },

  // 5. Rtr. PP. Pattavaraya Ganapathy
  {
    id: "bm-5",
    name: "Rtr. PP. Pattavaraya Ganapathy",
    role: "PAST PRESIDENT",
    category: "Past Leadership",
    highlightLevel: "office-bearer",
    driveId: "16DUsSxQbP8xKUK6mavOv-MbSPn_zCPHm",
    photoUrl: "https://lh3.googleusercontent.com/d/16DUsSxQbP8xKUK6mavOv-MbSPn_zCPHm",
    fallbackPhotoUrl: "/assets/team/club-advisor.jpg",
    department: "Past Leadership • Club Advisor",
    email: "rtr.pattavarayaganapathy11@gmail.com",
    linkedin: "https://www.linkedin.com/in/pattavaraya-ganapathy-sm",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Past President and Club Advisor supporting institutional continuity, alumni linkages, and club governance.",
    badges: ["Past President", "Club Advisor", "Council Guide"]
  },

  // 6. Rtr. PP. Gokul
  {
    id: "bm-6",
    name: "Rtr. PP. Gokul",
    role: "PAST PRESIDENT",
    category: "Past Leadership",
    highlightLevel: "office-bearer",
    driveId: "1rHQPpG5N6ekmN_SO54uNEl0thMgsg5JW",
    photoUrl: "https://lh3.googleusercontent.com/d/1rHQPpG5N6ekmN_SO54uNEl0thMgsg5JW",
    fallbackPhotoUrl: "/assets/team/club-advisor.jpg",
    department: "Past Leadership",
    email: "rtrgokul12@gmail.com",
    linkedin: "https://www.linkedin.com/in/gokul-strive?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Past President fostering alumni mentorship, visionary direction, and sustaining club legacy across Rotaract District 3206.",
    badges: ["Past President", "Council Guide", "Past Leadership"]
  },

  // 7. Rtr. Vishnu Varshini
  {
    id: "bm-7",
    name: "Rtr. Vishnu Varshini J",
    role: "TREASURER",
    category: "Finance & Accounts",
    highlightLevel: "office-bearer",
    driveId: "1dNsDuxabJLtrxlE77FkeThMBSVdpzofs",
    photoUrl: "https://lh3.googleusercontent.com/d/1dNsDuxabJLtrxlE77FkeThMBSVdpzofs",
    fallbackPhotoUrl: "/assets/team/treasurer.jpg",
    department: "Finance & Accounts",
    email: "rtr.vishnuvarshini.j@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Overseeing fiscal auditing, project budgets, sponsorships, and financial transparency.",
    badges: ["Treasurer", "Finance & Accounts"]
  },

  // 8. Rtr. Marimuthu
  {
    id: "bm-8",
    name: "Rtr. Marimuthu P",
    role: "JOINT TREASURER",
    category: "Finance & Accounts",
    highlightLevel: "office-bearer",
    driveId: "1XN5ONx357Dze6SkrXbA-xREXfnfC-9w4",
    photoUrl: "https://lh3.googleusercontent.com/d/1XN5ONx357Dze6SkrXbA-xREXfnfC-9w4",
    fallbackPhotoUrl: "/assets/team/joint-treasurer.jpg",
    department: "Finance & Accounts",
    email: "rtrmarimuthup@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Assisting in event disbursement, voucher management, and donation registries.",
    badges: ["Joint Treasurer", "Finance & Accounts"]
  },

  // 9. Rtr. Srivel
  {
    id: "bm-9",
    name: "Rtr. Srivel T",
    role: "ALL AVENUE DIRECTOR",
    category: "Avenue Leadership",
    highlightLevel: "director",
    driveId: "1-_HaPxWiElheNJ11kf78cYdFFSnt-uXi",
    photoUrl: "https://lh3.googleusercontent.com/d/1-_HaPxWiElheNJ11kf78cYdFFSnt-uXi",
    fallbackPhotoUrl: "/assets/team/all-avenue.jpg",
    department: "Avenue Coordination",
    email: "rtrsrivel@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Coordinating multi-avenue operations across Community, Club, International, and Professional projects.",
    badges: ["All Avenue Director", "Operations"]
  },

  // 10. Rtr. Sanjay
  {
    id: "bm-10",
    name: "Rtr. Sanjay G",
    role: "CLUB SERVICE DIRECTOR",
    category: "Avenue Leadership",
    highlightLevel: "director",
    driveId: "1q6Nthp_8H8NUjiMpxjvPl_BNjjSNUIY-",
    photoUrl: "https://lh3.googleusercontent.com/d/1q6Nthp_8H8NUjiMpxjvPl_BNjjSNUIY-",
    fallbackPhotoUrl: "/assets/team/club-director.jpg",
    department: "Club Service",
    email: "rtr.sanjay11@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Strengthening fellowship, member engagement, club assemblies, and installation ceremonies.",
    badges: ["Club Service Director", "Fellowship"]
  },

  // 11. Rtr. Rasmitha
  {
    id: "bm-11",
    name: "Rtr. Rasmitha",
    role: "CLUB SERVICE CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "17c94TULXW1NcSM3DPD4f_EOm5o8W3NvO",
    photoUrl: "https://lh3.googleusercontent.com/d/17c94TULXW1NcSM3DPD4f_EOm5o8W3NvO",
    fallbackPhotoUrl: "/assets/team/club-chair.jpg",
    department: "Club Service",
    email: "rtr.rasmitha@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Managing fellowship meetings, celebrations, team bonding retreats, and club birthdays.",
    badges: ["Club Service Chair", "Member Bonding"]
  },

  // 12. Rtr. Pradeepkumar
  {
    id: "bm-12",
    name: "Rtr. Pradeepkumar",
    role: "COMMUNITY SERVICE DIRECTOR",
    category: "Avenue Leadership",
    highlightLevel: "director",
    driveId: "17ZPf8hv3kc5wt_IsxAFyr-WQ9htmf3TN",
    photoUrl: "https://lh3.googleusercontent.com/d/17ZPf8hv3kc5wt_IsxAFyr-WQ9htmf3TN",
    fallbackPhotoUrl: "/assets/team/community-director.jpg",
    department: "Community Service",
    email: "rtrpradeep7@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Leading flagship rural education, tree planting, lake clean-ups, and health initiatives.",
    badges: ["Community Service Director", "Outreach"]
  },

  // 13. Rtr. Fathima Nifous
  {
    id: "bm-13",
    name: "Rtr. Fathima Nifous M",
    role: "COMMUNITY SERVICE CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1UXRaEbeDD0dXziyh_JYNonCIZeo4108I",
    photoUrl: "https://lh3.googleusercontent.com/d/1UXRaEbeDD0dXziyh_JYNonCIZeo4108I",
    fallbackPhotoUrl: "/assets/team/community-chair.jpg",
    department: "Community Service",
    email: "rtr.nifous@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Leading with empathy, serving with purpose, and turning ideas into meaningful change.",
    badges: ["Community Service Chair", "Social Impact"]
  },

  // 14. Rtr. Rosvi
  {
    id: "bm-14",
    name: "Rtr. Rosvi",
    role: "INTERNATIONAL SERVICE DIRECTOR",
    category: "Avenue Leadership",
    highlightLevel: "director",
    driveId: "1ERPp1-Iq_bgN9vOFLQOEMYKMQIBRfVKV",
    photoUrl: "https://lh3.googleusercontent.com/d/1ERPp1-Iq_bgN9vOFLQOEMYKMQIBRfVKV",
    fallbackPhotoUrl: "/assets/team/isd-director.jpg",
    department: "International Service",
    email: "isd.rcsnsct@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Facilitating Twin Club agreements, cross-border cultural exchanges, and global peace forums.",
    badges: ["International Service Director", "Global Links"]
  },

  // 15. Rtr. Rakshana
  {
    id: "bm-15",
    name: "Rtr. Rakshana",
    role: "PROFESSIONAL SERVICE DIRECTOR & LEARNING FACILITATOR",
    category: "Avenue Leadership",
    highlightLevel: "director",
    driveId: "1l5ovZSedmRV5WkKPH6kZuHIHCFTwO3-T",
    photoUrl: "https://lh3.googleusercontent.com/d/1l5ovZSedmRV5WkKPH6kZuHIHCFTwO3-T",
    fallbackPhotoUrl: "/assets/team/prof-director.jpg",
    department: "Professional Development",
    email: "rtr.rakshanarajaram@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Organizing corporate readiness bootcamps, resume review clinics, and career workshops.",
    badges: ["Professional Service Director", "Learning Facilitator"]
  },

  // 16. Rtr. Maneeshwar
  {
    id: "bm-16",
    name: "Rtr. Maneeshwar S R",
    role: "PROFESSIONAL SERVICE CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1uunF4gV3R-a-eW8IX7QMsFWRW274K3lw",
    photoUrl: "https://lh3.googleusercontent.com/d/1uunF4gV3R-a-eW8IX7QMsFWRW274K3lw",
    fallbackPhotoUrl: "/assets/team/prof-chair.jpg",
    department: "Professional Service",
    email: "rtr.maneesh@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Organizing industrial visits, coding bootcamps, and technical skill enhancement sessions.",
    badges: ["Professional Service Chair", "Tech & Skill"]
  },

  // 17. Rtr. Navaneethan
  {
    id: "bm-17",
    name: "Rtr. Navaneedhan",
    role: "DISTRICT PRIORITY PROJECT CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "director",
    driveId: "1UtW8vI127nWwV3vApCeDnEoJZNGKIItT",
    photoUrl: "https://lh3.googleusercontent.com/d/1UtW8vI127nWwV3vApCeDnEoJZNGKIItT",
    fallbackPhotoUrl: "/assets/team/dpp.jpg",
    department: "District Priority Projects",
    email: "rtr.navaneethan@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Spearheading project blueprints, timelines, and logistical coordination for signature district initiatives.",
    badges: ["DPP Chair", "Strategy"]
  },

  // 18. Rtr. Thusshara
  {
    id: "bm-18",
    name: "Rtr. Thusshara K",
    role: "EDITORIAL HEAD",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1ki7NYu8t192_V4LvsP3PC9JQNgfj-XKM",
    photoUrl: "https://lh3.googleusercontent.com/d/1ki7NYu8t192_V4LvsP3PC9JQNgfj-XKM",
    fallbackPhotoUrl: "/assets/team/editorial-head.jpg",
    department: "Editorial & Publications",
    email: "rtr.thusshara@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Chief editor of club newsletter and tenure documentation publications.",
    badges: ["Editorial Head", "Publications"]
  },

  // 19. Rtr. Shamyuktha
  {
    id: "bm-19",
    name: "Rtr. Shamyuktha",
    role: "YOUNG LEADER CONTACT",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1HIrlo2seF3gFnj3iCJCgc2uhExWYUI5B",
    photoUrl: "https://lh3.googleusercontent.com/d/1HIrlo2seF3gFnj3iCJCgc2uhExWYUI5B",
    fallbackPhotoUrl: "/assets/team/young-leader.jpg",
    department: "Youth & Interact Liaison",
    email: "rtr.shamyuktha@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Liaising with school Interact clubs and fostering next-generation student leadership.",
    badges: ["Young Leader Contact", "Youth Liaison"]
  },

  // 20. Rtr. Rohit
  {
    id: "bm-20",
    name: "Rtr. Rohit T",
    role: "SERGEANT-AT-ARMS",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1IkOpuymcvDYGOwWaNef-iiYyUvbFwE8C",
    photoUrl: "https://lh3.googleusercontent.com/d/1IkOpuymcvDYGOwWaNef-iiYyUvbFwE8C",
    fallbackPhotoUrl: "/assets/team/sgt-arms.jpg",
    department: "Protocol & Order",
    email: "rtr.rohit1629@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Preserving meeting decorum, official protocol, regalia management, and assembly order.",
    badges: ["Sergeant-at-Arms", "Protocol"]
  },

  // 21. Rtr. Praveen
  {
    id: "bm-21",
    name: "Rtr. Praveen J",
    role: "BLOOD DONOR CELL CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1lh0f70VC5dMHnJzpHJ4GW68ri4PTiwAz",
    photoUrl: "https://lh3.googleusercontent.com/d/1lh0f70VC5dMHnJzpHJ4GW68ri4PTiwAz",
    fallbackPhotoUrl: "/assets/team/blood-chair.jpg",
    department: "Emergency Blood Donor Network",
    email: "rtrpraveenj@gmail.com",
    phone: "+91 63837 67465",
    contact: "+91 63837 67465",
    linkedin: "https://www.linkedin.com/in/praveenjoshuaj",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Coordinating 24/7 blood requirement responses, camp logistics, and donor registry.",
    badges: ["Blood Donor Cell Chair", "Emergency Response"]
  },

  // 22. Rtr. Pavan Kalyan
  {
    id: "bm-22",
    name: "Rtr. PAVAN KALYAN K",
    role: "CLUB MEMBERSHIP CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1l4-euBJ_PRzRgJaVnUTdpE0C8Xx6D6Xa",
    photoUrl: "https://lh3.googleusercontent.com/d/1l4-euBJ_PRzRgJaVnUTdpE0C8Xx6D6Xa",
    fallbackPhotoUrl: "/assets/team/membership-chair.jpg",
    department: "Membership & Onboarding",
    email: "rtr.pavankalyan16@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Managing induction drives, orientation modules, and retention engagement programs.",
    badges: ["Club Membership Chair", "Recruitment"]
  },

  // 23. Rtr. Ravi Pranesh
  {
    id: "bm-23",
    name: "Rtr. Ravi Pranesh",
    role: "CLUB FOUNDATION CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1zmOKJVoXfpEb4j0i8QcwA4xtos0icOtY",
    photoUrl: "https://lh3.googleusercontent.com/d/1zmOKJVoXfpEb4j0i8QcwA4xtos0icOtY",
    fallbackPhotoUrl: "/assets/team/foundation-chair.jpg",
    department: "The Rotary Foundation (TRF)",
    email: "rtr.ravipranesh.e@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Promoting TRF awareness, PolioPlus initiatives, and global grant project alignments.",
    badges: ["Club Foundation Chair", "TRF Grants"]
  },

  // 24. Rtr. Anjana
  {
    id: "bm-24",
    name: "Rtr. Anjana R S",
    role: "CLUB PUBLIC RELATIONS CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1lfrJTZTS-J83fqW8UUf2cx07Fxyfn3jJ",
    photoUrl: "https://lh3.googleusercontent.com/d/1lfrJTZTS-J83fqW8UUf2cx07Fxyfn3jJ",
    fallbackPhotoUrl: "/assets/team/pr-chair.jpg",
    department: "Public Relations",
    email: "rtranjanars@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Managing press releases, campus outreach, partner organizations, and community relations.",
    badges: ["Club PR Chair", "Media Relations"]
  },

  // 25. Rtr. Dikshan
  {
    id: "bm-25",
    name: "Rtr. Dikshan",
    role: "MEDIA CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1_zb2QjL4afj2Pr13_czvVAfOsv0dswko",
    photoUrl: "https://lh3.googleusercontent.com/d/1_zb2QjL4afj2Pr13_czvVAfOsv0dswko",
    fallbackPhotoUrl: "/assets/team/media-chair.jpg",
    department: "Media & Branding",
    email: "rtr.dikshan.nair@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Overseeing digital design, promotional creatives, video production, and social channels.",
    badges: ["Media Chair", "Brand Identity"]
  },

  // 26. Rtr. Vinith Kumar
  {
    id: "bm-26",
    name: "Rtr. Vinith Kumar K K",
    role: "CREATIVE CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1q51Y7Wtjjtlv8k2jsom0CvU7jksTgrAT",
    photoUrl: "https://lh3.googleusercontent.com/d/1q51Y7Wtjjtlv8k2jsom0CvU7jksTgrAT",
    fallbackPhotoUrl: "/assets/team/creative-chair.jpg",
    department: "Creative Studio",
    email: "rtr.vinithkumar@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Crafting graphic assets, poster designs, event badges, and brand visuals.",
    badges: ["Creative Chair", "Visual Design"]
  },

  // 27. Rtr. Gokula Krishnan
  {
    id: "bm-27",
    name: "Rtr. Gokula Krishnan",
    role: "PHOTOGRAPHY CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1YZd4bmBme7KSCgl5cmA5fXtqNIpL6FIg",
    photoUrl: "https://lh3.googleusercontent.com/d/1YZd4bmBme7KSCgl5cmA5fXtqNIpL6FIg",
    fallbackPhotoUrl: "/assets/team/photo-chair.jpg",
    department: "Visual Documentation",
    email: "rtr.gokulakrishnan05@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Capturing candid moments, event archives, official portraits, and tenure photo albums.",
    badges: ["Photography Chair", "Visual Archives"]
  },

  // 28. Rtr. Dinesh Shravan
  {
    id: "bm-28",
    name: "Rtr. Dinesh Shravan D",
    role: "VIDEOGRAPHY CHAIR",
    category: "Chairs & Directorships",
    highlightLevel: "chair",
    driveId: "1nENHM1K9OlgqAyIr2V2zJ-yINFGj6n87",
    photoUrl: "https://lh3.googleusercontent.com/d/1nENHM1K9OlgqAyIr2V2zJ-yINFGj6n87",
    fallbackPhotoUrl: "/assets/team/video-chair.jpg",
    department: "Motion Media",
    email: "rtr.dineshshravan@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Producing event aftermovies, promotional reels, and live stream coverage.",
    badges: ["Videography Chair", "Aftermovies"]
  },

  // 29. Rtr. Michael Jones M - Faculty Coordinator
  {
    id: "bm-29",
    name: "Rtr. Michael Jones M",
    role: "FACULTY COORDINATOR",
    category: "Faculty Coordinators",
    highlightLevel: "office-bearer",
    driveId: "1HzzpJ8Q3HluHIytrj4p8eiVySGehTQCB",
    photoUrl: "https://lh3.googleusercontent.com/d/1HzzpJ8Q3HluHIytrj4p8eiVySGehTQCB",
    fallbackPhotoUrl: "/assets/team/club-advisor.jpg",
    department: "Faculty Advisory • Mechatronics",
    email: "michael.m.mct@snsct.org",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Faculty Coordinator guiding collegiate Rotaract initiatives, institutional alignment, campus mentorship, and student leadership development.",
    badges: ["Faculty Coordinator", "SNSCT Advisory", "Institutional Liaison"]
  },

  // 30. Rtr. Mohamed Ariffuddeen M - Faculty Coordinator
  {
    id: "bm-30",
    name: "Rtr. Mohamed Ariffuddeen M",
    role: "FACULTY COORDINATOR",
    category: "Faculty Coordinators",
    highlightLevel: "office-bearer",
    driveId: "1DrlXTfXs-CMKOI1aP3OpZF9_u_OWU4m3",
    photoUrl: "https://lh3.googleusercontent.com/d/1DrlXTfXs-CMKOI1aP3OpZF9_u_OWU4m3",
    fallbackPhotoUrl: "/assets/team/club-advisor.jpg",
    department: "Faculty Advisory",
    email: "arif12md07@gmail.com",
    linkedin: "https://www.linkedin.com/company/rotaract-club-of-snsct/",
    instagram: "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D",
    bio: "Faculty Coordinator supporting institutional governance, student engagement, inter-departmental collaboration, and district youth programs.",
    badges: ["Faculty Coordinator", "SNSCT Advisory", "Youth Mentorship"]
  }
];

export const GENERAL_BOARD_MEMBERS: GeneralBoardMember[] = [];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Sorting 420+ Storybooks for Rural School",
    category: "Community",
    date: "Aug 10, 2026",
    year: "2026",
    caption: "Volunteers in the mechanical basement categorizing donated illustrated books by grade level before packing them for Doddaballapur.",
    photographer: "Rtr. Pooja Hegde",
    imageUrl: "/assets/gallery/photo1.jpg",
    location: "Campus Central Library Basement"
  },
  {
    id: "gal-2",
    title: "Aarambh 2025: Board Pinning & Collar Exchange",
    category: "Installation",
    date: "Jul 26, 2025",
    year: "2025",
    caption: "President Rtr. Ananya receiving the ceremonial presidential collar from Rtn. Vikramaditya Rao at the college auditorium.",
    photographer: "Rtr. Sandeep Roy",
    imageUrl: "/assets/gallery/photo2.jpg",
    location: "Main Campus Auditorium"
  },
  {
    id: "gal-3",
    title: "Rotaract Premier League Cricket Finals",
    category: "Fellowship & Sports",
    date: "Apr 19, 2026",
    year: "2026",
    caption: "Post-match presentation where winning team 'Strikers RCCH' celebrated their trophy win in the scorching summer sun.",
    photographer: "Rtr. Devansh Patel",
    imageUrl: "/assets/gallery/photo3.jpg",
    location: "College Cricket Grounds"
  },
  {
    id: "gal-4",
    title: "Resume Teardown Workshop in Seminar Hall",
    category: "Workshops",
    date: "Mar 14, 2026",
    year: "2026",
    caption: "Alumni mentor reviewing a mechanical student's placement resume during our weekend professional development clinic.",
    photographer: "Rtr. Tanvi Deshmukh",
    imageUrl: "/assets/gallery/photo4.jpg",
    location: "Seminar Hall 2"
  },
  {
    id: "gal-5",
    title: "Lake Cleanliness & Seed Ball Throwing Drive",
    category: "Community",
    date: "Feb 08, 2026",
    year: "2026",
    caption: "32 members assembled at 6:30 AM with gloves and trash pickers, clearing 180kg of non-biodegradable waste near Hebbal lake.",
    photographer: "Rtr. Meera Nambiar",
    imageUrl: "/assets/gallery/photo5.jpg",
    location: "Hebbal Lake Perimeter"
  },
  {
    id: "gal-6",
    title: "Annual Monsoon Trek to Savandurga",
    category: "Fellowship & Sports",
    date: "Sep 28, 2025",
    year: "2025",
    caption: "Club photo at the monolithic peak summit after a grueling 3-hour dawn hike. Pure fellowship and hot chai.",
    photographer: "Rtr. Aditya Kulkarni",
    imageUrl: "/assets/gallery/photo6.jpg",
    location: "Savandurga Monolith"
  },
  {
    id: "gal-7",
    title: "Twin Club Digital Fellowship with RC Colombo",
    category: "Workshops",
    date: "Nov 15, 2025",
    year: "2025",
    caption: "Screen photo of our joint zoom session discussing green energy solutions and celebrating Diwali / Deepavali across borders.",
    photographer: "Rtr. Farhan Ahmed",
    imageUrl: "/assets/gallery/photo7.jpg",
    location: "Online Zoom Room"
  },
  {
    id: "gal-8",
    title: "Blood Donation Verification & Registration Desk",
    category: "Community",
    date: "Sep 07, 2025",
    year: "2025",
    caption: "Student volunteers verifying donor weight and hemoglobin cards at the indoor sports complex reception counter.",
    photographer: "Rtr. Rohan Varma",
    imageUrl: "/assets/gallery/photo8.jpg",
    location: "Indoor Sports Complex"
  }
];

export const CLUB_HISTORY: ClubYearRecord[] = [
  {
    year: "2025–2026",
    theme: "ORCA - ONE RIPPLE COUNTLESS ACTION",
    motto: "Action Over Rhetoric • Create Lasting Impact",
    president: "Rtr. IPP. Dharani Shree",
    secretary: "Rtr. Vishal P C",
    totalEvents: 45,
    bloodUnitsCollected: 1400,
    activeMembers: 54,
    districtAwards: [
      "Gold Citation – Highest Membership Retention",
      "District Star Club Award (Nominated)",
      "Best Social Media Campaign – Rakta Daan"
    ],
    notableInitiative: "Established permanent rural reading corners in 4 taluk schools and crossed 800+ cumulative blood donation units."
  },
  {
    year: "2024–2025",
    theme: "Pillars of Impact & Unity",
    motto: "Hands in Service, Hearts in Fellowship",
    president: "Rtr. PP. Pattavaraya Ganapathy",
    secretary: "Rtr. Preethi M",
    totalEvents: 38,
    bloodUnitsCollected: 890,
    activeMembers: 48,
    districtAwards: [
      "Outstanding Community Service Project Gold",
      "Zone 1 Best Club Service Initiative",
      "Best Bulletin Award – The Heritage Quill"
    ],
    notableInitiative: "Launched the annual 'Pathfinder' alumni mentorship series and organized high-impact community drives across Coimbatore."
  },
  {
    year: "2023–2024",
    theme: "Charter & Foundations",
    motto: "Empower Every Voice",
    president: "Rtr. Preethi M",
    secretary: "Rtr. Keerthana S.",
    totalEvents: 30,
    bloodUnitsCollected: 650,
    activeMembers: 42,
    districtAwards: [
      "District Debut Club of the Year",
      "Special Recognition for Flood Relief Volunteering"
    ],
    notableInitiative: "Organized our first 200+ unit campus blood drive and mobilized community support across Coimbatore Zone."
  },
  {
    year: "2022–2023",
    theme: "The Genesis: Charter Tenure",
    motto: "From Idea to Impact",
    president: "Charter Leadership",
    secretary: "Charter Secretariat",
    totalEvents: 14,
    bloodUnitsCollected: 0,
    activeMembers: 35,
    districtAwards: [
      "Charter Certificate presented by District Governor on Oct 12, 2022"
    ],
    notableInitiative: "Chartered with 35 founding engineering students under the sponsorship of Rotary Club of Coimbatore Greencity."
  }
];

export const BULLETINS: BulletinIssue[] = [
  {
    id: "issue-14",
    title: "The Heritage Quill – Issue 14 (Freshers & Monsoon Special)",
    issueNo: "Vol. 4, Issue 2",
    month: "August",
    year: "2026",
    coverImage: "/assets/bulletins/bulletin1.jpg",
    pages: 16,
    fileSize: "4.2 MB PDF",
    editorNote: "Featuring a recap of Project Akshara, incoming freshers orientation tips, and an essay by our community director on grassroots empathy.",
    featuredArticle: "Behind the Scenes: Delivering 420 Books to Doddaballapur Primary"
  },
  {
    id: "issue-13",
    title: "The Heritage Quill – Issue 13 (Installation Special)",
    issueNo: "Vol. 4, Issue 1",
    month: "July",
    year: "2025",
    coverImage: "/assets/bulletins/bulletin2.jpg",
    pages: 20,
    fileSize: "5.8 MB PDF",
    editorNote: "Full transcript of President Dharani Shree's acceptance speech, introduction of the 2025-26 Board, and messages from District Rotaract Representative.",
    featuredArticle: "Meet Your 2025–26 Executive Board: Aspirations & Tenures"
  },
  {
    id: "issue-12",
    title: "The Heritage Quill – Issue 12 (Year-End Review Edition)",
    issueNo: "Vol. 3, Issue 6",
    month: "May",
    year: "2025",
    coverImage: "/assets/bulletins/bulletin3.jpg",
    pages: 24,
    fileSize: "6.5 MB PDF",
    editorNote: "Comprehensive audit of 38 projects completed in 2024-25, award ceremony photo spread, and heartfelt valedictory notes from outgoing seniors.",
    featuredArticle: "Rtr. Pattavaraya Ganapathy's Secretarial Valedictory Report"
  }
];

export const FOUR_WAY_TEST = [
  {
    num: "1",
    question: "Is it the TRUTH?",
    desc: "We prioritize complete honesty, transparency in all club communications, and genuine accountability in every project we undertake."
  },
  {
    num: "2",
    question: "Is it FAIR to all concerned?",
    desc: "We ensure equal opportunity for every student member, fairness in event judging, and unbiased allocation of volunteer resources."
  },
  {
    num: "3",
    question: "Will it build GOODWILL and BETTER FRIENDSHIPS?",
    desc: "Fellowship is the glue of Rotaract. We stand for mutual respect, kindness across branches, and lifelong collegiate bonds."
  },
  {
    num: "4",
    question: "Will it be BENEFICIAL to all concerned?",
    desc: "Every initiative must create tangible positive value for our campus, the local community, and our developing student leaders."
  }
];

export const SCRAPBOOK_EDITIONS: ScrapbookEdition[] = [
  {
    id: "sb-25-26",
    year: "2025–2026",
    title: "Official Club Scrap Book 2025–2026",
    theme: "ORCA - ONE RIPPLE COUNTLESS ACTION",
    president: "Rtr. IPP. Dharani Shree",
    secretary: "Rtr. Vishal P C",
    description: "Complete visual archive, secretarial dossiers, project documentation, and district milestones for tenure 2025–2026.",
    coverImage: "https://lh3.googleusercontent.com/d/1U2JWkDZXZuDK9Z11GwSGwKujQ8JPshi-",
    driveUrl: "https://drive.google.com/file/d/1U2JWkDZXZuDK9Z11GwSGwKujQ8JPshi-/view?usp=sharing",
    driveId: "1U2JWkDZXZuDK9Z11GwSGwKujQ8JPshi-",
    embedUrl: "https://drive.google.com/file/d/1U2JWkDZXZuDK9Z11GwSGwKujQ8JPshi-/preview",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1U2JWkDZXZuDK9Z11GwSGwKujQ8JPshi-",
    totalProjects: 45,
    bloodUnitsCollected: 1400,
    citationsCount: 6,
    spreads: [
      {
        pageNumber: 1,
        title: "Aarambh 2025: 4th Annual Installation Ceremony",
        category: "Club Service",
        image: "/assets/projects/project4.jpg",
        date: "July 26, 2025",
        summary: "Formal collaring of President and induction of 18 Board Members in the gracious presence of Rotaract District 3206 leaders.",
        keyHighlights: ["Charter handover & badge pinning", "Unveiling of tenure motto 'Action Over Rhetoric'", "Over 200 Rotarians and students in attendance"]
      },
      {
        pageNumber: 2,
        title: "Project Akshara: Rural School Library Handover",
        category: "Community Service",
        image: "/assets/projects/project3.jpg",
        date: "August 12, 2025",
        summary: "Cataloged and donated 420 illustrated books and hands-on science experiment kits to 95 village students in rural schools.",
        keyHighlights: ["420 books cataloged", "2 customized wooden library racks set up", "Interactive science demonstrations conducted"]
      },
      {
        pageNumber: 3,
        title: "Rakta-Daan: Mega Campus Blood Donation Drive",
        category: "Community Service",
        image: "/assets/projects/project1.jpg",
        date: "September 15, 2025",
        summary: "Campus-wide voluntary blood donation camp in partnership with Government General Hospital Blood Bank.",
        keyHighlights: ["260 blood units collected", "Free hemoglobin and blood typing checks", "Government donor certification awarded"]
      },
      {
        pageNumber: 4,
        title: "Campus to Corporate: Alumni Mentorship Conclave",
        category: "Professional Service",
        image: "/assets/projects/project2.jpg",
        date: "November 08, 2025",
        summary: "60 student attendees participated in mock interviews and resume critique sessions with 8 alumni working at top tech firms.",
        keyHighlights: ["1-on-1 resume tear down desks", "HR & technical interview simulations", "LinkedIn branding and networking clinic"]
      },
      {
        pageNumber: 5,
        title: "Rotaract Premier League (RPL Season 3)",
        category: "Club Service",
        image: "/assets/projects/project5.jpg",
        date: "April 18, 2026",
        summary: "Two days of high-energy gully cricket & futsal tournament with 12 college teams from Coimbatore Zone.",
        keyHighlights: ["12 collegiate teams competed", "Fundraiser for animal shelter welfare", "Championship trophy ceremony"]
      },
      {
        pageNumber: 6,
        title: "Twin Club Accord & Cross-Border Fellowship",
        category: "International Service",
        image: "/assets/projects/project6.jpg",
        date: "May 10, 2026",
        summary: "Bilateral letterhead exchange and joint digital climate webinar in partnership with Rotaract Club of Colombo Central.",
        keyHighlights: ["Sri Lanka RID 3220 partnership", "Bilateral peace letterhead signed", "Cultural exchange presentation"]
      }
    ]
  },
  {
    id: "sb-24-25",
    year: "2024–2025",
    title: "Official Club Scrap Book 2024–2025",
    theme: "Pillars of Impact & Unity",
    president: "Rtr. PP. Pattavaraya Ganapathy",
    secretary: "Rtr. Preethi M",
    description: "Expanded international partnerships, regional lake reforestation drives, and extensive career development clinics.",
    coverImage: "https://lh3.googleusercontent.com/d/1iqv7BrtFykAWUxMw6HlnRpOMESReIGL9",
    driveUrl: "https://drive.google.com/file/d/1iqv7BrtFykAWUxMw6HlnRpOMESReIGL9/view?usp=drive_link",
    driveId: "1iqv7BrtFykAWUxMw6HlnRpOMESReIGL9",
    embedUrl: "https://drive.google.com/file/d/1iqv7BrtFykAWUxMw6HlnRpOMESReIGL9/preview",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1iqv7BrtFykAWUxMw6HlnRpOMESReIGL9",
    totalProjects: 38,
    bloodUnitsCollected: 890,
    citationsCount: 5,
    spreads: [
      {
        pageNumber: 1,
        title: "Vriksha: Lake Buffer Tree Plantation Drive",
        category: "Community Service",
        image: "/assets/gallery/photo5.jpg",
        date: "October 14, 2024",
        summary: "Planted and tagged 650 native saplings around urban lake beds to prevent topsoil erosion and support pollinators.",
        keyHighlights: ["650 native saplings planted", "32 active volunteers", "Lake perimeter cleanliness drive"]
      },
      {
        pageNumber: 2,
        title: "SpeakUp: Youth Inter-College Parliamentary League",
        category: "Professional Service",
        image: "/assets/gallery/photo4.jpg",
        date: "March 11, 2025",
        summary: "Over 80 student delegates debated national policy, ethics in artificial intelligence, and urban sustainability.",
        keyHighlights: ["80+ debating delegates", "External jury panel from District 3206", "Cash prize and merit awards"]
      },
      {
        pageNumber: 3,
        title: "Savandurga Monsoon Outdoor Leadership Expedition",
        category: "Club Service",
        image: "/assets/gallery/photo6.jpg",
        date: "September 28, 2024",
        summary: "Annual eco-trail hike and team building summit bringing 45 members together for high-altitude fellowship.",
        keyHighlights: ["45 participants", "Zero-waste eco trail", "Outdoor team bonding exercises"]
      },
      {
        pageNumber: 4,
        title: "Annual Secretarial Review & Awards Banquet",
        category: "Club Service",
        image: "/assets/gallery/photo2.jpg",
        date: "May 25, 2025",
        summary: "Celebration of 38 successfully executed humanitarian missions and formal citation presentations.",
        keyHighlights: ["5 District Citations received", "Outstanding Club of Zone Award", "Valedictory speech by outgoing Board"]
      }
    ]
  },
  {
    id: "sb-23-24",
    year: "2023–2024",
    title: "Official Club Scrap Book 2023–2024",
    theme: "Charter & Foundations",
    president: "Rtr. Preethi M",
    secretary: "Rtr. Keerthana S",
    description: "Foundational charter collaring, inaugural installation ceremony, constitution ratification, and initial humanitarian drives.",
    coverImage: "https://lh3.googleusercontent.com/d/1Ki2zgyevuKNQkWoViyjjSnPyfY74-hkW",
    driveUrl: "https://drive.google.com/file/d/1Ki2zgyevuKNQkWoViyjjSnPyfY74-hkW/view?usp=drive_link",
    driveId: "1Ki2zgyevuKNQkWoViyjjSnPyfY74-hkW",
    embedUrl: "https://drive.google.com/file/d/1Ki2zgyevuKNQkWoViyjjSnPyfY74-hkW/preview",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Ki2zgyevuKNQkWoViyjjSnPyfY74-hkW",
    totalProjects: 30,
    bloodUnitsCollected: 650,
    citationsCount: 4,
    spreads: [
      {
        pageNumber: 1,
        title: "Inaugural Charter Collaring & Rotary Induction",
        category: "Club Service",
        image: "/assets/hero.jpg",
        date: "August 15, 2023",
        summary: "Formal charter handover by Parent Rotary Club of Coimbatore Greencity and adoption of the club bylaws.",
        keyHighlights: ["Chartering of RCSNSCT", "Induction of founding student members", "Parent Rotary Presidential Address"]
      },
      {
        pageNumber: 2,
        title: "Project Annapoorna: Campus Hunger Relief",
        category: "Community Service",
        image: "/assets/events/event1.jpg",
        date: "December 22, 2023",
        summary: "Distributed 300+ nutritious meal kits to daily wage workers and night shift security staff across campus.",
        keyHighlights: ["300+ meal packages distributed", "Entire general body volunteer participation", "Local municipal recognition"]
      },
      {
        pageNumber: 3,
        title: "Debut Blood Donation Camp",
        category: "Community Service",
        image: "/assets/gallery/photo8.jpg",
        date: "February 18, 2024",
        summary: "First organized 200+ unit campus blood drive supporting regional government trauma centers.",
        keyHighlights: ["200+ units mobilized", "Red Cross certified", "Foundational blood donor network established"]
      }
    ]
  }
];
