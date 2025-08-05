// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
// import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
// import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
// import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
// import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
// import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
// import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
// import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
// import vercelLogo from './assets/tech_logo/vercel.png';
// import postgreLogo from './assets/tech_logo/postgre.png';
// import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/craftpc.png';
import agcLogo from './assets/company_logo/logo.png';
import newtonschoolLogo from './assets/company_logo/logo2.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/images.jpg';
import bsaLogo from './assets/education_logo/images.jpg';
import vpsLogo from './assets/education_logo/download.jpg';
import vpslogoimg from './assets/education_logo/westminter.jpg';


// Project Section Logo's
import githubdetLogo from './assets/work_logo/Ecobazar.png';
import csprepLogo from './assets/work_logo/Furniro.png';
import movierecLogo from './assets/work_logo/studyscyn.png';
import taskremLogo from './assets/work_logo/food.png';
import npmLogo from './assets/work_logo/logistic.png';
import webverLogo from './assets/work_logo/clothing.png';
import cmLogo from './assets/work_logo/IT.png';
import imagesearchLogo from './assets/work_logo/grocery.png';
import removebgLogo from './assets/work_logo/craft.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      // { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      // { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      // { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      // { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      // { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      // { name: 'Compass', logo: mcLogo },
      // { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Fullstack Developer",
      company: "Craft PC",
      date: "April 2022 - Feb 2023",
      desc: "I have developed a full-stack e-commerce website where users can purchase prebuilt PCs, laptops, and individual computer parts. The platform also includes a custom PC builder feature that allows users to select compatible components and build their own PC before placing an order. This project provides a complete online shopping experience with user authentication, product browsing, cart functionality, and admin controls, all built using the MERN stack.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Tailwind CSS",
        "PHP",
        "GitHub"
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "FrontEnd Develper",
      company: "Ecobazar",
      date: "Jan 2025 - Feb 2025",
      desc: "EcoBazar is a modern and responsive frontend design for an online store that specializes in selling fresh fruits and vegetables. The interface features clean layouts, attractive product displays, and intuitive navigation to provide users with a seamless shopping experience. Built with a focus on simplicity and usability, EcoBazar is designed to highlight the freshness and quality of the products while making browsing and selection easy for customers.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "GitHub"
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Frontend Intern",
      company: "Food Hut",
      date: "Feb 2025 - April 2025",
      desc: "Food Hut is a sleek and vibrant frontend design for a fast food restaurant website. It showcases a variety of delicious fast food items like burgers, pizzas, fries, and beverages with an eye-catching layout and user-friendly interface. The design focuses on creating an engaging experience for visitors, making it easy to browse the menu, explore featured deals, and place orders. Ideal for attracting hungry customers, Food Hut combines bold visuals with smooth navigation to represent a modern fast food brand.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
        "Reactjs",
        "Tailwind CSS"
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "NCBA&E University, Lahore",
      date: "Feb 2024- July 2026",
      grade: "3.03 CGPA",
      desc: "I am currently pursuing a Bachelor of Science in Computer Science (BSCS) at NCBA&E, with my studies spanning from 2024 to 2026. This program is helping me build a strong foundation in programming, software development, databases, web technologies, and emerging fields like artificial intelligence and data science. Through this degree, I am developing both theoretical knowledge and practical skills essential for a successful career in the tech industry.",
      degree: "Beachelor of Computer Applications - DSCS",
    },
    {
      id: 1,
      img: bsaLogo,
      school: "NABA&E University, Lahore",
      date: "Sept 2022 - Aug 2024",
      grade: "3.03 CGPA",
      desc: "I have completed my Associate Degree Program (ADP) in Software Engineering from NCBA&E, spanning from 2022 to 2024. During this time, I gained a strong foundation in programming, software development, and system design. The program equipped me with practical skills and technical knowledge essential for building real-world software solutions and prepared me for further studies or professional roles in the tech industry.",
      degree: "Associate Degree - ADP (Software Enginnering)",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Govt Islamia Degree College , Kasur",
      date: "Apr 2016 - March 2018",
      grade: "51%",
      desc: "I have completed my Intermediate in Computer Science (ICS) from 2016 to 2018. During this program, I developed a solid understanding of core computer science concepts such as programming fundamentals, databases, and mathematics. It laid the groundwork for my interest in the tech field and helped shape my decision to pursue further education in software development and computer science.",
      degree: "ICS(XII) - ICS with Computer Science",
    },
    {
      id: 3,
      img: vpslogoimg,
      school: "Vatsalya Public School Govardhan, Mathura",
      date: "Apr 2015 - March 2016",
      grade: "62%",
      desc: "I completed my Matriculation in 2015–2016 with a focus on science subjects. This foundational stage of my education helped me build strong analytical and problem-solving skills, setting the base for my future studies in computer science and technology.",
      degree: "Matric(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "EcoBazar",
      description:
        "EcoBazar is a visually appealing and fully responsive frontend website designed for purchasing fresh fruits and vegetables. The clean UI ensures a smooth and user-friendly experience across all devices. Though it’s frontend-only, the design showcases modern layout techniques and a focus on usability.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
      github: "",
      webapp: "https://ecobazar-website.firebaseapp.com/",
    },
    {
      id: 1,
      title: "Furniro",
      description:
        "Furniro is a modern and responsive frontend website designed for showcasing and browsing furniture products. With a clean and elegant layout, it offers a visually appealing user experience. Though it's frontend-only, the design highlights product categories, smooth navigation, and aesthetic appeal across all devices.",
      image: csprepLogo,
      tags: ["React JS", "HTML", "CSS", "JavaScript" ,"Tailwind Css"],
      github: "https://github.com/Zaviyar-Ansari/furniro_website",
      webapp: "https://furniro-website-co.firebaseapp.com/",
    },
    {
      id: 2,
      title: "StudySync ",
      description:
        "StudySync is a sleek and responsive frontend educational website designed to provide a clean and engaging learning interface. It features intuitive navigation, organized content sections, and a modern design that enhances the user experience. Though it's only a frontend project, it reflects strong attention to layout, responsiveness, and visual clarity.",
      image: movierecLogo,
      tags: ["React JS", "HTML", "CSS", "JavaScript","Tailwind CSS"],
      github: "",
      webapp: "https://studyscyn.netlify.app/",
    },
    {
      id: 3,
      title: "Logistic",
      description:
        "This Logistics website is a frontend-only project built with React, designed to showcase logistics and transportation services. It features a clean, professional, and responsive design with well-structured sections for services, tracking, and contact. The interface ensures a smooth user experience, highlighting modern UI principles tailored for logistics businesses.",
      image: npmLogo,
      tags: ["React JS","HTML","CSS","Tailwind Css"],
      github: "https://github.com/Zaviyar-Ansari/logistic",
      webapp: "https://logistics-io.netlify.app/",
    },
    {
      id: 4,
      title: "Food Website",
      description:
        "This Food website is a frontend-only restaurant website designed to showcase delicious meals and menu offerings. It features a visually appealing, responsive layout with sections for the menu, specials, and contact details. The clean design enhances user experience and reflects the vibrant essence of a modern restaurant.",
      image: taskremLogo,
      tags: ["JavaScript","Tailwind Css","React JS", "Chrome Extension", "HTML", "CSS"],
      github: "",
      webapp: "https://initial-project-io.netlify.app/",
    },
    {
      id: 5,
      title: "clothing-website-io",
      description:
        "Clothing Website IO is a modern, frontend-only fashion website designed to display trendy clothing collections. Built with a clean and responsive layout, it offers an elegant and user-friendly interface for browsing categories, featured products, and seasonal styles. The design emphasizes visual appeal and smooth navigation, perfect for a stylish online shopping experience.",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/Zaviyar-Ansari/Clothig",
      webapp: "https://clothing-website-io.netlify.app/",
    },
    {
      id: 6,
      title: "it-website-io",
      description:
        "IT Website is a frontend-only project built to represent an IT services or tech solutions company. It features a clean, modern, and responsive design with well-organized sections for services, technologies, team, and contact information. The layout reflects professionalism and focuses on delivering a user-friendly browsing experience that showcases the brand’s digital expertise.",
      image: cmLogo,
      tags: ["React JS","HTML", "CSS", "JavaScript", "Framer Motion" ],
      github: "https://github.com/Zaviyar-Ansari/it-website-project",
      webapp: "https://it-website-io.netlify.app/",
    },
    {
      id: 7,
      title: "Groceries Website",
      description:
        "Groceries Website is a frontend-only project designed to provide a smooth and visually appealing experience for users looking to buy daily essentials. It features a clean, responsive layout with sections for fresh produce, packaged goods, and household items. The design ensures easy navigation and a modern look suited for an online grocery store",
      image: imagesearchLogo,
      tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/Zaviyar-Ansari/Groceries",
      webapp: "https://groceries-io.netlify.app/",
    },
    {
      id: 8,
      title: "Craft PC",
      description:
        "I have developed a full-stack e-commerce website where users can purchase prebuilt PCs, laptops, and individual computer parts. The platform also includes a custom PC builder feature that allows users to select compatible components and build their own PC before placing an order. This project provides a complete online shopping experience with user authentication, product browsing, cart functionality, and admin controls, all built using the MERN stack.",
      image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/Zaviyar-Ansari/New-Web-Project1",
      webapp: "",
    },
  ];  