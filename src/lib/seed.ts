import bcrypt from "bcryptjs";
import { getDb } from "./db";

declare global {
  var __rppSeeded: boolean | undefined;
}

const INDIAN_STATES_AND_UTS = [
  { slug: "uttar-pradesh", name_en: "Uttar Pradesh", name_hi: "उत्तर प्रदेश", capital: "Lucknow", status: "active", districts_count: 75, office_address: "National Headquarters: Lucknow, Uttar Pradesh | Central Office: Noida, Gautam Buddha Nagar, Uttar Pradesh" },
  { slug: "andhra-pradesh", name_en: "Andhra Pradesh", name_hi: "आंध्र प्रदेश", capital: "Amaravati", status: "pending_setup", districts_count: 26, office_address: "" },
  { slug: "arunachal-pradesh", name_en: "Arunachal Pradesh", name_hi: "अरुणाचल प्रदेश", capital: "Itanagar", status: "pending_setup", districts_count: 26, office_address: "" },
  { slug: "assam", name_en: "Assam", name_hi: "असम", capital: "Dispur", status: "pending_setup", districts_count: 35, office_address: "" },
  { slug: "bihar", name_en: "Bihar", name_hi: "बिहार", capital: "Patna", status: "pending_setup", districts_count: 38, office_address: "" },
  { slug: "chhattisgarh", name_en: "Chhattisgarh", name_hi: "छत्तीसगढ़", capital: "Raipur", status: "pending_setup", districts_count: 33, office_address: "" },
  { slug: "goa", name_en: "Goa", name_hi: "गोवा", capital: "Panaji", status: "pending_setup", districts_count: 2, office_address: "" },
  { slug: "gujarat", name_en: "Gujarat", name_hi: "गुजरात", capital: "Gandhinagar", status: "pending_setup", districts_count: 33, office_address: "" },
  { slug: "haryana", name_en: "Haryana", name_hi: "हरियाणा", capital: "Chandigarh", status: "pending_setup", districts_count: 22, office_address: "" },
  { slug: "himachal-pradesh", name_en: "Himachal Pradesh", name_hi: "हिमाचल प्रदेश", capital: "Shimla", status: "pending_setup", districts_count: 12, office_address: "" },
  { slug: "jharkhand", name_en: "Jharkhand", name_hi: "झारखंड", capital: "Ranchi", status: "pending_setup", districts_count: 24, office_address: "" },
  { slug: "karnataka", name_en: "Karnataka", name_hi: "कर्नाटक", capital: "Bengaluru", status: "pending_setup", districts_count: 31, office_address: "" },
  { slug: "kerala", name_en: "Kerala", name_hi: "केरल", capital: "Thiruvananthapuram", status: "pending_setup", districts_count: 14, office_address: "" },
  { slug: "madhya-pradesh", name_en: "Madhya Pradesh", name_hi: "मध्य प्रदेश", capital: "Bhopal", status: "pending_setup", districts_count: 55, office_address: "" },
  { slug: "maharashtra", name_en: "Maharashtra", name_hi: "महाराष्ट्र", capital: "Mumbai", status: "pending_setup", districts_count: 36, office_address: "" },
  { slug: "manipur", name_en: "Manipur", name_hi: "मणिपुर", capital: "Imphal", status: "pending_setup", districts_count: 16, office_address: "" },
  { slug: "meghalaya", name_en: "Meghalaya", name_hi: "मेघालय", capital: "Shillong", status: "pending_setup", districts_count: 12, office_address: "" },
  { slug: "mizoram", name_en: "Mizoram", name_hi: "मिज़ोरम", capital: "Aizawl", status: "pending_setup", districts_count: 11, office_address: "" },
  { slug: "nagaland", name_en: "Nagaland", name_hi: "नागालैंड", capital: "Kohima", status: "pending_setup", districts_count: 16, office_address: "" },
  { slug: "odisha", name_en: "Odisha", name_hi: "ओडिशा", capital: "Bhubaneswar", status: "pending_setup", districts_count: 30, office_address: "" },
  { slug: "punjab", name_en: "Punjab", name_hi: "पंजाब", capital: "Chandigarh", status: "pending_setup", districts_count: 23, office_address: "" },
  { slug: "rajasthan", name_en: "Rajasthan", name_hi: "राजस्थान", capital: "Jaipur", status: "pending_setup", districts_count: 50, office_address: "" },
  { slug: "sikkim", name_en: "Sikkim", name_hi: "सिक्किम", capital: "Gangtok", status: "pending_setup", districts_count: 6, office_address: "" },
  { slug: "tamil-nadu", name_en: "Tamil Nadu", name_hi: "तमिलनाडु", capital: "Chennai", status: "pending_setup", districts_count: 38, office_address: "" },
  { slug: "telangana", name_en: "Telangana", name_hi: "तेलंगाना", capital: "Hyderabad", status: "pending_setup", districts_count: 33, office_address: "" },
  { slug: "tripura", name_en: "Tripura", name_hi: "त्रिपुरा", capital: "Agartala", status: "pending_setup", districts_count: 8, office_address: "" },
  { slug: "uttarakhand", name_en: "Uttarakhand", name_hi: "उत्तराखंड", capital: "Dehradun", status: "pending_setup", districts_count: 13, office_address: "" },
  { slug: "west-bengal", name_en: "West Bengal", name_hi: "पश्चिम बंगाल", capital: "Kolkata", status: "pending_setup", districts_count: 23, office_address: "" },
  { slug: "delhi", name_en: "Delhi (NCT)", name_hi: "दिल्ली (राष्ट्रीय राजधानी क्षेत्र)", capital: "New Delhi", status: "pending_setup", districts_count: 11, office_address: "" },
  { slug: "jammu-kashmir", name_en: "Jammu & Kashmir", name_hi: "जम्मू और कश्मीर", capital: "Srinagar / Jammu", status: "pending_setup", districts_count: 20, office_address: "" },
  { slug: "ladakh", name_en: "Ladakh", name_hi: "लद्दाख", capital: "Leh", status: "pending_setup", districts_count: 2, office_address: "" },
  { slug: "chandigarh", name_en: "Chandigarh", name_hi: "चंडीगढ़", capital: "Chandigarh", status: "pending_setup", districts_count: 1, office_address: "" },
  { slug: "puducherry", name_en: "Puducherry", name_hi: "पुदुचेरी", capital: "Puducherry", status: "pending_setup", districts_count: 4, office_address: "" },
  { slug: "andaman-nicobar", name_en: "Andaman & Nicobar Islands", name_hi: "अंडमान और निकोबार द्वीप समूह", capital: "Port Blair", status: "pending_setup", districts_count: 3, office_address: "" },
  { slug: "dadra-nagar-haveli-daman-diu", name_en: "Dadra & Nagar Haveli and Daman & Diu", name_hi: "दादरा और नगर हवेली एवं दमन और दीव", capital: "Daman", status: "pending_setup", districts_count: 3, office_address: "" },
  { slug: "lakshadweep", name_en: "Lakshadweep", name_hi: "लक्षद्वीप", capital: "Kavaratti", status: "pending_setup", districts_count: 1, office_address: "" },
];

