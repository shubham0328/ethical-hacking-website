// Ethical Hacking Hub - JavaScript functionality

// Application data
const appData = {
  "ethicalHackingConcepts": {
    "introduction": "Ethical hacking is the legal and professional practice of testing computer systems, networks, and applications to find and fix security weaknesses before malicious hackers can exploit them. Ethical hackers, often called white-hat hackers, are trained professionals who simulate real-world cyberattacks.",
    "phases": [
      {
        "name": "Reconnaissance",
        "description": "The first phase involves gathering as much information as possible about the target system, including network topology, IP addresses, and potential security holes.",
        "techniques": ["Passive reconnaissance", "Active reconnaissance", "Google dorking", "Social engineering"],
        "tools": ["Nmap", "Whois", "Maltego", "Shodan"]
      },
      {
        "name": "Scanning",
        "description": "Using various tools to identify open ports, vulnerabilities, and running services within a network to assess specific areas that may be vulnerable to attacks.",
        "techniques": ["Port scanning", "Network mapping", "Vulnerability scanning"],
        "tools": ["Nmap", "Nessus", "OpenVAS", "Masscan"]
      },
      {
        "name": "Gaining Access",
        "description": "Exploiting identified vulnerabilities to gain unauthorized access to systems, using the same techniques as malicious hackers but with permission.",
        "techniques": ["Exploitation", "Buffer overflow", "SQL injection", "Cross-site scripting"],
        "tools": ["Metasploit", "SQLMap", "Burp Suite", "BeEF"]
      },
      {
        "name": "Maintaining Access",
        "description": "Testing the ability to maintain access within the system once access is gained, often by creating backdoors or installing persistent software.",
        "techniques": ["Backdoor creation", "Privilege escalation", "Persistence mechanisms"],
        "tools": ["Meterpreter", "Empire", "Cobalt Strike", "PowerShell Empire"]
      },
      {
        "name": "Clearing Tracks",
        "description": "Ensuring no traces of the hacking activities are left behind by clearing logs, covering footprints, and removing evidence of the penetration test.",
        "techniques": ["Log clearing", "Anti-forensics", "Evidence removal"],
        "tools": ["CCleaner", "BleachBit", "Custom scripts"]
      },
      {
        "name": "Reporting",
        "description": "The final phase where ethical hackers document their findings, including vulnerabilities discovered, methods used, and recommendations for securing the system.",
        "components": ["Executive summary", "Technical details", "Risk assessment", "Remediation recommendations"],
        "deliverables": ["Vulnerability report", "Remediation plan", "Security recommendations"]
      }
    ],
    "benefits": [
      "Preventing data breaches by identifying vulnerabilities before attackers do",
      "Protecting sensitive information from unauthorized access",
      "Enhancing system resilience against attacks",
      "Ensuring compliance with regulatory standards",
      "Building customer trust through demonstrated security commitment",
      "Cost-effective security improvement",
      "Proactive risk management approach"
    ]
  },
  "tools": [
    {
      "category": "Network Scanning",
      "tools": [
        {
          "name": "Nmap",
          "description": "Network mapper for discovering hosts and services on a computer network by sending packets and analyzing responses",
          "features": ["Port scanning", "Host discovery", "Service detection", "OS fingerprinting"],
          "use_cases": ["Network inventory", "Security auditing", "Network troubleshooting"]
        },
        {
          "name": "Masscan",
          "description": "High-speed port scanner capable of scanning the entire Internet in under 6 minutes",
          "features": ["Extremely fast scanning", "TCP port scanning", "Customizable scan rates"],
          "use_cases": ["Large-scale network discovery", "Internet-wide scanning", "Fast port enumeration"]
        }
      ]
    },
    {
      "category": "Vulnerability Assessment",
      "tools": [
        {
          "name": "Nessus",
          "description": "Comprehensive vulnerability scanner for identifying security vulnerabilities in both on-premises and cloud infrastructures",
          "features": ["Comprehensive vulnerability database", "Compliance checking", "Asset discovery"],
          "use_cases": ["Vulnerability management", "Compliance auditing", "Risk assessment"]
        },
        {
          "name": "OpenVAS",
          "description": "Open-source vulnerability scanner and vulnerability management solution",
          "features": ["Free and open-source", "Web-based interface", "Extensive vulnerability tests"],
          "use_cases": ["Small business security", "Educational purposes", "Community-driven scanning"]
        }
      ]
    },
    {
      "category": "Exploitation Framework",
      "tools": [
        {
          "name": "Metasploit",
          "description": "Framework for developing and executing exploits against remote target machines",
          "features": ["Exploit development", "Payload generation", "Post-exploitation modules"],
          "use_cases": ["Penetration testing", "Exploit development", "Security research"]
        },
        {
          "name": "Exploit Pack",
          "description": "Commercial exploitation framework with user-friendly interface",
          "features": ["GUI-based interface", "Automatic exploitation", "Integrated tools"],
          "use_cases": ["Automated penetration testing", "Security assessments", "Training purposes"]
        }
      ]
    },
    {
      "category": "Web Application Testing",
      "tools": [
        {
          "name": "Burp Suite",
          "description": "Integrated platform for web application security testing",
          "features": ["Proxy server", "Web crawler", "Vulnerability scanner", "Intruder tool"],
          "use_cases": ["Web app security testing", "API testing", "Manual testing"]
        },
        {
          "name": "SQLMap",
          "description": "Automatic SQL injection and database takeover tool",
          "features": ["Automatic SQL injection detection", "Database fingerprinting", "Data extraction"],
          "use_cases": ["SQL injection testing", "Database security assessment", "Data extraction"]
        }
      ]
    },
    {
      "category": "Network Analysis",
      "tools": [
        {
          "name": "Wireshark",
          "description": "Network protocol analyzer for packet analysis and network monitoring",
          "features": ["Real-time packet capture", "Protocol analysis", "Network troubleshooting"],
          "use_cases": ["Network forensics", "Performance analysis", "Security monitoring"]
        },
        {
          "name": "tcpdump",
          "description": "Command-line packet analyzer for network traffic monitoring",
          "features": ["Lightweight", "Command-line interface", "Flexible filtering"],
          "use_cases": ["Quick packet capture", "Automated monitoring", "System administration"]
        }
      ]
    },
    {
      "category": "Password Cracking",
      "tools": [
        {
          "name": "John the Ripper",
          "description": "Fast password cracker for testing password strength",
          "features": ["Multiple hash formats", "Dictionary attacks", "Brute force attacks"],
          "use_cases": ["Password policy testing", "Hash cracking", "Security auditing"]
        },
        {
          "name": "Hydra",
          "description": "Fast and flexible login cracker for various protocols",
          "features": ["Multiple protocol support", "Parallelized attacks", "Modular design"],
          "use_cases": ["Brute force attacks", "Protocol testing", "Credential testing"]
        }
      ]
    }
  ],
  "techniques": [
    {
      "category": "Social Engineering",
      "description": "Manipulating people to reveal confidential information or perform actions that compromise security",
      "methods": [
        {
          "name": "Phishing",
          "description": "Sending deceptive emails to trick users into revealing sensitive information",
          "steps": ["Target identification", "Email crafting", "Delivery", "Data collection"],
          "prevention": ["User training", "Email filtering", "Multi-factor authentication"]
        },
        {
          "name": "Pretexting",
          "description": "Creating false scenarios to engage victims and steal information",
          "steps": ["Scenario development", "Character creation", "Information gathering", "Execution"],
          "prevention": ["Verification procedures", "Employee training", "Security awareness"]
        }
      ]
    },
    {
      "category": "Network Penetration",
      "description": "Testing network security by attempting to gain unauthorized access",
      "methods": [
        {
          "name": "Port Scanning",
          "description": "Identifying open ports and services on target systems",
          "steps": ["Target identification", "Port enumeration", "Service detection", "Vulnerability assessment"],
          "prevention": ["Firewall configuration", "Port filtering", "Service hardening"]
        },
        {
          "name": "Man-in-the-Middle",
          "description": "Intercepting communication between two parties",
          "steps": ["Network positioning", "Traffic interception", "Data analysis", "Exploitation"],
          "prevention": ["Encryption", "Certificate validation", "Secure channels"]
        }
      ]
    },
    {
      "category": "Web Application Testing",
      "description": "Assessing web applications for security vulnerabilities",
      "methods": [
        {
          "name": "SQL Injection",
          "description": "Injecting malicious SQL code into application queries",
          "steps": ["Input point identification", "Payload crafting", "Injection testing", "Data extraction"],
          "prevention": ["Parameterized queries", "Input validation", "WAF deployment"]
        },
        {
          "name": "Cross-Site Scripting (XSS)",
          "description": "Injecting malicious scripts into web pages viewed by users",
          "steps": ["Vulnerability identification", "Payload creation", "Script injection", "Execution"],
          "prevention": ["Input sanitization", "Output encoding", "Content Security Policy"]
        }
      ]
    }
  ],
  "realWorldApplications": [
    {
      "industry": "Financial Services",
      "description": "Banks and financial institutions use ethical hacking to protect customer data and prevent financial fraud",
      "examples": [
        "Penetration testing of online banking platforms",
        "ATM security assessments",
        "Mobile banking app security testing",
        "Payment gateway vulnerability assessments"
      ],
      "impact": "Prevented millions in potential losses from cyber attacks"
    },
    {
      "industry": "Healthcare",
      "description": "Healthcare organizations protect patient data and medical devices from cyber threats",
      "examples": [
        "Electronic health record system testing",
        "Medical device security assessments",
        "Hospital network penetration testing",
        "Telemedicine platform security"
      ],
      "impact": "Ensured HIPAA compliance and patient data protection"
    },
    {
      "industry": "Government",
      "description": "Government agencies secure critical infrastructure and sensitive information",
      "examples": [
        "National security system testing",
        "Critical infrastructure assessments",
        "Government website security testing",
        "Defense system penetration testing"
      ],
      "impact": "Protected national security and citizen data"
    },
    {
      "industry": "E-commerce",
      "description": "Online retailers protect customer information and payment data",
      "examples": [
        "E-commerce platform security testing",
        "Payment processing security",
        "Customer database protection",
        "Supply chain security assessments"
      ],
      "impact": "Maintained customer trust and prevented data breaches"
    }
  ],
  "caseStudies": [
    {
      "title": "Target Data Breach Prevention",
      "year": "2013",
      "description": "Ethical hackers helped Target understand vulnerabilities in their point-of-sale systems after a major breach",
      "lessons": [
        "Importance of third-party vendor security",
        "Need for network segmentation",
        "Value of continuous monitoring",
        "Significance of incident response planning"
      ]
    },
    {
      "title": "Bug Bounty Program Success",
      "year": "2024",
      "description": "Major tech companies have prevented numerous security incidents through ethical hacking programs",
      "lessons": [
        "Crowdsourced security testing effectiveness",
        "Community-driven vulnerability discovery",
        "Cost-effective security improvement",
        "Continuous security assessment value"
      ]
    }
  ],
  "futureScope": {
    "marketGrowth": {
      "currentValue": "$4.78 billion by 2028",
      "growthRate": "13.31% between 2024 and 2028",
      "jobGrowth": "31% projected growth for information security analysts",
      "demand": "3.5 million unfilled cybersecurity positions by 2025"
    },
    "careerOpportunities": [
      {
        "role": "Cybersecurity Analyst",
        "description": "Monitor and protect organizational systems from cyber threats",
        "salary": "₹4L - ₹9L per year",
        "skills": ["Network security", "Incident response", "Threat analysis", "SIEM tools"],
        "growth": "High demand across all industries"
      },
      {
        "role": "Penetration Tester",
        "description": "Conduct authorized attacks on systems to identify vulnerabilities",
        "salary": "₹4L - ₹10L per year",
        "skills": ["Ethical hacking tools", "Vulnerability assessment", "Report writing", "Network protocols"],
        "growth": "Specialized role with excellent career prospects"
      },
      {
        "role": "Security Consultant",
        "description": "Provide expert advice on cybersecurity strategy and implementation",
        "salary": "₹6L - ₹14L per year",
        "skills": ["Risk assessment", "Compliance", "Security architecture", "Business acumen"],
        "growth": "High-paying consulting opportunities"
      },
      {
        "role": "Security Architect",
        "description": "Design and implement comprehensive security solutions",
        "salary": "₹15L - ₹29L per year",
        "skills": ["Security design", "Architecture patterns", "Risk management", "Leadership"],
        "growth": "Senior leadership positions available"
      }
    ],
    "emergingTrends": [
      {
        "trend": "AI-Powered Cybersecurity",
        "description": "Artificial intelligence is revolutionizing both attack and defense strategies",
        "impact": "AI tools for automated vulnerability discovery and threat detection",
        "skills": ["Machine learning", "AI security", "Automated testing", "Data analysis"]
      },
      {
        "trend": "Cloud Security",
        "description": "Growing focus on securing cloud infrastructure and applications",
        "impact": "New vulnerabilities and security challenges in multi-cloud environments",
        "skills": ["Cloud platforms", "Container security", "DevSecOps", "Zero-trust architecture"]
      },
      {
        "trend": "IoT Security",
        "description": "Securing the expanding Internet of Things ecosystem",
        "impact": "Millions of connected devices require specialized security testing",
        "skills": ["Embedded systems", "Wireless protocols", "Device forensics", "Industrial control systems"]
      },
      {
        "trend": "Quantum Computing Threats",
        "description": "Preparing for quantum computing's impact on current encryption",
        "impact": "Need for quantum-resistant cryptography and new security approaches",
        "skills": ["Quantum cryptography", "Post-quantum algorithms", "Cryptographic protocols"]
      }
    ],
    "certifications": [
      {
        "name": "Certified Ethical Hacker (CEH)",
        "provider": "EC-Council",
        "description": "Comprehensive ethical hacking certification covering tools and techniques",
        "value": "Industry-recognized standard for ethical hackers"
      },
      {
        "name": "Offensive Security Certified Professional (OSCP)",
        "provider": "Offensive Security",
        "description": "Hands-on penetration testing certification with practical exam",
        "value": "Highly respected for practical skills demonstration"
      },
      {
        "name": "Certified Information Systems Security Professional (CISSP)",
        "provider": "ISC2",
        "description": "Advanced security management and architecture certification",
        "value": "Leadership and management roles in cybersecurity"
      }
    ]
  },
  "statistics": {
    "cybercrimeCost": "$10.50 trillion annually by 2025",
    "dataBreachCost": "$4.45 million average cost per breach",
    "timeToDetectBreach": "228 days average detection time",
    "skillsGap": "3.5 million unfilled cybersecurity jobs globally",
    "bugBountyRewards": "$29,000+ average bug bounty reports to DoD"
  }
};

