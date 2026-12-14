/**
 * Executive AI & Engineering Portfolio Configuration
 * --------------------------------------------------
 * To switch a project from "placeholder" mode to live video playback:
 *
 * Option A — Cloudflare R2 (Custom Domain, zero egress fees):
 *   videoType: "r2",
 *   videoUrl: "https://media.yourdomain.com/revit-ai-demo.mp4",
 *   posterUrl: "https://media.yourdomain.com/revit-ai-demo-poster.jpg",
 *   captionsUrl: "",
 *
 * Option B — Cloudflare Stream (Adaptive HLS + Embed Player):
 *   videoType: "stream",
 *   streamIframeUrl: "https://customer-XXXX.cloudflarestream.com/<VIDEO_UID>/iframe",
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: {
      en: "Vorasut Limwuttigraijirat",
      th: "วรสุต ลิ้มวุฒิไกรจิรัฐ",
    },
    monogram: "VL",
    portraitUrl: "./assets/vorasut-portrait.jpg",
    title: {
      en: "Engineering Manager | Construction & Project Management | Structural Engineering, Precast & AI Automation",
      th: "ผู้จัดการฝ่ายวิศวกรรม | บริหารโครงการก่อสร้าง | วิศวกรรมโครงสร้าง พรีคาสท์ และระบบอัตโนมัติ AI",
    },
    licenseBadge: {
      en: "Licensed Professional Civil Engineer (Sor Yor 7886) • 25+ Years • 115+ Projects Across 5 Countries",
      th: "สามัญวิศวกรโยธา (สย. 7886) • ประสบการณ์กว่า 25 ปี • ส่งมอบแล้ว 115+ โครงการใน 5 ประเทศ",
    },
    location: {
      en: "Bangkok, Thailand",
      th: "กรุงเทพมหานคร, ประเทศไทย",
    },
    phone: "084-469-2255",
    email: "vorasut@gmail.com",
    lineId: "vorasut",
    resumePdfUrl: "./assets/Vorasut_Limwuttigraijirat_Resume.pdf",
    liveUrl: "https://vorasut-ai.github.io",
  },

  hero: {
    headline: {
      en: "115+ Projects Across 5 Countries — Driven by Engineering Leadership & AI Automation.",
      th: "ประสบการณ์บริหารและออกแบบกว่า 115+ โครงการใน 5 ประเทศ — ผสานวิศวกรรมและ AI Automation",
    },
    subheadline: {
      en: "25+ years across consulting, contracting, data centers, and property developer-side engineering. Led 67 residential developments (>THB 50B) at Pruksa, the THB 100B PTT 4th Gas Transmission Pipeline, 2 Data Center facilities, power plant demolition, and production Revit + AI workflows.",
      th: "ประสบการณ์กว่า 25 ปีครบทั้งฝั่งผู้พัฒนาอสังหาริมทรัพย์ ที่ปรึกษาวิศวกรรม และผู้รับเหมา คุมงาน 67 โครงการ (>50,000 ล้านบาท) ที่พฤกษา โครงการท่อส่งก๊าซฯ ปตท. (100,000 ล้านบาท) Data Center 2 แห่ง งานรื้อถอนโรงไฟฟ้า และพัฒนาระบบ Revit + AI Automation",
    },
    kpis: [
      {
        value: "115+ Projects",
        label: {
          en: "Delivered Across 5 Countries (TH, US, TW, VN, MM)",
          th: "ผลงานรวมใน 5 ประเทศ (ไทย, สหรัฐฯ, ไต้หวัน, เวียดนาม, เมียนมา)",
        },
      },
      {
        value: "THB 150B+",
        label: {
          en: "Pruksa 50B + PTT Gas Pipeline 100B+",
          th: "มูลค่าโครงการรวม (พฤกษา 5 หมื่นล้าน + ปตท. 1 แสนล้าน)",
        },
      },
      {
        value: "THB 40M Saved",
        label: {
          en: "Precast 60% → 80% • ≥5% Material Cut",
          th: "ประหยัดงบ Precast 40 ล้าน • เพิ่มสัดส่วน 60%→80%",
        },
      },
      {
        value: "2 mo → 1 mo",
        label: {
          en: "Structural Design Lead Time via Revit + AI",
          th: "ลดเวลาออกแบบโครงสร้างครึ่งหนึ่งด้วย Revit + AI",
        },
      },
    ],
  },

  projects: [
    {
      id: "executive-ai-portfolio",
      company: "Vorasut Limwuttigraijirat — Executive Showcase",
      period: "2026 Portfolio",
      durationLabel: "60s Video",
      title: {
        en: "Executive AI & Engineering Portfolio (60-Second Showcase)",
        th: "วิดีโอพอร์ตโฟลิโอความสามารถด้าน AI และวิศวกรรม (60 วินาที)",
      },
      summary: {
        en: "60-second executive video overview combining 25+ years of structural & project management leadership (115+ projects across 5 countries) with practical AI, Python, and Revit BIM automation workflows.",
        th: "วิดีโอแนะนำความสามารถ 60 วินาที สรุปประสบการณ์บริหารงานวิศวกรรม 25+ ปี (115+ โครงการใน 5 ประเทศ) ผสานการใช้ AI, Python และ Revit BIM Automation เพื่อลดต้นทุนและเร่งเวลาส่งมอบจริง",
      },
      metrics: [
        { en: "115+ Projects • 5 Countries", th: "115+ โครงการ • 5 ประเทศ" },
        { en: "THB 50B+ & THB 40M Saved", th: "พอร์ต 5 หมื่นล้าน • ประหยัด 40 ล้าน" },
        { en: "Revit + Python + AI", th: "Revit + Python + AI" },
      ],
      tools: ["Revit (BIM)", "Python", "Google Gemini Pro", "Claude Pro", "Precast & VE"],
      videoType: "r2",
      videoUrl: "./assets/Portfolio_Vorasut.mp4",
      posterUrl: "./assets/Portfolio_Vorasut-poster.jpg",
      captionsUrl: "",
      streamIframeUrl: "",
      architecture: [
        {
          step: "01",
          name: { en: "Engineering Scale & Governance", th: "สเกลงานบริหารและมาตรฐานวิศวกรรม" },
          detail: {
            en: "Led 67 residential developments (>THB 50B) at Pruksa, PTT THB 100B pipeline, 2 Data Centers, and international power/nuclear projects.",
            th: "คุมงาน 67 โครงการ (>5 หมื่นล้านบาท) ที่พฤกษา โครงการท่อก๊าซ ปตท. แสนล้าน Data Center 2 แห่ง และโรงไฟฟ้านิวเคลียร์/ต่างประเทศ",
          },
        },
        {
          step: "02",
          name: { en: "Value Engineering & Precast", th: "Value Engineering และโครงสร้าง Precast" },
          detail: {
            en: "Saved THB 40M via precast transitions, shifted WSD → USD (≥5% material savings), and expanded Landy Home precast share from 60% to 80%.",
            th: "ประหยัดงบ 40 ล้านบาทด้วย Precast ปรับมาตรฐาน WSD → USD ลดค่าวัสดุ ≥5% และขยายสัดส่วน Precast ที่ Landy Home จาก 60% เป็น 80%",
          },
        },
        {
          step: "03",
          name: { en: "AI & BIM Production Automation", th: "ระบบอัตโนมัติ AI และ Revit BIM" },
          detail: {
            en: "Built Revit + Python + AI structural drawing automation (halving lead time 2 mo → 1 mo) and the AI Auto-Pile Test Reporter.",
            th: "พัฒนาระบบ Revit + Python + AI ลดเวลาออกแบบจาก 2 เดือนเหลือ 1 เดือน และสร้าง AI Auto-Pile Test Reporter ออกรายงานตรวจเสาเข็มอัตโนมัติ",
          },
        },
        {
          step: "04",
          name: { en: "Repeatable KPI Delivery", th: "การบริหารทีมด้วยตัวชี้วัดผลิตภาพ" },
          detail: {
            en: "Tracked structural output in m²/person/month so staffing, factory utilisation, and schedule delivery remain measurable.",
            th: "วัดผลิตภาพงานออกแบบเป็น ตร.ม./คน/เดือน เพื่อวางแผนกำลังคนและกำลังผลิตโรงงานอย่างแม่นยำ",
          },
        },
      ],
    },
    {
      id: "revit-bim-ai",
      company: "Landy Home",
      period: "Nov 2025 – Present",
      durationLabel: "90s Demo",
      title: {
        en: "Revit & BIM Structural Automation with AI",
        th: "ระบบอัตโนมัติออกแบบโครงสร้าง Revit & BIM ร่วมกับ AI",
      },
      summary: {
        en: "Automated generation of structural BIM models and precast production drawings in Revit using Python and AI workflows — cutting structural design lead time from 2 months to 1 month while lifting precast house share from 60% to 80%.",
        th: "สร้างระบบช่วยขึ้นโมเดลโครงสร้างและออกแบบก่อสร้าง Precast ใน Revit อัตโนมัติด้วย Python และ AI ช่วยลดระยะเวลาออกแบบโครงสร้างจาก 2 เดือนเหลือ 1 เดือน และเพิ่มสัดส่วนการใช้ชิ้นส่วนพรีคาสท์จาก 60% เป็น 80%",
      },
      metrics: [
        { en: "Lead Time: 2 mo → 1 mo", th: "เวลาออกแบบ: 2 เดือน → 1 เดือน" },
        { en: "Precast Share: 60% → 80%", th: "สัดส่วน Precast: 60% → 80%" },
        { en: "KPI: m² / person / month", th: "วัดผล: ตร.ม. / คน / เดือน" },
      ],
      tools: ["Revit (BIM)", "Python", "Google Gemini Pro", "Claude Pro", "Precast Modules"],
      videoType: "placeholder",
      videoUrl: "",
      posterUrl: "",
      captionsUrl: "",
      streamIframeUrl: "",
      storyboard: {
        en: [
          "0:00–0:15 — Business problem: 2-month structural bottleneck & custom houses THB 5–100M.",
          "0:15–1:00 — Live demo: Automated precast element mapping & Revit drawing generation.",
          "1:00–1:30 — Engineering QA guardrails & team productivity tracking (m²/person/month).",
        ],
        th: [
          "0:00–0:15 — โจทย์ธุรกิจ: คอขวดงานออกแบบ 2 เดือนสำหรับบ้านสั่งสร้าง 5–100 ล้านบาท",
          "0:15–1:00 — เดโมระบบจริง: การแปลงชิ้นส่วนเข้าโรงงาน Precast และสร้างแบบใน Revit อัตโนมัติ",
          "1:00–1:30 — การตรวจสอบมาตรฐานวิศวกรรมและตัวชี้วัดผลิตภาพทีม (ตร.ม./คน/เดือน)",
        ],
      },
      architecture: [
        {
          step: "01",
          name: { en: "Architectural Input & Precast Rules", th: "รับข้อมูลแบบสถาปัตย์และเงื่อนไข Precast" },
          detail: {
            en: "Standardise house module boundaries, span constraints, and in-house factory precast panel criteria at concept stage.",
            th: "จัดมาตรฐานโมดูลบ้าน ข้อจำกัดช่วงพาด และเงื่อนไขการผลิตชิ้นส่วนจากโรงงาน Precast ตั้งแต่ขั้น Concept",
          },
        },
        {
          step: "02",
          name: { en: "AI & Python Orchestration", th: "ประมวลผลด้วย Python และ AI Workflows" },
          detail: {
            en: "Parse structural parameters, apply Value Engineering rules, and prepare structured data for Revit model generation.",
            th: "ประมวลผลพารามิเตอร์โครงสร้าง ใช้หลัก Value Engineering และเตรียมข้อมูลสำหรับสร้างโมเดลใน Revit",
          },
        },
        {
          step: "03",
          name: { en: "Engineering QA & Guardrails", th: "ตรวจสอบความถูกต้องเชิงวิศวกรรม" },
          detail: {
            en: "Senior engineer verification against standard details, Ultimate Strength Design rules, and factory tolerances.",
            th: "วิศวกรตรวจสอบซ้ำเทียบแบบมาตรฐาน หลัก Ultimate Strength Design และพิกัดการผลิตของโรงงาน",
          },
        },
        {
          step: "04",
          name: { en: "Automated Revit Deliverables & KPI", th: "ส่งออกแบบ Revit และติดตาม KPI" },
          detail: {
            en: "Generate production-ready models/drawings in half the time and track output in m² per person per month.",
            th: "ออกโมเดลและแบบผลิตจริงได้เร็วขึ้นเท่าตัว พร้อมระบบวัดผลผลิตภาพรายเดือน (ตร.ม./คน/เดือน)",
          },
        },
      ],
    },
    {
      id: "ai-pile-reporter",
      company: "Landy Home",
      period: "Nov 2025 – Present",
      durationLabel: "75s Demo",
      title: {
        en: "AI Auto-Pile Test Reporter",
        th: "ระบบ AI สรุปรายงานทดสอบเสาเข็มอัตโนมัติ (AI Auto-Pile Test Reporter)",
      },
      summary: {
        en: "Built an automated quality inspection reporting pipeline at Landy Home — ingesting raw pile load test spreadsheets, validating anomalies against engineering specs, and generating standardised Word inspection reports.",
        th: "พัฒนาระบบอัตโนมัติสำหรับจัดทำรายงานตรวจสอบคุณภาพเสาเข็มที่ Landy Home อ่านไฟล์ข้อมูลทดสอบดิบ ตรวจสอบค่าผิดปกติเทียบเกณฑ์วิศวกรรม และสร้างรายงาน Word มาตรฐานพร้อมลงนามลดงานเอกสารซ้ำซ้อน",
      },
      metrics: [
        { en: "Custom Homes (THB 5–100M)", th: "บ้านสั่งสร้าง (5–100 ล้านบาท)" },
        { en: "Standardised QA/QC", th: "มาตรฐาน QA/QC เดียวกันทั้งองค์กร" },
        { en: "Automated Inspection Reports", th: "ออกรายงานตรวจสอบอัตโนมัติ" },
      ],
      tools: ["Python", "pandas", "openpyxl", "python-docx", "watchdog", "Google Gemini", "Claude"],
      videoType: "placeholder",
      videoUrl: "",
      posterUrl: "",
      captionsUrl: "",
      streamIframeUrl: "",
      storyboard: {
        en: [
          "0:00–0:15 — Challenge: Reviewing dynamic & static pile test logs across dozens of active sites.",
          "0:15–0:55 — Live execution: Dropping raw Excel test data → Python parsing + AI compliance check.",
          "0:55–1:15 — Final output: Clean, audit-ready DOCX inspection report with flagged exceptions.",
        ],
        th: [
          "0:00–0:15 — ปัญหาหน้างาน: การตรวจรายงานทดสอบเสาเข็มจำนวนมากจากหลายโครงการพร้อมกัน",
          "0:15–0:55 — เดโมระบบจริง: นำเข้าไฟล์ Excel ดิบ → Python วิเคราะห์และ AI ตรวจเทียบเกณฑ์",
          "0:55–1:15 — ผลลัพธ์: เอกสารรายงาน DOCX พร้อมใช้งานและไฮไลต์จุดที่ต้องเฝ้าระวัง",
        ],
      },
      architecture: [
        {
          step: "01",
          name: { en: "Raw Pile Test Ingestion", th: "นำเข้าข้อมูลผลทดสอบเสาเข็มดิบ" },
          detail: {
            en: "Collect site dynamic/static pile load test Excel sheets and field inspection logs.",
            th: "รวบรวมไฟล์ตารางผลทดสอบเสาเข็ม (Dynamic/Static) และบันทึกหน้างานจากผู้รับเหมา",
          },
        },
        {
          step: "02",
          name: { en: "Python Data Extraction (pandas / openpyxl)", th: "สกัดและคำนวณข้อมูลด้วย Python" },
          detail: {
            en: "Extract settlement, blow count, capacity ratios, and pile length tolerances automatically.",
            th: "ดึงค่าการทรุดตัว กำลังรับน้ำหนัก และความคลาดเคลื่อนความยาวเสาเข็มโดยอัตโนมัติ",
          },
        },
        {
          step: "03",
          name: { en: "AI Engineering Narrative & Anomaly Check", th: "AI วิเคราะห์ความผิดปกติและร่างคำอธิบาย" },
          detail: {
            en: "Cross-check against company engineering policy specifications and draft concise technical findings.",
            th: "เทียบค่ากับข้อกำหนดมาตรฐานวิศวกรรมของบริษัท พร้อมสรุปประเด็นทางเทคนิคอย่างกระชับ",
          },
        },
        {
          step: "04",
          name: { en: "Standardised DOCX Report (python-docx)", th: "สร้างรายงาน Word มาตรฐานอัตโนมัติ" },
          detail: {
            en: "Export formatted QA inspection documents ready for engineering sign-off across projects.",
            th: "ส่งออกไฟล์รายงานคุณภาพมาตรฐานเดียวกันทุกโครงการ ลดความผิดพลาดจากการคีย์มือ",
          },
        },
      ],
    },
    {
      id: "precast-ve-foundation",
      company: "Pruksa Real Estate PCL & Landy Home",
      period: "2016 – Present",
      durationLabel: "80s Demo",
      title: {
        en: "Precast Value Engineering & Foundation Optimisation",
        th: "วิศวกรรมคุณค่า (Value Engineering) งาน Precast และฐานราก",
      },
      summary: {
        en: "Combined structural engineering optimisation with automated calculation & drawing standards: shifted main gates and clubhouses from cast-in-place WSD to precast USD (saving THB 40M + 5%+ material cost) and introduced spring-pile analysis to keep loads within 13–15 tons.",
        th: "ผสานการวิเคราะห์โครงสร้างขั้นสูงเข้ากับระบบมาตรฐานแบบและรายการคำนวณ เปลี่ยนโครงสร้างซุ้มโครงการและคลับเฮาส์เป็น Precast และปรับจากวิธี WSD เป็น USD ช่วยประหยัดงบ 40 ล้านบาท ลดค่าวัสดุ ≥5% พร้อมออกแบบฐานรากแบบ Spring-Pile คุมน้ำหนักเสาเข็มที่ 13–15 ตัน",
      },
      metrics: [
        { en: "Saved THB 40M", th: "ประหยัดงบรวม 40 ล้านบาท" },
        { en: "Material Cost ≥ -5%", th: "ลดต้นทุนวัสดุ ≥ 5%" },
        { en: "Pile Load: 13–15 tons", th: "คุมโหลดเสาเข็ม 13–15 ตัน" },
      ],
      tools: ["ETABS", "SAFE", "SAP2000", "Midas Gen/nGen", "Spring-Pile Analysis", "Value Engineering"],
      videoType: "placeholder",
      videoUrl: "",
      posterUrl: "",
      captionsUrl: "",
      streamIframeUrl: "",
      storyboard: {
        en: [
          "0:00–0:20 — Case study: Solving house tilting risk & cast-in-place cost overruns.",
          "0:20–0:55 — Structural model walkthrough: Spring-pile load balancing (13–15 tons) & USD shift.",
          "0:55–1:20 — Verified financial impact: THB 40M savings & dynamic pile testing next to neighbours.",
        ],
        th: [
          "0:00–0:20 — กรณีศึกษา: แก้ปัญหาบ้านทรุดเอียงและต้นทุนงานหล่อในที่ที่ควบคุมยาก",
          "0:20–0:55 — อธิบายโมเดลวิเคราะห์: การปรับสมดุลเสาเข็ม 13–15 ตัน และวิธี Ultimate Strength",
          "0:55–1:20 — ผลลัพธ์เชิงธุรกิจ: ประหยัด 40 ล้านบาท และใช้ Hydraulic Pile Pressing ลดผลกระทบข้างเคียง",
        ],
      },
      architecture: [
        {
          step: "01",
          name: { en: "Cast-in-Place & Risk Audit", th: "ตรวจสอบต้นทุนและความเสี่ยงเดิม" },
          detail: {
            en: "Identify high-cost cast-in-place gates/clubhouses and uneven pile reaction zones causing tilting.",
            th: "วิเคราะห์จุดที่งานหล่อในที่ต้นทุนสูง และตำแหน่งเสาเข็มที่รับน้ำหนักไม่สมดุลจนเสี่ยงบ้านเอียง",
          },
        },
        {
          step: "02",
          name: { en: "WSD → USD & Precast Re-engineering", th: "ปรับวิธีออกแบบเป็น USD และ Precast" },
          detail: {
            en: "Transition structures from Working Stress to Ultimate Strength Design and standardise precast modules.",
            th: "เปลี่ยนเกณฑ์ออกแบบจาก WSD เป็น USD ลดวัสดุอย่างน้อย 5% พร้อมแปลงเป็นชิ้นส่วน Precast",
          },
        },
        {
          step: "03",
          name: { en: "Spring-Pile Foundation Modelling", th: "วิเคราะห์ฐานรากด้วย Spring-Pile Analysis" },
          detail: {
            en: "Optimise pile positions to balance reaction loads strictly within 13–15 tons per pile.",
            th: "ปรับตำแหน่งเสาเข็มด้วยแบบจำลอง Spring ให้แรงกดลงเข็มสม่ำเสมอในช่วง 13–15 ตัน",
          },
        },
        {
          step: "04",
          name: { en: "Dynamic Load Test & Hydraulic Pressing", th: "ทดสอบเสาเข็มและปรับวิธีตอกหน้างาน" },
          detail: {
            en: "Replace dry-process bored piles near neighbours with hydraulic pressing + dynamic testing.",
            th: "ใช้เสาเข็มกด Hydraulic ร่วมกับ Dynamic Load Test แทนเข็มเจาะแห้งข้างบ้านเรือน ลดทั้งเวลาและงบ",
          },
        },
      ],
    },
  ],

  sectorLabels: {
    all: { en: "All Projects", th: "ทั้งหมด" },
    datacenter: { en: "Data Centers", th: "Data Center" },
    energy: { en: "Power, Nuclear & Petrochemical", th: "โรงไฟฟ้า นิวเคลียร์ & ปิโตรเคมี" },
    industrial: { en: "Industrial & Mega-Factories", th: "โรงงานและคลังสินค้า" },
    infrastructure: { en: "Infrastructure & Pipelines", th: "โครงสร้างพื้นฐาน & ท่อส่งก๊าซ" },
    commercial: { en: "Commercial, High-Rise & Resorts", th: "อาคารสูง ห้าง & โรงแรม" },
    residential: { en: "Residential & Precast Programs", th: "อสังหาฯ & Precast" },
  },

  projectCatalog: [
    // Data Centers
    {
      name: "Royal Thai Army, Security Command — Data Center Facility",
      company: "Independent Project (PM)",
      country: "Thailand",
      period: "May 2023 – Nov 2023",
      sector: "datacenter",
      scope: {
        en: "End-to-end Project Manager: planning, design, procurement, equipment installation, construction, QA/QC & safety.",
        th: "บริหารโครงการครบวงจร: วางแผน ออกแบบ จัดซื้อ ติดตั้งอุปกรณ์ ก่อสร้าง คุมคุณภาพและความปลอดภัย",
      },
    },
    {
      name: "BMA Savings & Credit Cooperative Ltd. — Data Center Facility",
      company: "Independent Project (PM)",
      country: "Thailand",
      period: "May 2024 – Oct 2024",
      sector: "datacenter",
      scope: {
        en: "End-to-end Project Manager for mission-critical data center construction under strict schedule & budget.",
        th: "ผู้จัดการโครงการก่อสร้างศูนย์ข้อมูล Data Center ครบวงจรภายใต้กรอบเวลาและงบประมาณเข้มงวด",
      },
    },
    // Residential & Precast Programs
    {
      name: "Custom Precast Residences & Factory Utilisation Program (THB 5–100M)",
      company: "Landy Home",
      country: "Thailand",
      period: "Nov 2025 – Present",
      sector: "residential",
      scope: {
        en: "Raised precast share 60%→80%, halved design lead time (2 mo→1 mo) via Revit + AI automation, VE & AI Auto-Pile Test Reporter.",
        th: "เพิ่มสัดส่วน Precast 60%→80% ลดเวลาออกแบบครึ่งหนึ่งด้วย Revit + AI, VE และพัฒนา AI Auto-Pile Test Reporter",
      },
    },
    {
      name: "67 Residential Developments (>THB 50 Billion Portfolio)",
      company: "Pruksa Real Estate PCL",
      country: "Thailand",
      period: "Jan 2016 – Dec 2024",
      sector: "residential",
      scope: {
        en: "THB 40M precast savings, WSD→USD (≥5% cost cut), spring-pile foundations (13–15 tons), Standard Drawing & Calculation methods.",
        th: "คุม 67 โครงการ >5 หมื่นล้านบาท ประหยัด 40 ล้านบาท ปรับฐานราก Spring-Pile และวางมาตรฐานแบบและรายการคำนวณ",
      },
    },
    {
      name: "Ban Rom Ruen Residential Complex (7 Buildings, 7,114 m²)",
      company: "PRO-EN Technologies",
      country: "Thailand (Rama 9, Bangkok)",
      period: "2006 – 2008",
      sector: "residential",
      scope: {
        en: "2-story buildings with underground basement across 7 buildings in Rama 9 Garden area.",
        th: "ออกแบบโครงสร้างอาคารพักอาศัย 2 ชั้นพร้อมชั้นใต้ดิน 7 อาคาร พื้นที่ 7,114 ตร.ม. ย่านสวนหลวง ร.9",
      },
    },
    {
      name: "Luxury Residence (58×94 m, 12 m Grid Span & Pool) & Seismic House",
      company: "Home Place Group",
      country: "Thailand (Phetchaburi & Kanchanaburi)",
      period: "2000 – 2003",
      sector: "residential",
      scope: {
        en: "Long-span 12 m residential structure with internal pool (Phetchaburi) and seismic design calculation (Kanchanaburi).",
        th: "ออกแบบบ้านหรู Span กว้าง 12 ม. พร้อมสระว่ายน้ำในตัว (เพชรบุรี) และบ้านคำนวณแรงแผ่นดินไหว (กาญจนบุรี)",
      },
    },
    // Power, Nuclear & Petrochemical
    {
      name: "Ratch Pathana Energy Power Plant Demolition",
      company: "AT Engineering",
      country: "Thailand (Sri Racha, Chonburi)",
      period: "Mar 2025 – Oct 2025",
      sector: "energy",
      scope: {
        en: "Full demolition PM, hazardous material removal (asbestos/chemical), regulatory compliance & structural steel asset recovery.",
        th: "บริหารรื้อถอนโรงไฟฟ้า คุมความปลอดภัย วัตถุอันตราย และกู้คืนมูลค่าเหล็กโครงสร้าง",
      },
    },
    {
      name: "Lungmen Fourth Nuclear Power Plant Unit 1 & 2 (2×1,350 MW ABWR)",
      company: "Black & Veatch",
      country: "Taiwan",
      period: "2003 – 2005",
      sector: "energy",
      scope: {
        en: "Steel commodity supports for reactor, control & auxiliary fuel buildings using static/dynamic/mode shape analysis (AISC, high seismic).",
        th: "ออกแบบโครงสร้างเหล็กรองรับอาคารเตาปฏิกรณ์และอาคารควบคุมในเขตแผ่นดินไหวสูง (มาตรฐาน AISC)",
      },
    },
    {
      name: "Omaha Public Power District (OPPD) — 120 m Chimney Foundation",
      company: "Black & Veatch",
      country: "USA (Nebraska City)",
      period: "2003 – 2005",
      sector: "energy",
      scope: {
        en: "Structural analysis and foundation design for 120-meter industrial power plant chimney.",
        th: "วิเคราะห์และออกแบบฐานรากปล่องโรงไฟฟ้าสูง 120 เมตร",
      },
    },
    {
      name: "Weston Generating Station Unit 4 — 7 Supply Pump Skids",
      company: "Black & Veatch",
      country: "USA (Wisconsin)",
      period: "2003 – 2005",
      sector: "energy",
      scope: {
        en: "Structural steel support design for 7 heavy supply pump skids.",
        th: "ออกแบบโครงสร้างเหล็กรองรับระบบปั๊มอุตสาหกรรม 7 ชุด",
      },
    },
    {
      name: "OxyChem Combined Cycle Power Plant (70 MW) — La Porte Pipe Rack",
      company: "Black & Veatch",
      country: "USA (Texas)",
      period: "2003 – 2005",
      sector: "energy",
      scope: {
        en: "Structural steel pipe rack design for 70 MW combined cycle power plant.",
        th: "ออกแบบโครงสร้างเหล็ก Pipe Rack สำหรับโรงไฟฟ้าพลังความร้อนร่วม 70 MW",
      },
    },
    {
      name: "Thai National Power Project — Pipe Rack & 25/26/40 m Bridges",
      company: "Black & Veatch",
      country: "Thailand",
      period: "2003 – 2005",
      sector: "energy",
      scope: {
        en: "Pipe rack including three long-span pipe bridges (25 m, 26 m, 40 m).",
        th: "ออกแบบ Pipe Rack พร้อมสะพานท่อช่วงพาด 25, 26 และ 40 เมตร",
      },
    },
    {
      name: "IRPC 120 m Flare Stack Modification & Steam Pipeline",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Rayong)",
      period: "2011 – 2015",
      sector: "energy",
      scope: {
        en: "Steel structure & foundation modification for existing 120 m flare stack, expansion flare tips & steam pipeline.",
        th: "ดัดแปลงโครงสร้างเหล็กและฐานราก Flare Stack สูง 120 เมตร พร้อมท่อไอน้ำ",
      },
    },
    {
      name: "PTT-NCCC Gas Control Building",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Chonburi)",
      period: "2011 – 2015",
      sector: "energy",
      scope: {
        en: "Lead structural design deliverables & QA review for gas control facility.",
        th: "นำทีมออกแบบและตรวจรับรองแบบอาคารควบคุมก๊าซ",
      },
    },
    {
      name: "Nhon Trach 2 Power Plant",
      company: "Aurecon",
      country: "Vietnam",
      period: "2008 – 2011",
      sector: "energy",
      scope: {
        en: "Senior structural engineering management for combined-cycle power plant project in Vietnam.",
        th: "วิศวกรโครงสร้างอาวุโสโครงการโรงไฟฟ้าในประเทศเวียดนาม",
      },
    },
    {
      name: "Heat Exchanger Platform & Pipe Rack Review for EFT",
      company: "Aurecon",
      country: "Thailand (Map Ta Phut, Rayong)",
      period: "2008 – 2011",
      sector: "energy",
      scope: {
        en: "Petrochemical structural design & peer review at Map Ta Phut industrial estate (2 projects).",
        th: "ออกแบบแท่น Heat Exchanger และตรวจสอบโครงสร้าง Pipe Rack ในนิคมมาบตาพุด (2 โครงการ)",
      },
    },
    // Infrastructure & Pipelines
    {
      name: "PTT Fourth Gas Transmission Pipeline (THB 100,000 Million)",
      company: "PRO-EN Technologies",
      country: "Thailand (Rayong–Saraburi, 6 Provinces)",
      period: "2006 – 2008",
      sector: "infrastructure",
      scope: {
        en: "42\" main 300 km + 36\"/42\" 12 km lines using Auger Bore, Microtunnel, Pipe Jacking & HDD.",
        th: "ท่อก๊าซเส้นที่ 4 (300 กม. 6 จังหวัด + เชื่อมต่อ 12 กม.) ใช้วิธี Microtunnel, Pipe Jacking & HDD",
      },
    },
    {
      name: "NSTDA 600,000 m² National Science Infrastructure",
      company: "PRO-EN Technologies",
      country: "Thailand (Bangkok)",
      period: "2006 – 2008",
      sector: "infrastructure",
      scope: {
        en: "Engineering design control, drawing coordination, tender documents & material take-off for 600,000 m² site.",
        th: "คุมงานออกแบบ แบบก่อสร้าง เอกสารประมูล และถอดปริมาณวัสดุพื้นที่ 600,000 ตร.ม.",
      },
    },
    {
      name: "Government Center & Energy Complex NG Pipeline",
      company: "PRO-EN Technologies",
      country: "Thailand (Pathum Thani–Phaya Thai)",
      period: "2006 – 2008",
      sector: "infrastructure",
      scope: {
        en: "Natural gas pipeline infrastructure serving Government Complex and Energy Complex corridor.",
        th: "โครงการท่อส่งก๊าซธรรมชาติเชื่อมศูนย์ราชการและเอนเนอร์ยี่คอมเพล็กซ์",
      },
    },
    {
      name: "Chememan Natural Gas Pipeline for Industrial Kilns",
      company: "PRO-EN Technologies",
      country: "Thailand (Phra Phutthabat, Saraburi)",
      period: "2006 – 2008",
      sector: "infrastructure",
      scope: {
        en: "Industrial natural gas pipeline engineering for lime kilns.",
        th: "วางระบบท่อส่งก๊าซธรรมชาติสำหรับเตาเผาอุตสาหกรรม",
      },
    },
    {
      name: "Suvarnabhumi Airport — Noise Monitoring Project",
      company: "Aurecon",
      country: "Thailand (Bangkok)",
      period: "2008 – 2011",
      sector: "infrastructure",
      scope: {
        en: "Structural & civil engineering management for airport acoustic monitoring stations.",
        th: "บริหารงานวิศวกรรมโครงสร้างสถานีตรวจวัดเสียงรบกวนท่าอากาศยานสุวรรณภูมิ",
      },
    },
    // Industrial & Mega-Factories
    {
      name: "Frito Lay 80,000 m² New Factory",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Rojana, Ayutthaya)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Lead Civil/Structural Engineer for large-scale 80,000 m² food manufacturing complex.",
        th: "หัวหน้าวิศวกรโยธา/โครงสร้างโรงงานขนาดใหญ่ 80,000 ตร.ม.",
      },
    },
    {
      name: "Mitr Phol Sugar Plant (800-rai Greenfield Complex)",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Mitr Phu Luang, Loei)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Lead Civil/Structural Engineer for 800-rai agro-industrial sugar manufacturing complex.",
        th: "หัวหน้าวิศวกรโยธา/โครงสร้างโรงงานน้ำตาลมิตรผล พื้นที่ 800 ไร่ จ.เลย",
      },
    },
    {
      name: "Heineken Brewery Greenfield",
      company: "Chuchawal-Royal Haskoning",
      country: "Myanmar (Yangon)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Lead design deliverables, multi-discipline interfacing & QA review for greenfield brewery.",
        th: "นำทีมออกแบบและตรวจคุณภาพงานโครงสร้างโรงเบียร์ Heineken ในเมียนมา",
      },
    },
    {
      name: "Akzo-Nobel, Electrolux Salsa & MAX Factories (Hemaraj)",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Rayong)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Lead Civil/Structural deliverables for 3 chemical & manufacturing plants in Rayong industrial estates.",
        th: "นำทีมออกแบบโรงงานอุตสาหกรรม 3 แห่งใน จ.ระยอง (Akzo-Nobel, Electrolux Salsa, MAX)",
      },
    },
    {
      name: "McKey, Le Creuset, Golden Food Siam & RUWAC Factories",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Chonburi, Chiang Mai, Lopburi)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Lead Civil/Structural design & QA review for 4 multinational manufacturing plants across Thailand.",
        th: "นำทีมออกแบบโรงงานผลิต 4 แห่งทั่วประเทศ (McKey, Le Creuset, Golden Food Siam, RUWAC)",
      },
    },
    {
      name: "Dynamics Cross Dock, KDC Phase 4 & Thai Life Insurance Warehouses",
      company: "Chuchawal-Royal Haskoning",
      country: "Thailand (Nonthaburi, Chachoengsao, Nakhon Pathom)",
      period: "2011 – 2015",
      sector: "industrial",
      scope: {
        en: "Logistics cross-dock and high-bay document storage warehouses (3 projects).",
        th: "ศูนย์กระจายสินค้า Dynamics และคลังเอกสารขนาดใหญ่ KDC เฟส 4 & ไทยประกันชีวิต (3 โครงการ)",
      },
    },
    {
      name: "Advance Agro Quicklime Plant, Glow Energy, Navy Factory & Thai Eastern Pack",
      company: "PRO-EN Technologies",
      country: "Thailand (Prachinburi, Chonburi, Samut Prakan)",
      period: "2006 – 2008",
      sector: "industrial",
      scope: {
        en: "4 industrial & naval facilities including Mahidol Adulyadej Navy Dockyard Mechanical Factory Dept.",
        th: "4 โครงการโรงงานอุตสาหกรรมและอู่ทหารเรือมหิดลอดุลยเดช (สัตหีบ)",
      },
    },
    {
      name: "16,000 m² Factory (80×200 m) & Siam Neo Label Plant",
      company: "Home Place Group",
      country: "Thailand (Phetchaburi & Bangkok)",
      period: "2000 – 2003",
      sector: "industrial",
      scope: {
        en: "Full structural design for 80×200 m industrial plant and Siam Neo Label 3-story office + 2-story factory.",
        th: "ออกแบบโรงงาน 80×200 ม. (เพชรบุรี) และอาคารสำนักงาน 3 ชั้น + โรงงาน 2 ชั้น Siam Neo Label",
      },
    },
    // Commercial, High-Rise & Hospitality
    {
      name: "IKEA & Mega Bangna (290 rai / 464,000 m²)",
      company: "Aurecon",
      country: "Thailand (Bangkok)",
      period: "2008 – 2011",
      sector: "commercial",
      scope: {
        en: "Technical, financial & managerial delivery for Asia's largest furniture & shopping complex.",
        th: "บริหารด้านเทคนิค การเงิน และโครงการศูนย์การค้าขนาดใหญ่ที่สุดในเอเชีย (464,000 ตร.ม.)",
      },
    },
    {
      name: "Central Khon Kaen, Andaman Resort & Himmapan Resort",
      company: "Aurecon",
      country: "Thailand (Khon Kaen, Phang Nga, Koh Samui)",
      period: "2008 – 2011",
      sector: "commercial",
      scope: {
        en: "Regional mega-mall & coastal hospitality developments (3 projects).",
        th: "ห้างสรรพสินค้าเซ็นทรัล ขอนแก่น และรีสอร์ตระดับหรูในพังงาและเกาะสมุย (3 โครงการ)",
      },
    },
    {
      name: "Inya Lake Hotel (16-Story) & Ocean Hypermarket",
      company: "Chuchawal-Royal Haskoning",
      country: "Myanmar (Yangon)",
      period: "2011 – 2015",
      sector: "commercial",
      scope: {
        en: "16-story international hotel and commercial hypermarket structural deliverables in Yangon.",
        th: "โรงแรมสูง 16 ชั้น Inya Lake Hotel และห้าง Ocean Hypermarket กรุงย่างกุ้ง",
      },
    },
    {
      name: "Nusa Pattaya Hotel & Spa (37-Story Renovation)",
      company: "PRO-EN Technologies",
      country: "Thailand (Pattaya)",
      period: "2006 – 2008",
      sector: "commercial",
      scope: {
        en: "Structural design & retrofitting for renovation of a 37-story high-rise hotel.",
        th: "ออกแบบวิศวกรรมโครงสร้างสำหรับปรับปรุงโรงแรมสูง 37 ชั้น พัทยา",
      },
    },
    {
      name: "Nathalin (7F, THB 130M), Siamrath (7F + Basement PT) & PST (8F)",
      company: "PRO-EN Technologies",
      country: "Thailand (Bangkok)",
      period: "2006 – 2008",
      sector: "commercial",
      scope: {
        en: "3 multi-story office buildings in Bangkok utilizing post-tension slabs and deep basement construction.",
        th: "อาคารสำนักงาน 7–8 ชั้นในกรุงเทพฯ 3 โครงการ (นาทาลิน, สยามรัฐ Post-Tension, PST)",
      },
    },
  ],

  experience: [
    {
      role: { en: "Engineering Manager", th: "Engineering Manager" },
      company: "Landy Home",
      location: "Bangkok",
      period: "Nov 2025 – Present",
      context: {
        en: "Premier custom home builder (THB 5–100M) with a proprietary in-house precast factory.",
        th: "ผู้นำด้านรับสร้างบ้านหรู (5–100 ล้านบาท) ที่มีโรงงาน Precast เป็นของตนเอง",
      },
      highlights: {
        en: [
          "Raised precast share of house structures from 60% to 80%, increasing in-house factory utilisation.",
          "Cut structural design lead time from 2 months to 1 month via standardised modules & automated drawing production.",
          "Led automatic structural model & drawing generation in Revit supported by Python and AI workflows, and developed an AI Auto-Pile Test Reporter to automate quality inspection reporting.",
          "Defined design productivity KPI (m²/person/month) for data-driven staffing & capacity planning.",
          "Applied concept-stage Value Engineering to reduce baseline structural cost across house types.",
        ],
        th: [
          "เพิ่มสัดส่วนโครงสร้าง Precast จาก 60% เป็น 80% เพิ่มอัตราการใช้กำลังผลิตโรงงานในเครือ",
          "ลดระยะเวลาออกแบบโครงสร้างจาก 2 เดือนเหลือ 1 เดือนด้วยระบบโมดูลมาตรฐานและระบบสร้างแบบอัตโนมัติ",
          "นำทีมพัฒนาการสร้างโมเดลและแบบโครงสร้างใน Revit อัตโนมัติร่วมกับ Python และ AI Workflows พร้อมพัฒนา AI Auto-Pile Test Reporter สำหรับรายงานตรวจคุณภาพเสาเข็มอัตโนมัติ",
          "กำหนดตัวชี้วัดผลิตภาพ (ตร.ม./คน/เดือน) เพื่อวางแผนกำลังคนและขีดความสามารถทีมด้วยข้อมูลจริง",
          "ประยุกต์ใช้ Value Engineering ตั้งแต่ขั้น Concept เพื่อลดต้นทุนโครงสร้างฐานของแบบบ้าน",
        ],
      },
    },
    {
      role: { en: "Project Manager", th: "Project Manager" },
      company: "AT Engineering",
      location: "Chonburi",
      period: "Mar 2025 – Oct 2025",
      context: {
        en: "Industrial contractor specialising in power plant & petrochemical demolition and asset recovery.",
        th: "ผู้รับเหมาเฉพาะทางด้านรื้อถอนโรงไฟฟ้าและโรงงานปิโตรเคมี พร้อมบริหารจัดการกู้คืนมูลค่าทรัพย์สิน",
      },
      highlights: {
        en: [
          "Managed the Ratch Pathana Energy power plant demolition (Sri Racha) to schedule, budget, and safety standards.",
          "Directed method statements, risk assessments, permit-to-work, hazardous-material removal (asbestos/chemical residues), procurement, and regulatory coordination.",
          "Recovered structural steel via scrap & second-hand buyers to increase overall project value.",
        ],
        th: [
          "บริหารโครงการรื้อถอนโรงไฟฟ้า Ratch Pathana Energy (ศรีราชา) ให้เสร็จตามแผน งบประมาณ และมาตรฐานความปลอดภัย",
          "ควบคุม Method Statement, ประเมินความเสี่ยง, Permit-to-Work, การกำจัดวัตถุอันตราย และประสานงานเจ้าของโครงการและหน่วยงานรัฐ",
          "บริหารการขายคืนเหล็กโครงสร้างและเครื่องจักรเพื่อเพิ่มมูลค่าผลตอบแทนรวมของโครงการ",
        ],
      },
    },
    {
      role: { en: "Project Manager (Independent Projects)", th: "Project Manager (โครงการอิสระ)" },
      company: "Data Center Facility Construction",
      location: "Bangkok, Thailand",
      period: "May 2023 – Oct 2024",
      context: {
        en: "Mission-critical Data Center facility delivery alongside executive engineering duties.",
        th: "บริหารโครงการก่อสร้างศูนย์ข้อมูล (Data Center) ครบวงจร",
      },
      highlights: {
        en: [
          "Royal Thai Army, Security Command Data Center (May 2023 – Nov 2023) & Bangkok Metropolitan Administration Savings and Credit Cooperative Limited Data Center (May 2024 – Oct 2024).",
          "Managed full lifecycle: planning, design, procurement, equipment installation, construction, client/vendor/contractor coordination, QA/QC, safety & risk compliance.",
        ],
        th: [
          "ส่งมอบศูนย์ข้อมูล 2 แห่ง: กองบัญชาการรักษาความปลอดภัย กองทัพบก (พ.ค.–พ.ย. 2566) และสหกรณ์ออมทรัพย์กรุงเทพมหานคร จำกัด (พ.ค.–ต.ค. 2567)",
          "รับผิดชอบครบทั้งวางแผน ออกแบบ จัดซื้อ ติดตั้งอุปกรณ์ ก่อสร้าง ประสานงานผู้รับเหมา/ผู้จำหน่าย และคุม QA/QC ความปลอดภัยตามกำหนดเวลาและงบประมาณ",
        ],
      },
    },
    {
      role: { en: "Engineering Manager", th: "Engineering Manager" },
      company: "Pruksa Real Estate PCL",
      location: "Bangkok",
      period: "Jan 2016 – Dec 2024",
      context: {
        en: "Large-scale residential property developer.",
        th: "บริษัทพัฒนาอสังหาริมทรัพย์รายใหญ่ระดับประเทศ",
      },
      highlights: {
        en: [
          "Led engineering for 67 projects with aggregate value above THB 50 billion, owning quality, delivery time, and procedures.",
          "Saved THB 40 million over 9 years by converting gates, clubhouses, and hardscape to fully precast structures.",
          "Shifted gates & clubhouses from Working Stress to Ultimate Strength Design, cutting material cost by at least 5%.",
          "Redesigned precast-house foundations using spring-pile analysis (13–15 tons/pile) and introduced dynamic load testing + hydraulic pile pressing.",
          "Built Standard Drawing & Calculation methods and engineering policy specifications that standardised quality control across projects.",
        ],
        th: [
          "คุมงานวิศวกรรม 67 โครงการ มูลค่ารวมกว่า 50,000 ล้านบาท รับผิดชอบทั้งคุณภาพ เวลาส่งมอบ และมาตรฐานระบบงาน",
          "ประหยัดงบประมาณได้ 40 ล้านบาทตลอด 9 ปี จากการเปลี่ยนซุ้มทางเข้า คลับเฮาส์ และงานภายนอกเป็น Precast เต็มรูปแบบ",
          "เปลี่ยนเกณฑ์ออกแบบจาก WSD เป็น USD ลดต้นทุนวัสดุได้อย่างน้อย 5%",
          "ออกแบบฐานรากด้วย Spring-Pile Analysis (13–15 ตัน/ต้น) ร่วมกับ Dynamic Load Test และเสาเข็มกด Hydraulic",
          "วางมาตรฐานแบบ/รายการคำนวณ และข้อกำหนดวิศวกรรมเพื่อคุมคุณภาพให้เป็นมาตรฐานเดียวกันทุกโครงการ",
        ],
      },
    },
    {
      role: { en: "Lead Civil / Structural Engineer", th: "Lead Civil / Structural Engineer" },
      company: "Chuchawal-Royal Haskoning Ltd.",
      location: "Bangkok",
      period: "Mar 2011 – Dec 2015",
      context: { en: "International engineering consultancy — 17 landmark industrial, petrochemical & commercial projects.", th: "บริษัทที่ปรึกษาวิศวกรรมระดับสากล — นำทีมออกแบบและตรวจรับรองแบบ 17 โครงการใหญ่" },
      highlights: {
        en: [
          "Mega Industrial (10): Frito Lay 80,000 m² Factory (Ayutthaya), Mitr Phol Sugar Plant (800-rai, Loei), Heineken Brewery Greenfield (Myanmar), Akzo-Nobel, Electrolux Salsa, McKey, Le Creuset, Golden Food Siam, MAX Factory, RUWAC.",
          "Petrochemical & Energy (2): IRPC 120 m Flare Stack Steel Structure & Foundation Modification + Steam Pipeline (Rayong), PTT-NCCC Gas Control Building (Chonburi).",
          "Commercial & Logistics (5): Inya Lake Hotel (16-story, Myanmar), Ocean Hypermarket (Myanmar), Dynamics Cross Dock, KDC Document Warehouse Phase 4, Thai Life Insurance Document Warehouse.",
        ],
        th: [
          "โรงงานอุตสาหกรรมขนาดใหญ่ (10): Frito Lay 80,000 ตร.ม., โรงงานน้ำตาลมิตรผล 800 ไร่, โรงเบียร์ Heineken (เมียนมา), Akzo-Nobel, Electrolux Salsa, McKey, Le Creuset, Golden Food Siam, MAX Factory, RUWAC",
          "ปิโตรเคมีและพลังงาน (2): ดัดแปลงโครงสร้างและฐานราก Flare Stack สูง 120 ม. ของ IRPC (ระยอง) และอาคารควบคุมก๊าซ PTT-NCCC (ชลบุรี)",
          "พาณิชยกรรมและคลังสินค้า (5): โรงแรม 16 ชั้น Inya Lake Hotel & Ocean Hypermarket (เมียนมา), Dynamics Cross Dock, คลังเอกสาร KDC เฟส 4 และไทยประกันชีวิต",
        ],
      },
    },
    {
      role: { en: "Senior Structural Engineer", th: "Senior Structural Engineer" },
      company: "Aurecon (Thailand) Co., Ltd.",
      location: "Bangkok",
      period: "Jun 2008 – Mar 2011",
      context: { en: "Global engineering & advisory firm — 8 commercial, hospitality, power & aviation projects.", th: "บริษัทวิศวกรรมและที่ปรึกษาระดับโลก — บริหารเทคนิค การเงิน และโครงการ 8 แห่ง" },
      highlights: {
        en: [
          "Mega Retail & Hospitality (4): IKEA & Mega Bangna (290 rai / 464,000 m² — Asia's largest complex), Central Khon Kaen, Andaman Resort (Phang Nga), Himmapan Resort (Koh Samui).",
          "Power, Petrochemical & Aviation (4): Nhon Trach 2 Power Plant (Vietnam), Suvarnabhumi Airport Noise Monitoring Project, Heat Exchanger Platform & EFT Pipe Rack Review (Map Ta Phut, Rayong).",
        ],
        th: [
          "ค้าปลีกขนาดใหญ่และรีสอร์ต (4): IKEA & Mega Bangna (290 ไร่ / 464,000 ตร.ม.), เซ็นทรัล ขอนแก่น, อันดามัน รีสอร์ต (พังงา), หิมพานต์ รีสอร์ต (สมุย)",
          "โรงไฟฟ้า ปิโตรเคมี และสนามบิน (4): โรงไฟฟ้า Nhon Trach 2 (เวียดนาม), โครงการตรวจวัดเสียงสุวรรณภูมิ, Heat Exchanger Platform และตรวจแบบ Pipe Rack EFT (มาบตาพุด)",
        ],
      },
    },
    {
      role: { en: "Project Manager / Civil & Structural Engineer", th: "Project Manager / Civil & Structural Engineer" },
      company: "PRO-EN Technologies, Ltd.",
      location: "Thailand",
      period: "Jan 2006 – Jun 2008",
      context: { en: "Large-scale infrastructure, pipelines, industrial & high-rise engineering — 13 projects.", th: "โครงการโครงสร้างพื้นฐานขนาดใหญ่ ท่อส่งก๊าซ โรงงาน และอาคารสูง — 13 โครงการ" },
      highlights: {
        en: [
          "Mega Infrastructure & Pipelines (4): PTT Fourth Gas Transmission Pipeline (THB 100,000M — 42\" 300 km across 6 provinces + 12 km lines; Auger Bore, Microtunnel, Pipe Jacking & HDD), NSTDA 600,000 m², Gov. Center & Energy Complex NG Pipeline, Chememan Kilns NG Pipeline.",
          "Industrial & Naval (4): Advance Agro Quicklime Plant, Glow Energy Warehouse & Workshop, Mahidol Adulyadej Navy Dockyard Mechanical Factory (Sattahip), Thai Eastern Pack Factory.",
          "High-Rise & Commercial (5): Nusa Pattaya Hotel & Spa (37-story renovation), Nathalin 7F Office (THB 130M), Siamrath 7F + Basement PT Office, PST 8F Renovation, Ban Rom Ruen (7 buildings, 7,114 m²).",
        ],
        th: [
          "โครงสร้างพื้นฐานและท่อส่งก๊าซ (4): ท่อก๊าซ ปตท. เส้นที่ 4 (100,000 ล้านบาท — 300 กม. 6 จังหวัด + 12 กม. ด้วย Microtunnel/HDD), สวทช. 600,000 ตร.ม., ท่อก๊าซศูนย์ราชการฯ และ Chememan",
          "อุตสาหกรรมและฐานทัพเรือ (4): โรงงานปูนขาว Advance Agro, อาคาร Glow Energy, โรงงานซ่อมบำรุงอู่ทหารเรือมหิดลอดุลยเดช (สัตหีบ), โรงงาน Thai Eastern Pack",
          "อาคารสูงและพาณิชยกรรม (5): ปรับปรุงโรงแรม 37 ชั้น Nusa Pattaya, อาคารสำนักงาน Nathalin (130 ล้านบาท), Siamrath Post-Tension, อาคาร PST 8 ชั้น และบ้านร่มรื่น 7 อาคาร",
        ],
      },
    },
    {
      role: { en: "Civil / Structural Engineer", th: "Civil / Structural Engineer" },
      company: "Black & Veatch (Thailand)",
      location: "Taiwan, USA & Thailand",
      period: "Jun 2003 – Dec 2005",
      context: { en: "International nuclear, combined-cycle & utility power structural engineering — 5 projects.", th: "วิศวกรรมโครงสร้างโรงไฟฟ้านิวเคลียร์และโรงไฟฟ้าพลังงานความร้อนร่วมระดับสากล — 5 โครงการ" },
      highlights: {
        en: [
          "Lungmen Fourth Nuclear Power Plant Unit 1 & 2, Taiwan (2×1,350 MW ABWR): Steel commodity supports for reactor, control & auxiliary fuel buildings (static, dynamic & mode shape analysis, AISC code, high seismic zone).",
          "US & Thai Power Plants (4): Omaha Public Power District (OPPD), Nebraska City, USA (120 m chimney foundation); Weston Generating Station Unit 4, Wisconsin, USA (7 supply pump skids); OxyChem 70 MW Combined Cycle, Texas, USA (La Porte pipe rack); Thai National Power (25/26/40 m pipe bridges).",
        ],
        th: [
          "โรงไฟฟ้านิวเคลียร์ Lungmen Unit 1 & 2 ไต้หวัน (2×1,350 MW): ออกแบบโครงสร้างเหล็กรองรับอาคารเตาปฏิกรณ์และอาคารควบคุมในเขตแผ่นดินไหวสูงตามมาตรฐาน AISC",
          "โรงไฟฟ้าในสหรัฐฯ และไทย (4): ฐานปล่อง 120 ม. ที่ Nebraska (OPPD), โครงสร้างปั๊ม 7 ชุดที่ Wisconsin (Weston Unit 4), Pipe Rack โรงไฟฟ้า OxyChem 70 MW ที่ Texas และสะพานท่อ 25/26/40 ม. โครงการ Thai National Power",
        ],
      },
    },
    {
      role: { en: "Civil / Structural Engineer", th: "Civil / Structural Engineer" },
      company: "Home Place Group Co., Ltd.",
      location: "Thailand",
      period: "Mar 2000 – Jun 2003",
      context: { en: "Structural design and construction supervision across residential, industrial & municipal civil works.", th: "ออกแบบโครงสร้างและคุมงานก่อสร้างบ้าน อาคาร โรงงาน และระบบวิศวกรรมโยธา" },
      highlights: {
        en: [
          "2-story luxury residence with internal swimming pool & 12 m grid beam span (58×94 m, Phetchaburi); 80×200 m (16,000 m²) factory (Phetchaburi); seismic-calculated house (Kanchanaburi); Siam Neo Label Co., Ltd. 3-story office & 2-story factory (23×30 m, Srinagarindra Rd.).",
          "Designed condominiums, retaining structures, advertisement boards, wastewater drainage & treatment systems.",
        ],
        th: [
          "ออกแบบบ้านหรูพร้อมสระว่ายน้ำในตัวช่วงพาด 12 ม. (58×94 ม. เพชรบุรี), โรงงาน 80×200 ม. (16,000 ตร.ม. เพชรบุรี), บ้านคำนวณแรงแผ่นดินไหว (กาญจนบุรี), สำนักงาน 3 ชั้น + โรงงาน 2 ชั้น Siam Neo Label (ศรีนครินทร์)",
          "ออกแบบคอนโดมิเนียม กำแพงกันดิน ป้ายโฆษณา และระบบระบายน้ำ/บำบัดน้ำเสีย",
        ],
      },
    },
  ],

  competencies: [
    {
      title: { en: "Project & Construction Management", th: "การบริหารโครงการและงานก่อสร้าง" },
      items: {
        en: "Project planning & scheduling, budget & cost control, contractor & subcontractor management, procurement, risk assessment, method statements, safety & quality standards, stakeholder & regulator coordination.",
        th: "วางแผนและควบคุมตารางเวลา, คุมงบประมาณและต้นทุน, บริหารผู้รับเหมา, จัดซื้อ, ประเมินความเสี่ยง, Method Statement, มาตรฐานความปลอดภัย/คุณภาพ และประสานงานเจ้าของโครงการและหน่วยงานรัฐ",
      },
    },
    {
      title: { en: "Engineering Management", th: "การบริหารทีมวิศวกรรม" },
      items: {
        en: "Engineering planning, Value Engineering, cost optimisation, design review, engineering standards & specifications, KPI design, productivity & capacity management, team development, process improvement.",
        th: "วางแผนวิศวกรรม, Value Engineering, ลดต้นทุนโครงสร้าง, Design Review, จัดทำมาตรฐาน/ข้อกำหนดทางวิศวกรรม, ออกแบบ KPI, บริหารผลิตภาพและกำลังคน, พัฒนาทีมและปรับปรุงกระบวนการ",
      },
    },
    {
      title: { en: "Structural & Precast Engineering", th: "วิศวกรรมโครงสร้างและ Precast" },
      items: {
        en: "Precast concrete, reinforced concrete & steel structures, foundation & pile engineering, residential, high-rise, industrial, power & data center facilities, structural optimisation.",
        th: "คอนกรีตสำเร็จรูป (Precast), คอนกรีตเสริมเหล็กและโครงสร้างเหล็ก, วิศวกรรมฐานรากและเสาเข็ม, อาคารพักอาศัย อาคารสูง โรงงาน โรงไฟฟ้า และ Data Center",
      },
    },
    {
      title: { en: "Digital, BIM & AI Automation", th: "ดิจิทัล BIM และ AI Automation" },
      items: {
        en: "AI workflow automation, Revit & BIM automation, Python (pandas, openpyxl, python-docx, watchdog), Google Gemini Pro, Claude Pro, ChatGPT, Perplexity, NotebookLM.",
        th: "วางระบบ AI Workflow Automation, ระบบอัตโนมัติใน Revit & BIM, Python (pandas, openpyxl, python-docx, watchdog), Google Gemini Pro, Claude Pro, ChatGPT, Perplexity และ NotebookLM",
      },
    },
  ],

  tools: [
    "Revit (BIM)",
    "SAP2000",
    "ETABS",
    "SAFE",
    "Midas Gen/nGen",
    "STAAD.Pro",
    "Space Gass",
    "RISA-3D",
    "GT STRUDL",
    "Robot",
    "AutoCAD",
    "SketchUp",
    "Python (pandas/openpyxl/docx/watchdog)",
    "Google Gemini Pro",
    "Claude Pro",
    "ChatGPT",
    "Perplexity",
    "NotebookLM",
  ],

  credentials: [
    {
      badge: "LICENCE",
      title: {
        en: "Professional Engineer Licence (Civil) — Sor Yor 7886",
        th: "ใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม ระดับสามัญวิศวกรโยธา (สย. 7886)",
      },
      org: { en: "Council of Engineers Thailand • Member, Engineering Institute of Thailand", th: "สภาวิศวกร • สมาชิกวิศวกรรมสถานแห่งประเทศไทย (วสท.)" },
    },
    {
      badge: "PMI",
      title: { en: "Member, Project Management Institute (PMI)", th: "สมาชิก Project Management Institute (PMI)" },
      org: { en: "Global Project Management Standards", th: "มาตรฐานการบริหารโครงการระดับสากล" },
    },
    {
      badge: "M.ENG.",
      title: { en: "Master of Engineering, Structural Engineering", th: "วิศวกรรมศาสตรมหาบัณฑิต (วศ.ม.) วิศวกรรมโครงสร้าง" },
      org: { en: "Kasetsart University, 2000", th: "มหาวิทยาลัยเกษตรศาสตร์, 2543 (2000)" },
    },
    {
      badge: "B.ENG.",
      title: { en: "Bachelor of Engineering, Civil Engineering", th: "วิศวกรรมศาสตรบัณฑิต (วศ.บ.) วิศวกรรมโยธา" },
      org: { en: "Kasetsart University, 1998", th: "มหาวิทยาลัยเกษตรศาสตร์, 2541 (1998)" },
    },
  ],
};
