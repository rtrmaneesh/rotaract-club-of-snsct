/**
 * Centralized Asset Registry
 * All assets are organized locally in /public/assets/
 * Relative paths starting with /assets/... work seamlessly across development,
 * static ZIP exports, and Netlify/Cloud deployments.
 */

export const CLUB_ASSETS = {
  // Brand & Logos
  logo: "/assets/logo.png",
  rotaractLogo: "/assets/rotaract-logo.png",
  orcaLogo: "/assets/orca-logo.png",

  // Hero & Banners
  hero: "/assets/aistudio/group_photo_77eabaac.jpeg",

  // Events Posters
  events: {
    event1: "/assets/events/event1.jpg",
    event2: "/assets/events/event2.jpg",
    event3: "/assets/events/event3.jpg",
    event4: "/assets/events/event4.jpg",
    event5: "/assets/events/event5.jpg",
    event6: "/assets/events/event6.jpg",
  },

  // Projects Assets
  projects: {
    project1: "/assets/projects/project1.jpg",
    project2: "/assets/projects/project2.jpg",
    project3: "/assets/projects/project3.jpg",
    project4: "/assets/projects/project4.jpg",
    project5: "/assets/projects/project5.jpg",
    project6: "/assets/projects/project6.jpg",
  },

  // Team & Leadership Photos
  team: {
    president: "/assets/team/president.jpg",
    secAdmin: "/assets/team/secretary-admin.jpg",
    secComm: "/assets/team/secretary-comm.jpg",
    treasurer: "/assets/team/treasurer.jpg",
    allAvenue: "/assets/team/all-avenue.jpg",
    clubDirector: "/assets/team/club-director.jpg",
    communityDirector: "/assets/team/community-director.jpg",
    isdDirector: "/assets/team/isd-director.jpg",
    profDirector: "/assets/team/prof-director.jpg",
    dpp: "/assets/team/dpp.jpg",
    mediaChair: "/assets/team/media-chair.jpg",
    editorialHead: "/assets/team/editorial-head.jpg",
    youngLeader: "/assets/team/young-leader.jpg",
    sgtArms: "/assets/team/sgt-arms.jpg",
    bloodChair: "/assets/team/blood-chair.jpg",
    membershipChair: "/assets/team/membership-chair.jpg",
    foundationChair: "/assets/team/foundation-chair.jpg",
    prChair: "/assets/team/pr-chair.jpg",
    ipp: "/assets/team/ipp.png",
    clubAdvisor: "/assets/team/club-advisor.jpg",
    jointTreasurer: "/assets/team/joint-treasurer.jpg",
    profChair: "/assets/team/prof-chair.jpg",
    communityChair: "/assets/team/community-chair.jpg",
    creativeChair: "/assets/team/creative-chair.jpg",
    photoChair: "/assets/team/photo-chair.jpg",
    videoChair: "/assets/team/video-chair.jpg",
    clubChair: "/assets/team/club-chair.jpg",
  },

  // Gallery Photos
  gallery: {
    photo1: "/assets/gallery/photo1.jpg",
    photo2: "/assets/gallery/photo2.jpg",
    photo3: "/assets/gallery/photo3.jpg",
    photo4: "/assets/gallery/photo4.jpg",
    photo5: "/assets/gallery/photo5.jpg",
    photo6: "/assets/gallery/photo6.jpg",
    photo7: "/assets/gallery/photo7.jpg",
    photo8: "/assets/gallery/photo8.jpg",
  },

  // Bulletins & Publications
  bulletins: {
    bulletin1: "/assets/bulletins/bulletin1.jpg",
    bulletin2: "/assets/bulletins/bulletin2.jpg",
    bulletin3: "/assets/bulletins/bulletin3.jpg",
  },
} as const;
