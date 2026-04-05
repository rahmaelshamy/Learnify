import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  Star,
  Clock3,
  User,
  CheckCircle2,
  CreditCard,
  Menu,
  X,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Frontend Web Development",
    category: "Development",
    level: "Beginner",
    duration: "6 Weeks",
    instructor: "Maya Hassan",
    price: 1200,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    description:
      "Build strong foundations in HTML, CSS, JavaScript, and responsive design with hands-on lessons.",
  },
  {
    id: 2,
    title: "UI/UX Design Essentials",
    category: "Design",
    level: "Intermediate",
    duration: "4 Weeks",
    instructor: "Sara Ali",
    price: 1500,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    description:
      "Learn user flows, wireframing, visual hierarchy, and polished interface thinking.",
  },
  {
    id: 3,
    title: "Python for Beginners",
    category: "Programming",
    level: "Beginner",
    duration: "5 Weeks",
    instructor: "Ahmed Nabil",
    price: 1000,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
    description:
      "Start coding with Python through clear lessons, practical exercises, and beginner-friendly projects.",
  },
  {
    id: 4,
    title: "Digital Marketing Basics",
    category: "Marketing",
    level: "Beginner",
    duration: "3 Weeks",
    instructor: "Rana Fathy",
    price: 900,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Understand branding, social media, campaign planning, and practical digital strategy basics.",
  },
  {
    id: 5,
    title: "Data Analysis Fundamentals",
    category: "Data",
    level: "Intermediate",
    duration: "5 Weeks",
    instructor: "Karim Adel",
    price: 1800,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description:
      "Explore spreadsheets, visualization, data storytelling, and essential analysis thinking.",
  },
  {
    id: 6,
    title: "React Essentials",
    category: "Development",
    level: "Advanced",
    duration: "6 Weeks",
    instructor: "Yara Mostafa",
    price: 2500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    description:
      "Create modern interfaces using components, props, state, and reusable front-end structure.",
  },
];

const blogPosts = [
  {
    title: "How to choose the right online course",
    excerpt:
      "A practical guide to picking courses based on goals, level, and career direction.",
  },
  {
    title: "Why structured learning beats random tutorials",
    excerpt:
      "Consistency, progression, and real outcomes start with a better learning path.",
  },
  {
    title: "Tips to stay motivated while learning online",
    excerpt:
      "Simple habits to keep momentum without feeling overwhelmed.",
  },
];

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

