// ৬ষ্ঠ শ্রেণি English for Today (২০২৬) · Lesson ১–৬: স্কুল-পরীক্ষার ধাঁচে মডেল প্রশ্নসেট (সমাধানসহ)।
// Part A Reading (Seen + Unseen), Part B Writing, দ্বিতীয় পত্রের গ্রামার। সব প্রশ্ন, অনুচ্ছেদ ও উত্তর প্রশ্নপাঠের নিজস্ব লেখা।
(() => {
const U = window.EFT5_UNITS;
if (!U) return;
const intro = "স্কুলের অর্ধবার্ষিক ও বার্ষিক পরীক্ষার ধাঁচে সাজানো: Part A (Reading) — পাঠ্যবইয়ের অংশ (Seen) ও নতুন অনুচ্ছেদ (Unseen), Part B (Writing), আর দ্বিতীয় পত্রের গ্রামার। প্রতিটি প্রশ্নের পাশে নম্বর-বিভাজন দেওয়া আছে। আগে খাতায় উত্তর লেখো, তারপর সমাধান খুলে মিলাও।";
const set = (n, parts) => { if (U[n]) U[n].exam = { intro, parts }; };

/* ── Lesson 1 ── */
set(1, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 1", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ১–২-এর ফরম ও অনুচ্ছেদ পড়ে উত্তর দাও।",
      qs: ["Tarun has moved to a new — (a) village (b) city (c) country (d) house", "Tarun is — (a) 10 years old (b) 11 years old (c) 12 years old (d) 13 years old", "Tarun is good at — (a) singing and dancing (b) football and drawing (c) cricket and reading (d) swimming", "Tarun doesn't like — (a) peanuts (b) comic books (c) soft drinks (d) stamps", "Tarun went to school with his — (a) mother (b) father (c) brother (d) friend", "Tarun found the students — (a) rude (b) shy (c) very friendly (d) noisy"],
      ans: ["(b) city", "(b) 11 years old", "(b) football and drawing", "(c) soft drinks", "(b) father", "(c) very friendly"] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["Why did the teacher give Tarun a form?", "What are Tarun's hobbies?", "How did Tarun go to school on the first day?", "What did Tarun find when he went in?", "How did the teacher greet the students?"],
      ans: ["The teacher gave Tarun a form because she wanted to know more about him.", "His hobbies are collecting stamps and reading.", "He went to school with his father in a rickshaw.", "He found that everyone had already gone to class.", "The teacher greeted them warmly."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "interesting, rickshaw, gate, warmly, friendly, frightened, seat",
      text: "Tarun's first day at the new school was (a) ___. He went to school in a (b) ___ with his father. His father left him at the school (c) ___. Tarun found a (d) ___ in the classroom. He found his new classmates very (e) ___.",
      ans: ["interesting", "rickshaw", "gate", "seat", "friendly"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "My name is Lamia Haque. I am twelve years old and I read in Class Six at Sherpur Girls' School. I live with my parents and my little brother Ayan. I am good at reciting poems and I have won three prizes. My hobby is growing flowers on our roof. I like rainy days, but I don't like loud noise. In future, I want to be a teacher like my mother.",
      qs: ["Name → (a) ___", "Age → (b) ___", "School → (c) ___", "Hobby → (d) ___", "Future plan → (e) ___"],
      ans: ["(a) Lamia Haque", "(b) twelve years", "(c) Sherpur Girls' School", "(d) growing flowers on the roof", "(e) to be a teacher"] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["Lamia reads in Class Seven.", "She has a little brother.", "She has won three prizes in reciting poems.", "She likes loud noise.", "Her father is a teacher."],
      ans: ["False. She reads in Class Six.", "True.", "True.", "False. She doesn't like loud noise.", "False. Her mother is a teacher."] },
    { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
      qs: ["Lamia lives with | (a) on the roof.", "She is good at | (b) like her mother.", "She grows flowers | (c) her parents and brother.", "She wants to be a teacher | (d) reciting poems."],
      ans: ["Lamia lives with her parents and brother.", "She is good at reciting poems.", "She grows flowers on the roof.", "She wants to be a teacher like her mother."] },
    { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
      ans: ["Lamia Haque, a twelve-year-old Class Six student of Sherpur Girls' School, lives with her family. She is a prize-winning reciter, grows roof flowers as a hobby, loves rain, dislikes noise and hopes to become a teacher."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
      qs: ["(a) Then the teacher introduced me to the class.", "(b) I felt nervous when I entered the classroom.", "(c) At the end of the day, I was very happy.", "(d) Yesterday was my first day at a new school.", "(e) A girl smiled and offered me a seat.", "(f) Everyone clapped and welcomed me."],
      ans: ["(d) → (b) → (e) → (a) → (f) → (c)"] }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a paragraph about yourself answering: What is your name? How old are you? What do you look like? What are you good at? What are your hobbies? What do you like and dislike?", m: "10",
      ans: ["My name is Ariful Islam. I am eleven years old and I read in Class Six. I have black hair and brown eyes, and I am four feet six inches tall. I am good at playing cricket and solving maths problems. My hobbies are gardening and reading adventure stories. I like to eat fried hilsa and watch cartoons on Friday mornings. I also like travelling to my grandparents' village. But I really don't like getting up late or eating bitter gourd. I want to be an engineer in future."] },
    { no: 10, t: "Write an e-mail to your friend describing your first day at your new school.", m: "10",
      ans: ["To: nabil.hasan@example.com\nSubject: My first day at the new school\n\nDear Nabil,\nHope you are fine. Yesterday was my first day at Rangpur Zilla School. My father took me there by rickshaw. At first I felt frightened because I did not know anyone. But our class teacher welcomed me warmly and asked me to introduce myself. In the tiffin break, two boys invited me to play cricket with them. By the end of the day I felt really happy. I think I will love this school.\nWrite soon and tell me about your school.\nYour friend,\nTarek"] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Fill in the gaps with the right form of verbs.", m: "1 × 5 = 5",
      text: "Tarun (a) ___ (be) eleven years old. He (b) ___ (have) brown hair. He (c) ___ (like) comic books. Yesterday he (d) ___ (go) to his new school. He (e) ___ (find) a seat near the window.",
      ans: ["is", "has", "likes", "went", "found"] },
    { no: 12, t: "Use capital letters and punctuation marks where necessary.", m: "4",
      text: "oh what fun said rina school is over",
      ans: ["\"Oh, what fun!\" said Rina. \"School is over.\""] }
  ] }
]);