// Quiz data
const quizData = [
  {
    question: "What is the first phase of ethical hacking?",
    options: ["Scanning", "Reconnaissance", "Gaining Access", "Reporting"],
    correct: 1,
    explanation: "Reconnaissance is the first phase where information about the target is gathered."
  },
  {
    question: "Which tool is commonly used for network scanning?",
    options: ["Wireshark", "Nmap", "Burp Suite", "John the Ripper"],
    correct: 1,
    explanation: "Nmap is a network mapper used for discovering hosts and services on a network."
  },
  {
    question: "What does SQL injection target?",
    options: ["Network protocols", "Database queries", "Password hashes", "Email systems"],
    correct: 1,
    explanation: "SQL injection targets database queries by injecting malicious SQL code."
  },
  {
    question: "Which certification is provided by EC-Council?",
    options: ["CISSP", "OSCP", "CEH", "CISM"],
    correct: 2,
    explanation: "CEH (Certified Ethical Hacker) is provided by EC-Council."
  },
  {
    question: "What is the main purpose of ethical hacking?",
    options: ["Steal data", "Find and fix vulnerabilities", "Disrupt services", "Gain fame"],
    correct: 1,
    explanation: "The main purpose is to find and fix security vulnerabilities before malicious hackers exploit them."
  }
];

