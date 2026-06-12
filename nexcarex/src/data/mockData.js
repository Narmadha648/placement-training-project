// Mock data for NexCareX

export const mockUser = {
  id: 1,
  name: 'Margaret Johnson',
  age: 72,
  role: 'elderly',
  avatar: null,
  healthScore: 82,
  joinedDate: '2024-01-15',
};

export const mockTasks = [
  { id: 1, type: 'medicine', title: 'Morning Medicine', time: '8:00 AM', done: true, icon: '💊', priority: 'high' },
  { id: 2, type: 'meal', title: 'Breakfast', time: '8:30 AM', done: true, icon: '🍳', priority: 'medium' },
  { id: 3, type: 'exercise', title: 'Morning Walk', time: '9:30 AM', done: false, icon: '🚶', priority: 'medium' },
  { id: 4, type: 'medicine', title: 'Blood Pressure Medicine', time: '12:00 PM', done: false, icon: '💊', priority: 'high' },
  { id: 5, type: 'meal', title: 'Lunch', time: '1:00 PM', done: false, icon: '🥗', priority: 'medium' },
  { id: 6, type: 'appointment', title: 'Dr. Smith Checkup', time: '3:00 PM', done: false, icon: '👨‍⚕️', priority: 'high' },
  { id: 7, type: 'medicine', title: 'Evening Medicine', time: '6:00 PM', done: false, icon: '💊', priority: 'high' },
  { id: 8, type: 'meal', title: 'Dinner', time: '7:00 PM', done: false, icon: '🍽️', priority: 'medium' },
];

export const mockMedicines = [
  { id: 1, name: 'Lisinopril', dose: '10mg', time: '8:00 AM', taken: true, color: '#2563EB', icon: '💊' },
  { id: 2, name: 'Metformin', dose: '500mg', time: '12:00 PM', taken: false, color: '#10B981', icon: '💊' },
  { id: 3, name: 'Atorvastatin', dose: '20mg', time: '6:00 PM', taken: false, color: '#F59E0B', icon: '💊' },
  { id: 4, name: 'Aspirin', dose: '81mg', time: '8:00 AM', taken: true, color: '#EF4444', icon: '💊' },
];

export const mockAppointments = [
  { id: 1, doctor: 'Dr. Sarah Smith', specialty: 'Cardiologist', date: 'Today', time: '3:00 PM', location: 'City Medical Center', urgent: false },
  { id: 2, doctor: 'Dr. James Wilson', specialty: 'General Physician', date: 'Tomorrow', time: '10:00 AM', location: 'Community Clinic', urgent: false },
  { id: 3, doctor: 'Dr. Emily Chen', specialty: 'Ophthalmologist', date: 'Jun 18', time: '2:00 PM', location: 'Eye Care Center', urgent: false },
];

export const mockAIPredictions = [
  { id: 1, type: 'warning', title: 'Medicine Adherence Risk', description: 'Based on your pattern, there is a high probability you may forget your noon medicine.', probability: 87, icon: '⚠️', color: '#F59E0B' },
  { id: 2, type: 'info', title: 'Sleep Pattern Change', description: 'Your sleep time has shifted 45 minutes later this week. This may affect your morning routine.', probability: 72, icon: '😴', color: '#6366F1' },
  { id: 3, type: 'success', title: 'Exercise Streak', description: 'You are likely to complete your morning walk today. Keep it up!', probability: 91, icon: '🏃', color: '#10B981' },
  { id: 4, type: 'danger', title: 'Meal Skip Detected', description: 'Anomaly detected: You have not logged breakfast for 2 days.', probability: 93, icon: '🍽️', color: '#EF4444' },
];

