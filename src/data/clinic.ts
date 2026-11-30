export const clinic = {
  name: 'Prakriti Homoeopathic Clinic',
  tagline: 'Individualised Care. Compassionate Healing.',
  doctor: {
    name: 'Dr. Kavita Purohit',
    credentials: 'BHMS (Mumbai) | PG Diploma in Counselling Psychology (PGDP)',
    shortCredentials: 'BHMS | PGDP – Counselling Psychology',
    registration: 'G-34562',
    photo: '/images/doctor-portrait.jpg',
  },
  phone: '9925290519',
  phoneDisplay: '99252 90519',
  whatsapp: '919925290519',
  email: '',
  address: {
    lines: [
      '41 / Akshat Apartment, Swami Vivekanand Circle,',
      'Nr. BD Rao Bhrambhatt Hall, Bhuyangdev Society,',
      'Memnagar, Ahmedabad – 380052,',
      'Gujarat, India.',
    ],
    short: 'Bhuyangdev, Memnagar, Ahmedabad – 380052',
    mapsQuery:
      '41 Akshat Apartment, Swami Vivekanand Circle, Near BD Rao Bhrambhatt Hall, Bhuyangdev Society, Memnagar, Ahmedabad 380052',
    googleMapsUrl: 'https://share.google/WFpxxh82rQ8zAN1wg',
    // Embed uses business name so the iframe shows the Google Business listing
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Prakriti+Homoeopathic+Clinic,+41+Akshat+Apartment,+Swami+Vivekanand+Circle,+Bhuyangdev+Society,+Memnagar,+Ahmedabad+380052&z=16&output=embed',
  },
  timings: [
    {
      days: 'Monday to Saturday',
      hours: '10:30 AM – 1:00 PM · 4:00 PM – 7:30 PM',
    },
    {
      days: 'Sunday',
      hours: '10:00 AM – 1:00 PM',
    },
  ],
  note: 'Prior appointment required. Online consultations available.',
  photos: {
    doctor: '/images/doctor-portrait.jpg',
    desk: '/images/clinic-desk.jpg',
    waiting: '/images/clinic-waiting.jpg',
    exterior: '/images/clinic-exterior.jpg',
    door: '/images/clinic-door.jpg',
  },
}

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${clinic.whatsapp}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export const telLink = `tel:+91${clinic.phone}`