// Application state
let currentTheme = 'dark';
let currentQuizQuestion = 0;
let quizScore = 0;
let selectedAnswer = null;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  loadContent();
  setupEventListeners();
  
  // Store data in localStorage for backend simulation
  localStorage.setItem('ethicalHackingData', JSON.stringify(appData));
});

// Initialize application
function initializeApp() {
  // Set initial theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);
  
  // Add loading animation to cards
  setTimeout(() => {
    document.querySelectorAll('.card').forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate-fadeInUp');
      }, index * 100);
    });
  }, 500);
}

// Load and display content
function loadContent() {
  loadConceptsSection();
  loadToolsSection();
  loadTechniquesSection();
  loadApplicationsSection();
  loadFutureScopeSection();
}

// Setup event listeners
function setupEventListeners() {
  // Theme toggle - Fixed event binding
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      toggleTheme();
    });
  }
  
  // Search functionality - Fixed event binding
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      performSearch();
    });
  }
  
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        performSearch();
      }
    });
  }
  
  // Quiz - Fixed event binding
  const takeQuizBtn = document.getElementById('takeQuizBtn');
  if (takeQuizBtn) {
    takeQuizBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      startQuiz();
    });
  }
  
  // Contact form - Fixed event binding
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleContactForm(e);
    });
  }
  
  // Navigation links - Fixed smooth scrolling
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Close mobile menu if open
          const navbarCollapse = document.getElementById('navbarNav');
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
          }
          
          // Smooth scroll to target
          setTimeout(() => {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }, 300);
        }
      }
    });
  });
  
  // Navbar active link highlight
  window.addEventListener('scroll', updateActiveNavLink);
}

