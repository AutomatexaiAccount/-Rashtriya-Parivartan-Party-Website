export interface WingSectionBlock {
  id: string;
  num: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: { title: string; desc: string }[];
  badge?: string;
  badges?: string[];
}

export interface WingDetailContent {
  slug: string;
  eyebrow: string;
  title: string;
  titleHi: string;
  subtitle: string;
  accentColor: "navy" | "red" | "saffron" | "green";
  headerGradient: string;
  badgeText: string;
  sections: WingSectionBlock[];
}

export const WING_DETAILS: Record<string, WingDetailContent> = {
  "national-council": {
    slug: "national-council",
    eyebrow: "Party Councils & Wings | राष्ट्रीय परिषद",
    title: "National Council",
    titleHi: "राष्ट्रीय परिषद",
    subtitle: "The highest policy-making body of Rashtriya Parivartan Party (Akhand Bharat) — guiding policy direction, national priorities, and institutional coordination.",
    accentColor: "navy",
    headerGradient: "from-[#071529] via-[#0B2241] to-[#1e3a8a]",
    badgeText: "National Council Members: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – The Highest Policy-Making Body",
        paragraphs: [
          "The National Council is the highest policy-making body of Rashtriya Parivartan Party (Akhand Bharat).",
          "It plays a central role in determining the party's broad policy direction, reviewing organisational priorities and providing guidance on important national and institutional matters.",
          "A political organisation requires a body that can consider its long-term objectives, review organisational progress and provide direction to different levels of leadership. The National Council fulfils this important institutional role within the party's proposed organisational framework.",
          "The Council provides a platform for coordination between national office bearers, state presidents and heads of national cells. Through this structure, different organisational units can participate in discussions concerning policy direction, organisational development and future priorities.",
        ],
      },
      {
        id: "role",
        num: "02",
        title: "Role and Importance of the National Council",
        paragraphs: [
          "The National Council represents the party's highest policy-making level. Its role is to maintain a broader perspective on the organisation's objectives and ensure that major organisational decisions remain aligned with its guiding principles.",
          "The Council is expected to consider important subjects relating to national development, public welfare, organisational growth and constitutional responsibilities.",
          "It also provides a framework for reviewing the work of the National Executive and strengthening coordination between different organisational levels.",
        ],
      },
      {
        id: "composition",
        num: "03",
        title: "Composition of the National Council",
        paragraphs: [
          "As provided in the party's organisational framework, the National Council includes:",
        ],
        bullets: [
          "National Office Bearers",
          "State Presidents",
          "Heads of National Cells",
          "Other members as provided under the party Constitution",
        ],
        badge: "National Council Members: To Be Appointed",
      },
      {
        id: "responsibilities",
        num: "04",
        title: "Major Responsibilities",
        cards: [
          {
            title: "Policy Direction and Organisational Priorities",
            desc: "The National Council is responsible for establishing the party's broad policy direction and considering important organisational priorities, helping maintain alignment between objectives and activities.",
          },
          {
            title: "Review of National Issues",
            desc: "The Council considers important political, social and national development issues, understanding public concerns connected with the party's four guiding pillars.",
          },
          {
            title: "Guidance to the National Executive",
            desc: "Provides guidance to the National Executive, which implements approved decisions and manages day-to-day organisational activities.",
          },
          {
            title: "Coordination Between National and State Units",
            desc: "Provides a platform for communication and coordination between national leadership, state presidents and specialised organisational units.",
          },
          {
            title: "Organisational Performance Review",
            desc: "Reviews the organisation's progress, evaluates organisational priorities, discusses challenges and provides direction for further institutional development.",
          },
          {
            title: "Constitutional and Institutional Matters",
            desc: "Considers important constitutional and organisational matters in accordance with the party Constitution.",
          },
        ],
      },
      {
        id: "meetings",
        num: "05",
        title: "National Council Meetings",
        paragraphs: [
          "The National Council meets at least once every year at a national convention.",
          "These meetings provide an opportunity for members to review organisational progress, discuss important matters and establish priorities for the coming year.",
          "The national convention also provides a formal platform for communication between representatives of different organisational levels.",
        ],
      },
      {
        id: "coordination",
        num: "06",
        title: "Coordination With Other Organisational Bodies",
        paragraphs: [
          "The National Council works within the broader organisational framework of the party. Its coordination includes:",
        ],
        bullets: [
          "National Executive",
          "State-Level Leadership",
          "Women's Wing – Mahila Morcha",
          "Youth Wing – Yuva Morcha",
          "Farmers' Wing – Kisan Morcha",
          "Specialised Cells and Departments",
        ],
      },
      {
        id: "leadership",
        num: "07",
        title: "Leadership and Member Information",
        paragraphs: [
          "The names, designations, photographs and profiles of National Council members will be displayed on this page after formal appointments.",
        ],
        badges: [
          "National Council Leadership: To Be Appointed",
          "National Council Members: To Be Appointed",
        ],
      },
      {
        id: "commitment",
        num: "08",
        title: "Our Institutional Commitment",
        paragraphs: [
          "The National Council represents the party's commitment to structured leadership, policy-oriented discussions and responsible organisational development.",
          "Its role is to provide direction while maintaining the party's fundamental principles of Rashtra Hit, Jan Hit, Samajik Nyay and Samriddh Bharat.",
        ],
      },
    ],
  },

  "national-executive": {
    slug: "national-executive",
    eyebrow: "Party Councils & Wings | राष्ट्रीय कार्यकारिणी",
    title: "National Executive",
    titleHi: "राष्ट्रीय कार्यकारिणी",
    subtitle: "Managing day-to-day organisational affairs, implementing National Council policies, and coordinating across state and specialised units.",
    accentColor: "navy",
    headerGradient: "from-[#0B2241] via-[#1e293b] to-[#312e81]",
    badgeText: "National Executive Members: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – Managing Organisational Responsibilities",
        paragraphs: [
          "The National Executive is responsible for managing the day-to-day organisational affairs of Rashtriya Parivartan Party (Akhand Bharat).",
          "It plays an important role in implementing policies and decisions established by the National Council and coordinating organisational activities across different levels.",
          "While the National Council provides broad policy direction, the National Executive focuses on organisational administration, implementation, coordination and monitoring. It helps translate organisational objectives into practical activities and ensures that responsibilities are carried out in an organised manner.",
        ],
      },
      {
        id: "role",
        num: "02",
        title: "Role of the National Executive",
        paragraphs: [
          "The National Executive is expected to maintain coordination between national-level responsibilities and state-level organisational activities.",
          "It supports the development of organisational systems, monitors progress and assists different units in carrying out their assigned responsibilities.",
          "Its work is guided by the party Constitution and the decisions of the National Council.",
        ],
      },
      {
        id: "responsibilities",
        num: "03",
        title: "Major Responsibilities",
        cards: [
          {
            title: "Implementation of National Council Decisions",
            desc: "Responsible for implementing decisions and policies approved by the National Council and coordinating the organisational work required to translate decisions into practical action.",
          },
          {
            title: "Day-to-Day Organisational Administration",
            desc: "Manages day-to-day activities and administrative responsibilities, maintaining proper communication, documentation and coordination between organisational units.",
          },
          {
            title: "Coordination With State Leadership",
            desc: "Coordinates with state-level leadership to support consistent organisational functioning across priorities, responsibilities and activities.",
          },
          {
            title: "Monitoring Organisational Programmes",
            desc: "Monitors the progress of organisational programmes and activities, identifying areas requiring further coordination or attention.",
          },
          {
            title: "Organisational Development and Expansion",
            desc: "Supports the development and strengthening of the party's organisational structure, helping units work according to assigned responsibilities.",
          },
          {
            title: "Maintaining Organisational Discipline",
            desc: "Supports organisational discipline and administrative coordination, ensuring activities remain consistent with established rules and procedures.",
          },
          {
            title: "Constitutional Compliance",
            desc: "Works in accordance with the party Constitution and supports the proper performance of organisational responsibilities.",
          },
        ],
      },
      {
        id: "coordination",
        num: "04",
        title: "Coordination With Party Wings and Departments",
        paragraphs: [
          "The National Executive coordinates with different organisational bodies to ensure every unit contributes towards the party's overall objectives:",
        ],
        cards: [
          { title: "Mahila Morcha", desc: "Women's participation, leadership development and organisational activities." },
          { title: "Yuva Morcha", desc: "Youth participation, leadership development and community engagement." },
          { title: "Kisan Morcha", desc: "Farmers' concerns, agricultural development discussions and rural participation." },
          { title: "Specialised Cells", desc: "Subject-specific research, coordination and organisational support." },
        ],
      },
      {
        id: "admin-approach",
        num: "05",
        title: "Administrative Approach",
        paragraphs: [
          "The National Executive aims to promote an organised approach to administration through clearly assigned responsibilities, communication and regular review.",
          "A structured administrative system helps maintain continuity and reduces confusion between different organisational units, while ensuring that decisions are implemented in accordance with the Constitution.",
        ],
      },
      {
        id: "leadership",
        num: "06",
        title: "Leadership and Office Bearers",
        paragraphs: [
          "The National Executive will include office bearers appointed in accordance with the party's organisational and constitutional framework. Official names, designations, photographs and profiles will be published after formal appointments.",
        ],
        badge: "National Executive Members: To Be Appointed",
      },
      {
        id: "commitment",
        num: "07",
        title: "Our Commitment",
        paragraphs: [
          "The National Executive is committed to supporting the party's organisational development through coordination, administration and responsible implementation—contributing to a disciplined, transparent and accountable political organisation.",
        ],
      },
    ],
  },

  "womens-wing": {
    slug: "womens-wing",
    eyebrow: "Mahila Morcha | महिला प्रकोष्ठ",
    title: "Women's Wing – Mahila Morcha",
    titleHi: "महिला प्रकोष्ठ",
    subtitle: "Dedicated to promoting women's dignity, rights, safety, empowerment, and meaningful leadership participation across India.",
    accentColor: "red",
    headerGradient: "from-[#7f1d1d] via-[#991b1b] to-[#C8102E]",
    badgeText: "National Women's Wing Leadership: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – Women's Participation in Nation Building",
        paragraphs: [
          "The Women's Wing of Rashtriya Parivartan Party (Akhand Bharat), known as Mahila Morcha, is dedicated to promoting women's dignity, rights, safety, empowerment and participation in public life.",
          "The party believes that the development of a nation cannot be complete without the meaningful participation of women in social, economic and democratic activities.",
          "Women contribute significantly to families, communities, education, entrepreneurship, agriculture and many other areas of society. Their experiences and perspectives are important for understanding public issues and developing inclusive approaches to national development.",
          "Mahila Morcha aims to provide an organisational platform where women can participate, share their views, develop leadership abilities and contribute to important organisational discussions.",
        ],
      },
      {
        id: "vision",
        num: "02",
        title: "Vision of Mahila Morcha",
        paragraphs: [
          "The vision of Mahila Morcha is to encourage a society where women have dignity, equal opportunities and the freedom to participate meaningfully in public and organisational life.",
          "The organisation seeks to promote an environment in which women can develop confidence, gain organisational experience and take up leadership responsibilities at different levels, ensuring women's concerns receive appropriate attention in public welfare discussions.",
        ],
      },
      {
        id: "objectives",
        num: "03",
        title: "Objectives of Mahila Morcha",
        cards: [
          { title: "Women's Rights and Dignity", desc: "Promote awareness of women's rights, dignity and equal opportunities." },
          { title: "Safety and Social Awareness", desc: "Encourage awareness and discussions concerning women's safety and social well-being." },
          { title: "Political Participation", desc: "Create opportunities for women to participate in democratic and organisational activities." },
          { title: "Leadership Development", desc: "Encourage women to develop leadership, communication and organisational skills." },
          { title: "Social and Economic Empowerment", desc: "Support awareness of opportunities relating to education, skills, entrepreneurship and economic participation." },
          { title: "Representation in Decision-Making", desc: "Encourage women's participation in organisational discussions and decision-making processes." },
        ],
      },
      {
        id: "focus-areas",
        num: "04",
        title: "Key Focus Areas and Activities",
        cards: [
          { title: "Women's Awareness Programmes", desc: "Organise awareness initiatives focused on women's rights, dignity, safety and equal opportunities." },
          { title: "Leadership Development Initiatives", desc: "Encourage women to take leadership responsibilities at village, local, district, state and national levels." },
          { title: "Education and Opportunity Awareness", desc: "Encourage awareness of education, learning opportunities and skill development." },
          { title: "Economic Participation and Entrepreneurship", desc: "Support women's economic participation and entrepreneurship to strengthen economic independence." },
          { title: "Community Engagement", desc: "Encourage women to participate in community-related activities and understand local concerns." },
          { title: "Organisational Representation", desc: "Ensure women's perspectives are represented in organisational discussions and decision-making processes." },
        ],
      },
      {
        id: "structure",
        num: "05",
        title: "Organisational Structure",
        paragraphs: [
          "Mahila Morcha aims to develop an organised structure that supports women's participation at different levels. Appointments and responsibilities will be determined by the party leadership in accordance with its organisational framework.",
        ],
        bullets: [
          "National-Level Leadership",
          "State-Level Leadership",
          "District-Level Leadership",
          "Local and Community-Level Participation",
        ],
      },
      {
        id: "leadership",
        num: "06",
        title: "Leadership and Office Bearers",
        paragraphs: [
          "Official profiles, photographs and designations will be published after formal appointments.",
        ],
        badges: [
          "National Women's Wing Leadership: To Be Appointed",
          "State and District Leadership: To Be Appointed",
        ],
      },
      {
        id: "commitment",
        num: "07",
        title: "Our Commitment to Women",
        paragraphs: [
          "Mahila Morcha aims to encourage women to become active participants in social development, organisational leadership and nation-building. Women's participation strengthens democratic institutions and contributes to a more inclusive and prosperous society.",
        ],
      },
    ],
  },

  "youth-wing": {
    slug: "youth-wing",
    eyebrow: "Yuva Morcha | युवा प्रकोष्ठ",
    title: "Youth Wing – Yuva Morcha",
    titleHi: "युवा प्रकोष्ठ",
    subtitle: "Empowering young citizens to participate in democratic life, leadership development, innovation, and nation-building.",
    accentColor: "saffron",
    headerGradient: "from-[#9a3412] via-[#c2410c] to-[#FF6B00]",
    badgeText: "National Youth Wing Leadership: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – Youth as an Important Part of India's Future",
        paragraphs: [
          "The Youth Wing of Rashtriya Parivartan Party (Akhand Bharat), known as Yuva Morcha, aims to provide young citizens with opportunities to participate in democratic activities, leadership development and nation-building.",
          "India's young population represents an important source of ideas, energy, creativity and innovation—playing a vital role in shaping the country's future across education, employment, technology and social development.",
          "Yuva Morcha aims to create a platform where young people can share ideas, develop leadership skills, understand public responsibilities and contribute to the organisation's broader objectives.",
        ],
      },
      {
        id: "vision",
        num: "02",
        title: "Vision of Yuva Morcha",
        paragraphs: [
          "The vision of Yuva Morcha is to encourage responsible, informed and active youth participation in India's democratic and developmental journey.",
          "It seeks to promote an environment where young people develop their abilities, understand social responsibilities, and contribute to discussions concerning employment, education, innovation and national development.",
        ],
      },
      {
        id: "objectives",
        num: "03",
        title: "Objectives of Yuva Morcha",
        cards: [
          { title: "Youth Participation in Democracy", desc: "Encourage young people to understand and participate in democratic and organisational activities." },
          { title: "Leadership Development", desc: "Develop leadership, communication, teamwork and organisational skills among young citizens." },
          { title: "Education and Career Awareness", desc: "Encourage awareness of education, learning opportunities and career development." },
          { title: "Employment and Entrepreneurship", desc: "Promote awareness of skill development, employment opportunities and entrepreneurship." },
          { title: "Technology and Innovation", desc: "Encourage young people to contribute ideas related to technology, innovation and digital development." },
          { title: "Community Development", desc: "Support responsible youth participation in community-related activities and public welfare discussions." },
          { title: "Responsible Citizenship", desc: "Encourage respect for democratic values, public responsibility and national unity." },
        ],
      },
      {
        id: "focus-areas",
        num: "04",
        title: "Key Focus Areas and Activities",
        cards: [
          { title: "Youth Leadership Development", desc: "Provide opportunities to develop leadership abilities, take responsibility, communicate effectively and participate in decision-making." },
          { title: "Education and Learning Awareness", desc: "Encourage discussions about educational opportunities, learning resources and continuous skill development." },
          { title: "Employment and Skill Development", desc: "Promote awareness of professional skills, career opportunities, entrepreneurship and preparing for changing employment needs." },
          { title: "Entrepreneurship and Self-Reliance", desc: "Encourage young people to understand opportunities related to business, innovation and self-reliance." },
          { title: "Digital Awareness and Technology", desc: "Encourage awareness of digital platforms, technological innovation and responsible use of technology." },
          { title: "Campus and Community Participation", desc: "Encourage participation in educational and community environments to understand local issues and contribute to development." },
          { title: "Public Responsibility and National Development", desc: "Encourage young citizens to understand responsible citizenship and active participation in India's development." },
        ],
      },
      {
        id: "structure",
        num: "05",
        title: "Organisational Structure",
        paragraphs: [
          "Yuva Morcha aims to develop an organised platform for youth participation at different levels. Responsibilities and appointments will be determined by the party leadership.",
        ],
        bullets: [
          "National-Level Youth Leadership",
          "State-Level Youth Leadership",
          "District-Level Youth Leadership",
          "Local and Community-Level Participation",
        ],
      },
      {
        id: "leadership",
        num: "06",
        title: "Leadership and Office Bearers",
        paragraphs: [
          "Official names, photographs and profiles will be published after formal appointments.",
        ],
        badges: [
          "National Youth Wing Leadership: To Be Appointed",
          "State and District Leadership: To Be Appointed",
        ],
      },
      {
        id: "commitment",
        num: "07",
        title: "Our Commitment to Young Citizens",
        paragraphs: [
          "Yuva Morcha aims to encourage young people to become informed, responsible and active contributors to society—building a stronger future when young citizens receive opportunities to participate and grow.",
        ],
      },
    ],
  },

  "farmers-wing": {
    slug: "farmers-wing",
    eyebrow: "Kisan Morcha | किसान प्रकोष्ठ",
    title: "Farmers' Wing – Kisan Morcha",
    titleHi: "किसान प्रकोष्ठ",
    subtitle: "Representing farmers' concerns and supporting sustainable agricultural development, fair market access, and rural prosperity.",
    accentColor: "green",
    headerGradient: "from-[#064e3b] via-[#047857] to-[#138808]",
    badgeText: "National Farmers' Wing Leadership: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – Farmers at the Heart of National Development",
        paragraphs: [
          "The Farmers' Wing of Rashtriya Parivartan Party (Akhand Bharat), known as Kisan Morcha, is focused on understanding farmers' concerns and supporting the economic and social development of India's agricultural community.",
          "Agriculture has an important place in India's economy, society and rural life. Farmers contribute to food production and play an essential role in supporting communities and the country's economic development.",
          "Agricultural communities also face challenges including input costs, market access, income stability and changing agricultural conditions. Kisan Morcha aims to provide an organisational platform where farmers can share concerns and contribute to policy-related discussions.",
        ],
      },
      {
        id: "vision",
        num: "02",
        title: "Vision of Kisan Morcha",
        paragraphs: [
          "The vision of Kisan Morcha is to support an environment in which farmers have fair economic opportunities, better access to markets and awareness of agricultural development opportunities.",
          "The organisation aims to encourage discussions concerning sustainable agricultural practices, rural development and the economic well-being of farming communities.",
        ],
      },
      {
        id: "objectives",
        num: "03",
        title: "Objectives of Kisan Morcha",
        cards: [
          { title: "₹10,000/Month National Kisan Samman Nidhi", desc: "Provide ₹10,000 per month under the National Kisan Samman Nidhi to active farmers who cultivate their fields, live in villages, and own at least one cow." },
          { title: "300m Highway Agricultural Corridor & Rose Exports", desc: "Ensure no construction within 300 metres on either side of newly built highways—reserving the land for farmers and planting roses on central dividers for export." },
          { title: "Improved Farmers' Income", desc: "Encourage discussions and initiatives focused on improving farmers' economic opportunities and livelihoods." },
          { title: "Fair Market Opportunities", desc: "Promote awareness of market access and opportunities for agricultural producers." },
          { title: "Agricultural Input Costs", desc: "Understand concerns relating to the costs of agricultural inputs and their impact on farming communities." },
          { title: "Agricultural Scheme Awareness", desc: "Encourage awareness of relevant agricultural schemes and development opportunities." },
          { title: "Modern Agricultural Practices", desc: "Promote awareness of modern agricultural methods, technology and innovation." },
          { title: "Sustainable Agriculture", desc: "Encourage responsible agricultural practices and the sustainable use of natural resources." },
          { title: "Farmers' Participation", desc: "Provide opportunities for farmers to participate in discussions concerning agricultural challenges and priorities." },
        ],
      },
      {
        id: "focus-areas",
        num: "04",
        title: "Key Focus Areas",
        cards: [
          { title: "Farmers' Economic Development", desc: "Encourage discussions about farmers' economic conditions and opportunities for improving agricultural livelihoods." },
          { title: "Agricultural Market Access", desc: "Promote awareness and discussion concerning fair market opportunities for agricultural producers." },
          { title: "Agricultural Input Costs", desc: "Provide a platform for understanding input cost concerns and discussing possible improvements." },
          { title: "Government Scheme Awareness", desc: "Encourage the sharing of relevant information and awareness of agricultural development schemes." },
          { title: "Modern Technology in Agriculture", desc: "Encourage awareness of technological solutions and modern farming approaches." },
          { title: "Rural Development", desc: "Encourage discussions concerning rural opportunities, sustainable development and community well-being." },
          { title: "Sustainable Agricultural Practices", desc: "Support awareness of sustainable agricultural practices and environmental responsibility." },
        ],
      },
      {
        id: "representation",
        num: "05",
        title: "Farmers' Representation and Participation",
        paragraphs: [
          "Kisan Morcha aims to create an organisational platform through which farmers can communicate their concerns and participate in discussions—ensuring agricultural issues receive attention within the party's broader discussions concerning economic development and public welfare.",
        ],
      },
      {
        id: "structure",
        num: "06",
        title: "Organisational Structure",
        paragraphs: [
          "Kisan Morcha aims to develop participation at different organisational levels. Appointments and responsibilities will be determined by the party leadership.",
        ],
        bullets: [
          "National-Level Farmers' Wing Leadership",
          "State-Level Farmers' Wing Leadership",
          "District-Level Farmers' Wing Leadership",
          "Local and Rural-Level Participation",
        ],
      },
      {
        id: "leadership",
        num: "07",
        title: "Leadership and Office Bearers",
        paragraphs: [
          "Official names, photographs and profiles will be published after formal appointments.",
        ],
        badges: [
          "National Farmers' Wing Leadership: To Be Appointed",
          "State and District Leadership: To Be Appointed",
        ],
      },
      {
        id: "commitment",
        num: "08",
        title: "Our Commitment to Farmers",
        paragraphs: [
          "Kisan Morcha aims to support meaningful discussions concerning farmers' economic well-being, agricultural development and rural progress—believing India's development must include the participation of its agricultural communities.",
        ],
      },
    ],
  },

  departments: {
    slug: "departments",
    eyebrow: "Specialised Units | प्रकोष्ठ एवं विभाग",
    title: "Cells & Departments",
    titleHi: "प्रकोष्ठ एवं विभाग",
    subtitle: "Eight specialised policy, research, and coordination departments operating under the guidance of the National Executive.",
    accentColor: "saffron",
    headerGradient: "from-[#071529] via-[#0B2241] to-[#C8102E]",
    badgeText: "Department Heads & Cell Coordinators: To Be Appointed",
    sections: [
      {
        id: "intro",
        num: "01",
        title: "Introduction – Specialised Teams for Organisational Development",
        paragraphs: [
          "Rashtriya Parivartan Party (Akhand Bharat) plans to establish specialised cells and departments to focus on important areas of governance, public policy, organisational development and national progress.",
          "As an organisation develops, subjects related to law, communication, technology, education, healthcare, the environment, economic development and national security require focused attention and coordinated efforts.",
          "Each cell will concentrate on its designated area and support the party through research, coordination, planning and policy-related activities under the guidance and supervision of the National Executive.",
        ],
      },
      {
        id: "objectives",
        num: "02",
        title: "Objectives of Specialised Cells",
        paragraphs: ["The specialised cells and departments are intended to:"],
        bullets: [
          "Provide focused attention to important policy areas.",
          "Support research and subject-related discussions.",
          "Identify issues connected with public welfare and national development.",
          "Assist in organisational planning and coordination.",
          "Provide relevant inputs to the National Executive.",
          "Encourage subject-specific participation and expertise.",
          "Support the party's long-term organisational objectives.",
        ],
      },
      {
        id: "proposed-cells",
        num: "03",
        title: "Proposed Specialised Cells and Their Functions",
        cards: [
          {
            title: "1. Legal Affairs Cell",
            desc: "Focuses on legal matters, constitutional understanding and legal coordination related to organisational activities, supporting legal documentation and compliance.",
          },
          {
            title: "2. Media and Communication Cell",
            desc: "Handles public communication, media coordination, press-related activities and the consistent dissemination of official organisational information.",
          },
          {
            title: "3. Information Technology Cell",
            desc: "Focuses on digital infrastructure, technology adoption, online platforms, information management and technological development.",
          },
          {
            title: "4. Education Cell",
            desc: "Focuses on education-related concerns, learning opportunities, educational development and policy discussions.",
          },
          {
            title: "5. Healthcare Cell",
            desc: "Addresses public healthcare concerns, accessibility of healthcare services and health-related policy discussions.",
          },
          {
            title: "6. Environment Cell",
            desc: "Focuses on environmental protection, conservation of natural resources and sustainable development.",
          },
          {
            title: "7. Economic Policy Cell",
            desc: "Supports research and discussions on economic development, entrepreneurship, employment and financial growth towards a self-reliant India.",
          },
          {
            title: "8. National Security Cell",
            desc: "Focuses on national security-related policy discussions, awareness and organisational research on protecting sovereignty, unity and integrity.",
          },
        ],
      },
      {
        id: "framework",
        num: "04",
        title: "Working Framework of Specialised Cells",
        paragraphs: ["Each specialised cell will operate within the party's broader organisational framework:"],
        cards: [
          { title: "Research and Information", desc: "Studying relevant subjects and preparing information for organisational discussions." },
          { title: "Coordination", desc: "Working with the National Executive and relevant organisational units." },
          { title: "Planning", desc: "Supporting discussions and planning related to the cell's designated subject." },
          { title: "Policy Inputs", desc: "Providing subject-related inputs for consideration by appropriate organisational bodies." },
          { title: "Organisational Support", desc: "Assisting with activities connected with the party's broader objectives." },
        ],
      },
      {
        id: "national-exec",
        num: "05",
        title: "Coordination With National Executive",
        paragraphs: [
          "All specialised cells are intended to work under the guidance and supervision of the National Executive to maintain coordination between specialised work and the party's overall organisational priorities.",
          "The National Executive provides the organisational framework for coordination, while each cell focuses on its designated subject area.",
        ],
      },
      {
        id: "leadership",
        num: "06",
        title: "Leadership and Appointments",
        paragraphs: [
          "The final list of cells, their detailed responsibilities and designated leadership will be confirmed by the party leadership. Official names, designations, photographs and profiles will be published after formal appointments.",
        ],
        badges: [
          "Department Heads: To Be Appointed",
          "Cell Coordinators: To Be Appointed",
        ],
      },
      {
        id: "future",
        num: "07",
        title: "Future Organisational Development",
        paragraphs: [
          "As the organisation develops, specialised cells and departments will provide a structured platform for focused discussions, research and coordination across important areas of public policy and national development.",
        ],
      },
      {
        id: "commitment",
        num: "08",
        title: "Our Commitment",
        paragraphs: [
          "Rashtriya Parivartan Party (Akhand Bharat) believes that responsible national development requires organised thinking, focused attention and coordinated efforts—supporting our guiding principles of Rashtra Hit, Jan Hit, Samajik Nyay and Samriddh Bharat.",
        ],
      },
    ],
  },
};