/* ── Lesson 2 ── */
set(2, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 2", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৪–৬-এর সংলাপ পড়ে উত্তর দাও।",
      qs: ["Lily's parents live in — (a) Dhaka (b) Tangail (c) Khulna (d) Rajbari", "Lily got an A in — (a) maths (b) science (c) English (d) Bangla", "Rahul's new album is of — (a) Lalon's songs (b) Nazrul's songs (c) modern songs (d) folk dances", "Manzoor won the first prize in an — (a) art competition (b) essay competition (c) quiz contest (d) race", "Sujan was absent because he had — (a) a toothache (b) the flu (c) a burn (d) an accident", "When we hear bad news, we say — (a) Congratulations! (b) Well done! (c) I'm sorry to hear that. (d) Great!"],
      ans: ["(b) Tangail", "(c) English", "(a) Lalon's songs", "(b) essay competition", "(b) the flu", "(c) I'm sorry to hear that."] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["Why did Lily call her father?", "How did Lily's father respond to her news?", "On what occasion was the essay competition held?", "Why was Manik quiet?", "How did Shanu encourage Munira?"],
      ans: ["She called her father to tell him that she had got an A in her English test.", "He said, “Well done, daughter! I'm so proud of you!”", "It was held on the occasion of our Independence Day.", "He was quiet because he had lost the pen his father gave him, which was very dear to him.", "Shanu said her parents would understand and that she would do better next time."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "Congratulations, proud, hit, sorry, luck, album, thanks",
      text: "Rahul's new (a) ___ of Lalon's songs has been a (b) ___. Nina says, \"(c) ___!\" Rahul says, \"(d) ___, Nina.\" But when Munira fails, Shanu says, \"That's bad (e) ___!\"",
      ans: ["album", "hit", "Congratulations", "Thanks", "luck"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "Last Thursday, the result of the Divisional Science Fair was announced. Tahmid of Class Six, Barishal Zilla School, won the first prize for his solar water heater. His friend Rakib could not take part because he broke his leg a week before the fair. Tahmid visited Rakib in the evening and gave him half of his prize money to buy books. Rakib said, \"Congratulations, my friend! And thank you!\"",
      qs: ["Event → (a) ___", "Winner → (b) ___", "Project → (c) ___", "Why Rakib could not take part → (d) ___", "What Tahmid gave Rakib → (e) ___"],
      ans: ["(a) the Divisional Science Fair", "(b) Tahmid of Class Six, Barishal Zilla School", "(c) a solar water heater", "(d) he broke his leg a week before the fair", "(e) half of his prize money to buy books"] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["The result was announced last Friday.", "Tahmid won the second prize.", "Rakib broke his leg.", "Tahmid visited Rakib in the morning.", "Rakib congratulated Tahmid."],
      ans: ["False. It was announced last Thursday.", "False. He won the first prize.", "True.", "False. He visited Rakib in the evening.", "True."] },
    { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
      qs: ["Tahmid won the first prize | (a) a week before the fair.", "Rakib broke his leg | (b) to buy books.", "Tahmid gave him money | (c) for his solar water heater.", "Rakib said | (d) “Congratulations, my friend!”"],
      ans: ["Tahmid won the first prize for his solar water heater.", "Rakib broke his leg a week before the fair.", "Tahmid gave him money to buy books.", "Rakib said, “Congratulations, my friend!”"] },
    { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
      ans: ["Tahmid of Barishal Zilla School won first prize at the Divisional Science Fair with a solar water heater. His friend Rakib missed the fair because of a broken leg, so Tahmid shared half his prize money with him."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
      qs: ["(a) Thank you so much!", "(b) Hi, Mitu! You look very happy today.", "(c) Wow! Congratulations!", "(d) Yes, I am. I've passed the scholarship exam.", "(e) You're welcome. Let's celebrate.", "(f) Hello, Tisha!"],
      ans: ["(b) → (f) → (d) → (c) → (a) → (e)"],
      tip: "আগে সম্ভাষণ ও খবর জানতে চাওয়া, তারপর খবর → অভিনন্দন → ধন্যবাদ।" }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a dialogue between you and your friend who has won a prize in a drawing competition.", m: "10",
      ans: ["Me: Hi, Rumana! Why are you smiling so much?", "Rumana: Guess what? I've won the first prize in the district drawing competition!", "Me: Really? That's wonderful! Congratulations!", "Rumana: Thanks a lot.", "Me: What did you draw?", "Rumana: I drew a village scene with a river and boats.", "Me: Great! What prize did you get?", "Rumana: A crest, a certificate and a set of colour pencils.", "Me: You really deserve it. I'm proud of you.", "Rumana: Thank you. Come to my house and see the picture.", "Me: Sure, I will."] },
    { no: 10, t: "Write a letter to your friend who has been ill, expressing your sympathy.", m: "10",
      ans: ["Khulna\n10 February 2027\nDear Sumi,\nI am very sorry to hear that you have been suffering from typhoid for a week. Your mother told me that you are very weak now. Don't worry, you will get well soon. Please take your medicine on time, eat light food and take proper rest. I will collect all the class notes for you, so you don't need to think about your studies. All our friends miss you and pray for you. I will come to see you on Friday.\nGet well soon.\nYour loving friend,\nNabila"] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Fill in the gaps with the right form of verbs (Present Perfect).", m: "1 × 4 = 4",
      text: "Manzoor (a) ___ (win) the first prize. Lily (b) ___ (get) an A in English. Manik (c) ___ (lose) his pen. Rahul's album (d) ___ (become) a hit.",
      ans: ["has won", "has got", "has lost", "has become"] },
    { no: 12, t: "Write suitable responses.", m: "1 × 4 = 4",
      qs: ["I've passed my exam.", "My cat is missing.", "Congratulations on your result!", "Our team lost the match."],
      ans: ["Congratulations! Well done!", "Oh, I'm sorry to hear that.", "Thank you very much.", "That's bad luck! You'll do better next time."] }
  ] }
]);