export const areasOfCare = [
  {
    id: 'skin',
    title: 'Skin & Dermatological Complaints',
    short: 'Skin',
    teaser: 'Healthy skin begins with understanding your skin.',
    summary:
      'Consultations for acne, eczema, psoriasis, rashes, itching, dry or sensitive skin, and scalp-related skin concerns.',
    items: [
      {
        name: 'Acne and Pimples',
        text: 'Acne may present as blackheads, whiteheads, inflamed pimples, pustules or deeper lesions. Contributing factors can include hormonal changes, sebum production, blocked follicles, inflammation, genetics, medications and skincare products.',
      },
      {
        name: 'Eczema',
        text: 'Eczema may cause dryness, itching, redness, irritation and recurrent flare-ups. Identifying triggers and maintaining appropriate skin care are important aspects of management.',
      },
      {
        name: 'Psoriasis',
        text: 'Psoriasis is a chronic immune-mediated inflammatory skin disease that may cause well-defined patches with scaling. It requires appropriate medical assessment and evidence-based management.',
      },
      {
        name: 'Other Skin Concerns',
        text: 'Boils and recurrent skin infections, itching and irritation, rashes, dry and sensitive skin, and scalp-related skin concerns.',
      },
    ],
    approach:
      'We assess the nature, duration and progression of skin symptoms, previous treatments, possible triggers and associated health concerns.',
    warning:
      'Patients with rapidly spreading redness, fever, severe pain, facial swelling or signs of infection require prompt medical assessment.',
  },
  {
    id: 'respiratory',
    title: 'Respiratory Health',
    short: 'Respiratory',
    teaser: 'Breathe better through better health awareness.',
    summary:
      'Consultations for cold, cough, allergic rhinitis, asthma-related concerns and recurrent upper respiratory symptoms.',
    items: [
      {
        name: 'Common Cold and Coryza',
        text: 'Symptoms may include running nose, nasal congestion, sneezing, throat irritation and mild cough.',
      },
      {
        name: 'Cough',
        text: 'Cough may be associated with viral infections, allergies, asthma, reflux and several other conditions. Assessment helps identify whether further investigations or medical treatment are needed.',
      },
      {
        name: 'Allergic Rhinitis',
        text: 'May cause repeated sneezing, nasal itching, watery discharge, nasal blockage, and itchy or watery eyes. Identifying triggers matters.',
      },
      {
        name: 'Asthma',
        text: 'Asthma may cause wheezing, breathlessness, chest tightness and recurrent cough. It requires evidence-based diagnosis, monitoring and treatment. Inhalers and prescribed asthma medicines should never be stopped or replaced by homoeopathic remedies.',
      },
      {
        name: 'Other Respiratory Concerns',
        text: 'Recurrent upper respiratory tract infections, throat discomfort, seasonal allergies and recurrent nasal symptoms.',
      },
    ],
    approach:
      'We review symptom patterns, triggers, previous treatments and the need for further medical evaluation.',
    warning:
      'Severe breathlessness, blue lips, difficulty speaking due to breathing problems or rapidly worsening asthma symptoms require emergency medical care.',
  },
  {
    id: 'womens-health',
    title: "Women's Healthcare",
    short: "Women's Health",
    teaser: 'Every woman deserves individual attention and understanding.',
    summary:
      'Consultations for menstrual concerns, PCOS-related queries, menopause-related concerns and reproductive health discussions.',
    items: [
      {
        name: 'Irregular Menstruation',
        text: 'Cycles can vary due to age, hormones, stress, pregnancy, thyroid disorders, PCOS and other factors. Evaluation may include cycle duration, frequency, bleeding, pain and relevant medical history.',
      },
      {
        name: 'Painful Menstruation',
        text: 'Menstrual cramps may affect daily activities and can be associated with conditions such as endometriosis, adenomyosis or fibroids. Persistent or severe pain deserves proper gynaecological evaluation.',
      },
      {
        name: 'PCOS',
        text: 'PCOS may involve irregular cycles, acne, excess facial or body hair, scalp hair thinning, metabolic changes and difficulty with ovulation. Diagnosis requires clinical assessment and investigations.',
      },
      {
        name: 'Menopause-Related Concerns',
        text: 'Some women experience hot flushes, night sweats, sleep disturbances, mood changes, vaginal dryness and changes in menstrual patterns.',
      },
      {
        name: 'Leucorrhoea and Vaginal Discharge',
        text: 'Discharge can be physiological or associated with infections and other conditions. Changes in odour, colour, itching, burning or pelvic pain should be evaluated by a qualified medical professional.',
      },
    ],
    approach:
      'Our approach encourages respectful discussion, appropriate investigations and timely gynaecological referral.',
    warning:
      'Severe pelvic pain, heavy bleeding, fever with discharge or sudden concerning symptoms require prompt medical care.',
  },
  {
    id: 'digestive',
    title: 'Digestive Health',
    short: 'Digestive',
    teaser: 'Understanding your digestive health.',
    summary:
      'Consultations for acidity, gastritis, constipation, diarrhoea, IBS-related concerns and general digestive discomfort.',
    items: [
      {
        name: 'Acidity and Heartburn',
        text: 'Symptoms may include burning in the chest or upper abdomen, sour taste, regurgitation and discomfort after meals.',
      },
      {
        name: 'Gastritis',
        text: 'Involves inflammation of the stomach lining. Symptoms may include upper abdominal discomfort, nausea, bloating and indigestion.',
      },
      {
        name: 'Constipation',
        text: 'May involve infrequent bowel movements, hard stools, straining or a feeling of incomplete evacuation. Diet, fluids, activity, medications and medical conditions can influence bowel habits.',
      },
      {
        name: 'Loose Motions and Diarrhoea',
        text: 'May occur due to infections, food-related causes, medications and digestive conditions. Dehydration is an important concern, particularly in children and older adults.',
      },
      {
        name: 'Irritable Bowel Syndrome (IBS)',
        text: 'May involve recurrent abdominal pain, bloating and changes in bowel habits. It requires appropriate assessment and management.',
      },
    ],
    approach:
      'We assess symptom patterns, diet and lifestyle factors, previous investigations and the need for further evaluation.',
    warning:
      'Blood in stools, persistent vomiting, severe abdominal pain, unexplained weight loss or signs of dehydration require medical evaluation.',
  },
  {
    id: 'children',
    title: "Children's Health",
    short: 'Children',
    teaser: 'Little patients deserve special attention.',
    summary:
      'Supportive consultations for recurrent infections, cold and cough, digestive complaints, appetite concerns and general childhood health queries.',
    items: [
      {
        name: 'Recurrent Infections',
        text: 'May require assessment of medical history, growth, nutrition, vaccination status and possible underlying factors.',
      },
      {
        name: 'Cold and Cough',
        text: 'Common childhood symptoms may include nasal discharge, sneezing, cough, fever and throat discomfort. Age, breathing, hydration and activity level help assess severity.',
      },
      {
        name: 'Digestive Complaints',
        text: 'Constipation, abdominal discomfort, vomiting, loose motions and feeding-related concerns.',
      },
      {
        name: 'Growth, Development and Appetite',
        text: 'Parents are encouraged to monitor height, weight, milestones, nutrition, sleep, activity and appetite changes.',
      },
    ],
    approach:
      'We emphasise careful assessment, appropriate paediatric evaluation, vaccination and timely medical treatment whenever needed.',
    warning:
      'Homoeopathic remedies should not replace established paediatric care or delay urgent treatment.',
  },
  {
    id: 'hair',
    title: 'Hair & Scalp Health',
    short: 'Hair & Scalp',
    teaser: 'Hair health is more than just appearance.',
    summary:
      'Consultations for hair fall, alopecia patterns, dandruff, premature greying and scalp-related concerns.',
    items: [
      {
        name: 'Hair Fall',
        text: 'Shedding may be influenced by nutrition, thyroid disorders, hormonal changes, illness, stress, genetics and certain medications.',
      },
      {
        name: 'Alopecia',
        text: 'May present as alopecia areata, pattern hair loss, diffuse shedding or hair loss associated with scalp disorders.',
      },
      {
        name: 'Dandruff',
        text: 'May cause white or yellowish flakes, scalp itching, dryness or oiliness and recurrent irritation.',
      },
      {
        name: 'Premature Greying',
        text: 'May have genetic, nutritional or other contributing factors.',
      },
    ],
    approach:
      'We assess duration and pattern of hair loss, scalp condition, family history, nutrition, hormonal and medical history, and previous investigations.',
    warning: 'Sudden, patchy or scarring hair loss requires dermatological assessment.',
  },
  {
    id: 'general',
    title: 'General Health & Well-being',
    short: 'General Health',
    teaser: 'Your overall health matters.',
    summary:
      'Consultations for headaches, backache, joint pain, fatigue, sleep-related concerns and lifestyle-related health queries.',
    items: [
      {
        name: 'Headaches',
        text: 'Can have different causes including tension-type headaches, migraine, infections and other conditions. Details such as location, type, frequency, triggers and history matter.',
      },
      {
        name: 'Backache and Joint Pain',
        text: 'May arise from muscular, spinal, joint, inflammatory, degenerative or other medical causes.',
      },
      {
        name: 'Fatigue and Weakness',
        text: 'Persistent tiredness may be associated with anaemia, thyroid disorders, sleep disturbances, nutritional deficiencies, infections, metabolic conditions or psychological stress.',
      },
    ],
    approach:
      'We review the complete clinical picture and advise investigations or referral when needed.',
    warning:
      'Sudden severe headache, new neurological weakness, chest pain or back pain with bladder or bowel dysfunction requires urgent medical evaluation.',
  },
  {
    id: 'emotional',
    title: 'Emotional Well-being & Stress',
    short: 'Emotional Well-being',
    teaser: 'Mental well-being is an important part of overall health.',
    summary:
      'Supportive consultations for stress, anxiety-related concerns, sleep disturbances and mood changes, with referral when needed.',
    items: [
      {
        name: 'Stress',
        text: 'May influence sleep, appetite, concentration, energy, mood and physical comfort.',
      },
      {
        name: 'Anxiety-Related Concerns',
        text: 'May involve excessive worry, restlessness, difficulty concentrating and physical symptoms such as palpitations or muscle tension. Persistent or severe anxiety deserves appropriate mental health assessment.',
      },
      {
        name: 'Sleep Disturbances',
        text: 'Difficulty falling asleep, frequent waking, early morning awakening, non-restorative sleep or changes in sleep routine.',
      },
      {
        name: 'Mood Changes',
        text: 'May be associated with stress, hormonal factors, sleep disturbances and mental health conditions.',
      },
    ],
    approach:
      'We encourage patients to express concerns comfortably. Where required, we recommend evaluation by an appropriately qualified mental health professional.',
    warning:
      'Homoeopathy is not an established treatment for anxiety disorders, depression or other psychiatric conditions. If someone is experiencing thoughts of self-harm or suicide, immediate professional and emergency support is essential.',
  },
] as const

