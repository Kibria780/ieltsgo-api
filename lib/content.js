// Original IELTS-style practice content for IELTS Go (new platform).
// All passages/questions written for this platform — no copied exam papers.

export const MODULES = [
  { id: 'listening', name: 'Listening', icon: '🎧', desc: 'Real IELTS-style audio practice with instant answers.' },
  { id: 'reading', name: 'Reading', icon: '📖', desc: 'Passages with True/False/Not Given and matching questions.' },
  { id: 'writing', name: 'Writing', icon: '✍️', desc: 'Task 1 & Task 2 with AI band feedback in 30 seconds.' },
  { id: 'speaking', name: 'Speaking', icon: '🎙️', desc: 'Live conversation practice with Maria, your AI tutor.' },
];

export const PRACTICE = {
  listening: [
    {
      id: 'lis-1', title: 'Library Membership', type: 'listening',
      audioText: 'Good morning, and welcome to the City Library. To become a member, you need to bring one photo ID and a utility bill with your home address. Membership is free for students, but there is a five pound charge for adults. You can borrow up to eight books at a time, and you may keep them for three weeks. If you return a book late, the fine is twenty pence per day. The library is open from nine in the morning until eight in the evening on weekdays, and from ten until four on Saturdays.',
      questions: [
        { q: 'What two documents do you need for membership?', options: ['Passport and bank card', 'Photo ID and utility bill', 'Student card and photo'], answer: 1 },
        { q: 'How much is membership for students?', options: ['Free', 'Five pounds', 'Ten pounds'], answer: 0 },
        { q: 'How many books can you borrow at once?', options: ['Five', 'Eight', 'Ten'], answer: 1 },
        { q: 'How long can you keep books?', options: ['Two weeks', 'Three weeks', 'One month'], answer: 1 },
        { q: 'What is the late fine per day?', options: ['Ten pence', 'Twenty pence', 'Fifty pence'], answer: 1 },
      ],
    },
    {
      id: 'lis-2', title: 'Booking a Gym Class', type: 'listening',
      audioText: 'Hello, FitLife Gym, how can I help you? Yes, our yoga classes run on Monday, Wednesday and Friday evenings at six thirty. Each class lasts one hour and costs eight pounds, but members pay only five. You should arrive fifteen minutes early and bring your own mat if you have one. We also provide mats for a one pound rental fee. Please book at least one day in advance because classes fill up quickly, especially on Fridays.',
      questions: [
        { q: 'On which days are yoga classes held?', options: ['Tuesday and Thursday', 'Monday, Wednesday, Friday', 'Every day'], answer: 1 },
        { q: 'What time do classes start?', options: ['Six o\'clock', 'Six thirty', 'Seven o\'clock'], answer: 1 },
        { q: 'How much do members pay?', options: ['Five pounds', 'Eight pounds', 'One pound'], answer: 0 },
        { q: 'How early should you arrive?', options: ['Five minutes', 'Ten minutes', 'Fifteen minutes'], answer: 2 },
      ],
    },
  ],
  reading: [
    {
      id: 'read-1', title: 'The Rise of Urban Gardens', type: 'reading',
      passage: 'In many large cities, small patches of unused land are being turned into community gardens. These gardens do more than grow vegetables. Studies show that people who garden together report lower stress and stronger friendships with neighbours. City governments have begun to support the movement because green spaces cool the air during hot summers and absorb rainwater, reducing floods. However, not every project succeeds. Gardens fail when no one takes responsibility for watering during dry months, or when the land is sold for building. Successful gardens usually have a clear leader and a simple watering rota shared by all members.',
      questions: [
        { q: 'Community gardens only grow vegetables.', options: ['True', 'False', 'Not Given'], answer: 1 },
        { q: 'Gardeners report lower stress levels.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'Green spaces help reduce flooding.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'Most gardens are started by city governments.', options: ['True', 'False', 'Not Given'], answer: 2 },
        { q: 'A watering rota helps gardens succeed.', options: ['True', 'False', 'Not Given'], answer: 0 },
      ],
    },
    {
      id: 'read-2', title: 'Sleep and Memory', type: 'reading',
      passage: 'Scientists have long known that sleep is important for learning. In a recent experiment, two groups of students learned a list of new words. One group then slept for eight hours, while the other stayed awake. The next day, the sleeping group remembered 40 percent more words. Researchers believe the brain replays new information during deep sleep, moving it from short-term to long-term memory. Interestingly, a short nap of even 30 minutes produced a smaller but real improvement. The researchers warn, however, that caffeine late in the day reduces deep sleep and may cancel these benefits.',
      questions: [
        { q: 'The sleeping group remembered more words.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'The brain replays information during deep sleep.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'A 30-minute nap has no effect on memory.', options: ['True', 'False', 'Not Given'], answer: 1 },
        { q: 'Caffeine in the morning improves memory.', options: ['True', 'False', 'Not Given'], answer: 2 },
      ],
    },
  ],
  writing: [
    { id: 'write-1', title: 'Task 2 — Technology & Education', type: 'writing', task: 'Some people believe that online learning will completely replace classroom teaching in the future. To what extent do you agree or disagree? Write at least 250 words.', minWords: 250 },
    { id: 'write-2', title: 'Task 2 — City Life', type: 'writing', task: 'Many people move from villages to big cities for work. Do the advantages of this trend outweigh the disadvantages? Write at least 250 words.', minWords: 250 },
    { id: 'write-3', title: 'Task 1 — Bar Chart', type: 'writing', task: 'The chart shows the percentage of households with internet access in three countries between 2010 and 2020. Bangladesh rose from 5% to 35%, India from 15% to 55%, and the UK from 80% to 95%. Summarise the information by selecting and reporting the main features. Write at least 150 words.', minWords: 150 },
  ],
  speaking: [
    { id: 'speak-1', title: 'Part 1 — Hometown & Daily Life', type: 'speaking', topics: ['Where is your hometown?', 'What do you like about living there?', 'How do you usually spend your weekends?', 'Do you prefer mornings or evenings? Why?'] },
    { id: 'speak-2', title: 'Part 2 — Describe a Person', type: 'speaking', topics: ['Describe a person who has influenced you. You should say: who this person is, how you know them, what they have done, and explain why they influenced you.'] },
    { id: 'speak-3', title: 'Part 3 — Education & Future', type: 'speaking', topics: ['How has education changed in your country?', 'Will online degrees become more common?', 'What skills will workers need in the future?'] },
  ],
};

