import webDev from "../assets/web-development.jpg";
import dataScience from "../assets/data-science.jpg";
import graphicDesign from "../assets/graphic-design.jpg";
import digitalMarketing from "../assets/digital-marketing.jpg";
import photography from "../assets/photography.jpg";
import businessAnalytics from "../assets/business-analytics.jpg";

const CourseDetails = {
  "Web Development": {
    title: "Web Dev",
    slug: "web-dev",
    image: webDev,
    courseDefinition:
      "Web development is the process of building and maintaining websites and web applications that run in a browser — from simple pages to complex interactive platforms like e-commerce stores, dashboards, and social networks.",

    heading: "Complete Web Development Bootcamp",
    subheading: "Learn to build modern, responsive, and dynamic websites.",
    learnerName: "John Matthews",
    learnerRole: "Senior Web Developer",
    learnergender: "Male",
    rating: "4.8",
    reviews: "980",

    aboutCourse: `This course covers everything you need to start building websites from scratch. You will learn HTML, CSS, JavaScript, and modern frameworks to create fast and user-friendly applications.`,

    whatYoullLearn: [
      "Build websites using HTML, CSS, and JavaScript.",
      "Create responsive layouts with Grid and Flexbox.",
      "Work with modern frameworks such as React.",
      "Understand version control using Git and GitHub.",
      "Deploy websites on hosting platforms.",
      "Best practices for clean and maintainable code.",
    ],
  },

  "Data Science Fundamental": {
    title: "Data Science",
    slug: "data-science",
    image: dataScience,
    courseDefinition:
      "Data science is the process of extracting insights from data using statistics, programming, and machine learning. It helps organizations make data-driven decisions.",

    heading: "Data Science Fundamentals Certification",
    subheading: "A beginner-friendly journey into the world of data science.",
    learnerName: "Dr. Sophia Turner",
    learnerRole: "Data Scientist",
    learnergender: "Female",
    rating: "4.9",
    reviews: "1540",

    aboutCourse: `This course introduces essential concepts of data science, including data analysis, visualization, and machine learning basics.`,

    whatYoullLearn: [
      "Understand core concepts of data analytics.",
      "Work with Python, Pandas, and Matplotlib.",
      "Clean and preprocess real datasets.",
      "Build simple machine learning models.",
      "Create effective data visualizations.",
      "Apply data-driven decision-making techniques.",
    ],
  },

  "Graphic Design Masterclass": {
    title: "Graphic Design",
    slug: "graphic-design",
    image: graphicDesign,
    courseDefinition:
      "Graphic design is the art of creating visual content to communicate messages using typography, color, images, and layout for digital or print media.",

    heading: "Graphic Design Masterclass",
    subheading: "Become a creative professional using design tools & principles.",
    learnerName: "Michael Anderson",
    learnerRole: "Creative Director",
    learnergender: "Male",
    rating: "4.7",
    reviews: "870",

    aboutCourse: `Learn the foundational principles of graphic design along with professional techniques using Adobe Photoshop, Illustrator, and Figma.`,

    whatYoullLearn: [
      "Master Adobe Photoshop and Illustrator.",
      "Understand color theory & typography.",
      "Design branding assets and posters.",
      "Build UI/UX designs in Figma.",
      "Develop a professional design portfolio.",
      "Real-world client-style design projects.",
    ],
  },

  "Digital Marketing Strategies": {
    title: "Digital Marketing",
    slug: "digital-marketing",
    image: digitalMarketing,
    courseDefinition:
      "Digital marketing is the practice of promoting products or services online using SEO, social media, paid ads, emails, and analytics.",

    heading: "Advanced Digital Marketing Strategies",
    subheading: "Learn powerful techniques to grow brands online.",
    learnerName: "Sarah Williams",
    learnerRole: "Digital Marketing Expert",
    learnergender: "Female",
    rating: "4.8",
    reviews: "1320",

    aboutCourse: `This course explores SEO, social media marketing, Google Ads, email campaigns, and analytics.`,

    whatYoullLearn: [
      "Increase website ranking using SEO.",
      "Run social media ad campaigns.",
      "Use Google Ads & Meta Ads effectively.",
      "Track analytics for performance insights.",
      "Build automated email marketing funnels.",
      "Develop long-term marketing strategies.",
    ],
  },

  "Photography Essentials": {
    title: "Photo Basics",
    slug: "photo-basics",
    image: photography,
    courseDefinition:
      "Photography is the art of capturing moments using lighting, composition, and camera settings to create visually appealing images.",

    heading: "Photography Essentials for Beginners",
    subheading: "Master the art of capturing stunning photos.",
    learnerName: "David Carter",
    learnerRole: "Professional Photographer",
    learnergender: "Male",
    rating: "4.7",
    reviews: "760",

    aboutCourse: `Learn the core principles of photography, including lighting, composition, and camera settings.`,

    whatYoullLearn: [
      "Understand aperture, ISO, and shutter speed.",
      "Use lighting and composition effectively.",
      "Shoot portraits and landscapes.",
      "Edit photos using Lightroom & Photoshop.",
      "Master mobile photography techniques.",
      "Build your photography portfolio.",
    ],
  },

  "Business Analytics with Excel": {
    title: "Excel Analytics",
    slug: "excel-analytics",
    image: businessAnalytics,
    courseDefinition:
      "Business analytics is the practice of examining data to find insights that support better business decisions using tools like Excel.",

    heading: "Business Analytics with Excel",
    subheading: "Analyze data and make decisions using Excel tools.",
    learnerName: "Karen Phillips",
    learnerRole: "Business Analyst",
    learnergender: "Female",
    rating: "4.9",
    reviews: "1110",

    aboutCourse: `Learn how to analyze business data efficiently using Microsoft Excel with formulas, pivot tables, and dashboards.`,

    whatYoullLearn: [
      "Master Excel functions and shortcuts.",
      "Analyze data using Pivot Tables.",
      "Create dashboards & business reports.",
      "Use Excel for forecasting.",
      "Clean and organize large datasets.",
      "Study real-world business cases.",
    ],
  },
};

export default CourseDetails;