/* ── Lesson 3 ── */
set(3, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 3", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৭-এর অনুচ্ছেদ পড়ে উত্তর দাও।",
      qs: ["The speaker went to the station to — (a) buy tickets (b) see Sajjad off (c) receive his sister (d) drink tea", "Sajjad was going to — (a) Chattogram (b) Sylhet (c) Dhaka (d) Khulna", "There was a long line at the — (a) tea stall (b) ticket counter (c) waiting room (d) newspaper stall", "The old couple was looking for — (a) their son (b) a quiet place (c) a porter (d) a taxi", "The young lady was reading a — (a) book (b) newspaper (c) magazine (d) letter", "‘Queue’ means — (a) noise (b) line (c) crowd (d) train"],
      ans: ["(b) see Sajjad off", "(c) Dhaka", "(b) ticket counter", "(b) a quiet place", "(c) magazine", "(b) line"] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["Where was Sajjad going and why?", "What was the woman in the queue doing?", "What were the young people doing?", "What did the man in the waiting room try to do?", "What did Sajjad do when the train whistled?"],
      ans: ["Sajjad was going to his elder sister's house in Dhaka.", "She was standing in the queue and holding her child's hand tightly.", "They were talking loudly and drinking tea in front of a tea stall.", "He was trying to carry three heavy suitcases.", "He picked up his suitcase and said goodbye to his friend."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "crowded, queue, magazine, whistled, luggage, quiet, receive",
      text: "The railway station was very (a) ___. A woman was standing in the (b) ___. A young lady was sitting with her (c) ___ and reading a (d) ___. Soon the train (e) ___ and Sajjad said goodbye.",
      ans: ["crowded", "queue", "luggage", "magazine", "whistled"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "Last Eid, I went to Sadarghat Launch Terminal with my uncle to see off my grandmother. She was going to Barishal. The terminal was full of people. Porters were carrying heavy bags on their heads. A boy was selling cucumbers and peanuts. Some passengers were sitting on the deck, while others were looking for their cabins. At 8 p.m. the launch blew its horn and slowly left the ghat.",
      qs: ["Place → (a) ___", "Reason for going → (b) ___", "Grandmother's destination → (c) ___", "What porters were doing → (d) ___", "Time the launch left → (e) ___"],
      ans: ["(a) Sadarghat Launch Terminal", "(b) to see off my grandmother", "(c) Barishal", "(d) carrying heavy bags on their heads", "(e) 8 p.m."] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["The writer went with his father.", "The terminal was almost empty.", "A boy was selling cucumbers and peanuts.", "All passengers were in their cabins.", "The launch left at 8 p.m."],
      ans: ["False. He went with his uncle.", "False. It was full of people.", "True.", "False. Some were sitting on the deck and others were looking for their cabins.", "True."] },
    { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
      qs: ["My grandmother was going | (a) on the deck.", "Porters were carrying | (b) to Barishal.", "Some passengers were sitting | (c) its horn.", "The launch blew | (d) heavy bags."],
      ans: ["My grandmother was going to Barishal.", "Porters were carrying heavy bags.", "Some passengers were sitting on the deck.", "The launch blew its horn."] },
    { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
      ans: ["The writer and his uncle saw his grandmother off at the busy Sadarghat terminal as she left for Barishal. Porters, hawkers and passengers filled the place, and the launch departed at 8 p.m."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
      qs: ["(a) We bought our tickets and waited on the platform.", "(b) Last month we went to Kamalapur Railway Station.", "(c) Soon the train arrived with a loud whistle.", "(d) We got on the train and found our seats.", "(e) There was a long queue at the ticket counter.", "(f) The train left the station on time."],
      ans: ["(b) → (e) → (a) → (c) → (d) → (f)"] }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a paragraph on ‘A Bus Station’ answering: Where is it? What do you see there? What are people doing? How do you feel there?", m: "10",
      ans: ["There is a big bus station in our town near the main road. It is always crowded and noisy. Many buses come in and go out every few minutes. Ticket sellers are calling out the names of different places. Passengers are standing in queues at the counters. Some are carrying bags and suitcases, while others are sitting in the waiting area. Hawkers are selling water, peanuts, newspapers and fruits. Porters are helping people with their luggage. Sometimes small children are crying for their mothers. I feel tired there because of the noise and dust, but it is interesting to watch so many people at one place."] },
    { no: 10, t: "Complete the story: ‘Rina was waiting at the railway station with her mother. Suddenly she saw a little boy crying alone …’", m: "10",
      ans: ["Rina was waiting at the railway station with her mother. Suddenly she saw a little boy crying alone near a bench. Rina went to him and asked, \"What's wrong?\" The boy said he had lost his mother in the crowd. Rina held his hand and took him to her mother. They went to the station master's office together. The station master made an announcement on the microphone. A few minutes later, a worried woman came running. It was the boy's mother. She hugged her son and thanked Rina again and again. Rina felt very happy. Moral: We should always help people in trouble."] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Fill in the gaps with the right form of verbs (Past Continuous).", m: "1 × 5 = 5",
      text: "When I reached the station, a man (a) ___ (sell) tea. Two boys (b) ___ (play) on the platform. My mother (c) ___ (look) for the ticket. Some people (d) ___ (wait) for the train. A dog (e) ___ (sleep) under a bench.",
      ans: ["was selling", "were playing", "was looking", "were waiting", "was sleeping"] },
    { no: 12, t: "Write the opposite words.", m: "1 × 4 = 4",
      qs: ["see off", "heavy", "quiet", "pick up"],
      ans: ["receive", "light", "busy / noisy", "drop"] }
  ] }
]);