export const mockHealthScoreHistory = {
  weekly: [75, 78, 72, 80, 82, 79, 82],
  monthly: [70, 72, 75, 73, 78, 76, 80, 79, 81, 82, 80, 82],
  labels: {
    weekly: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    monthly: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  components: {
    medicine: 90,
    meals: 85,
    exercise: 70,
    sleep: 80,
    appointments: 95,
    mood: 75,
  },
};

export const mockMoodHistory = [
  { date: 'Mon', mood: 'happy', score: 5 },
  { date: 'Tue', mood: 'normal', score: 3 },
  { date: 'Wed', mood: 'sad', score: 2 },
  { date: 'Thu', mood: 'happy', score: 5 },
  { date: 'Fri', mood: 'normal', score: 3 },
  { date: 'Sat', mood: 'happy', score: 5 },
  { date: 'Sun', mood: 'normal', score: 3 },
];

export const mockElderlyUsers = [
  { id: 1, name: 'Margaret Johnson', age: 72, healthScore: 82, lastSeen: '5 min ago', status: 'active', riskLevel: 'low', avatar: null },
  { id: 2, name: 'Robert Davis', age: 78, healthScore: 65, lastSeen: '2 hrs ago', status: 'idle', riskLevel: 'medium', avatar: null },
  { id: 3, name: 'Dorothy Wilson', age: 81, healthScore: 45, lastSeen: '6 hrs ago', status: 'alert', riskLevel: 'high', avatar: null },
  { id: 4, name: 'Harold Brown', age: 69, healthScore: 91, lastSeen: '1 min ago', status: 'active', riskLevel: 'low', avatar: null },
];

export const mockRecentActivity = [
  { id: 1, action: 'Took morning medicine', time: '8:02 AM', type: 'medicine', icon: '💊' },
  { id: 2, action: 'Had breakfast', time: '8:35 AM', type: 'meal', icon: '🍳' },
  { id: 3, action: 'Logged mood: Happy', time: '9:00 AM', type: 'mood', icon: '😊' },
  { id: 4, action: 'Skipped morning walk', time: '9:30 AM', type: 'alert', icon: '⚠️' },
  { id: 5, action: 'Read daily news', time: '10:15 AM', type: 'activity', icon: '📰' },
];

export const mockChatHistory = [
  { id: 1, role: 'user', message: 'Did I take my medicine today?', time: '9:00 AM' },
  { id: 2, role: 'ai', message: 'Good morning, Margaret! Yes, you took your Lisinopril at 8:02 AM this morning. You still need to take your Metformin at noon and Atorvastatin at 6 PM. Would you like a reminder?', time: '9:00 AM' },
  { id: 3, role: 'user', message: 'When is my next doctor appointment?', time: '9:01 AM' },
  { id: 4, role: 'ai', message: 'Your next appointment is TODAY at 3:00 PM with Dr. Sarah Smith (Cardiologist) at City Medical Center. I suggest leaving around 2:30 PM. Shall I notify your family?', time: '9:01 AM' },
];

export const mockAIResponses = {
  'medicine': (user) => `Yes ${user?.name || 'there'}! You took your morning Lisinopril at 8:02 AM. You still need your Metformin at noon and Atorvastatin at 6 PM.`,
  'appointment': () => `Your next appointment is TODAY at 3:00 PM with Dr. Sarah Smith (Cardiologist) at City Medical Center.`,
  'health': (user) => `Your current health score is ${user?.healthScore || 82}/100 — that's great! Medicine adherence is at 90%, meals at 85%, and exercise at 70%.`,
  'what should': () => `Based on your routine, I suggest: 1) Take your morning walk at 9:30 AM 2) Prepare for your 3 PM doctor appointment 3) Don't forget your noon medicine.`,
  'default': () => `I'm here to help! You can ask me about your medicines, appointments, health score, or daily tasks. What would you like to know?`,
};

export const mockCalendarEvents = [
  { id: 1, title: 'Dr. Smith Checkup', date: new Date(), type: 'appointment', color: '#2563EB' },
  { id: 2, title: 'Medicine Refill', date: new Date(Date.now() + 86400000 * 2), type: 'medicine', color: '#10B981' },
  { id: 3, title: 'Granddaughter Birthday', date: new Date(Date.now() + 86400000 * 5), type: 'birthday', color: '#F59E0B' },
  { id: 4, title: 'Flu Vaccination', date: new Date(Date.now() + 86400000 * 7), type: 'vaccination', color: '#6366F1' },
  { id: 5, title: 'Eye Doctor', date: new Date(Date.now() + 86400000 * 7), type: 'appointment', color: '#2563EB' },
];

export const mockAdminStats = {
  totalUsers: 1248,
  activeUsers: 987,
  caregivers: 156,
  families: 432,
  alertsToday: 23,
  mlAccuracy: 94.2,
};
