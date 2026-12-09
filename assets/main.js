const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

if (toggle && links) {
  const closeMenu = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!links.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

const current = location.pathname.split("/").filter(Boolean).pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === current || (current === "index.html" && href === "index.html")) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

const year = document.querySelector("[data-year]");
if (year) {
  year.textContent = new Date().getFullYear();
}

const gangaReplies = [

  // 1. GREETINGS
  {
    keys: ["hi", "hello", "hey", "hii", "helo", "good morning", "good afternoon", "good evening", "namaste", "namaskar", "how are you", "kaise ho", "kya haal", "sup"],
    text: "Hello! I'm Ganga, the AI assistant of UcyAegis. I'm here to help you explore cybersecurity, understand digital threats, improve security awareness, and discover UcyAegis products and solutions. What would you like to explore today?"
  },

  // 2. IDENTITY
  {
    keys: ["who are you", "your name", "introduce yourself", "what are you", "ganga ai", "about ganga", "who created you"],
    text: "I'm Ganga, the AI assistant of UcyAegis. I'm designed to help individuals and organizations understand cybersecurity, digital threats, security awareness, and UcyAegis solutions. Think of me as your digital cybersecurity guide."
  },

  // 3. ABOUT UCYAEGIS
  {
    keys: ["ucyaegis", "about company", "your company", "company profile", "what is ucyaegis", "organization", "who founded", "founder", "mission", "vision"],
    text: "UcyAegis is a cybersecurity technology company focused on building security products, connected platforms, and cybersecurity solutions. Our vision is to make practical cybersecurity more accessible through intelligent technology, continuous innovation, and security awareness."
  },

  // 4. PRODUCTS
  {
    keys: ["product", "products", "platform", "software", "security tool", "your tools", "solutions", "product portfolio", "saas"],
    text: "UcyAegis is developing a connected cybersecurity product ecosystem. Our flagship product is PhisAegis, focused on phishing and email threat defense. Our broader vision includes integrated detection, security intelligence, centralized dashboards, and reporting through the UcyAegis Platform."
  },

  // 5. PHISAEGIS
  {
    keys: ["phishaegis", "phishing detector", "phishing protection", "phishing detection", "malicious url", "suspicious link", "url scanner", "email scanner", "link checker"],
    text: "PhisAegis is the flagship cybersecurity product of UcyAegis. It is being developed to identify phishing URLs, suspicious email indicators, malicious redirects, and potential brand impersonation. The goal is to provide intelligent threat analysis, security alerts, and centralized reporting. PhisAegis is currently in development."
  },

  // 6. PRICING
  {
    keys: ["price", "cost", "pricing", "fees", "subscription", "monthly plan", "annual plan", "budget", "payment", "free trial"],
    text: "UcyAegis pricing depends on the product, deployment requirements, number of users or devices, and selected features. For accurate pricing, early access, or a customized quotation, please contact our team through the Contact page."
  },

  // 7. SERVICES
  {
    keys: ["service", "services", "security audit", "vapt", "pentest", "penetration testing", "web application testing", "security assessment", "maintenance", "retainer"],
    text: "UcyAegis offers cybersecurity services including Website Security Audits, Web Application VAPT, Website Security Maintenance, Incident Response, and Security Retainers. Our objective is to help organizations identify vulnerabilities, improve security posture, and reduce cyber risks."
  },

  // 8. ETHICAL HACKING
  {
    keys: ["ethical hacking", "hacking", "hacker", "white hat", "black hat", "red team", "blue team", "purple team", "penetration tester", "bug bounty"],
    text: "Ethical hacking involves legally identifying and validating security weaknesses with proper authorization. It includes reconnaissance, vulnerability assessment, controlled exploitation, impact analysis, and responsible reporting. Always perform testing within an explicitly authorized scope."
  },

  // 9. WEB SECURITY
  {
    keys: ["website security", "web security", "owasp", "sql injection", "xss", "csrf", "ssrf", "idor", "broken access control", "authentication", "session hijacking", "directory listing"],
    text: "Web application security focuses on protecting websites, APIs, authentication systems, sessions, databases, and user information. Common risks include SQL Injection, Cross-Site Scripting, CSRF, SSRF, IDOR, broken access control, and security misconfiguration. Secure development, regular testing, and proper remediation are essential."
  },

  // 10. NETWORK SECURITY
  {
    keys: ["network security", "firewall", "ports", "tcp", "udp", "dns", "dhcp", "router", "switch", "network scanning", "packet analysis", "wireshark"],
    text: "Network security protects infrastructure, devices, communications, and network services from unauthorized access and attacks. Important areas include firewalls, network segmentation, secure protocols, monitoring, traffic analysis, access control, and vulnerability management."
  },

  // 11. MALWARE
  {
    keys: ["malware", "virus", "trojan", "worm", "spyware", "keylogger", "rootkit", "ransomware", "botnet", "malicious software"],
    text: "Malware is software designed to compromise systems, steal information, disrupt operations, or gain unauthorized access. Common categories include viruses, worms, Trojans, spyware, rootkits, and ransomware. Use updated security software, trusted downloads, backups, and endpoint monitoring to reduce exposure."
  },

  // 12. RANSOMWARE
  {
    keys: ["ransomware", "files encrypted", "data encrypted", "ransom demand", "ransomware attack", "decrypt files"],
    text: "Ransomware can encrypt files and disrupt business operations. If an organization is affected, isolate impacted systems from networks, preserve evidence, protect backups, and activate the incident response process. Avoid rushing into payment decisions. Contact qualified incident responders."
  },

  // 13. PHISHING
  {
    keys: ["phishing", "fake email", "fake website", "scam link", "email fraud", "credential theft", "fake login", "spear phishing", "whaling"],
    text: "Phishing is a social engineering attack where criminals impersonate trusted organizations or individuals to steal credentials, financial information, or sensitive data. Verify sender addresses, inspect URLs, avoid unexpected attachments, and never share OTPs or passwords."
  },

  // 14. SOCIAL ENGINEERING
  {
    keys: ["social engineering", "human hacking", "manipulation", "impersonation", "pretexting", "baiting", "tailgating", "quid pro quo"],
    text: "Social engineering manipulates people into revealing confidential information or performing unsafe actions. Common techniques include impersonation, pretexting, baiting, and phishing. Verification procedures, awareness training, and a healthy level of skepticism help prevent these attacks."
  },

  // 15. SMISHING AND VISHING
  {
    keys: ["smishing", "vishing", "sms fraud", "fake sms", "phone scam", "fraud call", "whatsapp scam", "otp scam", "upi scam"],
    text: "Smishing uses fraudulent SMS messages, while vishing uses deceptive voice calls. Attackers may impersonate banks, delivery services, government agencies, or technical support. Never share OTPs, PINs, passwords, or banking information with callers or through suspicious links."
  },

  // 16. QR CODE SECURITY
  {
    keys: ["qr code", "quishing", "qr phishing", "fake qr", "scan qr", "malicious qr"],
    text: "QR phishing, also called quishing, uses malicious QR codes to redirect victims to fraudulent websites. Before opening a QR destination, inspect the displayed URL, verify the source, and avoid entering sensitive information on unfamiliar websites."
  },

  // 17. EMAIL SECURITY
  {
    keys: ["email security", "spoofing", "email spoofing", "spf", "dkim", "dmarc", "business email compromise", "bec", "email protection"],
    text: "Email security protects users against phishing, spoofing, malicious attachments, impersonation, and business email compromise. SPF, DKIM, and DMARC help authenticate email domains. Multi-factor authentication and employee awareness provide additional protection."
  },

  // 18. PASSWORD SECURITY
  {
    keys: ["password", "strong password", "password manager", "weak password", "credential", "password security", "brute force", "credential stuffing"],
    text: "Use long, unique passwords for every account. A password manager can help generate and securely store them. Enable multi-factor authentication, avoid password reuse, and never share credentials. If a password is compromised, change it immediately."
  },

  // 19. MFA SECURITY
  {
    keys: ["mfa", "2fa", "two factor", "multi factor", "authentication app", "passkey", "otp security", "push bombing"],
    text: "Multi-Factor Authentication adds another layer of protection beyond passwords. Authenticator applications, passkeys, and hardware security keys can improve account security. Never approve unexpected authentication requests."
  },

  // 20. DATA PRIVACY
  {
    keys: ["data privacy", "data protection", "personal data", "sensitive information", "data leak", "data breach", "privacy", "confidentiality"],
    text: "Data privacy focuses on protecting personal and sensitive information from unauthorized collection, exposure, and misuse. Organizations should implement access controls, encryption, data minimization, secure storage, retention policies, and incident response procedures."
  },

  // 21. EMPLOYEE AWARENESS
  {
    keys: ["awareness", "security awareness", "employee awareness", "cyber awareness", "human error", "security culture", "employee training", "staff awareness"],
    text: "Cybersecurity awareness is essential because technology alone cannot prevent every attack. Employees should learn to identify phishing, suspicious attachments, impersonation, fraudulent calls, unsafe downloads, weak passwords, and social engineering. Regular training and authorized phishing simulations help build a stronger security culture."
  },

  // 22. AWARENESS FOR EVERYONE
  {
    keys: ["how to stay safe", "stay safe online", "internet safety", "online safety", "protect myself", "cyber safety", "digital safety", "safe browsing"],
    text: "Here are essential cybersecurity habits for everyone: 1. Use unique passwords. 2. Enable MFA. 3. Never share OTPs. 4. Verify suspicious links. 5. Avoid unknown downloads. 6. Keep devices updated. 7. Use secure Wi-Fi. 8. Back up important files. 9. Protect personal information. 10. Report suspicious activity immediately."
  },

  // 23. DEEPFAKE
  {
    keys: ["deepfake", "ai voice scam", "fake video", "voice cloning", "ai fraud", "synthetic media", "fake identity"],
    text: "Deepfake attacks use AI-generated or manipulated audio, video, or images to impersonate real people. Always verify unusual financial requests through a separate trusted communication channel. A familiar voice or video is not sufficient proof of identity."
  },

  // 24. PUBLIC WIFI
  {
    keys: ["public wifi", "public wi-fi", "free wifi", "hotel wifi", "airport wifi", "open network"],
    text: "Public Wi-Fi can expose users to risks such as rogue access points, insecure connections, and traffic interception. Prefer trusted networks, use HTTPS websites, keep sharing disabled, avoid sensitive transactions on unknown networks, and use a reputable VPN when appropriate."
  },

  // 25. MOBILE SECURITY
  {
    keys: ["mobile security", "android security", "iphone security", "phone hacked", "mobile malware", "app permissions", "smartphone security"],
    text: "Mobile security starts with installing applications from trusted stores, reviewing permissions, enabling screen locks, keeping operating systems updated, and avoiding unknown APK files. Enable device tracking and backups, and remove applications you no longer trust."
  },

  // 26. CLOUD SECURITY
  {
    keys: ["cloud security", "aws security", "azure security", "google cloud", "cloud misconfiguration", "cloud storage", "cloud computing"],
    text: "Cloud security protects applications, workloads, identities, storage, and infrastructure hosted in cloud environments. Important practices include least-privilege access, MFA, encryption, secure configurations, logging, backups, and continuous monitoring."
  },

  // 27. AI SECURITY
  {
    keys: ["ai security", "artificial intelligence security", "llm security", "prompt injection", "model security", "ai hacking", "chatbot security"],
    text: "AI security focuses on protecting AI systems, their data, models, integrations, and users. Risks include prompt injection, sensitive data exposure, insecure output handling, model abuse, and excessive permissions. Secure design, access controls, testing, and continuous monitoring are important."
  },

  // 28. IoT SECURITY
  {
    keys: ["iot security", "smart devices", "smart home", "camera security", "cctv hacking", "connected devices"],
    text: "IoT security protects connected devices such as cameras, sensors, smart appliances, and industrial equipment. Change default credentials, install firmware updates, isolate IoT devices on separate networks, disable unnecessary services, and monitor unusual activity."
  },

  // 29. BACKUP SECURITY
  {
    keys: ["backup", "data backup", "restore data", "recovery", "disaster recovery", "business continuity", "3-2-1 backup"],
    text: "Backups are critical for recovering from ransomware, accidental deletion, hardware failure, and other incidents. Follow the 3-2-1 backup principle: keep three copies of data, on two different media types, with one copy stored off-site. Test restoration regularly."
  },

  // 30. INCIDENT RESPONSE
  {
    keys: ["incident", "breach", "hacked", "compromised", "unauthorized access", "ransomware attack", "urgent", "security incident"],
    text: "If you suspect a cyber incident, isolate affected systems where safe, preserve logs and evidence, secure compromised accounts, and avoid deleting files or making unnecessary changes. Activate your incident response plan and contact qualified security professionals for assistance."
  },

  // 31. VULNERABILITY MANAGEMENT
  {
    keys: ["vulnerability", "vulnerabilities", "cve", "zero day", "patch management", "security weakness", "misconfiguration", "exposed service"],
    text: "Vulnerability management involves identifying, assessing, prioritizing, and remediating security weaknesses. Organizations should maintain an asset inventory, perform regular scanning, review CVEs, prioritize exploitable risks, apply patches, and validate remediation."
  },

  // 32. SOC
  {
    keys: ["soc", "security operations center", "soc analyst", "siem", "log monitoring", "security monitoring", "threat detection"],
    text: "A Security Operations Center monitors, detects, investigates, and responds to security incidents. SOC teams work with SIEM platforms, endpoint telemetry, threat intelligence, log analysis, alert triage, and incident response workflows."
  },

  // 33. THREAT INTELLIGENCE
  {
    keys: ["threat intelligence", "ioc", "indicators of compromise", "threat hunting", "apt", "cyber threat", "attack intelligence"],
    text: "Cyber Threat Intelligence helps organizations understand adversaries, their techniques, infrastructure, and indicators of compromise. It supports threat hunting, detection engineering, risk assessment, and informed defensive decisions."
  },

  // 34. MITRE ATT&CK
  {
    keys: ["mitre", "mitre att&ck", "attack framework", "tactics", "techniques", "ttps", "attack techniques"],
    text: "MITRE ATT&CK is a knowledge base of adversary tactics and techniques based on real-world observations. Security professionals use it for threat modelling, detection engineering, threat hunting, security assessments, and evaluating defensive coverage."
  },

  // 35. COMPLIANCE
  {
    keys: ["compliance", "iso 27001", "gdpr", "soc 2", "pci dss", "hipaa", "grc", "audit readiness", "risk management"],
    text: "Cybersecurity compliance helps organizations establish and demonstrate appropriate security controls. Important frameworks include ISO 27001, SOC 2, GDPR, PCI DSS, and HIPAA where applicable. UcyAegis aims to support compliance visibility and evidence-oriented reporting through its platform and security expertise."
  },

  // 36. TRAINING
  {
    keys: ["training", "certification", "course", "learn cybersecurity", "student", "cybersecurity career", "internship training", "workshop"],
    text: "UcyAegis offers cybersecurity learning programs designed around practical knowledge and hands-on experience. Learning areas include Cybersecurity Foundations, Ethical Hacking, SOC Analysis, Web Application Security, Cloud Security, and Governance, Risk and Compliance. Contact our team for current course availability."
  },

  // 37. CAREERS
  {
    keys: ["career", "job", "internship", "hiring", "vacancy", "recruitment", "work with you", "join ucyaegis"],
    text: "Interested in joining UcyAegis? Opportunities may include cybersecurity research, security analysis, engineering, product development, training, and internships. Visit our Careers section or Contact page to enquire about current opportunities."
  },

  // 38. CONTACT
  {
    keys: ["contact", "email", "phone", "call", "demo", "talk to team", "support", "early access", "partnership"],
    text: "You can connect with UcyAegis through the Contact page for product enquiries, PhisAegis early access, platform demonstrations, cybersecurity services, training, partnerships, and career opportunities."
  },

  // 39. THANK YOU
  {
    keys: ["thank you", "thanks", "thankyou", "shukriya", "dhanyawad", "great help", "helpful"],
    text: "You're welcome! I'm always here to help you understand cybersecurity and explore safer digital practices. Stay aware, stay secure. — Ganga AI | UcyAegis"
  },

  // 40. GOODBYE
  {
    keys: ["bye", "goodbye", "see you", "talk later", "exit", "see ya"],
    text: "It was great talking with you! Stay alert, stay informed, and stay secure. See you again. — Ganga AI, UcyAegis"
  },

  // 41. DEFAULT RESPONSE
  {
    keys: [],
    text: "That's an interesting question. I can help with cybersecurity concepts, phishing, ethical hacking, web security, network security, malware, cloud security, AI security, employee awareness, compliance, and UcyAegis solutions. Could you share a little more context so I can guide you in the right direction?"
  }

];