/* ── Lesson 4 ── */
set(4, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 4", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ৯–১২-এর সংলাপ পড়ে উত্তর দাও।",
      qs: ["Mamun and Akash went to a — (a) zoo (b) book fair (c) market (d) station", "Akash couldn't catch the name because of — (a) the noise (b) the rain (c) his illness (d) the music", "James Collins is from — (a) Australia (b) America (c) England (d) Canada", "Robert Smith is coming from — (a) Australia (b) London (c) Dhaka (d) Sylhet", "Sajed came to Khulna because his father — (a) bought a house (b) got transferred (c) lost his job (d) was ill", "Mamun's cousin Ruma is an — (a) engineer (b) architect (c) artist (d) actor"],
      ans: ["(b) book fair", "(a) the noise", "(c) England", "(b) London", "(b) got transferred", "(b) architect"] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["What were people doing at the book fair?", "Why did the officer ask Mr. Smith two different questions?", "What is Joy's position in the class?", "What is Ruma designing at the moment?", "What does the crying boy's mother do?"],
      ans: ["They were talking, laughing and buying books.", "First he wanted to know Mr. Smith's country, and then the place from where he was travelling now.", "Joy is the class captain.", "She is designing a school building on the outskirts of Dhaka.", "She works part-time at the Town Hall Library."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "catch, meet, from, transferred, captain, profession, moment",
      text: "Akash said, \"Sorry, I couldn't (a) ___ your name.\" James said, \"Nice to (b) ___ you.\" Sajed is (c) ___ Sylhet. His father got (d) ___ to Khulna. ‘What do you do?’ means ‘What's your (e) ___?’",
      ans: ["catch", "meet", "from", "transferred", "profession"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "Meet Ms. Anika Rahman. She comes from Bogura, but now she lives in Dhaka. She is a journalist and writes for a daily newspaper. She usually writes about education and children. But this week she is doing something different. She is travelling in the haor areas of Sunamganj and writing about the lives of fishermen there.",
      qs: ["Home district → (a) ___", "Present home → (b) ___", "Profession → (c) ___", "Usual topic → (d) ___", "This week's work → (e) ___"],
      ans: ["(a) Bogura", "(b) Dhaka", "(c) journalist", "(d) education and children", "(e) writing about fishermen's lives in the haor areas of Sunamganj"] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["Anika comes from Dhaka.", "She is a journalist.", "She usually writes about sports.", "This week she is travelling in Sunamganj.", "She is writing about farmers."],
      ans: ["False. She comes from Bogura.", "True.", "False. She usually writes about education and children.", "True.", "False. She is writing about fishermen."] },
    { no: 6, t: "Make questions to get the answers.", m: "1 × 4 = 4",
      qs: ["She comes from Bogura.", "She is a journalist.", "She usually writes about education.", "She is travelling in Sunamganj now."],
      ans: ["Where does she come from?", "What does she do?", "What does she usually write about?", "What is she doing now?"] },
    { no: 7, t: "Write a summary of the text in your own words (about 30 words).", m: "5",
      ans: ["Anika Rahman, a journalist from Bogura living in Dhaka, usually writes about education and children, but this week she is in Sunamganj's haor areas reporting on fishermen's lives."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
      qs: ["(a) Nice to meet you, too. Where are you from?", "(b) I'm from Rangpur. And you?", "(c) Hello! I'm Rumi.", "(d) Hi, Rumi! I'm Tom. Nice to meet you.", "(e) Welcome to Bangladesh, Tom!", "(f) I'm from New Zealand."],
      ans: ["(c) → (d) → (a) → (b) → (f) → (e)"] }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a dialogue between you and a new classmate about where he/she comes from and what his/her parents do.", m: "10",
      ans: ["Me: Hello! I'm Rifat. Are you new here?", "Nila: Hi! Yes, I'm Nila. Today is my first day.", "Me: Nice to meet you, Nila. Where are you from?", "Nila: I'm from Kushtia.", "Me: Why did you come to Jashore?", "Nila: My mother got transferred here. She is a bank officer.", "Me: I see. What does your father do?", "Nila: He is a schoolteacher. He teaches English.", "Me: Great! What is he doing now?", "Nila: At the moment he is looking for a job in a school here.", "Me: I hope he finds one soon. Will you sit with me?", "Nila: Sure, thank you!"] },
    { no: 10, t: "Write a paragraph about a person you know: what he/she does and what he/she is doing these days.", m: "10",
      ans: ["My uncle, Mr. Kamrul Hasan, is a doctor. He works at Mymensingh Medical College Hospital. He usually sees patients in the morning and teaches medical students in the afternoon. He is very kind to poor patients and often treats them free of cost. But these days he is doing something different. He is working at a medical camp in a flood-hit area of Kurigram. He is giving medicine and clean water to people and teaching them how to stay safe from diseases. I am proud of my uncle and I want to be like him."] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Fill in the gaps with the right form of verbs.", m: "1 × 5 = 5",
      text: "My father (a) ___ (work) in a bank. But today he (b) ___ (stay) at home. Now he (c) ___ (read) the newspaper. My mother (d) ___ (teach) in a school. At the moment she (e) ___ (cook) lunch.",
      ans: ["works", "is staying", "is reading", "teaches", "is cooking"] },
    { no: 12, t: "Make Wh-questions.", m: "1 × 3 = 3",
      qs: ["Akash is from Dhaka.", "Ruma designs offices.", "She is designing a school now."],
      ans: ["Where is Akash from?", "What does Ruma design? / What does Ruma do?", "What is she designing now?"] }
  ] }
]);

