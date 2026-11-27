
import { Difficulty } from '../types';
import { getQuestions } from './authService';

export interface DefenseOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Attack {
  id: string;
  name: string;
  category: 'IDENTITY' | 'NETWORK' | 'DATA' | 'CODE';
  icon: string; 
  hint: string;
  options: DefenseOption[];
  imageUrl?: string;
  difficulty?: Difficulty;
}

const FALLBACK_ATTACKS: Attack[] = [
  // EASY POOL
  { id: 'e1', name: 'Fake Prize Alert', category: 'IDENTITY', icon: 'zap', difficulty: 'Easy', hint: 'You won a free phone! Just click.', options: [
    { id: 'e1-c', text: 'Close the tab', isCorrect: true, explanation: 'Unsolicited prizes are classic phishing traps.' },
    { id: 'e1-w', text: 'Enter email', isCorrect: false, explanation: 'Never provide info to unverified pop-ups.' },
    { id: 'e1-w2', text: 'Click "Claim"', isCorrect: false, explanation: 'Links can install malware instantly.' },
    { id: 'e1-w3', text: 'Forward to friends', isCorrect: false, explanation: 'Don\'t spread malicious links.' }
  ]},
  { id: 'e2', name: 'Virus Warning', category: 'CODE', icon: 'skull', difficulty: 'Easy', hint: 'A red window says your PC is infected.', options: [
    { id: 'e2-c', text: 'Close browser', isCorrect: true, explanation: 'Scareware uses fear to trick you into downloading viruses.' },
    { id: 'e2-w', text: 'Click "Clean"', isCorrect: false, explanation: 'The "Clean" button is usually the payload.' },
    { id: 'e2-w2', text: 'Call the number', isCorrect: false, explanation: 'Tech support scammers use these numbers.' },
    { id: 'e2-w3', text: 'Pay the fee', isCorrect: false, explanation: 'Never pay for unsolicited "security" fixes.' }
  ]},
  { id: 'e3', name: 'Update Request', category: 'DATA', icon: 'key', difficulty: 'Easy', hint: 'A random app asks for your password.', options: [
    { id: 'e3-c', text: 'Deny and delete', isCorrect: true, explanation: 'Legit apps don\'t ask for passwords via pop-ups.' },
    { id: 'e3-w', text: 'Enter password', isCorrect: false, explanation: 'This is a credential harvesting attempt.' },
    { id: 'e3-w2', text: 'Update later', isCorrect: false, explanation: 'The "Update" button itself could be malicious.' },
    { id: 'e3-w3', text: 'Reset password', isCorrect: false, explanation: 'Only reset via official settings menus.' }
  ]},
  { id: 'e4', name: 'Social Post Tag', category: 'IDENTITY', icon: 'mail', difficulty: 'Easy', hint: 'Tagged in a "shocking" video link.', options: [
    { id: 'e4-c', text: 'Don\'t click, report', isCorrect: true, explanation: 'Shocking tags are used to hijack accounts.' },
    { id: 'e4-w', text: 'Click to see', isCorrect: false, explanation: 'The link leads to a fake login page.' },
    { id: 'e4-w2', text: 'Comment "Fake"', isCorrect: false, explanation: 'Engaging helps the post reach more people.' },
    { id: 'e4-w3', text: 'Share to warn', isCorrect: false, explanation: 'Sharing spreads the malicious link.' }
  ]},
  // MEDIUM POOL
  { id: 'm1', name: 'MFA Fatigue', category: 'IDENTITY', icon: 'key', difficulty: 'Medium', hint: 'Constant login requests on your phone.', options: [
    { id: 'm1-c', text: 'Deny all, report IT', isCorrect: true, explanation: 'Attackers spam MFA hoping you click "Approve" out of annoyance.' },
    { id: 'm1-w', text: 'Approve once', isCorrect: false, explanation: 'One approval is all an attacker needs.' },
    { id: 'm1-w2', text: 'Ignore it', isCorrect: false, explanation: 'Ignoring it means your password is likely compromised.' },
    { id: 'm1-w3', text: 'Turn off phone', isCorrect: false, explanation: 'The breach persists even if your phone is off.' }
  ]},
  { id: 'm2', name: 'USB "Resumes"', category: 'CODE', icon: 'skull', difficulty: 'Medium', hint: 'Found a USB labeled "HR_Resumes".', options: [
    { id: 'm2-c', text: 'Hand to Security', isCorrect: true, explanation: 'USB drops are used to bypass network firewalls.' },
    { id: 'm2-w', text: 'Plug into laptop', isCorrect: false, explanation: 'Malware can execute the moment it\'s plugged in.' },
    { id: 'm2-w2', text: 'Open in Sandbox', isCorrect: false, explanation: 'Unless the sandbox is air-gapped, it\'s still a risk.' },
    { id: 'm2-w3', text: 'Format it', isCorrect: false, explanation: 'Hardware-level attacks (BadUSB) cannot be formatted away.' }
  ]},
  { id: 'm3', name: 'Public Wi-Fi', category: 'NETWORK', icon: 'wifi', difficulty: 'Medium', hint: 'The coffee shop Wi-Fi has no password.', options: [
    { id: 'm3-c', text: 'Use a VPN', isCorrect: true, explanation: 'Open Wi-Fi allows hackers to sniff your traffic (Man-in-the-Middle).' },
    { id: 'm3-w', text: 'Login to Bank', isCorrect: false, explanation: 'Credentials sent over open Wi-Fi can be intercepted.' },
    { id: 'm3-w2', text: 'Accept Certificate', isCorrect: false, explanation: 'Fake certs allow hackers to decrypt your session.' },
    { id: 'm3-w3', text: 'It\'s safe if HTTPS', isCorrect: false, explanation: 'HTTPS helps but cert-stripping can still occur.' }
  ]},
  { id: 'm4', name: 'Admin Impersonation', category: 'DATA', icon: 'shield', difficulty: 'Medium', hint: '"IT Support" calls asking for a code.', options: [
    { id: 'm4-c', text: 'Hang up, call IT', isCorrect: true, explanation: 'Legit IT will never ask for your verification codes.' },
    { id: 'm4-w', text: 'Give the code', isCorrect: false, explanation: 'Codes are for you alone; giving them away bypasses MFA.' },
    { id: 'm4-w2', text: 'Ask for their ID', isCorrect: false, explanation: 'Sophisticated scammers can fake IDs easily.' },
    { id: 'm4-w3', text: 'Verify via email', isCorrect: false, explanation: 'Email can also be spoofed.' }
  ]},
  // HARD POOL
  { id: 'h1', name: 'DNS Poisoning', category: 'NETWORK', icon: 'wifi', difficulty: 'Hard', hint: 'The URL is right, but cert is invalid.', options: [
    { id: 'h1-c', text: 'Abort, switch network', isCorrect: true, explanation: 'DNS poisoning redirects you at the router level.' },
    { id: 'h1-w', text: 'Refresh page', isCorrect: false, explanation: 'Refreshing won\'t fix a poisoned cache.' },
    { id: 'h1-w2', text: 'Bypass cert warning', isCorrect: false, explanation: 'Warnings are your last line of defense.' },
    { id: 'h1-w3', text: 'Check WHOIS', isCorrect: false, explanation: 'WHOIS won\'t show the routing redirection.' }
  ]},
  { id: 'h2', name: 'SQL Injection', category: 'CODE', icon: 'terminal', difficulty: 'Hard', hint: 'Input fields allow special characters.', options: [
    { id: 'h2-c', text: 'Sanitize all inputs', isCorrect: true, explanation: 'Input sanitization prevents database command execution.' },
    { id: 'h2-w', text: 'Limit field length', isCorrect: false, explanation: 'Short commands can still be very destructive.' },
    { id: 'h2-w2', text: 'Use Captcha', isCorrect: false, explanation: 'Captcha stops bots, not malicious manual input.' },
    { id: 'h2-w3', text: 'Encrypt database', isCorrect: false, explanation: 'Encryption doesn\'t stop unauthorized queries.' }
  ]},
  { id: 'h3', name: 'Spear Phishing', category: 'IDENTITY', icon: 'mail', difficulty: 'Hard', hint: 'Email from CEO mentions your current project.', options: [
    { id: 'h3-c', text: 'Verify via Chat/Phone', isCorrect: true, explanation: 'Spear phishing uses research to look extremely convincing.' },
    { id: 'h3-w', text: 'Reply with info', isCorrect: false, explanation: 'The CEO wouldn\'t ask for secrets via insecure email.' },
    { id: 'h3-w2', text: 'Open the Invoice', isCorrect: false, explanation: 'Attachments often contain customized malware.' },
    { id: 'h3-w3', text: 'Forward to HR', isCorrect: false, explanation: 'Report to IT Security instead of forwarding.' }
  ]},
  { id: 'h4', name: 'Supply Chain Attack', category: 'DATA', icon: 'database', difficulty: 'Hard', hint: 'Trusted software update is signed differently.', options: [
    { id: 'h4-c', text: 'Block and verify hash', isCorrect: true, explanation: 'Hackers sometimes compromise vendor updates to spread malware.' },
    { id: 'h4-w', text: 'Install quickly', isCorrect: false, explanation: 'Speed is the enemy of security.' },
    { id: 'h4-w2', text: 'Check the version', isCorrect: false, explanation: 'Attackers can spoof version numbers easily.' },
    { id: 'h4-w3', text: 'Trust the software', isCorrect: false, explanation: 'Never trust, always verify.' }
  ]}
];

