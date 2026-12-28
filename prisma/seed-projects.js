/**
 * Seed source for the dynamic projects, copied verbatim from the old
 * src/data/content.js (projects, projectTechnicalDetails). Only used by
 * prisma/seed.js; the live site reads projects from PostgreSQL.
 */

/**
 * --------------------------------------------------
 * FEATURED PROJECTS
 * --------------------------------------------------
 * liveHref is optional. Projects without a public
 * deployment simply show the GitHub link.
 *
 * images: screenshots per project, stored in
 * public/projects/<project-id>/.
 * (about 1600x1000). Missing images fall back to the
 * project illustration.
 */

export const projects = [
  {
    id: "alleyoops",
    index: "01",
    year: "2025",
    status: "In production",
    title: "AlleyOops",

    description:
      "A court-booking PWA running in production for a sports facility in Kathmandu, covering basketball, pickleball and taekwondo. Designed around slot availability, concurrent reservations and admin workflows.",

    highlights: [
      "Transaction-safe booking with row-level locking",
      "Database constraints for booking integrity",
      "15-minute pending reservation expiry",
      "Authentication and role-based authorization",
      "Redis sessions and caching, with cache-stampede protection",
      "Real-time slot updates over Socket.IO",
      "Admin dashboard with web push notifications",
      "Rate limiting and Zod request validation",
    ],

    stack: ["React", "Node.js", "Express.js", "MySQL", "Redis", "Socket.IO", "Tailwind CSS"],

    liveHref: "https://alley-oops.vercel.app/",
    githubHref: "https://github.com/Vikram-Rai0/AlleyOops",
    visual: "availability",
    images: [
      "/projects/alleyoops/A1-homepage.png",
      "/projects/alleyoops/A2-gallery.png",
      "/projects/alleyoops/A3-customer-details.png",
      "/projects/alleyoops/A4-sport-and-time.png",
      "/projects/alleyoops/A5-booking-review.png",
      "/projects/alleyoops/A6-payment.png",
      "/projects/alleyoops/A7-confirmation.png",
      "/projects/alleyoops/A8-admin-dashboard.png",
      "/projects/alleyoops/A9-admin-bookings.png",
      "/projects/alleyoops/A10-admin-courts.png",
      "/projects/alleyoops/A11-admin-time-slots.png",
      "/projects/alleyoops/A12-admin-gallery.png",
    ],
  },

  {
    id: "incident-flow",
    index: "02",
    year: "2026",
    status: "In active development",
    title: "IncidentFlow",

    description:
      "A real-time incident coordination platform where responders investigate live incidents, claim tasks, record decisions and resolve operational issues. The backend enforces account access, incident permissions, task ownership and status transitions, then pushes authoritative updates to every connected client.",

    highlights: [
      "JWT authentication",
      "Atomic task claiming, so two responders can't take the same task",
      "Incident state machine with controlled status transitions",
      "Restricted access: only added responders and admins can open an incident",
      "Real-time sync across clients with Socket.IO",
      "PostgreSQL (Prisma) and Redis behind a Node.js/Express API",
    ],

    stack: ["Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Redis", "Socket.IO", "Tailwind CSS"],

    githubHref: "https://github.com/Vikram-Rai0/Incendent_Flow",
    visual: "architecture",
    images: [
      "/projects/incident-flow/i1-landing.png",
      "/projects/incident-flow/i2-create-account.png",
      "/projects/incident-flow/i3-declare-incident.png",
      "/projects/incident-flow/i4-dashboard.png",
      "/projects/incident-flow/i5-incidents.png",
      "/projects/incident-flow/i6-incident-room.png",
      "/projects/incident-flow/i7-user-management.png",
      "/projects/incident-flow/i8-account-settings.png",
    ],
  },

  {
    id: "gradify-classroom",
    index: "03",
    year: "2025",
    title: "Gradify Classroom",

    description:
      "A classroom management platform designed to streamline course management, student learning, assignments, and academic communication through a structured web interface.",

    highlights: [
      "Course and classroom management",
      "Student and teacher workflows",
      "Assignment and learning management",
      "Role-based authorization",
      "Reusable React components",
      "API-driven application architecture",
      "Responsive user interface",
    ],

    stack: ["React", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],

    githubHref: "https://github.com/Vikram-Rai0/Gradify_CR",
    visual: "architecture",
    images: [
      "/projects/gradify-classroom/1.jpg",
      "/projects/gradify-classroom/2.jpg",
      "/projects/gradify-classroom/3.jpg",
      "/projects/gradify-classroom/4.jpg",
      "/projects/gradify-classroom/5.jpg",
    ],
  },
];