function createGangaAi() {
  if (document.querySelector(".ganga-ai")) return;

  const widget = document.createElement("section");
  widget.className = "ganga-ai";
  widget.setAttribute("aria-label", "Ganga AI 24/7 support");
  widget.innerHTML = `
    <div class="ganga-panel" role="dialog" aria-label="Ganga AI support chat">
      <div class="ganga-head">
        <div class="ganga-profile">
          <img class="ganga-avatar" src="assets/ganga-ai.jpeg" alt="Ganga AI assistant">
          <div>
            <span class="ganga-title">Ganga AI</span>
            <span class="ganga-status">UcyAegis website guide</span>
          </div>
        </div>
        <button class="ganga-close" type="button" aria-label="Close Ganga AI">&times;</button>
      </div>
      <div class="ganga-body" aria-live="polite">
        <div class="ganga-message bot">Hi, I am Ganga AI. I can help with PhisAegis, the UcyAegis Platform, our security services, training, pricing, and urgent incident guidance.</div>
        <div class="ganga-chips">
          <button class="ganga-chip" type="button" data-question="I want product details">Products</button>
          <button class="ganga-chip" type="button" data-question="I need a security service">Services</button>
          <button class="ganga-chip" type="button" data-question="Tell me about training and certification">Training</button>
          <button class="ganga-chip" type="button" data-question="I need urgent incident support">Incident help</button>
        </div>
      </div>
      <form class="ganga-foot">
        <input class="ganga-input" name="ganga-message" type="text" autocomplete="off" placeholder="Ask Ganga AI..." aria-label="Message for Ganga AI">
        <button class="ganga-send" type="submit" aria-label="Send message">Send</button>
        <span class="ganga-note">For real-time human response, submit details on the Contact page.</span>
      </form>
    </div>
    <button class="ganga-launch" type="button" aria-label="Open Ganga AI support">
      <img src="assets/ganga-ai.jpeg" alt="">
      <span><strong>Ganga AI</strong><span>Website guide</span></span>
    </button>
  `;

  document.body.appendChild(widget);
  const greeting = document.createElement("div");
  greeting.className = "ganga-greeting";
  greeting.innerHTML = '<button type="button" aria-label="Dismiss greeting">×</button><strong>Hi, I’m Ganga AI!</strong>Need help finding a product, service or training path? I can point you in the right direction.';
  widget.appendChild(greeting);
  greeting.querySelector("button").addEventListener("click", () => greeting.remove());
  window.setTimeout(() => { if (greeting.isConnected) greeting.remove(); }, 9000);

  const panelBody = widget.querySelector(".ganga-body");
  const form = widget.querySelector(".ganga-foot");
  const input = widget.querySelector(".ganga-input");
  const launch = widget.querySelector(".ganga-launch");
  const close = widget.querySelector(".ganga-close");

  const addMessage = (text, type) => {
    const message = document.createElement("div");
    message.className = `ganga-message ${type}`;
    message.textContent = text;
    panelBody.appendChild(message);
    panelBody.scrollTop = panelBody.scrollHeight;
  };

  const getReply = (question) => {
    const lower = question.toLowerCase();
    const match = gangaReplies.find((reply) => reply.keys.some((key) => lower.includes(key)));
    if (match) return match.text;
    return "I can help with PhisAegis, the UcyAegis Platform, our security services, training, certifications, incidents, and contact guidance. Please share a little more detail, or use the Contact page for a direct enquiry.";
  };

  const ask = (question) => {
    const clean = question.trim();
    if (!clean) return;
    addMessage(clean, "user");
    input.value = "";
    window.setTimeout(() => addMessage(getReply(clean), "bot"), 260);
  };

  launch.addEventListener("click", () => {
    widget.classList.add("open");
    if (greeting.isConnected) greeting.remove();
    input.focus();
  });

  close.addEventListener("click", () => {
    widget.classList.remove("open");
  });

  widget.querySelectorAll(".ganga-chip").forEach((chip) => {
    chip.addEventListener("click", () => ask(chip.dataset.question || chip.textContent));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input.value);
  });
}

createGangaAi();

// Homepage feature carousel — accessible controls, reduced-motion support and pause-on-hover.
(function initHomeShowcase() {
  const root = document.querySelector(".home-showcase");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll(".showcase-slide"));
  const dots = Array.from(root.querySelectorAll(".showcase-dot"));
  const previous = root.querySelector(".showcase-prev");
  const next = root.querySelector(".showcase-next");
  if (!slides.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let active = Math.max(0, slides.findIndex((slide) => slide.classList.contains("active")));
  let timer = null;
  let paused = reduceMotion;

  function show(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle("active", selected);
      slide.setAttribute("aria-hidden", String(!selected));
    });
    dots.forEach((dot, i) => {
      const selected = i === active;
      dot.classList.toggle("active", selected);
      dot.setAttribute("aria-current", selected ? "true" : "false");
    });
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    if (paused || slides.length < 2) return;
    timer = window.setInterval(() => show(active + 1), 6000);
  }

  previous?.addEventListener("click", () => { show(active - 1); start(); });
  next?.addEventListener("click", () => { show(active + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) start();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  root.querySelectorAll("[data-open-ganga]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".ganga-launch")?.click();
    });
  });

  show(active);
  start();
})();