/* ── Lesson 5 ── */
set(5, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 5", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ১৪–১৫-এর বুলবুলের অনুচ্ছেদ পড়ে উত্তর দাও।",
      qs: ["Bulbul collects rubbish from — (a) Mirpur (b) Sankar (c) Gulshan (d) Motijheel", "Bulbul wakes up at — (a) 4 o'clock (b) 5 o'clock (c) 6 o'clock (d) 7 o'clock", "People put rubbish in — (a) paper bags (b) plastic bins (c) baskets (d) drains", "Bulbul believes that all jobs are — (a) easy (b) dirty (c) important (d) boring", "Bulbul was sick for — (a) one day (b) two days (c) a week (d) a month", "‘Unhygienic’ means — (a) clean (b) not healthy (c) beautiful (d) crowded"],
      ans: ["(b) Sankar", "(b) 5 o'clock", "(b) plastic bins", "(c) important", "(b) two days", "(b) not healthy"] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["How does Bulbul collect the rubbish?", "Why doesn't Bulbul mind the bad smell?", "What happened to Sankar when Bulbul was sick?", "What did Bulbul do after he got well?", "What does Bulbul realise?"],
      ans: ["He walks from door to door, takes everything out of the bins and puts it in his van.", "Because he believes all jobs are important and he wants to keep the area clean.", "Piles of rubbish gathered in front of the houses and the whole area became dirty and unhygienic.", "He came back to Sankar and collected everything from all the bins.", "He realises that if he stops working even for a few days, the whole area will turn into a big dustbin."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "rubbish, van, bins, sick, hard, smell, dustbin",
      text: "Bulbul collects (a) ___ from Sankar. People leave their (b) ___ in front of their houses. Sometimes they (c) ___ bad. Bulbul puts the rubbish in his (d) ___. He works (e) ___ every day.",
      ans: ["rubbish", "bins", "smell", "van", "hard"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "Abdul Malek has been a postman in Lalmonirhat for twenty years. Every day he starts work at 8 a.m. He cycles about thirty kilometres to deliver letters, parcels and money orders to villages. In the rainy season the roads become muddy, but he never stops. Last year the people of his union gave him a prize for his honest service. He says, \"When I see people smile after getting a letter, I forget my tiredness.\"",
      qs: ["Occupation → (a) ___", "Working place → (b) ___", "Starting time → (c) ___", "Distance he cycles → (d) ___", "Why he got a prize → (e) ___"],
      ans: ["(a) postman", "(b) Lalmonirhat", "(c) 8 a.m.", "(d) about thirty kilometres a day", "(e) for his honest service"] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["Malek has been a postman for ten years.", "He goes to the villages by bicycle.", "He stops working in the rainy season.", "He got a prize last year.", "He feels tired when people smile."],
      ans: ["False. He has been a postman for twenty years.", "True.", "False. He never stops, even when the roads are muddy.", "True.", "False. He forgets his tiredness when people smile."] },
    { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
      qs: ["Abdul Malek starts work | (a) muddy in the rainy season.", "He delivers | (b) at 8 a.m.", "The roads become | (c) for his honest service.", "He got a prize | (d) letters, parcels and money orders."],
      ans: ["Abdul Malek starts work at 8 a.m.", "He delivers letters, parcels and money orders.", "The roads become muddy in the rainy season.", "He got a prize for his honest service."] },
    { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
      ans: ["Abdul Malek, a postman in Lalmonirhat for twenty years, cycles about thirty kilometres daily to deliver mail, even on muddy roads. Villagers honoured his honesty with a prize, and people's smiles make him forget his tiredness."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful paragraph.", m: "1 × 6 = 6",
      qs: ["(a) Then she sweeps the classrooms and the corridors.", "(b) Rahima is a cleaner at our school.", "(c) After that, she cleans the toilets and empties the dustbins.", "(d) She comes to school at 7 a.m. every day.", "(e) We should thank her for her hard work.", "(f) Because of her, our school is always clean."],
      ans: ["(b) → (d) → (a) → (c) → (f) → (e)"] }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a paragraph on ‘A Rickshaw-puller’ answering: Who is he? What does he do? How does his work help us? What problems does he face? What should we do for him?", m: "10",
      ans: ["A rickshaw-puller is a hard-working man who carries passengers from one place to another by a three-wheeled rickshaw. Many rickshaw-pullers come to towns from villages to earn a living. They start work early in the morning and work till late at night. They take students to schools, people to offices and patients to hospitals. Rickshaws are cheap and can enter narrow lanes, so they are very useful for us. But rickshaw-pullers work under the hot sun and in the rain. They earn very little and often suffer from illness. We should behave politely with them, pay them a fair fare and never quarrel with them. We should thank them for their work."] },
    { no: 10, t: "Write a letter to your friend about a person who helps you live well.", m: "10",
      ans: ["Sylhet\n5 March 2027\nDear Rumki,\nHope you are fine. Today I want to tell you about our milkman, Kalu Chacha. Every morning at six, he brings fresh milk to our house on his bicycle. Because of him, we get pure milk for breakfast and my little sister gets her glass of milk before school. He comes even on rainy and foggy days. Last month he was ill for three days, and we had to buy packet milk from the shop, which my sister did not like. Then I understood how important his work is. When he came back, we all thanked him. I think every job is important.\nWrite soon.\nYour friend,\nMou"] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Change the verbs into Simple Past.", m: "1 × 5 = 5",
      qs: ["Bulbul wakes up at 5.", "He walks along the streets.", "People put rubbish in bins.", "He takes out everything.", "He believes all jobs are important."],
      ans: ["Bulbul woke up at 5.", "He walked along the streets.", "People put rubbish in bins.", "He took out everything.", "He believed all jobs were important."] },
    { no: 12, t: "Fill in the gaps with the right form of verbs.", m: "1 × 4 = 4",
      text: "A postman (a) ___ (deliver) letters every day. Yesterday he (b) ___ (come) late. A nurse (c) ___ (look) after patients. Last night she (d) ___ (stay) at the hospital.",
      ans: ["delivers", "came", "looks", "stayed"] }
  ] }
]);

