import { Shield, Target, Heart, Users, TrendingUp, HandHeart, Ear, BrainCircuit } from 'lucide-react';
import type { CQCData } from '@/types';

export const cqcDomains: CQCData = {
  safe: {
    title: 'Safe',
    subtitle: 'Are people protected from abuse and avoidable harm?',
    color: '#dc2626',
    icon: Shield,
    description: 'This domain examines how well the service protects people from abuse, neglect and avoidable harm.',
    questions: [
      {
        id: 'safe-1',
        category: 'Safeguarding',
        question: 'Do staff understand how to protect people from abuse and the service works well with other agencies to do so?',
        keyLines: ['Staff training records', 'Safeguarding policies', 'Incident reporting', 'Multi-agency working'],
        weight: 'critical',
        guidance: 'Look for evidence of safeguarding training, clear policies, and effective incident management.',
        benchmarks: {
          outstanding: 'Proactive safeguarding culture with innovative protection measures',
          good: 'Consistent safeguarding practices with effective agency partnerships',
          requiresImprovement: 'Basic safeguarding in place but inconsistent application',
          inadequate: 'Safeguarding failures or lack of proper procedures'
        }
      },
      {
        id: 'safe-2',
        category: 'Risk Assessment',
        question: 'Are risks to people assessed and their safety monitored and managed so they are supported to stay safe?',
        keyLines: ['Individual risk assessments', 'Environmental risk assessments', 'Care plan integration', 'Regular reviews'],
        weight: 'critical',
        guidance: 'Check for comprehensive risk assessments that enable independence while maintaining safety.',
        benchmarks: {
          outstanding: 'Dynamic risk management enabling maximum independence',
          good: 'Thorough risk assessments regularly reviewed and updated',
          requiresImprovement: 'Basic risk assessments but limited integration with care',
          inadequate: 'Inadequate risk assessment leading to harm or over-restriction'
        }
      },
      {
        id: 'safe-3',
        category: 'Staffing',
        question: 'Are there sufficient numbers of suitable staff to keep people safe?',
        keyLines: ['Staffing levels', 'Dependency assessments', 'Recruitment processes', 'Staff retention'],
        weight: 'critical',
        guidance: 'Examine staffing ratios, recruitment practices, and how staffing levels meet residents needs.',
        benchmarks: {
          outstanding: 'Optimal staffing with exceptional recruitment and retention',
          good: 'Appropriate staffing levels maintained consistently',
          requiresImprovement: 'Generally adequate staffing with occasional gaps',
          inadequate: 'Insufficient staffing compromising safety and care quality'
        }
      },
      {
        id: 'safe-4',
        category: 'Medicine Management',
        question: 'Do people receive their medicines safely?',
        keyLines: ['MAR charts', 'Medicine storage', 'Staff competency', 'Pharmacy partnerships'],
        weight: 'critical',
        guidance: 'Review medication administration records, storage conditions, and staff training.',
        benchmarks: {
          outstanding: 'Exemplary medication management with innovative safety measures',
          good: 'Consistent safe medication practices',
          requiresImprovement: 'Generally safe but with minor medication errors',
          inadequate: 'Unsafe medication practices putting people at risk'
        }
      }
    ]
  },
  effective: {
    title: 'Effective',
    subtitle: 'Do people achieve good outcomes from their care and treatment?',
    color: '#2563eb',
    icon: Target,
    description: 'This domain looks at the effectiveness of care and treatment in achieving good outcomes.',
    questions: [
      {
        id: 'effective-1',
        category: 'Assessment and Planning',
        question: 'Are peoples needs assessed and their care delivered in line with current legislation?',
        keyLines: ['Comprehensive assessments', 'Person-centered care plans', 'Regular reviews', 'Outcome measurement'],
        weight: 'critical',
        guidance: 'Check for thorough assessments leading to personalized care plans with measurable outcomes.',
        benchmarks: {
          outstanding: 'Exceptional assessment and planning leading to outstanding outcomes',
          good: 'Thorough assessments with effective care planning',
          requiresImprovement: 'Basic assessments but limited outcome focus',
          inadequate: 'Poor assessment practices leading to inadequate care'
        }
      },
      {
        id: 'effective-2',
        category: 'Nutrition and Hydration',
        question: 'Are people supported to live healthier lives and have their nutritional needs met?',
        keyLines: ['Nutrition screening', 'Dietitian involvement', 'Food quality', 'Weight monitoring'],
        weight: 'high',
        guidance: 'Review nutrition assessments, meal quality, and support for those with special dietary needs.',
        benchmarks: {
          outstanding: 'Exceptional nutrition support promoting optimal health',
          good: 'Effective nutrition management meeting individual needs',
          requiresImprovement: 'Basic nutrition support with some gaps',
          inadequate: 'Poor nutrition management affecting health outcomes'
        }
      },
      {
        id: 'effective-3',
        category: 'Mental Capacity',
        question: 'Are staff working within the principles of the Mental Capacity Act?',
        keyLines: ['MCA training', 'Capacity assessments', 'Best interests decisions', 'DoLS applications'],
        weight: 'critical',
        guidance: 'Verify MCA compliance, capacity assessments, and best interests decision-making.',
        benchmarks: {
          outstanding: 'Exemplary MCA practice promoting rights and choices',
          good: 'Consistent MCA compliance with good understanding',
          requiresImprovement: 'Basic MCA understanding but inconsistent application',
          inadequate: 'Poor MCA practice violating peoples rights'
        }
      }
    ]
  },
  caring: {
    title: 'Caring',
    subtitle: 'Are staff kind and compassionate?',
    color: '#059669',
    icon: Heart,
    description: 'This domain examines whether staff treat people with kindness, dignity and respect.',
    questions: [
      {
        id: 'caring-1',
        category: 'Compassionate Care',
        question: 'Do staff treat people with kindness, respect and compassion?',
        keyLines: ['Staff interactions', 'Resident feedback', 'Family testimonials', 'Observation evidence'],
        weight: 'critical',
        guidance: 'Observe staff interactions and gather feedback about compassionate care delivery.',
        benchmarks: {
          outstanding: 'Exceptional compassion creating a loving environment',
          good: 'Consistently kind and respectful interactions',
          requiresImprovement: 'Generally caring but some inconsistencies',
          inadequate: 'Lack of compassion or disrespectful treatment'
        }
      },
      {
        id: 'caring-2',
        category: 'Dignity and Privacy',
        question: 'Do staff respect peoples privacy and dignity?',
        keyLines: ['Personal care practices', 'Confidentiality', 'Room privacy', 'Consultation practices'],
        weight: 'high',
        guidance: 'Check privacy during personal care, confidentiality practices, and respect for personal space.',
        benchmarks: {
          outstanding: 'Exceptional privacy and dignity maintained at all times',
          good: 'Consistent respect for privacy and dignity',
          requiresImprovement: 'Generally respectful but occasional lapses',
          inadequate: 'Privacy and dignity not adequately protected'
        }
      },
      {
        id: 'caring-3',
        category: 'Emotional Support',
        question: 'Are people provided with emotional support to meet their needs?',
        keyLines: ['Emotional support plans', 'Staff training in emotional intelligence', 'Access to counselling', 'Family involvement in support'],
        weight: 'high',
        guidance: 'Evaluate the availability and quality of emotional support for residents, including staff skills and resources.',
        benchmarks: {
            outstanding: 'A proactive and highly personalised approach to emotional wellbeing is embedded in the culture.',
            good: 'People consistently receive effective emotional support.',
            requiresImprovement: 'Emotional support is available but may be inconsistent or not always effective.',
            inadequate: 'Emotional needs are frequently not met, leading to distress.'
        }
      }
    ]
  },
  responsive: {
    title: 'Responsive',
    subtitle: 'Do services meet peoples needs?',
    color: '#7c3aed',
    icon: Users,
    description: 'This domain looks at how services are planned and delivered to meet peoples needs.',
    questions: [
      {
        id: 'responsive-1',
        category: 'Personalized Care',
        question: 'Is care coordinated and delivered to meet peoples needs and preferences?',
        keyLines: ['Individual preferences', 'Cultural needs', 'Flexible care delivery', 'Choice accommodation'],
        weight: 'critical',
        guidance: 'Check how well services adapt to individual needs and preferences.',
        benchmarks: {
          outstanding: 'Exceptional personalization meeting all individual needs',
          good: 'Good personalization with flexible approach',
          requiresImprovement: 'Some personalization but limited flexibility',
          inadequate: 'One-size-fits-all approach ignoring individual needs'
        }
      },
      {
        id: 'responsive-2',
        category: 'Activities and Engagement',
        question: 'Are there facilities and activities available for people?',
        keyLines: ['Activity programs', 'Individual interests', 'Community links', 'Meaningful occupation'],
        weight: 'high',
        guidance: 'Review activity provision, individual engagement, and community connections.',
        benchmarks: {
          outstanding: 'Exceptional activities promoting fulfillment and joy',
          good: 'Good range of meaningful activities available',
          requiresImprovement: 'Basic activities but limited individual focus',
          inadequate: 'Poor activity provision leading to boredom'
        }
      },
      {
        id: 'responsive-3',
        category: 'Listening to Concerns',
        question: 'Is there an effective system to listen to and act on concerns and complaints?',
        keyLines: ['Complaints policy', 'Logging and investigation', 'Learning from complaints', 'Feedback on outcomes'],
        weight: 'medium',
        guidance: 'Examine the complaints procedure, how complaints are handled, and what is learned from them.',
        benchmarks: {
          outstanding: 'A proactive approach to complaints, with clear learning and service improvement.',
          good: 'A clear and effective complaints process is in place and used.',
          requiresImprovement: 'A complaints system exists, but it may not be accessible or effective.',
          inadequate: 'No clear complaints system, or complaints are not handled properly.'
        }
      }
    ]
  },
  wellled: {
    title: 'Well-led',
    subtitle: 'Is the service well-led?',
    color: '#ea580c',
    icon: TrendingUp,
    description: 'This domain examines the leadership, governance and culture of the service.',
    questions: [
      {
        id: 'wellled-1',
        category: 'Leadership and Vision',
        question: 'Is there a clear vision and credible strategy to deliver high-quality care?',
        keyLines: ['Vision and values', 'Strategic planning', 'Leadership capability', 'Change management'],
        weight: 'critical',
        guidance: 'Review leadership structure, vision clarity, and strategic planning effectiveness.',
        benchmarks: {
          outstanding: 'Inspirational leadership with clear vision driving excellence',
          good: 'Good leadership with clear direction and purpose',
          requiresImprovement: 'Adequate leadership but vision could be clearer',
          inadequate: 'Poor leadership lacking clear direction'
        }
      },
      {
        id: 'wellled-2',
        category: 'Governance Systems',
        question: 'Are there reliable systems for assessing and monitoring the quality of services?',
        keyLines: ['Quality assurance', 'Audit systems', 'Performance monitoring', 'Risk management'],
        weight: 'critical',
        guidance: 'Examine quality monitoring systems, audit processes, and governance structures.',
        benchmarks: {
          outstanding: 'Exceptional governance systems driving continuous improvement',
          good: 'Robust governance with effective monitoring systems',
          requiresImprovement: 'Basic governance but some system weaknesses',
          inadequate: 'Poor governance failing to assure quality'
        }
      },
      {
        id: 'wellled-3',
        category: 'Learning and Improvement',
        question: 'Is there a culture of continuous learning, improvement and innovation?',
        keyLines: ['Learning from incidents', 'Staff development', 'Innovation initiatives', 'Service user feedback integration'],
        weight: 'high',
        guidance: 'Assess how the service learns from events, supports staff development, and encourages innovation to improve care.',
        benchmarks: {
            outstanding: 'A deeply embedded culture of learning and innovation drives continuous service improvement.',
            good: 'The service consistently learns and improves from feedback and incidents.',
            requiresImprovement: 'There is some learning, but it is not consistently applied to improve the service.',
            inadequate: 'The service fails to learn from mistakes or feedback, and does not improve.'
        }
      }
    ]
  }
};
