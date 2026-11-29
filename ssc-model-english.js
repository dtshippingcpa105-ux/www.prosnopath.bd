// SSC model tests: English First Paper (Reading 50 + Writing 50) and English Second Paper (Grammar 60 + Writing 40).
// Every passage, story and data set is an original text written by Proshnopath, not taken from the textbook.
(() => {
  const C = window.SSC_CONTENT ??= {};
  const letters = "abcdefghijkl";
  const answers = (list) => list.map((entry, i) => "(" + letters[i] + ") " + entry).join("\n");
  const rubric = (...rows) => rows.map(([text, marks]) => ({ text, marks }));
  const make = (subjectId) => (q, fields) => {
    const marks = fields.points === undefined ? fields.criteria.reduce((sum, c) => sum + c.marks, 0) : fields.points * fields.required;
    return { type: "short", classId: "c9", subjectId, q, marks, ...fields };
  };
  const t1 = make("english1"), t2 = make("english2");
  const choice = (q, options, answer) => ({ q, options, answer });
  const mcqKey = (parts) => answers(parts.map(({ options, answer }) => "ABCD"[answer] + ". " + options[answer]));

  const writing10 = rubric(["Content and relevance", 4], ["Organisation and coherence", 3], ["Grammar, vocabulary and spelling", 3]);
  const letter10 = rubric(["Format (address, date, salutation, closing)", 2], ["Content", 5], ["Language accuracy", 3]);
  const graph10 = rubric(["Overview of the chart", 2], ["Accurate description and comparison of data", 5], ["Language and organisation", 3]);
  const dialogue10 = rubric(["Natural turns between speakers (at least 10)", 3], ["Relevant content", 4], ["Language and expressions", 3]);
  const summary10 = rubric(["Main idea", 4], ["Key supporting points", 3], ["Own words and brevity", 3]);

  const positions = [2, 0, 3, 1, 0, 3, 1, 2];
  let setNo = 0;
  const spread = (parts) => parts.map((part, i) => {
    const options = [...part.options];
    const [correct] = options.splice(part.answer, 1);
    const answer = positions[(i + setNo * 3) % positions.length];
    options.splice(answer, 0, correct);
    return { ...part, options, answer };
  });

  function first(p) {
    p.mcq = spread(p.mcq); setNo++;
    const reading = [
      t1("Read the passage and choose the best answer.", { points: 1, required: 7, passage: p.passageA, parts: p.mcq, solution: mcqKey(p.mcq) }),
      t1("Answer the following questions in your own words.", { points: 2, required: 5, parts: p.questions.map(([q]) => q), solution: answers(p.questions.map(([, a]) => a)) }),
      t1("Read the text again and fill in the gaps with suitable words.", { points: 1, required: 5, prompt: p.gap.text, solution: answers(p.gap.key) }),
      t1("Read the following passage and complete the table with information from it.", { points: 1, required: 5, passage: p.passageB,
        table: { headings: ["Information required", "Answer"], rows: p.info.map(([label]) => [label, "__________"]) }, solution: answers(p.info.map(([, a]) => a)) }),
      t1("Write a summary of the passage in Question 4 in your own words.", { criteria: summary10, solution: p.summary }),
      t1("Match the parts of sentences in Column A with those in Column B to make five complete sentences. There is one extra part in Column B.", { points: 1, required: 5,
        table: { headings: ["Column A", "Column B"], rows: p.match.rows }, solution: answers(p.match.key) }),
      t1("Rearrange the following sentences in the correct order to make a meaningful story.", { points: 1, required: 8, parts: p.jumbled.lines, solution: p.jumbled.key })
    ];
    const writing = [
      t1(p.paragraph.q, { criteria: writing10, solution: p.paragraph.a }),
      t1(p.story.q, { criteria: writing10, solution: p.story.a }),
      t1(p.graph.q, { criteria: graph10, table: p.graph.table, solution: p.graph.a }),
      t1(p.letter.q, { criteria: letter10, solution: p.letter.a }),
      t1(p.dialogue.q, { criteria: dialogue10, solution: p.dialogue.a })
    ];
    return { groups: [
      { label: "Part A · Reading Test", start: 1, items: reading },
      { label: "Part B · Writing Test", start: 8, items: writing }
    ] };
  }

  function second(p) {
    const half = (q, list, extra = {}) => t2(q, { points: 0.5, required: list.length, parts: list.map(([s]) => s), solution: answers(list.map(([, a]) => a)), ...extra });
    const one = (q, list, extra = {}) => t2(q, { points: 1, required: list.length, parts: list.map(([s]) => s), solution: answers(list.map(([, a]) => a)), ...extra });
    const grammar = [
      half("Fill in the gaps with suitable words from the box. There are more words than necessary.", p.box.items, { wordBank: p.box.words, prompt: p.box.text }),
      half("Fill in the gaps with suitable words (articles, prepositions or other words).", p.noClue),
      half("Fill in the gaps with the correct form of the words in brackets.", p.forms),
      half("Complete the text with the right form of verbs in brackets.", p.verbs),
      t2("Change the following text into indirect speech.", { criteria: rubric(["Correct reporting verbs and linkers", 2], ["Correct tense, pronoun and word changes", 3]), prompt: p.narration.q, solution: p.narration.a }),
      t2("Change the sentences as directed.", { points: 2, required: p.changes.length, parts: p.changes.map(([x]) => x), solution: answers(p.changes.map(([, a]) => a)) }),
      one("Complete the following sentences.", p.complete),
      half("Fill in the gaps with appropriate suffixes or prefixes of the words in brackets.", p.affix),
      one("Add tag questions to the following sentences.", p.tags),
      one("Use suitable connectors to fill in the gaps.", p.connectors),
      t2("Use capital letters and punctuation marks where necessary in the following text.", { criteria: rubric(["Capital letters", 2], ["Punctuation marks", 3]), prompt: p.punctuation.q, solution: p.punctuation.a })
    ];
    const writing = [
      t2(p.cv.q, { criteria: rubric(["Cover letter or heading", 2], ["Personal and academic information", 4], ["Format and accuracy", 2]), solution: p.cv.a }),
      t2(p.email.q, { criteria: letter10, solution: p.email.a }),
      t2(p.paragraph.q, { criteria: writing10, solution: p.paragraph.a }),
      t2(p.composition.q, { criteria: rubric(["Introduction and conclusion", 3], ["Development of ideas in paragraphs", 5], ["Language, vocabulary and spelling", 4]), solution: p.composition.a })
    ];
    return { groups: [
      { label: "Part A · Grammar", start: 1, items: grammar },
      { label: "Part B · Composition", start: 12, items: writing }
    ] };
  }

  C.english1 = [
    first({
      passageA: { title: "Passage A", text: "Begum Rokeya Sakhawat Hossain was born in 1880 in the village of Pairaband in Rangpur. At that time, girls in Muslim families were not allowed to go to school. Rokeya learned Bangla and English secretly at night from her elder brother Ibrahim Saber, who believed that knowledge should be open to everyone.\n\nAfter her marriage to Syed Sakhawat Hossain, her husband encouraged her to read and write. In 1905 she wrote ‘Sultana’s Dream’, a story about a land where women run the country with the help of science. After her husband died, she used the money he had left to start a school for girls in 1909. Later she moved the school to Kolkata, where it grew slowly despite strong criticism from society.\n\nRokeya went from house to house to persuade parents to send their daughters to school. She believed that a nation cannot progress if half of its people remain in darkness. She died on 9 December 1932. Today, 9 December is observed in Bangladesh as Rokeya Day, and she is remembered as a pioneer of women’s education." },
      mcq: [
        choice("Rokeya learned Bangla and English —", ["at a girls’ school", "secretly at night", "from her husband only", "in Kolkata"], 1),
        choice("Ibrahim Saber believed that knowledge —", ["was only for boys", "should be open to all", "was dangerous", "came from travel"], 1),
        choice("‘Sultana’s Dream’ is about a land where —", ["men rule by force", "women run the country with science", "there are no schools", "children do not study"], 1),
        choice("Rokeya started her school with —", ["a government grant", "money left by her husband", "a loan from the bank", "donations from Kolkata"], 1),
        choice("The word ‘persuade’ in the passage means —", ["force", "convince", "forbid", "punish"], 1),
        choice("According to Rokeya, a nation cannot progress if —", ["it has no army", "half of its people remain uneducated", "it has few schools for boys", "people do not travel"], 1),
        choice("Rokeya Day is observed on —", ["9 December", "21 February", "16 December", "26 March"], 0)
      ],
      questions: [
        ["Why did Rokeya have to learn secretly?", "She had to learn secretly because girls in Muslim families were not allowed to go to school at that time."],
        ["How did her husband help her?", "Her husband encouraged her to read and write, and after his death the money he left helped her start a girls’ school."],
        ["What does ‘Sultana’s Dream’ show about Rokeya’s thinking?", "It shows that she imagined a society where women are educated and capable of running a country with knowledge and science."],
        ["How did Rokeya bring girls to her school?", "She went from house to house and persuaded parents to send their daughters to school."],
        ["Why is Rokeya called a pioneer of women’s education?", "She opened a school for girls when society opposed it and worked all her life to spread education among women, so she is called a pioneer."]
      ],
      gap: { text: "Begum Rokeya was born at a time when girls were (a) ______ from going to school. With the help of her elder (b) ______ she learned languages at night. Her husband supported her (c) ______. Using his money she (d) ______ a school for girls in 1909. She faced strong (e) ______ from society, but she never gave up.",
        key: ["prevented / stopped", "brother", "writing / studies", "started / founded", "criticism / opposition"] },
      passageB: { title: "Passage for Questions 4 and 5", text: "Nusrat Jahan, a fifteen-year-old student of Mymensingh Zilla School, turned the empty roof of her family’s house into a green garden in March 2025. She began with ten pots of tomato and chilli, using kitchen waste as compost. Within a year, the garden had more than sixty plants, including lemon, papaya and spinach.\n\nThe garden now supplies fresh vegetables to her family almost every day, and the rooftop has become noticeably cooler in summer. Nusrat also shares seedlings with her neighbours. Inspired by her, eight families on her street have started rooftop gardens of their own. Her teacher says that Nusrat has shown how a small idea can make a whole neighbourhood greener." },
      info: [["Name of the gardener", "Nusrat Jahan"], ["Her school", "Mymensingh Zilla School"], ["When the garden was started", "March 2025"], ["Number of plants after one year", "more than sixty"], ["Number of families inspired", "eight"]],
      summary: "Fifteen-year-old Nusrat Jahan started a rooftop garden in March 2025 with ten pots and home-made compost. In a year it grew to over sixty plants, providing her family with fresh vegetables and cooling the roof. By sharing seedlings she inspired eight neighbouring families to make their own gardens, proving that a small idea can change a neighbourhood.",
      match: { rows: [["(a) Regular exercise", "(i) keeps the body fit and the mind fresh."], ["(b) A good student", "(ii) is the source of all knowledge."], ["(c) Reading books", "(iii) never wastes time."], ["(d) Trees", "(iv) broadens our outlook."], ["(e) Honesty", "(v) give us oxygen and shade."], ["", "(vi) is the best policy."]],
        key: ["(a) Regular exercise keeps the body fit and the mind fresh.", "(b) A good student never wastes time.", "(c) Reading books broadens our outlook.", "(d) Trees give us oxygen and shade.", "(e) Honesty is the best policy."] },
      jumbled: { lines: [
        "(a) One day his axe slipped from his hand and fell into the river.",
        "(b) The god of the river appeared and brought up a golden axe.",
        "(c) Once there lived a poor but honest woodcutter near a river.",
        "(d) The woodcutter said that it was not his axe.",
        "(e) He sat on the bank and began to cry because he had lost his only tool.",
        "(f) Then the god brought up a silver axe, but he refused it too.",
        "(g) At last the god brought up his iron axe, and he gladly took it.",
        "(h) Pleased with his honesty, the god gave him all three axes."
      ], key: "(c) → (a) → (e) → (b) → (d) → (f) → (g) → (h)" },
      paragraph: { q: "Write a paragraph on ‘A Village Market’ answering the following questions in about 150 words.\n(a) Where is the market? (b) When does it sit? (c) What things are sold there? (d) What kind of people come there? (e) What problems do you notice there?",
        a: "A village market is a busy and colourful place in rural Bangladesh. The market in our village sits beside the river on an open field under a big banyan tree. It sits twice a week, on Saturday and Tuesday afternoons. Farmers bring rice, vegetables, fish, eggs and fruits; potters bring earthen pots, and small traders sell clothes, spices and toys. People of all ages come here — farmers, fishermen, housewives, students and even people from nearby villages. Many come not only to buy and sell but also to meet friends and share news. However, the market has some problems. There is no proper drainage, so it becomes muddy in the rainy season, and waste is thrown everywhere. Some dishonest traders use false weights. If the local authority builds sheds and drains and checks the weights, the market will become more pleasant for everyone." },
      story: { q: "Complete the following story in about 150 words. Give a suitable title.\nRahim was a poor farmer. One evening, while returning home from the field, he found a bag full of money lying on the road…",
        a: "Title: Honesty Is Rewarded\nRahim was a poor farmer. One evening, while returning home from the field, he found a bag full of money lying on the road. His heart beat fast. He thought of his leaking roof and his son’s school fees. But then he remembered what his father had taught him: what belongs to others must never be taken. He decided to find the owner. The next morning he took the bag to the village chairman. At noon a worried trader arrived, saying he had lost the money he had brought to buy jute for his business. The chairman checked the amount, and it matched exactly. The trader was moved by Rahim’s honesty. He gave him a reward and offered him a job in his jute business. Soon Rahim repaired his house and his son continued school. The villagers praised him, and everyone learned that honesty is always rewarded." },
      graph: { q: "Look at the table below. It shows how many hours a day the students of Class Ten in a school spend on different activities (survey of 100 students). Describe the table in at least 80 words.",
        table: { headings: ["Activity", "Average hours per day"], rows: [["Studying at home", "3"], ["Using mobile phones", "2.5"], ["Playing outdoors", "1"], ["Helping family", "1"], ["Watching television", "1.5"]] },
        a: "The table shows the average number of hours that 100 students of Class Ten spend daily on five different activities. Studying at home takes the largest share of their time, three hours a day. Surprisingly, mobile phones come second at two and a half hours, which is almost as much as studying. Watching television takes one and a half hours. Playing outdoors and helping the family each take only one hour a day, the lowest among all activities. In total, screen time (mobile phones and television) adds up to four hours, which is more than the time spent on studying. The data suggests that students should reduce screen time and spend more time on outdoor games, which are important for their health." },
      letter: { q: "Suppose you are Rafi, living at 12 Lake Road, Khulna. Write a letter to your friend Sabbir telling him about your preparation for the SSC examination.",
        a: "12 Lake Road\nKhulna\n15 January 2027\n\nDear Sabbir,\nI hope you are well. I received your letter last week. You wanted to know about my preparation for the SSC examination, so I am writing about it today.\n\nI have made a daily routine and I try to follow it strictly. I get up early and study Mathematics and English in the morning, as these subjects need fresh minds. In the afternoon I revise science and practise creative questions from previous years’ papers. Every Friday I sit for a model test at home and check my answers with my teacher. I have reduced the time I spend on my mobile phone and I go to bed by eleven. I also walk for half an hour in the evening to keep fit. I think I am now well prepared, but I still need more practice in writing compositions.\n\nPlease let me know how your preparation is going. Convey my regards to your parents.\n\nYours ever,\nRafi" },
      dialogue: { q: "Write a dialogue between you and a doctor about how to prevent dengue fever.",
        a: "Me: Good morning, doctor. May I ask you a few questions about dengue?\nDoctor: Good morning. Of course, please go ahead.\nMe: How does dengue spread?\nDoctor: It spreads through the bite of the Aedes mosquito, which carries the dengue virus.\nMe: When do these mosquitoes usually bite?\nDoctor: Mostly in the early morning and before sunset.\nMe: Where do they breed?\nDoctor: In clean, still water — in flower tubs, tyres, coconut shells and water containers.\nMe: So what should we do at home?\nDoctor: Don’t let water collect anywhere. Empty and clean containers every three days.\nMe: Should we use mosquito nets during the day?\nDoctor: Yes, especially for children and patients. Wearing full-sleeved clothes also helps.\nMe: What should we do if someone has high fever?\nDoctor: See a doctor quickly, drink plenty of fluids and avoid painkillers without advice.\nMe: Thank you very much, doctor. I will tell my family and friends.\nDoctor: You are welcome. Awareness is the best protection." }
    }),
    first({
      passageA: { title: "Passage A", text: "Jamdani is one of the finest kinds of muslin weaving in Bangladesh. It is woven by hand on simple wooden looms, mainly in villages near Narayanganj on the bank of the Shitalakshya river. A jamdani sari is famous for its delicate designs of flowers, leaves and geometric shapes that seem to float on a light, transparent cloth.\n\nWeavers do not draw the designs on paper. They keep the patterns in their memory and pass them on from one generation to the next. Two weavers usually sit side by side at a loom, and a single sari with a complex design can take several weeks or even months to finish. In 2013, UNESCO recognised the traditional art of jamdani weaving as an Intangible Cultural Heritage of Humanity.\n\nHowever, the life of jamdani weavers is not easy. Many of them earn little, and machine-made imitations are often sold at lower prices. If fair prices and training are ensured, young people may continue this proud tradition." },
      mcq: [
        choice("Jamdani is a kind of —", ["pottery", "muslin weaving", "wood carving", "painting"], 1),
        choice("Jamdani is mainly woven near —", ["Rajshahi", "Narayanganj", "Sylhet", "Cox’s Bazar"], 1),
        choice("The designs of jamdani are kept —", ["on paper", "in the memory of the weavers", "on computers", "in books"], 1),
        choice("A complex jamdani sari may take —", ["one day", "several weeks or months", "a few hours", "ten years"], 1),
        choice("The word ‘delicate’ in the passage means —", ["rough", "fine and soft", "heavy", "dark"], 1),
        choice("UNESCO recognised jamdani weaving in —", ["2003", "2013", "2023", "1971"], 1),
        choice("One problem the weavers face is —", ["lack of looms", "machine-made imitations at lower prices", "no demand abroad", "too much rain"], 1)
      ],
      questions: [
        ["What makes a jamdani sari famous?", "A jamdani sari is famous for its delicate designs of flowers, leaves and geometric shapes that seem to float on light, transparent cloth."],
        ["How are jamdani designs passed on?", "The weavers keep the designs in their memory and teach them to the next generation instead of drawing them on paper."],
        ["Why does it take so long to weave a jamdani sari?", "It is woven entirely by hand, usually by two weavers, and the complex designs are made thread by thread, so it takes weeks or months."],
        ["What recognition did jamdani receive in 2013?", "In 2013 UNESCO recognised the art of jamdani weaving as an Intangible Cultural Heritage of Humanity."],
        ["How can the tradition of jamdani be saved?", "The tradition can be saved by ensuring fair prices and training for weavers so that young people continue the craft."]
      ],
      gap: { text: "Jamdani saris are (a) ______ by hand on wooden looms. The weavers remember the (b) ______ and teach them to their children. The art got international (c) ______ from UNESCO. But many weavers are (d) ______ because they earn very little. Fair prices can (e) ______ this tradition alive.",
        key: ["woven / made", "designs / patterns", "recognition", "poor / unhappy", "keep"] },
      passageB: { title: "Passage for Questions 4 and 5", text: "Every Friday morning, a group of university students led by Tanvir Ahmed gather at a railway station in Dhaka. They run a free open-air school for children who work or live around the station. The school began in January 2024 with only six children and two volunteers.\n\nToday more than forty children attend the classes, and fifteen volunteers teach them reading, writing and basic arithmetic. The volunteers also bring books, notebooks and a simple meal for every child. Last year, twelve of the children were admitted to nearby government primary schools. Tanvir says the children are eager to learn, and all they need is a chance and someone who believes in them." },
      info: [["Leader of the group", "Tanvir Ahmed"], ["Place of the school", "a railway station in Dhaka"], ["Year the school began", "2024 (January)"], ["Present number of children", "more than forty"], ["Children admitted to primary schools last year", "twelve"]],
      summary: "University students led by Tanvir Ahmed run a free Friday school at a Dhaka railway station for children who work or live nearby. Starting in January 2024 with six children, it now has over forty learners and fifteen volunteers who teach basic skills and provide books and meals. Twelve children joined primary schools last year, showing that these children only need a chance and support.",
      match: { rows: [["(a) Smoking", "(i) helps us save time and money."], ["(b) Planting trees", "(ii) is injurious to health."], ["(c) Digital services", "(iii) protects the environment."], ["(d) The Padma Bridge", "(iv) depends on hard work."], ["(e) Success in life", "(v) connects the south-west region with Dhaka."], ["", "(vi) is made of wood."]],
        key: ["(a) Smoking is injurious to health.", "(b) Planting trees protects the environment.", "(c) Digital services help us save time and money.", "(d) The Padma Bridge connects the south-west region with Dhaka.", "(e) Success in life depends on hard work."] },
      jumbled: { lines: [
        "(a) One day, a thirsty crow flew here and there in search of water.",
        "(b) He picked up the pebbles one by one and dropped them into the jug.",
        "(c) It was a very hot summer day.",
        "(d) He tried to drink, but his beak could not reach the water.",
        "(e) At last he found a jug with a little water at the bottom.",
        "(f) Then he saw some pebbles lying nearby and got an idea.",
        "(g) Slowly the water rose to the top.",
        "(h) The crow drank the water happily and flew away."
      ], key: "(c) → (a) → (e) → (d) → (f) → (b) → (g) → (h)" },
      paragraph: { q: "Write a paragraph on ‘Your Favourite Teacher’ answering the following questions in about 150 words.\n(a) Who is your favourite teacher? (b) What does he/she teach? (c) How does he/she teach? (d) How does he/she behave with students? (e) Why do you like him/her?",
        a: "My favourite teacher is Mr. Kamrul Hasan, who teaches us English at our school. He has been teaching for more than fifteen years, yet he enters every class with fresh energy and a smile. He never simply reads from the book. He explains grammar with funny examples from daily life, asks us to act out dialogues and encourages even the weakest student to speak. If someone makes a mistake, he corrects it politely, so no one feels ashamed. He is strict about discipline and punctuality, but he is very kind at heart. Outside class he helps poor students with books and gives extra time before examinations without taking any money. He also inspires us to read storybooks and newspapers. I like him because he has made English a joyful subject for me and has taught me to be honest and confident. I want to be an ideal person like him." },
      story: { q: "Complete the following story in about 150 words. Give a suitable title.\nA hare was very proud of his speed. One day he laughed at a tortoise for being slow. The tortoise said calmly, “Let us have a race.”…",
        a: "Title: Slow and Steady Wins the Race\nA hare was very proud of his speed. One day he laughed at a tortoise for being slow. The tortoise said calmly, “Let us have a race.” The hare agreed at once, thinking it would be a great joke. The other animals fixed a big tree at the end of the forest as the finishing point. The race began, and the hare ran so fast that the tortoise was soon left far behind. Halfway through, the hare looked back and could not see the tortoise. “I have plenty of time,” he thought, and lay down under a shady tree. Soon he fell fast asleep. Meanwhile the tortoise kept moving slowly but without stopping. When the hare woke up, the sun was setting. He ran as fast as he could, but the tortoise had already reached the tree. The animals cheered for the tortoise. The hare learned that pride brings a fall, and that slow and steady wins the race." },
      graph: { q: "The chart below shows the number of visitors to a district library from 2022 to 2026 (data from the library register). Describe the chart in at least 80 words.",
        table: { headings: ["Year", "Number of visitors"], rows: [["2022", "4,000"], ["2023", "5,500"], ["2024", "5,000"], ["2025", "7,500"], ["2026", "9,000"]] },
        a: "The chart shows the number of people who visited a district library over five years, from 2022 to 2026. Overall, the number of visitors increased considerably, more than doubling during the period. In 2022, the library had 4,000 visitors. The number rose to 5,500 in 2023 but fell slightly to 5,000 in 2024, the only year with a decline. After that, there was a sharp rise: 7,500 people visited in 2025, and the figure reached its peak of 9,000 in 2026. The increase of 5,000 visitors between 2022 and 2026 suggests that more people are becoming interested in reading, perhaps because of new books, better facilities or reading programmes. The library should continue such efforts." },
      letter: { q: "Write an email to your younger brother advising him to give up excessive use of the mobile phone.",
        a: "To: tamim.class8@example.com\nSubject: Some advice about your mobile phone use\n\nDear Tamim,\nI hope you are fine. Mother told me on the phone that you spend many hours every day playing games and watching videos on your mobile phone. I am a little worried, so I am writing to you.\n\nUsing a mobile phone is not bad in itself. It helps us communicate and learn many things. But too much screen time harms our eyes, disturbs sleep and makes it hard to concentrate on studies. It can also keep you away from friends, outdoor games and family conversations. You are in Class Eight now, and this is the time to build a strong base for your future.\n\nI suggest that you make a routine and use the phone for no more than an hour a day, mainly for study purposes. Keep it outside your room at night and play outside in the afternoon. I am sure you will feel better and do well in your examinations.\n\nTake care of yourself and our parents.\n\nWith love,\nYour sister Nadia" },
      dialogue: { q: "Write a dialogue between two friends about the importance of learning English.",
        a: "Sakib: Hi Rumana, you look busy. What are you reading?\nRumana: Hi Sakib. It’s an English storybook. I’m trying to improve my English.\nSakib: Why are you so serious about English?\nRumana: Because English is an international language. It helps us communicate with people all over the world.\nSakib: But we live in Bangladesh. Do we really need it?\nRumana: Yes, we do. Most higher-education books and research papers are in English.\nSakib: I see. What about jobs?\nRumana: Many good jobs ask for good English skills, especially in business, IT and foreign companies.\nSakib: That’s true. My cousin got a job in an IT firm because he could speak English well.\nRumana: Exactly. English also helps us use the internet and learn new technology.\nSakib: But I find speaking difficult.\nRumana: Practise a little every day — read newspapers, watch English news and talk with friends in English.\nSakib: Shall we practise together after class?\nRumana: Sure! That will be fun and useful.\nSakib: Thanks, Rumana. Let’s start tomorrow." }
    })
  ];

  C.english2 = [
    second({
      box: { words: ["important", "health", "every", "keeps", "mind", "regular", "body", "lazy", "games", "happy", "strong", "tired"],
        text: "Physical exercise is very (a) ______ for our (b) ______. It (c) ______ our body fit and our (d) ______ fresh. A person who takes (e) ______ exercise does not easily become (f) ______. Outdoor (g) ______ like football and swimming are good forms of exercise. They make our muscles (h) ______. So we should take exercise (i) ______ day to stay healthy and (j) ______.",
        items: [["(a)", "important"], ["(b)", "health"], ["(c)", "keeps"], ["(d)", "mind"], ["(e)", "regular"], ["(f)", "tired / lazy"], ["(g)", "games"], ["(h)", "strong"], ["(i)", "every"], ["(j)", "happy"]] },
      noClue: [
        ["(a) ______ honest man is respected by all.", "An"], ["(b) The sun rises ______ the east.", "in"], ["(c) He is fond ______ reading books.", "of"],
        ["(d) Dhaka is ______ capital of Bangladesh.", "the"], ["(e) She has been ill ______ last Monday.", "since"], ["(f) We should be kind ______ animals.", "to"],
        ["(g) I have ______ umbrella in my bag.", "an"], ["(h) He was absent ______ the class yesterday.", "from"], ["(i) The book is ______ the table.", "on"], ["(j) Rahim is ______ best boy in the class.", "the"]
      ],
      forms: [
        ["(a) Education is the (back) ______ of a nation.", "backbone"], ["(b) We should be (care) ______ about our health.", "careful"], ["(c) He acted (wise) ______ in the danger.", "wisely"],
        ["(d) Rokeya fought against the (justice) ______ to women.", "injustice"], ["(e) (Success) ______ comes through hard work.", "Success"], ["(f) The boy is very (intelligence) ______.", "intelligent"],
        ["(g) The (poor) ______ of the people must be removed.", "poverty"], ["(h) We should (strong) ______ our economy.", "strengthen"], ["(i) His (honest) ______ impressed everyone.", "honesty"], ["(j) The road is very (danger) ______ at night.", "dangerous"]
      ],
      verbs: [
        ["(a) Once there (live) ______ a poor farmer in a village.", "lived"], ["(b) He (work) ______ hard every day.", "worked"], ["(c) One day, while he (plough) ______ his land,", "was ploughing"],
        ["(d) he (find) ______ a box under the soil.", "found"], ["(e) The box (fill) ______ with gold coins.", "was filled"], ["(f) He (not take) ______ the coins for himself.", "did not take"],
        ["(g) He (go) ______ to the king to return them.", "went"], ["(h) The king was pleased and (reward) ______ him.", "rewarded"], ["(i) Since then, the farmer (live) ______ happily.", "has lived"], ["(j) Honesty always (bring) ______ good results.", "brings"]
      ],
      narration: { q: "“Where are you going, Rina?” said her mother. “I am going to the library,” said Rina. “Come back before it gets dark,” said her mother.",
        a: "Rina’s mother asked her where she was going. Rina replied that she was going to the library. Her mother told her to come back before it got dark." },
      changes: [
        ["(a) Honesty is the best policy. (comparative)", "Honesty is better than any other policy."],
        ["(b) The teacher praised the boy. (passive)", "The boy was praised by the teacher."],
        ["(c) As he was ill, he could not attend the class. (simple)", "Being ill, he could not attend the class."],
        ["(d) He is very weak. He cannot walk. (too…to)", "He is too weak to walk."],
        ["(e) What a beautiful flower it is! (assertive)", "It is a very beautiful flower."]
      ],
      complete: [["(a) If you work hard, ______.", "you will succeed in life"], ["(b) It is high time ______.", "we took steps to stop pollution"], ["(c) He ran fast lest ______.", "he should miss the train"], ["(d) Unless you read attentively, ______.", "you cannot do well in the examination"], ["(e) I wish ______.", "I were a bird"]],
      affix: [
        ["(a) He is an (honest) ______ man; he tells lies.", "dishonest"], ["(b) We should help the (able) ______ people.", "disabled"], ["(c) The (child) ______ of Rahim was very happy.", "childhood"],
        ["(d) This is a (use) ______ book; you can learn nothing from it.", "useless"], ["(e) We need (employ) ______ for the young people.", "employment"], ["(f) The (import) ______ of the matter is great.", "importance"],
        ["(g) Smoking is (harm) ______ for health.", "harmful"], ["(h) Don’t (behave) ______ with your elders.", "misbehave"], ["(i) His (kind) ______ won everyone’s heart.", "kindness"], ["(j) It is (possible) ______ to finish the work in an hour.", "impossible"]
      ],
      tags: [["(a) He is a good student, ______?", "isn’t he"], ["(b) They didn’t come yesterday, ______?", "did they"], ["(c) Let’s go for a walk, ______?", "shall we"], ["(d) Nobody knows the answer, ______?", "do they"], ["(e) I am right, ______?", "aren’t I"]],
      connectors: [["(a) He was poor, ______ he was honest.", "but"], ["(b) Work hard ______ you will fail.", "otherwise / or"], ["(c) ______ it was raining, we went to school.", "Although / Though"], ["(d) He was tired, ______ he went to bed early.", "so"], ["(e) Wait here ______ I come back.", "until / till"]],
      punctuation: { q: "the teacher asked the students who wrote the national anthem of bangladesh one of them replied rabindranath tagore wrote it sir",
        a: "The teacher asked the students, “Who wrote the national anthem of Bangladesh?” One of them replied, “Rabindranath Tagore wrote it, sir.”" },
      cv: { q: "Suppose you want to apply for the post of a part-time tutor at ‘Alo Coaching Centre’, Rangpur. Write a CV with a cover letter.",
        a: "Cover letter:\n10 February 2027\nThe Director\nAlo Coaching Centre, Rangpur\nSubject: Application for the post of a part-time tutor.\nSir, in response to your advertisement, I would like to apply for the post of a part-time tutor. My CV is attached for your consideration.\nYours faithfully,\nMd. Arif Hossain\n\nCurriculum Vitae\nName: Md. Arif Hossain\nFather’s name: Md. Anwar Hossain\nMother’s name: Shahana Begum\nPresent address: 25 College Road, Rangpur\nDate of birth: 5 March 2008\nNationality: Bangladeshi (by birth)\nMobile: 01700-000000\nEducational qualifications: SSC (Science), Rangpur Zilla School, Dinajpur Board, 2024, GPA 5.00; HSC candidate, Carmichael College, 2026\nExperience: Taught Mathematics to two Class Eight students for one year\nSkills: Mathematics, English, basic computer use (MS Word, Excel)\nLanguages: Bangla (native), English (good)\nReferences: Mr. Abdul Karim, Head Teacher, Rangpur Zilla School\n\nSignature: Arif\nDate: 10 February 2027" },
      email: { q: "Write an email to your friend describing how you celebrated Victory Day at your school.",
        a: "To: tania.friend@example.com\nSubject: Victory Day at our school\n\nDear Tania,\nHope you are well. I want to tell you how we celebrated Victory Day at our school this year.\n\nThe celebration started early in the morning with the hoisting of the national flag and the singing of the national anthem. Then all the students joined a rally carrying flags and placards. After that we placed flowers at the school Shaheed Minar to pay tribute to the martyrs of the Liberation War. A freedom fighter from our area told us stories of the war, and we listened silently. In the afternoon there were drawing, essay and recitation competitions, and I won second prize in recitation. The day ended with a cultural programme of patriotic songs and dances.\n\nIt was a day of joy and pride. How did you celebrate it? Please write to me.\n\nBest wishes,\nNabila" },
      paragraph: { q: "Write a paragraph on ‘Load-shedding’ in about 150 words.",
        a: "Load-shedding means the stopping of electricity supply to an area for a certain period because the demand for electricity is greater than the supply. It is a common problem in Bangladesh, especially in summer and during the irrigation season. The main causes are a shortage of fuel for power plants, old and weak distribution lines, illegal connections and the wastage of electricity. Load-shedding causes great suffering to people. Students cannot study properly at night, and the heat makes life unbearable. Factories stop production, hospitals face problems and businesses suffer losses. Water supply is also disturbed in cities. To solve this problem, the government should increase production by setting up new power plants, using renewable sources like solar energy and improving the distribution system. Illegal connections must be stopped. At the same time, we should all save electricity by switching off fans and lights when they are not needed." },
      composition: { q: "Write a composition on ‘The Importance of Reading Books’ in about 200 words.",
        a: "Introduction: Books are our best friends. They never deceive us and always give us knowledge and pleasure.\n\nBooks and knowledge: Reading books opens the door to the vast world of knowledge. Through books we learn about history, science, people and places we may never see. Good books help us understand life and solve its problems.\n\nBooks and character: Reading great books shapes our character. The lives of great men and women inspire us to be honest, kind and courageous. Literature teaches us to feel for others.\n\nBooks and pleasure: Books also give us pure pleasure. A good novel or a book of poems can remove our loneliness and refresh our tired minds. In free time, reading is the best recreation.\n\nReading habits today: Nowadays many young people spend more time on mobile phones than on books. This is harmful, because quick entertainment cannot give the deep thinking that books provide. Libraries, book fairs and reading clubs can bring young people back to books.\n\nConclusion: A nation that reads progresses. So we should build the habit of reading good books regularly and encourage others to do the same." }
    }),
    second({
      box: { words: ["capital", "people", "busiest", "traffic", "lives", "problem", "jam", "city", "time", "solve", "quiet", "many"],
        text: "Dhaka is the (a) ______ of Bangladesh. It is one of the most crowded cities in the world. Millions of (b) ______ live here. It is also the (c) ______ city of the country. (d) ______ jam is a serious (e) ______ here. People waste a lot of (f) ______ on the roads every day. (g) ______ vehicles move slowly in the narrow streets. Proper planning can (h) ______ this problem. Then the (i) ______ will become a better place, and people’s (j) ______ will become easier.",
        items: [["(a)", "capital"], ["(b)", "people"], ["(c)", "busiest"], ["(d)", "Traffic"], ["(e)", "problem"], ["(f)", "time"], ["(g)", "Many"], ["(h)", "solve"], ["(i)", "city"], ["(j)", "lives"]] },
      noClue: [
        ["(a) He is ______ M.A. in English.", "an"], ["(b) The cat jumped ______ the wall.", "over"], ["(c) She is good ______ mathematics.", "at"],
        ["(d) ______ Padma is a mighty river.", "The"], ["(e) I have been waiting ______ two hours.", "for"], ["(f) He died ______ cholera.", "of"],
        ["(g) Milk is ______ useful food.", "a"], ["(h) He prevented me ______ going there.", "from"], ["(i) We reached the station ______ time.", "in / on"], ["(j) He is ______ tallest boy in the team.", "the"]
      ],
      forms: [
        ["(a) Bangladesh is a (beauty) ______ country.", "beautiful"], ["(b) We must (courage) ______ the students to read.", "encourage"], ["(c) The (develop) ______ of a country depends on education.", "development"],
        ["(d) He spoke (polite) ______ to the guests.", "politely"], ["(e) The (true) ______ will come out one day.", "truth"], ["(f) Air (pollute) ______ is increasing in cities.", "pollution"],
        ["(g) He is a (fame) ______ writer.", "famous"], ["(h) Mobile phones have made our life (ease) ______.", "easier / easy"], ["(i) Freedom fighters fought (brave) ______.", "bravely"], ["(j) We need the (inform) ______ quickly.", "information"]
      ],
      verbs: [
        ["(a) Bangladesh (achieve) ______ its independence in 1971.", "achieved"], ["(b) Since then, the country (make) ______ much progress.", "has made"], ["(c) Now many roads and bridges (build) ______.", "have been built / are being built"],
        ["(d) The Padma Bridge (open) ______ in 2022.", "was opened"], ["(e) It (connect) ______ the south-west region with Dhaka.", "connects"], ["(f) Earlier, people (have) ______ to cross the river by ferry.", "had"],
        ["(g) It often (take) ______ many hours.", "took"], ["(h) Now people (reach) ______ Dhaka in a short time.", "reach"], ["(i) If we (work) ______ together,", "work"], ["(j) the country (become) ______ more developed.", "will become"]
      ],
      narration: { q: "The man said to me, “Can you show me the way to the hospital?” I said, “Yes, go straight and turn left.” He said, “Thank you very much.”",
        a: "The man asked me if I could show him the way to the hospital. I replied in the affirmative and told him to go straight and turn left. He thanked me very much." },
      changes: [
        ["(a) Mount Everest is the highest peak in the world. (positive)", "No other peak in the world is as high as Mount Everest."],
        ["(b) Who taught you English? (passive)", "By whom were you taught English?"],
        ["(c) He is poor but he is honest. (complex)", "Though he is poor, he is honest."],
        ["(d) The boy is so weak that he cannot run. (simple)", "The boy is too weak to run."],
        ["(e) Everybody loves flowers. (interrogative)", "Who does not love flowers?"]
      ],
      complete: [["(a) Had I been a bird, ______.", "I would have flown in the sky"], ["(b) No sooner had the bell rung ______.", "than the students entered the classroom"], ["(c) It is a long time since ______.", "I last met you"], ["(d) As soon as the teacher entered the class, ______.", "the students stood up"], ["(e) Would you mind ______?", "opening the window"]],
      affix: [
        ["(a) The (regular) ______ of the train annoyed the passengers.", "irregularity"], ["(b) He is an (literate) ______ man; he cannot read.", "illiterate"], ["(c) His (friend) ______ is valuable to me.", "friendship"],
        ["(d) The (agree) ______ between the two countries was signed.", "agreement"], ["(e) The man is (help) ______; he needs our support.", "helpless"], ["(f) We should (courage) ______ bad habits.", "discourage"],
        ["(g) He is a (care) ______ driver; he causes accidents.", "careless"], ["(h) The (move) ______ of 1952 was for our mother tongue.", "movement"], ["(i) It is (legal) ______ to cut trees in the reserved forest.", "illegal"], ["(j) The (dark) ______ of the night frightened her.", "darkness"]
      ],
      tags: [["(a) She can sing well, ______?", "can’t she"], ["(b) He has never been to Sylhet, ______?", "has he"], ["(c) Open the door, ______?", "will you / won’t you"], ["(d) Everybody was present, ______?", "weren’t they"], ["(e) There is a book on the table, ______?", "isn’t there"]],
      connectors: [["(a) He studied hard; ______, he passed the examination with a good result.", "therefore / as a result"], ["(b) ______ you study, you cannot pass.", "Unless"], ["(c) He is rich; ______, he is not happy.", "however / yet"], ["(d) I will go ______ it rains or not.", "whether"], ["(e) He was so tired ______ he could not walk.", "that"]],
      punctuation: { q: "what a beautiful place cox s bazar is said rina to her father yes it has the longest natural sea beach in the world replied her father",
        a: "“What a beautiful place Cox’s Bazar is!” said Rina to her father. “Yes, it has the longest natural sea beach in the world,” replied her father." },
      cv: { q: "Suppose you are Tania Akter. You want to join a two-month computer training course offered by ‘Digital Skills Centre’, Sylhet. Write a CV with a short cover letter.",
        a: "Cover letter:\n5 March 2027\nThe Coordinator\nDigital Skills Centre, Sylhet\nSubject: Application for the two-month computer training course.\nSir, I would like to join your computer training course. My CV is given below.\nYours faithfully,\nTania Akter\n\nCurriculum Vitae\nName: Tania Akter\nFather’s name: Abdul Hamid\nMother’s name: Rokeya Khatun\nAddress: House 7, Zindabazar, Sylhet\nDate of birth: 12 August 2010\nNationality: Bangladeshi\nMobile: 01800-000000\nEducational qualifications: SSC candidate 2027 (Business Studies), Sylhet Government Girls’ High School\nSkills: Basic typing in Bangla and English, internet browsing\nExtra-curricular activities: Member of the school debating club; volunteer at the school library\nLanguages: Bangla, English\nReferences: Mrs. Selina Begum, Assistant Teacher (ICT), Sylhet Government Girls’ High School\n\nSignature: Tania\nDate: 5 March 2027" },
      email: { q: "Write an email to the Headmaster of your school requesting him to arrange a study tour.",
        a: "To: headmaster.school@example.com\nSubject: Request for arranging a study tour\n\nDear Sir,\nWe, the students of Class Ten, respectfully request you to arrange a study tour for us before our SSC examination begins.\n\nA study tour helps us learn things that we only read about in our textbooks. We would like to visit the Liberation War Museum and the National Museum in Dhaka, which will help us learn about the history and heritage of our country. The tour will also refresh our minds after long hours of study and strengthen our friendship and discipline. We are ready to bear a reasonable share of the cost, and some of our teachers have kindly agreed to accompany us.\n\nWe therefore hope that you will kindly approve our request and make the necessary arrangements.\n\nYours obediently,\nThe students of Class Ten\nOn behalf of the class: Imran Kabir, Class Captain" },
      paragraph: { q: "Write a paragraph on ‘Your Daily Life’ in about 150 words.",
        a: "My daily life follows a fixed routine, which helps me use my time properly. I get up at half past five every morning. After saying my prayers and washing, I take a short walk on the road near our house. Then I study Mathematics and English for two hours, as my mind is fresh in the morning. At eight I have my breakfast and get ready for school. School starts at nine and ends at four. I listen to my teachers attentively and take notes. After returning home, I take a rest and then play football with my friends in the field for an hour. In the evening I sit down to study again and do my homework. After dinner I talk with my family or read a storybook for some time. I go to bed at half past ten. Following this routine keeps me healthy and helps me do well in my studies." },
      composition: { q: "Write a composition on ‘Environment Pollution’ in about 200 words.",
        a: "Introduction: Environment means our surroundings — air, water, soil, plants and animals. When these are contaminated by harmful substances, it is called environment pollution. It has become one of the greatest threats to life on earth.\n\nKinds of pollution: The main kinds are air pollution, water pollution, soil pollution and noise pollution. Smoke from vehicles, factories and brick kilns pollutes the air. Industrial waste and plastic pollute rivers. Excessive use of chemical fertilisers and pesticides damages the soil, while horns and loudspeakers create noise pollution.\n\nEffects: Polluted air causes breathing problems, and polluted water spreads diseases like diarrhoea and typhoid. Fish and other aquatic animals die. Pollution also contributes to climate change, which brings floods, droughts and rising temperatures.\n\nRemedies: We must plant more trees and stop cutting forests. Factories should treat their waste before releasing it. People should use less plastic and dispose of waste properly. The government must enforce environmental laws strictly, and mass awareness must be created through schools and the media.\n\nConclusion: We cannot survive in a polluted world. So it is the duty of everyone to keep our environment clean for ourselves and for future generations." }
    })
  ];
})();
