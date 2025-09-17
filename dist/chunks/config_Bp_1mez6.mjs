const SITE_CONFIG = {
  title: "Abhishek Sharma",
  email: "asharm5@clemson.edu",
  github: "https://github.com/sha-abhishek",
  scholar: "https://scholar.google.com/citations?user=your-id"
};
const EDUCATION = [
  {
    degree: "Pursuing Ph.D. in Automotive Engineering",
    institution: "Clemson University",
    period: "2022 - Present",
    focus: "Robot Learning, Dynamics Learning, Visual Navigation, Reinforcement Learning "
  },
  {
    degree: "B.Tech in Mechanical Engineering",
    institution: "Indian Institute of Technology, Jodhpur",
    period: "2014 - 2018"
  }
];
const PUBLICATIONS = [
  {
    title: "Your Paper Title Here",
    authors: ["Your Name", "Co-Author"],
    venue: "Conference/Journal Name",
    year: 2024,
    url: "#",
    pdf: "/papers/paper1.pdf",
    abstract: "Brief abstract of your paper..."
  }
  // Add more publications
];
const PROJECTS = [
  {
    title: "Robot Learning Project",
    description: "Description of your robot learning project...",
    tech: ["Python", "PyTorch", "ROS"],
    github: "https://github.com/your-username/project",
    demo: "/videos/project-demo.mp4",
    image: "/images/project1.jpg"
  }
  // Add more projects
];

export { EDUCATION as E, PUBLICATIONS as P, SITE_CONFIG as S, PROJECTS as a };
