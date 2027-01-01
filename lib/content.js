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
    {
      id: 'lis-3', title: 'Train Journey Announcement', type: 'listening',
      audioText: 'Attention passengers. The ten fifteen train to Manchester will now depart from platform six instead of platform four. The journey will take approximately two hours and twenty minutes. A trolley service selling hot drinks and sandwiches will pass through the train after departure. Passengers with first class tickets may use the lounge on platform six free of charge. We apologise for any inconvenience caused by the platform change.',
      questions: [
        { q: 'What time does the train depart?', options: ['Ten fifteen', 'Ten fifty', 'Eleven fifteen'], answer: 0 },
        { q: 'Which platform does it leave from now?', options: ['Platform four', 'Platform six', 'Platform two'], answer: 1 },
        { q: 'How long is the journey?', options: ['One hour twenty', 'Two hours twenty', 'Three hours'], answer: 1 },
        { q: 'What can first class passengers use free?', options: ['The trolley service', 'The lounge', 'A taxi'], answer: 1 },
      ],
    },
    {
      id: 'lis-4', title: 'University Course Enquiry', type: 'listening',
      audioText: 'Hello, I would like to ask about the business management course starting in September. The course lasts nine months and classes are held on Tuesday and Thursday evenings from six to nine. The total fee is twelve hundred pounds, but you can pay in three instalments of four hundred pounds. You will need a laptop because all assignments are submitted online. The application deadline is the fifteenth of August, and interviews will be held in the last week of August.',
      questions: [
        { q: 'When does the course start?', options: ['August', 'September', 'October'], answer: 1 },
        { q: 'How long does the course last?', options: ['Six months', 'Nine months', 'One year'], answer: 1 },
        { q: 'What is the total fee?', options: ['Four hundred pounds', 'Nine hundred pounds', 'Twelve hundred pounds'], answer: 2 },
        { q: 'What is the application deadline?', options: ['15 August', '30 August', '15 September'], answer: 0 },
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
    {
      id: 'read-3', title: 'The Benefits of Walking', type: 'reading',
      passage: 'Walking is one of the simplest forms of exercise, yet its benefits are remarkable. A brisk thirty-minute walk each day can reduce the risk of heart disease by up to thirty percent. Walking also improves mood because the body releases chemicals called endorphins during exercise. Unlike running, walking puts little pressure on the knees, so it is suitable for older people. Some doctors now prescribe daily walks instead of medicine for mild depression. However, researchers note that walking slowly while looking at a phone brings far fewer benefits than walking at a pace that makes breathing faster.',
      questions: [
        { q: 'Walking can reduce heart disease risk.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'Walking is bad for older people\'s knees.', options: ['True', 'False', 'Not Given'], answer: 1 },
        { q: 'Doctors sometimes prescribe walking for mild depression.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'Walking while using a phone is equally beneficial.', options: ['True', 'False', 'Not Given'], answer: 1 },
      ],
    },
    {
      id: 'read-4', title: 'Honey Bees and Farming', type: 'reading',
      passage: 'Farmers around the world depend on honey bees to pollinate crops such as apples, almonds and coffee. Without bees, many of these crops would produce far less fruit. In recent years, bee numbers have fallen because of disease, loss of wild flowers and certain farm chemicals. Some farmers now plant strips of wild flowers beside their fields to feed bees throughout the year. Others have stopped using chemicals that harm bees. Early results are promising: farms with flower strips reported both more bees and higher crop yields within two seasons.',
      questions: [
        { q: 'Bees help pollinate coffee crops.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'Bee numbers have increased in recent years.', options: ['True', 'False', 'Not Given'], answer: 1 },
        { q: 'Flower strips can increase crop yields.', options: ['True', 'False', 'Not Given'], answer: 0 },
        { q: 'All farmers have stopped using farm chemicals.', options: ['True', 'False', 'Not Given'], answer: 2 },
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
  { id: 'mat-1', body: '1. Abandon — ছেড়ে দেওয়া\n2. Benefit — উপকার\n3. Challenge — চ্যালেঞ্জ\n4. Develop — উন্নত করা\n5. Environment — পরিবেশ\n6. Factor — কারণ\n7. Government — সরকার\n8. However — তবে\n9. Increase — বাড়া\n10. Journey — যাত্রা\n11. Knowledge — জ্ঞান\n12. Likely — সম্ভাব্য\n13. Majority — অধিকাংশ\n14. Necessary — প্রয়োজনীয়\n15. Opportunity — সুযোগ\n16. Population — জনসংখ্যা\n17. Quality — মান\n18. Reduce — কমানো\n19. Significant — গুরুত্বপূর্ণ\n20. Technology — প্রযুক্তি\n21. Advantage — সুবিধা\n22. Analysis — বিশ্লেষণ\n23. Approach — পদ্ধতি\n24. Available — পাওয়া যায়\n25. Average — গড়\n26. Behaviour — আচরণ\n27. Community — সম্প্রদায়\n28. Compare — তুলনা করা\n29. Conclusion — উপসংহার\n30. Condition — অবস্থা\n31. Consider — বিবেচনা করা\n32. Consist — গঠিত হওয়া\n33. Create — তৈরি করা\n34. Culture — সংস্কৃতি\n35. Decision — সিদ্ধান্ত\n36. Decrease — কমে যাওয়া\n37. Depend — নির্ভর করা\n38. Describe — বর্ণনা করা\n39. Design — নকশা\n40. Difference — পার্থক্য\n41. Difficult — কঠিন\n42. Discover — আবিষ্কার করা\n43. Discuss — আলোচনা করা\n44. Disease — রোগ\n45. Education — শিক্ষা\n46. Effect — প্রভাব\n47. Effective — কার্যকর\n48. Effort — প্রচেষ্টা\n49. Energy — শক্তি\n50. Especially — বিশেষ করে\n51. Evidence — প্রমাণ\n52. Example — উদাহরণ\n53. Experience — অভিজ্ঞতা\n54. Explain — ব্যাখ্যা করা\n55. Express — প্রকাশ করা\n56. Future — ভবিষ্যৎ\n57. General — সাধারণ\n58. Generation — প্রজন্ম\n59. Global — বৈশ্বিক\n60. Growth — বৃদ্ধি\n61. Health — স্বাস্থ্য\n62. History — ইতিহাস\n63. Impact — প্রভাব\n64. Important — গুরুত্বপূর্ণ\n65. Improve — উন্নত করা\n66. Include — অন্তর্ভুক্ত করা\n67. Individual — ব্যক্তি\n68. Industry — শিল্প\n69. Influence — প্রভাব ফেলা\n70. Information — তথ্য\n71. Instead — পরিবর্তে\n72. Language — ভাষা\n73. Level — স্তর\n74. Local — স্থানীয়\n75. Method — পদ্ধতি\n76. Modern — আধুনিক\n77. Natural — প্রাকৃতিক\n78. Opinion — মতামত\n79. Particular — নির্দিষ্ট\n80. Perhaps — সম্ভবত\n81. Period — সময়কাল\n82. Policy — নীতি\n83. Popular — জনপ্রিয়\n84. Possible — সম্ভব\n85. Practice — অনুশীলন\n86. Pressure — চাপ\n87. Prevent — প্রতিরোধ করা\n88. Problem — সমস্যা\n89. Process — প্রক্রিয়া\n90. Produce — উৎপাদন করা\n91. Protect — রক্ষা করা\n92. Provide — সরবরাহ করা\n93. Purpose — উদ্দেশ্য\n94. Reason — কারণ\n95. Recent — সাম্প্রতিক\n96. Research — গবেষণা\n97. Resource — সম্পদ\n98. Result — ফলাফল\n99. Society — সমাজ\n100. Solution — সমাধান\n\nপ্রতিদিন ১০টা করে শিখুন, বাক্যে ব্যবহার করুন।', title: 'Band 7+ Vocabulary — 100 Academic Words', type: 'PDF notes', module: 'All', desc: 'High-frequency academic words with Bangla meanings and examples.' },
  { id: 'mat-2', body: 'Opinion essay: Introduction (paraphrase + opinion) → Body 1 (main reason + example) → Body 2 (second reason + example) → Conclusion (restate opinion). Discussion essay: দুই পক্ষের মত + নিজের মত। প্রতিটা paragraph-এ একটা main idea, topic sentence দিয়ে শুরু করো।', title: 'Writing Task 2 — Essay Structures', type: 'Guide', module: 'Writing', desc: 'Opinion, discussion and problem-solution templates that examiners love.' },
  { id: 'mat-3', body: 'Where are you from? What do you do? Do you like your job/studies? How do you spend weekends? Do you prefer tea or coffee? What kind of music do you like? প্রতিটা উত্তরে ২-৩ বাক্য বলো — কারণ যোগ করো (because...), উদাহরণ দাও (for example...).', title: 'Speaking Part 1 — 50 Common Questions', type: 'Practice list', module: 'Speaking', desc: 'The most repeated Part 1 questions with band 7 sample answers.' },
  { id: 'mat-4', body: 'Map প্রশ্নে direction শব্দ শেখো: north/south/east/west, opposite, next to, behind, in front of, at the corner, go straight, turn left/right. Audio শোনার আগে map-এর সব label পড়ে নাও।', title: 'Listening — Map & Diagram Tips', type: 'Guide', module: 'Listening', desc: 'Direction words and strategies for map labelling questions.' },
  { id: 'mat-5', body: 'True = passage-এ একই কথা আছে। False = passage উল্টোটা বলছে। Not Given = passage-এ এই তথ্যই নেই। নিজের জ্ঞান ব্যবহার করবে না — শুধু passage দেখো। Keyword খুঁজে সেই লাইনটা মিলিয়ে নাও।', title: 'Reading — True/False/Not Given Mastery', type: 'Guide', module: 'Reading', desc: 'Stop guessing: the exact method for TFNG questions.' },
  { id: 'mat-6', body: 'সপ্তাহ ১: প্রতিদিন ১টা Listening + ১টা Reading। সপ্তাহ ২: Writing Task 2 প্রতিদিন ১টা + AI feedback। সপ্তাহ ৩: Maria-র সাথে প্রতিদিন ১৫ মিনিট speaking। সপ্তাহ ৪: ২টা full mock + দুর্বল জায়গা ঠিক করা।', title: '30-Day Study Plan', type: 'Planner', module: 'All', desc: 'Day-by-day plan from band 5.5 to 7.0 in one month.' },
];
