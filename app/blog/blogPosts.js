// Blog content lives here as plain data. To add a new post, append another
// object to this array with a unique `slug` — the listing page and
// /blog/[slug] detail page both read from this file, and generateStaticParams
// picks up new slugs automatically on the next build.
const rawBlogPosts = [
  {
    slug: "bess-battery-management-system-in-bess",
    title: "Inside the 3-Tier Battery Management System in BESS",
    metaTitle: "Battery Management System in BESS: 3-Tier Safety Explained",
    metaDescription:
      "Understand how a battery management system in BESS protects cells, modules and racks while addressing battery safety challenges in Indian conditions.",
    keyword: "battery management system in BESS",
    secondaryKeywords: [
      "BESS battery management system explained",
      "what is a BMS in battery storage",
      "3-level battery management system",
      "battery storage safety in India",
      "BESS fire safety",
      "lithium-ion battery management system",
    ],
    category: "Industry Insights",
    date: "2026-12-18",
    dateLabel: "December 18, 2026",
    readTime: "6 min read",
    coverImage: "/assets/img/unityess-storage-system-beside-a-solar-field.webp",
    coverAlt: "UnityESS battery energy storage system with 3-tier BMS architecture beside a solar field",
    bannerImage: "/blogs/inside-3-tier-bms-banner.webp",
    bannerAlt: "Inside the 3-Tier Battery Management System in BESS — UnityESS blog banner",
    excerpt:
      "A 3-tier battery management system in BESS monitors cells, racks, and system assemblies to catch faults early—meeting India's CEA Chapter XA safety mandate across extreme ambient heat, grid swings, and monsoon conditions.",
    highlights: [
      "Pack, rack & system 3-tier BMS",
      "CEA 2026 Chapter XA compliance (>650 Vdc)",
      "Cell-level voltage, current & temp monitoring",
      "Thermal runaway & fire safety coordination",
    ],
    faqs: [
      {
        q: "What is a battery management system in BESS?",
        a: "A Battery Management System (BMS) is an electronic monitoring and control system that protects a battery energy storage system. It monitors parameters such as voltage, current and temperature, estimates the battery's state of charge and coordinates protective actions when operating conditions move outside specified limits.",
      },
      {
        q: "What are the three levels of a battery management system?",
        a: "A three-level BMS architecture includes cell-level monitoring, module or pack-level monitoring and rack-level monitoring. These levels work together to monitor individual battery cells, coordinate groups of cells and manage the complete battery assembly.",
      },
      {
        q: "Why is temperature monitoring important in lithium-ion batteries?",
        a: "High battery temperatures can accelerate degradation and increase the risk of thermal runaway under certain fault conditions. Temperature monitoring helps the BMS identify abnormal heating and coordinate protective responses to keep the battery within its specified operating limits.",
      },
      {
        q: "What is the difference between BMS and EMS in battery storage?",
        a: "A BMS monitors and protects the battery by managing cell and battery operating parameters. An Energy Management System (EMS) manages how the energy storage system operates, including charging, discharging and energy utilisation based on operational requirements.",
      },
      {
        q: "Is LFP battery chemistry completely fireproof?",
        a: "No. Lithium Iron Phosphate (LFP) batteries generally offer better thermal stability than several other lithium-ion chemistries, but they are not fireproof. Proper battery monitoring, thermal management, electrical protection and fire-safety measures remain essential.",
      },
    ],
    body: [
      { type: "h2", text: "Quick overview" },
      {
        type: "p",
        text: "A battery management system (BMS) in a BESS monitors and protects the battery at the cell, module and rack level, tracking voltage, current, temperature and state of charge to catch faults before they escalate. India's Central Electricity Authority has made this a legal requirement: its 2026 safety amendment adds Chapter XA, in force from 1 April 2027, requiring continuous multi-level monitoring, two-fault tolerance and fire and explosion protection from cell to site for systems above 650 Vdc.",
      },
      { type: "h2", text: "What Is a Battery Management System in BESS?" },
      {
        type: "p",
        html: 'A Battery Management System is the combination of electronic hardware and software that monitors, controls and protects a <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery energy storage system</a>. Its primary responsibility is to ensure that batteries operate within their specified safety limits during charging, discharging and standby conditions.',
      },
      {
        type: "p",
        text: "A BMS typically performs five important functions:",
      },
      {
        type: "ul",
        items: [
          "<strong>Voltage monitoring:</strong> Tracks individual cell and battery voltage to identify overvoltage and undervoltage conditions.",
          "<strong>Temperature monitoring:</strong> Measures battery temperatures to identify abnormal heating.",
          "<strong>Current monitoring:</strong> Tracks charging and discharging current to detect excessive electrical loads.",
          "<strong>State of charge (SoC) estimation:</strong> Calculates how much usable energy remains in the battery.",
          "<strong>Cell balancing:</strong> Helps maintain consistent charge levels across cells to improve battery performance and utilisation.",
        ],
      },
      {
        type: "p",
        html: "For lithium-ion batteries, these functions are especially important. <strong>Operating outside manufacturer-defined limits can accelerate battery degradation and, under certain fault conditions, contribute to thermal runaway.</strong>",
      },
      {
        type: "p",
        text: "A well-designed BMS does not simply display battery information. It continuously evaluates operating conditions and initiates protective responses when required.",
      },
      { type: "h2", text: "Why Does a BESS Need a 3-Level Battery Management System?" },
      {
        type: "p",
        html: 'A large <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery energy storage system</a> contains multiple cells connected to form modules, packs and larger battery assemblies.',
      },
      {
        type: "p",
        text: "Monitoring only the overall battery voltage or temperature may not reveal a problem developing inside an individual cell. One cell may experience abnormal heating or voltage variation while the overall battery pack continues to operate within its normal range.",
      },
      {
        type: "p",
        html: 'A three-level battery management system addresses this challenge by monitoring battery conditions at different levels — see <a href="/how-it-works">how a UnityESS system works</a> end to end. The three levels are:',
      },
      {
        type: "ul",
        items: [
          "<strong>1. Pack level:</strong> Monitoring individual battery cells.",
          "<strong>2. Rack level:</strong> Managing groups of interconnected cells.",
          "<strong>3. System level:</strong> Coordinating multiple battery modules and packs.",
        ],
      },
      {
        type: "p",
        text: "Each level has a different responsibility, but all three work together to support battery monitoring, protection and operational control.",
      },
      { type: "h2", text: "Understanding the Three Levels of a BESS Battery Management System" },
      { type: "h3", text: "1. Pack-Level BMS: Monitoring Individual Battery Cells" },
      {
        type: "p",
        text: "The cell is the smallest monitored unit within a lithium-ion battery system.",
      },
      {
        type: "p",
        text: "At this level, the BMS monitors individual cell parameters, including:",
      },
      {
        type: "ul",
        items: [
          "Cell voltage.",
          "Cell temperature.",
          "Voltage variations between cells.",
          "Individual cell state of charge, where supported by the system architecture.",
        ],
      },
      {
        type: "p",
        text: "This information helps identify abnormal cell behavior before it affects the wider battery assembly.",
      },
      {
        type: "p",
        text: "For example, if one cell develops an unusually high temperature or its voltage moves outside the permitted operating range, the BMS can flag the condition and initiate the appropriate protective response.",
      },
      {
        type: "p",
        text: "Cell balancing is also important at this level. It helps prevent differences in cell charge levels from limiting the usable capacity of the battery pack.",
      },
      {
        type: "p",
        html: "<strong>Why it matters:</strong> Cell-level monitoring helps identify problems at their source instead of relying only on average battery measurements.",
      },
      { type: "h3", text: "2. Rack-Level BMS: Managing Groups of Battery Cells" },
      {
        type: "p",
        text: "Multiple battery cells are connected to form a module or battery pack, and multiple packs form a rack.",
      },
      {
        type: "p",
        text: "At this level, the BMS collects and processes information from individual cells to evaluate the overall condition of the module.",
      },
      {
        type: "p",
        text: "Its responsibilities may include:",
      },
      {
        type: "ul",
        items: [
          "Monitoring module voltage and temperature.",
          "Coordinating cell-balancing operations.",
          "Identifying abnormal cell behaviors.",
          "Managing module-level protection.",
          "Communicating battery information to the higher-level controller.",
        ],
      },
      {
        type: "p",
        text: "If a module develops an abnormal operating condition, the system can initiate protective actions according to its design, including restricting charging or discharging, activating alarms or disconnecting the affected battery section where the architecture supports isolation.",
      },
      {
        type: "p",
        html: "<strong>Why it matters:</strong> Module-level monitoring helps manage groups of cells while preventing a localized fault from escalating into a larger battery-system problem.",
      },
      { type: "h3", text: "3. System-Level BMS: Coordinating Multiple Systems" },
      {
        type: "p",
        text: "The rack-level controller operates at a higher level, coordinating multiple battery modules or packs within a battery rack.",
      },
      {
        type: "p",
        text: "It collects information from lower-level battery controllers and monitors the overall operating condition of the battery assembly.",
      },
      {
        type: "p",
        text: "Its functions can include:",
      },
      {
        type: "ul",
        items: [
          "Monitoring rack/system-level voltage and current.",
          "Collecting temperature and fault information.",
          "Coordinating charging and discharging limits.",
          "Communicating with the Power Conversion System (PCS).",
          "Initiating protective shutdown or isolation sequences.",
          "Sharing operational information with the Energy Management System (EMS).",
        ],
      },
      {
        type: "p",
        text: "In larger BESS installations, the system controller also coordinates communication with other equipment, including thermal management, alarms and fire-protection systems. The exact responsibilities depend on the system architecture: the BMS, PCS, EMS and fire-safety controller perform different but interconnected functions.",
      },
      {
        type: "p",
        html: "<strong>Why it matters:</strong> Rack-level coordination helps manage multiple battery modules as one integrated energy storage system while enabling appropriate responses to abnormal operating conditions.",
      },
      { type: "h2", text: "How Does a 3-Level Battery Management System Work?" },
      {
        type: "p",
        text: "The three levels create a layered monitoring and protection approach.",
      },
      {
        type: "p",
        text: "Consider a situation where one battery cell begins showing an abnormal temperature reading:",
      },
      {
        type: "ul",
        items: [
          "<strong>1. Pack level:</strong> The monitoring electronics identify the abnormal temperature.",
          "<strong>2. Rack level:</strong> The module controller evaluates the condition and communicates the fault.",
          "<strong>3. System level:</strong> The higher-level controller assesses the system condition and coordinates the appropriate protective response.",
        ],
      },
      {
        type: "p",
        text: "Depending on the severity of the fault and system design, the response may involve an alarm, charging or discharging restrictions, or electrical isolation.",
      },
      {
        type: "p",
        text: "This coordinated approach helps identify and manage faults at the appropriate level. However, a BMS cannot eliminate every battery failure or replace dedicated fire-detection and protection equipment — it must work as part of a broader battery safety architecture.",
      },
      { type: "h2", text: "Why Is Battery Storage Safety Important in Indian Conditions?" },
      {
        type: "p",
        text: "Battery storage systems installed in India must be designed for the environmental and electrical conditions of their actual installation sites. Three factors deserve particular attention.",
      },
      { type: "h3", text: "1. High Ambient Temperatures" },
      {
        type: "p",
        text: "India experiences significant temperature variations across regions, with some locations facing prolonged periods of extreme summer heat. High ambient temperatures can increase the cooling requirements of battery storage systems, and if battery temperatures exceed their specified operating limits, degradation can accelerate and safety risks may increase.",
      },
      {
        type: "p",
        text: "A suitable BMS must continuously monitor battery temperatures and coordinate with the thermal management system to maintain the required operating conditions.",
      },
      {
        type: "p",
        html: "<strong>What to evaluate:</strong> Check the manufacturer's specified operating temperature range, cooling-system performance and temperature protection settings.",
      },
      { type: "h3", text: "2. Grid Voltage Fluctuations and Electrical Disturbances" },
      {
        type: "p",
        text: "Industrial facilities may experience voltage fluctuations, power interruptions and other electrical disturbances, which can affect how a BESS interacts with the electrical network.",
      },
      {
        type: "p",
        text: "The BMS monitors battery-side electrical parameters and communicates permissible charging and discharging limits. The PCS manages power conversion and grid interaction, while the EMS coordinates overall energy operations — these systems must work together so electrical disturbances never expose the battery to operation outside its permitted limits.",
      },
      {
        type: "p",
        html: "<strong>What to evaluate:</strong> Understand the BMS protection functions, PCS protection features, electrical isolation arrangements and communication between system controllers.",
      },
      { type: "h3", text: "3. Dust, Humidity and Monsoon Exposure" },
      {
        type: "p",
        text: "Outdoor battery installations can be exposed to dust, moisture and changing environmental conditions, which can affect electrical connections, enclosure integrity, cooling equipment and electronic components.",
      },
      {
        type: "p",
        text: "An appropriate enclosure ingress protection (IP) rating helps protect equipment against specified levels of dust and water ingress. However, an IP rating alone does not guarantee long-term reliability — installation quality, ventilation or cooling design, inspection and maintenance are equally important.",
      },
      {
        type: "p",
        html: "<strong>What to evaluate:</strong> Check the enclosure IP rating, environmental operating specifications, corrosion protection and maintenance requirements.",
      },
      { type: "h2", text: "How Does a BMS Improve BESS Fire Safety?" },
      {
        type: "p",
        text: "A battery management system plays an important role in battery safety, but it should never be considered the only fire-protection mechanism. A comprehensive BESS safety architecture may include:",
      },
      {
        type: "ul",
        items: [
          "<strong>Battery monitoring:</strong> Continuous monitoring of cell voltage, current and temperature.",
          "<strong>Thermal management:</strong> Shutting off of pack or rack to avoid thermal runaway.",
          "<strong>Electrical protection:</strong> Protection against overcurrent, short circuits, overvoltage and undervoltage.",
          "<strong>Fire and gas detection:</strong> Responding to fire/gas sensors to shut the system off.",
          "<strong>Fire protection:</strong> Appropriate fire-suppression and containment arrangements based on system design and applicable standards.",
          "<strong>System isolation:</strong> Protective mechanisms to disconnect affected electrical sections when necessary.",
        ],
      },
      {
        type: "p",
        text: "India's Central Electricity Authority has gone further than general guidance here: its 2026 safety amendment adds a new Chapter XA for battery storage, in force from 1 April 2027. For systems above 650 Vdc, it requires continuous monitoring of voltage, temperature and thermal-runaway conditions at multiple levels, two-fault tolerance — the system must operate safely, or shut down safely, even after two independent failures — and fire and explosion protection from the cell up to the site.",
      },
      {
        type: "p",
        text: "This makes it important to evaluate the complete safety architecture rather than relying on a single BMS specification.",
      },
      { type: "h2", text: "What Should You Check When Choosing a Battery Management System for BESS?" },
      {
        type: "p",
        text: "If you are evaluating a commercial or industrial battery storage system, understanding its BMS architecture can help you make a more informed decision. Here are five questions worth asking your BESS manufacturer.",
      },
      { type: "h3", text: "1. Does the BMS monitor individual battery cells?" },
      {
        type: "p",
        text: "Check whether the system monitors individual cell voltage and temperature or relies mainly on pack-level measurements.",
      },
      { type: "h3", text: "2. How does the system respond to abnormal temperatures?" },
      {
        type: "p",
        text: "Understand the temperature monitoring thresholds, cooling arrangements, alarms and automatic protective actions.",
      },
      { type: "h3", text: "3. What electrical protection features are integrated?" },
      {
        type: "p",
        text: "Ask about overvoltage, undervoltage, overcurrent, short-circuit protection and electrical isolation.",
      },
      { type: "h3", text: "4. What enclosure protection is provided?" },
      {
        type: "p",
        text: "Check the IP rating and whether the system is suitable for the dust, humidity and temperature conditions at your installation site.",
      },
      { type: "h3", text: "5. What independent safety testing has been conducted?" },
      {
        type: "p",
        text: "Review relevant battery, system and thermal-runaway propagation test reports. Cell-level safety certification and system-level propagation testing address different aspects of safety.",
      },
      {
        type: "p",
        text: "A good evaluation should consider the battery chemistry, BMS architecture, PCS, thermal management, enclosure and fire-protection arrangements together.",
      },
      { type: "h2", text: "How UnityESS Supports Battery Storage for Indian Conditions" },
      {
        type: "p",
        text: "Battery safety requires more than monitoring a battery's charge level. It requires coordinated protection, thermal management and intelligent system control.",
      },
      {
        type: "p",
        html: '<a href="/">UnityESS</a> by Ornate is designed for commercial and industrial energy storage applications, combining battery storage technology with integrated system controls and thermal management. Depending on the product configuration, <a href="/products">UnityESS</a> solutions offer:',
      },
      {
        type: "ul",
        items: [
          "Lithium Iron Phosphate (LFP) battery technology.",
          "Liquid and air-cooling options across product configurations.",
          "Integrated PCS or hybrid inverter options.",
          "Intelligent battery management system.",
          "Modular battery storage architecture.",
          "UnityESS Energy Management System (EMS) for intelligent energy management.",
        ],
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/how-it-works">How UnityESS Systems Are Engineered (314Ah LFP, 3-Tier BMS &amp; EMS)</a>',
          '<a href="/blog/how-does-a-bess-work">How Does a BESS Work? Charging, Discharging and the Technology Inside</a>',
          '<a href="/blog/what-is-a-battery-energy-storage-system-bess">What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners</a>',
          '<a href="/white-paper/voltage-levels-bess">Why Voltage Levels Matter in Battery Energy Storage Systems (White Paper)</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura: A Commercial and Industrial Battery Storage System for Business Continuity</a>',
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "What is a battery management system in BESS?" },
      {
        type: "p",
        text: "A Battery Management System (BMS) is an electronic monitoring and control system that protects a battery energy storage system. It monitors parameters such as voltage, current and temperature, estimates the battery's state of charge and coordinates protective actions when operating conditions move outside specified limits.",
      },
      { type: "h3", text: "What are the three levels of a battery management system?" },
      {
        type: "p",
        text: "A three-level BMS architecture includes cell-level monitoring, module or pack-level monitoring and rack-level monitoring. These levels work together to monitor individual battery cells, coordinate groups of cells and manage the complete battery assembly.",
      },
      { type: "h3", text: "Why is temperature monitoring important in lithium-ion batteries?" },
      {
        type: "p",
        text: "High battery temperatures can accelerate degradation and increase the risk of thermal runaway under certain fault conditions. Temperature monitoring helps the BMS identify abnormal heating and coordinate protective responses to keep the battery within its specified operating limits.",
      },
      { type: "h3", text: "What is the difference between BMS and EMS in battery storage?" },
      {
        type: "p",
        text: "A BMS monitors and protects the battery by managing cell and battery operating parameters. An Energy Management System (EMS) manages how the energy storage system operates, including charging, discharging and energy utilisation based on operational requirements.",
      },
      { type: "h3", text: "Is LFP battery chemistry completely fireproof?" },
      {
        type: "p",
        text: "No. Lithium Iron Phosphate (LFP) batteries generally offer better thermal stability than several other lithium-ion chemistries, but they are not fireproof. Proper battery monitoring, thermal management, electrical protection and fire-safety measures remain essential.",
      },
      { type: "h2", text: "Energy with intelligence" },
      {
        type: "p",
        html: 'A reliable battery energy storage system needs more than battery capacity. It needs an intelligent battery management system in BESS, coordinated protection and thermal management designed around real operating conditions. <a href="/">UnityESS</a> brings together battery technology, intelligent controls and integrated energy management to support the evolving <a href="/blog/battery-energy-storage-system-for-industries-in-india">energy storage system</a> requirements of Indian industries.',
      },
    ],
  },
  {
    slug: "bess-cost-in-india",
    title: "Battery Energy Storage System (BESS) Cost in India 2026",
    metaTitle: "BESS Cost in India 2026: What Drives the Price",
    metaDescription:
      "BESS costs in India have fallen from ₹10.18/kWh to under ₹3/kWh. Here’s what’s driving the price down and what it still depends on.",
    keyword: "BESS cost in India",
    secondaryKeywords: [
      "battery storage system price India",
      "BESS price per kWh India",
      "viability gap funding battery storage",
      "BESS tariff India 2026",
    ],
    category: "Industry Insights",
    date: "2026-12-11",
    dateLabel: "December 11, 2026",
    readTime: "4 min read",
    coverImage: "/assets/img/unityess-containers-on-a-utility-solar-site.webp",
    coverAlt: "UnityESS battery energy storage containers installed on a utility solar site",
    bannerImage: "/blogs/bess-cost-in-india-2026-banner.webp",
    bannerAlt: "Battery Energy Storage System (BESS) Cost in India 2026 — UnityESS blog banner",
    excerpt:
      "BESS costs in India have fallen over 70%—from ₹10.18/kWh in 2022–23 to ₹2.1–2.8/kWh in competitive tenders. See what drives battery storage tariffs, VGF support, and true delivered cost per kWh in 2026.",
    highlights: [
      "₹2.1–₹2.8/kWh discovered tariff",
      "₹4.0–₹7.0/unit ICRA levelized cost",
      "₹14,500 Cr Cabinet VGF scheme",
      "40% domestic-content rule",
    ],
    faqs: [
      {
        q: "How much does a BESS cost in India?",
        a: "ICRA puts the levelized tariff at roughly ₹4.0–7.0 per unit for a 2–4 hour system, down from ₹8.0–9.0 in 2022. Competitively bid tariffs have fallen further still, to around ₹2.1–2.8/kWh depending on assumed cycling rate.",
      },
      {
        q: "Why are BESS prices falling in India?",
        a: "Falling LFP cell prices, more competitive tender bidding, and new government viability gap funding (VGF) support are the three main drivers, though cell prices partially rebounded in 2026.",
      },
      {
        q: "What is viability gap funding (VGF) for battery storage?",
        a: "VGF is capital support the government provides to make battery storage projects commercially viable. The original 2023 scheme offered 40% capex support; a June 2025 scheme added ₹5,400 crore for 30 GWh of battery storage; and a Cabinet approval on November 4, 2026 added a further INR 14,500 crore for 92 GWh of grid-scale storage — split into 60 GWh pumped hydro, 30 GWh batteries and 2 GWh emerging storage tech — with a 40% domestic-content requirement.",
      },
      {
        q: "Does a lower levelized tariff always mean a lower effective cost?",
        a: "No — effective cost per kWh delivered also depends on how many cycles a day the system runs. A system cycling 1.5 times a day costs meaningfully more per kWh than the same system cycling twice a day.",
      },
    ],
    body: [
      { type: "h2", text: "Quick overview" },
      {
        type: "p",
        html: 'BESS costs in India have fallen sharply. Competitive bidding brought tariffs down from ₹10.18/kWh in 2022-23 to roughly ₹2.1/kWh without <a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">viability gap funding</a> (VGF), or about ₹2.8/kWh at a realistic 1.5 cycles a day, per a December 2025 Ministry of Power statement. ICRA puts the system tariff at ₹4.0–7.0 per unit for a 2–4 hour use case, down from ₹8.0–9.0 in 2022, with cell prices the biggest swing factor. A new INR 14,500 crore <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" target="_blank" rel="noopener noreferrer">VGF scheme</a>, part of ₹97,600 crore in total project investment, was cleared by the Cabinet on November 4, 2026 for 92 GWh of grid-scale storage &amp; split into 60 GWh of pumped hydro, 30 GWh of batteries and 2 GWh of emerging storage technologies. That builds on a June 2025 scheme that committed ₹5,400 crore specifically to 30 GWh of <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery energy storage system</a> capacity, part of India’s push toward 411 GWh of total energy storage system capacity needed by FY2031-32.',
      },
      { type: "h2", text: "How Much Does BESS Cost in India Right Now" },
      {
        type: "p",
        text: "The honest answer is it depends which number you’re reading, because BESS cost gets quoted two different ways — ICRA’s levelized tariff per kWh delivered, and the Ministry of Power’s competitive-bid discovered tariff — and they tell different stories.",
      },
      {
        type: "p",
        text: "On tariff, ICRA estimates levelized costs have fallen to ₹4.0–7.0 per unit for a typical 2–4 hour storage duration, down from ₹8.0–9.0 per unit in 2022, with cell prices the biggest swing factor.",
      },
      {
        type: "p",
        html: 'On discovered tariffs — the number that matters most for project economics — the Ministry of Power’s own figures show competitive bidding pulling BESS tariffs down from ₹10.18/kWh in 2022-23 (assuming 2 cycles a day) to around ₹2.1/kWh without <a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">VGF</a> support, or close to ₹2.8/kWh at a more realistic 1.5 cycles a day, as of a December 2025 ministry statement. That’s a fall of more than 70% in under three years.',
      },
      {
        type: "p",
        html: '<strong>Note:</strong> The prices mentioned above are indicative market benchmarks for BESS in India, not fixed product prices. Actual BESS pricing may vary from one manufacturer to another depending on battery technology, system capacity, cooling technology, integrated components, features, warranty, installation requirements and project specifications. Therefore, the price of <a href="/products">UnityESS Battery Energy Storage Systems</a> may differ based on the selected configuration and application.',
      },
      { type: "h2", text: "What’s Driving the Price Down" },
      {
        type: "p",
        text: "Three forces are doing most of the work:",
      },
      {
        type: "ul",
        items: [
          "<strong>Cell prices</strong> — Lithium Iron Phosphate (LFP) cells, the chemistry almost all Indian BESS projects use, have fallen dramatically on the back of global manufacturing overcapacity, even with a recent partial rebound.",
          "<strong>Competitive bidding</strong> — as more developers bid for fewer, larger tenders, tariffs get bid down toward the real cost of capital and components rather than sitting at whatever a smaller, less competitive market would bear.",
          '<strong>Direct government support</strong> — on November 4, 2026, the Union Cabinet approved a fresh <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" target="_blank" rel="noopener noreferrer">viability gap funding (VGF) scheme</a> worth INR 14,500 crore, part of ₹97,600 crore in total project investment, for 92 GWh of grid-scale storage — split into 60 GWh of pumped hydro, 30 GWh of batteries and 2 GWh of emerging storage technologies, with a 40% domestic-content requirement on battery projects. This builds on two earlier rounds of support: the original VGF scheme approved in September 2023, which offered 40% capital support toward a 4,000 MWh target by 2030-31, and a June 2025 scheme that committed ₹5,400 crore specifically to 30 GWh of battery storage.',
        ],
      },
      {
        type: "p",
        html: 'Together, these schemes are aimed at closing the gap between what storage costs today and what the grid needs: India’s Central Electricity Authority puts the national storage requirement at 411 GWh by FY2031-32, of which 236.22 GWh is expected to be battery storage — on top of state-level pushes like <a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan’s battery storage policy</a>, which layers its own incentives on top of national VGF support.',
      },
      { type: "h2", text: "Why the Sticker Price Isn’t the Whole Story" },
      {
        type: "p",
        text: "A quoted ₹/kWh levelized tariff or a discovered tariff only tells part of the story, because the real economics of BESS depend on how often the system cycles. The Ministry of Power’s own ₹2.1 vs ₹2.8/kWh comparison makes this explicit: the lower figure assumes 2 cycles a day, while the higher, more realistic figure assumes 1.5 — a 33% difference in effective cost purely from utilization. A system that cycles less than planned costs more per kWh delivered, no matter how low its capital cost was.",
      },
      {
        type: "p",
        html: 'Import costs matter too. LFP cell landed prices in India run roughly $62–67/kWh against about $54.5/kWh in China — a 13–23% premium driven by import duties and logistics, which the new VGF scheme’s 40% domestic-content requirement is explicitly designed to narrow over time by pulling cell and pack manufacturing onshore. <a href="/about">UnityESS systems are engineered and manufactured at Ghiloth, Rajasthan</a> to align directly with India’s domestic ecosystem.',
      },
      {
        type: "p",
        html: 'See how <a href="/aqua">Unity Aqua</a>’s three-tier liquid-cooled range is built for Indian C&amp;I and open access sites — read our <a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua open access guide</a> or explore the full range at <a href="/products">www.unityess.ai</a>.',
      },
      { type: "h2", text: "What This Means for C&I and Open Access Buyers in India" },
      {
        type: "ul",
        items: [
          "Don’t compare tariff figures at face value — ask what cycling rate a quoted tariff assumes, since 1.5 vs 2 cycles a day can swing effective cost by a third.",
          'Expect prices to keep moving. Cell costs rebounded in 2026 after a 2025 low, so <a href="/contact">lock in site sizing and commercial terms</a> rather than waiting indefinitely for a lower number.',
          "VGF-backed and domestic-content-compliant projects should get cheaper over time as the new scheme pulls manufacturing onshore — worth asking any vendor where their cells are made.",
        ],
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">PLI vs VGF: How India Pays for Battery Storage Growth</a>',
          '<a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/why-data-centers-need-bess">Why Data Centers in India Need to Adopt Battery Energy Storage System</a>',
          '<a href="/blog/why-bess-is-no-longer-optional-for-india">Why BESS Is No Longer Optional for India\'s Renewable Energy Growth</a>',
          '<a href="/blog/battery-energy-storage-system-for-industries-in-india">Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel</a>',
          '<a href="/blog/bess-battery-management-system-in-bess">Inside the 3-Tier Battery Management System in BESS</a>',
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "How much does a BESS cost in India?" },
      {
        type: "p",
        text: "ICRA puts the levelized tariff at roughly ₹4.0–7.0 per unit for a 2–4 hour system, down from ₹8.0–9.0 in 2022. Competitively bid tariffs have fallen further still, to around ₹2.1–2.8/kWh depending on assumed cycling rate.",
      },
      { type: "h3", text: "Why are BESS prices falling in India?" },
      {
        type: "p",
        text: "Falling LFP cell prices, more competitive tender bidding, and new government viability gap funding (VGF) support are the three main drivers, though cell prices partially rebounded in 2026.",
      },
      { type: "h3", text: "What is viability gap funding (VGF) for battery storage?" },
      {
        type: "p",
        text: "VGF is capital support the government provides to make battery storage projects commercially viable. The original 2023 scheme offered 40% capex support; a June 2025 scheme added ₹5,400 crore for 30 GWh of battery storage; and a Cabinet approval on November 4, 2026 added a further INR 14,500 crore for 92 GWh of grid-scale storage — split into 60 GWh pumped hydro, 30 GWh batteries and 2 GWh emerging storage tech — with a 40% domestic-content requirement.",
      },
      { type: "h3", text: "Does a lower levelized tariff always mean a lower effective cost?" },
      {
        type: "p",
        text: "No — effective cost per kWh delivered also depends on how many cycles a day the system runs. A system cycling 1.5 times a day costs meaningfully more per kWh than the same system cycling twice a day.",
      },
    ],
  },
  {
    slug: "why-data-centers-need-bess",
    title: "Why Data Centers in India Need to Adopt Battery Energy Storage System",
    metaTitle: "Why Data Centers in India Need to Adopt Battery Energy Storage",
    metaDescription:
      "India’s data center boom is outrunning diesel backup and grid capacity. Here’s why BESS is becoming the default answer — and who’s already deploying it.",
    keyword: "BESS for data centers India",
    secondaryKeywords: [
      "battery storage for data centers",
      "data center power backup India",
      "data center energy storage",
      "diesel generator alternative data center",
    ],
    category: "Industry Insights",
    date: "2026-12-07",
    dateLabel: "December 7, 2026",
    readTime: "5 min read",
    coverImage: "/assets/img/solar-energy-for-data-centers.webp",
    coverAlt: "Battery energy storage system supporting data center power infrastructure in India",
    bannerImage: "/blogs/why-data-centers-need-bess-banner.webp",
    bannerAlt: "Why Data Centers in India Need to Adopt Battery Energy Storage System — UnityESS blog banner",
    excerpt:
      "India's data center boom is outrunning diesel generators and grid capacity. Learn how BESS delivers instant ride-through, peak shaving, and renewable integration across 1.7 to 4.2 GWh of projected demand.",
    highlights: [
      "1.7 to 4.2 GWh demand by 2032",
      "Instant sub-20 ms ride-through",
      "Chennai 1.04 MWh deployment",
      "Peak shaving & RE integration",
    ],
    faqs: [
      {
        q: "Why do data centers in India need battery energy storage?",
        a: "Grid power can fluctuate and diesel backup has response-time, emissions and cost limits at data center scale. BESS bridges outages instantly, shaves peak-tariff costs, and makes on-site renewable power usable against a constant data center load.",
      },
      {
        q: "Is BESS replacing diesel generators in data centers?",
        a: "Not entirely — diesel remains the backstop for extended outages. BESS is increasingly handling the routine dips and short interruptions that diesel used to cover, reducing fuel use and generator wear.",
      },
      {
        q: "Does BESS replace a UPS in a data center?",
        a: "Not usually. A UPS covers the split-second gap during a power transfer, while BESS works at a larger scale and for longer to bridge extended outages, shave peak-tariff costs and store renewable power. Most data centers run both together, with the UPS handling the instant switch and BESS handling everything beyond it.",
      },
      {
        q: "What was an early data center BESS deployment in India?",
        a: "One of the first publicly announced examples paired a 500 kW / 1.04 MWh liquid-cooled battery system with 870 kW of rooftop solar at a Chennai IT data center in September 2026.",
      },
    ],
    body: [
      { type: "h2", text: "Quick overview" },
      {
        type: "p",
        html: 'India’s data center capacity is expanding rapidly to meet AI and cloud demand, and that growth is outrunning what diesel generators and grid connections alone can reliably support. Industry body IESA-CES projects annual battery-module demand of BESS for data centers India rising from about 1.7 GWh in 2025 to roughly 4.2 GWh by 2032, as operators adopt <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery energy storage system</a> (BESS) for backup power, peak shaving and renewable integration. An Indian data center in Chennai commissioned a 1.04 MWh liquid-cooled BESS in September 2026 — one of the first publicly announced deployments of a trend that global operators have already made standard practice.',
      },
      { type: "h2", text: "India’s Data Center Boom and Its Power Problem" },
      {
        type: "p",
        html: 'India’s data center capacity is in the middle of a build-out driven by cloud adoption, data localization rules and now AI workloads, with operators and hyperscalers announcing new campuses across Mumbai, Chennai, Hyderabad and Pune at a pace the grid wasn’t originally sized for — forcing a rethink of <a href="/applications/data-centres">BESS for data centers in India</a>. Industry coverage describes this as a genuine reliability problem, not just a capacity one. India’s data center boom needs a new reliability model, because the assumptions that worked for a handful of mid-sized facilities don’t hold at hyperscale density.',
      },
      {
        type: "p",
        text: "The core issue is that a modern data center cannot tolerate even a brief power interruption, but grid power in much of India still comes with voltage fluctuations and occasional outages that smaller facilities historically absorbed with diesel. At data center scale, that approach runs into three limits at once: diesel’s own reliability and emissions constraints, the grid connection’s finite capacity, and the sheer cost of running backup power as the default rather than the exception.",
      },
      { type: "h2", text: "Why Diesel Gensets Are Running Out of Road" },
      {
        type: "p",
        text: "Diesel generators have backed up Indian data centers for two decades, and they still have a role, but three pressures are narrowing it:",
      },
      {
        type: "ul",
        items: [
          "<strong>Emissions</strong> — data center diesel use draws increasing regulatory and ESG scrutiny, and multinational tenants now routinely ask operators to show a transition plan away from it.",
          "<strong>Response time</strong> — a genset takes up to 30 seconds to start and stabilize, a gap a battery system covers instantly, which matters more as server density and the cost of any interruption both rise.",
          "<strong>Economics</strong> — running diesel for routine grid dips rather than true emergencies burns fuel and maintenance budget on events a battery system handles for a fraction of the cost per event.",
        ],
      },
      {
        type: "p",
        html: 'None of this means diesel disappears — it remains the backstop for extended outages. What’s changing is where the first line of defense sits. The same shift is already underway across other <a href="/blog/battery-energy-storage-system-for-industries-in-india">diesel-dependent Indian industries</a>: BESS increasingly covers the routine dips and short interruptions, with diesel reserved for the rare multi-hour event.',
      },
      {
        type: "table",
        headers: ["Factor", "Diesel Generators", "Battery Storage (BESS)"],
        rows: [
          [
            "Emissions & ESG",
            "Draws increasing regulatory and ESG scrutiny; multinational tenants now routinely ask for a transition plan away from it",
            "No on-site emissions & nothing to transition away from",
          ],
          [
            "Response time",
            "Takes up to 30 seconds to start and stabilize",
            "Covers a grid interruption instantly",
          ],
          [
            "Economics (routine dips)",
            "Burns fuel and maintenance budget on events that aren't true emergencies",
            "Handles the same routine dips for a fraction of the cost per event",
          ],
          [
            "Extended, multi-hour outages",
            "Remains the last-resort backstop",
            "Not sized or intended to replace diesel here",
          ],
        ],
      },
      { type: "h2", text: "What BESS Actually Does for a Data Center" },
      {
        type: "p",
        html: 'A <a href="/how-it-works">battery energy storage system</a> (BESS) earns its place in a data center’s power stack in three distinct ways, not just as a bigger UPS. First, ride-through and backup: a BESS bridges the gap between a grid interruption and generator start instantly, and can carry critical load through short outages without the generator starting at all. Second, peak shaving: a data center’s load is relatively flat but grid tariffs aren’t, so a BESS charged during cheaper hours and discharged during tariff peaks cuts the electricity bill on a predictable daily basis. Third, renewable integration: as data center operators sign power purchase agreements for solar and wind to meet sustainability commitments, storage is what makes that intermittent power usable against a facility’s constant load — the same problem <a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">open access C&amp;I consumers</a> face elsewhere in Indian industry.',
      },
      {
        type: "p",
        html: 'Explore <a href="/aura">UnityESS Aura</a> air-cooled, high-cycle-life range (or read our <a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura guide</a>) built for 24/7 duty at <a href="/products">www.unityess.ai</a>.',
      },
      { type: "h2", text: "What This Means If You Operate or Plan a Data Center in India" },
      {
        type: "ul",
        items: [
          "Plan for battery energy storage system infrastructure from the start, not as something you bolt on later. It costs less to build it in now than to add it after the data center is already running.",
          "If you're already buying solar or wind power, add storage alongside it. Without storage, that renewable power often arrives at the wrong time of day for you to actually use it.",
          "Pressure to cut diesel use from regulators and from your own tenants is only going to grow. Adopting battery storage early isn't just about reliability, it's a sustainability move too.",
        ],
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/applications/data-centres">UnityESS BESS Solutions for Data Centres in India</a>',
          '<a href="/blog/bess-cost-in-india">Battery Energy Storage System (BESS) Cost in India 2026: What Drives the Price</a>',
          '<a href="/blog/battery-energy-storage-system-for-industries-in-india">Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel</a>',
          '<a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura: A Commercial and Industrial Battery Storage System for Business Continuity</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/what-is-a-battery-energy-storage-system-bess">What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners</a>',
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Why do data centers in India need battery energy storage?" },
      {
        type: "p",
        text: "Grid power can fluctuate and diesel backup has response-time, emissions and cost limits at data center scale. BESS bridges outages instantly, shaves peak-tariff costs, and makes on-site renewable power usable against a constant data center load.",
      },
      { type: "h3", text: "Is BESS replacing diesel generators in data centers?" },
      {
        type: "p",
        text: "Not entirely — diesel remains the backstop for extended outages. BESS is increasingly handling the routine dips and short interruptions that diesel used to cover, reducing fuel use and generator wear.",
      },
      { type: "h3", text: "Does BESS replace a UPS in a data center?" },
      {
        type: "p",
        text: "Not usually. A UPS covers the split-second gap during a power transfer, while BESS works at a larger scale and for longer to bridge extended outages, shave peak-tariff costs and store renewable power. Most data centers run both together, with the UPS handling the instant switch and BESS handling everything beyond it.",
      },
      { type: "h3", text: "What was an early data center BESS deployment in India?" },
      {
        type: "p",
        text: "One of the first publicly announced examples paired a 500 kW / 1.04 MWh liquid-cooled battery system with 870 kW of rooftop solar at a Chennai IT data center in September 2026.",
      },
      { type: "h2", text: "Energy, when you need it" },
      {
        type: "p",
        html: 'A data center can’t afford a backup system that’s merely theoretical — it needs energy when it needs it, with intelligence behind it, built for the facility and always with it. That’s the standard <a href="/">UnityESS</a> designs to across <a href="/aura">Aura</a>, <a href="/aqua">Aqua</a> and <a href="/ultima">Ultima</a>.',
      },
      {
        type: "p",
        html: '<a href="/contact">Talk to us at 1800 2026 252</a> about sizing battery storage into your data center’s power design.',
      },
    ],
  },
  {
    slug: "pli-vs-vgf-scheme-for-battery-storage-india",
    title: "PLI vs VGF: How India Pays for Battery Storage Growth",
    metaTitle: "PLI vs VGF Scheme: How India Pays for Battery Storage Growth",
    metaDescription:
      "India runs two battery storage schemes, PLI for manufacturing and VGF for projects. Here's what each funds, and why buyers should track both.",
    keyword: "PLI vs VGF scheme",
    secondaryKeywords: [
      "PLI scheme battery storage India",
      "VGF scheme battery storage India",
      "BESS government incentives India",
      "domestic battery manufacturing India",
    ],
    category: "Industry Insights",
    date: "2026-12-14",
    dateLabel: "December 14, 2026",
    readTime: "7 min read",
    coverImage: "/assets/img/unityess-manufacturing-facility-ghiloth-rajasthan.webp",
    coverAlt: "UnityESS domestic battery energy storage manufacturing facility in Ghiloth, Rajasthan",
    bannerImage: "/blogs/pli-vs-vgf-scheme-for-battery-storage-india-banner.webp",
    bannerAlt: "PLI vs VGF: How India Pays for Battery Storage Growth — UnityESS blog banner",
    excerpt:
      "India uses two distinct government schemes to accelerate battery storage: PLI ACC for domestic cell manufacturing and Viability Gap Funding (VGF) for grid-scale projects. Here is what each funds and why C&I buyers should track both.",
    ctaText: "Looking for domestically manufactured, proven BESS hardware for your site?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    faqs: [
      {
        q: "What is the PLI scheme for battery storage in India?",
        a: "The PLI ACC scheme is a Rs 18,100 crore government initiative approved in May 2021 to establish 50 GWh of domestic Advanced Chemistry Cell manufacturing capacity. It provides production-linked incentives to eligible battery manufacturers.",
      },
      {
        q: "What is the difference between PLI and VGF?",
        a: "PLI supports battery manufacturing through production-linked incentives, while VGF provides financial assistance to improve the viability of energy storage projects. PLI supports supply, whereas VGF supports deployment.",
      },
      {
        q: "How much battery manufacturing capacity has been awarded under PLI?",
        a: "The government has awarded 40 GWh of manufacturing capacity to four beneficiary companies against the overall target of 50 GWh. The Ministry of Heavy Industries reported one 1 GWh plant in pilot production in February 2026.",
      },
      {
        q: "How much battery storage capacity has received VGF support?",
        a: "The earlier BESS VGF programme supports approximately 43,850 MWh across its Market, CPSU, State and PSDF components. A separate 92 GWh grid-scale energy storage scheme was approved in November 2026, including 30 GWh of battery storage.",
      },
      {
        q: "Can commercial and industrial businesses apply for PLI or VGF funding?",
        a: "Generally, C&I businesses cannot directly apply for these schemes as ordinary BESS buyers. PLI targets eligible battery manufacturers, while VGF supports eligible grid-scale energy storage projects through the prescribed implementation and bidding mechanisms.",
      },
    ],
    body: [
      { type: "h2", text: "Quick Answer" },
      {
        type: "p",
        html: 'India uses two different government schemes to accelerate battery manufacturing and energy storage deployment: the Production Linked Incentive (PLI) scheme and <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" target="_blank" rel="noopener noreferrer">Viability Gap Funding</a> (VGF).',
      },
      {
        type: "p",
        text: "The PLI ACC scheme supports domestic battery cell manufacturing, with an outlay of ₹18,100 crore and a target of 50 GWh. So far, 40 GWh has been awarded to four companies, while one 1 GWh plant has entered pilot production.",
      },
      {
        type: "p",
        html: 'The <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" target="_blank" rel="noopener noreferrer">VGF scheme</a> supports energy storage projects by providing financial assistance to improve their economic viability. Earlier BESS funding tranches support approximately 43.85 GWh of battery storage. Separately, in November 2026, the Union Cabinet approved ₹14,500 crore for 92 GWh of grid-scale energy storage, including 30 GWh of battery storage.',
      },
      {
        type: "p",
        text: "In simple terms, PLI supports battery manufacturing, while VGF supports energy storage deployment. The 40% Domestic Content Requirement (DCR) under the November 2026 scheme creates an important connection between the two.",
      },
      { type: "h2", text: "What Is the PLI Scheme for Battery Storage in India?" },
      {
        type: "p",
        html: 'The Production Linked Incentive (PLI) scheme for <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery storage system</a> manufacturing is officially known as the National Programme on Advanced Chemistry Cell (ACC) Battery Storage.',
      },
      {
        type: "p",
        text: "Approved by the Union Cabinet in May 2021, the scheme has a financial outlay of ₹18,100 crore and aims to establish 50 GWh of domestic Advanced Chemistry Cell manufacturing capacity.",
      },
      {
        type: "p",
        text: "Administered by the Ministry of Heavy Industries, the PLI ACC scheme encourages domestic and international manufacturers to establish large-scale battery manufacturing facilities in India. Its broader objective is to strengthen domestic manufacturing capabilities and reduce dependence on imported battery cells.",
      },
      { type: "h2", text: "How Does the PLI ACC Scheme Work?" },
      {
        type: "p",
        text: "Unlike VGF, the PLI scheme does not provide a direct capital grant for building an energy storage project. Instead, it provides incentives to eligible manufacturers based on battery production, sales and domestic value addition.",
      },
      {
        type: "p",
        text: "The government has awarded 40 GWh of manufacturing capacity to four beneficiary companies across two bidding rounds. As reported by the Ministry of Heavy Industries, these companies had collectively invested ₹3,237 crore and generated 1,118 direct jobs by 31 December 2025.",
      },
      {
        type: "p",
        text: "However, manufacturing capacity development has progressed more slowly than originally planned. In February 2026, the ministry reported that one beneficiary had established a 1 GWh manufacturing plant and started pilot production in March 2024. The company was still working towards stabilizing operations for full-scale commercial production.",
      },
      {
        type: "p",
        text: "The ministry identified several implementation challenges:",
      },
      {
        type: "ul",
        items: [
          "Limited availability of technology.",
          "Shortage of skilled manpower.",
          "Dependence on imported critical equipment and machinery.",
          "Limited availability of upstream battery components.",
        ],
      },
      {
        type: "p",
        text: "These developments highlight the difference between manufacturing capacity awarded by the government and actual operational production capacity.",
      },
      { type: "h2", text: "What Is the VGF Scheme for Battery Storage?" },
      {
        type: "p",
        html: '<a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" target="_blank" rel="noopener noreferrer">Viability Gap Funding</a> (VGF) is a government financial support mechanism designed to make infrastructure projects commercially viable.',
      },
      {
        type: "p",
        html: 'In the energy storage sector, VGF helps improve the financial viability of large-scale <a href="/blog/what-is-a-battery-energy-storage-system-bess">Battery Energy Storage System</a> (BESS) projects. This is important because revenue from electricity trading, <a href="/applications/utility-grid">grid balancing and ancillary services</a> may not always be sufficient to support project development independently.',
      },
      {
        type: "p",
        text: "Unlike PLI, which supports manufacturers, VGF provides financial assistance to eligible energy storage projects.",
      },
      { type: "h2", text: "How Has VGF Support for Battery Storage Expanded?" },
      {
        type: "p",
        text: "India's earlier BESS VGF programme has expanded through three major funding stages.",
      },
      { type: "h3", text: "1. September 2023: Initial VGF Approval" },
      {
        type: "p",
        text: "The Union Cabinet approved VGF support for developing 4,000 MWh of Battery Energy Storage Systems by 2030–31. The scheme had a total outlay of ₹9,400 crore, including ₹3,760 crore in budgetary support, providing financial assistance of up to 40% of the capital cost.",
      },
      { type: "h3", text: "2. 2024: Expansion to 13,850 MWh" },
      {
        type: "p",
        text: "Following a significant decline in battery prices, the Ministry of Power extended support to 13,850 MWh of BESS capacity across the Market, CPSU and State components, enabling the government to support more storage capacity within the existing budgetary support.",
      },
      { type: "h3", text: "3. June 2025: Additional 30 GWh Through PSDF" },
      {
        type: "p",
        html: 'The Ministry of Power extended VGF support for another 30 GWh of BESS capacity through the Power System Development Fund (PSDF). The financial support totals ₹5,400 crore, calculated at ₹18 lakh per MWh (for instance, see how <a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s BESS policy and tenders</a> leverage PSDF VGF):',
      },
      {
        type: "ul",
        items: [
          "25 GWh was allocated across 15 states.",
          "5 GWh was allocated to NTPC.",
        ],
      },
      {
        type: "p",
        text: "According to the Central Electricity Authority (CEA), the earlier BESS VGF programme supports approximately 43,850 MWh of storage across these components.",
      },
      { type: "h3", text: "November 2026: New ₹14,500 Crore VGF Scheme for 92 GWh" },
      {
        type: "p",
        text: "On 4 November 2026, the Union Cabinet approved a separate Viability Gap Funding scheme for developing 92 GWh of grid-scale energy storage capacity. With financial support of ₹14,500 crore, the scheme will cover FY 2026–27 to FY 2030–31 and is backed by an estimated total investment of ₹97,600 crore.",
      },
      {
        type: "p",
        text: "The approved capacity is divided into three categories:",
      },
      {
        type: "ul",
        items: [
          "60 GWh of pumped storage projects.",
          "30 GWh of Battery Energy Storage Systems.",
          "2 GWh of emerging energy storage technologies.",
        ],
      },
      {
        type: "p",
        text: "The scheme will allocate capacity through tariff-based competitive bidding. It also introduces a minimum 40% Domestic Content Requirement for BESS projects, encouraging the use of domestically manufactured batteries and supporting India's energy storage manufacturing ecosystem.",
      },
      {
        type: "p",
        text: "Importantly, the 92 GWh approval is a separate scheme from the earlier BESS VGF tranches. Its 92 GWh capacity should not be added to the earlier 43.85 GWh figure without distinguishing the technologies and funding programmes involved.",
      },
      { type: "h2", text: "PLI vs VGF: What Is the Difference?" },
      {
        type: "p",
        text: "Although both schemes support India's energy storage ambitions, they address different parts of the value chain.",
      },
      {
        type: "table",
        headers: ["Comparison", "PLI ACC Scheme", "VGF Scheme"],
        rows: [
          ["Administering ministry", "Ministry of Heavy Industries", "Ministry of Power"],
          ["Main objective", "Develop domestic battery manufacturing", "Accelerate energy storage project deployment"],
          ["What it supports", "Advanced Chemistry Cell manufacturing", "Grid-scale energy storage projects"],
          ["Financial mechanism", "Production-linked incentives", "Viability gap financial assistance"],
          ["Approved scale", "₹18,100 crore for a 50 GWh target", "Earlier BESS support of 43.85 GWh; separate November 2026 scheme of 92 GWh"],
          ["Eligible participants", "Battery manufacturers", "Eligible public and private sector project entities"],
          ["Current progress", "40 GWh awarded; one 1 GWh plant in pilot production", "Multiple BESS funding tranches and a new 92 GWh grid-scale approval"],
        ],
      },
      {
        type: "p",
        text: "The key difference is straightforward: PLI strengthens the supply side by encouraging battery manufacturing, whereas VGF strengthens the demand side by supporting energy storage infrastructure.",
      },
      { type: "h2", text: "How Are PLI and VGF Connected?" },
      {
        type: "p",
        text: "The connection between the two schemes is India's push towards domestic battery manufacturing. The November 2026 VGF scheme introduces a minimum 40% Domestic Content Requirement for supported BESS projects, meaning eligible projects must meet the specified domestic content requirement for their batteries.",
      },
      {
        type: "p",
        text: "For this policy to work effectively, India needs sufficient domestic manufacturing capacity to supply batteries for upcoming storage projects. This is where the PLI ACC scheme becomes important. While PLI encourages manufacturers to establish domestic battery production facilities, VGF creates demand for energy storage projects that can use domestically manufactured batteries.",
      },
      {
        type: "p",
        text: "However, there is an implementation challenge. Although 40 GWh of manufacturing capacity has been awarded under PLI, the Ministry of Heavy Industries reported only 1 GWh of installed capacity in its February 2026 update. This difference between awarded capacity and operational manufacturing capacity makes actual production progress an important indicator for India's energy storage industry.",
      },
      { type: "h2", text: "What Do PLI and VGF Mean for Businesses Buying BESS?" },
      {
        type: "p",
        html: '<a href="/applications/industrial">Commercial and industrial (C&amp;I) businesses</a> generally do not apply directly for the PLI ACC scheme or the grid-scale VGF programme. However, these government policies can influence the battery storage market, domestic manufacturing ecosystem and availability of storage solutions.',
      },
      {
        type: "p",
        text: "Businesses evaluating a Battery Energy Storage System should consider the following factors:",
      },
      { type: "h3", text: "1. Verify Domestic Manufacturing" },
      {
        type: "p",
        html: 'Check where the battery cells, battery packs and other major system components are manufactured. Do not rely only on a Made in India label. Review our <a href="/about">Ghiloth, Rajasthan manufacturing facility and joint venture track record</a> to see how domestic assembly and validation work in practice.',
      },
      { type: "h3", text: "2. Check Actual Manufacturing Capacity" },
      {
        type: "p",
        html: 'A company\'s announced or awarded manufacturing capacity does not necessarily represent operational production. Look for evidence of actual manufacturing and commercial supply, including <a href="/projects">commissioned field deployments</a>.',
      },
      { type: "h3", text: "3. Evaluate Battery Technology and Safety" },
      {
        type: "p",
        html: 'Consider battery chemistry, Battery Management Systems (BMS), thermal management, system protection and performance specifications when evaluating a BESS solution. Explore how <a href="/how-it-works">UnityESS integrates 314Ah LFP cells, 3-tier BMS, and EMS</a> across our <a href="/products">product range</a>.',
      },
      { type: "h3", text: "4. Assess Long-Term Support" },
      {
        type: "p",
        html: 'Evaluate the manufacturer\'s technical capabilities, product warranties, <a href="/contact" title="Talk to UnityESS engineering and support">system monitoring, service network</a> and availability of replacement components. As India\'s energy storage market develops, domestic manufacturing and reliable system integration will become increasingly important considerations for businesses.',
      },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "h3", text: "1. What is the PLI scheme for battery storage in India?" },
      {
        type: "p",
        text: "The PLI ACC scheme is a ₹18,100 crore government initiative approved in May 2021 to establish 50 GWh of domestic Advanced Chemistry Cell manufacturing capacity. It provides production-linked incentives to eligible battery manufacturers.",
      },
      { type: "h3", text: "2. What is the difference between PLI and VGF?" },
      {
        type: "p",
        text: "PLI supports battery manufacturing through production-linked incentives, while VGF provides financial assistance to improve the viability of energy storage projects. PLI supports supply, whereas VGF supports deployment.",
      },
      { type: "h3", text: "3. How much battery manufacturing capacity has been awarded under PLI?" },
      {
        type: "p",
        text: "The government has awarded 40 GWh of manufacturing capacity to four beneficiary companies against the overall target of 50 GWh. The Ministry of Heavy Industries reported one 1 GWh plant in pilot production in February 2026.",
      },
      { type: "h3", text: "4. How much battery storage capacity has received VGF support?" },
      {
        type: "p",
        text: "The earlier BESS VGF programme supports approximately 43,850 MWh across its Market, CPSU, State and PSDF components. A separate 92 GWh grid-scale energy storage scheme was approved in November 2026, including 30 GWh of battery storage.",
      },
      { type: "h3", text: "5. Can commercial and industrial businesses apply for PLI or VGF funding?" },
      {
        type: "p",
        text: "Generally, C&I businesses cannot directly apply for these schemes as ordinary BESS buyers. PLI targets eligible battery manufacturers, while VGF supports eligible grid-scale energy storage projects through the prescribed implementation and bidding mechanisms.",
      },
      { type: "h2", text: "Energy with Intelligence" },
      {
        type: "p",
        html: 'India\'s <a href="/">energy storage solution</a> growth depends on two important developments: building domestic battery manufacturing capacity and accelerating the deployment of reliable energy storage systems.',
      },
      {
        type: "p",
        html: 'PLI and VGF address these requirements from different directions, helping strengthen the country\'s energy storage ecosystem. Explore how <a href="/products">UnityESS\'s Made-in-India BESS lineup</a> supports commercial, industrial and utility-scale deployments, or <a href="/contact">talk to our engineering team</a>.',
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/blog/what-is-a-battery-energy-storage-system-bess">What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners</a>',
          '<a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers</a>',
          '<a href="/blog/why-bess-is-no-longer-optional-for-india">Why BESS Is No Longer Optional for India\'s Renewable Energy Growth</a>',
          '<a href="/blog/battery-energy-storage-system-for-industries-in-india">Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/bess-cost-in-india">Battery Energy Storage System (BESS) Cost in India 2026: What Drives the Price</a>',
        ],
      },
    ],
  },
  {
    slug: "unityess-aqua-liquid-cooled-battery-storage-system",
    title: "UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&I and Open Access",
    metaTitle: "UnityESS Aqua: Liquid-Cooled Battery Storage System India",
    metaDescription:
      "UnityESS Aqua is a liquid-cooled battery storage system built for Indian open access and C&I sites.",
    keyword: "liquid cooled battery storage system",
    secondaryKeywords: [
      "UnityESS Aqua battery storage system",
      "commercial and industrial battery storage India",
      "open access battery storage India",
      "BESS for open access consumers",
    ],
    category: "Product Spotlight",
    date: "2026-12-02",
    dateLabel: "December 2, 2026",
    readTime: "6 min read",
    coverImage: "/assets/img/aqua.webp",
    coverAlt: "UnityESS Aqua liquid-cooled battery energy storage system for C&I and open access",
    bannerImage: "/blogs/unityess-aqua-liquid-cooled-banner.webp",
    bannerAlt: "UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&I and Open Access — UnityESS blog banner",
    excerpt:
      "UnityESS Aqua brings liquid-cooled LFP battery storage (269 kWh to 3,000 kWh across 415V, 690V and 800V tiers) built specifically for India's open access consumers and heavy C&I sites.",
    ctaText: "Looking for the right Aqua voltage tier for your open access or industrial site?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    faqs: [
      {
        q: "What is UnityESS Aqua?",
        a: "UnityESS Aqua is a liquid-cooled battery energy storage system for India's commercial, industrial and open access consumers, available in three voltage tiers — Aqua 4 (415V), Aqua 6 (690V) and Aqua 8 (800V) — with capacity from 269 kWh per unit up to 3,000 kWh (3 MWh) per site.",
      },
      {
        q: "How is Aqua different from UnityESS Aura?",
        a: "Aura is an air-cooled line for standard C&I sites such as factories, hospitals and campuses. Aqua is liquid-cooled and purpose-built for open access applications and larger industrial sites that need higher discharge rates and tighter thermal control.",
      },
      {
        q: "Why does liquid cooling matter for battery storage in India?",
        a: "It keeps cell temperatures far more uniform than air cooling, which matters in Indian heat — extending system life by 20–23%, cutting cooling energy use by 40–60%, and containing thermal faults more effectively.",
      },
      {
        q: "What is open access, and why does it need storage?",
        a: "Under India's Green Energy Open Access Rules, 2022, C&I consumers above 100 kW contracted demand can buy renewable power directly from a generator. Since that power arrives at midday but is needed in the evening, storage like Aqua is what makes the contract usable in full.",
      },
      {
        q: "How long does an Aqua system last?",
        a: "Aqua is rated for 10,000 charge-discharge cycles — roughly 27 years if used once a day — and carries the key international safety certifications for battery storage systems.",
      },
    ],
    body: [
      { type: "h2", text: "Quick overview" },
      {
        type: "p",
        html: 'UnityESS <a href="/aqua">Aqua</a> is liquid-cooled battery energy storage built for India’s open access consumers and large commercial and industrial (C&amp;I) sites. It comes in three voltage tiers — Aqua 4 (415V), Aqua 6 (690V) and Aqua 8 (800V) along with single-unit capacity from 269 kWh up to 836 kWh, paralleling to a total system capacity of up to 3,000 kWh (3 MWh) per installation. Liquid cooling keeps cell temperatures uniform across the pack, which is what lets Aqua hold a 10,000-cycle lifespan and discharge reliably even in Indian summer heat. Aqua exists for one specific Indian problem. Open access and captive consumers who buy renewable power directly from a generator now often have to install storage to make that power usable on their own schedule.',
      },
      { type: "h2", text: "What Is UnityESS Aqua?" },
      {
        type: "p",
        html: '<a href="/aqua">Aqua</a> is a liquid-cooled energy storage system, sitting alongside the air-cooled <a href="/aura">Aura</a> (for standard C&amp;I sites) and the larger <a href="/ultima">Ultima</a> (for utility-scale projects). Aqua is built specifically for open access and <a href="/applications/industrial">large industrial sites</a>, storing renewable energy bought through open access or captive arrangements, then delivering it whenever the site needs it instead of letting it go to waste.',
      },
      {
        type: "p",
        html: 'Each unit combines a liquid cooling system with a <a href="/how-it-works">smart battery management system</a> and built-in fire and flood detection, so it can run safely in temperatures from -30°C to 55°C — covering everything from Indian winters to peak summer heat.',
      },
      { type: "h2", text: "Why Liquid Cooling Matters for Indian Sites" },
      {
        type: "p",
        text: "Most small-site batteries in India still use air cooling systems that are cheap, but struggle with uneven temperatures across a big pack and poor performance once ambient temperatures climb past 40°C, which is routine across much of India for months.",
      },
      {
        type: "p",
        text: "Liquid cooling circulates a coolant mix directly around each module, holding cell-to-cell temperature far more uniform than air can. Comparable liquid-cooled systems have shown system life can be extended by up to 23% and cooling energy use cut 50–60% versus air-cooled equivalents, alongside better containment of thermal runaway. For a site cycling Aqua daily for years, that gap compounds into lower lifetime cost per kWh delivered.",
      },
      { type: "h2", text: "Aqua 4, 6 and 8: Three Voltage Tiers, Compared" },
      {
        type: "table",
        headers: ["Model", "Output voltage", "Single-unit capacity", "AC rated power", "Best for"],
        rows: [
          ["Aqua 4", "415V", "269 kWh / 430 kWh / 539 kWh", "125 / 250 kW", "Mid-size factories and businesses"],
          ["Aqua 6", "690V", "430 kWh / 860 kWh", "215 kW", "Larger industrial plants"],
          ["Aqua 8", "800V", "430 kWh / 860 kWh", "215 kW", "Large open access and heavy-industry sites"],
        ],
      },
      {
        type: "p",
        html: 'All three tiers share the same battery cells, liquid cooling, over 94% round-trip efficiency, and 10,000-cycle lifespan, and multiple units can be connected together on one site to reach a total capacity of up to 3,000 kWh. How long a system backs up a site for typically 2 to 4 hours depends on how it’s configured, so the same hardware can be tuned to a site’s load pattern instead of forcing a buyer into one fixed runtime. For the engineering reasoning behind splitting one product into three voltage tiers rather than one, see the UnityESS <a href="/white-paper/voltage-levels-bess">white paper on why voltage levels matter in BESS design</a>.',
      },
      { type: "h2", text: "Built for India’s Open Access Boom" },
      {
        type: "p",
        html: '<a href="/blog/rajasthan-battery-energy-storage-policy" title="Green energy open access storage policy in India">Green energy open access</a> lets a C&amp;I consumer with contracted demand above 100 kW buy renewable power directly from a generator, bypassing the local DISCOM. It has grown quickly, surpassing 30 GW nationally as of 2025, delivering 20–30% savings over grid tariffs in states like Karnataka, Tamil Nadu and Gujarat.',
      },
      {
        type: "p",
        html: 'The catch is timing in <a href="/applications/solar-hybrid">open access solar</a> typically over-produces between 11 AM and 3 PM, while C&amp;I grid tariffs during the evening peak run 25–40% higher than daytime rates. <a href="/aqua">Aqua</a> closes that gap by storing the midday surplus and discharging it through the expensive evening hours, so the contract gets used in full instead of wasting part of its value.',
      },
      {
        type: "p",
        text: "Maharashtra has gone further still: a revised 2026 MERC tariff order now restricts solar banking and consumption to the same 9 AM–5 PM window the power was generated in, so energy that isn’t consumed or stored within those hours can no longer be drawn back later. For open access sites in the state, on-site storage is no longer a margin play. It is what lets a solar contract keep its value at all.",
      },
      { type: "h2", text: "Where Aqua Fits in a Fast-Filling Market" },
      {
        type: "p",
        html: '<a href="/aqua">Liquid-cooled C&amp;I storage</a> is quickly becoming the norm in India rather than a niche option, with several new suppliers entering the market over the past year or two — most offering just one fixed size and voltage option.',
      },
      {
        type: "p",
        text: "Aqua’s advantage is choice within one family: three power tiers under a single product line, so a site doesn’t need to switch suppliers as it grows — it simply adds another Aqua unit in the tier that already matches its connection.",
      },
      {
        type: "p",
        html: 'See which Aqua tier fits your site’s voltage class — explore the full range at <a href="/products">unityess.ai</a>.',
      },
      { type: "h2", text: "What This Means If You’re Buying for a C&I or Open Access Site" },
      {
        type: "ul",
        items: [
          'Match the tier to your site’s electrical connection, not just how much power you need — <a href="/contact">our team can confirm which Aqua tier fits your site</a>.',
          "Size for your solar surplus, not your peak demand — what matters is how much midday power you need to store, not your maximum draw.",
          "Liquid cooling pays off most for sites that run their storage hard every day — frequent cycling and hot climates are exactly where it earns its keep.",
        ],
      },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "h3", text: "What is UnityESS Aqua?" },
      {
        type: "p",
        html: 'UnityESS Aqua is a <a href="/aqua">liquid-cooled battery energy storage system</a> for India’s commercial, industrial and open access consumers, available in three voltage tiers — Aqua 4 (415V), Aqua 6 (690V) and Aqua 8 (800V) — with capacity from 269 kWh per unit up to 3,000 kWh (3 MWh) per site.',
      },
      { type: "h3", text: "How is Aqua different from UnityESS Aura?" },
      {
        type: "p",
        html: '<a href="/aura">Aura</a> is our air-cooled line for standard C&amp;I sites such as factories, hospitals and campuses (read our <a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura product spotlight</a>). Aqua is liquid-cooled and purpose-built for open access applications and larger industrial sites that need higher discharge rates and tighter thermal control.',
      },
      { type: "h3", text: "Why does liquid cooling matter for battery storage in India?" },
      {
        type: "p",
        text: "It keeps cell temperatures far more uniform than air cooling, which matters in Indian heat — extending system life by 20–23%, cutting cooling energy use 40–60%, and containing thermal faults more effectively.",
      },
      { type: "h3", text: "What is open access, and why does it need storage?" },
      {
        type: "p",
        text: "Under India’s Green Energy Open Access Rules, 2022, C&I consumers above 100 kW contracted demand can buy renewable power directly from a generator. Since that power arrives at midday but is needed in the evening, storage like Aqua is what makes the contract usable in full.",
      },
      { type: "h3", text: "How long does an Aqua system last?" },
      {
        type: "p",
        text: "Aqua is rated for 10,000 charge-discharge cycles — roughly 27 years if used once a day — and carries the key international safety certifications for battery storage systems.",
      },
      { type: "h2", text: "Proven before promised" },
      {
        type: "p",
        html: 'Aqua carries the same engineering discipline <a href="/">UnityESS</a> applies across Aura and Ultima into India’s toughest open access and industrial sites. <a href="/contact">Talk to us at 1800 2026 252</a> about which Aqua tier fits your site, or download the <a href="/assets/datasheets/aqua.pdf" target="_blank" rel="noopener noreferrer">UnityESS Aqua datasheet</a>.',
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/white-paper/voltage-levels-bess">Why Voltage Levels Matter in Battery Energy Storage Systems (White Paper)</a>',
          '<a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura: A Commercial and Industrial Battery Storage System for Business Continuity</a>',
          '<a href="/blog/battery-energy-storage-system-for-industries-in-india">Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel</a>',
          '<a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers</a>',
          '<a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">PLI vs VGF: How India Pays for Battery Storage Growth</a>',
          '<a href="/blog/bess-cost-in-india">Battery Energy Storage System (BESS) Cost in India 2026: What Drives the Price</a>',
          '<a href="/blog/why-data-centers-need-bess">Why Data Centers in India Need to Adopt Battery Energy Storage System</a>',
        ],
      },
    ],
  },
  {
    slug: "rajasthan-battery-energy-storage-policy",
    title: "Rajasthan's Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers",
    metaTitle: "Rajasthan Battery Energy Storage Policy 2026: Rules and Incentives",
    metaDescription:
      "Rajasthan's battery energy storage policy is in force: RERC BESS Regulations 2026, an open-access storage mandate, RIPS 2024 incentives and record-low tariffs.",
    keyword: "Rajasthan battery energy storage policy",
    secondaryKeywords: [
      "RERC BESS regulations 2026",
      "Rajasthan battery storage tender",
      "Rajasthan battery storage tariff",
      "green energy open access Rajasthan",
      "RIPS 2024 BESS exemption",
    ],
    category: "Industry Insights",
    date: "2026-11-27",
    dateLabel: "November 27, 2026",
    readTime: "7 min read",
    coverImage: "/assets/img/unityess-bess-substation-at-a-desert-solar-site.webp",
    coverAlt: "UnityESS battery energy storage substation at a desert solar site in Rajasthan",
    bannerImage: "/blogs/rajasthan-battery-energy-storage-policy-banner.webp",
    bannerAlt: "Rajasthan's Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers — UnityESS blog banner",
    excerpt:
      "Rajasthan's battery energy storage policy is in force: RERC BESS Regulations 2026, mandatory open-access storage above 5 MW, RIPS 2024 incentives and record-low standalone tariffs.",
    ctaText: "Planning a commercial, open-access or utility-scale BESS project in Rajasthan?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    faqs: [
      {
        q: "Is Rajasthan's BESS policy still in draft, or already in force?",
        a: "It is in force. RERC published a draft in 2025, finalised the regulations by order in March 2026, and notified them in the Rajasthan Official Gazette on May 13, 2026, the step that legally brought them into effect.",
      },
      {
        q: "Is battery storage mandatory in Rajasthan?",
        a: "Yes, for larger open-access projects. Rajasthan's Green Energy Open Access rules mandate BESS for renewable open-access projects above 5 MW (at least 5% of capacity, two-hour duration) and for captive open-access plants exceeding their contract demand.",
      },
      {
        q: "What incentives does Rajasthan offer for BESS projects?",
        a: "Under RIPS 2024, standalone BESS gets a 100% exemption from transmission and wheeling charges for seven years on power supplied during peak or non-solar hours, plus a 100% electricity duty exemption for seven years. Renewable projects with attached storage get a 75% transmission and wheeling exemption, scaling to 100% at 30% storage under the GEOA rules.",
      },
      {
        q: "What is the BESS tariff in Rajasthan?",
        a: "The approved standalone storage tariff for the 500 MW/1,000 MWh tender (June 2025) was Rs 2.21-2.24 lakh per MW per month, the lowest in India at the time. A 1,000 MW/2,000 MWh project approved in January 2026 set a new record low; the exact figure is in RERC's tariff adoption order.",
      },
      {
        q: "How much renewable energy has Rajasthan curtailed due to grid limits?",
        a: "The state curtailed 11.5 GW of renewable energy since January 2026, with March alone accounting for 8.3 GW, according to state load despatch data reported by Mercom India. Curtailment is a key driver behind the state's storage push.",
      },
    ],
    body: [
      { type: "h2", text: "Quick answer" },
      {
        type: "p",
        html: 'Rajasthan\'s battery energy storage policy is in force, not in draft. The RERC (Battery Energy Storage Systems) Regulations, 2026 were notified in the Official Gazette on May 13, 2026, and the state\'s Green Energy Open Access rules make <a href="/blog/what-is-a-battery-energy-storage-system-bess">BESS</a> mandatory for renewable open-access projects above 5 MW. On top of the mandate, RIPS 2024 offers up to 100% exemption on transmission and wheeling charges for standalone BESS, and Rajasthan has approved some of India\'s lowest standalone storage tariffs. For a business evaluating <a href="/products">BESS in Rajasthan</a>, the framework is mature enough to plan around, not wait on.',
      },
      { type: "h2", text: "What Do the RERC BESS Regulations 2026 Cover?" },
      {
        type: "p",
        text: "The RERC (Battery Energy Storage Systems) Regulations, 2026 went through a full public process before taking effect: a 2025 draft open for comments, consultations with 11 stakeholders including state utilities and industrial consumers, a final order in March 2026, and publication in the Rajasthan Official Gazette on May 13, 2026 under Notification No. RERC/Secy/Reg/164, the step that brings a regulation into legal force in India. (Source: Simpliance) The regulations are active and enforceable today.",
      },
      {
        type: "p",
        html: 'They set out how <a href="/blog/what-is-a-battery-energy-storage-system-bess">battery storage</a> is planned, deployed, owned and operated across Rajasthan\'s power value chain, covering generation, transmission and distribution. The framework is scoped to BESS alone for now; the regulator declined to include pumped hydro, which is governed by separate tariff regulations. Other provisions worth knowing:',
      },
      {
        type: "ul",
        items: [
          "A minimum project size of 1 MW with a two-hour energy rating.",
          "A 30-day timeline for the State Load Despatch Centre to process BESS registration, with a grievance mechanism for delays.",
          'Multiple revenue streams allowed: a project can combine energy arbitrage with grid services such as <a href="/applications/utility-grid">frequency regulation</a>.',
          "Environmental and safety provisions aligned with India's Battery Waste Management Rules, 2022.",
        ],
      },
      {
        type: "p",
        text: "The regulations align with the Central Electricity Authority's definition of BESS, so developers and buyers work from one consistent technical reference.",
      },
      { type: "h2", text: "Is Battery Storage Mandatory in Rajasthan?" },
      {
        type: "p",
        text: "Yes, for larger open-access projects. Rajasthan adopted the central Green Energy Open Access Rules through its own GEOA rules in May 2025, and according to JMK Research, Rajasthan's rules are the first in India to mandate battery storage as a required component of open-access renewable projects.",
      },
      {
        type: "p",
        text: "The mandate applies to green open-access plants above 5 MW: developers must install BESS equal to at least 5% of plant capacity, with a minimum storage duration of two hours. It also applies to captive open-access plants that exceed the consumer's contract demand.",
      },
      {
        type: "p",
        text: "The same rules carry a scaled exemption on transmission and wheeling charges: 75% for projects installing BESS at 5% of capacity, rising to 100% when BESS reaches 30%. This exemption applies to the first 2,000 MW of BESS, or to projects set up by 2030, whichever comes first.",
      },
      {
        type: "p",
        html: 'For an <a href="/applications/industrial">industrial or commercial consumer</a> sourcing power through green energy open access in Rajasthan at that scale, a <a href="/aqua">BESS built for open-access duty</a> is now part of how the project must be structured.',
      },
      { type: "h2", text: "What Incentives Does Rajasthan Offer for BESS?" },
      {
        type: "p",
        text: "Rajasthan backs the mandate with financial incentives, delivered mainly through the Rajasthan Investment Promotion Scheme (RIPS) 2024:",
      },
      {
        type: "ul",
        items: [
          "Transmission and wheeling charges: 100% exemption for standalone BESS, on power supplied during peak or non-solar hours, for seven years. Projects integrating BESS with renewable energy get a 75% exemption under RIPS, with the GEOA rules scaling this to 100% at 30% attached storage.",
          "Electricity duty: 100% exemption for seven years on qualifying renewable and storage investments.",
          "State tax reimbursement: 75% of net SGST paid, reimbursed for seven years for eligible renewable energy enterprises. (Source: RIPS 2024)",
          'Viability gap funding: the 1,000 MW/2,000 MWh standalone tender floated in June 2025 carried VGF of about Rs 18 lakh per MWh, funded from the Power System Development Fund under the Ministry of Power\'s <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" title="BESS VGF scheme India 2026 explained" target="_blank" rel="noopener noreferrer">VGF scheme</a>.',
        ],
      },
      {
        type: "p",
        html: 'Together these make Rajasthan one of the more financially attractive states in India to deploy BESS in, on top of whatever a project separately qualifies for under <a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india" title="PLI vs VGF battery storage schemes in India">central PLI and VGF schemes</a>.',
      },
      { type: "h2", text: "Rajasthan Battery Storage Tenders and Tariffs" },
      {
        type: "p",
        text: "Rajasthan's storage push is backed by real procurement activity:",
      },
      {
        type: "ul",
        items: [
          "June 2025: RERC approved tariffs for a 500 MW/1,000 MWh standalone BESS tender at Rs 2.21-2.24 lakh per MW per month, the lowest standalone storage tariff in India at that time.",
          "January 2026: RERC adopted tariffs for a 1,000 MW/2,000 MWh standalone project after competitive bidding that drew 50 bidders, at a new record-low tariff, with VGF support.",
          "March 2026: RERC approved tariffs for a further 500 MW/2,000 MWh of standalone storage.",
        ],
      },
      {
        type: "p",
        text: "The state has also set firm commissioning deadlines: an aggregate 6,000 MWh of battery storage is to be completed by November 2027, with individual project deadlines running from December 2026 onward.",
      },
      {
        type: "p",
        text: "That pace matters to a buyer because it signals a tariff environment and a regulatory process already tested at scale, not a framework still finding its footing.",
      },
      { type: "h2", text: "Why Is Rajasthan Moving So Fast on Storage?" },
      {
        type: "p",
        html: 'Rajasthan\'s curtailment numbers explain the urgency. The state <a href="/blog/why-bess-is-no-longer-optional-for-india">curtailed 11.5 GW of renewable energy</a> since January 2026, with March alone accounting for 8.3 GW, according to state load despatch data reported by Mercom India. That is renewable generation the grid could not absorb, a direct financial loss that storage is built to capture instead, and developers have sought government intervention as curtailment ranged from 30% to 80% at some substations.',
      },
      {
        type: "p",
        html: 'The economics point the same way. A 2026 assessment, the Sunrise State report by Climate Risk Horizons, estimates Rajasthan could save about Rs 5,500 crore a year by meeting new demand with <a href="/applications/solar-hybrid">solar-plus-storage</a> instead of building new coal capacity.',
      },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "h3", text: "1. Is Rajasthan's BESS policy still in draft, or already in force?" },
      {
        type: "p",
        text: "It is in force. RERC published a draft in 2025, finalised the regulations by order in March 2026, and notified them in the Rajasthan Official Gazette on May 13, 2026, the step that legally brought them into effect.",
      },
      { type: "h3", text: "2. Is battery storage mandatory in Rajasthan?" },
      {
        type: "p",
        text: "Yes, for larger open-access projects. Rajasthan's Green Energy Open Access rules mandate BESS for renewable open-access projects above 5 MW (at least 5% of capacity, two-hour duration) and for captive open-access plants exceeding their contract demand.",
      },
      { type: "h3", text: "3. What incentives does Rajasthan offer for BESS projects?" },
      {
        type: "p",
        text: "Under RIPS 2024, standalone BESS gets a 100% exemption from transmission and wheeling charges for seven years on power supplied during peak or non-solar hours, plus a 100% electricity duty exemption for seven years. Renewable projects with attached storage get a 75% transmission and wheeling exemption, scaling to 100% at 30% storage under the GEOA rules.",
      },
      { type: "h3", text: "4. What is the BESS tariff in Rajasthan?" },
      {
        type: "p",
        text: "The approved standalone storage tariff for the 500 MW/1,000 MWh tender (June 2025) was Rs 2.21-2.24 lakh per MW per month, the lowest in India at the time. A 1,000 MW/2,000 MWh project approved in January 2026 set a new record low; the exact figure is in RERC's tariff adoption order.",
      },
      { type: "h3", text: "5. How much renewable energy has Rajasthan curtailed due to grid limits?" },
      {
        type: "p",
        text: "The state curtailed 11.5 GW of renewable energy since January 2026, with March alone accounting for 8.3 GW, according to state load despatch data reported by Mercom India. Curtailment is a key driver behind the state's storage push.",
      },
      { type: "h2", text: "Energy, when you need it" },
      {
        type: "p",
        html: 'UnityESS builds battery storage in <a href="/about">Ghiloth, Rajasthan</a>, from the <a href="/aura" title="UnityESS Aura battery storage, 100-260 kWh">Aura cabinet</a> for commercial sites to the <a href="/ultima" title="UnityESS Ultima utility-scale BESS, 3-6.25 MWh">Ultima container</a> for utility scale. Proven before promised. Always with you. Explore the <a href="/products">UnityESS product range</a>, review our <a href="/projects">Rajasthan deployments in Phalodi and Bikaner</a>, or <a href="/contact">talk to our team</a> about storage for your Rajasthan project.',
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" title="BESS VGF scheme India 2026 explained" target="_blank" rel="noopener noreferrer">BESS Viability Gap Funding: India\'s Rs 14,500 crore scheme explained</a>',
          '<a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">PLI vs VGF: How India Pays for Battery Storage Growth</a>',
          '<a href="/blog/bess-cost-in-india">Battery Energy Storage System (BESS) Cost in India 2026: What Drives the Price</a>',
          '<a href="/blog/why-bess-is-no-longer-optional-for-india">Why BESS is no longer optional for India\'s renewable growth (Rajasthan curtailment analysis)</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/what-is-a-battery-energy-storage-system-bess">What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners</a>',
          '<a href="/blog/how-does-a-bess-work">How Does a BESS Work? Charging, Discharging and the Technology Inside</a>',
        ],
      },
      { type: "h2", text: "Explore UnityESS Battery Storage Solutions for Rajasthan" },
      {
        type: "p",
        text: "As Rajasthan expands its battery storage infrastructure, businesses and project developers can explore integrated BESS solutions from UnityESS:",
      },
      {
        type: "ul",
        items: [
          '<a href="/aura" title="UnityESS Aura battery storage, 100-260 kWh">UnityESS Aura (100–260 kWh)</a>: Commercial battery storage for buildings, hotels, <a href="/applications/data-centres">data centres</a> and <a href="/blog/battery-storage-for-ev-charging-in-india">EV charging stations</a>.',
          '<a href="/aqua" title="UnityESS Aqua battery storage, 269 kWh to 3,000 kWh">UnityESS Aqua (269–3,000 kWh)</a>: Commercial and industrial energy storage designed for <a href="/applications/solar-hybrid">renewable energy integration</a> and open-access applications.',
          '<a href="/ultima" title="UnityESS Ultima utility-scale BESS, 3-6.25 MWh">UnityESS Ultima (3–6.25 MWh)</a>: Containerised battery storage for <a href="/applications/utility-grid">utility-scale solar, hybrid projects and grid applications</a>.',
        ],
      },
      {
        type: "p",
        text: "Whether you are planning commercial battery storage, industrial energy storage or a utility-scale BESS project in Rajasthan, UnityESS offers solutions across different capacities and applications.",
      },
      {
        type: "p",
        html: 'Explore the complete <a href="/products">UnityESS Battery Energy Storage System range</a> or <a href="/contact">contact our team</a> to discuss your project\'s energy storage requirements.',
      },
    ],
  },
  {
    slug: "how-does-a-bess-work",
    title: "How Does a BESS Work? Charging, Discharging and the Technology Inside",
    metaTitle: "How Does a BESS Work? Charging, Discharging and Cycle Life",
    metaDescription:
      "A BESS charges when power is cheap and supplies stored energy when needed. See how charging and discharging work, what the BMS does and how cells degrade.",
    keyword: "how does a BESS work",
    secondaryKeywords: [
      "BESS charging and discharging",
      "battery management system (BMS)",
      "BESS switching time",
      "BESS cycle life",
      "BESS degradation",
    ],
    category: "Industry Insights",
    date: "2026-11-26",
    dateLabel: "November 26, 2026",
    readTime: "7 min read",
    coverImage: "/assets/img/unity-equinox-hybrid-solar-grid-and-storage-platform.webp",
    coverAlt: "UnityESS hybrid solar, grid and battery energy storage architecture",
    bannerImage: "/blogs/how-does-a-bess-work-banner.webp",
    bannerAlt: "How Does a BESS Work? Charging, Discharging and the Technology Inside — UnityESS blog banner",
    excerpt:
      "A BESS charges when power is cheap and supplies stored energy when needed. Understand how PCS, BMS, EMS, thermal management and cycle degradation work together.",
    ctaText: "Want to see how UnityESS integrates BMS, PCS and EMS for your site?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    faqs: [
      {
        q: "How does a BESS work?",
        a: "A BESS stores electrical energy in battery cells during charging and releases it during discharging. The PCS manages AC and DC power conversion, the BMS monitors battery conditions, and the EMS coordinates charging and discharging based on operating requirements.",
      },
      {
        q: "How does a BESS charge and discharge?",
        a: "During charging, electricity from solar, the grid or another compatible source is converted into the appropriate DC form and stored in battery cells. During discharging, the stored DC energy is converted into AC electricity by the PCS for connected loads.",
      },
      {
        q: "What is the difference between BMS and EMS?",
        a: "The BMS monitors and protects the battery by tracking parameters such as voltage, current, temperature and State of Charge. The EMS manages the overall operation of the energy storage system, including charging schedules, discharging decisions and energy utilisation.",
      },
      {
        q: "What is the role of a PCS in a BESS?",
        a: "The PCS converts electrical power between AC and DC. It converts incoming AC power into DC during charging in AC-coupled systems and converts stored DC power into AC during discharging.",
      },
      {
        q: "Can a BESS charge directly from solar panels?",
        a: "Yes. A BESS can store solar energy through an appropriately designed AC-coupled or DC-coupled configuration. The conversion equipment and system architecture determine how electricity flows from solar panels to the battery.",
      },
    ],
    body: [
      { type: "h2", text: "Quick answer" },
      {
        type: "p",
        html: 'A <a href="/blog/what-is-a-battery-energy-storage-system-bess">Battery Energy Storage System (BESS)</a> stores electricity in battery cells and supplies it when required. During charging, electricity from solar panels, the grid or another compatible source is converted into the appropriate form for storage. During discharging, the stored energy is released and converted into usable electricity for connected loads.',
      },
      {
        type: "p",
        html: 'Four key technologies make this process possible: the <a href="/how-it-works">Battery Management System (BMS)</a> monitors battery health and safety, the Power Conversion System (PCS) manages AC and DC conversion, the <a href="/how-it-works">Energy Management System (EMS)</a> controls energy flow, and the thermal management system regulates battery temperature.',
      },
      { type: "h2", text: "How Does the Charging and Discharging Process Work?" },
      {
        type: "p",
        html: 'Charging is the process of storing electrical energy inside battery cells for future use. A BESS can receive electricity from <a href="/applications/solar-hybrid">solar installations</a>, the electricity grid or a combination of sources.',
      },
      { type: "p", text: "Here is how the process works:" },
      {
        type: "ul",
        items: [
          "<strong>Electricity enters the system:</strong> Power is supplied from solar panels, the grid or another compatible source.",
          "<strong>Power conversion takes place:</strong> In an AC-coupled system, the Power Conversion System (PCS) converts incoming AC electricity into DC electricity. In a DC-coupled configuration, solar energy can be routed through compatible DC conversion equipment.",
          "<strong>Energy is stored in battery cells:</strong> Electrical energy is stored through electrochemical reactions inside the battery cells.",
          "<strong>The BMS monitors battery conditions:</strong> It tracks parameters such as cell voltage, current, temperature and State of Charge (SoC).",
          "<strong>The EMS manages charging:</strong> It coordinates charging according to the system's operating settings, available energy and electricity requirements.",
        ],
      },
      {
        type: "p",
        html: 'For example, a commercial building with a <a href="/applications/solar-hybrid">solar roof</a> can store surplus electricity generated during the day instead of immediately using or exporting all of it. The stored energy can then be used later when solar generation decreases or electricity demand increases.',
      },
      { type: "h2", text: "What Are the Main Components Inside a BESS?" },
      {
        type: "p",
        text: "A Battery Energy Storage System consists of several interconnected components. Each performs a specific function, and their coordination determines how effectively the system stores, manages and delivers electricity.",
      },
      { type: "h3", text: "Battery Cells" },
      {
        type: "p",
        html: 'Battery cells are the core energy storage units of a BESS. They store electricity through electrochemical reactions and release it when needed. Multiple cells form modules and packs, while LFP chemistry is widely used in <a href="/products">commercial and industrial battery storage systems</a> for its thermal stability, safety and cycle-life characteristics.',
      },
      {
        type: "p",
        html: 'Read more about <a href="/how-it-works">UnityESS 314Ah LFP battery architecture and 3-tier BMS technology</a> and explore our <a href="/white-paper/voltage-levels-bess">technical white paper on BESS voltage levels</a>.',
      },
      { type: "h3", text: "Battery Management System (BMS)" },
      {
        type: "p",
        text: "The Battery Management System (BMS) monitors battery voltage, current, temperature, SoC and SoH. It protects the battery from overcharging, deep discharging, overheating and electrical faults. It also balances cells to support safe operation and longer battery life.",
      },
      { type: "h3", text: "Power Conversion System (PCS)" },
      {
        type: "p",
        text: "The Power Conversion System (PCS) converts electricity between AC and DC. It converts AC to DC during charging and DC to AC during discharging. It also controls power flow and helps connect the battery energy storage system to a building's electrical supply.",
      },
      { type: "h3", text: "Energy Management System (EMS)" },
      {
        type: "p",
        html: 'The <a href="/how-it-works">Energy Management System (EMS)</a> controls when the BESS charges and discharges. It uses electricity demand, solar generation and tariff rates to manage energy flow. It can charge batteries when solar power is available or tariffs are low, and discharge them during peak demand. This helps reduce energy costs and improve power management.',
      },
      { type: "h3", text: "Thermal Management System" },
      {
        type: "p",
        text: "Battery cells generate heat during charging and discharging. Maintaining suitable operating temperatures is important for battery performance, safety and service life.",
      },
      {
        type: "p",
        text: "A thermal management system regulates battery temperature using suitable cooling technologies. Common approaches include:",
      },
      {
        type: "ul",
        items: [
          '<strong>Air cooling:</strong> Uses controlled airflow to remove heat from battery components (used in compact systems like <a href="/aura">UnityESS Aura</a>).',
          '<strong>Liquid cooling:</strong> Circulates coolant through a thermal management circuit to transfer heat away from battery components (used in continuous-duty systems like <a href="/aqua">UnityESS Aqua</a> and <a href="/ultima">UnityESS Ultima</a>).',
        ],
      },
      {
        type: "p",
        text: "The appropriate cooling arrangement depends on the battery design, system capacity and operating environment.",
      },
      { type: "h3", text: "Safety and Protection Systems" },
      {
        type: "p",
        text: "Safety systems protect the BESS when something goes wrong. Depending on the design, they can include:",
      },
      {
        type: "ul",
        items: [
          "Circuit breakers and overcurrent protection",
          "Temperature and smoke detection",
          "Fire detection and suppression",
          "Emergency shutdown",
          "A protective battery enclosure",
        ],
      },
      {
        type: "p",
        text: "Together with the BMS, they keep the system running safely.",
      },
      { type: "h2", text: "What Triggers BESS Charging and Discharging?" },
      {
        type: "p",
        text: "A BESS does not necessarily charge and discharge continuously. Its operating schedule depends on electricity availability, energy demand, tariffs and the system's configured objectives. The EMS coordinates these operations based on predefined settings and available system information.",
      },
      {
        type: "table",
        headers: ["Operating condition", "BESS action", "Purpose"],
        rows: [
          ["Surplus solar generation", "Charges", "Stores excess solar electricity for later use"],
          ["Off-peak electricity tariff", "Charges", "Stores electricity when grid rates are lower"],
          ["Peak electricity tariff", "Discharges", "Reduces dependence on expensive grid electricity"],
          ["Sudden demand increase", "Discharges", "Helps manage peak power demand"],
          ["Grid outage", "Discharges, if configured for backup", "Supplies connected loads during an interruption"],
        ],
      },
      {
        type: "p",
        html: 'For <a href="/applications/industrial">commercial and industrial facilities</a>, these operating strategies can help manage electricity costs, improve solar energy utilisation and support power continuity.',
      },
      { type: "h2", text: "What Happens When the Power Grid Fails?" },
      {
        type: "p",
        html: 'A battery energy storage system (BESS) can keep your power on during a grid outage, if it is designed and configured for backup. When the grid fails, the system detects it, disconnects from the grid and switches the connected loads to battery power. Unlike a <a href="/blog/battery-energy-storage-system-for-industries-in-india">diesel generator</a>, a battery has no engine to start, so the switch is fast. The exact speed depends on the PCS, switching equipment and site design.',
      },
      { type: "p", text: "How well it backs you up depends on a few things:" },
      {
        type: "ul",
        items: [
          "<strong>Stored energy:</strong> the battery needs enough charge",
          "<strong>PCS capability:</strong> it must support backup operation",
          "<strong>Islanding:</strong> the system must be able to run independently from the grid",
          "<strong>Load size:</strong> the battery and inverter must match the equipment",
          "<strong>Backup duration:</strong> stored energy and load decide how long the power lasts",
        ],
      },
      { type: "h2", text: "How Does Battery Degradation Affect BESS Cycle Life?" },
      {
        type: "p",
        text: "Like all rechargeable batteries, lithium-ion batteries gradually lose their ability to store energy over time. This process is known as battery degradation. Two important factors contribute to battery ageing:",
      },
      { type: "h3", text: "Cycle ageing" },
      {
        type: "p",
        text: "Cycle ageing occurs through repeated charging and discharging. The number of cycles a battery can complete depends on its chemistry, depth of discharge, charging rate, operating temperature and other conditions.",
      },
      { type: "h3", text: "Calendar ageing" },
      {
        type: "p",
        text: "Calendar ageing refers to the gradual reduction in battery performance over time, even when the battery is not being actively charged or discharged. Temperature and the battery's State of Charge can influence this process.",
      },
      { type: "h2", text: "How UnityESS Integrates Key Battery Storage Technologies" },
      {
        type: "p",
        html: 'A Battery Energy Storage System (BESS) combines multiple technologies to store electricity, manage power flow and ensure safe, reliable operation. <a href="/">UnityESS</a> integrates these technologies into a complete energy storage solution for <a href="/applications">commercial, industrial and utility-scale applications</a>.',
      },
      {
        type: "table",
        headers: ["Key Technology", "Role in a BESS"],
        rows: [
          ["Battery Cells", "Store electrical energy for later use"],
          ["Battery Management System (BMS)", "Monitors battery performance, health and safety"],
          ["Power Conversion System (PCS)", "Converts power between AC and DC"],
          ["Thermal Management", "Maintains optimal battery operating temperatures"],
          ["Energy Management System (EMS)", "Monitors and optimises energy usage and system operation"],
        ],
      },
      {
        type: "p",
        html: 'From cabinet-based <a href="/aura">UnityESS Aura</a> to liquid-cooled <a href="/aqua">UnityESS Aqua</a> and containerised <a href="/ultima">UnityESS Ultima</a>, the <a href="/products">UnityESS product range</a> offers integrated battery energy storage solutions for diverse capacity requirements across commercial, industrial and utility-scale applications. <a href="/contact">Contact our engineering team</a> to discuss your site requirements.',
      },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "h3", text: "How does a BESS work?" },
      {
        type: "p",
        text: "A BESS stores electrical energy in battery cells during charging and releases it during discharging. The PCS manages AC and DC power conversion, the BMS monitors battery conditions, and the EMS coordinates charging and discharging based on operating requirements.",
      },
      { type: "h3", text: "How does a BESS charge and discharge?" },
      {
        type: "p",
        text: "During charging, electricity from solar, the grid or another compatible source is converted into the appropriate DC form and stored in battery cells. During discharging, the stored DC energy is converted into AC electricity by the PCS for connected loads.",
      },
      { type: "h3", text: "What is the difference between BMS and EMS?" },
      {
        type: "p",
        text: "The BMS monitors and protects the battery by tracking parameters such as voltage, current, temperature and State of Charge. The EMS manages the overall operation of the energy storage system, including charging schedules, discharging decisions and energy utilisation.",
      },
      { type: "h3", text: "What is the role of a PCS in a BESS?" },
      {
        type: "p",
        text: "The PCS converts electrical power between AC and DC. It converts incoming AC power into DC during charging in AC-coupled systems and converts stored DC power into AC during discharging.",
      },
      { type: "h3", text: "Can a BESS charge directly from solar panels?" },
      {
        type: "p",
        text: "Yes. A BESS can store solar energy through an appropriately designed AC-coupled or DC-coupled configuration. The conversion equipment and system architecture determine how electricity flows from solar panels to the battery.",
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/blog/what-is-a-battery-energy-storage-system-bess">What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners</a>',
          '<a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura: A Commercial and Industrial Battery Storage System for Business Continuity</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers</a>',
          '<a href="/blog/bess-battery-management-system-in-bess">Inside the 3-Tier Battery Management System in BESS</a>',
        ],
      },
    ],
  },
  {
    slug: "what-is-a-battery-energy-storage-system-bess",
    title: "What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners",
    metaTitle: "What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners",
    metaDescription:
      "A battery energy storage system (BESS) stores electricity and releases it on demand. Learn what is inside one, how it compares with a UPS and diesel, and where it is used.",
    keyword: "battery energy storage system",
    secondaryKeywords: ["bess", "what is bess", "battery energy storage system guide"],
    category: "Industry Insights",
    date: "2026-11-25",
    dateLabel: "November 25, 2026",
    readTime: "6 min read",
    coverImage: "/assets/img/unityess-cabinets-on-site.webp",
    coverAlt: "UnityESS battery energy storage system cabinets installed on site",
    bannerImage: "/blogs/what-is-a-bess-banner.webp",
    bannerAlt: "What Is a Battery Energy Storage System (BESS)? A Complete Guide for Beginners — UnityESS blog banner",
    excerpt:
      "A battery energy storage system (BESS) is an integrated package of LFP cells, power electronics and software that stores electricity and releases it on demand. Learn what is inside, how it compares with a UPS and diesel, and where it is used.",
    ctaText: "Need help sizing a BESS for backup, solar storage or peak shaving?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    faqs: [
      {
        q: "What does BESS stand for?",
        a: "BESS stands for Battery Energy Storage System: a battery bank, power electronics, a battery management system and software, integrated to store electricity and release it on demand.",
      },
      {
        q: "Is a BESS the same as a generator?",
        a: "No. A generator makes electricity by burning fuel and needs time to start. NFPA 110's fastest class, Type 10, allows up to 10 seconds. A BESS releases stored electricity in milliseconds, with no fuel and no emissions at the point of use.",
      },
      {
        q: "Is a BESS the same as a UPS?",
        a: "No. A UPS bridges an outage for minutes, enough to ride out a blink or start a generator. A BESS stores hours of energy and also shaves peaks, cuts demand charges and shifts cheap power to expensive hours every day.",
      },
      {
        q: "What size BESS does my business need?",
        a: "It depends on your peak load, how many hours of backup you want, and whether the goal is backup, peak shaving or both. A site energy audit usually answers it in one visit.",
      },
      {
        q: "Is a BESS safe?",
        a: "A certified system is built to contain faults. LFP cells are more thermally stable than other lithium chemistries, and a BESS adds cell-level monitoring, detection and suppression. Ask for UL 9540 and UL 9540A documentation for any system you consider.",
      },
    ],
    body: [
      { type: "h2", text: "Quick answer" },
      {
        type: "p",
        html: 'A <a href="/">battery energy storage system</a> (BESS) is a packaged system of battery cells, power electronics and software that stores electricity when it is cheap or plentiful and releases it when it is needed. It can charge from solar, from the grid, or both, and discharge during a power cut, a tariff peak or a demand spike.',
      },
      { type: "p", text: "Key facts:" },
      {
        type: "ul",
        items: [
          "<strong>What it is:</strong> an integrated system, not a single battery.",
          "<strong>What it replaces or supports:</strong> diesel backup, and the peak-hour power a site buys from the grid.",
          '<strong>Who uses it:</strong> hotels, <a href="/applications/hospitals">hospitals</a>, <a href="/applications/data-centres">data centres</a>, <a href="/applications/industrial">factories</a> and <a href="/applications/utility-grid">utilities</a>.',
        ],
      },
      { type: "h2", text: "What Does BESS Mean?" },
      {
        type: "p",
        html: 'BESS stands for <a href="/">Battery Energy Storage System</a>. It is one integrated system: battery cells grouped into packs and racks, a power conversion system (PCS) that changes DC to AC and back, a battery management system (BMS) that watches every cell, and software that decides when to charge, hold and discharge. Take away any one of these and you have a box of cells, not a working BESS.',
      },
      { type: "h2", text: "What Is Inside a BESS?" },
      {
        type: "ul",
        items: [
          "<strong>Battery cells:</strong> Almost always lithium iron phosphate (LFP) at commercial and industrial scale, chosen for thermal stability and long cycle life.",
          "<strong>Battery management system (BMS):</strong> Monitors cell voltage, current, temperature and state of charge, and protects the pack from overcharge, overheating and imbalance.",
          "<strong>Power conversion system (PCS):</strong> The inverter and switching hardware that moves power between the battery, the solar array and the grid.",
          "<strong>Thermal management:</strong> Air cooling for smaller commercial units, liquid cooling for larger systems. Tighter temperature control extends cycle life, which matters in Indian summers.",
          "<strong>Fire safety:</strong> Temperature and smoke detection, aerosol suppression, and in some systems automatic flooding, built in at cell and system level.",
          "<strong>Energy management software:</strong> The dispatch logic that decides when to charge, hold or discharge.",
        ],
      },
      {
        type: "p",
        html: 'For a deeper look at charging, discharging and how these subsystems coordinate, see our guide on <a href="/blog/how-does-a-bess-work">how a BESS works</a>.',
      },
      { type: "h2", text: "BESS vs UPS vs diesel generator" },
      {
        type: "p",
        text: "Each one does a different job. A BESS is the only one of the three that also cuts your power bill every day.",
      },
      {
        type: "table",
        headers: ["Feature", "BESS", "UPS", "Diesel generator"],
        rows: [
          ["Main job", "Backup, peak shaving, solar storage", "Bridge a short outage", "Long backup"],
          ["Backup duration", "Hours, sized to the site", "Minutes", "As long as there is fuel"],
          ["Response to a grid cut", "Milliseconds", "Milliseconds", "Up to 10 seconds (NFPA 110 Type 10 limit)"],
          ["Fuel and local emissions", "None at the point of use", "None at the point of use", "Diesel, with emissions and noise"],
          ["Daily savings use", "Yes: peak shaving and tariff shifting", "No", "No"],
        ],
      },
      { type: "h2", text: "Why does BESS matter for Indian businesses?" },
      {
        type: "p",
        text: "Three pressures meet at once. Grid power is not guaranteed in every state at every hour, and an outage costs more than the electricity when it stops a line, spoils cold storage or interrupts a guest's stay. Diesel backup depends on fuel prices, storage and delivery. And demand charges, the part of a commercial bill set by a site's single highest load spike in a billing month, can be flattened by a battery that discharges the moment a spike starts.",
      },
      {
        type: "p",
        html: 'India is also building storage at scale. On November 4, 2026 the Union Cabinet approved a Rs 14,500 crore <a href="https://ornatesolar.com/blog/bess-viability-gap-funding-india-2026-14500-crore-scheme-explained" title="BESS VGF scheme India 2026 explained" target="_blank" rel="noopener noreferrer">viability gap funding scheme</a> for 92 GWh of grid-scale storage, including 30 GWh of BESS, with a mandatory domestic content requirement. CEA data shows 63,124.90 MW / 198,441.66 MWh of BESS projects at some stage of development, so most of the market is still ahead. These pipeline figures include projects in operation, under construction, awarded and at tender stage, not commissioned capacity alone.',
      },
      { type: "h2", text: "Where Is a BESS Used?" },
      {
        type: "ul",
        items: [
          '<strong>Commercial and Industrial:</strong> Hotels, <a href="/applications/hospitals">hospitals</a>, <a href="/applications/data-centres">data centres</a> and <a href="/applications/industrial">factories</a> using <a href="/aura" title="UnityESS Aura battery storage, 100-260 kWh">compact air-cooled battery energy storage system</a> cabinets sized to backup and peak-shaving needs.',
          '<strong>Heavy industrial and open access:</strong> Larger manufacturers, cement plants and campuses with high energy costs, usually on <a href="/aqua" title="UnityESS Aqua battery storage, 269 kWh to 3,000 kWh">liquid-cooled energy storage systems</a> in the megawatt-hour range.',
          '<strong>Utility-scale:</strong> <a href="/ultima" title="UnityESS Ultima utility-scale BESS, 3-6.25 MWh">Containerized energy storage systems feeding the grid</a> for frequency regulation, <a href="/applications/solar-hybrid">renewable integration</a> and peak shaving.',
        ],
      },
      {
        type: "p",
        html: 'UnityESS covers all of these under one <a href="/products">product family</a>:',
      },
      {
        type: "ul",
        items: [
          '<a href="/aura" title="UnityESS Aura battery storage, 100-260 kWh">Aura</a> (air-cooled, 100 to 260 kWh)',
          '<a href="/aqua" title="UnityESS Aqua battery storage, 269 kWh to 3,000 kWh">Aqua</a> (liquid-cooled, 269 kWh to 3,000 kWh)',
          '<a href="/ultima" title="UnityESS Ultima utility-scale BESS, 3-6.25 MWh">Ultima</a> (containerized, 3 to 6.25 MWh)',
        ],
      },
      { type: "h2", text: "What should you check before buying a BESS?" },
      {
        type: "ul",
        items: [
          "<strong>Safety certification.</strong> Ask for UL 9540 (system) and UL 9540A (thermal runaway propagation test) reports, and IEC 62619 for the cells.",
          "<strong>Cycle life and warranty.</strong> Ask for the test standard behind the cycle count, and what capacity the warranty guarantees at the end.",
          "<strong>Cooling method.</strong> Match air or liquid cooling to your site's load and ambient temperature.",
          '<strong>Local support.</strong> Ask who commissions, monitors and services the system after install. UnityESS builds every system through <a href="/how-it-works" title="How UnityESS battery systems are built, in five stages">five engineering stages</a>, from cell selection to commissioning.',
        ],
      },
      { type: "h2", text: "Related reading" },
      {
        type: "ul",
        items: [
          '<a href="/blog/why-bess-is-no-longer-optional-for-india">Why BESS is no longer optional for India’s renewable growth</a>',
          '<a href="/blog/battery-energy-storage-system-for-industries-in-india">Battery Energy Storage System for 20 Indian industries that need to quit diesel</a>',
          '<a href="/blog/how-does-a-bess-work">How Does a BESS Work? Charging, Discharging and the Technology Inside</a>',
          '<a href="/blog/pli-vs-vgf-scheme-for-battery-storage-india">PLI vs VGF: How India Pays for Battery Storage Growth</a>',
          '<a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua: Liquid-Cooled Battery Storage for India’s C&amp;I and Open Access</a>',
          '<a href="/blog/rajasthan-battery-energy-storage-policy">Rajasthan\'s Battery Storage Push: Policy, Incentives and What It Means for BESS Buyers</a>',
          '<a href="/blog/bess-cost-in-india">Battery Energy Storage System (BESS) Cost in India 2026: What Drives the Price</a>',
          '<a href="/blog/why-data-centers-need-bess">Why Data Centers in India Need to Adopt Battery Energy Storage System</a>',
          '<a href="/blog/bess-battery-management-system-in-bess">Inside the 3-Tier Battery Management System in BESS</a>',
        ],
      },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "h3", text: "What does BESS stand for?" },
      {
        type: "p",
        text: "BESS stands for Battery Energy Storage System: a battery bank, power electronics, a battery management system and software, integrated to store electricity and release it on demand.",
      },
      { type: "h3", text: "Is a BESS the same as a generator?" },
      {
        type: "p",
        text: "No. A generator makes electricity by burning fuel and needs time to start. NFPA 110's fastest class, Type 10, allows up to 10 seconds. A BESS releases stored electricity in milliseconds, with no fuel and no emissions at the point of use.",
      },
      { type: "h3", text: "Is a BESS the same as a UPS?" },
      {
        type: "p",
        text: "No. A UPS bridges an outage for minutes, enough to ride out a blink or start a generator. A BESS stores hours of energy and also shaves peaks, cuts demand charges and shifts cheap power to expensive hours every day.",
      },
      { type: "h3", text: "What size BESS does my business need?" },
      {
        type: "p",
        html: 'It depends on your peak load, how many hours of backup you want, and whether the goal is backup, peak shaving or both. A <a href="/contact" title="Talk to UnityESS about sizing a BESS">site energy audit</a> usually answers it in one visit.',
      },
      { type: "h3", text: "Is a BESS safe?" },
      {
        type: "p",
        text: "A certified system is built to contain faults. LFP cells are more thermally stable than other lithium chemistries, and a BESS adds cell-level monitoring, detection and suppression. Ask for UL 9540 and UL 9540A documentation for any system you consider.",
      },
      {
        type: "p",
        text: "Energy, when you need it.",
      },
    ],
  },
  {
    slug: "unityess-battery-energy-storage-solution-india-exhibitions",
    title: "Made in India UnityESS Battery Storage System Featured at Major Energy Exhibitions",
    metaTitle: "UnityESS BESS Expands Reach Across India's Energy Expos",
    metaDescription:
      "UnityESS, a Made in India Battery Energy Storage Solution by Ornate Solar, builds visibility at major Renewable Energy expos in India.",
    keyword: "UnityESS Battery Energy Storage Solution",
    category: "Company News",
    date: "2026-11-30",
    dateLabel: "November 30, 2026",
    readTime: "4 min read",
    coverImage: "/assets/img/unityess-container-and-cabinet-systems-on-site.webp",
    coverAlt: "Made in India UnityESS Battery Energy Storage System featured at major renewable energy exhibitions",
    excerpt:
      "UnityESS made its debut at REI 2025 and has since expanded its presence across India's premier renewable energy and energy storage exhibitions, demonstrating indigenous BESS capabilities.",
    ctaText: "Connect with our engineering team for your energy storage project.",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    body: [
      {
        type: "p",
        html: 'UnityESS made its official debut at REI 2025 and has since been showcased at other major renewable energy and energy storage exhibitions across India. Manufactured in India through a collaboration between <a href="https://ornatesolar.com/" target="_blank" rel="noopener noreferrer">Ornate Solar</a> and Inverted Energy, UnityESS represents a commitment to strengthening India\'s domestic <a href="/">battery energy storage</a> manufacturing capabilities. Learn more about our manufacturing footprint and joint venture background on our <a href="/about">About Us page</a>.',
      },
      {
        type: "h2",
        text: "UnityESS Across India's Leading Energy Exhibitions",
      },
      {
        type: "p",
        html: 'Over the past year, UnityESS has been showcased at leading industry platforms, connecting with solar developers, EPC professionals, businesses and energy storage stakeholders across different regions of India.',
      },
      {
        type: "p",
        html: 'The journey included its official launch at Renewable Energy India (REI) 2025, followed by appearances at Bharat Renewable Expo in Jaipur, RenewX Chennai, Uttar Pradesh Energy Expo in Lucknow, India Energy Storage Week in New Delhi, and REI 2026 in Greater Noida. Throughout these events, industry leaders explored how our modular BESS architecture provides scalable power continuity and peak management.',
      },
      {
        type: "h2",
        text: "Exhibition Journey at a Glance",
      },
      {
        type: "table",
        headers: ["Exhibition", "Location", "Dates", "Key Milestone"],
        rows: [
          [
            "REI 2025",
            "Greater Noida",
            "30 Oct – 1 Nov 2025",
            'Official launch of UnityESS and debut of the <a href="/aura">Aura</a> cabinet storage system',
          ],
          [
            "Bharat Renewable Expo 2026",
            "Jaipur",
            "16–18 Jan 2026",
            'Showcased the complete <a href="/products">UnityESS product range</a> (<a href="/aura">Aura</a>, <a href="/aqua">Aqua</a>, <a href="/ultima">Ultima</a>)',
          ],
          [
            "RenewX Chennai 2026",
            "Chennai",
            "27–29 Apr 2026",
            'Engaged with South India\'s renewable energy industry and commercial consumers',
          ],
          [
            "Uttar Pradesh Energy Expo 2026",
            "Lucknow",
            "7–9 May 2026",
            'Expanded regional market visibility for <a href="/applications/industrial">industrial BESS applications</a>',
          ],
          [
            "India Energy Storage Week 2026",
            "New Delhi",
            "8–10 Jul 2026",
            'Connected with the national energy storage ecosystem and grid planners',
          ],
          [
            "REI 2026",
            "Greater Noida",
            "22–24 Oct 2026",
            'Returned to the exhibition where UnityESS debuted with multi-site deployment milestones',
          ],
        ],
      },
      {
        type: "p",
        html: 'Across these exhibitions, our engineering and commercial teams engaged with visitors, renewable energy developers, EPC companies and potential customers interested in battery storage technologies. Discussions focused on product technology, <a href="/applications/industrial">commercial and industrial applications</a>, system capabilities and the growing role of <a href="/">battery energy storage systems</a> in <a href="/blog/why-bess-is-no-longer-optional-for-india">India\'s clean energy transition</a>.',
      },
      {
        type: "p",
        html: 'These interactions provided invaluable opportunities to understand real-world site requirements, build lasting industry relationships, and showcase the capabilities of an indigenously developed, intelligent energy storage solution managed by the <a href="/how-it-works">Unity EMS platform</a>.',
      },
      {
        type: "h2",
        text: "Driving India's Clean Energy Future",
      },
      {
        type: "p",
        html: 'From its debut at REI 2025 to its return in October 2026, UnityESS has continued to build industry visibility and connect with stakeholders shaping India\'s clean energy future. With operational installations across Rajasthan, Maharashtra, and Tamil Nadu, UnityESS continues to substantiate its ethos: <em>Proven Before Promised</em>.',
      },
      {
        type: "p",
        html: 'To explore how UnityESS can support your site with dependable energy storage, explore our <a href="/products">product range</a>, review our <a href="/projects">commissioned project deployments</a>, or <a href="/contact">reach out to our engineering team</a>.',
      },
    ],
  },
  {
    slug: "unityess-aura-commercial-industrial-battery-storage",
    title: "UnityESS Aura: A Commercial and Industrial Battery Storage System for Business Continuity",
    metaTitle: "UnityESS Aura: Commercial and Industrial Battery Storage System",
    metaDescription:
      "UnityESS Aura is a commercial and industrial battery storage system for factories, hospitals and cold storage, with sub-20ms switchover.",
    keyword: "commercial and industrial battery storage system",
    category: "Product Spotlight",
    date: "2026-11-24",
    dateLabel: "November 24, 2026",
    readTime: "6 min read",
    coverImage: "/assets/img/aura-4-261-kwh-bess.webp",
    coverAlt: "UnityESS Aura commercial and industrial battery storage system cabinet",
    bannerImage: "/blogs/unityess-aura-commercial-industrial-banner.webp",
    bannerAlt: "UnityESS Aura: A Commercial and Industrial Battery Energy Storage System — UnityESS blog banner",
    excerpt:
      "UnityESS Aura is a cabinet-based commercial and industrial battery energy storage system (100–260 kWh, 50–100 kW) with sub-20ms switchover, engineered for factories, hospitals, warehouses and cold storage across India.",
    ctaText: "Evaluating a commercial and industrial battery storage system for your business?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    body: [
      {
        type: "p",
        html: 'A commercial and industrial <a href="/">battery energy storage system</a> (BESS) helps businesses store electricity and use it when the grid supply is interrupted or when energy costs are higher. <a href="/aura">UnityESS Aura</a> is a cabinet-based commercial and industrial battery storage system designed for businesses in India. The published product range is 100–260 kWh, with 50–100 kW power options. It uses LFP battery technology, supports switchover in under 20 milliseconds and is designed for applications such as <a href="/applications/industrial">factories</a>, warehouses, <a href="/applications/hospitals">hospitals</a>, commercial buildings and <a href="/blog/battery-storage-for-ev-charging-in-india">EV charging infrastructure</a>.',
      },
      {
        type: "p",
        text: "For businesses assessing a diesel generator alternative, UnityESS Aura can support backup power, peak-load management and better use of solar energy. The right configuration depends on the facility's load profile, required backup duration and operating conditions.",
      },
      {
        type: "h2",
        text: "How Power Cuts Affect Businesses",
      },
      {
        type: "p",
        text: "A power interruption can affect production schedules, refrigeration, IT infrastructure and essential building services. In a factory, an unexpected outage may interrupt a production process. In a hospital, a dependable battery backup is essential for critical equipment. In a cold storage facility, maintaining temperature is essential to protect stored goods.",
      },
      {
        type: "p",
        html: 'Diesel generator sets are widely used for backup, but they involve fuel, regular maintenance, emissions and a start-up interval. A <a href="/products">battery energy storage system</a> offers another way to manage short interruptions and energy demand. Depending on system sizing and site requirements, it can reduce reliance on diesel generation and help businesses manage their electricity use more strategically.',
      },
      {
        type: "p",
        html: 'For an overview of how storage supports commercial and industrial consumers, read Ornate Solar’s guide to <a href="https://ornatesolar.com/blog/bess-for-ci-consumers-in-india-benefits-policies-use-cases" target="_blank" rel="noopener noreferrer">battery energy storage systems for C&amp;I consumers</a>, or explore our sector analysis on <a href="/blog/battery-energy-storage-system-for-industries-in-india">battery storage systems for 20 Indian industries</a>.',
      },
      {
        type: "h2",
        text: "What Is UnityESS Aura?",
      },
      {
        type: "p",
        html: '<a href="/aura">UnityESS Aura</a> is a commercial and industrial battery energy storage system designed for businesses that need backup power, peak-load support or renewable-energy integration. Ornate Solar and UnityESS list Aura in 100–260 kWh configurations, with power options ranging from 50 kW to 100 kW.',
      },
      {
        type: "p",
        text: "The system uses lithium iron phosphate (LFP) battery cells and an air-cooled, cabinet-based design. Its IP54-rated enclosure is intended for indoor and outdoor installation, subject to site and installation requirements. Multiple units can be considered where a facility's energy requirement exceeds the capacity of a single cabinet.",
      },
      {
        type: "p",
        html: 'Explore the <a href="/aura">UnityESS Aura product page</a> and download the <a href="/assets/datasheets/aura.pdf" target="_blank" rel="noopener noreferrer">UnityESS Aura datasheet</a> for the latest product specifications.',
      },
      {
        type: "image",
        src: "/assets/img/aura-4-261-kwh-bess.webp",
        alt: "UnityESS Aura commercial and industrial battery storage system cabinet",
        caption: "UnityESS Aura: Cabinet-based commercial and industrial battery energy storage system (100–260 kWh).",
      },
      {
        type: "h2",
        text: "UnityESS Aura: Key Features and Specifications",
      },
      {
        type: "table",
        headers: ["Parameter", "Published information"],
        rows: [
          ["Capacity range", "100–260 kWh"],
          ["Power range", "50–100 kW"],
          ["Battery chemistry", "Lithium iron phosphate (LFP)"],
          ["Cooling", "Air-cooled"],
          ["Enclosure protection", "IP54"],
          ["DC round-trip efficiency", "94%"],
          ["Switchover", "Under 20 milliseconds"],
          ["Cycle life", "8,000 cycles"],
        ],
      },
      {
        type: "p",
        html: '<em>Note: Product configurations and technical values can change. Confirm the applicable model, AC output, backup duration, efficiency measurement, cycle-life conditions, certifications and operating limits against the latest approved <a href="/assets/datasheets/aura.pdf" target="_blank" rel="noopener noreferrer">Aura datasheet</a> before final publication or system selection.</em>',
      },
      {
        type: "h2",
        text: "How UnityESS Aura Manages Energy",
      },
      {
        type: "p",
        text: "A BESS is more than a battery cabinet. A complete installation brings together battery cells, a battery management system (BMS), power conversion equipment, thermal management, protection systems and energy management controls. These components work together to charge, store and discharge energy in line with the site’s operating requirements.",
      },
      {
        type: "p",
        html: 'UnityESS uses its energy management platform, <a href="/how-it-works">Unity EMS</a>, to monitor system performance and manage charging and discharging strategies. Depending on the project design, the system can be configured to support peak-load management, backup power and the integration of on-site solar generation.',
      },
      {
        type: "p",
        html: 'Learn more about the wider <a href="/products">UnityESS battery energy storage portfolio</a> and how its systems are positioned for different project scales.',
      },
      {
        type: "h2",
        text: "How UnityESS Aura Helps Businesses",
      },
      {
        type: "h3",
        text: "1. Backup power during grid interruptions",
      },
      {
        type: "p",
        text: "UnityESS publishes a switchover time of under 20 milliseconds for Aura. This fast transfer can help support sensitive electrical loads when the grid supply fails. The actual outcome depends on system configuration, connected equipment, protection settings and the load being supported.",
      },
      {
        type: "h3",
        text: "2. Peak-load management",
      },
      {
        type: "p",
        text: "A battery storage system can charge when electricity is available and discharge during selected high-demand periods. This can help a business manage peak demand, subject to its tariff structure, load profile, battery capacity and dispatch strategy.",
      },
      {
        type: "h3",
        text: "3. Reduced dependence on diesel generation",
      },
      {
        type: "p",
        text: "By supplying energy from stored electricity during suitable operating periods, UnityESS Aura can reduce generator runtime. Whether it can replace a diesel generator for a particular facility depends on the required power, backup duration, critical-load profile and site-specific design. It should not be assumed to replace every generator application without an engineering assessment.",
      },
      {
        type: "h3",
        text: "4. Better use of on-site solar power",
      },
      {
        type: "p",
        html: 'When designed to work with a solar installation, battery storage can retain surplus solar energy for use later, including periods when solar generation is low. This can increase the usefulness of on-site renewable electricity and help align energy supply with a facility’s demand. For related information, explore our guides to <a href="/applications/solar-hybrid">solar hybrid BESS applications</a> and Ornate Solar’s <a href="https://ornatesolar.com/blog/bess-for-ci-consumers-in-india-benefits-policies-use-cases" target="_blank" rel="noopener noreferrer">commercial and industrial BESS applications guide</a>.',
      },
      {
        type: "h2",
        text: "Where Can Businesses Use UnityESS Aura?",
      },
      {
        type: "p",
        text: "UnityESS Aura is positioned for commercial and industrial facilities with defined backup, energy-management or solar-integration requirements. Potential applications include:",
      },
      {
        type: "ul",
        items: [
          'Factories and manufacturing units that need a <a href="/applications/industrial">BESS for factories</a> to support production loads.',
          'Warehouses and commercial buildings seeking backup and peak-demand management.',
          'Hospitals and healthcare facilities that need <a href="/applications/hospitals">battery backup for hospitals</a> with critical electrical loads.',
          'Data centres and server facilities that require carefully engineered <a href="/applications/data-centres">power continuity for data centres</a>.',
          'Hotels and large commercial facilities with variable demand.',
          'EV charging stations that need support for <a href="/blog/battery-storage-for-ev-charging-in-india">charging loads and peak management</a>.',
          'Cold storage facilities where refrigeration continuity is important, subject to load and backup-duration assessment.',
        ],
      },
      {
        type: "p",
        html: 'See the complete <a href="/applications">UnityESS applications overview</a> for more information about energy storage system use cases.',
      },
      {
        type: "h2",
        text: "How to Choose the Right UnityESS System",
      },
      {
        type: "p",
        text: "Not every facility has the same power requirement. A site assessment should consider the connected load in kW, the energy required in kWh, the duration of backup, the nature of critical loads, the electricity tariff, available solar generation and the space available for installation.",
      },
      {
        type: "p",
        html: 'UnityESS Aura is intended for commercial-scale applications. For larger industrial storage requirements, businesses can also review <a href="/aqua">UnityESS Aqua</a>, while <a href="/ultima">UnityESS Ultima</a> is positioned for utility-scale projects. The most suitable system should be selected through an engineering assessment rather than capacity alone.',
      },
      {
        type: "p",
        html: 'Compare the <a href="/aqua">UnityESS Aqua</a> and <a href="/ultima">UnityESS Ultima</a> product ranges on our <a href="/products">products overview page</a>, or read our <a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua liquid-cooled storage guide</a>.',
      },
      {
        type: "h2",
        text: "Why Choose Ornate Solar and UnityESS?",
      },
      {
        type: "p",
        html: 'UnityESS is the battery energy storage brand developed by <a href="https://ornatesolar.com/" target="_blank" rel="noopener noreferrer">Ornate Solar</a> and Inverted Energy. Ornate Solar’s portfolio covers battery energy storage solutions for commercial, industrial and utility-scale applications. The company’s BESS offering is supported by product engineering, project assessment and system-level integration. Learn more about our background on the <a href="/about">About Us page</a>.',
      },
      {
        type: "p",
        html: 'To understand the broader company and its energy solutions, visit <a href="https://ornatesolar.com/" target="_blank" rel="noopener noreferrer">Ornate Solar</a> or read about <a href="/projects">UnityESS project deployments</a>, including our <a href="/blog/why-bess-is-no-longer-optional-for-india">Rajasthan multi-site storage projects</a>.',
      },
      {
        type: "h2",
        text: "Frequently Asked Questions",
      },
      {
        type: "h3",
        text: "What is the UnityESS Aura battery storage system?",
      },
      {
        type: "p",
        html: '<a href="/aura">UnityESS Aura</a> is a commercial and industrial battery energy storage system (BESS) designed to provide backup power, support peak-load management and enable better use of stored or solar energy.',
      },
      {
        type: "h3",
        text: "What is the capacity of UnityESS Aura?",
      },
      {
        type: "p",
        html: 'UnityESS Aura is available in 100 kWh – 260 kWh configurations. Confirm the current available model and configuration with the <a href="/contact">UnityESS team</a>.',
      },
      {
        type: "h3",
        text: "How much power can UnityESS Aura deliver?",
      },
      {
        type: "p",
        html: 'The published <a href="/aura">UnityESS Aura product page</a> lists a power range of 50 kW to 100 kW. The applicable output depends on the selected configuration.',
      },
      {
        type: "h3",
        text: "How quickly does UnityESS Aura switch over during a power cut?",
      },
      {
        type: "p",
        text: "UnityESS publishes a switchover time of under 20 milliseconds for Aura. Actual performance should be checked against the approved system design and connected-load requirements.",
      },
      {
        type: "h3",
        text: "Can UnityESS Aura reduce the use of diesel generators?",
      },
      {
        type: "p",
        text: "Yes. It can supply stored energy during suitable operating periods and may reduce generator runtime. Full replacement depends on the facility’s load, required backup duration and system design.",
      },
      {
        type: "h2",
        text: "Find the Right Battery Storage System for Your Business",
      },
      {
        type: "p",
        text: "Power reliability and energy costs affect every part of a commercial or industrial operation. UnityESS Aura brings together LFP battery storage, a cabinet-based design and fast switchover to support businesses looking to strengthen backup arrangements and manage energy use.",
      },
      {
        type: "p",
        html: 'Share your facility’s load profile, required backup duration and operating details with the UnityESS team to assess the right configuration. <a href="/aura">Explore UnityESS Aura</a>, read <a href="/blog/why-data-centers-need-bess">why Indian data centers are adopting BESS</a>, or <a href="/contact">request a consultation</a>.',
      },
    ],
  },
  {
    slug: "why-bess-is-no-longer-optional-for-india",
    title: "Why BESS Is No Longer Optional for India’s Renewable Energy Growth",
    metaTitle: "BESS in India: Solving Renewable Curtailment Challenges",
    metaDescription:
      "BESS in India is essential to manage solar curtailment, balance demand-supply gaps, and improve grid stability as renewable capacity rapidly grows.",
    keyword: "bess in india",
    category: "Industry Insights",
    date: "2026-09-18",
    dateLabel: "September 18, 2026",
    readTime: "5 min read",
    coverImage: "/assets/img/solar-field-at-dusk-in-rajasthan.webp",
    coverAlt: "Solar field at dusk in Rajasthan",
    bannerImage: "/blogs/why-bess-is-no-longer-optional-banner.webp",
    bannerAlt: "Why BESS Is No Longer Optional for India — UnityESS blog banner",
    excerpt:
      "Rajasthan curtailed 11.5 GW of renewable energy in Q1 2026 alone — a grid flexibility problem, not a generation one. Here's why storage, not transmission, is the only scalable fix.",
    ctaText: "Setting up solar with BESS in Rajasthan?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    body: [
      { type: "p", text: "Rajasthan has long been India’s renewable powerhouse, driven by large scale solar installations across regions like Bhadla Solar Park and Jaisalmer. However, in 2026, the challenge is no longer about adding capacity, it is about effectively integrating that capacity into the grid." },
      { type: "p", text: "This is where BESS in India is becoming increasingly critical, not just for the state, but as a model for India." },
      { type: "p", text: "BESS in Rajasthan is no longer optional, it is a blueprint for why storage is essential for India’s renewable energy future." },

      { type: "h2", text: "Rajasthan’s Curtailment Crisis: A Warning Signal" },
      { type: "p", text: "Between January and March 2026, renewable energy curtailment in Rajasthan reached a staggering 11.5 GW cumulatively. What’s more alarming is how sharply the situation escalated:" },
      { type: "ul", items: [
        "Jan–Feb 2026: ~3.2 GW curtailed",
        "March 2026 alone: 8.3 GW curtailed",
        "Peak solar hours (10:30 AM – 2:30 PM): Curtailment reached 30% to 80%",
      ]},
      { type: "image", src: "/blogs/rajasthan-renewable-curtailment-crisis.webp", alt: "Rajasthan Renewable Energy Curtailment Q1 2026 — 11.5 GW curtailed cumulatively, with a 2.6x spike in March", caption: "Source: Blog data — unityess.ai" },
      { type: "p", text: "This directly impacted nearly 34 GW of operational solar capacity, leaving developers unable to dispatch power during peak generation windows." },
      { type: "p", text: "Even more concerning, certain projects reportedly faced near 100% curtailment during midday under T-GNA provisions, especially in March 2026." },
      { type: "image", src: "/blogs/rajasthan-renewable-curtailment-data-march-2026.webp", alt: "Rajasthan renewable energy curtailment in March 2026, solar and wind, day by day", caption: "Source: RRVPNL, Mercom India Research" },
      { type: "p", text: "This is not a generation problem. It’s a grid flexibility problem." },
      { type: "p", text: "This is not a Rajasthan only issue, it is an early indicator of what other renewable heavy states in India will face." },
      { type: "p", text: "States like Gujarat, Tamil Nadu, and Karnataka are already moving in the same direction in terms of renewable penetration." },

      { type: "h2", text: "What’s Causing This Massive Curtailment?" },
      { type: "p", text: "The current situation is the result of multiple overlapping constraints:" },

      { type: "h3", text: "1. Transmission Congestion" },
      { type: "p", text: "Despite the commissioning of high-capacity corridors, evacuation infrastructure is under pressure:" },
      { type: "ul", items: [
        "Grid planners have flagged ~60 GW of renewable connectivity facing structural constraints",
        "Even recently commissioned lines are operating near saturation during peak hours",
      ]},
      { type: "p", text: "This reflects a lag between generation growth and transmission readiness." },

      { type: "h3", text: "2. Demand-Supply Timing Mismatch" },
      { type: "p", text: "Solar generation in Rajasthan peaks sharply during midday, while demand typically rises in the evening." },
      { type: "ul", items: [
        "Peak solar output: late morning to early afternoon",
        "Peak demand: evening hours",
      ]},
      { type: "p", text: "This mismatch results in excess daytime generation, which the grid is unable to absorb." },
      { type: "image", src: "/blogs/solar-demand-supply-mismatch-india.webp", alt: "The daily timing mismatch between solar generation and grid demand — solar peaks midday, demand peaks in the evening", caption: "Solar peaks midday; demand peaks in the evening — BESS bridges this gap." },

      { type: "h3", text: "3. Thermal Generation Inflexibility" },
      { type: "p", text: "Coal-based plants continue to operate due to technical and contractual constraints:" },
      { type: "ul", items: [
        "Minimum stable load: ~55–70%",
        "Limited ramp-down capability",
      ]},
      { type: "p", text: "As a result, even though renewable energy has “must-run” status, thermal generation is not reduced proportionately, leading to renewable curtailment." },

      { type: "h3", text: "4. Grid Stability and Voltage Issues" },
      { type: "p", text: "High solar injection during low demand periods contributes to:" },
      { type: "ul", items: [
        "Voltage rise",
        "Reactive power imbalances",
        "Frequency management challenges",
      ]},
      { type: "p", text: "To maintain grid stability, operators are forced to limit renewable dispatch." },

      { type: "h2", text: "Economic Impact: Curtailment Is Now a Financial Risk" },
      { type: "p", text: "Curtailment is directly affecting project economics:" },
      { type: "ul", items: [
        "Estimated losses exceed ₹250 crore for ~4 GW curtailed capacity since March 2025",
        "Reduced revenue realization during peak generation hours",
        "Increased debt servicing pressure, particularly for smaller developers",
      ]},
      { type: "p", text: "Industry stakeholders have warned that continued curtailment could:" },
      { type: "ul", items: [
        "Delay future investments",
        "Increase financing costs",
        "Slow progress toward India’s 500 GW renewable energy target",
      ]},

      { type: "h2", text: "Rajasthan’s Shift Toward Storage Integration" },
      { type: "p", text: "Recognizing the urgency, the deployment of BESS in Rajasthan is accelerating." },
      { type: "p", text: "Key developments:" },
      { type: "ul", items: [
        "Target: ~6,000 MWh BESS capacity by September 2026",
        "Draft regulatory framework (2025): storage requirement for high-capacity captive renewable projects",
        "Provision for ~20% excess energy storage integration",
      ]},
      { type: "p", text: "These developments indicate a clear policy and market shift toward storage-backed renewable systems." },

      { type: "h2", text: "Why Transmission Expansion Alone Is Not Enough" },
      { type: "p", text: "While transmission upgrades are critical, they cannot fully resolve curtailment." },
      { type: "ul", items: [
        "Transmission moves energy—but does not shift it across time",
        "Solar generation remains concentrated in daytime hours",
        "Demand patterns remain unchanged",
      ]},
      { type: "p", text: "Even with expanded transmission, midday surplus will persist without storage." },
      { type: "p", text: "This is why: transmission solves capacity constraints. BESS solves temporal imbalance." },

      { type: "h2", text: "The Strategic Shift: From Capacity Addition to Energy Optimization" },
      { type: "p", text: "India’s renewable journey is entering a new phase, with Rajasthan leading the transition:" },
      { type: "ul", items: [
        "Phase 1 — Capacity expansion",
        "Phase 2 — Grid stabilization",
        "Phase 3 (current) — Storage integration",
      ]},
      { type: "p", text: "With approximately 34 GW already operational in Rajasthan, further solar additions without storage will increase curtailment, not efficiency. The same trajectory applies to India as a whole." },

      { type: "h2", text: "Why BESS Is the Only Scalable Solution" },
      { type: "p", html: '<a href="https://unityess.ai/">Battery Energy Storage Systems</a> directly address the root cause of curtailment: timing mismatch between generation and demand.' },
      { type: "p", text: "What BESS solves:" },
      { type: "ul", items: [
        "Stores excess solar energy during midday",
        "Releases power during evening peak demand",
        "Reduces dependence on inflexible thermal plants",
        "Stabilizes voltage and grid frequency",
        "Improves transmission utilization (from ~8 hours to ~16 hours)",
      ]},
      { type: "image", src: "/blogs/india-renewable-energy-policy-shift.webp", alt: "BESS doubles transmission utilization — from 8 hours a day without storage to 16 hours a day with storage", caption: "Storage shifts solar generation to cover evening demand — filling the idle hours." },

      { type: "h2", text: "What Happens Next?" },
      { type: "p", text: "The next phase of India’s energy transition will depend on how quickly storage is deployed." },
      { type: "p", text: "Rajasthan’s experience will serve as a real world benchmark for:" },
      { type: "ul", items: [
        "Policy decisions",
        "Grid planning",
        "Investment strategies",
      ]},
      { type: "p", text: "But one thing is already clear: without BESS in Rajasthan, the state’s renewable growth will slow. Also without BESS adoption across India, the country’s energy transition will face the same ceiling." },

      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Rajasthan’s renewable sector is at an inflection point. The state has successfully built one of the largest solar ecosystems in the world—but grid limitations are now holding it back." },
      { type: "p", html: '<a href="https://unityess.ai/">Battery Energy Storage Systems</a> are no longer optional because they:' },
      { type: "ul", items: [
        "Protect developer revenues",
        "Improve grid efficiency",
        "Enable higher renewable penetration",
        "Future-proof India’s energy transition",
      ]},
      { type: "p", text: "The situation unfolding in Rajasthan reflects a broader national reality. India is now transitioning from renewable capacity expansion to grid optimization." },

      { type: "h2", text: "About UnityESS" },
      { type: "p", html: '<a href="https://unityess.ai/">UnityESS</a> is a next generation energy storage system in India, developed by <a href="https://ornatesolar.com/">Ornate Solar</a> in collaboration with Inverted Energy. It is designed to deliver reliable, intelligent, and scalable energy storage solutions for modern power needs.' },
      { type: "p", text: "By combining solar expertise with advanced battery technology, UnityESS provides a complete solution that ensures energy reliability, cost optimization, and energy independence." },
      { type: "p", text: "From commercial and industrial applications to utility scale and residential use, UnityESS enables smarter energy usage through intelligent management and robust design." },
      { type: "p", text: "If you are looking for a reliable energy storage solution, call us at 1800 2026 252 to discuss your options." },
    ],
  },
  {
    slug: "battery-storage-for-ev-charging-in-india",
    title: "Battery Storage for EV Charging in India: How It Works, Benefits, Applications and Case Study",
    metaTitle: "Battery storage for EV charging in India | UnityESS",
    metaDescription:
      "UnityESS enables battery storage for EV charging in India with scalable BESS solutions. Improve fast charging performance, reduce costs, and build reliable EV charging infrastructure.",
    keyword: "battery storage for ev charging",
    category: "Industry Insights",
    date: "2026-09-07",
    dateLabel: "September 7, 2026",
    readTime: "6 min read",
    coverImage: "/assets/img/unityess-storage-system-at-an-ev-charging-site.webp",
    coverAlt: "UnityESS battery energy storage cabinet at an EV charging site",
    bannerImage: "/blogs/battery-storage-for-ev-charging-banner.webp",
    bannerAlt: "Battery Storage for EV Charging in India — UnityESS blog banner",
    excerpt:
      "India's EV charging bottleneck isn't charger availability — it's grid capacity. Here's how battery storage decouples charging demand from real-time grid limitations, with a live 125 kW / 261 kWh case study.",
    ctaText: "Talk to our engineering team about a BESS-integrated EV charging deployment.",
    ctaLabel: "Contact Engineering",
    ctaHref: "/contact",
    body: [
      { type: "p", text: "India’s electric mobility transition is accelerating, but the biggest barrier to scalable EV charging infrastructure is not charger availability but power delivery efficiency and grid limitations." },
      { type: "p", text: "Most EV charging stations, especially fast charging hubs, face a structural constraint. The electrical grid cannot consistently support sudden high load charging demand without expensive upgrades or stability risks." },
      { type: "p", html: 'This is where battery storage for EV charging in India is becoming a critical infrastructure layer. Instead of relying only on real time grid supply, charging stations are now integrating <a href="https://unityess.ai/">Battery Energy Storage Systems</a> to store energy and deploy it dynamically based on demand.' },
      { type: "p", html: '<a href="https://unityess.ai/">UnityESS</a> is designed for this shift, offering scalable intelligent energy storage systems that enable reliable, cost efficient and high-performance EV charging infrastructure across India.' },

      { type: "h2", text: "The Core Challenge in EV Charging Infrastructure" },
      { type: "p", text: "At a surface level, EV charging appears simple. Install chargers, connect grid power, and operate. However, real world deployment quickly reveals structural limitations that directly affect scalability and profitability." },
      { type: "p", text: "Charging stations face three recurring challenges:" },
      { type: "ul", items: [
        "High peak demand charges that increase operating costs significantly",
        "Limited support for multiple fast chargers operating simultaneously",
        "Grid instability in high demand or semi urban locations",
      ]},
      { type: "p", text: "These challenges are amplified in fast charging networks where power demand spikes sharply over short durations. Without energy buffering, every charging session directly impacts the grid, making expansion both expensive and complex." },
      { type: "p", text: "This is why battery storage for EV charging in India is no longer an optional enhancement but a core infrastructure requirement." },

      { type: "h2", text: "How Energy Storage Redefines EV Charging Networks" },
      { type: "p", html: 'An <a href="https://ornatesolar.com/unity-ess">energy storage system</a> transforms how EV charging stations interact with the grid. Instead of drawing high power instantly during peak charging, energy is stored in advance and deployed dynamically based on demand conditions.' },
      { type: "p", text: "This creates a more controlled and predictable energy system where charging demand is decoupled from real time grid limitations." },
      { type: "p", text: "In practical terms, the system works in a structured cycle:" },
      { type: "ul", items: [
        "Energy is stored during low demand or lower tariff periods",
        "Energy is discharged during peak EV charging activity",
        "Grid stress is reduced while station output remains stable",
      ]},
      { type: "p", text: "This model is particularly important for India, where EV adoption is accelerating faster than grid expansion timelines." },

      { type: "h2", text: "How UnityESS Enables Scalable Charging Infrastructure" },
      { type: "p", html: '<a href="https://unityess.ai/">UnityESS</a> is built as a commercial grade energy storage platform designed specifically for high load environments like EV charging stations. It focuses on continuous optimization rather than simple backup power.' },
      { type: "p", text: "The system delivers value through three core capabilities:" },
      { type: "ul", items: [
        "Peak demand optimization, where stored energy reduces grid dependency during high load periods, directly lowering electricity costs.",
        "Fast charging enablement, where high power DC chargers can operate without requiring immediate grid upgrades, accelerating infrastructure deployment.",
        "Load balancing intelligence, where energy flow is dynamically distributed between grid input, storage, and charging demand for maximum efficiency.",
      ]},
      { type: "p", text: "Together, these capabilities allow operators to design charging stations that are not restricted by local grid capacity." },

      { type: "h2", text: "Key Applications of UnityESS in the EV Charging Ecosystem" },
      { type: "p", text: "The role of battery storage for EV charging in India varies depending on deployment type, and UnityESS is designed to support multiple infrastructure models." },
      { type: "ul", items: [
        "Highway EV charging stations — uninterrupted high-power availability is the requirement. UnityESS ensures multiple fast chargers can operate simultaneously without dependency on grid expansion along highway corridors.",
        "Urban commercial EV charging stations — cost efficiency becomes the priority. Energy storage helps reduce peak electricity tariffs while optimizing limited installation space in malls, parking hubs, and business districts.",
        "Fleet charging depots — predictability is essential. UnityESS supports scheduled charging cycles for electric buses and logistics fleets, enabling operators to manage energy costs more effectively across large vehicle volumes.",
        "Renewable-integrated EV charging stations — particularly solar-supported systems, where UnityESS stores excess generated energy and deploys it during peak demand periods, improving both sustainability and cost efficiency.",
      ]},

      { type: "h2", text: "Case Study: Proven Before Promised" },
      { type: "p", text: "Our 125 kW, 261 kWh BESS-integrated EV charging system is our first and currently only completed EV charging deployment — giving us a real-world example of how battery energy storage can enhance EV charging reliability and energy management." },
      { type: "p", text: "The system delivers peak shaving and load balancing in both on-grid and off-grid conditions. Under normal grid conditions, it operates in grid-following mode. During a grid outage, it switches to grid-forming mode, enabling the EV chargers to continue operating independently without interrupting the charging session." },
      { type: "p", text: "This live deployment demonstrates what Proven Before Promised means: technology that moves beyond theory and delivers real-world performance where it matters." },
      { type: "image", src: "/assets/img/blog-ev-charging-bess-case-study-coimbatore.webp", alt: "125 kW / 261 kWh BESS-integrated EV charging installation, live in the field", caption: "The 125 kW / 261 kWh BESS-integrated EV charging installation described above, live in the field." },

      { type: "h2", text: "Commercial Advantages for Charging Operators" },
      { type: "p", text: "From a business perspective, EV charging infrastructure is ultimately a margin driven model where profitability depends on controlling energy cost and maximizing utilization." },
      { type: "p", html: '<a href="https://unityess.ai/blog/unityess-energy-storage-system-india">UnityESS</a> supports operators in improving commercial performance through:' },
      { type: "ul", items: [
        "Reduction in peak demand charges and operational electricity costs",
        "Improved charger uptime and utilization rates",
        "Reduced dependency on expensive grid upgrades",
        "Faster deployment of high-capacity charging stations",
        "Better long-term return on infrastructure investment",
      ]},
      { type: "p", text: "These advantages directly improve revenue per charging location and enable faster scaling of charging networks in competitive markets." },

      { type: "h2", text: "The Future of EV Charging in India" },
      { type: "p", text: "India is moving toward a hybrid energy infrastructure model where grid power, energy storage, and renewable energy systems work together. In this structure, the grid provides baseline supply, energy storage manages demand fluctuations, and renewable energy supports long term sustainability goals." },
      { type: "p", text: "Within this evolving model, battery storage for EV charging in India becomes the central scaling layer that enables infrastructure expansion without proportional grid dependency." },
      { type: "p", text: "UnityESS is aligned with this transition by offering modular, intelligent storage systems designed for real world operating conditions where demand variability and infrastructure limitations coexist." },

      { type: "h2", text: "Conclusion" },
      { type: "p", text: "The evolution of EV charging infrastructure in India is no longer defined only by the number of charging stations being deployed, but by the intelligence and efficiency of the energy systems powering them." },
      { type: "p", text: "Without energy storage, charging networks face rising operational costs, grid dependency constraints, and limited scalability. With battery storage for EV charging in India, operators gain control over cost structure, energy flow, and infrastructure expansion." },
      { type: "p", html: '<a href="https://unityess.ai/">UnityESS</a> enables this transition through intelligent, scalable, and commercially optimized energy storage solutions designed specifically for EV charging applications.' },
      { type: "p", text: "The future of EV charging stations in India will be shaped not just by charging hardware, but by the energy intelligence systems that make large scale deployment viable." },

      { type: "h2", text: "About UnityESS" },
      { type: "p", html: '<a href="https://unityess.ai/">UnityESS</a> is a next generation energy storage system in India, developed by <a href="https://ornatesolar.com/">Ornate Solar</a> in collaboration with Inverted Energy. It is designed to deliver reliable, intelligent, and scalable energy storage solutions for modern power needs.' },
      { type: "p", text: "By combining solar expertise with advanced battery technology, UnityESS provides a complete solution that ensures energy reliability, cost optimization, and energy independence." },
      { type: "p", text: "From commercial and industrial applications to utility scale and residential use, UnityESS enables smarter energy usage through intelligent management and robust design." },
      { type: "p", text: "If you are looking for a reliable energy storage solution, call us at 1800 2026 252 to discuss your options." },
    ],
  },
  {
    slug: "battery-energy-storage-system-for-industries-in-india",
    title: "Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel",
    metaTitle: "Battery Energy Storage System for Industries in India",
    metaDescription: "See why a battery energy storage system beats diesel generators for Indian industries: lower cost, instant backup, and the top 20 sectors to switch first.",
    keyword: "battery energy storage system for industries",
    category: "Industry Insights",
    date: "2026-11-21",
    dateLabel: "November 21, 2026",
    readTime: "8 min read",
    coverImage: "/assets/img/solar-energy-for-manufacturing-plants.webp",
    coverAlt: "Battery energy storage supporting an industrial manufacturing facility",
    bannerImage: "/blogs/bess-for-20-indian-industries-banner.webp",
    bannerAlt: "Battery Energy Storage System for 20 Indian Industries That Need to Quit Diesel — UnityESS blog banner",
    excerpt: "Diesel generators still power industrial backup across India, but battery storage can switch in milliseconds, reduce fuel costs and emissions, and support peak shaving. Here are 20 sectors where BESS can make a difference.",
    ctaText: "Looking to replace diesel backup at your site?",
    ctaLabel: "Talk to Our BESS Experts",
    ctaHref: "/contact",
    body: [
      {
        type: "p",
        html: 'A <a href="/">Battery Energy Storage System</a> (BESS) stores electricity in rechargeable batteries and discharges it on demand, in milliseconds, to run equipment or back up a site during an outage. For Indian industries still relying on diesel generators, BESS runs at a lower cost per unit, switches in instantly instead of in 30 seconds, produces zero on-site emissions, and is now the component India’s power policy is actively steering new industrial and renewable capacity toward. The rest of this guide covers how BESS works, why diesel still dominates industrial backup power in India, a direct comparison between the two technologies, where BESS adoption pays off fastest, and how to choose the right system from the <a href="/products">UnityESS product range</a> for your site.',
      },
      {
        type: "h2",
        text: "What is a Battery Energy Storage System (BESS)?",
      },
      {
        type: "p",
        html: 'A <a href="/applications/industrial">battery energy storage system for industries</a> is a modular bank of batteries, typically lithium iron phosphate (LFP) cells, paired with an inverter and a battery management system (BMS) that controls charging and discharging. It charges from the grid, from on-site solar, or both, and discharges that stored power back into a facility\'s load, either instantly during a grid outage or on a schedule to shift consumption away from expensive peak-tariff hours.',
      },
      {
        type: "p",
        html: 'For industrial and commercial (<a href="/applications">C&amp;I</a>) sites, a BESS does more than back up the grid. It is used for peak shaving (discharging during high-tariff windows to cut demand charges), open-access optimisation (storing power bought at lower rates for use later), <a href="/applications/solar-hybrid">renewable integration</a> (storing solar generated during the day for use at night), and power quality correction (riding through voltage dips and brownouts that would otherwise damage sensitive equipment). This is the shift the Indian Energy Storage Alliance (IESA) and Customized Energy Solutions describe as a move "from backup-centric to application-driven energy storage solution". Learn how intelligent energy management makes this possible on our <a href="/how-it-works">How We Work (Unity EMS)</a> page.',
      },
      {
        type: "h2",
        text: "Why diesel generators still dominate industrial backup power in India",
      },
      {
        type: "p",
        text: "India's diesel generator market is valued at roughly USD 1.33 billion in 2026 and is projected to cross USD 1.88 billion by 2031, growing faster than the global average. That is not a market in decline. It reflects how many Indian industries still pay for power twice: once to the grid, once to diesel, because grid supply alone cannot be trusted to stay on.",
      },
      {
        type: "p",
        html: 'CSTEP\'s 2025 study <em>Switch on, Smoke off</em> counted 14.7 lakh diesel generator (DG) sets above 5 kVA operating in India, with a combined capacity of over 2.7 lakh MVA, and named them a major hyperlocal source of PM2.5 pollution across cities including Bengaluru, Mumbai and Patna. The telecom sector alone burns through an estimated 2.5 to 3.2 billion litres of diesel a year keeping towers on during outages, an application where compact cabinet systems like <a href="/aura">UnityESS Aura</a> can eliminate diesel dependence entirely.',
      },
      {
        type: "p",
        html: 'Diesel generators run at roughly ₹30-35 per unit on a fuel-led cost basis, with 38-42% efficiency and a 30 second response time, and that cost is rising: diesel is subsidised and imported, which exposes industrial users to currency and fiscal-policy swings on top of global oil prices. A mid-size <a href="/applications/hospitals">hospital in Delhi NCR</a>, for comparison, reports monthly diesel bills of ₹6-8 lakh just to keep critical equipment running through outages.',
      },
      {
        type: "h2",
        text: "BESS vs diesel generator: why BESS is better than diesel generators",
      },
      {
        type: "table",
        headers: ["Parameter", "Diesel generator", "Battery Energy Storage System (BESS)"],
        rows: [
          [
            "Switchover / response time",
            "30 seconds to start and stabilize",
            "Sub-20ms switchover (under 10–20 milliseconds), no warm-up",
          ],
          [
            "Running cost",
            "~₹30-35 per unit, fuel-led and exposed to diesel price swings",
            "Charged from grid or solar; no per-run fuel cost, and cost falls further during off-peak or solar hours",
          ],
          [
            "Efficiency",
            "38-42% fuel-to-power efficiency",
            "No combustion losses; round-trip efficiency is set by the battery and inverter, not fuel",
          ],
          [
            "Emissions & air quality",
            "A recognised hyperlocal source of PM2.5 and CO2 across Indian cities",
            "Zero on-site combustion emissions",
          ],
          [
            "Noise & site footprint",
            "Requires acoustic enclosures and CPCB noise compliance; flagged in NGT pollution cases",
            "Silent operation; deployments are already replacing noisy DG backup in hospitality and healthcare sites",
          ],
          [
            "Regulatory direction",
            "Every new DG set must meet CPCB IV+ emission norms since 1 July 2023",
            "Aligned with the Ministry of Power's mandate to build storage into new solar and industrial capacity",
          ],
          [
            "Best suited for",
            "Rare, extended outages lasting beyond a battery's designed backup window",
            "Daily outages, peak-tariff shifting, voltage dips and the everyday reliability gap diesel was never built to solve efficiently",
          ],
        ],
      },
      {
        type: "h2",
        text: "Benefits of adopting BESS for industries in India",
      },
      {
        type: "ul",
        items: [
          "<strong>Lower cost of backup power.</strong> No fuel purchase, transport or storage, and no exposure to diesel price volatility or subsidy changes.",
          "<strong>Instant, reliable switchover.</strong> A sub-20ms transition protects sensitive equipment, from ventilators to PLC-controlled machinery, that a diesel generator's 30 second start-up cannot.",
          "<strong>Lower regulatory and compliance risk.</strong> No CPCB emission-norm filings, acoustic enclosures or NGT exposure tied to DG set pollution.",
          "<strong>Revenue and savings beyond backup.</strong> Peak shaving and open-access optimisation let a BESS cut demand charges and electricity bills even on days with no outage, unlike a diesel generator that only costs money when it runs.",
          '<strong>Built for India\'s policy direction.</strong> The Ministry of Power now mandates storage in new solar capacity, and the Central Electricity Authority has built standalone BESS into its resource-adequacy planning through 2035-36. Read more in our analysis on <a href="/blog/why-bess-is-no-longer-optional-for-india">why BESS is no longer optional for India</a>.',
          '<strong>Scales with the business.</strong> Modular systems size from a single commercial site to a utility-scale, grid-adjacent installation across our <a href="/products">Aura, Aqua, and Ultima product lines</a> without changing the underlying technology.',
        ],
      },
      {
        type: "h2",
        text: "20 Indian industries where BESS adoption makes the most sense",
      },
      {
        type: "table",
        headers: ["#", "Industry", "The diesel pain point", "UnityESS fit"],
        rows: [
          [
            "1",
            "Telecom towers",
            "Still 35-40% of India's ~824,000 towers lean on diesel; DoT's green-tower target is 50% renewable by 2027",
            '<a href="/aura">Aura</a>',
          ],
          [
            "2",
            '<a href="/applications/data-centres">Data centres</a>',
            'DG sets remain "indispensable" for uptime across India\'s ~271 live facilities; IESA projects 6.7-14.2 GWh of BESS demand here by 2032',
            '<a href="/aqua">Aqua</a> / <a href="/ultima">Ultima</a>',
          ],
          [
            "3",
            '<a href="/applications/hospitals">Hospitals & healthcare</a>',
            "Mid-size Delhi NCR hospitals report ₹6-8 lakh monthly diesel bills",
            '<a href="/aura">Aura</a>',
          ],
          [
            "4",
            "Cold storage & cold chain",
            "Diesel can run up to 30% of cold-chain operating cost",
            '<a href="/aqua">Aqua</a>',
          ],
          [
            "5",
            '<a href="/applications/industrial">Textile manufacturing</a> (Surat, Tiruppur, Coimbatore, Ludhiana)',
            "Continuous spinning, weaving and dyeing lines list heavy diesel backup as a direct cost pressure on margins",
            '<a href="/aqua">Aqua</a> / <a href="/aura">Aura</a>',
          ],
          [
            "6",
            '<a href="/applications/industrial">Pharma & chemicals plants</a>',
            "CIP cycles and batch processes can't tolerate outages; pharma and biotech saw the slowest power restoration of any sector surveyed",
            '<a href="/aqua">Aqua</a>',
          ],
          [
            "7",
            '<a href="/applications/industrial">Auto & auto-component manufacturing</a>',
            "Industrial demand charges now exceed ₹450/kVA in Maharashtra, Gujarat and Tamil Nadu",
            '<a href="/aqua">Aqua</a> / <a href="/ultima">Ultima</a>',
          ],
          [
            "8",
            '<a href="/blog/battery-storage-for-ev-charging-in-india">EV charging infrastructure</a>',
            "CEA estimates 47 GW / 237 GWh of BESS will be needed to serve EV charging demand by 2032",
            '<a href="/aqua">Aqua</a>',
          ],
          [
            "9",
            "IT parks, commercial real estate & malls",
            "Cummins India names commercial real estate among the earliest BESS-adopter segments it sees in the country",
            '<a href="/aura">Aura</a>',
          ],
          [
            "10",
            "Hospitality: hotels, resorts, banquet halls",
            "Bengaluru's Uru Brewpark cut nearly 1,000 litres of diesel after its first BESS-as-a-service deployment",
            '<a href="/aura">Aura</a>',
          ],
          [
            "11",
            "Construction sites",
            "Highways, airports, metro corridors and industrial-corridor builds create sustained temporary-power demand gensets fill by default",
            '<a href="/aura">Aura</a> / <a href="/aqua">Aqua</a>',
          ],
          [
            "12",
            '<a href="/applications/utility-grid">Mining & quarrying</a>',
            'Remote sites "far from urban centres" depend on gensets for operational continuity',
            '<a href="/aqua">Aqua</a> / <a href="/ultima">Ultima</a>',
          ],
          [
            "13",
            '<a href="/applications/utility-grid">Ports & shipping / logistics hubs</a>',
            "A 250 MW / 500 MWh BESS project broke ground in Tamil Nadu in October 2026, the grid-scale template captive port power will mirror",
            '<a href="/ultima">Ultima</a>',
          ],
          [
            "14",
            '<a href="/applications/utility-grid">Railways & metro corridors</a>',
            "Named alongside highways and airports as a sustained driver of backup-power demand",
            '<a href="/ultima">Ultima</a>',
          ],
          [
            "15",
            "Airports",
            "Same infrastructure wave: large, grid-adjacent sites where reliable power during and after construction is non-negotiable",
            '<a href="/aqua">Aqua</a> / <a href="/ultima">Ultima</a>',
          ],
          [
            "16",
            '<a href="/applications/industrial">Cement, steel & other heavy process industries</a>',
            "The same ₹450/kVA-plus demand charges hitting auto plants apply here; CEA's planning already treats standalone BESS as core infrastructure through 2035-36",
            '<a href="/ultima">Ultima</a>',
          ],
          [
            "17",
            '<a href="/applications/industrial">Food processing & FMCG plants</a>',
            "Refrigeration and continuous-process lines carry the same spoilage and CIP-cycle exposure as cold chain",
            '<a href="/aqua">Aqua</a>',
          ],
          [
            "18",
            "Warehousing & 3PL logistics parks",
            "Warehouses and logistics hubs are combining on-site generation with grid supply to cut single-source dependence",
            '<a href="/aqua">Aqua</a>',
          ],
          [
            "19",
            "BFSI: bank branches, ATMs & data-processing centres",
            "Part of the sector-wide shift IESA documents from backup-only diesel to application-driven storage",
            '<a href="/aura">Aura</a>',
          ],
          [
            "20",
            '<a href="/applications/agriculture">Agriculture: irrigation pumpsets & rural agri-processing</a>',
            "Solar-plus-storage cold rooms are already cutting post-harvest spoilage for smallholders in Andhra Pradesh",
            '<a href="/aura">Aura</a>',
          ],
        ],
      },
      {
        type: "h2",
        text: "What global BESS leaders are already proving",
      },
      {
        type: "p",
        html: 'India is not pioneering this shift. It is catching up to one. Global battery storage installations crossed 100 GW for the first time in 2025, up 40% year-on-year and eleven times 2021 levels. The diesel-replacement case specifically is already playing out abroad at scale, with large battery installations providing backup and bridging power at <a href="/applications/data-centres">data centres</a> in place of diesel generators.',
      },
      {
        type: "p",
        html: 'Most of that global capacity, however, is built overseas and imported into India, which is exactly the gap UnityESS is built to close. Its cells and systems come out of a <a href="/about">6-acre manufacturing facility in Ghiloth, Rajasthan</a>, backed by nine years of battery and O&M data across three factories. <em>Proven Before Promised</em> is not a slogan here. It is the difference between importing a system once and buying one from a supplier who commissioned it, monitors it, and will still be answering the phone in year seven.',
      },
      {
        type: "p",
        html: 'India’s own numbers are moving fast. India allocated 10.4 GW of standalone BESS capacity in 2025. India’s <a href="/applications">commercial and industrial (C&amp;I) energy-storage market</a> specifically is projected to grow roughly 30-fold by 2032 as adoption shifts from backup-only deployment to application-driven storage.',
      },
      {
        type: "h2",
        text: "Policy signals making BESS the default in Indian industry",
      },
      {
        type: "p",
        html: 'The Central Electricity Authority puts India\'s total storage requirement at 888 GWh by 2035-36, including 321 GWh of battery storage, to meet rising demand and integrate renewable power reliably. The Ministry of Power now mandates battery energy storage systems in new <a href="/applications/solar-hybrid">solar and renewable energy projects</a>, making BESS a default component of renewable capacity rather than an optional add-on.',
      },
      {
        type: "p",
        text: "None of this makes diesel disappear overnight, and it shouldn't. A battery sized for two hours of backup cannot ride through a two-day outage, and diesel still has a role in rare, extended events. But for the everyday job diesel generators actually do — daily outages, peak-tariff windows, voltage dips, brownouts — that job now belongs to a system that switches in under 10–20 milliseconds, needs no fuel run, and gets smarter with every cycle.",
      },
      {
        type: "h2",
        text: "Which UnityESS BESS fits your industry?",
      },
      {
        type: "p",
        html: '<strong>Three systems. One family.</strong> Compare our full <a href="/products">UnityESS product range</a> to find the right configuration for your facility:',
      },
      {
        type: "p",
        html: '• <a href="/aura">UnityESS Aura</a> suits commercial and industrial sites that need 100–260 kWh of air-cooled backup: <a href="/applications/hospitals">hospitals</a>, telecom towers, malls, hospitality. Read our detailed <a href="/blog/unityess-aura-commercial-industrial-battery-storage">UnityESS Aura product spotlight</a> for complete specifications.<br/>• <a href="/aqua">UnityESS Aqua</a> suits industrial and open-access consumers running 269 kWh to 3,000 kWh, liquid-cooled for continuous duty: cold chain, textiles, pharma, <a href="/applications/data-centres">data centres</a> (<a href="/blog/why-data-centers-need-bess">see why Indian data centers need BESS</a>), <a href="/blog/battery-storage-for-ev-charging-in-india">EV charging</a>. See our <a href="/blog/unityess-aqua-liquid-cooled-battery-storage-system">UnityESS Aqua liquid-cooled BESS guide</a> for voltage tiers and <a href="/blog/bess-cost-in-india">2026 BESS cost drivers in India</a>.<br/>• <a href="/ultima">UnityESS Ultima</a> suits the utility-scale load, 3–6.25 MWh per container, built for ports, railways, mining and <a href="/applications/utility-grid">grid-adjacent heavy industry</a>.',
      },
      {
        type: "p",
        html: '<strong>Proven before promised:</strong> UnityESS has already deployed 35 MWh at Phalodi, 4.5 MWh at Bikaner and 3.34 MWh in Maharashtra, with a 261 kWh BESS-integrated EV charging site live in Coimbatore. Explore our completed installations on our <a href="/projects">Projects page</a> and read our <a href="/blog/battery-storage-for-ev-charging-in-india">Coimbatore EV charging case study</a>.',
      },
      {
        type: "h2",
        text: "About UnityESS",
      },
      {
        type: "p",
        html: '<a href="/">UnityESS</a> is a next-generation battery energy storage system in India, developed by <a href="https://ornatesolar.com/" target="_blank" rel="noopener noreferrer">Ornate Solar</a> in collaboration with Inverted Energy. Learn more on our <a href="/about">About Us page</a>.',
      },
      {
        type: "p",
        text: "By combining solar expertise with advanced battery technology, UnityESS provides energy reliability, cost optimisation, and energy independence for commercial, industrial, utility-scale, and residential applications.",
      },
      {
        type: "p",
        html: 'From <a href="/applications/industrial">commercial and industrial applications</a> to <a href="/applications/utility-grid">utility scale</a> and residential use, UnityESS enables smarter energy usage through intelligent management and robust design.',
      },
      {
        type: "p",
        html: 'To discuss an energy storage solution for your site, <a href="/contact">contact our engineering team</a> or call us at <strong>1800 2026 252</strong>.',
      },
    ],
  },
];

