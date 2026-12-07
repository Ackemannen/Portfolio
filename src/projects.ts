import collaboard from "./assets/project-images/collaboard.webp";
import voxitychat from "./assets/project-images/voxitychat.webp";
import eCommerce from "./assets/project-images/e-commerce.webp";
import realEstate from "./assets/project-images/real-estate.webp";
import incomeTracker from "./assets/project-images/income-tracker.webp";
import bookLibrary from "./assets/project-images/book-library.webp";
import tiktokClone from "./assets/project-images/tiktok-clone.webp";
import toDoList from "./assets/project-images/to-do-list.webp";
import calculator from "./assets/project-images/calculator.webp";

// `featured` puts a project in the big slot above the board. `demo` is a test login shown on the card.
export const projects = [
  {
    id: 1,
    title: "Collaboard",
    description:
      "A cork board you share with a link. Sticky notes, pinned threads and arrows on an endless canvas, with live cursors, board chat and every note syncing in real time.",
    image: collaboard,
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    category: "Web Dev",
    featured: true,
    code: "https://github.com/Ackemannen/noteboard-app",
    live: "https://collaboard-gamma.vercel.app/",
  },
  {
    id: 2,
    title: "E-commerce site",
    description:
      "A clothing store built with React. Browse products, add them to your cart and look through collections.",
    image: eCommerce,
    tech: ["React", "JavaScript", "HTML", "CSS"],
    category: "Web Dev",
    featured: false,
    code: "https://github.com/Ackemannen/e-commerce",
    live: "https://ackemannen.github.io/e-commerce/",
  },
  {
    id: 3,
    title: "VoxityChat",
    description:
      "A full-stack MERN chat app. Create an account, add friends, then chat and call other users.",
    image: voxitychat,
    tech: ["React", "MongoDB", "Node.js", "Express.js", "Tailwind"],
    category: "Web Dev",
    featured: false,
    demo: "axel@demo.com / demo01",
    code: "https://github.com/Ackemannen/chat-app",
    live: "https://chat-app-vidr.onrender.com",
  },
  {
    id: 4,
    title: "Real estate agency",
    description:
      "A real estate site built with React. Browse the listings, then read more on the about and contact pages.",
    image: realEstate,
    tech: ["React", "JavaScript", "HTML", "CSS"],
    category: "Web Dev",
    featured: false,
    code: "https://github.com/Ackemannen/FastighetsSida",
    live: "https://ackemannen.github.io/FastighetsSida/",
  },
  {
    id: 5,
    title: "Income Tracker",
    description:
      "Add and remove incomes and expenses, see your total balance and look back through your history.",
    image: incomeTracker,
    tech: ["React", "JavaScript", "HTML", "CSS"],
    category: "Mobile",
    featured: false,
    code: "https://github.com/Ackemannen/IncomeTracker",
    live: "https://ackemannen.github.io/IncomeTracker/",
  },
  {
    id: 6,
    title: "Book library",
    description:
      "Log in, add books to your own library, then rate and comment on them. Auth and database run on Firebase.",
    image: bookLibrary,
    tech: ["React", "Firebase", "JavaScript", "CSS"],
    category: "Web Dev",
    featured: false,
    demo: "test@test.com / test123",
    code: "https://github.com/Ackemannen/library-app",
    live: "https://ackemannen.github.io/library-app/",
  },
  {
    id: 7,
    title: "TikTok clone",
    description:
      "Scroll through videos, like them and read the comments, then check out your own profile and videos.",
    image: tiktokClone,
    tech: ["React", "JavaScript", "HTML", "CSS"],
    category: "Mobile",
    featured: false,
    code: "https://github.com/Ackemannen/tiktokClone",
    live: "https://ackemannen.github.io/tiktokClone/",
  },
  {
    id: 8,
    title: "To-do list",
    description:
      "Add tasks, tick them off and remove them. Everything is saved to local storage, so your list is still there next time.",
    image: toDoList,
    tech: ["JavaScript", "HTML", "CSS"],
    category: "Mobile",
    featured: false,
    code: "https://github.com/Ackemannen/to-do-list",
    live: "https://ackemannen.github.io/to-do-list/",
  },
  {
    id: 9,
    title: "Calculator",
    description:
      "A calculator in plain JavaScript. I wired up every number button at once with querySelectorAll instead of one by one.",
    image: calculator,
    tech: ["JavaScript", "HTML", "CSS"],
    category: "Mobile",
    featured: false,
    code: "https://github.com/Ackemannen/Calculator",
    live: "https://ackemannen.github.io/Calculator/",
  },
];
