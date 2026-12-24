// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Robotics, perception and mechanical design.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed papers and granted patents.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-honors-amp-awards",
          title: "Honors &amp; awards",
          description: "Scholarships, academic honors and competition results at Tongji University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/honors/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae of Mingyu Li, Tongji University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-won-municipal-first-prize-in-14th-shanghai-college-student-mechanical-engineering-innovation-competition",
          title: 'Won Municipal First Prize in 14th Shanghai College Student Mechanical Engineering Innovation Competition...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-utility-model-patent-application-folding-cane-chair-accepted-by-the-china-national-intellectual-property-administration-application-no-202521174680-9",
          title: 'Utility model patent application “Folding Cane Chair” accepted by the China National Intellectual...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-won-national-first-prize-in-higher-education-cup-national-college-student-advanced-graphics-technology-and-product-information-modeling-innovation-competition-additive-manufacturing-track",
          title: 'Won National First Prize in Higher Education Cup National College Student Advanced Graphics...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-won-regional-second-prize-in-20th-national-university-students-intelligent-car-race-baidu-smart-transportation-track",
          title: 'Won Regional Second Prize in 20th National University Students Intelligent Car Race -...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-won-national-third-prize-in-bmhri-cup-logistics-technology-creativity-contest",
          title: 'Won National Third Prize in BMHRI Cup Logistics Technology Creativity Contest',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-submitted-a-first-author-and-corresponding-author-paper-to-ieee-icarm-2026-hardware-software-co-design-of-a-dual-vision-infinite-roll-hand-for-edge-native-grasping",
          title: 'Submitted a first-author and corresponding-author paper to IEEE ICARM 2026: “Hardware-Software Co-Design of...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-our-panoptic-grasp-paper-appeared-in-the-proceedings-of-ieee-icarm-2026-i-was-the-first-and-corresponding-author",
          title: 'Our Panoptic-Grasp paper appeared in the proceedings of IEEE ICARM 2026. I was...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-our-team-received-third-prize-in-the-national-mechanical-design-innovation-competition-after-winning-first-prize-in-shanghai",
          title: 'Our team received Third Prize in the National Mechanical Design Innovation Competition after...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-our-team-won-third-prize-nationally-in-the-five-minute-research-presentation-competition",
          title: 'Our team won Third Prize nationally in the Five Minute Research Presentation competition....',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-i-started-my-undergraduate-thesis-on-hand-depth-estimation-with-head-mounted-stereo-cameras",
          title: 'I started my undergraduate thesis on hand depth estimation with head-mounted stereo cameras....',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-i-was-granted-a-chinese-utility-model-patent-for-a-folding-cane-chair-cn-225048723-u",
          title: 'I was granted a Chinese utility model patent for a folding cane chair,...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "news-tongji-university-named-me-an-undergraduate-academic-star-for-2026-read-the-college-announcement-in-chinese",
          title: 'Tongji University named me an Undergraduate Academic Star for 2026. Read the college...',
          description: "",
          section: "News",handler: () => { window.location.href = "/news/"; },},{id: "projects-precision-grasping-with-2d-camera-and-embedded-system",
          title: 'Precision Grasping with 2D Camera and Embedded System',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/#project--precision-grasping-with-2d-camera-and-embedded-system";
            },},{id: "projects-dual-vision-infinite-roll-hand-for-edge-native-grasping",
          title: 'Dual-Vision Infinite-Roll Hand for Edge-Native Grasping',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/#project--dual-vision-infinite-roll-hand-for-edge-native-grasping";
            },},{id: "projects-emawd-manual-work-simulation-in-smart-manufacturing",
          title: 'emaWD Manual Work Simulation in Smart Manufacturing',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/#project--emawd-manual-work-simulation-in-smart-manufacturing";
            },},{id: "projects-robotic-videography",
          title: 'Robotic Videography',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "https://mingyuli.com/robotic-videography/";
            },},{id: "projects-edge-ai-snake-robot-for-cross-domain-operations",
          title: 'Edge-AI Snake Robot for Cross-Domain Operations',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/#project--edge-ai-snake-robot-for-cross-domain-operations";
            },},{id: "projects-head-mounted-stereo-for-hand-depth-estimation",
          title: 'Head-Mounted Stereo for Hand Depth Estimation',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/#project--head-mounted-stereo-for-hand-depth-estimation";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%32%33%35%32%36%35%39@%74%6F%6E%67%6A%69.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MingyuLi018", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0009-4791-9253", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