class HackerDefenderService {
  private usedIds: Set<string> = new Set();

  /**
   * Fetches exactly 4 UNIQUE questions for the selected difficulty.
   */
  async getHackerVsDefenderQuestions(difficulty: Difficulty): Promise<Attack[]> {
    const poolKey = `hvd_used_${difficulty}`;
    const storedUsed = sessionStorage.getItem(poolKey);
    const used = storedUsed ? JSON.parse(storedUsed) : [];
    
    // 1. Combine dynamic questions from DB with Fallbacks
    const dbQuestions = getQuestions()
      .filter(q => q.type === 'HACKER_DEF' && q.isEnabled && q.difficulty === difficulty)
      .map(q => ({
        id: q.id,
        name: q.text.substring(0, 30) + '...',
        category: 'DATA' as any,
        icon: 'shield',
        difficulty: q.difficulty,
        hint: q.explanation.substring(0, 50) + '...',
        options: q.options.map((opt, i) => ({
          id: `${q.id}-${i}`,
          text: opt,
          isCorrect: i === q.correctIndex,
          explanation: q.explanation
        }))
      }));

    const fullPool = [...dbQuestions, ...FALLBACK_ATTACKS.filter(a => a.difficulty === difficulty)];
    
    // 2. Filter out already used in this session
    let available = fullPool.filter(q => !used.includes(q.id));

    // 3. Reset if pool exhausted
    if (available.length < 4) {
      available = [...fullPool];
      sessionStorage.setItem(poolKey, JSON.stringify([]));
    }

    // 4. Fisher-Yates Shuffle
    const shuffled = [...available];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // 5. Select 4 and update tracking
    const selected = shuffled.slice(0, 4);
    const newUsed = [...used, ...selected.map(s => s.id)];
    sessionStorage.setItem(poolKey, JSON.stringify(newUsed));

    return selected;
  }

  resetSession() {
    sessionStorage.removeItem('hvd_used_Easy');
    sessionStorage.removeItem('hvd_used_Medium');
    sessionStorage.removeItem('hvd_used_Hard');
  }
}

export const hackerDefenderService = new HackerDefenderService();
