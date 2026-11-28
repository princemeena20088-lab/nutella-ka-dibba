import { GateQuestion, MemorySlot, ScrapbookContent, StoredSong } from '../types/scrapbook';

export const DEFAULT_UPLOADED_SONG: StoredSong = {
  dataUrl:
    './assets/aistudio/Jasleen_Royal_-_Inaam__Video__ft._Badshah___Ansh_Chahal___Dil_Ye_Kurban_Mera__wxNEAPa_BMg__eb93a3a0.mp3',
  fileName: 'Jasleen Royal - Inaam (Dil Ye Kurban Mera) ft. Badshah.mp3',
};

export const GATE_QUESTIONS: GateQuestion[] = [
  {
    id: 'gate-1',
    numberLabel: 'QUESTION 01 🎀',
    question: "What is Priyansh's favourite colour?",
    options: ['Pink', 'Red', 'Blue', 'Black'],
    correctIndex: 2,
    correctMessage: 'YAYYYYY!! Blue 💙 Just like calm skies when I am with you!',
    wrongMessage: 'Aww close, baby! Try another colour! 🎀',
  },
  {
    id: 'gate-2',
    numberLabel: 'QUESTION 02 🧸',
    question: "What is Priyansh's favourite animal?",
    options: ['Puppy 🐶', 'Meow 🐱', 'Bunny 🐰', 'Panda 🐼'],
    correctIndex: 1,
    correctMessage: 'Meow 🐱!! You know me too well, cutieee!!',
    wrongMessage: 'Hehe nope, try again my sweet baby! 🧸',
  },
  {
    id: 'gate-3',
    numberLabel: 'QUESTION 03 💗',
    question: "What is Priyansh's most favourite thing in life?",
    options: ['Sleeping 😴', 'Video Games 🎮', 'Ishika ❤️', 'Late Night Drives 🌙'],
    correctIndex: 2,
    correctMessage: 'ALWAYS YOU, ISHIKA ❤️ You are my whole entire life!',
    wrongMessage: 'Nooo baby, nothing beats YOU!! Try again! 💗',
  },
  {
    id: 'gate-4',
    numberLabel: 'QUESTION 04 💍',
    question: "What is the name of Priyansh's future wife?",
    options: ['Aanya', 'Ishika 💗', 'Riya', 'Kavya'],
    correctIndex: 1,
    correctMessage: 'MRS. PRIYANSH — ISHIKA 💗 Forever & always!! 💍',
    wrongMessage: 'Excuse me?? There is only ONE future Mrs. Priyansh! Try again! 😭💍',
  },
  {
    id: 'gate-5',
    numberLabel: 'QUESTION 05 📅',
    question: 'In which month and year do Priyansh and Ishika dream of getting married?',
    options: ['December 2030', 'February 2034', 'October 2036 💍', 'November 2038'],
    correctIndex: 2,
    correctMessage: 'OCTOBER 2036 💍 A whole decade to our forever!!',
    wrongMessage: 'Not that date, cutie! Remember our decade dream! 📅💗',
  },
  {
    id: 'gate-6',
    numberLabel: 'QUESTION 06 😘',
    question: 'What does Priyansh want the most?',
    options: ['A. Kisses 💋', 'B. Hugs 🫂', 'C. Cuddles 🧸', 'D. EVERYTHING ❤️'],
    correctIndex: 3,
    correctMessage: `OMGGGGG!! YOU KNOW ME SO WELL!! 😭💗

YESSS, I WANT EVERYTHING FROM YOUUU!!

ALL THE KISSES, ALL THE HUGS, ALL THE CUDDLES AND ALL YOUR LOVE!!

MWAAAAAAAAH MY CUTIEEE!! 💋🧸🎀`,
    wrongMessage: `HEHEHE, THAT'S NOT ALL, MY BABY!! 😭🎀

THINK A LITTLE MORE!!`,
  },
];

