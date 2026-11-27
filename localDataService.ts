
import { QuizQuestion, PhishingScenario, Difficulty } from '../types';

/**
 * Robust Local Dataset for Cyber IQ (Quiz)
 * Expanded to 4 unique entries per difficulty.
 */
export const LOCAL_QUIZ_DATA: Record<Difficulty, QuizQuestion[]> = {
  Easy: [
    {
      question: "Which of these is the most secure way to protect your online accounts?",
      options: ["Using the same password everywhere", "Enabling Multi-Factor Authentication (MFA)", "Writing passwords on a sticky note", "Sharing passwords with best friends"],
      correctIndex: 1,
      explanation: "MFA adds a second layer of security, making it much harder for hackers to get in even if they have your password."
    },
    {
      question: "You see a link in an email that looks slightly 'off' (e.g., g00gle.com). What should you do?",
      options: ["Click it to see where it goes", "Forward it to everyone", "Do not click and report it", "Type your password to test it"],
      correctIndex: 2,
      explanation: "Tiny misspellings in URLs are a classic sign of 'typosquatting' phishing attacks."
    },
    {
      question: "What should you do if a website asks for your password over a non-secure 'HTTP' connection?",
      options: ["Enter it anyway", "Check the lock icon first", "Close the site immediately", "Use a fake password"],
      correctIndex: 2,
      explanation: "HTTP connections are unencrypted. Your password could be stolen in transit."
    },
    {
      question: "Which of these is a sign of a strong password?",
      options: ["Your pet's name", "12345678", "A long mix of letters, numbers, and symbols", "Your birthday"],
      correctIndex: 2,
      explanation: "Complexity and length make passwords significantly harder for automated tools to crack."
    }
  ],
  Medium: [
    {
      question: "What is 'Social Engineering' in cybersecurity?",
      options: ["Building a better social media app", "Manipulating people into giving up secrets", "Coding a network firewall", "Optimizing server speed"],
      correctIndex: 1,
      explanation: "Social Engineering focuses on the 'human element,' tricking users via psychology rather than just hacking software."
    },
    {
      question: "What does 'HTTPS' (with the S) signify on a website?",
      options: ["The site is 'Super' fast", "The connection is encrypted", "The site is 100% safe from all viruses", "The site is hosted in Sweden"],
      correctIndex: 1,
      explanation: "HTTPS encrypts the data between your browser and the server, protecting your privacy from eavesdroppers."
    },
    {
      question: "What is 'Phishing' via a phone call called?",
      options: ["Phoning", "Vishing", "Smishing", "Calling"],
      correctIndex: 1,
      explanation: "Vishing (Voice Phishing) is the use of phone calls to trick victims into giving up info."
    },
    {
      question: "Which of these is a sign of a possible computer infection?",
      options: ["Faster performance", "Unexpected pop-ups and slow speeds", "A new desktop background", "Better battery life"],
      correctIndex: 1,
      explanation: "Malware often consumes resources and displays unwanted ads or messages."
    }
  ],
  Hard: [
    {
      question: "Which attack involves an attacker placing themselves between two parties to intercept communication?",
      options: ["DDoS Attack", "Man-in-the-Middle (MITM)", "SQL Injection", "Brute Force"],
      correctIndex: 1,
      explanation: "In an MITM attack, the hacker relays and possibly alters the communication between two parties."
    },
    {
      question: "What is 'Zero-Day' vulnerability?",
      options: ["A bug fixed in 0 days", "A vulnerability unknown to the software vendor", "A bug that happens on the first of the month", "A bug that only affects old computers"],
      correctIndex: 1,
      explanation: "Zero-Day refers to a flaw that is exploited before a patch is available."
    },
    {
      question: "What is the primary goal of a 'Ransomware' attack?",
      options: ["To delete files", "To encrypt files and demand payment", "To steal passwords", "To mine cryptocurrency"],
      correctIndex: 1,
      explanation: "Ransomware holds your data hostage until you pay a ransom (usually in crypto)."
    },
    {
      question: "What does 'Principle of Least Privilege' mean?",
      options: ["Giving everyone admin access", "Giving users only the access they need to work", "Ignoring user permissions", "Giving the CEO all access"],
      correctIndex: 1,
      explanation: "Limiting access reduces the potential damage if an account is compromised."
    }
  ]
};

