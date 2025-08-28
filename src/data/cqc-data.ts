import { Shield, Target, Heart, Users, TrendingUp } from 'lucide-react';
import type { CQCData } from '@/types';

export const cqcDomains: CQCData = {
  safe: {
    title: 'Safe',
    subtitle: 'Are people protected from abuse and avoidable harm?',
    color: '#dc2626',
    icon: Shield,
    description: 'Safety is a priority with a culture of openness and continuous learning, protecting people from harm and promoting their choices.',
    qualityStatements: [
      {
        id: 'safe-1',
        title: 'Learning culture',
        statement: 'We have a proactive and positive culture of safety based on openness and honesty, in which concerns about safety are listened to, safety events are investigated and reported thoroughly, and lessons are learned to prevent things going wrong again.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes'],
        vitalData: [
          'Duty of candour records, evidence of learning and improvement from safety events, incidents, and near misses.',
          'Feedback from people using services, staff surveys, and whistleblowing reports.',
        ],
        outstandingReference: 'Outstanding would demonstrate a proactive, positive culture where concerns are consistently listened to, thoroughly investigated, and lessons are learned and embedded to prevent future harm.',
      },
      {
        id: 'safe-2',
        title: 'Safe systems, pathways and transitions',
        statement: 'We work with people and our partners to establish and maintain safe systems of care, in which safety is managed, monitored and assured. We ensure continuity of care, including when people move between different services.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes'],
        vitalData: [
          'Records of referral, transfer, or transition of care, multi-disciplinary team meeting records.',
          'People’s care records or clinical records, policies and processes aligned with partners for shared learning.',
        ],
        outstandingReference: 'Outstanding indicates seamless, collaborative, and proactively managed transitions, ensuring continuity of care and safety across people\'s journeys.',
      },
      {
        id: 'safe-3',
        title: 'Safeguarding',
        statement: 'We work with people to understand what being safe means to them as well as with our partners on the best way to achieve this. We concentrate on improving people’s lives while protecting their right to live in safety, free from bullying, harassment, abuse, discrimination, avoidable harm and neglect. We make sure we share concerns quickly and appropriately.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes', 'Outcomes'],
        vitalData: [
          'Safeguarding policies, records, and training; Mental Capacity Act (MCA) records and training; Deprivation of Liberty Safeguards (DoLS) and Court of Protection records.',
          'Evidence of immediate action to keep people safe and collaborative working with partners.',
        ],
        outstandingReference: 'Outstanding shows a strong understanding of safeguarding, effective systems, and a commitment to upholding human rights and protecting people from abuse and neglect.',
      },
      {
        id: 'safe-4',
        title: 'Involving people to manage risks',
        statement: 'We work with people to understand and manage risks by thinking about their characteristics, behaviour, culture and beliefs. We operate a proportionate Summary of findings from our monitoring of risk management Page 10 of 18 approach to managing risks to people’s safety, where we focus on maximising people’s independence and choice and control over their lives.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes', 'Outcomes'],
        vitalData: [
          'People’s care records or clinical records, records of restrictive practice, risk assessments (person-centred, proportionate, regularly reviewed).',
          'Evidence of balanced and proportionate approaches to risk, respecting choices.',
        ],
        outstandingReference: 'Outstanding demonstrates holistic risk management, enabling people to make informed choices while ensuring safety and supportive care.',
      },
      {
        id: 'safe-5',
        title: 'Safe environments',
        statement: 'We make sure that the equipment, facilities and technology support the delivery of safe care and treatment. The design and maintenance of our environments keep people safe.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes'],
        vitalData: [
          'Observation of the care environment, equipment, staff practice; equipment maintenance and calibration records; health and safety risk assessments; business continuity plans.',
        ],
        outstandingReference: 'Outstanding ensures meticulous detection and control of environmental risks, with facilities, equipment, and technology consistently supporting safe care.',
      },
      {
        id: 'safe-6',
        title: 'Safe and effective staffing',
        statement: 'We make sure we have enough qualified, skilled and experienced staff to keep people safe from avoidable harm and to provide the right care and treatment.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes'],
        vitalData: [
          'Recruitment records, staff vacancy and turnover rates, staff records (appraisal, training, development, competency), staffing levels and skill mix records.',
          'Evidence of training in communication with people with learning disabilities and autistic people.',
        ],
        outstandingReference: 'Outstanding ensures sufficient numbers of qualified, skilled, and experienced staff, effectively supported and developed to provide safe, individualised care.',
      },
      {
        id: 'safe-7',
        title: 'Infection prevention and control',
        statement: 'We assess and manage the risk of infection. We detect and control the risk of it spreading and share concerns with others in a timely way.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes', 'Outcomes'],
        vitalData: [
          'Infection prevention and control policies, audits, and action plans; cleanliness and hygiene records for premises and equipment.',
        ],
        outstandingReference: 'Outstanding reflects an effective approach to assessing and managing infection risks, with prompt detection and control, and appropriate sharing of concerns.',
      },
      {
        id: 'safe-8',
        title: 'Medicines optimisation',
        statement: 'We make sure that people receive their medicines and treatments safely, in a way that meets their needs and preferences.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes'],
        vitalData: [
          'Medicines audits, action plans, and reviews; records of administration and dispensing medicines; people’s care records or clinical records; STOMP and STAMP records.',
          'Evidence of appropriate involvement of people in decisions about their medicines.',
        ],
        outstandingReference: 'Outstanding ensures medicines and treatments are safe, meet individual needs, capacities, and preferences, with people actively involved in planning and changes.',
      },
    ],
  },
  effective: {
    title: 'Effective',
    subtitle: 'Do people achieve good outcomes from their care and treatment?',
    color: '#2563eb',
    icon: Target,
    description: 'People and communities have the best possible outcomes, with care reflecting their needs and promoting a culture of continuous improvement.',
    qualityStatements: [
      {
        id: 'effective-1',
        title: 'Assessing needs',
        statement: 'We listen to people and our partners to assess and review people’s health, care and wellbeing needs. We do this in a holistic way, which includes their personal characteristics, behaviour, culture and beliefs.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'Assessments and records of meeting needs under the Equality Act 2010; assessments and/or best interest decisions under the MCA; clinical tools to assess pain and monitor risk; people’s care records or clinical records.',
          'Evidence of collaboration with people in assessing needs and routine reviews.',
        ],
        outstandingReference: 'Outstanding maximises the effectiveness of care by thoroughly assessing and reviewing health, care, wellbeing, and communication needs with people.',
      },
      {
        id: 'effective-2',
        title: 'Delivering evidence-based care and treatment',
        statement: 'We plan and deliver care and treatment in a way that is evidence-based and aligned with current legislation, standards and good practice. We do this by working with people, and we make sure that our practice and innovation is continually reviewed.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'Food and fluid charts, people’s care records or clinical records, quality improvement activity records, up-to-date national legislation and evidence-based good practice standards.',
        ],
        outstandingReference: 'Outstanding ensures care and treatment are planned and delivered with people, in line with legislation and current evidence-based good practice and standards, promoting innovation.',
      },
      {
        id: 'effective-3',
        title: 'How staff, teams and services work together',
        statement: 'We work effectively across teams and services and with our partners in health and care to deliver care and treatment. We do this by making sure that people only need to tell their story once.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Observation', 'Processes'],
        vitalData: [
          'Information sharing and transfer of records across or between services; multi-disciplinary team meeting records; people’s care records or clinical records.',
        ],
        outstandingReference: 'Outstanding demonstrates effective collaboration across teams and services, ensuring people only need to tell their story once by sharing needs assessments for continuity of care.',
      },
      {
        id: 'effective-4',
        title: 'Supporting people to live healthier lives',
        statement: 'We support people to live healthier lives, including through targeted support for people who need it most. We do this by working with people to make choices about their health and wellbeing, and we work with our partners to reduce health inequalities.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes'],
        vitalData: [
          'Activities lists, annual health checks or screening records, hospital passports, people’s care records or clinical records.',
        ],
        outstandingReference: 'Outstanding empowers and supports people to manage their own health and wellbeing, make healthier choices, and proactively prevent deterioration.',
      },
      {
        id: 'effective-5',
        title: 'Monitoring and improving outcomes',
        statement: 'We routinely monitor people’s care and treatment to continuously improve it. We ensure that people have the best possible outcomes and that we can demonstrate this.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'People\'s care records or clinical records, provider-led audits and action plans, clinical outcomes, benchmarking data, quality of life outcomes.',
        ],
        outstandingReference: 'Outstanding involves routinely monitoring people’s care and treatment to continuously improve it, ensuring consistently positive outcomes that meet both clinical and personal expectations.',
      },
      {
        id: 'effective-6',
        title: 'Consent to care and treatment',
        statement: 'We make sure that people have the information they need to make decisions about their care and treatment and are actively involved in the process. We make sure that their rights are respected and that they are supported to give consent.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Consent policies, capacity assessments, best interest meetings and evidence of power of attorney, people’s care records/clinical records.',
        ],
        outstandingReference: 'Outstanding ensures people understand their rights around consent, which are consistently respected when delivering person-centred care and treatment.',
      },
    ],
  },
  caring: {
    title: 'Caring',
    subtitle: 'Are staff kind and compassionate?',
    color: '#059669',
    icon: Heart,
    description: 'People are treated with kindness, empathy, and compassion, with their privacy and dignity respected, and choices honoured for the best possible outcomes.',
    qualityStatements: [
      {
        id: 'caring-1',
        title: 'Kindness, compassion and dignity',
        statement: 'We always treat people with kindness, empathy and compassion and we respect their privacy and dignity. We treat colleagues well and behave kindly to honour our commitment to care for all.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Observation'],
        vitalData: [
          'Observation of staff practice and culture, the care environment, feedback from people using services, staff feedback, commissioner feedback.',
        ],
        outstandingReference: 'Outstanding consistently demonstrates kindness, empathy, and compassion, respecting privacy and dignity for both people using services and colleagues.',
      },
      {
        id: 'caring-2',
        title: 'Treating people as individuals',
        statement: 'We treat people as individuals and make sure their care, support and treatment meets their needs and preferences. We take account of their strengths, abilities, aspirations, culture and unique backgrounds and protected characteristics.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Observation', 'Processes'],
        vitalData: [
          'People\'s care records or clinical records reflecting individual needs and preferences; evidence of meeting personal, cultural, social, and religious needs; communication support plans.',
        ],
        outstandingReference: 'Outstanding ensures people are treated as individuals, with care, support, and treatment tailored to their unique needs, preferences, strengths, and protected characteristics.',
      },
      {
        id: 'caring-3',
        title: 'Independence, choice and control',
        statement: 'We promote people’s independence, so they know their rights and have choice and control over their own care, treatment and wellbeing.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'People’s care records or clinical records, evidence of access to community/activities, specialist/adaptive equipment provision, records of decision-making support.',
        ],
        outstandingReference: 'Outstanding actively promotes people’s independence, ensuring they know their rights and have choice and control over their care, treatment, and wellbeing.',
      },
      {
        id: 'caring-4',
        title: 'Responding to people\'s immediate needs',
        statement: 'We listen to and understand people’s needs, views and wishes. We respond to these in a timely way and support people to minimise any concern or distress.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes'],
        vitalData: [
          'People’s care records or clinical records, evidence of staff communication and observation skills, use of appropriate tools and technology to recognise urgent needs.',
        ],
        outstandingReference: 'Outstanding involves listening to and understanding people’s immediate needs, views, and wishes, and responding quickly to minimise discomfort, concern, or distress.',
      },
      {
        id: 'caring-5',
        title: 'Workforce wellbeing and enablement',
        statement: 'We care for and promote the wellbeing of our staff, and we support and enable them to always deliver person centred care.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Mechanisms to monitor, improve, and promote staff safety and wellbeing; staff management policies; staff sickness, vacancy, and turnover rates; staff feedback mechanisms.',
        ],
        outstandingReference: 'Outstanding demonstrates care for and promotion of staff wellbeing, enabling them to consistently deliver person-centred care through an inclusive, listening culture and timely support.',
      },
    ],
  },
  responsive: {
    title: 'Responsive',
    subtitle: 'Do services meet peoples needs?',
    color: '#7c3aed',
    icon: Users,
    description: 'Care is planned and delivered with people at its centre, accessible, and meets diverse community needs, with feedback actively used for improvement.',
    qualityStatements: [
      {
        id: 'responsive-1',
        title: 'Person-centred care',
        statement: 'We plan and deliver person-centred care and treatment that is appropriate and accessible for people. We do this in partnership with people and we respond to their changing needs.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Observation', 'Processes'],
        vitalData: [
          'People’s care records or clinical records reflecting physical, mental, emotional, and social needs; evidence of involvement in care planning and decision-making; reasonable adjustments records.',
        ],
        outstandingReference: 'Outstanding ensures people are at the centre of their care and treatment choices, partnering with them to respond to their changing needs and provide appropriate, accessible care.',
      },
      {
        id: 'responsive-2',
        title: 'Care provision, integration, and continuity',
        statement: 'We understand the diverse health and care needs of people and our local communities, and we deliver joined-up and flexible care, support and treatment that gives people choice and continuity.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes'],
        vitalData: [
          'Arrangements to ensure continuity of care, people’s care records or clinical records, commissioner and other system partner feedback.',
        ],
        outstandingReference: 'Outstanding reflects an understanding of diverse health and care needs, delivering joined-up, flexible care that supports choice and continuity.',
      },
      {
        id: 'responsive-3',
        title: 'Providing information',
        statement: 'We provide appropriate, accurate and up-to-date information in a way that people can understand. This supports them to make decisions about their care and treatment and helps them to understand their rights and choices.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Arrangements for explaining fees clearly; identifying people’s communication preferences; information sharing with people; meeting the Accessible Information Standard.',
        ],
        outstandingReference: 'Outstanding ensures appropriate, accurate, and up-to-date information is provided in formats tailored to individual needs, supporting rights and choices.',
      },
      {
        id: 'responsive-4',
        title: 'Listening to and involving people',
        statement: 'We make it easy for people to share their feedback and ideas or to raise a concern or complaint. We actively involve people in decisions and demonstrate that we have reflected on their feedback and taken action.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Observation'],
        vitalData: [
          'Collecting people’s feedback, taking action, and sharing learning records; complaints records and outcomes; improvement plans and audits; advocacy and support service records.',
        ],
        outstandingReference: 'Outstanding makes it easy for people to share feedback and complaints, actively involving them in decisions and demonstrating that changes have been made as a result.',
      },
      {
        id: 'responsive-5',
        title: 'Equity in access',
        statement: 'We make sure that everyone can access the care, support and treatment they need when they need it.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes', 'Outcomes'],
        vitalData: [
          'People\'s care records or clinical records; provider-led audits of processes; records and risk assessments about accessible facilities and premises.',
        ],
        outstandingReference: 'Outstanding ensures everyone can access the care, support, and treatment they need when they need it, actively addressing discrimination and inequality.',
      },
      {
        id: 'responsive-6',
        title: 'Equity in experiences and outcomes',
        statement: 'We make sure that people’s experiences and outcomes are positive. We do this by seeking and acting on information about people who are most likely to experience inequality.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'People’s care records or clinical records; improvement plans and audits; data on demographics and inequalities.',
        ],
        outstandingReference: 'Outstanding actively seeks and responds to information about people likely to experience inequality, tailoring care to promote equality in experience and outcomes.',
      },
      {
        id: 'responsive-7',
        title: 'Planning for the future',
        statement: 'We support people to plan for important life changes, so they can have the best possible outcomes, including at the end of their life.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'DNACPR (Do Not Attempt Cardiopulmonary Resuscitation) and ReSPECT (Recommended Summary Plan for Emergency Care and Treatment) decisions; end-of-life care planning; people\'s care records or clinical records.',
        ],
        outstandingReference: 'Outstanding supports people to plan for important life changes, including end-of-life, enabling informed decisions about their future.',
      },
    ],
  },
  wellled: {
    title: 'Well-led',
    subtitle: 'Is the service well-led?',
    color: '#ea580c',
    icon: TrendingUp,
    description: 'The organisation has an inclusive and positive culture of continuous learning and improvement, with effective governance and leadership that supports safe, integrated, person-centred, and sustainable care, reducing inequalities.',
    qualityStatements: [
      {
        id: 'wellled-1',
        title: 'Shared direction and culture',
        statement: 'We have a shared vision, strategy and culture. This is based on transparency, equity, equality, and human rights, diversity and inclusion, engagement, candour, safety and learning. It is understood and practiced by the whole organisation, and it reflects the needs of our local communities.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Business plans, equality, diversity, and inclusion (EDI) policies, monitoring service objectives, vision, aims, and strategy documents.',
        ],
        outstandingReference: 'Outstanding demonstrates a shared vision, strategy, and culture based on transparency, equity, equality, human rights, diversity, and inclusion, effectively meeting community needs.',
      },
      {
        id: 'wellled-2',
        title: 'Capable, compassionate and inclusive leaders',
        statement: 'We have inclusive leaders at all levels with the skills, knowledge, experience and credibility to lead effectively. They are visible, approachable and they embody the culture and values of the organisation with integrity, openness and honesty.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Evidence of compliance with Fit and Proper Person Requirements (FPPR); leadership development and training records; recruitment and induction records; registered manager status and changes.',
        ],
        outstandingReference: 'Outstanding showcases inclusive leaders at all levels with the skills, knowledge, experience, and credibility to lead effectively, embodying the organisation\'s culture and values with integrity and openness.',
      },
      {
        id: 'wellled-3',
        title: 'Freedom to speak up',
        statement: 'We create a positive culture where people feel that they can speak up and that their voice will be heard. Our people and leaders are not afraid to raise concerns, and we investigate them sensitively and act on them for learning and improvement.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Whistleblowing records, mechanisms for seeking and responding to staff feedback, records of incident investigations, evidence of apologies and learning.',
        ],
        outstandingReference: 'Outstanding creates a positive culture where people feel empowered to speak up, with their voices heard, and concerns investigated sensitively and acted upon for learning and improvement.',
      },
      {
        id: 'wellled-4',
        title: 'Workforce equality, diversity and inclusion',
        statement: 'We value our workforce and strive to create an inclusive and fair culture. We do this by continuous learning and development, and we are committed to improving equality and equity for all our staff. We also actively seek to prevent bullying and harassment.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes'],
        vitalData: [
          'Equality, diversity, and inclusion policies and training; flexible working arrangements; reasonable adjustments and assistive technology for staff; records of incidents towards staff; workforce or EDI strategy and associated objectives and action plans.',
        ],
        outstandingReference: 'Outstanding values diversity, striving for an inclusive and fair culture by continuously improving equality and equity for all staff and actively preventing bullying and harassment.',
      },
      {
        id: 'wellled-5',
        title: 'Governance, management and sustainability',
        statement: 'We have clear responsibilities, roles, systems of accountability and good governance. We use these to manage and deliver high-quality, sustainable care, treatment and support. We act on the best information available to us, and we are open and honest. We do this to deliver better outcomes for people.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'Business continuity plans and risk register; governance arrangements and organisational structure (roles and responsibilities); information security, data protection, and GDPR arrangements; quality management systems and reporting; workforce planning; Data Security and Protection Toolkit (DSPT) compliance.',
          'Digital record systems are specifically considered under this quality statement.',
        ],
        outstandingReference: 'Outstanding has clear responsibilities, roles, systems of accountability, and good governance to deliver high-quality, sustainable care, acting on information about risk, performance, and outcomes.',
      },
      {
        id: 'wellled-6',
        title: 'Partnerships and communities',
        statement: 'We understand our duty to collaborate and work in partnership, so our services work seamlessly for people. We share information and learning with partners and collaborate for improvement.',
        evidenceCategories: ["People's experience", 'Feedback from staff and leaders', 'Feedback from partners', 'Processes'],
        vitalData: [
          'Examples of sharing learning and best practice; records of collaboration; Trusted Assessors/Discharge to Assess schemes; commissioner and other system partner feedback.',
        ],
        outstandingReference: 'Outstanding demonstrates an understanding of the duty to collaborate and work in partnership, ensuring services work seamlessly for people and sharing information and learning for continuous improvement.',
      },
      {
        id: 'wellled-7',
        title: 'Learning, improvement and innovation',
        statement: 'We are committed to continuously learning, improving and innovating. We are led by the needs of people and our communities, and we do this to improve the quality of our services and people’s outcomes.',
        evidenceCategories: ['Feedback from staff and leaders', 'Processes', 'Outcomes'],
        vitalData: [
          'Evidence of embedding learning and making improvements; evidence of engagement in innovation initiatives; research participation records.',
        ],
        outstandingReference: 'Outstanding focuses on continuous learning, innovation, and improvement across the organisation and local system, encouraging creative ways to deliver equality of experience, outcome, and quality of life.',
      },
      {
        id: 'wellled-8',
        title: 'Environmental sustainability – sustainable development',
        statement: 'We understand our responsibility for driving environmental sustainability and look for ways to reduce our impact on the environment. We do this to prioritise the long-term health and wellbeing of people and our local communities.',
        evidenceCategories: ['Processes'],
        vitalData: [
          'Staff awareness and education records, carbon reduction plans (travel, medicines, supply chain), health promotion and prevention initiatives, estates and facilities measures (energy saving, waste reduction), efficient service delivery records.',
          'Note: This quality statement is currently assessed in NHS trusts at trust level only and is under development for other service types, with wider changes planned for the second half of 2025/26.',
        ],
        outstandingReference: 'Outstanding would demonstrate a deep understanding of environmental impact and proactive efforts to reduce it, embedding net-zero care principles in planning and delivery.',
      },
    ],
  },
};
