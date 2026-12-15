/* =====================================================================
   💌  EDIT THIS FILE — it's the only one you need to change.
   ---------------------------------------------------------------------
   Rules to keep it working:
   • Keep text inside the quotes:  "like this"
   • If your text contains a double quote, write it as  \"  (or use ’ instead)
   • Every item in a list ends with a comma
   ===================================================================== */

const CONFIG = {

  // Her name (shown big on the welcome screen)
  herName: "Lani",

  // Your name (used to sign the letter)
  yourName: "Brenton",

  // The day you got together — format: YYYY-MM-DD
  // Used to count the days. You don't know the exact day, so it counts from May 1.
  startDate: "2025-05-01",

  // What she sees under "Our time together" (no exact day shown)
  startLabel: "since May 2025",

  // Small line under her name on the welcome screen
  welcomeSubtitle: "I made something just for you",

  // ---------------------------------------------------------------
  // REASONS I LOVE YOU — add 10 to 20 (or more!). One per line.
  // ---------------------------------------------------------------
  reasons: [
    "How amazing your Alfredo is.",
    "How much you love me, and all the little ways you show it.",
    "How silly you are when you’re comfortable around me.",
    "How funny you are without even trying.",
    "How unbelievably beautiful you are, even when you don’t think you are.",
    "Your smile, and how contagious it is.",
    "That one little dimple of yours that I adore.",
    "Every single inch of you.",
    "The way you take care of me and make me feel loved.",
    "The way you smell, especially when I’m holding you close.",
    "How much you love and care about your family.",
    "The sound of your laugh, especially when you can’t stop laughing.",
    "How beautiful you look first thing in the morning.",
    "The way it feels to fall asleep next to you.",
    "How we can make the most ordinary things fun just by being together.",
    "The little facial expressions you make without realizing it.",
    "How passionate you are about the things and people you care about.",
    "The feeling I get when you wrap your arms around me.",
    "How even doing absolutely nothing with you can be my favorite part of the day.",
    "How much I look forward to coming home to you.",
  ],

  // ---------------------------------------------------------------
  // OUR STORY — timeline (not shown in the app right now; kept here in case you want it back). "date" can be any text you like.
  // ---------------------------------------------------------------
  timeline: [
    {
      date: "The very beginning",
      title: "I saw you on Instagram",
      text: "“Dang, she looks good. I need to hit her up.” The best decision I ever made.",
    },
    {
      date: "May 2025",
      title: "Where it all started",
      text: "We started hanging out, and I haven’t wanted to stop since.",
    },
    {
      date: "My birthday",
      title: "Cake and a candle",
      text: "You brought me birthday cake with a candle, and that’s when I knew I was falling in love with you.",
    },
    {
      date: "Always",
      title: "Baskin-Robbins runs",
      text: "Our milkshake dates. I’d drive anywhere for one with you.",
    },
    {
      date: "Recently",
      title: "Johnson City",
      text: "Such a blast with you and your family. I loved every minute.",
    },
    {
      date: "Today",
      title: "Still falling for you",
      text: "And every day after this one, too.",
    },
  ],

  // ---------------------------------------------------------------
  // THE FILM (Chapter III) — photos from the "photos" folder, in order.
  // "focus" keeps faces in frame (left-right%, top-bottom%).
  // ---------------------------------------------------------------
  film: [
    { file: "img_0226.jpg", focus: "50% 28%", caption: "Pigeon Forge" },
    { file: "img_0230.jpg", focus: "50% 72%", caption: "Just us" },
    { file: "img_0574.jpg", focus: "55% 32%", caption: "Self-care nights" },
    { file: "img_0358.jpg", focus: "50% 40%", caption: "That smile" },
    { file: "img_4828.jpg", focus: "50% 45%", caption: "Lazy mornings" },
    { file: "img_2791.jpg", focus: "60% 40%", caption: "Summer nights" },
    { file: "img_0738.jpg", focus: "50% 45%", caption: "Anywhere with you" },
  ],

  // ---------------------------------------------------------------
  // PHOTOS — put your image files in the "photos" folder, then list
  // them here. The file name must match EXACTLY (including .jpg/.png
  // and capital letters). Caption is optional.
  // ---------------------------------------------------------------
  photos: [
    { file: "img_0226.jpg", caption: "Pigeon Forge road trip" },
    { file: "img_0574.jpg", caption: "Self-care night" },
    { file: "img_0230.jpg", caption: "Just us" },
    { file: "img_0405.jpg", caption: "My favorite chef" },
    { file: "img_0358.jpg", caption: "Sweet treats" },
    { file: "img_0474.jpg", caption: "Pancake date" },
    { file: "img_2187.jpg", caption: "Cuddle buddies" },
    { file: "img_2791.jpg", caption: "That smile" },
    { file: "img_0679.jpg", caption: "Pool days" },
    { file: "img_0339.jpg", caption: "Summer on the deck" },
    { file: "img_4828.jpg", caption: "Lazy mornings" },
    { file: "img_0738.jpg", caption: "I’d follow you anywhere" },
  ],

  // ---------------------------------------------------------------
  // THE LETTER — write as much as you want.
  // Each item in the list becomes its own paragraph.
  // ---------------------------------------------------------------
  // Our song: plays softly in the background once she taps the seal.
  // youtubeId is the part after "v=" in a YouTube link. Leave it "" for no music.
  song: { youtubeId: "d7FspsAHqfQ", volume: 22 },

  letterGreeting: "My love,",
  letter: [
    "I still remember seeing you on Instagram for the first time and thinking, “Dang, she looks good. I need to hit her up.” Little did I know that doing something as simple as reaching out to you would turn into one of the best things to ever happen to me. And now, here we are!",
    "I knew from the moment you brought me birthday cake and a candle that I was falling in love with you. It might have seemed like such a small gesture to you, but it meant more to me than you probably realized. As beautiful as you were on Instagram, one of the first things I fell in love with was your heart and how much you cared about me.",
    "I genuinely don’t know where I’d be without you. My life was a pretty big mess before you came along, and although I’m still a bit of a mess, you’ve helped me clean up more of it than you know. You’ve encouraged me to work on my anger, become more patient, grow closer to God, and become a better man. You’ve given me another reason to want to be better, not only for myself but for you and the future I hope we build together.",
    "I love all the little things that make us, us. Our milkshake runs, the nights we spend talking in bed until we should’ve been asleep hours ago, and the mornings when we just lie there talking instead of getting up. I love laughing with you over the dumbest things, being silly together, and making memories out of the most ordinary days. Those are the moments I never want to take for granted.",
    "As much as I love the memories we’ve already made, I’m even more excited about all the ones we haven’t made yet. I can’t wait to marry you, build us our forever home, start a family together, and see you become the mother of our children. I can’t wait for the holidays, the family traditions, the lazy Sunday mornings, and all the little moments that will make up our life together.",
    "I know life won’t always be perfect, and neither will we, but I hope we never stop growing, learning, laughing, and loving each other.",
    "If I could go back to the day I first saw you on Instagram, knowing everything I know now, I’d still reach out to you every single time.",
    "I love you more than you’ll ever know, Lani.",
  ],
  letterClosing: "Forever yours,",
};
