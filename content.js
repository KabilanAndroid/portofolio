// =====================================================================
//  EDIT THIS FILE ONLY — all text on your portfolio comes from here.
//  Lines marked  TODO  still have sample values — replace them before deploying.
// =====================================================================

const PORTFOLIO = {
  name: "Kabilan N",
  role: "React Native & Full-Stack Developer",
  roles: ["React Native Developer", "React Developer", "Full-Stack Developer", "Android Developer"], // typed in the hero
  stack: ["React Native", "React", "Node.js", "Kotlin"],                                            // chips on the profile card
  location: "Villupuram, Tamil Nadu",
  tagline: "I build mobile and web apps that real people use, from healthcare platforms to shopping and matrimony apps, live on Google Play and the App Store.",
  email: "kabilan11133@gmail.com",
  phone: "",                                 // optional, e.g. "+91 98765 43210"
  resume: "resume.pdf",                      // put your resume.pdf in this folder
  photo: "",                                 // e.g. "photo.jpg" — leave "" to show initials
  openToWork: true,

  links: {
    github: "https://github.com/kABILAN13",
    linkedin: "https://www.linkedin.com/in/kabilan1311",
    twitter: "",
  },

  // Short intro (keep it to 1–2 sentences)
  about: [
    "I'm Kabilan, a developer from Villupuram, Tamil Nadu. I turn ideas into polished apps that ship, working on everything from React Native and React screens to Node.js APIs, payment gateways and even RFID hardware.",
  ],

  // About-section highlight cards (icon: mobile | web | server | chip)
  highlights: [
    { icon: "mobile", title: "Mobile apps",        text: "React Native apps live on Google Play and the App Store, plus a native Kotlin app." },
    { icon: "web",    title: "Web apps",           text: "React frontends for healthcare, matrimony and wedding-planning platforms." },
    { icon: "server", title: "Full-stack",         text: "Node.js and Express APIs, MySQL and Razorpay payments, built end to end." },
    { icon: "chip",   title: "Hardware & IoT",     text: "Shared internet from a Raspberry Pi to RFID scanners for a client app." },
  ],

  // Hero numbers are counted automatically from your projects below.

  skills: {
    "Mobile":    ["React Native", "Expo", "React Navigation", "Android & iOS builds", "Push notifications", "Kotlin (native Android)", "RFID / IoT device integration"],
    "Frontend":  ["React", "JavaScript (ES6+)", "TypeScript", "Redux / Context API", "HTML", "CSS", "Tailwind CSS"],
    "Backend":   ["Node.js", "Express.js", "REST APIs", "JWT Auth", "MongoDB", "MySQL", "Razorpay integration"],
    "Tools":     ["Git & GitHub", "VS Code", "Postman", "Android Studio", "Firebase"],
    "Deployment & DevOps": ["Netlify", "Vercel", "GitHub Pages", "Render", "EAS Build", "Play Store publishing", "App Store publishing", "CI/CD with GitHub Actions"],
  },

  // PROJECTS — each one is shown as a large showcase card.
  //   type:     "web" or "mobile"  (decides the filter tab + the device mockup)
  //   image:    screenshot shown inside the browser / phone mockup
  //   logo:     small logo shown next to the title
  //   status:   short badge, e.g. "Live in production", "In development"
  //   role:     what you did, e.g. "Frontend Developer"
  //   features: the modules / features you built (name + one-line description)
  //   live / code / playStore / appStore: links (leave "" to hide a button)
  //   featuresLabel: heading above features (default: "N modules I built")
  //   badge / appIcon: square icon shown on the card (or monogram: "AB" for a lettered badge)
  //   color:    card accent colour (CSS gradient)
  projects: [
    {
      type: "web",
      title: "MedikalLink",
      badge: "images/medikallink-patient-icon.png",
      status: "Live in production",
      role: "React Developer",
      description: "A next-generation healthcare platform that centralises medical data and connects patients with healthcare professionals. I developed four core modules of the web app in React.",
      features: [
        { name: "Agenda",      desc: "Calendar for doctors to manage schedules and availability" },
        { name: "Messaging",   desc: "Secure real-time chat between patients and doctors" },
        { name: "Holter",      desc: "View and manage Holter ECG monitoring records" },
        { name: "Appointments", desc: "Online booking, rescheduling and cancellations" },
      ],
      tech: ["React", "REST APIs", "Healthcare"],
      image: "images/medikallink-screen.jpg",
      logo: "images/medikallink-logo.svg",
      live: "https://medikallink.fr/",
      code: "",
    },
    {
      type: "web",
      title: "Vallikodi Vanniar Matrimonial",
      badge: "images/vallikodi-icon.png",
      status: "Live in production",
      role: "React Developer",
      description: "A community matrimonial platform from Puducherry with 18,000+ active profiles. Families can create profiles, search for a bride or groom and connect. I built the web app's frontend in React.",
      featuresLabel: "Key features",
      features: [
        { name: "Registration",     desc: "Multi-step profile creation with personal and family details" },
        { name: "Match search",     desc: "Find a bride or groom by age, location and preferences" },
        { name: "Success stories",  desc: "Gallery of couples and community updates" },
        { name: "Payment",          desc: "Membership plans and online payment flow" },
      ],
      tech: ["React", "REST APIs", "Responsive UI"],
      image: "images/vallikodi-screen.jpg",
      color: "linear-gradient(135deg,#C2410C,#F59E0B)",
      live: "https://vallikodivanniarmatrimonial.in/",
      code: "",
    },
    {
      type: "web",
      title: "Kalyana Manager",
      monogram: "க",
      status: "Personal project · Live",
      role: "Full-Stack Developer",
      description: "A wedding planning marketplace where families book trusted local vendors (caterers, decorators, photographers, DJs, makeup artists and more), compare prices, pay online and track every booking in one place. I designed and built it end to end: the React frontend, the Node.js API, the MySQL database and a Razorpay payment gateway integration.",
      features: [
        { name: "Vendor categories", desc: "Food, decoration, photography, DJ & events, mehendi and more" },
        { name: "Search & filter",   desc: "Find services by category, price and rating" },
        { name: "Cart & bookings",   desc: "Add services to a cart and track every booking" },
        { name: "Razorpay payments", desc: "Secure online checkout with Razorpay, with orders verified on the Node.js backend" },
        { name: "Ratings & reviews", desc: "Star ratings and customer reviews for each vendor" },
        { name: "Family accounts",   desc: "Secure sign-in and profiles with Firebase Auth" },
      ],
      tech: ["React", "Node.js", "Express.js", "MySQL", "Razorpay", "Firebase", "Vercel"],
      image: "images/wedding-manager-screen.jpg",
      color: "linear-gradient(135deg,#5B1A2B,#E9A23B)",
      live: "https://wedding-manager-zeta-lilac.vercel.app/",
      code: "",                                   // TODO: add your GitHub repo link here
    },
    {
      type: "mobile",
      title: "MedikalLink Pro",
      status: "Live on Google Play & App Store",
      role: "React Native Developer",
      description: "The doctors' mobile app for the MedikalLink healthcare platform. Doctors can manage patient records, appointments, prescriptions and secure conversations from their phone. I developed it in React Native, with Redux for state management and Firebase.",
      featuresLabel: "Key features",
      features: [
        { name: "Patient records",  desc: "Medical history, treatments, exams and clinical notes" },
        { name: "Agenda",           desc: "Doctor's calendar and appointments on the go" },
        { name: "Secure messaging", desc: "Chat with patients and colleagues, share documents and voice notes" },
        { name: "Prescriptions",    desc: "Write and send prescriptions in seconds" },
        { name: "OCR scan",         desc: "Scan medical documents straight into the patient file" },
        { name: "Alerts & notifications", desc: "Real-time push notifications with Firebase" },
      ],
      tech: ["React Native", "Redux", "Firebase", "Android", "iOS"],
      image: "images/medikallink-pro-1.jpg",
      image2: "images/medikallink-pro-2.jpg",
      appIcon: "images/medikallink-pro-icon.png",
      color: "linear-gradient(135deg,#1E447B,#4390CF)",
      playStore: "https://play.google.com/store/apps/details?id=com.medikallink.doctor",
      appStore: "https://apps.apple.com/in/app/medikallink-pro/id6745612480",
      code: "",
    },
    {
      type: "mobile",
      title: "MedikalLink Patient",
      status: "Live on Google Play & App Store",
      role: "React Native Developer",
      description: "The patients' mobile app for the MedikalLink healthcare platform. Patients can book appointments, access their medical documents, message their doctor and sync connected health devices. I developed it in React Native, with Redux and Firebase, alongside the MedikalLink Pro doctors' app.",
      featuresLabel: "Key features",
      features: [
        { name: "Appointments",      desc: "Book, reschedule or cancel appointments, with reminders" },
        { name: "Medical records",   desc: "Prescriptions, reports and exam results in one place" },
        { name: "Secure messaging",  desc: "Chat with the doctor and send documents privately" },
        { name: "Connected health",  desc: "Syncs Samsung Health and Garmin data, alerting the doctor about abnormal readings" },
        { name: "Document upload",   desc: "Upload and share medical documents with doctors" },
        { name: "Family & pharmacy", desc: "Manage linked doctors, pharmacy, lab results and family members" },
      ],
      tech: ["React Native", "Redux", "Firebase", "Android", "iOS"],
      image: "images/medikallink-patient-1.jpg",
      image2: "images/medikallink-patient-2.jpg",
      appIcon: "images/medikallink-patient-icon.png",
      color: "linear-gradient(135deg,#4390CF,#22d3ee)",
      playStore: "https://play.google.com/store/apps/details?id=com.medikallink.patient",
      appStore: "https://apps.apple.com/in/app/medikallink/id6745612798",
      code: "",
    },
    {
      type: "mobile",
      title: "Vallikodi Matrimony App",
      status: "Live on Google Play",
      role: "React Native Developer",
      description: "The Android app for the Vallikodi Vanniar Matrimony platform (1K+ downloads). Members can register, get personalised match suggestions, browse verified profiles and connect with families on the go. I built the mobile app in React Native.",
      featuresLabel: "Key features",
      features: [
        { name: "Registration",         desc: "Create a profile with personal and family details" },
        { name: "Personalised matches", desc: "Match suggestions based on preferences, education and profession" },
        { name: "Verified profiles",    desc: "Profile verification for a safe, genuine experience" },
        { name: "Search & filters",     desc: "Find a bride or groom by age, location and community" },
        { name: "Membership plans",     desc: "Upgrade plans and in-app payment" },
      ],
      tech: ["React Native", "Android", "REST APIs"],
      appIcon: "images/vallikodi-app-icon.png",
      color: "linear-gradient(135deg,#C2410C,#F59E0B)",
      playStore: "https://play.google.com/store/apps/details?id=com.matrimony.vallikodi",
      appStore: "",
      code: "",
    },
    {
      type: "mobile",
      title: "ZePharm",
      status: "Live on Google Play & App Store",
      role: "React Native Developer",
      description: "A shopping app for pharmacy and parapharmacy products (beauty, skincare, wellness and supplements) at introductory prices. Users can browse brands, buy from their phone, review products and find nearby pharmacies to buy again. I built the mobile app in React Native.",
      featuresLabel: "Key features",
      features: [
        { name: "Product catalogue",  desc: "Browse pharmacy and parapharmacy brands with product details" },
        { name: "Cart & checkout",    desc: "Buy products directly from the app" },
        { name: "Favourites",         desc: "Save favourite products for later" },
        { name: "Ratings & reviews",  desc: "Read and leave reviews after using a product" },
        { name: "Recommendations",    desc: "Personalised product suggestions" },
        { name: "Pharmacy locator",   desc: "Find pharmacies and stores to buy a product again" },
      ],
      tech: ["React Native", "Android", "iOS", "REST APIs", "E-commerce"],
      appIcon: "images/zepharm-icon.png",
      color: "linear-gradient(135deg,#15803d,#22c55e)",
      playStore: "https://play.google.com/store/apps/details?id=com.zepharm.android",
      appStore: "https://apps.apple.com/in/app/zepharm/id6820058299",
      code: "",
    },
    {
      type: "mobile",
      title: "KleenHub",
      status: "Private client app (APK)",
      role: "Frontend Developer",
      description: "A native Android (Kotlin) RFID app built for a client and delivered directly as an APK, not through the Play Store. I worked on the frontend, and my main task was sharing the internet connection from a Raspberry Pi to the handheld RFID gun so the scanner could stay online and sync with the app.",
      featuresLabel: "What I worked on",
      features: [
        { name: "Raspberry Pi → RFID gun internet sharing", desc: "Set up network sharing from the Raspberry Pi so the RFID gun stays connected" },
        { name: "RFID scanning flow",  desc: "App screens for scanning and handling RFID tag data" },
        { name: "Android APK delivery", desc: "Built and shipped the app to the client as a signed APK" },
      ],
      tech: ["Kotlin", "Android (native)", "RFID", "Raspberry Pi", "IoT"],
      monogram: "KH",
      color: "linear-gradient(135deg,#0e7490,#14b8a6)",
      live: "",
      playStore: "",
      appStore: "",
      code: "",
    },
  ],

  // TODO: your real jobs / internships (delete this item if you have none yet)
  experience: [
    {
      title: "Full-Stack & Mobile Developer",
      company: "Eventurers Solution Private Limited",
      period: "Sep 2025 – Present",
      points: [
        "Build React web apps and React Native mobile apps for Android and iOS.",
        "Develop Node.js backends and REST APIs that power the apps.",
        "Build native Android apps in Kotlin.",
      ],
    },
  ],

  education: [
    {
      title: "B.E. Computer Science and Engineering",
      company: "IFET College of Engineering",
      period: "2021 – 2025",
      points: ["CGPA: 7.44 / 10"],
    },
  ],
};