function CourseCard({ course, onEnroll }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm"
    >
      <img
        src={course.image}
        alt={course.title}
        className="h-52 w-full object-cover"
      />
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {course.category}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-slate-700">
            <Star className="h-4 w-4 fill-current" /> {course.rating}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-slate-900">{course.title}</h3>
        <p className="text-sm leading-6 text-slate-600">{course.description}</p>
        <div className="flex flex-wrap gap-3 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <User className="h-4 w-4" /> {course.instructor}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 className="h-4 w-4" /> {course.duration}
          </span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-slate-900">
            {course.price} EGP
          </span>
          <button
            onClick={() => onEnroll(course)}
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function AuthPage({
  authMode,
  setAuthMode,
  loginData,
  setLoginData,
  registerData,
  setRegisterData,
  authError,
  setAuthError,
  handleLogin,
  handleRegister,
}) {
  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <div className="flex flex-col justify-center space-y-6">
          <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            Learnify Academy
          </span>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Learn practical skills with a smooth modern learning platform.
          </h1>
          <p className="text-lg leading-8 text-slate-600">
            Register or log in to explore courses, enroll, and access a clean
            learning experience.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <h3 className="mb-2 text-xl font-semibold">Structured Courses</h3>
              <p className="text-sm leading-6 text-slate-600">
                Explore curated learning paths for development, design, data,
                and more.
              </p>
            </div>
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <h3 className="mb-2 text-xl font-semibold">Easy Enrollment</h3>
              <p className="text-sm leading-6 text-slate-600">
                Browse, filter, and enroll through a realistic and polished
                frontend flow.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-7 shadow-xl">
          <div className="mb-6 flex rounded-2xl bg-slate-100 p-1">
            <button
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
              }}
              className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium ${
                authMode === "login"
                  ? "bg-slate-900 text-white"
                  : "text-slate-700"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                Login
              </span>
            </button>
            <button
              onClick={() => {
                setAuthMode("register");
                setAuthError("");
              }}
              className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium ${
                authMode === "register"
                  ? "bg-slate-900 text-white"
                  : "text-slate-700"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Register
              </span>
            </button>
          </div>

          {authMode === "login" ? (
            <div>
              <h2 className="mb-6 text-3xl font-bold">Welcome back</h2>
              <div className="grid gap-4">
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  placeholder="Email address"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                />
                <input
                  type="password"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                />
                {authError && (
                  <p className="text-sm font-medium text-red-500">{authError}</p>
                )}
                <button
                  onClick={handleLogin}
                  className="rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white"
                >
                  Login
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                Demo auth stored locally in the browser.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="mb-6 text-3xl font-bold">Create account</h2>
              <div className="grid gap-4">
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  placeholder="Full name"
                  value={registerData.name}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, name: e.target.value })
                  }
                />
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  placeholder="Email address"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                />
                <input
                  type="password"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  placeholder="Password"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      password: e.target.value,
                    })
                  }
                />
                {authError && (
                  <p className="text-sm font-medium text-red-500">{authError}</p>
                )}
                <button
                  onClick={handleRegister}
                  className="rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white"
                >
                  Register
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                After registering, you’ll enter the platform automatically.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LearnifyWebsite() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [paymentData, setPaymentData] = useState({
    cardholder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [paymentError, setPaymentError] = useState("");

  const [authMode, setAuthMode] = useState("login");
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("learnifyLoggedIn") === "true"
  );
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("learnifyCurrentUser")) || null
  );
  const [authError, setAuthError] = useState("");

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase());
      const matchesLevel = level === "All" || course.level === level;
      return matchesSearch && matchesLevel;
    });
  }, [search, level]);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Courses", href: "#courses" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  function resetEnrollmentModal() {
    setSelectedCourse(null);
    setShowSuccess(false);
    setPaymentError("");
    setPaymentData({
      cardholder: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
    });
  }

  function handleConfirmEnrollment() {
    const { cardholder, cardNumber, expiry, cvv } = paymentData;

    if (
      !cardholder.trim() ||
      !cardNumber.trim() ||
      !expiry.trim() ||
      !cvv.trim()
    ) {
      setPaymentError("Please fill in all payment fields.");
      return;
    }

    if (cardNumber.replace(/\s/g, "").length !== 16) {
      setPaymentError("Please enter a valid 16-digit card number.");
      return;
    }

    if (cvv.trim().length < 3) {
      setPaymentError("Please enter a valid CVV.");
      return;
    }

    setPaymentError("");
    setShowSuccess(true);
  }

  function handleRegister() {
    if (
      !registerData.name.trim() ||
      !registerData.email.trim() ||
      !registerData.password.trim()
    ) {
      setAuthError("Please fill in all registration fields.");
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem("learnifyUsers")) || [];

    const alreadyExists = existingUsers.find(
      (user) => user.email.toLowerCase() === registerData.email.toLowerCase()
    );

    if (alreadyExists) {
      setAuthError("This email is already registered.");
      return;
    }

    const newUser = {
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
    };

    localStorage.setItem(
      "learnifyUsers",
      JSON.stringify([...existingUsers, newUser])
    );
    localStorage.setItem("learnifyLoggedIn", "true");
    localStorage.setItem("learnifyCurrentUser", JSON.stringify(newUser));

    setCurrentUser(newUser);
    setIsAuthenticated(true);
    setAuthError("");
    setRegisterData({ name: "", email: "", password: "" });
  }

  function handleLogin() {
    if (!loginData.email.trim() || !loginData.password.trim()) {
      setAuthError("Please enter your email and password.");
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem("learnifyUsers")) || [];

    const matchedUser = existingUsers.find(
      (user) =>
        user.email.toLowerCase() === loginData.email.toLowerCase() &&
        user.password === loginData.password
    );

    if (!matchedUser) {
      setAuthError("Invalid email or password.");
      return;
    }

    localStorage.setItem("learnifyLoggedIn", "true");
    localStorage.setItem("learnifyCurrentUser", JSON.stringify(matchedUser));

    setCurrentUser(matchedUser);
    setIsAuthenticated(true);
    setAuthError("");
    setLoginData({ email: "", password: "" });
  }

  function handleLogout() {
    localStorage.removeItem("learnifyLoggedIn");
    localStorage.removeItem("learnifyCurrentUser");
    setIsAuthenticated(false);
    setCurrentUser(null);
    setAuthMode("login");
    setAuthError("");
    setMobileOpen(false);
  }

  if (!isAuthenticated) {
    return (
      <AuthPage
        authMode={authMode}
        setAuthMode={setAuthMode}
        loginData={loginData}
        setLoginData={setLoginData}
        registerData={registerData}
        setRegisterData={setRegisterData}
        authError={authError}
        setAuthError={setAuthError}
        handleLogin={handleLogin}
        handleRegister={handleRegister}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2 text-xl font-bold">
            <GraduationCap className="h-6 w-6" /> Learnify Academy
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-700 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
            <span className="text-sm font-medium text-slate-600">
              Hi, {currentUser?.name || "User"}
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </nav>

          <button
            className="rounded-xl border border-slate-200 p-2 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-slate-700"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={handleLogout}
                className="w-fit rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      <section
        id="home"
        className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24"
      >
        <div className="flex flex-col justify-center space-y-6">
          <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            Trusted online learning experience
          </span>
          <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-6xl">
            Learn practical skills with a clean, modern e-learning experience.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Discover expert-led courses, explore organized learning paths, and
            enroll through a smooth, realistic checkout flow.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#courses"
              className="rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white"
            >
              Browse Courses
            </a>
            <a
              href="#about"
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-800"
            >
              Learn More
            </a>
          </div>
          <div className="flex flex-wrap gap-6 pt-3 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> Structured content
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> Flexible learning
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> Career-focused skills
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[32px] bg-white p-4 shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
            alt="online learning"
            className="h-full min-h-[340px] w-full rounded-[24px] object-cover"
          />
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <BookOpen className="h-7 w-7" />,
              title: "Practical Courses",
              text: "Our course catalog focuses on useful, real-world skills learners can apply immediately.",
            },
            {
              icon: <GraduationCap className="h-7 w-7" />,
              title: "Expert Guidance",
              text: "Each course is presented in a structured format that feels clear, modern, and easy to follow.",
            },
            {
              icon: <CheckCircle2 className="h-7 w-7" />,
              title: "Smooth Experience",
              text: "From discovery to enrollment, the user journey is designed to feel simple and polished.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] bg-white p-6 shadow-sm"
            >
              <div className="mb-4 w-fit rounded-2xl bg-slate-100 p-3 text-slate-900">
                {item.icon}
              </div>
              <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
              <p className="leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="courses"
        className="mx-auto max-w-7xl px-6 py-14 md:py-20"
      >
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Courses
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Explore our featured learning paths
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
            <div className="flex min-w-[260px] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses"
                className="w-full bg-transparent outline-none"
              />
            </div>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
            >
              {levels.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={setSelectedCourse}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="rounded-[32px] bg-slate-900 px-8 py-10 text-white md:px-12 md:py-14">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.2em] text-slate-300">
                Why choose us
              </p>
              <h2 className="text-3xl font-bold md:text-4xl">
                A learning experience built to be clear, focused, and
                conversion-friendly.
              </h2>
            </div>
            <div className="space-y-4 text-slate-200">
              <p>
                Designed like a modern digital product, this platform balances
                clean visuals with realistic user flow.
              </p>
              <p>
                It demonstrates course browsing, filtering, enrollment, and a
                simple checkout experience in one polished website.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Blog
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Latest learning insights
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <div
              key={post.title}
              className="rounded-[28px] bg-white p-6 shadow-sm"
            >
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                Education
              </span>
              <h3 className="mt-4 text-2xl font-semibold">{post.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>
              <button className="mt-5 text-sm font-semibold text-slate-900 underline underline-offset-4">
                Read More
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] bg-white p-7 shadow-sm">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Contact
            </p>
            <h2 className="text-3xl font-bold">Let’s talk about learning</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5" /> hello@learnifyacademy.com
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5" /> +20 100 123 4567
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5" /> New Cairo, Egypt
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-7 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="First name"
              />
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="Last name"
              />
            </div>
            <input
              className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
              placeholder="Email address"
            />
            <textarea
              className="mt-4 min-h-[150px] w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
              placeholder="Your message"
            />
            <button className="mt-4 rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white">
              Send Message
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Learnify Academy. All rights reserved.</p>
          <p>Designed as a modern e-learning website demo.</p>
        </div>
      </footer>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4">
          <div className="w-full max-w-3xl rounded-[28px] bg-white p-6 shadow-2xl">
            {!showSuccess ? (
              <div className="grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
                <div>
                  <img
                    src={selectedCourse.image}
                    alt={selectedCourse.title}
                    className="h-64 w-full rounded-[20px] object-cover"
                  />
                </div>
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {selectedCourse.category}
                    </span>
                    <button
                      onClick={resetEnrollmentModal}
                      className="rounded-xl border border-slate-200 p-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="text-2xl font-bold">{selectedCourse.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {selectedCourse.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" /> {selectedCourse.instructor}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock3 className="h-4 w-4" /> {selectedCourse.duration}
                    </span>
                  </div>

                  <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-slate-600">Course Fee</span>
                      <span className="text-2xl font-bold">
                        {selectedCourse.price} EGP
                      </span>
                    </div>

                    <div className="grid gap-3">
                      <input
                        className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                        placeholder="Cardholder Name"
                        value={paymentData.cardholder}
                        onChange={(e) =>
                          setPaymentData({
                            ...paymentData,
                            cardholder: e.target.value,
                          })
                        }
                      />

                      <input
                        className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                        placeholder="Card Number"
                        value={paymentData.cardNumber}
                        inputMode="numeric"
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, "");
                          value = value.substring(0, 16);
                          value = value.replace(/(.{4})/g, "$1 ").trim();

                          setPaymentData({
                            ...paymentData,
                            cardNumber: value,
                          });
                        }}
                      />

                      <div className="grid gap-3 md:grid-cols-2">
                        <input
                          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                          placeholder="MM / YY"
                          value={paymentData.expiry}
                          onChange={(e) =>
                            setPaymentData({
                              ...paymentData,
                              expiry: e.target.value,
                            })
                          }
                        />
                        <input
                          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                          placeholder="CVV"
                          inputMode="numeric"
                          value={paymentData.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "").substring(0, 4);
                            setPaymentData({
                              ...paymentData,
                              cvv: value,
                            });
                          }}
                        />
                      </div>

                      {paymentError && (
                        <p className="text-sm font-medium text-red-500">
                          {paymentError}
                        </p>
                      )}

                      <button
                        onClick={handleConfirmEnrollment}
                        className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white"
                      >
                        <CreditCard className="h-4 w-4" /> Confirm Enrollment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="rounded-full bg-slate-100 p-4">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="mt-5 text-3xl font-bold">
                  Enrollment Successful
                </h3>
                <p className="mt-3 max-w-md text-slate-600">
                  You have successfully enrolled in {selectedCourse.title}. This
                  checkout flow is simulated for demo purposes.
                </p>
                <button
                  onClick={resetEnrollmentModal}
                  className="mt-6 rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}