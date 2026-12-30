(function () {
  var AIRPORTS = {
  "pvd": {
    "code": "PVD",
    "url": "https://flyri.com/",
    "kicker": "COMMERCIAL SERVICE · WARWICK, RI",
    "title": "Rhode Island T. F. Green International Airport (PVD)",
    "summary": "Accessible traveler portal featuring semantic flight tables, keyboard-safe disclosure menus, screen-reader-friendly terminal alerts, and HTML-first parking & procurement access.",
    "alert": "Operational Notice: All terminals, covered garages, and ADA shuttle routes operating normally.",
    "caption": "PVD Sample Flight & Traveler Status Board (Remediated Semantic Table)",
    "headers": [
      "Flight / ID",
      "Carrier",
      "Origin / Destination",
      "Scheduled",
      "Status"
    ],
    "rows": [
      {
        "id": "B6 1427",
        "col2": "JetBlue",
        "col3": "Orlando (MCO)",
        "col4": "1:15 PM EST",
        "status": "On Time"
      },
      {
        "id": "WN 2841",
        "col2": "Southwest",
        "col3": "Baltimore (BWI)",
        "col4": "1:40 PM EST",
        "status": "Boarding"
      },
      {
        "id": "DL 5012",
        "col2": "Delta",
        "col3": "Atlanta (ATL)",
        "col4": "2:05 PM EST",
        "status": "On Time"
      },
      {
        "id": "AA 4619",
        "col2": "American",
        "col3": "Charlotte (CLT)",
        "col4": "2:30 PM EST",
        "status": "On Time"
      },
      {
        "id": "MX 814",
        "col2": "Breeze",
        "col3": "Charleston (CHS)",
        "col4": "3:10 PM EST",
        "status": "Notice"
      }
    ],
    "cards": [
      {
        "title": "Accessible Parking & Shuttles",
        "body": "Garage A, B, and C ADA spaces with step-free elevators and accessible shuttle tracking."
      },
      {
        "title": "OpenGov Procurement Portal",
        "body": "Titled iframe integration with direct keyboard links and HTML solicitation summaries."
      },
      {
        "title": "Updated Accessibility Statement",
        "body": "Replaces 2021 overlay language with verified WCAG 2.1 Level AA conformance & feedback desk."
      }
    ]
  },
  "bid": {
    "code": "BID",
    "url": "https://flyblockislandairport.com/",
    "kicker": "GENERAL AVIATION · NEW SHOREHAM, RI",
    "title": "Block Island State Airport (BID)",
    "summary": "Remediated coastal general aviation template for island commuters, charter pilots, and residents with accessible runway, FBO, and seasonal air-taxi schedules.",
    "alert": "Island Notice: Runway 10/28 open; seasonal coastal fog advisories posted in plain-text HTML.",
    "caption": "BID Runway, Commuter & Facility Status (Remediated Semantic Table)",
    "headers": [
      "Service ID",
      "Category",
      "Details",
      "Hours",
      "Status"
    ],
    "rows": [
      {
        "id": "BID-RWY",
        "col2": "Runway 10/28",
        "col3": "2,501 ft Asphalt · MIRL",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "BID-AIR",
        "col2": "New England Airlines",
        "col3": "Westerly (WST) Commuter",
        "col4": "Daily Flights",
        "status": "Boarding"
      },
      {
        "id": "BID-FBO",
        "col2": "Terminal & Tie-Downs",
        "col3": "Accessible Restrooms & Lounge",
        "col4": "7:00 AM – 7:00 PM",
        "status": "On Time"
      },
      {
        "id": "BID-NOTAM",
        "col2": "Noise Abatement",
        "col3": "HTML + PDF/UA Pilot Guide",
        "col4": "Current",
        "status": "Notice"
      }
    ],
    "cards": [
      {
        "title": "Shared Header Link Fix",
        "body": "Resolves the 2 baseline link-name violations found across all 5 GA WordPress shells."
      },
      {
        "title": "Accessible Island Advisories",
        "body": "Replaces image-only weather/taxi flyers with screen-reader-ready HTML tables."
      },
      {
        "title": "Mobile-First Traveler View",
        "body": "Zero horizontal scroll at 390px for ferry-to-air passengers on mobile devices."
      }
    ]
  },
  "uuu": {
    "code": "UUU",
    "url": "https://flynewportairport.com/",
    "kicker": "GENERAL AVIATION · MIDDLETOWN, RI",
    "title": "Newport State Airport (UUU)",
    "summary": "Accessible Aquidneck Island aviation portal with remediated pilot forms, noise management guidance, and bi-monthly RIAC GA public meeting agendas.",
    "alert": "Community Notice: Next RIAC GA Strategic Business Plan public briefing posted with captioned recording.",
    "caption": "UUU Facilities & Pilot Services (Remediated Semantic Table)",
    "headers": [
      "Service ID",
      "Category",
      "Details",
      "Hours",
      "Status"
    ],
    "rows": [
      {
        "id": "UUU-RWY",
        "col2": "Runways 4/22 & 16/34",
        "col3": "2,999 ft / 2,623 ft Asphalt",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "UUU-FBO",
        "col2": "Newport Jet Center",
        "col3": "Fuel, Hangars & ADA Entry",
        "col4": "7:00 AM – 8:00 PM",
        "status": "On Time"
      },
      {
        "id": "UUU-NOISE",
        "col2": "Quiet Flying Program",
        "col3": "Accessible Map + Text Guide",
        "col4": "Active",
        "status": "Notice"
      },
      {
        "id": "UUU-MTG",
        "col2": "GA Public Meetings",
        "col3": "Tagged PDF/UA + HTML Minutes",
        "col4": "Bi-Monthly",
        "status": "Boarding"
      }
    ],
    "cards": [
      {
        "title": "Accessible Pilot Forms",
        "body": "Tie-down and hangar inquiry forms refactored with explicit labels and error summaries."
      },
      {
        "title": "Semantic Navigation",
        "body": "Keyboard-traversable menus with visible focus rings and zero ARIA role conflicts."
      },
      {
        "title": "Document Archive Link",
        "body": "Separates current 2026–2027 notices from historical master plan archives."
      }
    ]
  },
  "sfz": {
    "code": "SFZ",
    "url": "https://flynorthcentralairport.com/",
    "kicker": "GENERAL AVIATION · SMITHFIELD, RI",
    "title": "North Central State Airport (SFZ)",
    "summary": "Remediated portal for northern Rhode Island flight schools, business aviation, and corporate tenants with clean accessible directories.",
    "alert": "Facility Notice: Runway 5/23 open; accessible tenant directory updated in structured HTML.",
    "caption": "SFZ Operations & Tenant Directory (Remediated Semantic Table)",
    "headers": [
      "Service ID",
      "Category",
      "Details",
      "Hours",
      "Status"
    ],
    "rows": [
      {
        "id": "SFZ-RWY",
        "col2": "Runway 5/23",
        "col3": "5,000 ft Asphalt · ILS",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "SFZ-EDU",
        "col2": "Flight Training",
        "col3": "Certified Schools Directory",
        "col4": "8:00 AM – 6:00 PM",
        "status": "On Time"
      },
      {
        "id": "SFZ-FBO",
        "col2": "North Central FBO",
        "col3": "100LL / Jet A & Lounge",
        "col4": "7:00 AM – 7:00 PM",
        "status": "Boarding"
      },
      {
        "id": "SFZ-ENV",
        "col2": "Environmental Notices",
        "col3": "PDF/UA + Plain-Text Summary",
        "col4": "2026–2027",
        "status": "Notice"
      }
    ],
    "cards": [
      {
        "title": "Template Parity",
        "body": "Inherits 100% of global WordPress/Elementor header, footer, and contrast fixes automatically."
      },
      {
        "title": "Screen-Reader Tables",
        "body": "Tenant and runway tables use explicit column and row headers for NVDA/VoiceOver clarity."
      },
      {
        "title": "Accessible Contact Flow",
        "body": "Accessible mailto/phone links with clear discernible names and focus styling."
      }
    ]
  },
  "oqu": {
    "code": "OQU",
    "url": "https://flyquonsetairport.com/",
    "kicker": "JOINT CIVIL-MILITARY · NORTH KINGSTOWN, RI",
    "title": "Quonset State Airport (OQU)",
    "summary": "Accessible operations portal supporting Quonset Business Park commerce, corporate aviation, and Rhode Island Air National Guard public notices.",
    "alert": "Public Notice: Runway 16/34 operational; Quonset Air Show & public advisories published HTML-first.",
    "caption": "OQU Commercial & Joint-Use Services (Remediated Semantic Table)",
    "headers": [
      "Service ID",
      "Category",
      "Details",
      "Hours",
      "Status"
    ],
    "rows": [
      {
        "id": "OQU-RWY",
        "col2": "Runway 16/34",
        "col3": "7,504 ft Asphalt · Towered",
        "col4": "Tower 7AM–11PM",
        "status": "On Time"
      },
      {
        "id": "OQU-BIZ",
        "col2": "Quonset Business Park",
        "col3": "Cargo & Corporate Access",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "OQU-TWR",
        "col2": "ATC Advisories",
        "col3": "Accessible Text Briefings",
        "col4": "Active",
        "status": "Boarding"
      },
      {
        "id": "OQU-PLAN",
        "col2": "Master Plan Archive",
        "col3": "28 CFR § 35.201 Archive",
        "col4": "Historical",
        "status": "Notice"
      }
    ],
    "cards": [
      {
        "title": "Accessible Public Notices",
        "body": "Replaces scanned PDF announcements with structured HTML + tagged PDF/UA downloads."
      },
      {
        "title": "High-Contrast Aviation UI",
        "body": "All text meets or exceeds 4.5:1 WCAG 2.1 AA contrast across desktop and mobile."
      },
      {
        "title": "Auditable VPAT Evidence",
        "body": "Automated axe-core CI checks + manual screen-reader verification logged per template."
      }
    ]
  },
  "wst": {
    "code": "WST",
    "url": "https://flywesterlyairport.com/",
    "kicker": "GENERAL AVIATION · WESTERLY, RI",
    "title": "Westerly State Airport (WST)",
    "summary": "Remediated South County airport portal serving Block Island commuter flights, seasonal travelers, and local general aviation.",
    "alert": "Commuter Notice: Daily Block Island flights operating; ADA terminal parking adjacent to main entrance.",
    "caption": "WST Commuter & Airport Operations (Remediated Semantic Table)",
    "headers": [
      "Service ID",
      "Category",
      "Details",
      "Hours",
      "Status"
    ],
    "rows": [
      {
        "id": "WST-BID",
        "col2": "Block Island Shuttle",
        "col3": "12-Min Direct Air Service",
        "col4": "Hourly Departures",
        "status": "Boarding"
      },
      {
        "id": "WST-RWY",
        "col2": "Runways 7/25 & 14/32",
        "col3": "4,010 ft / 3,960 ft Asphalt",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "WST-PKG",
        "col2": "ADA Passenger Parking",
        "col3": "Step-Free Terminal Access",
        "col4": "24 Hours",
        "status": "On Time"
      },
      {
        "id": "WST-DOC",
        "col2": "GA Strategic Plan",
        "col3": "Tagged PDF/UA + HTML",
        "col4": "Current",
        "status": "Notice"
      }
    ],
    "cards": [
      {
        "title": "Zero Empty Links",
        "body": "Fixes the 2 missing accessible link names verified in the Dec 22 baseline audit."
      },
      {
        "title": "Keyboard-Safe Schedules",
        "body": "Commuter flight info readable via Tab/Arrow keys without mouse-only hover traps."
      },
      {
        "title": "Consistent 6-Site System",
        "body": "Unified accessible WordPress child theme streamlines ongoing RIAC maintenance."
      }
    ]
  }
};
  var FINDINGS = [
  {
    "wcag": "WCAG 2.1 Level A — SC 4.1.2 Name, Role, Value (Critical)",
    "title": "Elementor / SmartMenus Primary Navigation Disclosure",
    "selector": "flyri.com • #sm-179796862728402-1 (5 nodes)",
    "impact": "Live audit of flyri.com found 5 primary navigation items applying aria-expanded=\"false\" and aria-controls to <a> elements lacking href or button roles. Screen readers cannot reliably operate or announce submenu state.",
    "before": "<a aria-expanded=\"false\"\n   class=\"elementor-item menu-link has-submenu\"\n   data-ast-aria-sync=\"true\"\n   id=\"sm-179796862728402-1\"\n   aria-haspopup=\"true\"\n   aria-controls=\"sm-179796862728402-2\">\n  Passengers\n</a>",
    "after": "<button type=\"button\"\n        class=\"riac-nav-trigger\"\n        aria-expanded=\"false\"\n        aria-controls=\"submenu-passengers\">\n  Passengers\n</button>\n<ul id=\"submenu-passengers\" class=\"riac-submenu\" hidden>\n  <li><a href=\"/passengers/parking/\">Parking</a></li>\n  <li><a href=\"/passengers/airlines/\">Airlines</a></li>\n</ul>",
    "verify": "Passes axe-core aria-allowed-attr (0 violations) and verified via keyboard Tab/Enter/Escape + NVDA/VoiceOver submenu state announcements."
  },
  {
    "wcag": "WCAG 2.1 Level A — SC 2.4.4 & 4.1.2 Link Purpose (Serious)",
    "title": "Empty Header & Footer Anchor Links Across All 6 Websites",
    "selector": "All 6 RIAC domains • .elementor-widget-container > a (12 nodes)",
    "impact": "Every single RIAC airport website (PVD, BID, UUU, SFZ, OQU, WST) failed link-name on 2 shared Elementor template links containing only background icons or unlabeled images, leaving screen-reader users hearing only \"link\".",
    "before": "<div class=\"elementor-widget-container\">\n  <a href=\"https://flyri.com\">\n    <span class=\"site-logo-bg\"></span>\n  </a>\n</div>",
    "after": "<div class=\"elementor-widget-container\">\n  <a href=\"https://flyri.com/\"\n     aria-label=\"Rhode Island T. F. Green International Airport Home\">\n    <img src=\"riac-logo.svg\" alt=\"\" aria-hidden=\"true\" />\n  </a>\n</div>",
    "verify": "One shared Elementor header/footer template fix eliminates 12 verified link-name violations simultaneously across all six airport domains."
  },
  {
    "wcag": "WCAG 2.1 Level A — SC 1.3.1 Info & Relationships (Critical)",
    "title": "Swiper Carousel ARIA Required Children Conflict",
    "selector": "flyri.com • .swiper.elementor-loop-container[role=\"list\"]",
    "impact": "On flyri.com, the Elementor Swiper carousel applies role=\"list\" to the outer container while injecting non-listitem live-region children (div[aria-live], span[aria-atomic]), breaking assistive-technology list navigation.",
    "before": "<div class=\"swiper elementor-loop-container offset-right\"\n     role=\"list\" dir=\"ltr\">\n  <div class=\"swiper-wrapper\">...</div>\n  <span class=\"swiper-notification\"\n        aria-live=\"assertive\" aria-atomic=\"true\"></span>\n</div>",
    "after": "<section class=\"riac-carousel\"\n         aria-roledescription=\"carousel\"\n         aria-label=\"Eat and Shop at PVD\">\n  <div class=\"carousel-controls\">\n    <button type=\"button\" aria-label=\"Previous slide\">Prev</button>\n    <button type=\"button\" aria-label=\"Next slide\">Next</button>\n  </div>\n  <ul class=\"carousel-track\">\n    <li class=\"carousel-slide\">...</li>\n  </ul>\n</section>",
    "verify": "Eliminates aria-required-children Critical failure and restores clean keyboard prev/next control without unexpected focus jumps."
  },
  {
    "wcag": "WCAG 2.1 Level A — SC 4.1.2 & 1.4.1 (Serious)",
    "title": "OpenGov Procurement Iframe & Color-Only Body Links",
    "selector": "flyri.com/riac/procurement/ • iframe & body links (3 nodes)",
    "impact": "On RIAC's live Procurement page, the embedded OpenGov solicitation table iframe lacks an accessible title attribute, and inline body links rely solely on color without underlines or 3:1 contrast distinction.",
    "before": "<iframe src=\"https://procurement.opengov.com/portal/embed/pvdairport/project-list\">\n</iframe>\n<p>Please see our <a style=\"text-decoration:none;color:#2b7ab8\" href=\"#\">\n  help file here</a>.</p>",
    "after": "<iframe\n  title=\"RIAC OpenGov Active Solicitations List\"\n  src=\"https://procurement.opengov.com/portal/embed/pvdairport/project-list\">\n</iframe>\n<p>Review the <a class=\"riac-inline-link\" href=\"/opengov-vendor-guide/\">\n  OpenGov Vendor Registration Guide</a>.</p>",
    "verify": "Passes frame-title and link-in-text-block with 6.6:1 link contrast (#005A8D on #FFFFFF) and permanent text-decoration underline."
  },
  {
    "wcag": "WCAG 2.1 Level AA & 28 CFR Part 35 Subpart H (Structural)",
    "title": "Multiple H1 Landmarks & Outdated 2021 Overlay Statement",
    "selector": "flyri.com & flyri.com/accessibility-statement/",
    "impact": "The PVD homepage renders 4 separate <h1> headings, disrupting screen-reader outline navigation. Meanwhile, the Accessibility Statement (dated Oct 1, 2021) still cites a background \"AI-based application\" overlay instead of source-level WCAG 2.1 AA compliance.",
    "before": "<h1>The PVD Experience</h1>\n...\n<h1>EAT AND SHOP LIKE A LOCAL</h1>\n<!-- Accessibility Statement (Oct 1, 2021):\n  \"utilizes an AI-based application that runs\n   in the background...\" -->",
    "after": "<h1>Rhode Island T. F. Green International Airport</h1>\n<h2>The PVD Experience</h2>\n<h2>Eat and Shop Like a Local</h2>\n<!-- Updated 2027 Accessibility Statement:\n  Source-level WCAG 2.1 Level AA conformance,\n  VPAT 2.5 ACR link & 2-day accommodation desk -->",
    "verify": "Single <h1> per page across all templates plus updated 2027 Accessibility Statement aligned with DOJ 28 CFR Part 35 Subpart H."
  }
];
  var DOCUMENTS = [
  {
    "id": "doc-1",
    "type": "active",
    "badge": "Active HTML + PDF/UA",
    "title": "RIAC Procurement Regulations (Active Policy)",
    "airport": "PVD / Systemwide",
    "meta": "HTML-First Page + Tagged PDF/UA • PAC 2024 Verified",
    "summary": "High-traffic vendor regulation converted into a navigable HTML page with anchored table of contents plus a fully tagged PDF/UA download.",
    "preview": "This active governance document is published in clean semantic HTML with proper heading levels, accessible tables, and a verified PDF/UA companion file so procurement vendors using screen readers or magnifiers have full access."
  },
  {
    "id": "doc-2",
    "type": "active",
    "badge": "Active HTML + PDF/UA",
    "title": "FFYs 2024–2026 DBE Program Plan",
    "airport": "PVD / Systemwide",
    "meta": "Tagged PDF/UA • Tables & Reading Order Remediated",
    "summary": "Active federal Disadvantaged Business Enterprise plan remediated with tagged data tables, alt text for charts, and logical reading order.",
    "preview": "All statistical goal tables include explicit header cells (<TH>), document language metadata (en-US), bookmarked sections, and verified 4.5:1 contrast on chart labels."
  },
  {
    "id": "doc-3",
    "type": "active",
    "badge": "Active HTML + PDF/UA",
    "title": "General Aviation Strategic Business Plan (GASBP)",
    "airport": "BID, UUU, SFZ, OQU, WST",
    "meta": "HTML Executive Summary + Tagged PDF/UA",
    "summary": "Active 5-airport GA plan paired with an accessible HTML executive summary and remediated PDF/UA tables for community stakeholders.",
    "preview": "Residents across Block Island, Newport, North Central, Quonset, and Westerly can read capital project summaries directly in mobile-friendly HTML or download the tagged PDF/UA report."
  },
  {
    "id": "doc-4",
    "type": "archive",
    "badge": "28 CFR § 35.201 Archive",
    "title": "2018–2021 Historical Board Meeting Packets",
    "airport": "RIAC Corporate Archive",
    "meta": "Segregated Archive • Reference Only • On-Demand SLA",
    "summary": "Unmodified pre-compliance historical records migrated into a clearly labeled ADA Title II archive, saving tens of thousands in unnecessary legacy tagging.",
    "preview": "Archived under 28 CFR § 35.201 (maintained solely for reference/research, kept in a dedicated archive section, and not modified). Includes a 1-click accessible-format request button fulfilled within 2 business days."
  },
  {
    "id": "doc-5",
    "type": "archive",
    "badge": "28 CFR § 35.201 Archive",
    "title": "Legacy 2019 Environmental Noise Contour Maps",
    "airport": "PVD / OQU Archive",
    "meta": "Segregated Archive • Metadata Indexed",
    "summary": "Superseded historical noise study retained for public transparency in the labeled archive with clear pointer to current active noise data.",
    "preview": "Clearly labeled as Historical Archived Content with a prominent link to the current WCAG 2.1 AA Noise Management web page and an on-demand remediation request form."
  },
  {
    "id": "doc-6",
    "type": "archive",
    "badge": "28 CFR § 35.201 Archive",
    "title": "Closed FY2022–FY2024 Bid Tabulations (Unlinked PDFs)",
    "airport": "Procurement Archive",
    "meta": "270 Unlinked Files Triaged • Retained / Retired",
    "summary": "Orphaned historical solicitation files audited, deduplicated, and either cleanly retired per RI records retention or placed in the labeled archive.",
    "preview": "Eliminates orphaned inaccessible PDFs from search engine indexes while preserving full Rhode Island public-records retention compliance."
  }
];
  var TRACKER_ITEMS = [
  {
    "id": "tr-1",
    "done": true,
    "phase": "PHASE 1 • JAN 2027",
    "title": "Full 6-Site Crawl, Inventory & Baseline Audit",
    "desc": "Automated + manual WCAG 2.1 AA audit across ~695 pages and ~852 files on PVD, BID, UUU, SFZ, OQU, and WST."
  },
  {
    "id": "tr-2",
    "done": true,
    "phase": "PHASE 1 • JAN 2027",
    "title": "Shared WordPress / Elementor / Astra Shell Remediation",
    "desc": "Fix global header/footer links, SmartMenus disclosures, Swiper carousels, focus outlines, and heading hierarchy across all 6 sites."
  },
  {
    "id": "tr-3",
    "done": true,
    "phase": "PHASE 2 • FEB 2027",
    "title": "PVD High-Traffic Templates, Forms & OpenGov Embeds",
    "desc": "Remediate flight tables, parking/ground transport, search, forms, and Procurement iframe titles on flyri.com."
  },
  {
    "id": "tr-4",
    "done": true,
    "phase": "PHASE 2 • FEB 2027",
    "title": "5 General Aviation Airport Sites Page-Level Remediation",
    "desc": "Remediate retained pages, directories, and mobile layouts across BID, UUU, SFZ, OQU, and WST."
  },
  {
    "id": "tr-5",
    "done": false,
    "phase": "PHASE 3 • MAR 2027",
    "title": "PDF/UA Remediation & 28 CFR § 35.201 Archive Migration",
    "desc": "Remediate active priority PDFs to PDF/UA + HTML-first alternatives; migrate legacy records to labeled archive."
  },
  {
    "id": "tr-6",
    "done": false,
    "phase": "PHASE 4 • MAR 26, 2027",
    "title": "Certification Gate: Dual-Track Independent Audit & VPAT 2.5",
    "desc": "Deliver remediation evidence, VPAT/ACR reports, and resolve all independent auditor & disability usability findings."
  },
  {
    "id": "tr-7",
    "done": false,
    "phase": "PHASE 4 • APR 09, 2027",
    "title": "Final Review Gate & Updated 2027 Accessibility Statement",
    "desc": "Final regression pass, zero critical/serious defects, and publication of updated ADA Title II Accessibility Statement."
  },
  {
    "id": "tr-8",
    "done": false,
    "phase": "GOVERNANCE • APR 2027",
    "title": "2 Live Remote RIAC Staff Trainings & Handoff Playbook",
    "desc": "Deliver recorded WordPress/Elementor and PDF/UA workshops ahead of April 26, 2027 statutory deadline."
  }
];

  var menuBtn = document.getElementById('mobile-menu-btn');
  var primaryNav = document.getElementById('primary-nav');
  if (menuBtn && primaryNav) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });
  }

  var currentAirport = 'pvd';
  var airportTabs = Array.from(document.querySelectorAll('.airport-tab'));
  var panelAirport = document.getElementById('panel-airport');
  var boardFilter = document.getElementById('board-filter');
  var boardSearch = document.getElementById('board-search');

  function renderAirportTable() {
    var data = AIRPORTS[currentAirport];
    var statusFilter = boardFilter.value;
    var query = boardSearch.value.trim().toLowerCase();
    var filtered = data.rows.filter(function (r) {
      var matchStatus = statusFilter === 'all' || r.status === statusFilter;
      var matchQuery = !query || [r.id, r.col2, r.col3, r.col4, r.status].some(function (v) { return v.toLowerCase().indexOf(query) !== -1; });
      return matchStatus && matchQuery;
    });
    var tbody = document.getElementById('airport-table-body');
    tbody.innerHTML = '';
    if (filtered.length === 0) {
      var tr0 = document.createElement('tr');
      var td0 = document.createElement('td');
      td0.colSpan = 5;
      td0.textContent = 'No matching entries for current filter. Clear search or choose All Entries.';
      tr0.appendChild(td0);
      tbody.appendChild(tr0);
    } else {
      filtered.forEach(function (r) {
        var tr = document.createElement('tr');
        var pillClass = r.status === 'On Time' ? 'status-ontime' : r.status === 'Boarding' ? 'status-boarding' : 'status-notice';
        tr.innerHTML = '<th scope="row">' + r.id + '</th><td>' + r.col2 + '</td><td>' + r.col3 + '</td><td>' + r.col4 + '</td><td><span class="status-pill ' + pillClass + '">' + r.status + '</span></td>';
        tbody.appendChild(tr);
      });
    }
    document.getElementById('board-live-status').textContent = 'Showing ' + filtered.length + ' of ' + data.rows.length + ' accessible records for ' + data.code + '.';
  }

  function selectAirport(key, focusTab) {
    currentAirport = key;
    var data = AIRPORTS[key];
    airportTabs.forEach(function (t) {
      var active = t.dataset.airport === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      if (active) {
        panelAirport.setAttribute('aria-labelledby', t.id);
        if (focusTab) t.focus();
      }
    });
    document.getElementById('preview-url').textContent = data.url;
    document.getElementById('preview-kicker').textContent = data.kicker;
    document.getElementById('preview-title').textContent = data.title;
    document.getElementById('preview-summary').textContent = data.summary;
    var parts = data.alert.split(':');
    document.getElementById('preview-alert').innerHTML = '<strong>' + parts[0] + ':</strong> ' + parts.slice(1).join(':');
    document.getElementById('table-caption').textContent = data.caption;
    data.headers.forEach(function (h, i) { document.getElementById('col-' + (i + 1)).textContent = h; });
    var cardsWrap = document.getElementById('preview-cards');
    cardsWrap.innerHTML = data.cards.map(function (c) {
      return '<div class="preview-mini-card"><h4>' + c.title + '</h4><p>' + c.body + '</p></div>';
    }).join('');
    boardFilter.value = 'all';
    boardSearch.value = '';
    renderAirportTable();
  }

  airportTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { selectAirport(tab.dataset.airport, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % airportTabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + airportTabs.length) % airportTabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = airportTabs.length - 1;
      if (next !== null) { e.preventDefault(); selectAirport(airportTabs[next].dataset.airport, true); }
    });
  });
  boardFilter.addEventListener('change', renderAirportTable);
  boardSearch.addEventListener('input', renderAirportTable);
  selectAirport('pvd', false);

  var findingTabs = Array.from(document.querySelectorAll('.finding-btn'));
  var findingPanel = document.getElementById('finding-detail');
  var codeCompare = document.getElementById('code-compare');
  var codeBeforeBox = document.getElementById('code-before-box');
  var btnModeBoth = document.getElementById('btn-mode-both');
  var btnModeAfter = document.getElementById('btn-mode-after');

  function selectFinding(index, focusTab) {
    var f = FINDINGS[index];
    findingTabs.forEach(function (btn, i) {
      var active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
      if (active) {
        findingPanel.setAttribute('aria-labelledby', btn.id);
        if (focusTab) btn.focus();
      }
    });
    document.getElementById('fd-wcag').textContent = f.wcag;
    document.getElementById('fd-title').textContent = f.title;
    document.getElementById('fd-impact').textContent = f.impact;
    document.getElementById('fd-selector').textContent = f.selector;
    document.getElementById('fd-before-code').textContent = f.before;
    document.getElementById('fd-after-code').textContent = f.after;
    document.getElementById('fd-verify').textContent = f.verify;
  }

  findingTabs.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { selectFinding(idx, false); });
    btn.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown') next = (idx + 1) % findingTabs.length;
      if (e.key === 'ArrowUp') next = (idx - 1 + findingTabs.length) % findingTabs.length;
      if (next !== null) { e.preventDefault(); selectFinding(next, true); }
    });
  });

  btnModeBoth.addEventListener('click', function () {
    codeBeforeBox.hidden = false;
    codeCompare.classList.remove('single-col');
    btnModeBoth.classList.add('is-active'); btnModeBoth.setAttribute('aria-pressed', 'true');
    btnModeAfter.classList.remove('is-active'); btnModeAfter.setAttribute('aria-pressed', 'false');
  });
  btnModeAfter.addEventListener('click', function () {
    codeBeforeBox.hidden = true;
    codeCompare.classList.add('single-col');
    btnModeAfter.classList.add('is-active'); btnModeAfter.setAttribute('aria-pressed', 'true');
    btnModeBoth.classList.remove('is-active'); btnModeBoth.setAttribute('aria-pressed', 'false');
  });
  selectFinding(0, false);

  var docGrid = document.getElementById('doc-grid');
  var docFilterBtns = Array.from(document.querySelectorAll('[data-doc-filter]'));
  var modalBackdrop = document.getElementById('doc-modal-backdrop');
  var modalDialog = document.getElementById('doc-modal');
  var lastFocusedTrigger = null;

  function openDocModal(doc, trigger) {
    lastFocusedTrigger = trigger;
    document.getElementById('modal-doc-title').textContent = doc.title;
    document.getElementById('modal-doc-body').innerHTML = '<p><strong>Classification:</strong> ' + doc.badge + ' &middot; <strong>Scope:</strong> ' + doc.airport + '</p><p>' + doc.preview + '</p><p><strong>Verification Metadata:</strong> <code>' + doc.meta + '</code></p>';
    modalBackdrop.hidden = false;
    modalDialog.focus();
  }
  function closeDocModal() {
    modalBackdrop.hidden = true;
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }
  document.getElementById('modal-close-btn').addEventListener('click', closeDocModal);
  document.getElementById('modal-ok-btn').addEventListener('click', closeDocModal);
  modalBackdrop.addEventListener('click', function (e) { if (e.target === modalBackdrop) closeDocModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modalBackdrop.hidden) closeDocModal(); });

  function renderDocs(filter) {
    var list = filter === 'all' ? DOCUMENTS : DOCUMENTS.filter(function (d) { return d.type === filter; });
    docGrid.innerHTML = '';
    list.forEach(function (doc) {
      var card = document.createElement('article');
      card.className = 'doc-card';
      var tagClass = doc.type === 'active' ? 'doc-tag-active' : 'doc-tag-archive';
      card.innerHTML = '<span class="doc-tag ' + tagClass + '">' + doc.badge + '</span><h3>' + doc.title + '</h3><p>' + doc.summary + '</p><div class="doc-meta">' + doc.airport + ' &middot; ' + doc.meta + '</div>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-outline-sm';
      btn.textContent = doc.type === 'active' ? 'Inspect HTML / PDF/UA Details' : 'Inspect Archive Governance';
      btn.addEventListener('click', function () { openDocModal(doc, btn); });
      card.appendChild(btn);
      docGrid.appendChild(card);
    });
    document.getElementById('doc-live-status').textContent = 'Showing ' + list.length + ' sample RIAC records.';
  }
  docFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      docFilterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderDocs(btn.dataset.docFilter);
    });
  });
  renderDocs('all');

  var trackerGrid = document.getElementById('tracker-grid');
  function updateTrackerProgress() {
    var total = TRACKER_ITEMS.length;
    var done = TRACKER_ITEMS.filter(function (i) { return i.done; }).length;
    var pct = Math.round((done / total) * 100);
    document.getElementById('progress-label').textContent = 'Phase Milestones Completed: ' + done + ' of ' + total + ' (' + pct + '%)';
    document.getElementById('progress-bar').setAttribute('aria-valuenow', String(pct));
    document.getElementById('progress-fill').style.width = pct + '%';
  }
  TRACKER_ITEMS.forEach(function (item) {
    var wrap = document.createElement('div');
    wrap.className = 'tracker-item';
    wrap.innerHTML = '<input type="checkbox" id="' + item.id + '" ' + (item.done ? 'checked' : '') + ' /><label for="' + item.id + '"><span class="tracker-phase">' + item.phase + '</span><span class="tracker-title">' + item.title + '</span><span class="tracker-desc">' + item.desc + '</span></label>';
    var cb = wrap.querySelector('input');
    cb.addEventListener('change', function () { item.done = cb.checked; updateTrackerProgress(); });
    trackerGrid.appendChild(wrap);
  });
  updateTrackerProgress();

  document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      btn.querySelector('.acc-icon').textContent = expanded ? '+' : '\u2212';
    });
  });
})();

// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
