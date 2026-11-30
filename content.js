// ============================================================
//  ALL THE WORDS ON THE SITE LIVE HERE.
//  Change the text between the quotes, save, and push.
//  To add an item to a list, copy one { ... }, block, paste it
//  right below, and edit it. Keep the commas between blocks.
// ============================================================

const SITE = {
  name: "Bailey O'Regan",
  // Your photo (put image files in the "images" folder)
  photo: "images/headshot.jpg",
  // Tiny line above your name at the top of the page
  heroLabel: "design · water · people",
  // Small line at the bottom of the top section
  location: "Stanford University — Palo Alto, CA",
  // Short line under your name at the top of the page
  tagline: "Designer, Division I swimmer, and mentor.",
  // Small labels shown under the tagline
  tags: ["Stanford '28", "Design", "Canadian National Team"],

  about: [
    "I'm a junior at Stanford studying Design, with a focus on human behavior and multistakeholder research. I'm interested in how people make decisions and how to design things that work for everyone involved.",
    "Most mornings start in the pool. I swim Division I for Stanford and have raced open water for Canada at the Pan American Games and the World Championships. Training at that level taught me discipline and resilience, and that's how I approach my work too.",
  ],

  // Numbers shown as highlight cards
  highlights: [
    { value: "NCAA", label: "Championships qualifier on a national runner-up team" },
    { value: "Team Canada", label: "Pan Am Games and World Championships open water swimmer" },
    { value: "All-American", label: "CSCAA Academic All-American and 2x ACC Honor Roll" },
  ],

  // ----------------------------------------------------------
  //  WORK: one block per project. Each project has a list of
  //  "pieces" (the things you made or did).
  //  For each piece you can optionally add:
  //    image: "images/your-file.jpg"   (a picture of the work)
  //    link:  "https://..."            (a link to see it live)
  //  Leave them as "" if you don't have one yet.
  // ----------------------------------------------------------
  work: [
    {
      title: "Taking an AI startup from concept to client-ready",
      org: "Fanfare",
      role: "Chief of Staff",
      when: "Summer 2026 · Palo Alto",
      intro: "I spent the summer on Fanfare's founding team, working across brand, sales, and product to get the company ready for its first clients.",
      pieces: [
        { title: "Company website", text: "Built Fanfare's website, the company's first public home.", image: "", link: "" },
        { title: "Instagram launch", text: "Launched Fanfare's Instagram and set up its digital brand.", image: "", link: "" },
        { title: "Product mockups", text: "Designed mockups for a high-profile sports organization that showed what the product could do before the model was client-ready.", image: "", link: "" },
        { title: "Executive client briefs", text: "Analyzed data and wrote briefs so leadership walked into every client meeting prepared.", image: "", link: "" },
        { title: "Sales pipeline", text: "Ran client outreach and built the prospect database the team used to track leads and follow-ups.", image: "", link: "" },
        { title: "Client needs into features", text: "Worked with the design team to turn what clients asked for into product features.", image: "", link: "" },
      ],
    },
    {
      title: "Pitching a sports-league investment strategy",
      org: "MAP x Morgan Stanley",
      role: "Wealth Management Fellow, Team Captain",
      when: "Fall 2025 · Remote",
      intro: "I was 1 of 2 team captains chosen from 60 athlete fellows (about 3%). My team of 5 built an investment case for Morgan Stanley Wealth Management.",
      pieces: [
        { title: "Market sizing", text: "Sized the high-net-worth market at 41M clients and $86T in wealth.", image: "", link: "" },
        { title: "Strategy breakdown", text: "Explained how a $250K-minimum strategy of 250–400 U.S. stocks works and who it's right for.", image: "", link: "" },
        { title: "Investment story", text: "Pulled big trends like athlete pay, $60B+ in media rights, and sponsorship spending into one investment story.", image: "", link: "" },
        { title: "Live pitch", text: "Laid out the risks and our data-backed answers, and presented them live to a Morgan Stanley analyst.", image: "", link: "" },
      ],
    },
    {
      title: "Marketing Stanford's largest pre-professional club",
      org: "Stanford Women in Business",
      role: "Vice President of Marketing",
      when: "2024 – Present · Stanford",
      intro: "I joined as a junior board member and became VP within 2 years. I lead marketing across 3+ channels.",
      pieces: [
        { title: "Youth Women's Leadership Summit", text: "Ran the 2025 campaign that brought in 150+ high school students.", image: "", link: "" },
        { title: "Executive Leadership Series", text: "Designed the promo for our Executive Leadership Series event with Jessica Herrin, CEO and founder of Stella & Dot.", image: "", link: "https://www.instagram.com/p/DeaaR_5D5-W/" },
        { title: "2026 Tech Week launch", text: "Designed the announcement for SWIB's 2026 Tech Week.", image: "", link: "https://www.instagram.com/p/DXH3MXRj3aN/" },
        { title: "New York City trek", text: "Made the recap post for our annual trek to New York City.", image: "", link: "https://www.instagram.com/p/DW4LQyOFHe5/" },
        { title: "Event design and social", text: "Design event materials and run our social media.", image: "", link: "https://www.instagram.com/stanfordwomeninbusiness/" },
        { title: "Brand partnerships", text: "Coordinate merch partnerships with brands like Lululemon.", image: "", link: "" },
      ],
    },
    {
      title: "Mentoring young athletes",
      org: "Athlete to Athlete",
      role: "Mentor",
      when: "2025 – 2026 · Remote",
      intro: "I mentored 5–10 young athletes and their families over multi-month cycles.",
      pieces: [
        { title: "Development plans", text: "Built custom plans for mental resilience, conditioning, and skill growth, with parents and athletes on the same page.", image: "", link: "" },
        { title: "College recruiting", text: "Guided athletes through recruiting in swimming and 2+ other sports.", image: "", link: "" },
      ],
    },
  ],

  // ----------------------------------------------------------
  //  PROJECTS: school projects shown as case studies.
  //  Each one walks through "steps" of your thinking process.
  //  A step can have an image, and a few big "stats".
  // ----------------------------------------------------------
  projects: [
    {
      title: "Purely Swirled",
      tagline: "Frozen yogurt that supports how you feel",
      context: "Design 170 · Stanford",
      cover: "images/purely-swirled/logo.jpg",
      summary: "A frozen yogurt brand for anyone who has had to choose between feeling good and enjoying something sweet. I came up with the idea, designed the logo, wrote and designed the brand's story pages, and wireframed its app.",
      // Things you made for this project (shown as small labels)
      made: ["Brand concept", "Logo", "Story pages", "App wireframe"],
      quote: "Our bodies fuel joy.",
      steps: [
        {
          label: "The story",
          title: "A favorite, reconsidered",
          text: "I've always loved frozen yogurt. But as a student-athlete, and after being diagnosed with PCOS, I noticed how much food affected my energy and recovery. Froyo started leaving me tired and inflamed.",
          image: "",
          stats: [],
        },
        {
          label: "The tradeoff",
          title: "It was never just about the food",
          text: "Froyo meant going out with teammates after a long week. Giving it up meant giving up those moments too, because most options are built on refined sugar and additives.",
          image: "",
          stats: [],
        },
        {
          label: "The question",
          title: "Why can't a treat support both?",
          text: "That one question became the brief for the whole brand.",
          image: "",
          stats: [],
        },
        {
          label: "Research",
          title: "Studying what goes in the cup",
          text: "I researched how different sweeteners affect the body, gut health, inflammation, and the role whole foods play in how we feel day to day.",
          image: "",
          stats: [],
        },
        {
          label: "The result",
          title: "Purely Swirled",
          text: "A froyo shop and product made with whole, intentional ingredients. No refined sugar and no inflammatory additives, but still the taste, the texture, and the ritual.",
          image: "",
          stats: [],
        },
      ],
      // Pages shown as a row of thumbnails under the steps
      galleryTitle: "Behind the Brand, Vol. 1",
      gallery: [
        "images/purely-swirled/cover.jpg",
        "images/purely-swirled/story.jpg",
        "images/purely-swirled/tradeoff.jpg",
        "images/purely-swirled/research.jpg",
        "images/purely-swirled/result.jpg",
      ],
    },
    {
      title: "Women's Compass",
      tagline: "One place for young women to find the support they need",
      context: "Stanford project · with Temple Landry",
      cover: "images/womens-compass/cover.jpg",
      summary: "Girls quit sports in their teens far more than boys, even though great programs exist to help them. We set out to learn why those programs weren't reaching people.",
      steps: [
        {
          label: "The problem",
          title: "Girls are leaving sports",
          text: "By age 14, girls drop out of sports at twice the rate of boys. The big reasons: little access, few role models, and worries about safety and body image.",
          image: "",
          stats: [],
        },
        {
          label: "Research",
          title: "The resources exist. People can't find them.",
          text: "We surveyed 19 women. Almost half hadn't heard of any of five well-known women's groups.",
          image: "",
          stats: [
            { value: "84%", label: "had struggled to find resources" },
            { value: "89%", label: "wanted one central platform" },
            { value: "74%", label: "wanted mentorship most" },
          ],
        },
        {
          label: "The idea",
          title: "One website for every path",
          text: "Women's Compass brings resources together for high school girls (14–18), organized by path: athletes, future athletes, finance, and STEM.",
          image: "",
          stats: [],
        },
        {
          label: "Business model",
          title: "Sponsors fund it, female athletes spread it",
          text: "Sponsor money is split: half runs the platform, half pays female college athletes through NIL deals to promote it. More reach brings more sponsors.",
          image: "images/womens-compass/model.jpg",
          stats: [],
        },
        {
          label: "What's next",
          title: "Launch, then an app",
          text: "We planned a six-month path to launch for about $37,000, then a mobile app and more money for female NIL athletes.",
          image: "",
          stats: [],
        },
      ],
    },
  ],

  // Smaller roles, shown as a short list under the projects
  elsewhere: [
    {
      role: "Division I Varsity Swimmer",
      org: "Stanford Women's Swimming & Diving",
      when: "Aug 2024 – Present",
      summary: "I balance 20+ hours a week of training, racing, and travel with Stanford coursework. I qualified for the NCAA Championships and scored points toward our national runner-up finish.",
    },
    {
      role: "Active Board Member",
      org: "ACC Swimming & Diving Advisory Group",
      when: "Sep 2026 – Present",
      summary: "I was nominated to represent Stanford Women's Swimming & Diving. I review policy materials and give the athlete view on ACC and NCAA issues in monthly board meetings.",
    },
    {
      role: "Counselor",
      org: "Stanford Swim Camp",
      when: "Summer 2025",
      summary: "Coached 100+ campers a week, ages 9–16, across 3+ skill groups, building a positive, inclusive environment that grew their confidence and teamwork.",
    },
  ],

  skills: ["Python", "R", "Canva", "Microsoft Office", "Google Workspace", "French (moderate)", "Communication", "Collaboration", "Adaptability"],
  interests: ["Gluten-free baking", "Hiking", "Fashion", "Athlete mentorship", "Travel"],

  contact: {
    blurb: "I'd love to hear from you, whether it's about design, startups, mentorship, or swimming.",
    email: "boregan6@stanford.edu",
    linkedin: "https://www.linkedin.com/in/baileyoregan",
  },

  footer: "© 2026 Bailey O'Regan",
};