const CONSTITUTION_CHAPTERS = [
  {
    chapter_number: 1,
    title_en: "Introduction & Party Identity",
    title_hi: "प्रस्तावना एवं दल की पहचान",
    is_pending: 1,
    articles: [
      {
        number: "Article 1",
        title_en: "Name & Short Name",
        title_hi: "नाम एवं संक्षिप्त नाम",
        text_en: "The name of the party shall be Rashtriya Parivartan Party (Akhand Bharat), in Hindi राष्ट्रीय परिवर्तन पार्टी (अखंड भारत), and short name रापपा (अखंड भारत). Complete official constitutional text is pending upload by the party.",
        text_hi: "दल का नाम राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) तथा संक्षिप्त नाम रापपा (अखंड भारत) है। पूर्ण आधिकारिक संवैधानिक पाठ दल द्वारा अपलोड किया जाना शेष है।",
      },
      {
        number: "Article 2",
        title_en: "National Headquarters & Central Office",
        title_hi: "राष्ट्रीय मुख्यालय एवं केंद्रीय कार्यालय",
        text_en: "National Headquarters: Lucknow, Uttar Pradesh, India. Central Office: Noida, Gautam Buddha Nagar, Uttar Pradesh, India. Detailed address and constitutional clause text awaiting official party document.",
        text_hi: "राष्ट्रीय मुख्यालय: लखनऊ, उत्तर प्रदेश, भारत। केंद्रीय कार्यालय: नोएडा, गौतम बुद्ध नगर, उत्तर प्रदेश, भारत। विस्तृत संवैधानिक पाठ आधिकारिक दस्तावेज़ की प्रतीक्षा में है।",
      },
    ],
  },
  {
    chapter_number: 2,
    title_en: "Party Flag & Official Emblem",
    title_hi: "दल का ध्वज एवं आधिकारिक प्रतीक चिह्न",
    is_pending: 1,
    articles: [
      {
        number: "Article 3",
        title_en: "Official Party Emblem",
        title_hi: "आधिकारिक दल प्रतीक चिह्न",
        text_en: "The official emblem features the Red Rose within circular green and red rings on a white field. Exact constitutional specifications and flag dimensions are pending official party constitution text.",
        text_hi: "आधिकारिक प्रतीक चिह्न में श्वेत पृष्ठभूमि पर हरे और लाल वृत्ताकार घेरों के भीतर लाल गुलाब अंकित है। ध्वज के सटीक संवैधानिक विवरण आधिकारिक दस्तावेज़ की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 3,
    title_en: "Party Objectives & Constitutional Commitments",
    title_hi: "दल के उद्देश्य एवं संवैधानिक प्रतिबद्धताएँ",
    is_pending: 1,
    articles: [
      {
        number: "Article 4",
        title_en: "Core Objectives",
        title_hi: "मूल उद्देश्य",
        text_en: "Guided by Rashtra Hit (National Interest), Jan Hit (Public Welfare), Samajik Nyay (Social Justice), and Samriddh Bharat (Prosperous India). Full constitutional text pending party release.",
        text_hi: "राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत के सिद्धांतों से प्रेरित। पूर्ण संवैधानिक पाठ दल द्वारा जारी किया जाना शेष है।",
      },
      {
        number: "Article 5",
        title_en: "Constitutional Commitments",
        title_hi: "संवैधानिक निष्ठा",
        text_en: "Full text of the party's statutory pledge to the Constitution of India and democratic principles is pending upload of the approved party constitution.",
        text_hi: "भारत के संविधान और लोकतांत्रिक सिद्धांतों के प्रति निष्ठा का पूर्ण आधिकारिक पाठ स्वीकृत संविधान दस्तावेज़ अपलोड होने पर प्रदर्शित किया जाएगा।",
      },
    ],
  },
  {
    chapter_number: 4,
    title_en: "Membership",
    title_hi: "सदस्यता",
    is_pending: 1,
    articles: [
      {
        number: "Article 6",
        title_en: "Categories of Membership",
        title_hi: "सदस्यता की श्रेणियाँ",
        text_en: "Primary Membership (₹100/year), Active Membership (₹500/year), and Lifetime Membership (₹11,000). Detailed eligibility, term, and renewal provisions are pending the complete approved constitution.",
        text_hi: "प्राथमिक सदस्यता (₹100/वर्ष), सक्रिय सदस्यता (₹500/वर्ष), और आजीवन सदस्यता (₹11,000)। विस्तृत पात्रता एवं नियम स्वीकृत संविधान की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 5,
    title_en: "Organizational Structure",
    title_hi: "संगठनात्मक संरचना",
    is_pending: 1,
    articles: [
      {
        number: "Article 7 - 12",
        title_en: "National, State, District, Assembly & Booth Tiers",
        title_hi: "राष्ट्रीय, प्रदेश, जिला, विधानसभा एवं बूथ स्तर",
        text_en: "Five-tier organizational structure spanning National, State, District, Assembly, and Booth levels. Detailed article-by-article rules are pending upload of the approved constitution.",
        text_hi: "राष्ट्रीय, प्रदेश, जिला, विधानसभा और बूथ स्तर तक विस्तृत पाँच-स्तरीय संगठनात्मक ढाँचा। अनुच्छेद-वार नियम स्वीकृत संविधान की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 6,
    title_en: "National Council & Internal Elections",
    title_hi: "राष्ट्रीय परिषद एवं आंतरिक निर्वाचन",
    is_pending: 1,
    articles: [
      {
        number: "Article 13 - 18",
        title_en: "National Council & Election Procedures",
        title_hi: "राष्ट्रीय परिषद एवं निर्वाचन प्रक्रिया",
        text_en: "Provisions governing the National Council, National Executive, and internal party elections are pending the complete approved constitutional text.",
        text_hi: "राष्ट्रीय परिषद, राष्ट्रीय कार्यकारिणी और आंतरिक निर्वाचन से संबंधित प्रावधान पूर्ण स्वीकृत संविधान पाठ की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 7,
    title_en: "Women's, Youth & Farmers' Wings",
    title_hi: "महिला, युवा एवं किसान प्रकोष्ठ",
    is_pending: 1,
    articles: [
      {
        number: "Article 19 - 21",
        title_en: "Party Morchas & Wings",
        title_hi: "दल के मोर्चे एवं प्रकोष्ठ",
        text_en: "Constitutional provisions for Women's Wing, Youth Wing, Farmers' Wing, and approved departments are pending upload of the official party constitution.",
        text_hi: "महिला, युवा, किसान प्रकोष्ठ और अन्य स्वीकृत विभागों के संवैधानिक प्रावधान आधिकारिक दस्तावेज़ की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 8,
    title_en: "Financial Management, Discipline & Candidate Selection",
    title_hi: "वित्तीय प्रबंधन, अनुशासन एवं प्रत्याशी चयन",
    is_pending: 1,
    articles: [
      {
        number: "Article 22 - 27",
        title_en: "Finance, Audit, Discipline & Parliamentary Board",
        title_hi: "वित्त, अंकेक्षण, अनुशासन एवं संसदीय बोर्ड",
        text_en: "Rules for party funds, auditing, disciplinary action, and candidate selection are pending the complete approved constitution document.",
        text_hi: "दल के कोष, अंकेक्षण, अनुशासनात्मक कार्रवाई और प्रत्याशी चयन के नियम पूर्ण स्वीकृत संविधान दस्तावेज़ की प्रतीक्षा में हैं।",
      },
    ],
  },
  {
    chapter_number: 9,
    title_en: "Pending Provisions (Article 28 & Amendments)",
    title_hi: "लंबित प्रावधान (अनुच्छेद 28 एवं संशोधन)",
    is_pending: 1,
    articles: [
      {
        number: "Article 28",
        title_en: "Pending Official Party Text",
        title_hi: "आधिकारिक दल पाठ प्रतीक्षारत",
        text_en: "PENDING: Article 28 and any incomplete constitutional provisions remain pending until Rashtriya Parivartan Party (Akhand Bharat) supplies the complete approved text.",
        text_hi: "लंबित: अनुच्छेद 28 तथा अन्य अपूर्ण संवैधानिक प्रावधान राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) द्वारा पूर्ण स्वीकृत पाठ उपलब्ध कराए जाने तक लंबित रहेंगे।",
      },
    ],
  },
];

export function ensureSeeded() {
  if (globalThis.__rppSeeded) return;

  const db = getDb();

  // 1. Seed default admin user if no users exist
  const userCount = (
    db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }
  ).c;
  if (userCount === 0) {
    const adminHash = bcrypt.hashSync("Admin@RPP2026", 10);
    const editorHash = bcrypt.hashSync("Editor@RPP2026", 10);
    db.prepare(
      "INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)"
    ).run(
      "admin@rppakhandbharat.org",
      "RPP Super Administrator",
      adminHash,
      "super_admin"
    );
    db.prepare(
      "INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)"
    ).run(
      "media@rppakhandbharat.org",
      "RPP Media Editor",
      editorHash,
      "editor"
    );
  }

  // 2. Seed banners using supplied official assets
  const bannerCount = (
    db.prepare("SELECT COUNT(*) as c FROM banners").get() as { c: number }
  ).c;
  if (bannerCount === 0) {
    const insertBanner = db.prepare(`
      INSERT INTO banners (
        title_en, title_hi, subtitle_en, subtitle_hi,
        cta_label_en, cta_label_hi, cta_href,
        secondary_label_en, secondary_label_hi, secondary_href,
        image_url, sort_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    insertBanner.run(
      "Rashtriya Parivartan Party (Akhand Bharat)",
      "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)",
      "Rashtra Hit | Jan Hit | Samajik Nyay | Samriddh Bharat — Led by National President Shri Anendra Kumar Singh",
      "राष्ट्र हित | जन हित | सामाजिक न्याय | समृद्ध भारत — राष्ट्रीय अध्यक्ष श्री अनेंद्र कुमार सिंह के नेतृत्व में",
      "Know Our Party",
      "दल को जानें",
      "/about",
      "Join the Party",
      "पार्टी से जुड़ें",
      "/join",
      "/images/president-banner.jpeg",
      1
    );

    insertBanner.run(
      "Meet Our National Leadership",
      "हमारे राष्ट्रीय नेतृत्व से मिलें",
      "Building an organization rooted in social justice, transparency, and national unity from Booth to National level.",
      "बूथ से राष्ट्रीय स्तर तक सामाजिक न्याय, पारदर्शिता और राष्ट्रीय एकता पर आधारित संगठन का निर्माण।",
      "Meet Our Leadership",
      "नेतृत्व देखें",
      "/leadership",
      "Read Our Vision",
      "हमारा दृष्टिकोण पढ़ें",
      "/about#vision",
      "/images/president-banner.jpeg",
      2
    );
  }

  // 3. Seed verified National President ONLY (no invented names)
  const leaderCount = (
    db.prepare("SELECT COUNT(*) as c FROM leaders").get() as { c: number }
  ).c;
  if (leaderCount === 0) {
    db.prepare(`
      INSERT INTO leaders (
        name_en, name_hi, designation_en, designation_hi,
        category, level, state_name, bio_en, bio_hi,
        responsibilities_en, responsibilities_hi,
        previous_positions_en, previous_positions_hi,
        photo_url, is_verified, is_published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, 1)
    `).run(
      "Shri Anendra Kumar Singh",
      "श्री अनेंद्र कुमार सिंह",
      "National President & Founder",
      "राष्ट्रीय अध्यक्ष एवं संस्थापक",
      "national_president",
      "national",
      "Uttar Pradesh",
      "Shri Anendra Kumar Singh is the Founder and National President of Rashtriya Parivartan Party (Akhand Bharat). Detailed official biography is awaiting release by the party.",
      "श्री अनेंद्र कुमार सिंह राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) के संस्थापक एवं राष्ट्रीय अध्यक्ष हैं। विस्तृत आधिकारिक जीवन परिचय दल द्वारा जारी किया जाना शेष है।",
      "Overall national leadership, organizational expansion across India, policy direction, and presiding over the National Executive and National Council.",
      "संपूर्ण राष्ट्रीय नेतृत्व, देशभर में संगठनात्मक विस्तार, नीतिगत मार्गदर्शन तथा राष्ट्रीय कार्यकारिणी एवं राष्ट्रीय परिषद की अध्यक्षता।",
      "Founder — Rashtriya Parivartan Party (Akhand Bharat)",
      "संस्थापक — राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)",
      "/images/president-portrait.jpg"
    );
  }

  // 4. Seed all Indian States & UTs
  const stateCount = (
    db.prepare("SELECT COUNT(*) as c FROM states").get() as { c: number }
  ).c;
  if (stateCount === 0) {
    const insertState = db.prepare(`
      INSERT INTO states (slug, name_en, name_hi, capital, office_address, status, districts_count)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of INDIAN_STATES_AND_UTS) {
      insertState.run(
        s.slug,
        s.name_en,
        s.name_hi,
        s.capital,
        s.office_address,
        s.status,
        s.districts_count
      );
    }
  }

  // 5. Seed Constitution chapters
  const constCount = (
    db.prepare("SELECT COUNT(*) as c FROM constitution_chapters").get() as {
      c: number;
    }
  ).c;
  if (constCount === 0) {
    const insertChap = db.prepare(`
      INSERT INTO constitution_chapters (chapter_number, title_en, title_hi, articles_json, is_pending, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const c of CONSTITUTION_CHAPTERS) {
      insertChap.run(
        c.chapter_number,
        c.title_en,
        c.title_hi,
        JSON.stringify(c.articles),
        c.is_pending,
        c.chapter_number
      );
    }
  }

  // 6. Seed Site Settings
  const settingsDefaults: Record<string, string> = {
    hq_address_en: "Lucknow, Uttar Pradesh, India (Detailed street address awaiting party confirmation)",
    hq_address_hi: "लखनऊ, उत्तर प्रदेश, भारत (विस्तृत पता दल की पुष्टि की प्रतीक्षा में)",
    central_office_en: "Noida, Gautam Buddha Nagar, Uttar Pradesh, India (Detailed street address awaiting party confirmation)",
    central_office_hi: "नोएडा, गौतम बुद्ध नगर, उत्तर प्रदेश, भारत (विस्तृत पता दल की पुष्टि की प्रतीक्षा में)",
    official_email: "",
    official_phone: "",
    maps_embed_url: "",
    facebook_url: "",
    instagram_url: "",
    youtube_url: "",
    twitter_url: "",
    whatsapp_url: "",
    donation_enabled: "false",
    membership_payment_enabled: "false",
    constitution_pdf_url: "",
  };
  const insertSetting = db.prepare(
    "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)"
  );
  for (const [k, v] of Object.entries(settingsDefaults)) {
    insertSetting.run(k, v);
  }

  // 7. Seed Wing / Council pages
  const wingPages = [
    {
      slug: "national-council",
      title_en: "National Council",
      title_hi: "राष्ट्रीय परिषद",
      content_en: "The National Council is the apex deliberative body of Rashtriya Parivartan Party (Akhand Bharat). Approved member list, announcements, and session records will be published here via the Admin Dashboard.",
      content_hi: "राष्ट्रीय परिषद राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) की सर्वोच्च विचार-विमर्श संस्था है। स्वीकृत सदस्यों की सूची, घोषणाएँ और सत्र विवरण एडमिन डैशबोर्ड के माध्यम से यहाँ प्रकाशित किए जाएँगे।",
    },
    {
      slug: "national-executive",
      title_en: "National Executive",
      title_hi: "राष्ट्रीय कार्यकारिणी",
      content_en: "The National Executive oversees policy implementation and national organizational coordination under the leadership of National President Shri Anendra Kumar Singh. Official office-bearer appointments are awaiting party release.",
      content_hi: "राष्ट्रीय कार्यकारिणी राष्ट्रीय अध्यक्ष श्री अनेंद्र कुमार सिंह के नेतृत्व में नीति कार्यान्वयन और राष्ट्रीय संगठनात्मक समन्वय का संचालन करती है। पदाधिकारियों की आधिकारिक नियुक्तियाँ दल द्वारा जारी की जानी शेष हैं।",
    },
    {
      slug: "womens-wing",
      title_en: "Women's Wing (Mahila Morcha)",
      title_hi: "महिला प्रकोष्ठ (महिला मोर्चा)",
      content_en: "Dedicated to women's empowerment, safety, leadership representation, and social justice across India. Wing office bearers and activities will be updated once officially announced.",
      content_hi: "संपूर्ण भारत में महिला सशक्तिकरण, सुरक्षा, नेतृत्व भागीदारी और सामाजिक न्याय के लिए समर्पित। प्रकोष्ठ के पदाधिकारी एवं गतिविधियाँ आधिकारिक घोषणा के उपरांत अद्यतन की जाएँगी।",
    },
    {
      slug: "youth-wing",
      title_en: "Youth Wing (Yuva Morcha)",
      title_hi: "युवा प्रकोष्ठ (युवा मोर्चा)",
      content_en: "Mobilizing India's youth for nation-building, employment, education, and democratic participation. State and national youth leadership appointments are awaiting party notification.",
      content_hi: "राष्ट्र निर्माण, रोजगार, शिक्षा और लोकतांत्रिक भागीदारी के लिए देश के युवाओं को संगठित करने हेतु समर्पित। राष्ट्रीय एवं प्रदेश युवा नेतृत्व की नियुक्तियाँ आधिकारिक अधिसूचना की प्रतीक्षा में हैं।",
    },
    {
      slug: "farmers-wing",
      title_en: "Farmers' Wing (Kisan Morcha)",
      title_hi: "किसान प्रकोष्ठ (किसान मोर्चा)",
      content_en: "Advocating for farmer welfare, fair agricultural prices, rural infrastructure, and sustainable agriculture. Office bearers and programme schedules will be published upon official announcement.",
      content_hi: "किसान कल्याण, उचित कृषि मूल्य, ग्रामीण बुनियादी ढाँचे और टिकाऊ खेती के लिए समर्पित। पदाधिकारी एवं कार्यक्रम विवरण आधिकारिक घोषणा के बाद प्रकाशित किए जाएँगे।",
    },
    {
      slug: "departments",
      title_en: "Party Cells & Departments",
      title_hi: "दल के प्रकोष्ठ एवं विभाग",
      content_en: "Specialized party departments including Policy & Research, Media & Communications, IT & Social Media, Legal Cell, and Booth Management. Departmental heads will be listed here upon official appointment.",
      content_hi: "नीति एवं अनुसंधान, मीडिया एवं संचार, आईटी एवं सोशल मीडिया, विधि प्रकोष्ठ तथा बूथ प्रबंधन सहित विशेष विभाग। विभागाध्यक्षों की सूची आधिकारिक नियुक्ति के उपरांत प्रकाशित की जाएगी।",
    },
  ];
  const insertPage = db.prepare(
    "INSERT OR IGNORE INTO pages (slug, title_en, title_hi, content_en, content_hi) VALUES (?, ?, ?, ?, ?)"
  );
  for (const p of wingPages) {
    insertPage.run(p.slug, p.title_en, p.title_hi, p.content_en, p.content_hi);
  }

  globalThis.__rppSeeded = true;
}

