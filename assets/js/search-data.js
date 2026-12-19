// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Research projects, engineering work and competition awards.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "论文发表（按年份倒序）/ Publications in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "李明宇的个人简历 / Curriculum Vitae of Li Mingyu.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-won-municipal-first-prize-in-14th-shanghai-college-student-mechanical-engineering-innovation-competition",
          title: 'Won Municipal First Prize in 14th Shanghai College Student Mechanical Engineering Innovation Competition...',
          description: "",
          section: "News",},{id: "news-utility-model-patent-application-folding-cane-chair-accepted-by-the-china-national-intellectual-property-administration-application-no-202521174680-9",
          title: 'Utility model patent application “Folding Cane Chair” accepted by the China National Intellectual...',
          description: "",
          section: "News",},{id: "news-won-national-first-prize-in-higher-education-cup-national-college-student-advanced-graphics-technology-and-product-information-modeling-innovation-competition-additive-manufacturing-track",
          title: 'Won National First Prize in Higher Education Cup National College Student Advanced Graphics...',
          description: "",
          section: "News",},{id: "news-won-regional-second-prize-in-20th-national-university-students-intelligent-car-race-baidu-smart-transportation-track",
          title: 'Won Regional Second Prize in 20th National University Students Intelligent Car Race -...',
          description: "",
          section: "News",},{id: "news-won-national-third-prize-in-bmhri-cup-logistics-technology-creativity-contest",
          title: 'Won National Third Prize in BMHRI Cup Logistics Technology Creativity Contest',
          description: "",
          section: "News",},{id: "news-submitted-a-first-author-and-corresponding-author-paper-to-ieee-icarm-2026-hardware-software-co-design-of-a-dual-vision-infinite-roll-hand-for-edge-native-grasping",
          title: 'Submitted a first-author and corresponding-author paper to IEEE ICARM 2026: “Hardware-Software Co-Design of...',
          description: "",
          section: "News",},{id: "news-won-provincial-first-prize-and-national-third-prize-in-the-15th-shanghai-college-student-mechanical-engineering-innovation-competition-amp-amp-12th-national-college-student-mechanical-design-innovation-competition-smart-shrimp-peeling-智械解虾",
          title: 'Won Provincial First Prize and National Third Prize in the 15th Shanghai College...',
          description: "",
          section: "News",},{id: "projects-precision-grasping-with-2d-camera-and-embedded-system",
          title: 'Precision Grasping with 2D Camera and Embedded System',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/car_race_arm/";
            },},{id: "projects-dual-vision-infinite-roll-hand-for-edge-native-grasping",
          title: 'Dual-Vision Infinite-Roll Hand for Edge-Native Grasping',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dexterous_hand/";
            },},{id: "projects-emawd-manual-work-simulation-in-smart-manufacturing",
          title: 'emaWD Manual Work Simulation in Smart Manufacturing',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/emaWD/";
            },},{id: "projects-robotic-videography",
          title: 'Robotic Videography',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotic-videography/";
            },},{id: "projects-edge-ai-snake-robot-for-cross-domain-operations",
          title: 'Edge-AI Snake Robot for Cross-Domain Operations',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smart_snake/";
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
