// =====================================================
//  DATA (Mock API Layer)
// =====================================================
let courses = [
  {
    id:1, title:'React Fundamentals', teacher:'Prof. Arjun Mehta',
    institute:'IIT Delhi', progress:68, emoji:'⚛️', banner:1,
    category:'Programming',
    skills:['JSX','Components','Hooks','State Management','Props'],
    desc:'Master the core concepts of React.js from scratch to building real-world applications.',
    assignments:[
      {id:1,title:'Todo App with Hooks',due:'June 20, 2025',status:'submitted',score:82,feedback:'Good work on useEffect!'},
      {id:2,title:'Custom Hook Implementation',due:'June 27, 2025',status:'pending',score:null,feedback:null},
      {id:3,title:'Context API Project',due:'July 4, 2025',status:'not-started',score:null,feedback:null},
    ],
    tests:[
      {id:1,title:'Quiz 1: JSX & Components',date:'June 10',score:90,total:100},
      {id:2,title:'Quiz 2: State & Props',date:'June 15',score:78,total:100},
      {id:3,title:'Mid-term Test',date:'July 1',score:null,total:100},
    ],
    doubts:[
      {id:1,student:'Riya Sharma',question:'How does useEffect dependency array work?',answer:'The dependency array tells React when to re-run the effect. An empty array [] means run once on mount. Adding values means run when those values change.',answered:true},
      {id:2,student:'Aarav Singh',question:'When should I use useState vs useReducer?',answer:null,answered:false},
    ]
  },
  {
    id:2, title:'Python for Beginners', teacher:'Prof. Priya Joshi',
    institute:'NIT Trichy', progress:45, emoji:'🐍', banner:0,
    category:'Programming',
    skills:['Variables','Loops','Functions','OOP','File I/O'],
    desc:'A comprehensive introduction to Python programming for absolute beginners.',
    assignments:[
      {id:1,title:'Basic Calculator',due:'June 18, 2025',status:'submitted',score:95,feedback:'Excellent solution!'},
      {id:2,title:'File Processing Script',due:'June 25, 2025',status:'pending',score:null,feedback:null},
    ],
    tests:[
      {id:1,title:'Quiz 1: Syntax Basics',date:'June 8',score:88,total:100},
    ],
    doubts:[
      {id:1,student:'Kabir Nair',question:'What is the difference between list and tuple?',answer:null,answered:false},
    ]
  },
  {
    id:3, title:'Data Science Intro', teacher:'Dr. Sanjay Verma',
    institute:'BITS Pilani', progress:30, emoji:'📊', banner:2,
    category:'Data Science',
    skills:['Pandas','NumPy','Matplotlib','Statistics','ML Basics'],
    desc:'Begin your data science journey with hands-on Python data analysis.',
    assignments:[
      {id:1,title:'EDA on Titanic Dataset',due:'June 22, 2025',status:'not-started',score:null,feedback:null},
    ],
    tests:[],
    doubts:[]
  },
  {
    id:4, title:'UX Design Basics', teacher:'Ms. Ananya Krishnan',
    institute:'NIFT Delhi', progress:15, emoji:'🎨', banner:3,
    category:'Design',
    skills:['User Research','Wireframing','Prototyping','Figma','Usability'],
    desc:'Learn the fundamentals of UX design and create user-centered digital experiences.',
    assignments:[],
    tests:[],
    doubts:[]
  },
  {
    id:5, title:'Machine Learning A-Z', teacher:'Dr. Rahul Bose',
    institute:'ISI Kolkata', progress:5, emoji:'🤖', banner:4,
    category:'Data Science',
    skills:['Regression','Classification','Clustering','Neural Nets','Sklearn'],
    desc:'A complete ML course covering theory and practical implementation.',
    assignments:[],
    tests:[],
    doubts:[]
  },
];

