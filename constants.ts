import { Therapist, AssessmentType, RiskLevel, MockStudentData } from './types';

export const PHQ9_QUESTIONS = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself - or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way"
];

export const GAD7_QUESTIONS = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid as if something awful might happen"
];

export const MYSORE_THERAPISTS: Therapist[] = [
  {
    id: 't1',
    name: 'Dr. T.S. Sathyanarayana Rao',
    specialty: 'Senior Psychiatrist',
    hospital: 'JSS Hospital',
    address: 'Mahatma Gandhi Rd, Agrahara, Chamrajpura, Mysuru, Karnataka 570004',
    phone: '+91 821 233 5555',
    imageUrl: 'https://picsum.photos/200/200?random=1',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=JSS+Hospital+Mysore+Psychiatry',
    coordinates: { lat: 12.2965, lng: 76.6534 }
  },
  {
    id: 't2',
    name: 'Dr. Raveesh B.N',
    specialty: 'Clinical Psychologist',
    hospital: 'Mysore Medical College',
    address: 'Irwin Road, Mysuru, Karnataka 570001',
    phone: '+91 821 252 0512',
    imageUrl: 'https://picsum.photos/200/200?random=2',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mysore+Medical+College',
    coordinates: { lat: 12.3113, lng: 76.6508 }
  },
  {
    id: 't3',
    name: 'Mind Care Clinic',
    specialty: 'Counseling & Therapy',
    hospital: 'Private Clinic',
    address: 'Saraswathipuram, Mysuru, Karnataka 570009',
    phone: '+91 99000 12345',
    imageUrl: 'https://picsum.photos/200/200?random=3',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Psychiatrist+Saraswathipuram+Mysore',
    coordinates: { lat: 12.2998, lng: 76.6345 }
  }
];

export const ADMIN_MOCK_STUDENTS: MockStudentData[] = [
  { id: 's1', name: 'Arjun Kumar', lastAssessment: '2024-05-20', riskLevel: RiskLevel.HIGH, status: 'Flagged' },
  { id: 's2', name: 'Neha Sharma', lastAssessment: '2024-05-21', riskLevel: RiskLevel.LOW, status: 'Active' },
  { id: 's3', name: 'Rohan Gupta', lastAssessment: '2024-05-19', riskLevel: RiskLevel.MODERATE, status: 'Active' },
  { id: 's4', name: 'Priya Singh', lastAssessment: '2024-05-22', riskLevel: RiskLevel.SEVERE, status: 'Flagged' },
  { id: 's5', name: 'David Raj', lastAssessment: '2024-05-18', riskLevel: RiskLevel.LOW, status: 'Active' }
];

export const calculateRisk = (score: number, type: AssessmentType): RiskLevel => {
  if (type === AssessmentType.PHQ9) {
    if (score <= 4) return RiskLevel.LOW;
    if (score <= 9) return RiskLevel.LOW; // Mild
    if (score <= 14) return RiskLevel.MODERATE;
    if (score <= 19) return RiskLevel.HIGH; // Moderately Severe
    return RiskLevel.SEVERE;
  } else {
    // GAD-7
    if (score <= 4) return RiskLevel.LOW;
    if (score <= 9) return RiskLevel.LOW; // Mild
    if (score <= 14) return RiskLevel.MODERATE;
    return RiskLevel.SEVERE;
  }
};