/**
 * Robust Local Dataset for Mail Guard (Phishing)
 * Expanded to 4 unique entries per difficulty.
 */
export const LOCAL_PHISHING_DATA: Record<Difficulty, PhishingScenario[]> = {
  Easy: [
    {
      sender: "Netflix Billing <billing@netflix-updates-secure.com>",
      subject: "Action Required: Your payment failed",
      body: "We couldn't process your last payment. Please update your credit card at our secure portal to avoid service loss.",
      isPhish: true,
      redFlags: ["Urgent/Threatening tone", "Suspicious sender domain", "Request for financial data"]
    },
    {
      sender: "Amazon Rewards <no-reply@win-amazon-gift.com>",
      subject: "You won a $500 Gift Card!",
      body: "Congratulations! Your account was chosen. Click here to claim your reward before it expires.",
      isPhish: true,
      redFlags: ["Too good to be true", "Urgent deadline", "Generic greeting"]
    },
    {
      sender: "IT Support <support@office-updates.org>",
      subject: "Security Alert: Password Expiring",
      body: "Your corporate password expires in 2 hours. Click here to change it now or you will be locked out.",
      isPhish: true,
      redFlags: ["Artificial urgency", "External link for credentials", "Official looking but fake domain"]
    },
    {
      sender: "Friendly Bank <service@actualbank.com>",
      subject: "Your Monthly Statement is Ready",
      body: "Hello Customer, your monthly statement for October is now available for viewing in your secure online portal. No action required.",
      isPhish: false,
      redFlags: ["Informational only", "No urgent links", "No request for info"]
    }
  ],
  Medium: [
    {
      sender: "Corporate IT <it-alerts@yourcompany.com>",
      subject: "Mandatory Security Software Update",
      body: "All employees must download the attached 'Security_Patch.exe' and run it as Administrator by 5 PM today.",
      isPhish: true,
      redFlags: ["Unexpected attachment", "High urgency", "Executable file request"]
    },
    {
      sender: "HR Department <hr@internal-payroll.net>",
      subject: "Update: New Benefits Policy",
      body: "We have updated the company health benefits. Please log in to the portal at this link to sign the new agreement.",
      isPhish: true,
      redFlags: ["Sense of importance", "External domain for internal task", "Suspicious URL"]
    },
    {
      sender: "System Admin <admin@cloud-storage-sync.com>",
      subject: "Storage Limit Reached",
      body: "Your cloud storage is 99% full. If you do not upgrade within 24 hours, your older files will be deleted. Click here to increase space.",
      isPhish: true,
      redFlags: ["Threat of data loss", "Short time limit", "Direct link to payment"]
    },
    {
      sender: "Microsoft Teams <no-reply@microsoft.com>",
      subject: "Missed Chat Notification",
      body: "You have missed a chat from John Doe. View the message thread here.",
      isPhish: false,
      redFlags: ["Official domain", "Expected behavior", "Standard notification format"]
    }
  ],
  Hard: [
    {
      sender: "Travel Admin <travel@internal-portal.com>",
      subject: "Approved: Your recent flight expense",
      body: "Your expense report for the flight to London has been approved. Please review the attached PDF for the reimbursement schedule.",
      isPhish: false,
      redFlags: ["Expected internal context", "Standard procedure", "No urgent threat"]
    },
    {
      sender: "CEO Office <ceo@yourcompany.co>",
      subject: "Urgent: Project Alpha Inquiry",
      body: "I'm in a meeting and need the confidential figures for Project Alpha. Can you send them over to this personal email address quickly?",
      isPhish: true,
      redFlags: ["CEO Impersonation (Whaling)", "Request for secrets", "Unusual communication channel"]
    },
    {
      sender: "Vendor Support <support@global-supply.com>",
      subject: "Invoice #8849 Overdue",
      body: "Our records show Invoice #8849 is 15 days past due. Please settle this immediately to avoid a 10% late fee. See attached invoice.",
      isPhish: true,
      redFlags: ["Spear phishing", "Financial pressure", "Likely malicious attachment"]
    },
    {
      sender: "Internal Security <security@yourcompany.com>",
      subject: "Annual Cyber Awareness Training",
      body: "It is time for your annual security training. Please complete the module on our internal LMS at your earliest convenience.",
      isPhish: false,
      redFlags: ["Correct internal channel", "No request for credentials", "Expectation of routine task"]
    }
  ]
};