const ABOUT_UNITYESS_BLOCKS = [
  { type: "h2", text: "About UnityESS" },
  {
    type: "p",
    html: '<a href="/">UnityESS</a> is a next generation energy storage system in India, developed by <a href="https://ornatesolar.com/" target="_blank" rel="noopener noreferrer">Ornate Solar</a> in collaboration with Inverted Energy. It is designed to deliver reliable, intelligent, and scalable energy storage solutions for modern power needs.',
  },
  {
    type: "p",
    text: "By combining solar expertise with advanced battery technology, UnityESS provides a complete solution that ensures energy reliability, cost optimization, and energy independence.",
  },
  {
    type: "p",
    text: "From commercial and industrial applications to utility scale and residential use, UnityESS enables smarter energy usage through intelligent management and robust design.",
  },
  {
    type: "p",
    text: "If you are looking for a reliable energy storage solution, call us at 1800 2026 252 to discuss your options.",
  },
];

const DEFAULT_SIDEBAR_ADS = [
  {
    src: "/blogs/aura-blog.webp",
    alt: "Unity Aura — air cooled, commercial & industrial, 100 kWh to 260 kWh",
    href: "/aura",
  },
  {
    src: "/blogs/aqua-blog.webp",
    alt: "Unity Aqua — liquid cooled, open access & industrial, 269 kWh to 3000 kWh",
    href: "/aqua",
  },
  {
    src: "/blogs/ultima-blog.webp",
    alt: "Unity Ultima — containerised, utility scale, 3 MWh to 6.25 MWh",
    href: "/ultima",
  },
  {
    src: "/blogs/unityess-terra-family-sidebar-banner.webp",
    alt: "UnityESS Terra — Three systems, one family, 2.6 to 48 kW",
    href: "/terra",
  },
  {
    src: "/blogs/unityess-terra-mini-sidebar-banner.webp",
    alt: "UnityESS Terra Mini — Hybrid plug-and-play single-phase, 0.6–2.4 kW inverter, 2.64–7.92 kWh",
    href: "/terra",
  },
  {
    src: "/blogs/unityess-terra-plus-pro-sidebar-banner.webp",
    alt: "UnityESS Terra Plus & Pro — Hybrid plug-and-play single-phase, 3–10 kW inverter, 10.24 kWh",
    href: "/terra",
  },
  {
    src: "/blogs/unityess-terra-max-sidebar-banner.webp",
    alt: "UnityESS Terra Max — Hybrid plug-and-play single-phase, 5–10 kW inverter, 15.36 kWh",
    href: "/terra",
  },
];

function withPostDefaults(post) {
  const hasAbout = post.body?.some(
    (block) => block.type === "h2" && /^about unityess$/i.test(block.text || "")
  );
  return {
    ...post,
    sidebarAds: post.sidebarAds?.length ? post.sidebarAds : DEFAULT_SIDEBAR_ADS,
    body: hasAbout ? post.body : [...post.body, ...ABOUT_UNITYESS_BLOCKS],
  };
}

const blogPosts = rawBlogPosts.map(withPostDefaults);

export default blogPosts;

export function getAllPosts() {
  return [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
