export interface PronunciationDrillItem {
  id: string;
  word: string;
  phoneticGuide: string;
  ipaHint?: string;
  commonTrap?: string;
  practiceSentence: string;
}

export interface RescuePhraseItem {
  id: string;
  phrase: string;
  whenToUse: string;
}

export interface QaInterviewQuestion {
  id: string;
  code: string;
  title: string;
  question: string;
  keyBullets: [string, string, string];
  fullScript: string;
  coachTip?: string;
}

export interface ReverseInterviewQuestion {
  id: string;
  title: string;
  question: string;
  whyItWorks: string;
}

export interface PreCallChecklistItem {
  id: string;
  label: string;
}

export interface QaInterviewPlaybook {
  id: string;
  trackId: "english-progressive";
  level: "C1";
  title: string;
  subtitle: string;
  pronunciation: PronunciationDrillItem[];
  rescuePhrases: RescuePhraseItem[];
  questions: QaInterviewQuestion[];
  reverseInterview: ReverseInterviewQuestion[];
  preCallChecklist: PreCallChecklistItem[];
  schedulingTips: string[];
}

export const QA_INTERVIEW_PLAYBOOK: QaInterviewPlaybook = {
  id: "en-c1-qa-interview-playbook",
  trackId: "english-progressive",
  level: "C1",
  title: "Senior QA Engineer · Interview Playbook",
  subtitle:
    "Pronunciación clave, 11 respuestas estructuradas (Q1–Q11), Reverse Interview y checklist reutilizable para cualquier entrevista técnica.",
  pronunciation: [
    {
      id: "qa-pron-appium",
      word: "Appium",
      phoneticGuide: "APP-ee-um",
      ipaHint: "/ˈæpiəm/",
      commonTrap: "NOT 'appian'",
      practiceSentence:
        "I design mobile automation frameworks using Appium with Java and TypeScript.",
    },
    {
      id: "qa-pron-accessibility",
      word: "Accessibility",
      phoneticGuide: "ak-ses-ih-BIL-ih-tee",
      ipaHint: "/əkˌses.əˈbɪl.ə.ti/",
      practiceSentence:
        "I integrate accessibility testing alongside functional testing as part of the definition of done.",
    },
    {
      id: "qa-pron-strategy",
      word: "Strategy",
      phoneticGuide: "STRAT-eh-jee",
      ipaHint: "/ˈstræt.ə.dʒi/",
      practiceSentence:
        "My quality strategy starts before the first line of code is written.",
    },
    {
      id: "qa-pron-architecture",
      word: "Architecture",
      phoneticGuide: "AR-kih-tek-cher",
      ipaHint: "/ˈɑːr.kɪ.tek.tʃər/",
      practiceSentence:
        "In the first 30 days I focus on understanding the product and the current testing architecture.",
    },
  ],
  rescuePhrases: [
    {
      id: "qa-rescue-1",
      phrase: "What I mean by that is…",
      whenToUse: "Para reformular una idea técnica con mayor claridad.",
    },
    {
      id: "qa-rescue-2",
      phrase: "To give you a concrete example…",
      whenToUse: "Para aterrizar una respuesta abstracta en un caso real.",
    },
    {
      id: "qa-rescue-3",
      phrase: "The way I think about it is…",
      whenToUse: "Para enmarcar criterio senior y trade-offs antes de opinar.",
    },
    {
      id: "qa-rescue-4",
      phrase: "That's a great question, let me think for a second…",
      whenToUse: "Para ganar 3 segundos de pausa sin llenar el silencio con muletillas.",
    },
  ],
  questions: [
    {
      id: "qa-int-q1",
      code: "Q1",
      title: "Self Introduction & Why [Company]",
      question:
        "Tell me a little bit about yourself and why you're interested in this role.",
      keyBullets: [
        "6+ years in mobile test automation: Appium (Java), WebdriverIO (TypeScript), native/hybrid/responsive on real devices & farms (Kobiton).",
        "Holistic QA mindset: performance, accessibility, security, and usability beyond functional checks.",
        "Strong match with [Company]: UX and accessibility treated as core quality attributes, not optional extras.",
      ],
      fullScript: `"Thanks [Interviewer], great to meet you.

I'm Andrés Silva, a QA engineer with over six years of experience specializing in mobile test automation. I design automation frameworks using Appium with Java and TypeScript with WebdriverIO, and I test across native, hybrid, and web-responsive applications — always on physical devices or device farms like Kobiton, not just simulators.

My testing approach goes beyond functional — I cover performance, accessibility, security, and usability as part of every strategy.

I'm drawn to [Company] because the team treats user experience and accessibility as core quality attributes, not optional extras. That's exactly how I think about QA, so I believe we'd be a strong match."`,
      coachTip:
        "Always start with: 'Thanks [Interviewer], great to meet you.' — gives you 3 seconds to breathe.",
    },
    {
      id: "qa-int-q2",
      code: "Q2",
      title: "Leadership & Mentoring",
      question: "How have you led or mentored junior QA engineers?",
      keyBullets: [
        "Start by understanding the person: motivation and strengths (automation, functional, or soft skills).",
        "Build a growth path with resources + hands-on pair testing explaining thinking in real time.",
        "Teach the 'why' behind decisions (prioritization, non-functional attributes, business impact vs. severity).",
      ],
      fullScript: `"My approach to mentoring starts with understanding the person — what motivates them, whether their strengths lean toward automation, functional testing, or soft skills.

From there I build a growth path. I share resources — videos, guides, hands-on exercises — but more importantly I work alongside them. I do pair testing sessions where we analyze a feature together and I explain my thinking in real time.

I also focus on teaching the 'why' behind testing decisions — why we prioritize certain test cases, why non-functional attributes matter, why a bug's business impact matters as much as its technical severity. That's what moves someone from junior to senior thinking."`,
    },
    {
      id: "qa-int-q3",
      code: "Q3",
      title: "Quality Strategy Beyond Bugs",
      question:
        "How do you define a quality strategy that goes beyond just finding bugs?",
      keyBullets: [
        "Shift-left before code: review requirements to remove ambiguity and define clear acceptance criteria.",
        "Design a risk-based strategy tailored to app type, target audience, and market (e.g., US e-commerce vs. Colombia banking).",
        "Core goal: give the team confidence to ship, not just a list of bugs.",
      ],
      fullScript: `"Quality strategy starts before the first line of code is written. I get involved during requirements review to identify ambiguity and define clear acceptance criteria — that prevents a class of bugs entirely.

From there I design a risk-based strategy. I consider the type of application, the target audience, and the market — an e-commerce app for a US audience has different risk priorities than a banking app for Colombia.

My goal is to give the team confidence to ship — not just a list of bugs."`,
    },
    {
      id: "qa-int-q4",
      code: "Q4",
      title: "Accessibility Testing",
      question: "How do you integrate accessibility testing into your QA strategy?",
      keyBullets: [
        "Built into functional testing and Definition of Done — never an afterthought phase.",
        "Mobile checks: touch target sizes, color contrast, TalkBack (Android), VoiceOver (iOS), labels & focus order.",
        "Accessibility is quality, not just compliance — aligned with [Company]'s values.",
      ],
      fullScript: `"I integrate accessibility testing alongside functional testing — it's not a separate phase, it's part of the definition of done.

On mobile specifically, I validate touch target sizes, color contrast ratios, and screen reader compatibility using TalkBack on Android and VoiceOver on iOS. I also check that interactive elements have meaningful labels and that the navigation order makes sense.

I care about this because accessibility isn't just compliance — it's quality. An app that's unusable for someone with a visual impairment is a broken app. And given that [Company] has a strong focus on accessibility initiatives, this is an area where I'm genuinely aligned with the team's values."`,
      coachTip:
        "If [Interviewer] or [Company] highlights accessibility publicly, connect this answer directly to their product mission.",
    },
    {
      id: "qa-int-q5",
      code: "Q5",
      title: "Physical Device Coverage",
      question: "How do you decide which real devices to test on?",
      keyBullets: [
        "Start from target-country market data (e.g., Colombia vs. US have very different OEM shares).",
        "Matrix covers screen sizes, OS versions (current and N-1 / N-2), and heavy Android OEM skins (Samsung, Xiaomi).",
        "Use device farms like Kobiton to fill coverage gaps beyond local physical devices.",
      ],
      fullScript: `"Device selection starts with market data. I look at which devices are most common in the target country — the device matrix for Colombia is very different from the US, where Xiaomi and Huawei have almost no presence.

I build a coverage matrix that prioritizes screen sizes, OS versions — current and one or two versions back — and manufacturers known for customizing the Android layer, like Samsung or Xiaomi, since those customizations often cause unique bugs.

And when I need broader coverage than local devices allow, I use device farms like Kobiton to fill the gaps."`,
    },
    {
      id: "qa-int-q6",
      code: "Q6",
      title: "AI in Testing",
      question: "How have you incorporated AI tools into your testing strategy?",
      keyBullets: [
        "Use LLMs to accelerate test plan creation and brainstorm edge cases / coverage gaps.",
        "Biggest opportunity in non-functional testing: performance patterns, CPU/memory anomalies, security checks.",
        "Treat AI as a force multiplier, never a replacement for QA judgment.",
      ],
      fullScript: `"I've been integrating AI tools into my workflow in a few practical ways. I use LLMs to accelerate test plan creation — especially for generating edge case scenarios I might not think of immediately. It's a good thinking partner for coverage analysis.

Where I see the biggest opportunity is in non-functional testing — using AI to analyze performance patterns, detect anomalies in CPU or memory consumption, or automate security checks that would otherwise require manual effort.

The key is treating AI as a force multiplier, not a replacement for QA judgment."`,
    },
    {
      id: "qa-int-q7",
      code: "Q7",
      title: "API & BFF Testing",
      question: "How do you approach testing a BFF service layer?",
      keyBullets: [
        "Focus on the contract: keep mobile client expectations and BFF payloads strictly in sync.",
        "3 testing levels: BFF endpoints directly (Postman), downstream integration (errors/timeouts), and E2E with HTTPS interceptor.",
        "Protects critical flows like commerce checkout where bad error states break UX.",
      ],
      fullScript: `"When testing a BFF layer, my focus is on the contract — making sure what the mobile client expects and what the service delivers stay in sync.

I test at three levels: the BFF endpoints directly using Postman, the integration with downstream services to validate error handling and timeouts, and the full end-to-end flow using an HTTPS interceptor to capture real app traffic.

That combination gives me confidence that the frontend and backend are truly in sync — especially for commerce flows where a bad error state can break the checkout experience."`,
    },
    {
      id: "qa-int-q8",
      code: "Q8",
      title: "Disagreement with Developer",
      question:
        "How do you handle it when a developer disagrees with your bug severity assessment?",
      keyBullets: [
        "Lead with data, user experience, and business risk — never personal opinion.",
        "Concrete numbers example: a crash on one OEM model matters hugely if it holds 30% market share.",
        "Stay collaborative (devs are partners), yet stand firm with evidence when risk is real.",
      ],
      fullScript: `"I lead with data and user impact, not opinion. If I assess a bug as high severity, I reframe the conversation around what the user experiences and what the business risk is.

For example, a crash on a specific Xiaomi model might seem low priority statistically, but if that model has 30% market share in the target country, the business impact is significant. I make that case with concrete numbers.

I stay collaborative — developers are partners, not the opposition. But I don't back down when the risk is real. I just make sure I can back it up with evidence."`,
    },
    {
      id: "qa-int-q9",
      code: "Q9",
      title: "First 90 Days",
      question: "What does success look like for you in the first 90 days?",
      keyBullets: [
        "Days 1–30: listen and understand product, team dynamics, testing architecture, and top quality gaps.",
        "Days 31–60: turn diagnosis into action — coverage improvements, automation candidates, QA-eng alignment.",
        "Days 61–90: deliver tangible impact the team can point to as proof QA is stronger.",
      ],
      fullScript: `"In the first 30 days I focus on listening and understanding — the product, the team dynamics, the current testing architecture, and where the biggest quality gaps are. I don't come in with solutions before I understand the problems.

By day 60 I want to have a clear picture of what needs to change and start contributing meaningfully — improving test coverage, identifying automation opportunities, or establishing better communication between QA and engineering.

By day 90 I want to have delivered something tangible the team can point to and say QA is stronger because of this hire."`,
    },
    {
      id: "qa-int-q10",
      code: "Q10",
      title: "Automate vs Manual",
      question:
        "How do you decide what to automate versus what to test manually?",
      keyBullets: [
        "Risk × frequency matrix: high-risk, repeatable release flows -> automate; exploratory/judgment -> manual.",
        "Mobile stability check: avoid automating rapidly changing flows; prefer a smaller reliable suite over a flaky big one.",
        "Automation frees humans for exploratory testing, usability, and edge-case thinking.",
      ],
      fullScript: `"I use a risk and frequency matrix. If a scenario is high risk and runs every release cycle, it's a strong automation candidate. If it's exploratory or requires human judgment, manual is more efficient.

For mobile specifically I also consider stability — automating a flow that changes every sprint creates maintenance debt that slows the team down. I prefer a smaller, stable automated suite that runs reliably over a large suite that's constantly broken.

The goal of automation is to free up human testers for things machines can't do — exploratory testing, usability evaluation, edge case thinking."`,
    },
    {
      id: "qa-int-q11",
      code: "Q11",
      title: "Real Device Bug Example",
      question:
        "Tell me about a bug you found on a real device that would have been impossible to catch on a simulator.",
      keyBullets: [
        "Banking app biometric enrollment crashed exclusively on real Xiaomi devices (never on emulators or other OEMs).",
        "Documented, replicated across Xiaomi models, and coordinated with the biometric library team.",
        "Analyzed device logs to pinpoint a Xiaomi biometric callback compatibility defect.",
      ],
      fullScript: `"In a banking application, we were implementing biometric authentication for user enrollment. The app crashed specifically on Xiaomi devices — not on any other brand, and not on any emulator.

When the user tried to open the biometric scanner during enrollment, the app would crash immediately. I documented the behavior, communicated it to the team that owned the biometric library, and focused on replicating it across different Xiaomi models.

I analyzed the device logs to understand which process was failing during the authentication flow. That gave the development team the exact information they needed — it turned out to be a compatibility problem with how Xiaomi handles the biometric callback.

That's a clear example of something a simulator would never have caught."`,
    },
  ],
  reverseInterview: [
    {
      id: "qa-rev-1",
      title: "Question 1 — Quality process",
      question:
        "How does the QA team currently get involved during the discovery and requirements phase — before development starts?",
      whyItWorks: "Shows you think about prevention, not just testing.",
    },
    {
      id: "qa-rev-2",
      title: "Question 2 — Accessibility & Engineering Craft",
      question:
        "I noticed [Company] has a strong focus on accessibility initiatives. How is that currently embedded in the team's workflow, and where do you see the biggest opportunity to improve it?",
      whyItWorks:
        "Demonstrates deep preparation about [Company] and [Interviewer]'s priorities, not generic research.",
    },
  ],
  preCallChecklist: [
    {
      id: "qa-pre-1",
      label: "Read all scripts out loud once, completely, in order",
    },
    {
      id: "qa-pre-2",
      label: "Practice the key pronunciation words 20 times each",
    },
    {
      id: "qa-pre-3",
      label: "Prepare your physical setup: quiet room, good lighting, headphones",
    },
    {
      id: "qa-pre-4",
      label: "Test video call connection (camera & mic) 30 minutes before",
    },
    {
      id: "qa-pre-5",
      label: "Have a glass of water nearby",
    },
    {
      id: "qa-pre-6",
      label:
        "Remember: [Interviewer] already decided to hire someone. Your job is not to impress — it's to confirm.",
    },
  ],
  schedulingTips: [
    "Best days: Tuesday, Wednesday, or Thursday — avoid Monday and Friday.",
    "Best time: 2pm–4pm EST (1pm–3pm Colombia) — [Interviewer] will be fresh and focused.",
    "Book within the next 3–4 days to keep the momentum from the previous interview.",
  ],
};
