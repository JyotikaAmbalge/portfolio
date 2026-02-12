import craftuaryImg from "../assets/craftuary.jpeg"
import stumptalkImg from "../assets/stumptalk.png"
import apnaposterImg from "../assets/apnaposter.png"

export const projects = [
  {
    id: "craftuary",
    image: craftuaryImg,
    title: "Craftuary",
    shortDesc: "Craftuary is a web app for creating professional resumes, building websites from templates, and hiring developers for custom projects.",
    fullDesc: "Craftuary is a web application that allows users to create professional resumes, build personal or business websites using predefined templates, and hire developers for custom website development.",
    responsibilities: [
      "Developed the web application using ReactJS and Tailwind CSS for a responsive and modern UI.",
      "Implemented user authentication and authorization for secure access.",
      "Integrated with a backend database to manage templates, developer profiles, and user data.",
      "Built an Admin Dashboard to add, edit, and manage templates and developer details through a user-friendly interface.",
    ],
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Hostinger", "Firebase", "REST APIs"],
    live: "https://your-site.vercel.app",
    github: "https://github.com/yourname/portfolio",
  },

  {
    id: "stumptalk",
    image: stumptalkImg,
    title: "Stump Talk",
    shortDesc: "Stump Talk is a React Native sports app where users create virtual teams and can watch real matches. It features real-time updates, leaderboards.",
    fullDesc:
      "Stump Talk is a fantasy sports app where users can create virtual teams, join contests, and compete with friends and other players. It offers live match updates, interactive leaderboards, and rewards based on team performance.",
    responsibilities: [
      "Developed responsive mobile UI using React Native for team creation, contests, and leaderboards.",
      "Implemented navigation flows and optimized screen transitions for better user experience.",
      "Designed reusable UI components and maintained consistent styling across screens.",
      "Prepared frontend architecture for future backend API integration.",
    ],
    tech: ["React Native"],
    live: "",
    github: "https://github.com/yourname/task-api",
  },

  {
    id: "apnaposter",
    image: apnaposterImg,
    title: "Apna Poster",
    shortDesc: "Apna Poster is a web application that allows users to create personalized quotes and posters using customizable templates.",
    fullDesc:
      "Apna Poster is a dynamic web platform designed to empower users to craft personalized posters and quotes with ease. Leveraging a wide range of predefined templates, the application supports seamless preview, editing, sharing, and downloading of user-generated content. It also showcases public quotes on the homepage, encouraging community interaction and engagement. The platform integrates secure user authentication, centralized data management, and an intuitive admin interface for daily template updates, ensuring a professional and scalable solution for personalized content creation.",
    responsibilities: [
      "Developed a responsive and interactive user interface leveraging ReactJS to ensure a seamless user experience across devices.",
      "Implemented secure user authentication and session management to protect user data and maintain privacy.",
      "Designed and integrated a backend system to manage user-generated content, including posters, quotes, and profile data.",
      "Built a comprehensive Admin Dashboard to facilitate efficient template management, enabling daily updates with minimal operational overhead.",
      "Developed functionality for live poster previews before saving, enhancing usability and reducing user errors.",
      "Integrated dynamic user profile displays on posters, enhancing personalization and community visibility.",
      "Integrated Razorpay payment gateway to enable secure online transactions and order processing.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "Supabase", "Razorpay"],
    live: "",
    github: "https://github.com/yourname/task-api",
  },

];
