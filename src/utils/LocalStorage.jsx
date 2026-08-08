const employees = [
  {
    id: 1,
    firstname: "Rahul",
    name: "Rahul Sharma", 
    email: "r@r.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Login Page",
        description: "Create a responsive login page using React and Tailwind CSS.",
        date: "2026-07-25",
        category: "Design",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Implement Auth Flow",
        description: "Wire up login and logout with JWT token handling.",
        date: "2026-07-28",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Navbar",
        description: "Resolve navbar alignment issues on mobile devices.",
        date: "2026-07-20",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "API Integration",
        description: "Connect frontend with authentication API.",
        date: "2026-07-18",
        category: "Backend",
      },
    ],
  },

  {
    id: 2,
    firstname: "Priya",
    name: "Priya Patel",
    email: "priya@gmail.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Dashboard",
        description: "Develop employee dashboard UI.",
        date: "2026-07-24",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Write Documentation",
        description: "Prepare project documentation.",
        date: "2026-07-19",
        category: "Documentation",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Testing",
        description: "Perform unit testing on login module.",
        date: "2026-07-17",
        category: "Testing",
      },
    ],
  },

  {
    id: 3,
    firstname: "Aman",
    name: "Aman Verma",
    email: "aman@gmail.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Database Setup",
        description: "Configure MongoDB database.",
        date: "2026-07-23",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Bug Fix",
        description: "Fix authentication bug.",
        date: "2026-07-18",
        category: "Bug Fix",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Deploy Backend",
        description: "Deploy Node.js backend to server.",
        date: "2026-07-16",
        category: "Deployment",
      },
    ],
  },

  {
    id: 4,
    firstname: "Sneha",
    name: "Sneha Singh",
    email: "sneha@gmail.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Profile Page",
        description: "Build employee profile page.",
        date: "2026-07-25",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Optimize Images",
        description: "Compress and optimize website images.",
        date: "2026-07-20",
        category: "Optimization",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Security Audit",
        description: "Review application security.",
        date: "2026-07-15",
        category: "Security",
      },
    ],
  },

  {
    id: 5,
    firstname: "Rohan",
    name: "Rohan Gupta",
    email: "rohan@gmail.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Reports",
        description: "Generate monthly employee reports.",
        date: "2026-07-26",
        category: "Reports",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Update Website",
        description: "Update landing page content.",
        date: "2026-07-21",
        category: "Content",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Email Notifications",
        description: "Implement email notification service.",
        date: "2026-07-17",
        category: "Backend",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    firstname: "Admin",
    name: "Admin",
    email: "admin@gmail.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};