// Load concepts section
function loadConceptsSection() {
  const concepts = appData.ethicalHackingConcepts;
  
  // Load introduction
  const introElement = document.getElementById('ethicalHackingIntro');
  if (introElement) {
    introElement.textContent = concepts.introduction;
  }
  
  // Load phases accordion
  const phasesAccordion = document.getElementById('phasesAccordion');
  if (phasesAccordion) {
    concepts.phases.forEach((phase, index) => {
      const accordionItem = document.createElement('div');
      accordionItem.className = 'accordion-item';
      accordionItem.innerHTML = `
        <h2 class="accordion-header">
          <button class="accordion-button ${index !== 0 ? 'collapsed' : ''}" type="button" 
                  data-bs-toggle="collapse" data-bs-target="#collapse${index}">
            <i class="bi bi-${getPhaseIcon(phase.name)} me-2"></i>
            ${phase.name}
          </button>
        </h2>
        <div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" 
             data-bs-parent="#phasesAccordion">
          <div class="accordion-body">
            <p class="mb-3">${phase.description}</p>
            ${phase.techniques ? `
              <h6>Techniques:</h6>
              <ul class="list-unstyled mb-3">
                ${phase.techniques.map(tech => `<li><i class="bi bi-check-circle text-success me-2"></i>${tech}</li>`).join('')}
              </ul>
            ` : ''}
            ${phase.tools ? `
              <h6>Tools:</h6>
              <div class="d-flex flex-wrap gap-2 mb-3">
                ${phase.tools.map(tool => `<span class="badge bg-primary">${tool}</span>`).join('')}
              </div>
            ` : ''}
            ${phase.components ? `
              <h6>Components:</h6>
              <ul class="list-unstyled mb-3">
                ${phase.components.map(comp => `<li><i class="bi bi-check-circle text-success me-2"></i>${comp}</li>`).join('')}
              </ul>
            ` : ''}
            ${phase.deliverables ? `
              <h6>Deliverables:</h6>
              <div class="d-flex flex-wrap gap-2">
                ${phase.deliverables.map(deliv => `<span class="badge bg-success">${deliv}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      phasesAccordion.appendChild(accordionItem);
    });
  }
  
  // Load benefits
  const benefitsContainer = document.getElementById('benefitsContainer');
  if (benefitsContainer) {
    concepts.benefits.forEach(benefit => {
      const benefitCard = document.createElement('div');
      benefitCard.className = 'col-md-6 col-lg-4 mb-3';
      benefitCard.innerHTML = `
        <div class="card h-100 bg-dark border-success">
          <div class="card-body d-flex align-items-center">
            <i class="bi bi-shield-check text-success me-3 fs-4"></i>
            <p class="card-text mb-0 small">${benefit}</p>
          </div>
        </div>
      `;
      benefitsContainer.appendChild(benefitCard);
    });
  }
}

// Load tools section
function loadToolsSection() {
  const toolsTabs = document.getElementById('toolsTabs');
  const toolsContent = document.getElementById('toolsContent');
  
  if (toolsTabs && toolsContent) {
    appData.tools.forEach((category, categoryIndex) => {
      // Create tab
      const tab = document.createElement('li');
      tab.className = 'nav-item';
      tab.innerHTML = `
        <button class="nav-link ${categoryIndex === 0 ? 'active' : ''}" 
                id="tab-${categoryIndex}" 
                data-bs-toggle="pill" 
                data-bs-target="#content-${categoryIndex}">
          <i class="bi bi-${getCategoryIcon(category.category)} me-2"></i>
          ${category.category}
        </button>
      `;
      toolsTabs.appendChild(tab);
      
      // Create content
      const content = document.createElement('div');
      content.className = `tab-pane fade ${categoryIndex === 0 ? 'show active' : ''}`;
      content.id = `content-${categoryIndex}`;
      content.innerHTML = `
        <div class="row g-4">
          ${category.tools.map(tool => `
            <div class="col-md-6 col-lg-4">
              <div class="card tool-card bg-dark border-secondary h-100">
                <div class="card-header">
                  <h5 class="mb-0">${tool.name}</h5>
                </div>
                <div class="card-body">
                  <p class="card-text mb-3">${tool.description}</p>
                  <h6>Features:</h6>
                  <div class="mb-3">
                    ${tool.features.map(feature => `
                      <div class="tool-feature">${feature}</div>
                    `).join('')}
                  </div>
                  <h6>Use Cases:</h6>
                  <ul class="list-unstyled">
                    ${tool.use_cases.map(useCase => `
                      <li><i class="bi bi-arrow-right text-primary me-2"></i>${useCase}</li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      toolsContent.appendChild(content);
    });
  }
}

// Load techniques section
function loadTechniquesSection() {
  const techniquesContainer = document.getElementById('techniquesContainer');
  
  if (techniquesContainer) {
    appData.techniques.forEach(technique => {
      const techniqueCard = document.createElement('div');
      techniqueCard.className = 'col-lg-4 mb-4';
      techniqueCard.innerHTML = `
        <div class="card technique-card h-100">
          <div class="technique-header">
            <h4 class="mb-2">${technique.category}</h4>
            <p class="mb-0">${technique.description}</p>
          </div>
          <div class="card-body">
            ${technique.methods.map(method => `
              <div class="technique-method">
                <h6 class="text-primary mb-2">${method.name}</h6>
                <p class="mb-3">${method.description}</p>
                <div class="row">
                  <div class="col-sm-6">
                    <h6 class="small">Steps:</h6>
                    <ul class="list-unstyled small">
                      ${method.steps.map(step => `<li><i class="bi bi-chevron-right me-1"></i>${step}</li>`).join('')}
                    </ul>
                  </div>
                  <div class="col-sm-6">
                    <h6 class="small">Prevention:</h6>
                    <ul class="list-unstyled small">
                      ${method.prevention.map(prev => `<li><i class="bi bi-shield-check text-success me-1"></i>${prev}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      techniquesContainer.appendChild(techniqueCard);
    });
  }
}

// Load applications section
function loadApplicationsSection() {
  const applicationsContainer = document.getElementById('applicationsContainer');
  const caseStudiesContainer = document.getElementById('caseStudiesContainer');
  
  // Load applications
  if (applicationsContainer) {
    appData.realWorldApplications.forEach(application => {
      const applicationCard = document.createElement('div');
      applicationCard.className = 'col-lg-6 mb-4';
      applicationCard.innerHTML = `
        <div class="card application-card h-100">
          <div class="card-body">
            <div class="application-icon">
              <i class="bi bi-${getIndustryIcon(application.industry)} fs-4"></i>
            </div>
            <h4 class="card-title">${application.industry}</h4>
            <p class="card-text mb-3">${application.description}</p>
            <h6>Examples:</h6>
            <ul class="list-unstyled mb-3">
              ${application.examples.map(example => `
                <li><i class="bi bi-check-circle text-success me-2"></i>${example}</li>
              `).join('')}
            </ul>
            <div class="alert alert-info mb-0">
              <i class="bi bi-info-circle me-2"></i>
              <strong>Impact:</strong> ${application.impact}
            </div>
          </div>
        </div>
      `;
      applicationsContainer.appendChild(applicationCard);
    });
  }
  
  // Load case studies
  if (caseStudiesContainer) {
    appData.caseStudies.forEach(caseStudy => {
      const caseStudyCard = document.createElement('div');
      caseStudyCard.className = 'col-lg-6 mb-4';
      caseStudyCard.innerHTML = `
        <div class="card bg-dark border-warning h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <h5 class="card-title">${caseStudy.title}</h5>
              <span class="badge bg-warning text-dark">${caseStudy.year}</span>
            </div>
            <p class="card-text mb-3">${caseStudy.description}</p>
            <h6>Key Lessons:</h6>
            <ul class="list-unstyled">
              ${caseStudy.lessons.map(lesson => `
                <li><i class="bi bi-lightbulb text-warning me-2"></i>${lesson}</li>
              `).join('')}
            </ul>
          </div>
        </div>
      `;
      caseStudiesContainer.appendChild(caseStudyCard);
    });
  }
}

// Load future scope section
function loadFutureScopeSection() {
  const marketStatsContainer = document.getElementById('marketStatsContainer');
  const careersContainer = document.getElementById('careersContainer');
  const trendsContainer = document.getElementById('trendsContainer');
  const certificationsContainer = document.getElementById('certificationsContainer');
  
  const futureScope = appData.futureScope;
  
  // Load market stats
  if (marketStatsContainer) {
    const marketStats = [
      { label: 'Market Value', value: futureScope.marketGrowth.currentValue, icon: 'graph-up' },
      { label: 'Growth Rate', value: futureScope.marketGrowth.growthRate, icon: 'trending-up' },
      { label: 'Job Growth', value: futureScope.marketGrowth.jobGrowth, icon: 'people' },
      { label: 'Demand', value: futureScope.marketGrowth.demand, icon: 'exclamation-triangle' }
    ];
    
    marketStats.forEach(stat => {
      const statCard = document.createElement('div');
      statCard.className = 'col-md-6 col-lg-3';
      statCard.innerHTML = `
        <div class="text-center">
          <i class="bi bi-${stat.icon} text-primary fs-2 mb-3"></i>
          <h4 class="text-primary">${stat.value}</h4>
          <p class="text-muted mb-0">${stat.label}</p>
        </div>
      `;
      marketStatsContainer.appendChild(statCard);
    });
  }
  
  // Load careers
  if (careersContainer) {
    futureScope.careerOpportunities.forEach(career => {
      const careerCard = document.createElement('div');
      careerCard.className = 'col-lg-6 mb-4';
      careerCard.innerHTML = `
        <div class="card career-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <h5 class="card-title">${career.role}</h5>
              <span class="salary-badge">${career.salary}</span>
            </div>
            <p class="card-text mb-3">${career.description}</p>
            <h6>Required Skills:</h6>
            <div class="d-flex flex-wrap gap-1 mb-3">
              ${career.skills.map(skill => `<span class="badge bg-secondary">${skill}</span>`).join('')}
            </div>
            <div class="alert alert-success mb-0">
              <i class="bi bi-graph-up me-2"></i>
              <strong>Growth:</strong> ${career.growth}
            </div>
          </div>
        </div>
      `;
      careersContainer.appendChild(careerCard);
    });
  }
  
  // Load trends
  if (trendsContainer) {
    futureScope.emergingTrends.forEach(trendData => {
      const trendCard = document.createElement('div');
      trendCard.className = 'col-lg-6 mb-4';
      trendCard.innerHTML = `
        <div class="card trend-card h-100">
          <div class="card-body">
            <div class="trend-icon">
              <i class="bi bi-${getTrendIcon(trendData.trend)} fs-4"></i>
            </div>
            <h5 class="card-title">${trendData.trend}</h5>
            <p class="card-text mb-3">${trendData.description}</p>
            <div class="alert alert-info mb-3">
              <strong>Impact:</strong> ${trendData.impact}
            </div>
            <h6>Key Skills:</h6>
            <div class="d-flex flex-wrap gap-1">
              ${trendData.skills.map(skill => `<span class="badge bg-primary">${skill}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
      trendsContainer.appendChild(trendCard);
    });
  }
  
  // Load certifications
  if (certificationsContainer) {
    futureScope.certifications.forEach(cert => {
      const certCard = document.createElement('div');
      certCard.className = 'col-lg-4 mb-4';
      certCard.innerHTML = `
        <div class="card bg-dark border-info h-100">
          <div class="card-body text-center">
            <i class="bi bi-award text-info fs-2 mb-3"></i>
            <h5 class="card-title text-info">${cert.name}</h5>
            <p class="text-muted mb-2">${cert.provider}</p>
            <p class="card-text mb-3">${cert.description}</p>
            <div class="alert alert-info mb-0">
              <strong>Value:</strong> ${cert.value}
            </div>
          </div>
        </div>
      `;
      certificationsContainer.appendChild(certCard);
    });
  }
}

// Theme functionality
function toggleTheme() {
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-bs-theme', theme);
  localStorage.setItem('theme', theme);
  
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
      if (theme === 'dark') {
        icon.className = 'bi bi-sun';
      } else {
        icon.className = 'bi bi-moon-stars';
      }
    }
  }
}

// Search functionality
function performSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;
  
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;
  
  const results = searchContent(query);
  displaySearchResults(results);
}

function searchContent(query) {
  const results = [];
  const data = appData;
  
  // Search in concepts
  if (data.ethicalHackingConcepts.introduction.toLowerCase().includes(query)) {
    results.push({
      title: 'Ethical Hacking Introduction',
      content: data.ethicalHackingConcepts.introduction,
      section: 'concepts'
    });
  }
  
  data.ethicalHackingConcepts.phases.forEach(phase => {
    if (phase.name.toLowerCase().includes(query) || 
        phase.description.toLowerCase().includes(query)) {
      results.push({
        title: `Phase: ${phase.name}`,
        content: phase.description,
        section: 'concepts'
      });
    }
  });
  
  // Search in tools
  data.tools.forEach(category => {
    category.tools.forEach(tool => {
      if (tool.name.toLowerCase().includes(query) || 
          tool.description.toLowerCase().includes(query)) {
        results.push({
          title: `Tool: ${tool.name}`,
          content: tool.description,
          section: 'tools'
        });
      }
    });
  });
  
  // Search in techniques
  data.techniques.forEach(technique => {
    technique.methods.forEach(method => {
      if (method.name.toLowerCase().includes(query) || 
          method.description.toLowerCase().includes(query)) {
        results.push({
          title: `Technique: ${method.name}`,
          content: method.description,
          section: 'techniques'
        });
      }
    });
  });
  
  return results;
}

function displaySearchResults(results) {
  const searchResults = document.getElementById('searchResults');
  const searchModal = new bootstrap.Modal(document.getElementById('searchModal'));
  
  if (!searchResults) return;
  
  if (results.length === 0) {
    searchResults.innerHTML = '<p class="text-muted">No results found.</p>';
  } else {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput ? searchInput.value : '';
    
    searchResults.innerHTML = results.map(result => `
      <div class="search-result" onclick="navigateToSection('${result.section}')">
        <h5>${result.title}</h5>
        <p class="mb-0">${highlightSearchTerm(result.content, searchTerm)}</p>
      </div>
    `).join('');
  }
  
  searchModal.show();
}

function highlightSearchTerm(text, term) {
  if (!term) return text;
  const regex = new RegExp(`(${term})`, 'gi');
  return text.replace(regex, '<span class="search-highlight">$1</span>');
}

function navigateToSection(section) {
  const searchModalElement = document.getElementById('searchModal');
  const modal = bootstrap.Modal.getInstance(searchModalElement);
  if (modal) {
    modal.hide();
  }
  
  setTimeout(() => {
    const targetElement = document.getElementById(section);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, 300);
}

// Quiz functionality
function startQuiz() {
  currentQuizQuestion = 0;
  quizScore = 0;
  selectedAnswer = null;
  
  const quizModal = new bootstrap.Modal(document.getElementById('quizModal'));
  displayQuestion();
  quizModal.show();
}

function displayQuestion() {
  const question = quizData[currentQuizQuestion];
  const totalQuestions = quizData.length;
  
  const currentQuestionElement = document.getElementById('currentQuestion');
  const totalQuestionsElement = document.getElementById('totalQuestions');
  const questionTextElement = document.getElementById('questionText');
  const quizProgressElement = document.getElementById('quizProgress');
  
  if (currentQuestionElement) currentQuestionElement.textContent = currentQuizQuestion + 1;
  if (totalQuestionsElement) totalQuestionsElement.textContent = totalQuestions;
  if (questionTextElement) questionTextElement.textContent = question.question;
  if (quizProgressElement) {
    quizProgressElement.style.width = `${((currentQuizQuestion + 1) / totalQuestions) * 100}%`;
  }
  
  const answersContainer = document.getElementById('answersContainer');
  if (answersContainer) {
    answersContainer.innerHTML = question.options.map((option, index) => `
      <button class="quiz-option" onclick="selectAnswer(${index})">
        ${option}
      </button>
    `).join('');
  }
  
  const nextButton = document.getElementById('nextQuestion');
  const questionContainer = document.getElementById('questionContainer');
  const quizResults = document.getElementById('quizResults');
  
  if (nextButton) nextButton.style.display = 'none';
  if (questionContainer) questionContainer.style.display = 'block';
  if (quizResults) quizResults.style.display = 'none';
}

function selectAnswer(answerIndex) {
  selectedAnswer = answerIndex;
  const question = quizData[currentQuizQuestion];
  const options = document.querySelectorAll('.quiz-option');
  
  options.forEach((option, index) => {
    option.classList.remove('selected', 'correct', 'incorrect');
    if (index === answerIndex) {
      option.classList.add('selected');
    }
    if (index === question.correct) {
      option.classList.add('correct');
    } else if (index === answerIndex && answerIndex !== question.correct) {
      option.classList.add('incorrect');
    }
  });
  
  if (answerIndex === question.correct) {
    quizScore++;
  }
  
  setTimeout(() => {
    if (currentQuizQuestion < quizData.length - 1) {
      const nextButton = document.getElementById('nextQuestion');
      if (nextButton) {
        nextButton.style.display = 'block';
        nextButton.onclick = nextQuestion;
      }
    } else {
      showQuizResults();
    }
  }, 1000);
}

function nextQuestion() {
  currentQuizQuestion++;
  displayQuestion();
}

function showQuizResults() {
  const questionContainer = document.getElementById('questionContainer');
  const quizResults = document.getElementById('quizResults');
  const finalScoreElement = document.getElementById('finalScore');
  const totalScoreElement = document.getElementById('totalScore');
  const scoreMessageElement = document.getElementById('scoreMessage');
  
  if (questionContainer) questionContainer.style.display = 'none';
  if (quizResults) quizResults.style.display = 'block';
  if (finalScoreElement) finalScoreElement.textContent = quizScore;
  if (totalScoreElement) totalScoreElement.textContent = quizData.length;
  
  const percentage = (quizScore / quizData.length) * 100;
  
  if (scoreMessageElement) {
    if (percentage >= 80) {
      scoreMessageElement.innerHTML = '<div class="alert alert-success">Excellent! You have a strong understanding of ethical hacking concepts.</div>';
    } else if (percentage >= 60) {
      scoreMessageElement.innerHTML = '<div class="alert alert-warning">Good job! Consider reviewing some concepts to improve your knowledge.</div>';
    } else {
      scoreMessageElement.innerHTML = '<div class="alert alert-danger">Keep learning! Review the concepts and try again.</div>';
    }
  }
}

function restartQuiz() {
  startQuiz();
}

// Contact form handling - Fixed success message
function handleContactForm(e) {
  e.preventDefault();
  
  const nameElement = document.getElementById('name');
  const emailElement = document.getElementById('email');
  const subjectElement = document.getElementById('subject');
  const messageElement = document.getElementById('message');
  
  if (!nameElement || !emailElement || !subjectElement || !messageElement) return;
  
  const formData = {
    name: nameElement.value,
    email: emailElement.value,
    subject: subjectElement.value,
    message: messageElement.value,
    timestamp: new Date().toISOString()
  };
  
  // Simulate backend storage
  const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  contacts.push(formData);
  localStorage.setItem('contacts', JSON.stringify(contacts));
  
  // Show success message
  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Message Sent Successfully!';
    submitBtn.disabled = true;
    submitBtn.classList.remove('btn-primary');
    submitBtn.classList.add('btn-success');
    
    // Show notification
    showNotification('Your message has been sent successfully!', 'success');
    
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn-success');
      submitBtn.classList.add('btn-primary');
      
      // Reset form
      nameElement.value = '';
      emailElement.value = '';
      subjectElement.value = '';
      messageElement.value = '';
    }, 3000);
  }
}

// Navigation active link update
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Notification function
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
  notification.style.zIndex = '9999';
  notification.innerHTML = `
    <i class="bi bi-info-circle me-2"></i>
    ${message}
    <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Helper functions for icons
function getPhaseIcon(phaseName) {
  const icons = {
    'Reconnaissance': 'search',
    'Scanning': 'radar',
    'Gaining Access': 'key',
    'Maintaining Access': 'arrow-repeat',
    'Clearing Tracks': 'eraser',
    'Reporting': 'file-earmark-text'
  };
  return icons[phaseName] || 'circle';
}

function getCategoryIcon(category) {
  const icons = {
    'Network Scanning': 'wifi',
    'Vulnerability Assessment': 'bug',
    'Exploitation Framework': 'tools',
    'Web Application Testing': 'globe',
    'Network Analysis': 'graph-up',
    'Password Cracking': 'lock'
  };
  return icons[category] || 'gear';
}

function getIndustryIcon(industry) {
  const icons = {
    'Financial Services': 'bank',
    'Healthcare': 'heart-pulse',
    'Government': 'building',
    'E-commerce': 'cart'
  };
  return icons[industry] || 'building';
}

function getTrendIcon(trend) {
  const icons = {
    'AI-Powered Cybersecurity': 'robot',
    'Cloud Security': 'cloud',
    'IoT Security': 'wifi',
    'Quantum Computing Threats': 'cpu'
  };
  return icons[trend] || 'lightbulb';
}

// Track page load analytics
document.addEventListener('DOMContentLoaded', function() {
  const events = JSON.parse(localStorage.getItem('analytics') || '[]');
  events.push({
    event: 'page_load',
    timestamp: Date.now(),
    theme: currentTheme
  });
  localStorage.setItem('analytics', JSON.stringify(events));
});