export const DEFAULT_CONTENT: ScrapbookContent = {
  siteTitle: 'A DECADE TO FOREVER ♡',
  coupleNames: 'PRIYANSH & ISHIKA',

  welcomeHeading: 'A LITTLE WORLD, MADE JUST FOR YOU ♡',
  welcomeText: `Hiiii, MY PRETTIEST GIRL!! 🥹🎀💗

Welcome to your own little world, my baby!

Soooo... I made another website for you. 😭💌

I know I've made a few before, BUT HOW CAN I EVER GET TIRED OF MAKING THINGS FOR MY FAVOURITE HUMAN?

This little website is filled with love, memories, cute surprises, silly games and lots of tiny pieces of my heart.

So, my future wifey, get comfy and enjoy every little thing.

THIS WHOLE LITTLE WORLD BELONGS TO YOU. 🎀`,
  welcomeButton: "LET'S BEGIN, MY LOVE 💗",

  beginningDate: '13 OCTOBER 2026',
  beginningTime: '2:58 PM',
  beginningHeading: 'THE DAY I CHOSE YOU ♡',
  beginningText: `This is when I proposed to you.

A moment I'll never stop cherishing, because it gave me something so precious — YOU.

For me, 2:58 PM became a forever-special memory.

From that one little moment to dreaming about an entire lifetime together.

I want a partner, a best friend, a home, a family and someone to grow old with.

AND I WANT ALL OF THAT WITH YOU, ISHIKA. 💗

MY GIRL. MY LOVE. MY FUTURE WIFE. 🧿`,

  memoriesHeading: 'LITTLE MOMENTS, BIG MEMORIES 📸💗',
  memoriesSubtext:
    'Five quiet Polaroid slots holding our favourite moments together — click any frame to view or swap a photo.',

  justMeHeading: 'JUST ME BEING ME 🥹🧸',
  justMeText: `Ishika, vese hu toh mai chipku hi, jo kabhi ni chutne vala. 😭🧸

Abb rehna toh hamesa meko aapke sath hi hai. 🥺❤️

I LOVEEE YOUUU SO MUCHHHH!! Mwaaaaaahhh!! 💋💋

Mera cutu sa bacchaaa!! 🫠🎀

Dekhna ek din ghr me Nutella ke dibbe pade honge. 😭🍫

Mwaaaaaahhh!! 😘💗`,

  cutieCards: [
    {
      id: 'happiness',
      emoji: '🥹',
      title: 'MY HAPPINESS',
      subtitle: 'You make my ordinary days extraordinary.',
      secretNote: 'Just hearing your voice turns a dull afternoon into my favourite memory of the week. 💗',
    },
    {
      id: 'baby',
      emoji: '🧸',
      title: 'MY BABY',
      subtitle: 'My precious little cutie, always.',
      secretNote: 'No matter how grown-up we get, you will always be my tiny baby I want to spoil endlessly. 🎀',
    },
    {
      id: 'future-wife',
      emoji: '💍',
      title: 'MY FUTURE WIFE',
      subtitle: 'The woman I want to grow old with.',
      secretNote: 'Every big plan in my head has you standing right next to me, smiling like that. 🧿',
    },
    {
      id: 'forever',
      emoji: '🧿',
      title: 'MY FOREVER',
      subtitle: 'One heart, one dream, one lifetime.',
      secretNote: 'Nazar na lage hamari chhoti si duniya ko. Always you, always us. ❤️',
    },
    {
      id: 'pretty-girl',
      emoji: '😘',
      title: 'MY PRETTY GIRL',
      subtitle: 'You deserve all the happiness in the world.',
      secretNote: 'Even when you have messy hair and sleepy eyes, you are still the prettiest girl alive to me. 🥹',
    },
    {
      id: 'everything',
      emoji: '🫠',
      title: 'MY EVERYTHING',
      subtitle: 'You have such a special place in my life.',
      secretNote: 'If I could pick one safe place on Earth, it would just be wherever you are sitting next to me. 💗',
    },
  ],

  triviaQuestions: [
    {
      id: 'q1',
      question: 'At what exact minute did our forever start on 13 October 2026?',
      options: ['11:11 AM', '2:58 PM', '6:30 PM', '9:15 PM'],
      correctIndex: 1,
      reaction: 'Yessss!! 2:58 PM is permanently engraved in my heart. 🥹💗',
    },
    {
      id: 'q2',
      question: 'According to me, what jars will definitely be stacked in our future home?',
      options: ['Peanut Butter', 'Nutella ke dibbe 🍫', 'Pickles', 'Coffee Beans'],
      correctIndex: 1,
      reaction: 'Obviously!! Ek din poora shelf sirf Nutella ke dibbon se bhara hoga. 😭🍫',
    },
    {
      id: 'q3',
      question: 'Which month & year are we dreaming of for our big wedding milestone?',
      options: ['December 2030', 'February 2033', 'October 2036 💍', 'January 2040'],
      correctIndex: 2,
      reaction: 'OCTOBER 2036 — a full decade from the day I chose you! 💍🧿',
    },
    {
      id: 'q4',
      question: 'Who is officially the chipku boy who is never letting you go?',
      options: ['Some random guy', 'Priyansh, your future hubby 🧸', 'Nobody', 'Santa Claus'],
      correctIndex: 1,
      reaction: 'Hamesha aapke saath rehna hai, koi option hi nahi hai! 🥺❤️',
    },
  ],

  datePuzzleTiles: [
    { id: 't1', label: '13', sublabel: 'Day', correctOrder: 0 },
    { id: 't2', label: 'OCTOBER', sublabel: 'Month', correctOrder: 1 },
    { id: 't3', label: '2026', sublabel: 'Beginning Year', correctOrder: 2 },
    { id: 't4', label: '2:58 PM', sublabel: 'The Exact Moment', correctOrder: 3 },
    { id: 't5', label: 'OCTOBER 2036', sublabel: 'Our Dream Wedding', correctOrder: 4 },
  ],

  secretWords: [
    {
      id: 'w1',
      word: 'NUTELLA',
      hint: 'Sweet chocolate spread I promised will fill our future home 🍫',
      sweetNote: 'Ek din sach me poori almari me Nutella hoga, promise!! 😭🍫💗',
    },
    {
      id: 'w2',
      word: 'ISHIKA',
      hint: 'The prettiest girl & my whole entire world 🎀',
      sweetNote: 'My favourite name to say, type, and smile about every single day. 🥹💗',
    },
    {
      id: 'w3',
      word: 'FOREVER',
      hint: 'How long I plan on staying your chipku boy ♾️',
      sweetNote: 'Not a phase, not a season — literally forever with you. 🧿❤️',
    },
  ],

  rewardText: `Baby, this card comes with unlimited everything, but there's one condition...

YOU HAVE TO KEEP BEING MY CUTU SA BABACHA!! 😭🎀💗

I LOVEEE YOUUU SO MUCHHH!! MWAAAAAAH!! 💋`,

  futureBadge: 'RESERVED FOR MY FUTURE WIFE. 💍',
  futureMonthYear: 'OCTOBER 2036',
  futureText: `YESSS, MY LOVE. I'M TALKING ABOUT OUR WEDDING!! 😭💗

I don't see you as just someone I love today.

I see you as the woman I want beside me throughout my entire life.

I see us building our own little home, making silly memories, celebrating special days, laughing together and choosing each other every single day.

And one day, I want to look at you and proudly call you MY WIFE. 💍

OCTOBER 2036.

I'M NOT JUST DREAMING ABOUT A WEDDING.
I'M DREAMING ABOUT A LIFETIME WITH YOU. 🧿❤️`,

  timeline: [
    {
      id: 'tl1',
      date: '13 OCTOBER 2026',
      title: 'OUR BEGINNING',
      emoji: '❤️',
      note: '2:58 PM — The afternoon I asked for your hand and my heart found its home.',
    },
    {
      id: 'tl2',
      date: 'OCTOBER 2036',
      title: 'OUR DREAM WEDDING',
      emoji: '💍',
      note: 'A decade later — standing beside you, calling you my wife in front of everyone.',
    },
    {
      id: 'tl3',
      date: 'FOREVER',
      title: 'OUR STORY CONTINUES',
      emoji: '♾️',
      note: 'Morning chai, silly laughs, Nutella jars, and growing old hand in hand.',
    },
  ],

  openWhenLetters: [
    {
      id: 'miss-me',
      emoji: '🥺',
      prompt: 'Open when you miss me.',
      salutation: 'Hey my baby,',
      body: `If you're opening this right now, I probably miss you twice as much.

Close your eyes for three seconds and remember that I'm right there in your corner, thinking about your smile and waiting for our next call or hug. Distance or busy hours never stand a chance against how tightly my heart holds onto you.

Text me right now — I want to hear your voice. 💗`,
      signoff: 'Always yours, Priyansh 🧸',
    },
    {
      id: 'extra-love',
      emoji: '🧸',
      prompt: 'Open when you need extra love.',
      salutation: 'My sweetest cutu,',
      body: `Consider this envelope one giant, clingy, chipku bear hug from me to you.

You are so deeply loved — not just on your best days, not only when everything is easy, but in every single tiny mood, sleepy yawn, and dramatic moment. You are my favourite person on this entire planet, and I will never get tired of reminding you.

Sending you a hundred forehead kisses right now. 💋🎀`,
      signoff: 'Your biggest fan, Priyansh ❤️',
    },
    {
      id: 'sad',
      emoji: '😭',
      prompt: "Open when you're sad.",
      salutation: 'Kya hua mera bachaw? 🥺💗',
      body: `Jo hua, koi baat ni. Tention mat lo, mera pyara sa bacha. 🧸🎀

Please take a deep breath for me first. Whatever made your eyes water today doesn't get to stay for long — because I'm here. 🥺❤️

You don't have to pretend to be strong with me. Tell me every single thing that's bothering you, even if it feels small. I'll listen, I'll hold you, and I'll do something silly until you smile again. 😭💗

You are never alone in anything anymore. I've got you. 🫂💞

Mai hu naa mera bacha aapke sath. Don't worryyy. 🥺❤️

Mwaaaaaahhhhh!! 💋💋😘`,
      signoff: `Right beside you,\nPriyansh 🫂❤️`,
    },
    {
      id: 'angry',
      emoji: '😤',
      prompt: "Open when you're angry with me.",
      salutation: 'Okay wait my cutie,',
      body: `First of all: yes, I'm probably sorry, and yes, you look ridiculously cute even when you're mad at me (please don't hit me for saying that 😭).

Even when I mess up or annoy you, loving you is the one thing I'll never stop doing. Let me hear you out, fix whatever I broke, and bribe you with chocolate or Nutella until that little frown turns back into your prettiest smile.

Please forgive your slightly dumb chipku boy? 🥺🍫`,
      signoff: 'Holding my ears, Priyansh 🙏💗',
    },
    {
      id: 'reassurance',
      emoji: '💗',
      prompt: 'Open when you need reassurance.',
      salutation: 'Listen to me carefully, Ishika,',
      body: `There is no confusion, no second thought, and no backup plan. It is YOU.

From 2:58 PM on 13 October 2026 to October 2036 and every ordinary Tuesday after that — I choose you. Not out of habit, not just for today, but with my whole heart and my whole future.

You are safe with me, you are enough just as you are, and you are my forever. 🧿❤️`,
      signoff: 'Completely yours, Priyansh 💍',
    },
    {
      id: 'wedding-day',
      emoji: '💍',
      prompt: 'Open on our wedding day.',
      salutation: 'To my bride, my Mrs. Priyansh,',
      body: `WE MADE IT, BABY!! 😭💍💗

Do you remember when I was just that boy staying up late coding cute little websites for you and dreaming about October 2036? Look at us now.

Today I get to hold your hand in front of the whole world and call you my wife. Thank you for trusting me with your heart, your dreams, and your whole life. Let's make our home the warmest, happiest place on earth.

I love you more than words could ever hold. 🥹❤️`,
      signoff: 'Your husband forever, Priyansh 💍',
    },
  ],

  songSectionTitle: 'OUR SONG 🎧💗',
  customSongTitle: 'Inaam (Dil Ye Kurban Mera)',
  customSongSubtitle: 'Jasleen Royal ft. Badshah — Our Special Song',

  finalLetterHeading: 'TO MY FUTURE WIFE, ISHIKA. 💗',
  finalLetterText: `My babyyyy,

If you're reading this, you've reached the end of our little website.

But honestly, I don't want our story to have an end.

I want it to keep growing, with new memories, new dreams and countless beautiful moments.

I want to become someone you can always feel safe talking to.

I want to see you happy, achieve your dreams, travel with you, annoy you, make you laugh and create our own little family someday.

And when October 2036 comes, I hope we'll look back at this website and remember the little boy who kept making websites just to make his girl smile. 😭💗

You aren't just a chapter in my life.

YOU ARE THE PERSON I WANT IN ALL MY CHAPTERS. 💍

I LOVE YOU SOOO MUCH, MY FUTURE WIFE. 💋

Forever yours,
PRIYANSH ❤️

P.S. You're still my little baby even when you become Mrs. Priyansh. 😭🧸🎀`,
};