export const MOCK_TESTS = [
  { id: 'mock-1', title: 'Full Mock Test 1', minutes: 160, sections: ['listening', 'reading', 'writing', 'speaking'], desc: 'Complete IELTS-style mock with instant band report.' },
  { id: 'mock-2', title: 'Full Mock Test 2', minutes: 160, sections: ['listening', 'reading', 'writing', 'speaking'], desc: 'Second full mock — new questions, same exam pressure.' },
];

export const MATERIALS = [
  { id: 'mat-1', title: 'Band 7+ Vocabulary — 100 Academic Words', type: 'PDF notes', module: 'All', desc: 'High-frequency academic words with Bangla meanings and examples.' },
  { id: 'mat-2', title: 'Writing Task 2 — Essay Structures', type: 'Guide', module: 'Writing', desc: 'Opinion, discussion and problem-solution templates that examiners love.' },
  { id: 'mat-3', title: 'Speaking Part 1 — 50 Common Questions', type: 'Practice list', module: 'Speaking', desc: 'The most repeated Part 1 questions with band 7 sample answers.' },
  { id: 'mat-4', title: 'Listening — Map & Diagram Tips', type: 'Guide', module: 'Listening', desc: 'Direction words and strategies for map labelling questions.' },
  { id: 'mat-5', title: 'Reading — True/False/Not Given Mastery', type: 'Guide', module: 'Reading', desc: 'Stop guessing: the exact method for TFNG questions.' },
  { id: 'mat-6', title: '30-Day Study Plan', type: 'Planner', module: 'All', desc: 'Day-by-day plan from band 5.5 to 7.0 in one month.' },
];
