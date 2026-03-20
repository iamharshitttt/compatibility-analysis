const CHATBOT_DATA = {
  commandGroups: [
    {
      title: "Result words",
      description: "Use these to ask about the main result and score.",
      commands: [
        "help", "commands", "summary", "overview", "result", "score", "percentage",
        "compatibility", "match", "rating", "total", "how compatible", "overall score",
        "final result", "compatibility result", "how good is this match"
      ]
    },
    {
      title: "Strength words",
      description: "Use these to ask what is going well or not going well.",
      commands: [
        "strongest", "best", "strength", "strengths", "top strengths", "good points",
        "weakest", "worst", "weak", "weak points", "growth areas", "problem areas",
        "low points", "red flags", "what is strongest", "what is weakest"
      ]
    },
    {
      title: "Advice words",
      description: "Use these for practical guidance.",
      commands: [
        "advice", "tips", "guidance", "recommendation", "what should we do",
        "how to improve", "improve relationship", "relationship advice", "next steps",
        "support", "fix issues", "make it better", "practical tips"
      ]
    },
    {
      title: "Topic words",
      description: "Use these for focused advice on one area.",
      commands: [
        "communication", "talking", "conversation", "arguments", "conflict",
        "emotions", "feelings", "emotional connection", "romance", "intimacy",
        "physical connection", "chemistry", "finance", "money", "career", "future",
        "family", "children", "marriage", "trust", "loyalty", "friendship"
      ]
    },
    {
      title: "Koota words",
      description: "Ask directly about any of the 8 kootas.",
      commands: [
        "varna", "vashya", "tara", "yoni", "graha maitri", "gana", "bhakoot", "nadi",
        "varna score", "vashya score", "tara score", "yoni score",
        "graha maitri score", "gana score", "bhakoot score", "nadi score"
      ]
    },
    {
      title: "App words",
      description: "Use these to understand the app itself.",
      commands: [
        "how to use", "what can i ask", "what words can i use", "show commands",
        "show words", "examples", "sample questions", "clear chat", "reset chat"
      ]
    }
  ],
  intents: [
    {
      name: "help",
      triggers: [
        "help", "commands", "show commands", "what can i ask", "what can i say",
        "what words can i use", "words", "word list", "supported commands",
        "show words", "examples", "example questions", "sample questions", "guide"
      ]
    },
    {
      name: "usage",
      triggers: [
        "how to use", "how does this work", "how do i use this", "what do i do",
        "steps", "instructions", "how to start", "how to run"
      ]
    },
    {
      name: "summary",
      triggers: [
        "summary", "overview", "result", "match result", "compatibility result",
        "overall", "overall result", "tell me about this match", "final result"
      ]
    },
    {
      name: "score",
      triggers: [
        "score", "percentage", "total", "rating", "compatibility score", "overall score",
        "how compatible", "how much compatible", "what is the score", "how good is this match"
      ]
    },
    {
      name: "strongest",
      triggers: [
        "strongest", "best", "strength", "strengths", "top strengths", "strong points",
        "good points", "what is strongest", "where are we strong", "best areas"
      ]
    },
    {
      name: "weakest",
      triggers: [
        "weakest", "worst", "weak", "weak points", "growth areas", "problem areas",
        "low points", "red flags", "what is weakest", "where are we weak", "bad areas"
      ]
    },
    {
      name: "advice",
      triggers: [
        "advice", "tips", "guidance", "recommendation", "recommendations",
        "what should we do", "how to improve", "improve relationship",
        "relationship advice", "next steps", "make it better", "practical tips"
      ]
    },
    {
      name: "communication",
      triggers: [
        "communication", "talking", "conversation", "conversations", "speak",
        "understanding", "mindset", "mental connection", "communication advice"
      ]
    },
    {
      name: "conflict",
      triggers: [
        "arguments", "fight", "fights", "conflict", "conflicts", "disagreement",
        "disagreements", "quarrel", "quarrels", "anger", "temper"
      ]
    },
    {
      name: "emotions",
      triggers: [
        "emotion", "emotions", "feelings", "emotional", "emotional connection",
        "care", "comfort", "support", "heart"
      ]
    },
    {
      name: "intimacy",
      triggers: [
        "intimacy", "physical", "romance", "romantic", "chemistry", "passion",
        "affection", "closeness", "bonding", "yoni"
      ]
    },
    {
      name: "finance",
      triggers: [
        "finance", "money", "financial", "wealth", "career", "stability", "future money",
        "budget", "spending", "saving", "resources"
      ]
    },
    {
      name: "family",
      triggers: [
        "family", "children", "child", "marriage", "married life", "home",
        "future", "long term", "settled life", "family life"
      ]
    },
    {
      name: "trust",
      triggers: [
        "trust", "loyalty", "honesty", "faith", "dependability", "reliability"
      ]
    },
    {
      name: "friendship",
      triggers: [
        "friendship", "friend", "companionship", "supportive bond", "friendly"
      ]
    },
    {
      name: "clear_chat",
      triggers: [
        "clear chat", "reset chat", "delete chat", "remove chat", "start over"
      ]
    }
  ],
  kootaHelp: {
    varna: {
      focus: "values, spiritual outlook, and ego balance",
      strengthTip: "Shared respect and maturity can make this area feel calm and steady.",
      weakTip: "When this is low, avoid trying to win every disagreement. Focus on respect first."
    },
    vashya: {
      focus: "attraction, influence, and push-pull dynamics",
      strengthTip: "This usually supports chemistry and natural pull toward each other.",
      weakTip: "When this is low, create space for choice instead of control."
    },
    tara: {
      focus: "timing, rhythm, and general harmony",
      strengthTip: "A higher score often reflects smoother flow and day-to-day support.",
      weakTip: "When this is weak, consistency matters more than intensity."
    },
    yoni: {
      focus: "intimacy, comfort, and physical bonding",
      strengthTip: "This can help affection feel natural and reassuring.",
      weakTip: "Go slower, communicate clearly, and avoid assumptions around closeness."
    },
    "graha maitri": {
      focus: "mindset, friendship, and intellectual compatibility",
      strengthTip: "This often helps conversation, planning, and emotional understanding.",
      weakTip: "Clarify intentions and repeat back what you heard before reacting."
    },
    gana: {
      focus: "temperament, personality style, and conflict energy",
      strengthTip: "This can make habits and reactions easier to understand.",
      weakTip: "When this is low, create fair conflict rules before tension builds."
    },
    bhakoot: {
      focus: "emotional alignment, shared direction, and practical flow",
      strengthTip: "This usually supports long-term steadiness and a feeling of moving together.",
      weakTip: "Discuss money, goals, and emotional expectations early and honestly."
    },
    nadi: {
      focus: "deep harmony, wellbeing, and long-range compatibility",
      strengthTip: "A stronger score here often adds a feeling of natural fit.",
      weakTip: "When this is weak, be patient and build trust through routine care."
    }
  },
  noResultMessage: "Run the compatibility analysis first, then I can answer questions about the score, strongest areas, weak areas, topics like communication or finance, and each koota.",
  fallbackPrompts: [
    "Try words like score, summary, strongest, weakest, advice, communication, finance, trust, family, or a koota name like nadi.",
    "You can open the word bank below the chat and tap any example phrase to use it.",
    "Ask with natural phrases like 'how compatible are they', 'what are the weak points', or 'tell me about bhakoot'."
  ]
};

