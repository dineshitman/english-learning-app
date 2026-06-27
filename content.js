const LEVELS = [
  {
    id: 1,
    title: "Daily Words – Part 1",
    titleTel: "రోజువారీ పదాలు – 1",
    goal: "Learn 20 common words about morning routine.",
    goalTel: "ఉదయం routine గురించి 20 పదాలు నేర్చుకోండి",
    exercises: [
      {
        type: "words",
        instruction: "For EACH card: (1) Read English word (2) Read Telugu meaning (3) Read the YELLOW sentence aloud 2 times!",
        instructionTel: "ప్రతి card: (1) English word (2) Telugu అర్థం (3) YELLOW వాక్యం 2 సార్లు loud గా చదవండి!",
        words: [
          { en: "wake up", tel: "నిద్ర నుండి లేవడం", ex: "I wake up at 6 AM.", exTel: "నేను ఉదయం 6 గంటలకు లేస్తాను." },
          { en: "brush", tel: "పళ్ళు తోమడం", ex: "I brush my teeth.", exTel: "నేను నా పళ్ళు తోముకుంటాను." },
          { en: "breakfast", tel: "అల్పాహారం", ex: "I eat breakfast at 7.", exTel: "నేను 7 గంటలకు అల్పాహారం తింటాను." },
          { en: "school", tel: "పాఠశాల", ex: "I go to school.", exTel: "నేను పాఠశాలకు వెళ్తాను." },
          { en: "study", tel: "చదువడం", ex: "I study English.", exTel: "నేను ఇంగ్లీష్ చదువుతాను." },
          { en: "teacher", tel: "ఉపాధ్యాయుడు/ఉపాధ్యాయ రాణి", ex: "My teacher is kind.", exTel: "నా teacher చాలా మంచిది." },
          { en: "friend", tel: "స్నేహితుడు/స్నేహితురాలు", ex: "She is my friend.", exTel: "ఆమె నా స్నేహితురాలు." },
          { en: "book", tel: "పుస్తకం", ex: "I read my book.", exTel: "నేను నా పుస్తకం చదువుతాను." },
          { en: "write", tel: "రాయడం", ex: "I write in my notebook.", exTel: "నేను notebook లో రాస్తాను." },
          { en: "read", tel: "చదవడం", ex: "I read the lesson.", exTel: "నేను పాఠం చదువుతాను." },
          { en: "eat", tel: "తినడం", ex: "I eat rice for lunch.", exTel: "నేను lunch లో అన్నం తింటాను." },
          { en: "drink", tel: "త్రాగడం", ex: "I drink water.", exTel: "నేను నీరు తాగుతాను." },
          { en: "play", tel: "ఆడడం", ex: "We play in the evening.", exTel: "మేము సాయంత్రం ఆడుతాము." },
          { en: "homework", tel: "ఇంటి పని", ex: "I do my homework.", exTel: "నేను homework చేస్తాను." },
          { en: "sleep", tel: "నిద్ర పోవడం", ex: "I sleep at 9 PM.", exTel: "నేను 9 PM కి నిద్ర పోతాను." },
          { en: "happy", tel: "సంతోషంగా", ex: "I am happy today.", exTel: "నేను ఈ రోజు సంతోషంగా ఉన్నాను." },
          { en: "tired", tel: "అలసిపోయిన", ex: "I feel tired after school.", exTel: "School తర్వాత నాకు అలసిపోవడం వస్తుంది." },
          { en: "morning", tel: "ఉదయం", ex: "In the morning, I wake up early.", exTel: "ఉదయం నేను early గా లేస్తాను." },
          { en: "evening", tel: "సాయంత్రం", ex: "In the evening, I play.", exTel: "సాయంత్రం నేను ఆడుతాను." },
          { en: "today", tel: "ఈ రోజు", ex: "Today is Monday.", exTel: "ఈ రోజు Monday." }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Daily Words – Part 2",
    titleTel: "రోజువారీ పదాలు – 2",
    goal: "Learn 20 more words for school and home.",
    goalTel: "school మరియు home కి సంబంధించిన 20 పదాలు",
    exercises: [
      {
        type: "words",
        instruction: "Cover the English side. Can you say the English word from Telugu?",
        instructionTel: "English side cover చేయండి. Telugu చూసి English చెప్పగలరా?",
        words: [
          { en: "question", tel: "ప్రశ్న", ex: "The teacher asked a question." },
          { en: "answer", tel: "సమాధానం", ex: "I know the answer." },
          { en: "understand", tel: "అర్థం చేసుకోవడం", ex: "I understand the lesson." },
          { en: "explain", tel: "వివరించడం", ex: "Please explain again." },
          { en: "difficult", tel: "కష్టం", ex: "English is difficult for me." },
          { en: "easy", tel: "సులభం", ex: "This word is easy." },
          { en: "practice", tel: "అభ్యాసం", ex: "Practice every day." },
          { en: "sentence", tel: "వాక్యం", ex: "Write one sentence." },
          { en: "paragraph", tel: "పేరా (అనేక వాక్యాలు)", ex: "Write a short paragraph." },
          { en: "meaning", tel: "అర్థం", ex: "What is the meaning?" },
          { en: "lesson", tel: "పాఠం", ex: "We have an English lesson." },
          { en: "exam", tel: "పరీక్ష", ex: "The exam is next week." },
          { en: "help", tel: "సహాయం", ex: "Can you help me?" },
          { en: "learn", tel: "నేర్చుకోవడం", ex: "I want to learn English." },
          { en: "remember", tel: "గుర్తుంచుకోవడం", ex: "Remember these words." },
          { en: "forget", tel: "మరచిపోవడం", ex: "Don't forget to practice." },
          { en: "correct", tel: "సరైనది", ex: "Your answer is correct!" },
          { en: "wrong", tel: "తప్పు", ex: "This is wrong. Try again." },
          { en: "again", tel: "మళ్ళీ", ex: "Read it again." },
          { en: "slowly", tel: "నెమ్మదిగా", ex: "Speak slowly, please." }
        ]
      },
      {
        type: "match",
        instruction: "Match each English word to its Telugu meaning. Click one from each column.",
        instructionTel: "English word కు Telugu అర్థం match చేయండి. రెండు columns నుండి click చేయండి.",
        pairs: [
          { en: "question", tel: "ప్రశ్న" },
          { en: "answer", tel: "సమాధానం" },
          { en: "understand", tel: "అర్థం చేసుకోవడం" },
          { en: "practice", tel: "అభ్యాసం" },
          { en: "sentence", tel: "వాక్యం" },
          { en: "help", tel: "సహాయం" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Simple Sentences",
    titleTel: "సరళ వాక్యాలు",
    goal: "Learn how English sentences are built: Subject + Verb + Object.",
    goalTel: "English sentence structure: Subject + Verb + Object నేర్చుకోండి",
    exercises: [
      {
        type: "info",
        instruction: "Every English sentence needs a SUBJECT (who?) and a VERB (what did they do?).",
        instructionTel: "ప్రతి English sentence లో SUBJECT (ఎవరు?) + VERB (ఏమి చేశారు?) ఉండాలి.",
        content: `
          <div class="word-grid">
            <div class="word-card"><div class="word-en">Subject</div><div class="word-tel">కర్త (ఎవరు?)</div><div class="word-example">I, She, My mother, The boy</div></div>
            <div class="word-card"><div class="word-en">Verb</div><div class="word-tel">క్రియ (ఏమి చేశారు?)</div><div class="word-example">eat, go, read, write, play</div></div>
            <div class="word-card"><div class="word-en">Object</div><div class="word-tel">కర్మ (దేనిని?)</div><div class="word-example">rice, school, a book, homework</div></div>
          </div>
          <p style="margin-top:1rem"><strong>Formula:</strong> I + eat + breakfast. &nbsp;|&nbsp; She + reads + a book.</p>
          <p class="tel" style="color:var(--telugu)">నేను + అల్పాహారం తింటాను. &nbsp;|&nbsp; ఆమె + పుస్తకం చదువుతుంది.</p>
        `
      },
      {
        type: "build",
        instruction: "Click the words in the correct order to make a sentence.",
        instructionTel: "సరైన order లో words click చేసి sentence 만들ండి.",
        words: ["I", "eat", "breakfast", "in", "the", "morning"],
        answer: "I eat breakfast in the morning"
      },
      {
        type: "build",
        instruction: "Make another sentence.",
        instructionTel: "మరో sentence 만들ండి.",
        words: ["She", "goes", "to", "school", "by", "bus"],
        answer: "She goes to school by bus"
      },
      {
        type: "build",
        instruction: "About YOU – make this sentence.",
        instructionTel: "మీ గురించి – ఈ sentence 만들ండి.",
        words: ["I", "do", "my", "homework", "every", "day"],
        answer: "I do my homework every day"
      }
    ]
  },
  {
    id: 4,
    title: "My Morning – Writing Frames",
    titleTel: "నా ఉదయం – రాయడానికి frames",
    goal: "Use sentence frames to write about your morning routine.",
    goalTel: "మీ morning routine గురించి frames use చేసి రాయండి",
    exercises: [
      {
        type: "frames",
        instruction: "Copy these frames. Fill in YOUR time and YOUR activities. Read aloud.",
        instructionTel: "ఈ frames copy చేయండి. మీ time మరియు activities fill చేయండి. loud గా చదవండి.",
        frames: [
          { en: "I wake up at _____ o'clock.", tel: "నేను _____ గంటలకు లేస్తాను." },
          { en: "First, I brush my teeth.", tel: "ముందుగా, నేను పళ్ళు తోముకుంటాను." },
          { en: "Then, I take a bath.", tel: "తర్వాత, నేను స్నానం చేస్తాను." },
          { en: "I eat breakfast at _____ o'clock.", tel: "నేను _____ గంటలకు అల్పాహారం తింటాను." },
          { en: "After that, I go to school.", tel: "అది అయిన తర్వాత, నేను school కి వెళ్తాను." },
          { en: "I reach school at _____ o'clock.", tel: "నేను _____ గంటలకు school కి చేరుకుంటాను." }
        ]
      },
      {
        type: "write",
        instruction: "Now write 4-6 sentences about YOUR morning. Use the frames above. Don't worry about perfect English – just write!",
        instructionTel: "ఇప్పుడు మీ morning గురించి 4-6 sentences రాయండి. perfect English కావాల్సిన అవసరం లేదు – రాయండి!",
        starters: [
          "I wake up at ...",
          "First, I ...",
          "Then, I ...",
          "I eat ...",
          "After that, I ...",
          "I reach school at ..."
        ],
        minWords: 20,
        sample: "I wake up at 6 o'clock. First, I brush my teeth. Then, I take a bath. I eat breakfast at 7 o'clock. After that, I go to school by bus. I reach school at 8:30."
      }
    ]
  },
  {
    id: 5,
    title: "Fill in the Blanks",
    titleTel: "ఖali జాగలు పూరించండి",
    goal: "Practice common words in sentences.",
    goalTel: "sentences లో common words practice చేయండి",
    exercises: [
      {
        type: "fill",
        instruction: "Type the correct word in each blank.",
        instructionTel: "ప్రతి blank లో correct word type చేయండి.",
        items: [
          { text: "I _____ up at 6 AM every day.", answer: "wake", hint: "నిద్ర నుండి లేవడం" },
          { text: "She _____ to school by bus.", answer: "goes", hint: "school కి వెళ్ళడం (she = goes)" },
          { text: "We _____ our homework after school.", answer: "do", hint: "homework చేయడం" },
          { text: "The teacher _____ the lesson.", answer: "explains", hint: "పాఠం వివరించడం" },
          { text: "I do not _____ this word.", answer: "understand", hint: "అర్థం చేసుకోలేకపోవడం" },
          { text: "Please read the sentence _____ .", answer: "again", hint: "మళ్ళీ" },
          { text: "English is _____ but I will practice.", answer: "difficult", hint: "కష్టం" },
          { text: "My _____ helps me with English.", answer: "mother", hint: "తల్లి (or: teacher, father)" }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Reading Passage 1",
    titleTel: "చదవడం – Passage 1",
    goal: "Read a short passage and answer questions.",
    goalTel: "చిన్న passage చదివి questions కు answer ఇవ్వండి",
    exercises: [
      {
        type: "passage",
        instruction: "Read the passage 2 times. First slowly. Then again. Underline words you don't know.",
        instructionTel: "passage 2 సార్లు చదవండి. మొదట slowly. మళ్ళీ. teliyani words underline చేయండి.",
        title: "A Day in Rani's Life",
        text: "Rani is a student in Class 8. She wakes up at 6 o'clock every morning. First, she brushes her teeth and takes a bath. She eats idli and chutney for breakfast. At 7:30, she goes to school with her brother. Rani loves English but finds it difficult. She reads her textbook every day. Her mother helps her practice at home. Rani wants to write well in English. She knows that practice will help her improve.",
        questions: [
          {
            q: "What class is Rani in?",
            qTel: "Rani ఏ class లో ఉంది?",
            type: "mcq",
            options: ["Class 6", "Class 7", "Class 8", "Class 9"],
            answer: "Class 8"
          },
          {
            q: "What does Rani eat for breakfast?",
            qTel: "Rani breakfast లో ఏమి తింటుంది?",
            type: "mcq",
            options: ["Rice and dal", "Idli and chutney", "Bread and jam", "Dosa"],
            answer: "Idli and chutney"
          },
          {
            q: "Who helps Rani practice English at home?",
            qTel: "home లో Rani కి English practice లో ఎవరు help చేస్తారు?",
            type: "short",
            answer: "her mother"
          },
          {
            q: "Why does Rani read her textbook every day?",
            qTel: "Rani ఎందుకు textbook every day చదువుతుంది?",
            type: "short",
            answer: "to learn english / to improve / because english is difficult"
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Reading Passage 2",
    titleTel: "చదవడం – Passage 2",
    goal: "Answer different types of questions from a passage.",
    goalTel: "passage నుండి వివిధ రకాల questions answer చేయండి",
    exercises: [
      {
        type: "passage",
        instruction: "Read carefully. For each question, find the answer IN the passage.",
        instructionTel: "జాగ్రత్తగా చదవండి. ప్రతి question answer passage లోనే ఉంటుంది.",
        title: "The School Library",
        text: "Our school has a big library. It is open from 9 AM to 4 PM. Students can borrow two books at a time. They must return the books within one week. The librarian, Mr. Rao, is very helpful. He shows students where to find books. Many students visit the library during lunch break. Reading books helps us learn new words. The library is quiet, so it is a good place to study.",
        questions: [
          {
            q: "When is the library open?",
            qTel: "library ఎప్పుడు open ఉంటుంది?",
            type: "mcq",
            options: ["8 AM to 3 PM", "9 AM to 4 PM", "10 AM to 5 PM", "All day"],
            answer: "9 AM to 4 PM"
          },
          {
            q: "How many books can a student borrow?",
            qTel: "student ఎన్ని books borrow చేయగలరు?",
            type: "mcq",
            options: ["One", "Two", "Three", "Five"],
            answer: "Two"
          },
          {
            q: "Who is the librarian?",
            qTel: "librarian ఎవరు?",
            type: "short",
            answer: "mr. rao"
          },
          {
            q: "Why is the library a good place to study?",
            qTel: "library study చేయడానికి good place ఎందుకు?",
            type: "short",
            answer: "because it is quiet"
          }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Understanding Questions",
    titleTel: "Questions అర్థం చేసుకోవడం",
    goal: "Learn what exam questions are asking.",
    goalTel: "exam questions ఏమి అడుగుతున్నాయో నేర్చుకోండి",
    exercises: [
      {
        type: "info",
        instruction: "These question words appear in every exam. Learn them!",
        instructionTel: "ఈ question words ప్రతి exam లో వస్తాయి. నేర్చుకోండి!",
        content: `
          <div class="word-grid">
            <div class="word-card"><div class="word-en">What</div><div class="word-tel">ఏమి / ఏది</div><div class="word-example">What did you eat?</div></div>
            <div class="word-card"><div class="word-en">Who</div><div class="word-tel">ఎవరు</div><div class="word-example">Who is your teacher?</div></div>
            <div class="word-card"><div class="word-en">When</div><div class="word-tel">ఎప్పుడు</div><div class="word-example">When do you wake up?</div></div>
            <div class="word-card"><div class="word-en">Where</div><div class="word-tel">ఎక్కడ</div><div class="word-example">Where is your school?</div></div>
            <div class="word-card"><div class="word-en">Why</div><div class="word-tel">ఎందుకు</div><div class="word-example">Why do you study English?</div></div>
            <div class="word-card"><div class="word-en">How</div><div class="word-tel">ఎలా</div><div class="word-example">How do you go to school?</div></div>
          </div>
        `
      },
      {
        type: "match",
        instruction: "Match the question word to its Telugu meaning.",
        instructionTel: "question word ను Telugu అర్థానికి match చేయండి.",
        pairs: [
          { en: "What", tel: "ఏమి / ఏది" },
          { en: "Who", tel: "ఎవరు" },
          { en: "When", tel: "ఎప్పుడు" },
          { en: "Where", tel: "ఎక్కడ" },
          { en: "Why", tel: "ఎందుకు" },
          { en: "How", tel: "ఎలా" }
        ]
      },
      {
        type: "fill",
        instruction: "Fill in the correct question word.",
        instructionTel: "correct question word fill చేయండి.",
        items: [
          { text: "_____ is your name?", answer: "What", hint: "పేరు = what" },
          { text: "_____ do you go to school?", answer: "When", hint: "time అడుగుతున్నారు" },
          { text: "_____ helps you with homework?", answer: "Who", hint: "వ్యక్తి అడుగుతున్నారు" },
          { text: "_____ do you live?", answer: "Where", hint: "place అడుగుతున్నారు" },
          { text: "_____ do you study English?", answer: "Why", hint: "reason అడుగుతున్నారు" },
          { text: "_____ do you reach school?", answer: "How", hint: "method అడుగుతున్నారు" }
        ]
      }
    ]
  },
  {
    id: 9,
    title: "Write a Paragraph – My Day",
    titleTel: "Paragraph రాయండి – నా రోజు",
    goal: "Write a full paragraph (6-8 sentences) about your day.",
    goalTel: "మీ day గురించి 6-8 sentences paragraph రాయండి",
    exercises: [
      {
        type: "info",
        instruction: "A paragraph = many sentences about ONE topic. Use this order:",
        instructionTel: "Paragraph = ఒక topic గురించి అనేక sentences. ఈ order use చేయండి:",
        content: `
          <ol style="margin-left:1.2rem; line-height:2">
            <li><strong>Morning</strong> – wake up, breakfast (ఉదయం)</li>
            <li><strong>School</strong> – subjects, friends (school)</li>
            <li><strong>Evening</strong> – play, homework (సాయంత్రం)</li>
            <li><strong>Night</strong> – dinner, sleep (రాత్రి)</li>
          </ol>
          <p style="margin-top:0.75rem">Use linking words: <strong>First, Then, After that, Finally</strong></p>
          <p class="tel" style="color:var(--telugu)">ముందుగా, తర్వాత, అది అయిన తర్వాత, చివరగా</p>
        `
      },
      {
        type: "write",
        instruction: "Write a paragraph about YOUR day (morning to night). Aim for 6-8 sentences. Minimum 40 words.",
        instructionTel: "మీ day గురించి paragraph రాయండి (morning to night). 6-8 sentences. కనీసం 40 words.",
        starters: [
          "First, I wake up at ...",
          "Then, I ...",
          "At school, I ...",
          "In the evening, I ...",
          "After that, I do my homework.",
          "Finally, I ... and go to sleep."
        ],
        minWords: 40,
        sample: "First, I wake up at 6 o'clock. Then, I brush my teeth and eat breakfast. At school, I study Maths, Science, and English. In the evening, I play with my friends. After that, I do my homework. Finally, I eat dinner and go to sleep at 9 PM."
      }
    ]
  },
  {
    id: 10,
    title: "Final Practice – Passage + Paragraph",
    titleTel: "Final Practice",
    goal: "Read, answer questions, and write – like a real exam.",
    goalTel: "exam లాగా – చదవండి, answer ఇవ్వండి, రాయండి",
    exercises: [
      {
        type: "passage",
        instruction: "This is your final reading test. Take your time!",
        instructionTel: "ఇది final reading test. time తీసుకోండి!",
        title: "Helping at Home",
        text: "Kavya is thirteen years old. She lives with her parents and younger brother in Hyderabad. Every day after school, Kavya helps her mother in the kitchen. She cuts vegetables and sets the table for dinner. Her father teaches her English in the evening. Kavya writes five sentences in English every night. At first, it was very hard. Now, she can write a small paragraph. Kavya feels proud when she reads her own writing. She tells her friends that practice is the key to learning.",
        questions: [
          {
            q: "How old is Kavya?",
            qTel: "Kavya వయసు ఎంత?",
            type: "mcq",
            options: ["Eleven", "Twelve", "Thirteen", "Fourteen"],
            answer: "Thirteen"
          },
          {
            q: "What does Kavya do in the kitchen?",
            qTel: "kitchen లో Kavya ఏమి చేస్తుంది?",
            type: "short",
            answer: "cuts vegetables and sets the table"
          },
          {
            q: "How many sentences does Kavya write every night?",
            qTel: "prati night Kavya ఎన్ని sentences రాస్తుంది?",
            type: "short",
            answer: "five"
          },
          {
            q: "What is the key to learning, according to Kavya?",
            qTel: "Kavya చెప్పిన learning key ఏమిటి?",
            type: "short",
            answer: "practice"
          }
        ]
      },
      {
        type: "write",
        instruction: "Final writing task: Write about 'How I Help at Home' – 6-8 sentences, at least 50 words.",
        instructionTel: "Final writing: 'How I Help at Home' గురించి 6-8 sentences, కనీసం 50 words.",
        starters: [
          "At home, I help my ...",
          "Every day, I ...",
          "I also ...",
          "My family ...",
          "I feel ... when I help.",
          "Helping at home is ..."
        ],
        minWords: 50,
        sample: "At home, I help my mother in the kitchen. Every day, I clean my room and arrange my books. I also help my younger brother with his homework. My family works together. I feel happy when I help at home. Helping at home is a good habit."
      }
    ]
  },
  {
    id: 11,
    title: "Poorvi Ch.1 – Key Words",
    titleTel: "Poorvi Unit 1 – The Wit that Won Hearts – పదాలు",
    goal: "Learn important words from Chapter 1 before reading the lesson.",
    goalTel: "Chapter 1 చదవడానికి ముందు important words నేర్చుకోండి",
    poorvi: { unit: 1, chapter: 1, name: "The Wit that Won Hearts", currentSchool: true },
    exercises: [
      {
        type: "words",
        instruction: "Click 🔊 to hear each word. Read aloud 2 times. Then read the Telugu meaning.",
        instructionTel: "🔊 click చేసి word వినండి. 2 సార్లు loud గా చదవండి. Telugu meaning చదవండి.",
        words: [
          { en: "king", tel: "రాజు", ex: "Krishnadeva Raya was a wise king." },
          { en: "queen", tel: "రాణి", ex: "The queen was sad." },
          { en: "poem", tel: "కవిత", ex: "The king wrote a poem." },
          { en: "court", tel: "రాజ సభ / darbar", ex: "Tenali Rama came to the court." },
          { en: "palace", tel: "రాజభవనం", ex: "The palace was quiet." },
          { en: "quarrel", tel: "వివాదం", ex: "The king and queen had a quarrel." },
          { en: "yawn", tel: "ఆవలించడం", ex: "The queen yawned." },
          { en: "clever", tel: "చురుకైన / తెలివైన", ex: "Tenali Rama was clever." },
          { en: "seed", tel: "విత్తనం", ex: "He brought paddy seeds." },
          { en: "harvest", tel: "పంట / crop", ex: "The seeds will give a good harvest." },
          { en: "laugh", tel: "నవ్వడం", ex: "The court laughed." },
          { en: "apologise", tel: "క్షమాపణ చెప్పడం", ex: "The king apologised to the queen." },
          { en: "wisdom", tel: "తెలివి / జ్ఞానం", ex: "The story teaches wisdom." },
          { en: "wit", tel: "తెలివైన humor / చాతుక్యం", ex: "His wit solved the problem." },
          { en: "disrespect", tel: "అగౌరవం", ex: "Yawning was not disrespect." },
          { en: "resolve", tel: "పరిష్కరించడం", ex: "Tenali helped resolve the quarrel." },
          { en: "tradition", tel: "సంప్రదాయం", ex: "Poetry was a tradition in the court." },
          { en: "bond", tel: "బంధం / relationship", ex: "Their bond became strong again." }
        ]
      },
      {
        type: "match",
        instruction: "Match English words to Telugu. Do this alone — no help needed!",
        instructionTel: "English → Telugu match చేయండి. మీరే చేయండి!",
        pairs: [
          { en: "king", tel: "రాజు" },
          { en: "queen", tel: "రాణి" },
          { en: "yawn", tel: "ఆవలించడం" },
          { en: "clever", tel: "చురుకైన" },
          { en: "seed", tel: "విత్తనం" },
          { en: "quarrel", tel: "వివాదం" }
        ]
      }
    ]
  },
  {
    id: 12,
    title: "Poorvi Ch.1 – Understand Each Sentence",
    titleTel: "Chapter 1 – ప్రతి sentence అర్థం",
    goal: "Read sentence by sentence. Telugu helps you understand English.",
    goalTel: "ఒక్కొక్క sentence చదవండి. Telugu meaning చూసి English అర్థం చేసుకోండి",
    poorvi: { unit: 1, chapter: 1, name: "The Wit that Won Hearts", currentSchool: true },
    exercises: [
      {
        type: "readlines",
        instruction: "Read the English sentence. Click 🔊 to hear it. Then read the Telugu meaning. Go slowly — one line at a time.",
        instructionTel: "English sentence చదవండి. 🔊 click చేసి వినండి. Telugu meaning చదవండి. నెమ్మదిగా — ఒక్క line at a time.",
        lines: [
          { en: "King Krishnadeva Raya ruled the Vijayanagara Empire.", tel: "కృష్ణదేవరాయ రాజు విజయనగర సామ్రాజ్యాన్ని పాలించాడు." },
          { en: "His court had many clever poets.", tel: "అతని darbar లో చాలా తెలివైన కవులు ఉన్నారు." },
          { en: "Tenali Ramakrishna was the wittiest of them all.", tel: "తెనాలి రామకృష్ణ వాళ్ళలో అతి తెలివైన వాడు." },
          { en: "One day, the king wrote a beautiful poem.", tel: "ఒక రోజు, రాజు ఒక అందమైన కవిత రాశాడు." },
          { en: "He recited it to Queen Thirumalambal.", tel: "Athanu daanni rani Thirumalambal ki chadivadu." },
          { en: "The queen was tired and yawned.", tel: "Rani alisipoyi aavalinchindi." },
          { en: "The king felt insulted and stopped talking to her.", tel: "Raju apamanam feel ayyi, thanatho matladadam aapadu." },
          { en: "The queen asked Tenali Rama for help.", tel: "Rani Tenali Ramaki sahayam adigindi." },
          { en: "Tenali brought paddy seeds to the court.", tel: "Tenali vittaanaalu tho darbar ki vachadu." },
          { en: "He said the seeds would give triple harvest.", tel: "Vittaanaalu moodu retlu panta istayi ani cheppadu." },
          { en: "Everyone in the court laughed.", tel: "Darbar lo andaru navvukunnaru." },
          { en: "Tenali said yawning is as normal as breathing.", tel: "Aavalinchadam breath teeskovadam laa normal ani cheppadu." },
          { en: "The king understood his mistake.", tel: "Raju thana thappu ardham chesukunnadu." },
          { en: "He apologised to the queen.", tel: "Raju rani ki kshaminchadu." }
        ]
      }
    ]
  },
  {
    id: 13,
    title: "Poorvi Ch.1 – Passage Questions",
    titleTel: "Chapter 1 – Passage questions",
    goal: "Answer questions like in your textbook exam.",
    goalTel: "Textbook exam laaga questions ki answers ivvandi",
    poorvi: { unit: 1, chapter: 1, name: "The Wit that Won Hearts", currentSchool: true },
    exercises: [
      {
        type: "passage",
        instruction: "Read the passage 2 times. Use the speaker button if needed. Find answers IN the passage.",
        instructionTel: "Passage 2 sarlu chadavandi. Speaker button use cheyandi. Answers passage lo ne untayi.",
        title: "The Wit that Won Hearts (short version)",
        text: "King Krishnadeva Raya was a wise ruler of Vijayanagara. His court poet Tenali Ramakrishna was famous for his wit. One day, the king wrote a poem and read it to Queen Thirumalambal. The tired queen yawned. The angry king stopped talking to her. The queen asked Tenali for help. Tenali came to court with paddy seeds. He said they would give triple harvest. The court laughed. Then Tenali explained that yawning while sowing seeds would scatter them. He said yawning is as normal as breathing. The king realised his mistake, apologised to the queen, and peace returned to the palace.",
        questions: [
          { q: "Who was the king in this story?", qTel: "E story lo raju evaru?", type: "mcq", options: ["Akbar", "Krishnadeva Raya", "Ashoka", "Shivaji"], answer: "Krishnadeva Raya" },
          { q: "Why did the king stop talking to the queen?", qTel: "Raju enduku rani tho matladadam aapadu?", type: "mcq", options: ["She was sick", "She yawned during his poem", "She left the palace", "She was angry"], answer: "She yawned during his poem" },
          { q: "What did Tenali bring to the court?", qTel: "Tenali darbar ki em tecchadu?", type: "short", answer: "paddy seeds" },
          { q: "Who asked Tenali for help?", qTel: "Tenali ni evaru sahayam adigaru?", type: "short", answer: "queen" },
          { q: "What lesson does the story teach?", qTel: "Story em nerpinchutundi?", type: "short", answer: "yawning is normal / don't get angry easily / wit solves problems" }
        ]
      }
    ]
  },
  {
    id: 14,
    title: "Poorvi Ch.1 – Write Sentences",
    titleTel: "Chapter 1 – Sentences raayandi",
    goal: "Write your own sentences about the story — step by step.",
    goalTel: "Story gurinchi mee sentences raayandi — step by step",
    poorvi: { unit: 1, chapter: 1, name: "The Wit that Won Hearts", currentSchool: true },
    exercises: [
      {
        type: "copywrite",
        instruction: "Step 1: Copy the sentence exactly. Step 2: Change ONE word (shown below). This teaches you to write!",
        instructionTel: "Step 1: Sentence copy cheyandi. Step 2: Oka word maarchandi. Idi meeku raayadam nerpinchutundi!",
        items: [
          { base: "The king wrote a poem.", hint: "Change 'poem' to 'story'", sample: "The king wrote a story." },
          { base: "The queen was tired.", hint: "Change 'tired' to 'sad'", sample: "The queen was sad." },
          { base: "Tenali Rama was clever.", hint: "Change 'clever' to 'funny'", sample: "Tenali Rama was funny." },
          { base: "The court laughed.", hint: "Change 'laughed' to 'clapped'", sample: "The court clapped." },
          { base: "The king apologised to the queen.", hint: "Change 'apologised' to 'spoke'", sample: "The king spoke to the queen." }
        ]
      },
      {
        type: "write",
        instruction: "Now write 5 sentences about the story. Use these starters. Write alone — try first!",
        instructionTel: "Ippudu story gurinchi 5 sentences raayandi. Starters use cheyandi. Mee thoti try cheyandi!",
        starters: ["The king was ...", "The queen ...", "Tenali Rama ...", "The problem was ...", "At the end, ..."],
        minWords: 25,
        sample: "The king was wise but got angry easily. The queen yawned because she was tired. Tenali Rama used his wit to help. The problem was a small misunderstanding. At the end, the king apologised and everyone was happy."
      }
    ]
  }
];