/* ── Lesson 6 ── */
set(6, [
  { h: "Part A: Reading (Seen) — পাঠ্যবইয়ের Lesson 6", items: [
    { no: 1, t: "Choose the correct answer from the alternatives.", m: "1 × 6 = 6", note: "পাঠ্যবইয়ের পৃষ্ঠা ১৭–১৮-এর অনুচ্ছেদ ও সংলাপ পড়ে উত্তর দাও।",
      qs: ["Father's weekly holidays are — (a) Thursday and Friday (b) Friday and Saturday (c) Saturday and Sunday (d) only Friday", "Mila comes back from school at — (a) 1 o'clock (b) 2 o'clock (c) 3 o'clock (d) 4 o'clock", "Father is cooking — (a) biryani (b) khichuri (c) morog polao (d) pudding", "Before eating, Mila must — (a) change clothes (b) wash her hands (c) do homework (d) set the table", "Shikha Banu works as a — (a) cook (b) nurse (c) waitress (d) teacher", "Shikha Banu wants to make pudding for her — (a) daughter (b) husband (c) son (d) mother"],
      ans: ["(b) Friday and Saturday", "(b) 2 o'clock", "(c) morog polao", "(b) wash her hands", "(c) waitress", "(c) son"] },
    { no: 2, t: "Answer the following questions.", m: "2 × 5 = 10",
      qs: ["What does Mila's father love to do on Saturdays?", "What are Mila's mother and sisters doing when Mila comes home?", "What rule does Mila's father remind her of?", "Why is Shikha Banu working in the kitchen today?", "Who is Priyam and what does he love?"],
      ans: ["He loves to cook special dishes for everybody.", "Her mother is setting the table and her two younger sisters are playing in the living room.", "He reminds her that she must wash her hands before eating.", "Because the chief cook has suddenly fallen ill.", "Priyam is Shikha Banu's son, and he loves pudding."] },
    { no: 3, t: "Fill in the gaps with the words from the box. (There are more words than needed.)", m: "1 × 5 = 5", box: "smells, tastes, favourite, rule, kitchen, holiday, delicious",
      text: "Saturday is a (a) ___ for Mila's father. He is in the (b) ___. Mila says, \"It (c) ___ good!\" Morog polao is her (d) ___ dish. After washing her hands she says, \"It (e) ___ so delicious!\"",
      ans: ["holiday", "kitchen", "smells", "favourite", "tastes"] }
  ] },
  { h: "Part A: Reading (Unseen) — নিচের অনুচ্ছেদ পড়ে ৪ থেকে ৮ নম্বর প্রশ্নের উত্তর দাও", items: [
    { no: 4, t: "Read the text and fill in the table.", m: "1 × 5 = 5",
      text: "Every winter, my grandmother makes bhapa pitha in her village home in Natore. She mixes rice flour with a little salt and water. Then she puts date-molasses and grated coconut inside and steams it over a pot of boiling water. The kitchen smells of fresh molasses. We eat the pitha hot in the early morning. It tastes soft and sweet. My grandmother says it is best when eaten with family.",
      qs: ["Season → (a) ___", "Place → (b) ___", "Main ingredient → (c) ___", "Things put inside → (d) ___", "How it tastes → (e) ___"],
      ans: ["(a) winter", "(b) her village home in Natore", "(c) rice flour", "(d) date-molasses and grated coconut", "(e) soft and sweet"] },
    { no: 5, t: "Write True or False. If false, give the correct answer.", m: "1 × 5 = 5",
      qs: ["Grandmother makes bhapa pitha in summer.", "She uses rice flour.", "The pitha is fried in oil.", "They eat the pitha in the early morning.", "Grandmother likes to eat it alone."],
      ans: ["False. She makes it in winter.", "True.", "False. It is steamed over boiling water.", "True.", "False. She says it is best when eaten with family."] },
    { no: 6, t: "Match the parts of sentences in column A with column B.", m: "1 × 4 = 4",
      qs: ["She mixes rice flour | (a) of fresh molasses.", "She steams it | (b) soft and sweet.", "The kitchen smells | (c) with salt and water.", "The pitha tastes | (d) over boiling water."],
      ans: ["She mixes rice flour with salt and water.", "She steams it over boiling water.", "The kitchen smells of fresh molasses.", "The pitha tastes soft and sweet."] },
    { no: 7, t: "Write a summary of the text in your own words (about 35 words).", m: "5",
      ans: ["In winter, the writer's grandmother in Natore makes bhapa pitha by steaming rice flour filled with date-molasses and coconut. The family enjoys the soft, sweet pitha hot in the morning, which she believes tastes best together."] },
    { no: 8, t: "Rearrange the sentences to make a meaningful dialogue.", m: "1 × 6 = 6",
      qs: ["(a) Payesh! Can I have some now?", "(b) Ma, what are you cooking?", "(c) Not now. You know the rule, don't you?", "(d) I'm making payesh for the guests.", "(e) Yes. First I must wash my hands.", "(f) It smells wonderful!"],
      ans: ["(b) → (d) → (f) → (a) → (c) → (e)"] }
  ] },
  { h: "Part B: Writing", items: [
    { no: 9, t: "Write a dialogue between you and your friend about your favourite food.", m: "10",
      ans: ["Me: Hi, Nabil! What's your favourite food?", "Nabil: My favourite food is beef tehari. What about you?", "Me: I love hilsa curry with hot rice.", "Nabil: Where do you usually have it?", "Me: At home. My mother cooks it every Friday.", "Nabil: How does it taste?", "Me: It tastes delicious — a little spicy and full of mustard flavour.", "Nabil: Sounds great! Who cooks tehari at your house?", "Me: My father sometimes cooks it on holidays.", "Nabil: Then invite me next time!", "Me: Sure, I will."] },
    { no: 10, t: "Write a paragraph on ‘My Favourite Food’ answering: What is it? Who cooks it? How is it made? How does it taste? When do you eat it?", m: "10",
      ans: ["My favourite food is khichuri. My mother cooks it, especially on rainy days. She mixes rice and lentils and cooks them with onion, garlic, ginger, turmeric and some spices. Sometimes she adds vegetables or beef to make it more delicious. When it is cooking, the whole house smells wonderful. Khichuri looks yellow and tastes soft, spicy and tasty. We usually eat it with fried eggs, aubergine fries and pickles. It is also a healthy food because it has both carbohydrate and protein. Whenever it rains, I ask my mother to cook khichuri."] }
  ] },
  { h: "দ্বিতীয় পত্র (Grammar)", items: [
    { no: 11, t: "Choose the correct verb form.", m: "1 × 5 = 5",
      qs: ["I (know / am knowing) her well.", "Look! Baba (cooks / is cooking).", "The flowers (smell / are smelling) sweet.", "She (wants / is wanting) a new bag.", "Listen! Someone (sings / is singing)."],
      ans: ["know", "is cooking", "smell", "wants", "is singing"] },
    { no: 12, t: "Fill in the gaps with smell, taste, look, sound or feel.", m: "1 × 4 = 4",
      text: "This mango (a) ___ sweet. You (b) ___ tired today. The music (c) ___ beautiful. The blanket (d) ___ soft.",
      ans: ["tastes", "look", "sounds", "feels"] }
  ] }
]);
})();