export const consultationSteps = [
  {
    step: '01',
    title: 'Appointment Registration',
    text: 'Contact our clinic to schedule an appointment. Choose between an in-clinic and an online consultation.',
  },
  {
    step: '02',
    title: 'Understanding Your Chief Complaint',
    text: 'We begin by understanding your main concern, including when it started, how it progressed and how it affects daily life.',
  },
  {
    step: '03',
    title: 'Detailed Case History',
    text: 'Depending on the complaint, we may discuss present symptoms, previous illnesses, medical and family history, medications, investigations, lifestyle, sleep and emotional well-being.',
  },
  {
    step: '04',
    title: 'Clinical Assessment',
    text: 'Your concerns are reviewed, and the need for examination, investigations or referral is considered.',
  },
  {
    step: '05',
    title: 'Discussion of Healthcare Options',
    text: 'We discuss suitable healthcare options, including the role and limitations of homoeopathy, conventional medical care and other appropriate treatments.',
  },
  {
    step: '06',
    title: 'Follow-Up',
    text: 'Follow-up consultations help review changes in symptoms, assess ongoing concerns and determine whether further medical evaluation is needed.',
  },
]

export const whyChoose = [
  {
    title: 'Individual Attention',
    text: 'We encourage patients to explain their concerns in their own words.',
  },
  {
    title: 'Detailed Case-Taking',
    text: 'We give importance to understanding the history and progression of complaints.',
  },
  {
    title: 'A Comfortable Environment',
    text: 'We aim to provide a welcoming space where patients feel comfortable discussing their health.',
  },
  {
    title: 'Patient Education',
    text: 'We believe informed patients can participate more confidently in healthcare decisions.',
  },
  {
    title: 'Multiple Consultation Options',
    text: 'In-clinic and online consultations are available.',
  },
  {
    title: 'Responsible Guidance',
    text: 'We recognise the importance of appropriate investigations, conventional medical treatment and referrals.',
  },
  {
    title: 'Care Across Age Groups',
    text: 'Consultations are available for children, adults and women, according to clinical suitability.',
  },
]

