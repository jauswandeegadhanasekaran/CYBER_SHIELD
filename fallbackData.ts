
import { QuizQuestion, PhishingScenario } from '../types';

export const FALLBACK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "You receive an email from 'System Admin' asking you to click a link to 'validate your inbox' or it will be deleted. What is this?",
    options: ["A regular maintenance task", "A Phishing attempt", "A system upgrade", "An official warning"],
    correctIndex: 1,
    explanation: "Legitimate admins will never threaten to delete your account via a link-click request. This is a classic 'sense of urgency' phishing tactic."
  },
  {
    question: "What does MFA stand for in security?",
    options: ["Mail Forwarding Address", "Multi-Factor Authentication", "Main Firewall Access", "Managed File Archive"],
    correctIndex: 1,
    explanation: "Multi-Factor Authentication adds a second layer of security beyond just your password."
  },
  {
    question: "Which of these passwords is the strongest?",
    options: ["Password123!", "Qwerty2024", "Blue-Monkey-Jump-77!", "12345678"],
    correctIndex: 2,
    explanation: "Longer passphrases with a mix of words, numbers, and symbols are significantly harder for bots to crack than common patterns."
  }
];

export const FALLBACK_PHISHING_SCENARIOS: PhishingScenario[] = [
  {
    sender: "Netflix Support <billing@netflix-secure-update.com>",
    subject: "Your subscription has been suspended",
    body: "We were unable to process your last payment. Please update your credit card information immediately to avoid service interruption by clicking the link below.",
    isPhish: true,
    redFlags: ["Urgent tone", "Suspicious sender domain", "Link to external site for payment"]
  },
  {
    sender: "Internal IT <it-support@yourcompany.com>",
    subject: "Scheduled Network Maintenance",
    body: "The corporate network will be down for maintenance this Saturday from 2 PM to 4 PM. No action is required from your side.",
    isPhish: false,
    redFlags: ["Informational only", "Known sender", "No request for credentials"]
  }
];