export const DEFAULT_MEMORIES: MemorySlot[] = [
  {
    id: 1,
    imageDataUrl: './assets/aistudio/photo_5_2026-11-28_23-31-40_02b22950.jpg',
    caption: 'My favourite smile in the whole world ♡',
    dateLabel: 'Memory 01',
  },
  {
    id: 2,
    imageDataUrl: './assets/aistudio/photo_4_2026-11-28_23-31-40_10b80228.jpg',
    caption: 'Lipstick kisses & my cutie pie 💋🎀',
    dateLabel: 'Memory 02',
  },
  {
    id: 3,
    imageDataUrl: './assets/aistudio/photo_2_2026-11-28_23-31-40_f1d9a417.jpg',
    caption: 'Look at how softly you look at me 🥹💗',
    dateLabel: 'Memory 03',
  },
  {
    id: 4,
    imageDataUrl: './assets/aistudio/photo_3_2026-11-28_23-31-40_66bef366.jpg',
    caption: 'Matching yellow flowers just for us 🌼🧸',
    dateLabel: 'Memory 04',
  },
  {
    id: 5,
    imageDataUrl: './assets/aistudio/photo_6_2026-11-28_23-31-40_5d74e873.jpg',
    caption: 'Walking through life together, step by step 🧿',
    dateLabel: 'Memory 05',
  },
];
