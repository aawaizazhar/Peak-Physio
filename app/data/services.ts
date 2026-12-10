export type ServiceIconKey = 'activity' | 'shield' | 'user' | 'brain' | 'zap' | 'compass';

export type Service = {
  slug: string;
  number: string;
  iconKey: ServiceIconKey;
  title: string;
  shortTitle: string;
  desc: string;
  image: {
    src: string;
    alt: string;
  };
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    intro?: string;
    cta: string;
  };
  isThisYou: string[];
  clinicalFocus: string[];
  whyPeopleEndUpHere: { heading: string; body: string };
  ourApproach: { heading: string; body: string };
  whatToExpect: { step1: string; step2: string; step3: string };
  proof: { quote: string; author: string };
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
};

export const servicesData: Record<string, Service> = {
  'sports-injury-rehabilitation': {
    slug: 'sports-injury-rehabilitation',
    number: '01',
    iconKey: 'activity',
    title: 'Sports Injury Rehabilitation',
    shortTitle: 'Sports Injury Rehab',
    desc: 'Targeted recovery for sprains, strains, and athletic overuse injuries built around the physical demands of your sport.',
    image: {
      src: '/images/rehab-studio.jpg',
      alt: 'Physiotherapist guiding an athlete through single-leg balance and resistance band rehabilitation in the Peak Physio studio',
    },
    seo: {
      title: 'Sports Injury Rehabilitation in Toronto',
      description:
        'Evidence-based sports physiotherapy in Toronto for sprains, strains, and overuse injuries. Structured assessments and progressive return-to-sport plans.',
    },
    hero: {
      eyebrow: 'Sports Injury Rehabilitation',
      heading: 'Get back in the game the right way, not just the fast way.',
      subheading:
        "Whether you are managing a sprain, strain, or recurring overuse injury, we build your rehabilitation around the real loads of your sport.",
      cta: 'Book Sports Injury Assessment',
    },
    isThisYou: [
      'You picked up an injury during training, a match, or competition.',
      'You deal with recurring pain that flares up whenever intensity increases.',
      'You were told to "just rest it" without receiving a structured recovery plan.',
      'You want to return to your sport without risking immediate re-injury.',
    ],
    clinicalFocus: [
      'Acute muscle strains and ligament sprains',
      'Tendinopathy and repetitive overuse injuries',
      'Biomechanical load and movement pattern deficits',
      'Graduated return-to-training conditioning',
    ],
    whyPeopleEndUpHere: {
      heading: "Most sports injuries aren't just bad luck.",
      body: "Overuse, compensatory movement patterns, insufficient recovery between sessions, and returning to high-intensity activity too early are leading drivers of athletic injuries—and why they recur. Our goal is not only to calm the irritated tissue in front of us, but to identify why it became overloaded in the first place.",
    },
    ourApproach: {
      heading: 'A recovery plan built around your sport, not a generic timeline.',
      body: 'We begin by mapping the specific movements, speeds, and forces your sport requires. From there, we sequence hands-on care, progressive strength work, and load tolerance training so you return genuinely prepared rather than merely cleared on paper.',
    },
    whatToExpect: {
      step1: 'We identify the injured structures, underlying biomechanical drivers, and your sport-specific goals.',
      step2: 'Targeted manual therapy and progressive loading exercises to calm pain and restore tissue capacity.',
      step3: 'A structured progression that safely ramps intensity until you are ready for full training and competition.',
    },
    proof: {
      quote:
        "After tearing my hamstring, I thought my season was over. The team here didn't just help me heal; they made me faster and stronger than I was before the injury.",
      author: 'Michael T., Runner',
    },
    faq: [
      {
        question: 'How long does sports injury recovery usually take?',
        answer:
          'Recovery timelines depend on the tissue involved and the demands of your sport. After your initial assessment, your physiotherapist maps out clear milestones and expected timeframes.',
      },
      {
        question: 'Can I keep training while I recover?',
        answer:
          "In many cases, yes. We clarify exactly what activities are safe to maintain and what needs temporary modification so you keep your conditioning while injured tissues heal.",
      },
      {
        question: "Do I need a doctor's referral?",
        answer:
          'No referral is required to book a physiotherapy assessment at Peak Physio, though some extended health plans request one for reimbursement.',
      },
    ],
    relatedSlugs: ['return-to-activity-programs', 'injury-prevention-performance-training'],
  },
  'post-surgery-rehabilitation': {
    slug: 'post-surgery-rehabilitation',
    number: '02',
    iconKey: 'shield',
    title: 'Post-Surgery Rehabilitation',
    shortTitle: 'Post-Surgery Rehab',
    desc: 'Guided, phased recovery programs designed in alignment with your surgical protocol to rebuild strength and joint mobility safely.',
    image: {
      src: '/images/post-surgery-care.jpg',
      alt: 'Physiotherapist supporting a patient through controlled knee flexion mobility following orthopedic surgery',
    },
    seo: {
      title: 'Post-Surgery Physiotherapy in Toronto',
      description:
        'Structured post-operative physiotherapy in Toronto for ACL, rotator cuff, meniscus, and joint replacement recovery aligned with surgeon protocols.',
    },
    hero: {
      eyebrow: 'Post-Surgery Rehabilitation',
      heading: 'Recovery, guided every step of the way.',
      subheading:
        'A structured rehabilitation plan that rebuilds strength, range of motion, and day-to-day confidence after orthopedic surgery.',
      intro:
        "Surgery addresses the structural repair, while what follows determines how well you move afterward. We align closely with your surgical team's post-operative guidelines to guide each phase safely.",
      cta: 'Book Post-Surgery Consultation',
    },
    isThisYou: [
      'You recently underwent orthopedic surgery (such as ACL, meniscus, rotator cuff, or joint replacement).',
      'You are noticing stiffness, swelling, or discomfort around the surgical area.',
      'You feel uncertain about how much movement or load is safe right now.',
      'You want steady clinical guidance to support the best functional outcome from your procedure.',
    ],
    clinicalFocus: [
      'Post-operative swelling and pain modulation',
      'Gradual restoration of joint range of motion',
      'Targeted muscle activation to counter post-surgical atrophy',
      'Protocol-aligned strength and gait progression',
    ],
    whyPeopleEndUpHere: {
      heading: 'Why structured post-surgical guidance matters.',
      body: 'Even successful surgery creates localized trauma in surrounding tissues, leading to swelling, protective guarding, scar stiffness, and rapid muscle deconditioning. Without a structured, phased program, lingering stiffness and strength deficits can limit long-term mobility.',
    },
    ourApproach: {
      heading: 'Protocol-aligned care paced to your healing tissue.',
      body: "We follow your surgeon's specific precautions and phase milestones closely. Early visits prioritize gentle mobilization, swelling control, and safe daily movement before progressively layering resistance, balance, and functional tasks as tissue healing allows.",
    },
    whatToExpect: {
      step1: 'Initial assessment to review your surgical notes, precautions, and safe baseline movement.',
      step2: 'Gentle manual therapy, swelling management, and early controlled mobility work.',
      step3: 'Progressive strengthening and neuromuscular re-education to restore daily and recreational function.',
    },
    proof: {
      quote:
        "My knee replacement recovery was daunting, but having a clear, guided plan made all the difference. I'm back to walking and gardening without pain.",
      author: 'Sarah L., Knee Replacement Patient',
    },
    faq: [
      {
        question: 'When should I begin physiotherapy after surgery?',
        answer:
          "Timing depends on your specific procedure and your surgeon's instructions. Many orthopedic protocols begin within days to a couple of weeks post-op to manage swelling and start safe gentle motion.",
      },
      {
        question: 'Will physiotherapy be painful after surgery?',
        answer:
          'Regaining stiffness-limited motion can involve mild, controlled stretch sensation, but our goal is never to aggravate your surgical site. We pace every technique to your tolerance.',
      },
      {
        question: 'Do you coordinate with my surgeon?',
        answer:
          "Yes. With your consent, we follow your surgeon's post-operative protocol and communicate progress updates whenever helpful for your follow-up visits.",
      },
    ],
    relatedSlugs: ['manual-therapy', 'return-to-activity-programs'],
  },
  'manual-therapy': {
    slug: 'manual-therapy',
    number: '03',
    iconKey: 'user',
    title: 'Manual Therapy',
    shortTitle: 'Manual Therapy',
    desc: 'Skilled hands-on joint mobilization, manipulation, and soft tissue release paired with active movement to sustain relief.',
    image: {
      src: '/images/treatment-hands-on.jpg',
      alt: 'Physiotherapist performing skilled hands-on scapular and upper-back manual therapy in natural clinic light',
    },
    seo: {
      title: 'Manual Therapy Physiotherapy in Toronto',
      description:
        'Hands-on manual physiotherapy in Toronto including joint mobilization and soft tissue release paired with targeted exercises to restore comfortable movement.',
    },
    hero: {
      eyebrow: 'Manual Therapy',
      heading: 'Hands-on care paired with movement that lasts.',
      subheading:
        'Targeted joint mobilization and soft tissue techniques to ease stiffness, calm protective tension, and open the door to stronger movement.',
      intro:
        'When joints feel locked or muscles stay guarded, skilled hands-on treatment can reduce symptoms quickly. We pair every hands-on session with practical exercises so mobility gains hold between visits.',
      cta: 'Book Manual Therapy Session',
    },
    isThisYou: [
      'Your neck, mid-back, lower back, or shoulders feel persistently stiff or restricted.',
      'You notice sharp catching or pain during specific everyday turns or reaches.',
      'Muscles feel chronically tight or locked in protective spasm.',
      'General stretching on your own has not shifted the restriction.',
    ],
    clinicalFocus: [
      'Joint mobilization and graded manipulation',
      'Myofascial and soft tissue release',
      'Cervical, thoracic, and lumbar mobility restrictions',
      'Active reinforcement exercises to lock in motion',
    ],
    whyPeopleEndUpHere: {
      heading: 'Why joints and soft tissues become restricted.',
      body: 'Sustained desk posture, repetitive physical strain, or sudden protective guarding after an acute tweak can reduce normal joint glide and leave muscles holding excess tension. Nearby regions then compensate, sustaining a cycle of discomfort.',
    },
    ourApproach: {
      heading: 'Hands-on precision followed by active reinforcement.',
      body: 'Your physiotherapist palpates and tests specific joint segments and soft tissues to pinpoint the exact source of restriction. Targeted manual techniques reduce pain and improve joint mechanics, creating an immediate window for effective strengthening and posture control.',
    },
    whatToExpect: {
      step1: 'Hands-on segmental assessment to locate restricted joints and guarded soft tissues.',
      step2: 'Tailored manual techniques such as joint mobilization, manipulation, or soft tissue release.',
      step3: 'Targeted home exercises designed to preserve the range of motion gained on the table.',
    },
    proof: {
      quote:
        'I had neck stiffness for months. After just a few sessions of manual therapy, the restriction was gone and I finally slept through the night.',
      author: 'David R., Office Worker',
    },
    faq: [
      {
        question: 'Does manual therapy hurt?',
        answer:
          'Manual therapy should feel constructive rather than sharply painful. You may feel deep pressure or a firm stretch, and we continuously check in to stay within your comfort level.',
      },
      {
        question: 'How is physiotherapy manual therapy different from chiropractic care?',
        answer:
          'While some joint techniques overlap, physiotherapy integrates hands-on mobilization with soft tissue care, load-based exercise rehabilitation, and movement retraining in one continuous plan.',
      },
      {
        question: 'How long do the effects of manual therapy last?',
        answer:
          'Hands-on care often brings noticeable short-term relief and freer movement. Pairing it immediately with targeted active exercises helps your body maintain those gains long-term.',
      },
    ],
    relatedSlugs: ['chronic-pain-management', 'sports-injury-rehabilitation'],
  },
  'chronic-pain-management': {
    slug: 'chronic-pain-management',
    number: '04',
    iconKey: 'brain',
    title: 'Chronic Pain Management',
    shortTitle: 'Chronic Pain Care',
    desc: 'Compassionate, graded care helping you understand persistent pain, calm sensitivity, and steadily rebuild daily activity.',
    image: {
      src: '/images/consultation.jpg',
      alt: 'Physiotherapist listening closely during a calm one-on-one consultation at Peak Physio',
    },
    seo: {
      title: 'Chronic Pain Physiotherapy in Toronto',
      description:
        'Compassionate, evidence-based chronic pain management in Toronto using pain science education, graded movement, and pacing strategies.',
    },
    hero: {
      eyebrow: 'Chronic Pain Management',
      heading: 'Steady, practical support for persistent pain.',
      subheading:
        'Evidence-based care designed to help you make sense of ongoing symptoms, rebuild tolerance to movement, and regain day-to-day confidence.',
      cta: 'Book Pain Assessment',
    },
    isThisYou: [
      'You have been living with pain for more than three to six months.',
      'Persistent symptoms interfere with your sleep, concentration, work, or social plans.',
      'You feel hesitant or worried about which movements might trigger a flare-up.',
      'You have tried short-term fixes that offered little lasting relief.',
    ],
    clinicalFocus: [
      'Pain mechanism education without medical jargon',
      'Graded exposure to avoided daily movements',
      'Activity pacing and flare-up management strategies',
      'Gentle manual care alongside confidence-building exercise',
    ],
    whyPeopleEndUpHere: {
      heading: 'Why pain can persist long after tissues heal.',
      body: 'Unlike acute pain from a fresh sprain, persistent pain often involves a protective nervous system that stays sensitized even after initial tissue healing is complete. Poor sleep, sustained stress, and fear of movement can heighten that alarm system.',
    },
    ourApproach: {
      heading: 'Calming sensitivity while rebuilding real capacity.',
      body: "Rather than chasing quick overnight fixes, we address both physical conditioning and nervous-system sensitivity. Through clear education, manageable pacing, and gradual movement progression, you gain reliable tools to manage symptoms and expand what you can do comfortably.",
    },
    whatToExpect: {
      step1: 'Unrushed history review and clear education on the mechanics behind persistent pain.',
      step2: 'Gentle, graded reintroduction of movements and activities you may have been avoiding.',
      step3: 'Long-term self-management tools covering pacing, flare-up recovery, and sustainable home exercise.',
    },
    proof: {
      quote:
        'I thought I would just have to live with my back pain forever. This program helped me understand my pain and gave me the confidence to start moving again without fear.',
      author: 'Emily C., Teacher',
    },
    faq: [
      {
        question: 'Will my chronic pain completely disappear?',
        answer:
          'Because persistent pain is complex, we never make unrealistic promises of instant cures. Our focus is on measurably reducing symptom intensity, limiting flare-ups, and restoring the daily activities that matter to you.',
      },
      {
        question: 'Is this just a generic exercise sheet?',
        answer:
          'No. Every movement threshold is calibrated to what your body and nervous system tolerate right now, and adjusted week by week as your confidence grows.',
      },
      {
        question: 'Do you coordinate with my family doctor or specialists?',
        answer:
          'Yes. With your permission, we gladly collaborate with your physician, pain specialist, or allied health providers so your care feels unified.',
      },
    ],
    relatedSlugs: ['manual-therapy', 'post-surgery-rehabilitation'],
  },
  'injury-prevention-performance-training': {
    slug: 'injury-prevention-performance-training',
    number: '05',
    iconKey: 'zap',
    title: 'Injury Prevention & Performance Training',
    shortTitle: 'Prevention & Performance',
    desc: 'Clinical movement screening and biomechanics-driven strength programming to address asymmetries before they sidelining you.',
    image: {
      src: '/images/assessment-shoulder.jpg',
      alt: 'Physiotherapist conducting an upper-body joint mobility and alignment screen',
    },
    seo: {
      title: 'Injury Prevention & Movement Screening Toronto',
      description:
        'Physiotherapist-led movement screening and biomechanics programming in Toronto to correct muscle imbalances and train consistently without setbacks.',
    },
    hero: {
      eyebrow: 'Prevention & Performance',
      heading: 'Address small asymmetries before they become setbacks.',
      subheading:
        'Clinical movement screening and targeted strength programming to support durable mechanics and steady training consistency.',
      cta: 'Book Movement Screen',
    },
    isThisYou: [
      'You are increasing mileage or training load for an upcoming race or season.',
      'Recurring tightness or minor niggles keep interrupting consistent training.',
      'You want cleaner mechanics, strength symmetry, or joint stability for your sport.',
      'You prefer proactive clinical guidance rather than waiting for an injury to happen.',
    ],
    clinicalFocus: [
      'Full-body functional movement and symmetry screening',
      'Strength and mobility balance testing',
      'Corrective drills integrated into your regular training',
      'Load progression planning for endurance and court sports',
    ],
    whyPeopleEndUpHere: {
      heading: 'How minor imbalances turn into overuse injuries.',
      body: 'Most training injuries accumulate gradually. Subtle deficits in ankle mobility, hip stability, or side-to-side strength push excess load onto neighbouring joints and tendons once training volume rises.',
    },
    ourApproach: {
      heading: 'Clinical biomechanics applied to real training.',
      body: 'We assess joint range, neuromuscular control, and force symmetry under load, then build a concise corrective and strength plan that fits cleanly alongside your existing workouts.',
    },
    whatToExpect: {
      step1: 'Structured movement screen and baseline strength and mobility testing.',
      step2: 'Targeted corrective exercises addressing your highest-priority asymmetries.',
      step3: 'A progressive, activity-specific conditioning plan you can run at home or in your gym.',
    },
    proof: {
      quote:
        'Working on my mechanics here helped me shave minutes off my marathon time, and for the first time in years, I trained completely pain-free.',
      author: 'James W., Marathon Runner',
    },
    faq: [
      {
        question: "I'm not currently injured. Is this still appropriate for me?",
        answer:
          'Yes. This program is built specifically for uninjured, active adults and athletes who want to stay healthy while progressing their training.',
      },
      {
        question: 'How does this differ from working with a personal trainer?',
        answer:
          'Your program is designed by a licensed physiotherapist trained in anatomy, tissue loading, and joint pathology, ensuring exercises match your biomechanics safely.',
      },
      {
        question: 'Can I complete the program at my own gym?',
        answer:
          'Yes. You leave with clear exercise progressions tailored to the equipment you already use at your gym or at home.',
      },
    ],
    relatedSlugs: ['sports-injury-rehabilitation', 'return-to-activity-programs'],
  },
  'return-to-activity-programs': {
    slug: 'return-to-activity-programs',
    number: '06',
    iconKey: 'compass',
    title: 'Return-to-Activity Programs',
    shortTitle: 'Return to Activity',
    desc: 'Objective readiness testing and high-level conditioning bridging the final gap between basic rehab and full sport or work demands.',
    image: {
      src: '/images/hero-studio.jpg',
      alt: 'Physiotherapist evaluating overhead reach and functional readiness in the sunlit Toronto clinic',
    },
    seo: {
      title: 'Return-to-Sport & Activity Rehab in Toronto',
      description:
        'Objective return-to-activity physiotherapy testing and dynamic conditioning in Toronto to help you transition confidently back to sport or physical work.',
    },
    hero: {
      eyebrow: 'Return to Activity',
      heading: 'Bridge the gap between basic rehab and real demands.',
      subheading:
        'Objective readiness testing and progressive dynamic drills so you know your body is genuinely prepared for sport or physical work.',
      cta: 'Book Readiness Assessment',
    },
    isThisYou: [
      'You finished early rehab and pain is lower, yet you still hesitate to go at full speed.',
      'You feel cautious about cutting, jumping, lifting, or pivoting on a previously injured limb.',
      'You want objective strength and stability benchmarks before returning to play.',
      'Your job or recreation demands more resilience than everyday walking.',
    ],
    clinicalFocus: [
      'Limb symmetry and dynamic stability testing',
      'Deceleration, agility, and power reconditioning',
      'Sport- or job-specific movement simulation',
      'Graduated re-integration into team practice or heavy duties',
    ],
    whyPeopleEndUpHere: {
      heading: 'Why standard rehab often stops too early.',
      body: 'Pain settling and basic strength returning are important milestones, yet real-world sport and physically demanding jobs place far higher forces on joints and tendons. Jumping straight back in without late-stage conditioning is a major driver of re-injury.',
    },
    ourApproach: {
      heading: 'Objective benchmarks before full clearance.',
      body: 'We measure limb symmetry, strength ratios, and dynamic control under fatigue, then coach controlled agility, landing, and lifting progressions that prepare both your tissues and your confidence.',
    },
    whatToExpect: {
      step1: 'Functional testing evaluating strength symmetry, power, agility, and movement confidence.',
      step2: 'Controlled high-level drills simulating cutting, jumping, or occupational lifting.',
      step3: 'A graduated schedule for stepping safely back into full practice, games, or work shifts.',
    },
    proof: {
      quote:
        'After my ACL tear, I was terrified to step back on the court. The return-to-play testing gave me the objective proof I needed to know my knee was ready.',
      author: 'Chloe S., Basketball Player',
    },
    faq: [
      {
        question: 'How do you determine when I am ready to return?',
        answer:
          'We use evidence-informed testing batteries tailored to your injury, measuring side-to-side strength ratios, hop/landing control, and movement quality under load.',
      },
      {
        question: 'Can this help if I finished earlier rehab months ago?',
        answer:
          'Yes. If lingering weakness or hesitation has kept you from pre-injury activities, we identify the remaining gaps and build a targeted bridge program.',
      },
      {
        question: 'Is this program only for competitive athletes?',
        answer:
          'Not at all. We design return-to-activity plans for recreational athletes, active parents, and anyone returning to physically demanding trades or work.',
      },
    ],
    relatedSlugs: ['sports-injury-rehabilitation', 'post-surgery-rehabilitation'],
  },
};

export const servicesList: Service[] = Object.values(servicesData);

export function getServiceBySlug(slug: string): Service | undefined {
  return servicesData[slug];
}

export function getAllServices(): Service[] {
  return servicesList;
}