let users = [
  {id:1,name:'Aisha Verma',email:'aisha@email.com',role:'student',status:'online',joined:'Jan 12, 2025'},
  {id:2,name:'Rohan Gupta',email:'rohan@email.com',role:'student',status:'offline',joined:'Feb 3, 2025'},
  {id:3,name:'Priya Sharma',email:'priya@email.com',role:'teacher',status:'online',joined:'Dec 1, 2024'},
  {id:4,name:'Arjun Mehta',email:'arjun@email.com',role:'teacher',status:'online',joined:'Nov 15, 2024'},
  {id:5,name:'Kavya Nair',email:'kavya@email.com',role:'student',status:'online',joined:'Mar 20, 2025'},
  {id:6,name:'Dev Patel',email:'dev@email.com',role:'student',status:'offline',joined:'Apr 5, 2025'},
  {id:7,name:'Neha Joshi',email:'neha@email.com',role:'teacher',status:'offline',joined:'Jan 28, 2025'},
  {id:8,name:'Siddharth Rao',email:'siddharth@email.com',role:'student',status:'online',joined:'May 10, 2025'},
];

let issues = [
  {id:1,title:'Video playback failing on mobile',user:'Aisha Verma',priority:'critical',status:'open',desc:'Students are unable to play course videos on iOS Safari. Affects approximately 200 users.',date:'June 15, 2025',resolved:false},
  {id:2,title:'Assignment submission deadline not syncing',user:'Rohan Gupta',priority:'high',status:'open',desc:'The due date shown in assignments does not match what was set by the teacher.',date:'June 14, 2025',resolved:false},
  {id:3,title:'Email notifications delayed',user:'Kavya Nair',priority:'medium',status:'open',desc:'Students are receiving assignment graded notifications 24+ hours after the teacher grades.',date:'June 13, 2025',resolved:false},
  {id:4,title:'Course progress not updating',user:'Dev Patel',priority:'high',status:'open',desc:'Progress bar shows 0% even after completing multiple lessons.',date:'June 12, 2025',resolved:false},
];

let allDoubts = [
  {id:1,courseId:1,student:'You',question:'How does useEffect dependency array work?',answer:'The dependency array tells React when to re-run the effect.',answered:true,course:'React Fundamentals'},
  {id:2,courseId:2,student:'You',question:'What is the difference between a module and a package in Python?',answer:null,answered:false,course:'Python for Beginners'},
];

const submissions = [
  {id:1,student:'Riya Sharma',course:'React Fundamentals',assignment:'Todo App with Hooks',submitted:'June 17',status:'pending',text:'I built a todo app using useState and useEffect hooks. The app supports adding, deleting, and marking todos as complete.'},
  {id:2,student:'Aarav Singh',course:'Python Basics',assignment:'Basic Calculator',submitted:'June 16',status:'pending',text:'Created a command-line calculator that handles addition, subtraction, multiplication, and division with error handling.'},
  {id:3,student:'Kabir Nair',course:'React Fundamentals',assignment:'Context API Project',submitted:'June 15',status:'graded',grade:88,feedback:'Excellent use of context!'},
  {id:4,student:'Neha Kapoor',course:'Data Science Intro',assignment:'EDA on Titanic Dataset',submitted:'June 14',status:'pending',text:'Performed EDA including missing value analysis, correlation heatmap, and survival rate visualization by class and gender.'},
];

const teacherDoubts = [
  {id:1,student:'Riya Sharma',course:'React Fundamentals',question:'How does useEffect dependency array work exactly?',answered:false,date:'June 17'},
  {id:2,student:'Aarav Singh',course:'React Fundamentals',question:'When should I use useState vs useReducer?',answered:false,date:'June 16'},
  {id:3,student:'Kabir Nair',course:'Python Basics',question:'What is the difference between a list and tuple?',answered:false,date:'June 15'},
  {id:4,student:'Neha Kapoor',course:'Data Science Intro',question:'How do I handle NaN values in Pandas?',answered:true,answer:'Use df.dropna() to remove or df.fillna(value) to fill NaN values.',date:'June 14'},
];