export const faqs = [
  {
    q: 'What is homoeopathy?',
    a: 'Homoeopathy is an alternative system of medicine based on traditional principles of similars and individualisation. Its effectiveness for treating specific diseases has not been established by reliable scientific evidence.',
  },
  {
    q: 'What types of complaints can I discuss during a consultation?',
    a: 'You can discuss concerns involving skin, hair, respiratory health, women’s health, children’s health, digestion, general health and emotional well-being. The doctor will assess whether consultation is appropriate and whether additional medical evaluation is required.',
  },
  {
    q: 'Do you provide online consultations?',
    a: 'Yes. Online consultations are available by prior appointment, subject to clinical suitability.',
  },
  {
    q: 'Do I need an appointment before visiting?',
    a: 'Yes. Prior appointment is required. Please contact the clinic to confirm your appointment.',
  },
  {
    q: 'Should I bring previous medical reports?',
    a: 'Yes. Previous prescriptions, investigation reports and current medication details can help provide a more complete understanding of your medical history.',
  },
  {
    q: 'Can I stop my existing medicines after starting homoeopathy?',
    a: 'No. Do not stop or change prescribed medicines without consulting the doctor responsible for your treatment. Essential medications should not be replaced by homoeopathic remedies.',
  },
  {
    q: 'Is homoeopathy suitable for everyone?',
    a: 'Homoeopathic preparations and consultations may not be suitable or useful for every individual or condition. Serious, urgent and progressive health conditions require appropriate evidence-based medical care.',
  },
  {
    q: 'Do children need a separate appointment?',
    a: 'Children should be assessed according to their age, symptoms and medical needs. A parent or legal guardian should participate in the consultation.',
  },
  {
    q: 'How can I book an appointment?',
    a: 'You can contact Prakriti Homoeopathic Clinic through the phone number or WhatsApp link displayed on this website, or use the appointment form.',
  },
  {
    q: 'Where is the clinic located?',
    a: 'Prakriti Homoeopathic Clinic is located in Bhuyangdev, Ahmedabad, Gujarat.',
  },
]