/**
 * --------------------------------------------------
 * PROJECT TECHNICAL DETAILS
 * --------------------------------------------------
 *
 * Detailed engineering notes. Not shown on the homepage
 * yet; ready to power case-study pages or drawers.
 */

export const projectTechnicalDetails = {
  alleyoops: {
    architecture: {
      title: "System Architecture",
      description:
        "A React PWA talks to a Node.js and Express API. The backend handles authentication, booking workflows, validation and business rules, MySQL provides transactional persistence, and Redis supports sessions and caching. Socket.IO pushes slot changes to connected clients.",
    },

    database: {
      title: "Database Design",
      description:
        "The relational model separates users, services, time slots and bookings, using foreign keys, uniqueness constraints and transactions to protect data integrity.",
    },

    concurrency: {
      title: "Concurrency & Race Conditions",
      description:
        "Availability can change while several users try to reserve the same slot. Transactions, row-level locking and database constraints prevent conflicting bookings, and deadlock retries handle contention.",
    },

    reservation: {
      title: "Reservation Lifecycle",
      description:
        "Pending reservations have a limited lifetime. Expired pending bookings are cleaned up so capacity is not held indefinitely.",
    },

    authentication: {
      title: "Authentication & Authorization",
      description:
        "Protected resources require authenticated users, while administrative operations are restricted through role-based authorization.",
    },

    performance: {
      title: "Performance",
      description:
        "Redis backs sessions and cached availability and public routes, with in-flight request coalescing to avoid cache stampedes.",
    },

    security: {
      title: "Security",
      description:
        "Authentication, authorization, input validation, rate limiting, protected routes, environment-based configuration and parameterised database queries.",
    },

    tradeoffs: {
      title: "Engineering Trade-offs",
      description:
        "Booking operations favour strong consistency over squeezing every database call. Redis is used where caching helps without risking booking correctness.",
    },
  },

  "incident-flow": {
    architecture: {
      title: "System Architecture",
      description:
        "A Next.js frontend communicates with an Express 5 and Socket.IO API. PostgreSQL stores incident, task and timeline data through Prisma 7, while short-lived JWT access tokens, httpOnly refresh cookies and server middleware protect operations.",
    },
    authentication: {
      title: "Authentication & Authorization",
      description:
        "Accounts use bcrypt password hashes and 15-minute access tokens. Refresh cookies last seven days, password resets invalidate every token through tokenVersion, and admin registration requires the invite code.",
    },
    concurrency: {
      title: "Atomic Task Claims",
      description:
        "Task claiming is resolved on the backend as an atomic operation. Concurrent responders may compete, but exactly one owner succeeds and the conflict is reported to the others.",
    },
    stateMachine: {
      title: "Incident State Machine",
      description:
        "The server defines legal incident transitions across Detected, Acknowledged, Investigating, Identified, Mitigating, Resolved and Closed, including two controlled paths back to Investigating.",
    },
    realtime: {
      title: "Realtime Consistency",
      description:
        "Socket.IO rooms receive live timeline, task, presence and incident updates. Join and reconnect paths request a full server snapshot so clients recover from missed events.",
    },
    security: {
      title: "Security & Session Safety",
      description:
        "Zod validates API input, login and reset flows are rate limited, reset tokens are hashed and expire after 30 minutes, and logout or reset invalidates all sessions for a user.",
    },
    reporting: {
      title: "Resolution Reporting",
      description:
        "Resolution requires a written note. The summary derives duration, acknowledgement latency, time per phase, active ownership, decisions and task activity from server-side incident records.",
    },
  },

  "gradify-classroom": {
    architecture: {
      title: "Application Architecture",
      description:
        "A React frontend communicates with a Node.js and Express API while MySQL provides structured relational persistence for users, classrooms, assignments and academic workflows.",
    },

    authorization: {
      title: "Authentication & Authorization",
      description:
        "Application resources are protected through authentication and role-based authorization so different users can access the workflows relevant to their responsibilities.",
    },

    database: {
      title: "Relational Data",
      description:
        "Structured relational data supports classroom, user, assignment and learning workflows while keeping related information organized and maintainable.",
    },

    frontend: {
      title: "Frontend Architecture",
      description:
        "Reusable React components and responsive interfaces provide consistent experiences across classroom and management workflows.",
    },
  },
};

