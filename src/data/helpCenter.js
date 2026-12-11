export const helpCategories = [
  {
    id: 'cat-getting-started',
    icon: 'rocket_launch',
    title: 'Getting Started',
    summary: 'Create your account, complete your learner profile, and navigate the curriculum library.',
    details: [
      'Setting up your display name for official certificates',
      'Choosing your primary discipline focus and learning pace',
      'Bookmarking courses and reading resources across devices',
    ],
    articleId: 'getting-started',
  },
  {
    id: 'cat-billing',
    icon: 'receipt_long',
    title: 'Billing & Payments',
    summary: 'View invoices, request refunds, update payment methods, or manage your Elite Pass.',
    details: [
      'Downloading PDF invoices with company VAT details',
      'Understanding annual Elite Pass renewal reminders',
      '14-day refund eligibility for individual courses',
    ],
    articleId: 'billing',
  },
  {
    id: 'cat-certifications',
    icon: 'workspace_premium',
    title: 'Certifications',
    summary: 'Download verified certificates, copy your credential URL, and add credentials to LinkedIn.',
    details: [
      'Submitting capstone assessments for instructor review',
      'Exporting high-resolution print and digital certificates',
      'Permanent public credential verification links',
    ],
    articleId: 'certifications',
  },
  {
    id: 'cat-courses',
    icon: 'menu_book',
    title: 'Courses & Content',
    summary: 'Access enrolled curricula, downloadable workbooks, and curated reading lists.',
    details: [
      'Self-paced lifetime access to purchased masterclasses',
      'Downloading companion PDF guides and grid templates',
      'Tracking syllabus milestones across discipline tracks',
    ],
    articleId: 'getting-started',
  },
  {
    id: 'cat-account',
    icon: 'manage_accounts',
    title: 'Account & Profile',
    summary: 'Edit display name, photo, bio, email preferences, and public portfolio links.',
    details: [
      'Updating your professional links and learner biography',
      'Managing weekly digest and release notifications',
      'Exporting or deleting your account data upon request',
    ],
    articleId: 'getting-started',
  },
  {
    id: 'cat-technical',
    icon: 'build',
    title: 'Technical Issues',
    summary: 'Browser compatibility, HD video playback fixes, and connection troubleshooting.',
    details: [
      'Supported browsers: Chrome, Safari, Firefox, and Edge',
      'Resolving ad-blocker conflicts with embedded video players',
      'Clearing local cache and verifying network bandwidth',
    ],
    articleId: 'technical',
  },
];

export const faqs = [
  {
    id: 'faq-1',
    question: 'How do I enroll in a curriculum?',
    answer:
      'Browse the Curricula catalog, open any masterclass to review its syllabus, and click Add to Cart or Enroll. Individual courses grant lifetime access immediately after enrollment.',
  },
  {
    id: 'faq-2',
    question: 'What is included in the Winter Elite Pass?',
    answer:
      'The Elite Pass is an annual all-access membership unlocking all 24 executive masterclasses, all 5 certification tracks, and every Elite-tier e-book and research paper in the Library.',
  },
  {
    id: 'faq-3',
    question: 'Can I request a refund if a course is not right for me?',
    answer:
      'Yes. We offer a 14-day refund window on individual course enrollments with less than 20% lesson completion. Contact support with your invoice number to initiate a refund.',
  },
  {
    id: 'faq-4',
    question: 'Do Editorial Academy certifications expire?',
    answer:
      'No. Every issued certification is permanent and remains publicly verifiable via its unique Credential ID, even if you later pause or cancel your annual membership.',
  },
  {
    id: 'faq-5',
    question: 'Can I access courses and library readings on mobile devices?',
    answer:
      'Yes. All masterclasses, syllabi, and library resources are fully responsive and optimized for modern mobile and tablet browsers.',
  },
];

export const helpArticles = {
  'getting-started': {
    id: 'getting-started',
    tag: 'Getting Started',
    title: 'How to set up your learner profile from scratch',
    intro:
      'Your learner profile is your identity on The Editorial Academy—it ensures your certifications are accurately attributed and helps surface the most relevant curricula.',
    steps: [
      'Sign in and open your learner profile menu in the top-right corner.',
      'Upload a clean square portrait (at least 400×400px) for crisp display across devices.',
      'Enter your full display name exactly as you want it printed on issued certificates.',
      'Add your portfolio or LinkedIn URL so peers and instructors can view your work.',
      'Select your primary discipline focus to tailor Library and Curricula recommendations.',
    ],
    tipTitle: 'Pro Tip',
    tipText:
      'Previously issued certificates retain the display name active at the time of issuance. Double-check spelling before completing your final track assessment.',
  },
  billing: {
    id: 'billing',
    tag: 'Billing',
    title: 'Understanding your invoice and payment schedule',
    intro:
      'Every purchase generates an itemized PDF invoice accessible from your account billing dashboard, suitable for corporate reimbursement or VAT reporting.',
    steps: [
      'Open Account → Billing & Payments to review your chronological transaction history.',
      'Download any invoice as a formatted PDF showing item description, tax, and payment method.',
      'For Elite Pass holders, renewal reminders are dispatched 7 days prior to the annual billing date.',
      'Cancel or switch plans anytime before renewal without penalty.',
    ],
    tipTitle: 'Need a Custom Corporate Invoice?',
    tipText:
      'Contact support within 48 hours of purchase with your company name and VAT/tax ID to receive a revised invoice.',
  },
  certifications: {
    id: 'certifications',
    tag: 'Certifications',
    title: 'Sharing your credential on LinkedIn and portfolios',
    intro:
      'Once you complete all courses in a discipline track, your digital credential is issued with a permanent verification link and print-ready PDF.',
    steps: [
      'Open My Learning → Certifications and select your earned credential.',
      'On LinkedIn, navigate to Licenses & Certifications and click Add Credential.',
      'Set Issuing Organization to "The Editorial Academy" and paste your unique Credential ID.',
      'Include the permanent Verification URL on your personal portfolio or proposal decks.',
    ],
    tipTitle: 'Permanent Verification',
    tipText:
      'Your verification URL remains active indefinitely so employers and clients can confirm authenticity with one click.',
  },
  technical: {
    id: 'technical',
    tag: 'Technical',
    title: 'Video not loading? Common fixes for all browsers',
    intro:
      'Playback interruptions are usually caused by browser extensions, stale cache, or bandwidth drops rather than the course stream itself.',
    steps: [
      'Perform a hard refresh (Ctrl + Shift + R on Windows, Cmd + Shift + R on Mac).',
      'Temporarily test in an incognito window to rule out ad-blocker or privacy extension conflicts.',
      'Ensure a stable connection of at least 5 Mbps for HD playback, or select 720p in the player.',
      'Clear site cookies and cached assets if playback stalls across multiple lessons.',
    ],
    tipTitle: 'Still Experiencing Issues?',
    tipText:
      'Share your browser version, operating system, and a screenshot of any error code with our support desk for rapid diagnostics.',
  },
};