export const libraryTopics = [
  {
    category: 'Skin Health',
    articles: [
      'Understanding acne',
      'Common causes of hair fall',
      'Eczema and skin care',
      'Psoriasis awareness',
      'When should you consult a dermatologist?',
    ],
  },
  {
    category: "Women's Health",
    articles: [
      'Understanding menstrual cycles',
      'PCOS: symptoms and diagnosis',
      'Understanding painful periods',
      'Menopause and its changes',
      'When is irregular menstruation a concern?',
    ],
  },
  {
    category: "Children's Health",
    articles: [
      'Fever in children: warning signs',
      'Understanding recurrent infections',
      'Healthy nutrition for children',
      'Childhood sleep habits',
      'When should parents seek paediatric care?',
    ],
  },
  {
    category: 'Respiratory Health',
    articles: [
      'Common cold versus allergic rhinitis',
      'Understanding asthma',
      'Cough: common causes',
      'Seasonal respiratory infections',
      'Warning signs of breathing difficulty',
    ],
  },
  {
    category: 'Digestive Health',
    articles: [
      'Understanding acidity',
      'Constipation and bowel habits',
      'IBS awareness',
      'Hydration and digestive health',
      'Warning signs of digestive disorders',
    ],
  },
  {
    category: 'Mental Well-Being',
    articles: [
      'Understanding stress',
      'Importance of sleep',
      'Recognising anxiety symptoms',
      'Emotional well-being and daily routines',
      'When to seek mental health support?',
    ],
  },
  {
    category: 'Homoeopathy Education',
    articles: [
      'History of homoeopathy',
      'Principles of classical homoeopathy',
      'Understanding individualisation',
      'What happens during a homoeopathic consultation?',
      'Homoeopathy: evidence, limitations and responsible use',
    ],
  },
]

export const reviews = [
  {
    name: 'Ananya S.',
    place: 'Memnagar, Ahmedabad',
    focus: 'Skin concerns',
    text: 'Dr. Kavita listens with patience and never rushes the consultation. I felt comfortable explaining my skin concerns in detail, and the guidance was clear and responsible.',
  },
  {
    name: 'Rahul M.',
    place: 'Bhuyangdev, Ahmedabad',
    focus: 'Follow-up care',
    text: 'What stood out was the detailed case-taking. Every follow-up felt personalised, and I always understood the next steps for my health.',
  },
  {
    name: 'Neha P.',
    place: 'Satellite, Ahmedabad',
    focus: "Women’s health",
    text: 'A calm clinic atmosphere and a doctor who truly pays attention. I appreciated how respectfully my concerns were discussed without judgement.',
  },
  {
    name: 'Kiran D.',
    place: 'Online consultation',
    focus: 'Digestive health',
    text: 'Online consultation was smooth and well organised. Dr. Kavita asked thoughtful questions and explained things in simple language.',
  },
  {
    name: 'Meera J.',
    place: 'Ahmedabad',
    focus: "Children’s health",
    text: 'We visited for our child’s recurring complaints. The consultation was gentle, thorough and reassuring for us as parents.',
  },
  {
    name: 'Suresh V.',
    place: 'Thaltej, Ahmedabad',
    focus: 'General well-being',
    text: 'A professional yet warm experience. The clinic feels organised, and the doctor’s approach is careful and patient-centred.',
  },
] as const

export const offers = [
  'Individualised homoeopathic consultations',
  'Detailed health history and case-taking',
  'Follow-up consultations',
  'Online consultations',
  'Health awareness and preventive healthcare education',
  'Patient guidance and lifestyle-related health education',
]

export const homeAreas = [
  'Skin and dermatological complaints',
  'Respiratory health',
  "Women's healthcare",
  'Digestive health',
  "Children's health",
  'Hair and scalp concerns',
  'General health complaints',
  'Emotional well-being and stress-related concerns',
]

export const values = [
  'Empathy',
  'Individual attention',
  'Professional responsibility',
  'Patient education',
  'Respect and confidentiality',
  'Continuous learning',
]

export const disclaimer =
  'The information on this website is intended for general educational purposes only. It does not constitute medical diagnosis or treatment advice. Homoeopathy is an alternative system of medicine, and its effectiveness for specific diseases has not been established by reliable scientific evidence. Do not delay or discontinue evidence-based medical care. Always consult an appropriately qualified healthcare professional for diagnosis and treatment.'
