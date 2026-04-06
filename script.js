// ═══════════════════════════════════════════════════════════════
//  SCENARIO DATA
// ═══════════════════════════════════════════════════════════════

const SCENARIOS = {

  burnout: {
    name:          'The Burned Out High Achiever',
    subtitle:      'Academic + Identity Stress',
    description:   'Alex is a sophomore who used to attend every floor program and was super involved. Lately they\'ve stopped coming out of their room. They mention failing a midterm "as a joke" and say things like "I\'m just not cut out for this major." They\'ve been staying up until 4am gaming. Not in crisis — but clearly overwhelmed.',
    trainingGoals: [
      'Normalize stress conversations',
      'Recognize identity-based pressure (first-gen, athlete, scholarship student)',
      'Use curiosity, not diagnosis',
      'Refer early — not just in crisis',
    ],
    characterName: 'Alex',
    avatarLetter:  'A',
    opening: "Oh — hey. I was just about to head out, actually. What's up?",

    // Responses triggered by keywords in the user's message
    keywords: [
      {
        pattern:  /major|class|grade|exam|midterm|academic|school|study|failing/i,
        response: "I mean... I kind of bombed the last midterm. Not like, failed out, but bad enough that I started wondering if I'm actually supposed to be here. I laugh it off with my friends but it's been sitting in the back of my head.",
      },
      {
        pattern:  /sleep|tired|late|4am|gaming|game|night/i,
        response: "Yeah, I stay up way too late. Gaming mostly. It's the one time I can just... not think about everything I'm falling behind on.",
      },
      {
        pattern:  /involved|programs|events|floor|community|used to go/i,
        response: "I used to go to everything. I don't know, I just stopped feeling like it. It felt like everyone around me was handling college fine and I was just... not.",
      },
      {
        pattern:  /first.gen|first generation|scholarship|athlete|pressure|family|parents|expect/i,
        response: "I guess... my parents gave up a lot for me to be here. So when I'm not crushing it, it doesn't just feel like I'm failing — it feels like I'm letting everyone down, not just myself.",
      },
      {
        pattern:  /counseling|therapist|therapy|mental health|resources|help|support|talk to someone/i,
        response: "I didn't know you could just go without it being like a crisis situation. I always figured it was for people who were actually going through something serious.",
      },
      {
        pattern: /988|suicide hotline|crisis line|help line|hotline/i,
        response: "Wait, there's a hotline you can just call? I thought that was only if you were like... in danger of hurting yourself or something.",
      },
      {
        pattern: /checking|concern|worried|care|support|how are you/i,
        response: "I guess I appreciate that. I don't really talk about this stuff with people. I didn't want to complain since I chose to be here, but... it's been rough.",
      },
      {
        pattern: /feel|feeling|emotion|stress|cope|dealing/i,
        response: "I don't know. I just feel kind of... stuck. Like I'm putting in the effort but it's not really making a difference and I don't know if it's supposed to at this point or if this is just how college feels.",
      },
      {
        pattern:  /roommate|friend|talk to/i,
        response: "I haven't really talked to anyone about it. I don't want to be that person who's always complaining, you know? I feel like everyone else has it more together than I do.",
      },
      {
        pattern: /same day session|walk in|drop in|appointment|counselor availability/i,
        response: "Wait, you can just walk in? I thought you had to make an appointment and wait weeks to see someone.",
      },
      {
        pattern: /resources|Berry|on campus|where to go|who to talk to/i,
        response: "I didn't even know there were resources on campus. I thought counseling was just... off campus, private practice kind of thing.",
      },
      {
        pattern: /counseling center|call|contact|reach out/i,
        response: "I guess... maybe I could try calling the counseling center. I don't know if I want to go in person, but maybe just talking to someone on the phone would be a start.",
      },
      {
        pattern: /self care|coping strategies|manage stress|handle stress|selfcare|cope/i,
        response: "I haven't really found anything that works. I guess gaming is my main escape, but it's not really helping with the stress, just distracting me from it for a bit.",
      },
      {
        pattern: /hall programs|events|activities/i, 
        response: "I don't know if I want to go to hall programs right now. It just feels like everyone else is having fun and I'm not, and I don't want to be around that.",
      },
      {
        pattern: /let me know if you need anything|here for you|support|help/i,
        response: "Thanks, I guess. I don't really know what I need right now, but I appreciate you saying that. It's kind of nice to know someone would even say it, honestly.",
      },
      {
        pattern: /switch major|change major|different path/i,
        response: "I don't know if switching majors is the answer. I feel like I should be able to handle this if I just work hard enough, you know? But then again, maybe I'm just not cut out for this.",
      },
      {
        pattern: /academic advisor|talk to advisor|meet with advisor/i,
        response: "I haven't really thought about talking to my advisor. I guess I just assumed they were more for like, course selection and stuff, not... this kind of thing.",
      },
      {
        pattern: /academic advisor|meet with you|help you|changes of major| major changes/i,
        response: "t would be worth a try. I will reach out.",
      },
      {
        pattern: /talk with me|here to talk|need to talk/i,
        response: "Thank you. That means a lot.",
      },
      {
        pattern:  /feel|feeling|okay|alright|how are you|checking/i,
        response: "I'm fine, really. Just kind of tired. It's one of those weeks.",
      },
    ],

    // Used in order when no keyword matches (or keywords are exhausted)
    sequence: [
      "Haha, yeah. I'm fine. Just tired. It's midterm season.",
      "I mean, the last midterm didn't go great. But whatever — it's not like I was expecting an A.",
      "Maybe I'm just not cut out for this major. My roommate from freshman year switched out of pre-med and she seems so much less stressed now.",
      "I've been staying up really late. Like 3 or 4am. Gaming mostly. It's the only thing that actually turns my brain off for a bit.",
      "I guess... I don't know. I came in thinking I had it figured out and now I'm just like, what even is the point. Which I know sounds dramatic.",
      "I haven't really talked to anyone about it. It felt dumb to complain when I chose to be here.",
      "I didn't know there was stuff like that. I always figured counseling was for people going through something actually serious.",
      "Maybe. I'll think about it. ...Thanks for checking in, I guess.",
    ],

    takeaway: "With high achievers like Alex, the goal isn't to fix the problem — it's to open a door. If they leave feeling heard instead of judged, you've done your job.",
  },

  // ─────────────────────────────────────────────────────────────

  drinking: {
    name:          "It's Just College Drinking",
    subtitle:      'Alcohol + Risk Behavior',
    description:   'Jordan has shown up to 2 classes hungover, was written up once, and their roommate reports they\'re drinking alone some nights. They recently went through a breakup. Their go-to line is "It\'s fine. Everyone drinks." This is early-stage misuse — not yet a conduct crisis.',
    trainingGoals: [
      'Distinguish social drinking from coping drinking',
      'Focus on behavior and impact instead of morality or rules',
      'Ask directly but non-accusingly',
      'Know when to involve a supervisor',
    ],
    characterName: 'Jordan',
    avatarLetter:  'J',
    opening: "Hey! What's up?",

    keywords: [
      {
        pattern:  /write.up|conduct|policy|rule|violation|trouble|report/i,
        response: "That was one time. And it wasn't even that late. I think someone just had a problem with me specifically, honestly.",
      },
      {
        pattern:  /class|hungover|school|academic|grade|missing/i,
        response: "I've missed like two classes. That's not — that's nothing. I'm still keeping up with everything, I'm not failing anything.",
      },
      {
        pattern:  /alone|by yourself|roommate|weeknight|night|drinking by/i,
        response: "Sometimes I just don't feel like going out and being around a bunch of people. That doesn't mean anything.",
      },
      {
        pattern:  /breakup|relationship|ex|dating|someone|lonely/i,
        response: "Yeah... it was a rough month. We dated for almost two years. I'm fine though. I'm dealing with it.",
      },
      {
        pattern:  /concern|worried|care|support|how are you|check/i,
        response: "...I appreciate that. I'm just not used to someone actually asking, you know? Usually it's more like \"hey, you got written up.\"",
      },
      {
        pattern:  /cope|coping|deal|feel|emotion|stress|sad|hurt/i,
        response: "Some nights I just don't want to go out but I also don't want to sit alone with my thoughts. I guess I just haven't found a better option than having a drink.",
      },
      {
        pattern:  /problem|issue|alcohol|drinking too much|dependence|addiction/i,
        response: "I don't think I have a problem. I mean, I drink a lot, but it's not like I'm blacking out every night or anything.",
      },
      {
        pattern: /academic success center|academic support|grades slipping|help with school|struggling academically/i,
        response: "I don't think my grades are slipping. Like I said, I've only missed a couple classes. I'm still doing fine.",
      },
      {
        pattern: /how are you feeling|feel like|emotion|stress|cope/i,
        response: "I don't know. I just feel kind of... stuck. Like I'm putting in the effort but it's not really making a difference and I don't know if it's supposed to at this point or if this is just how college feels.",
      },
      {
        pattern: /couseling|therapist|therapy|mental health|resources|help|support|talk to someone/i,
        response: "I didn't know you could just go without it being like a crisis situation. I always figured it was for people who were actually going through something serious.",
      },
      {
        pattern: /couseling center|call|contact|reach out/i,
        response: "I guess... maybe I could try calling the counseling center. I don't know if I want to go in person, but maybe just talking to someone on the phone would be a start.",
      },
      {
        pattern: /programs|events|activities/i,
        response: "I don't know if I want to go to hall programs right now. It just feels like everyone else is having fun and I'm not, and I don't want to be around that.",
      },
      { 
        pattern: /hall programs/i,
        response: "I could try and stop by.",
      },
      {
        pattern: /here for you|talk to me|need to talk/i,
        response: "Thank you. That means a lot.",
      },
      {
        pattern: /how often|frequency|how many/i,
        response: "I don't know, maybe... almost every night? I guess it depends on the week. Sometimes it's just a couple nights, but then if I'm having a rough week it could be more.",
      },
      {
        pattern: /student alert|care team/i,
        response: "Wait, are you going to report this? I thought we were just talking.",
      },
      {
        pattern: /report/i,
        response: "So I won't get in trouble or anything, right?",
      },
      {
        pattern: /safety|support/i,
        response: "I mean, I don't think I'm in any danger or anything. I understand though.",
      },
      {
        pattern: /checking in|concern|worried|care|support/i,
        response: "I guess I appreciate that. I don't really talk about this stuff with people. I didn't want to make it a thing, you know? It's been rough.",
      },
      {
        pattern:  /supervisor|report|required|escalate|have to tell/i,
        response: "Wait — are you going to report this? I thought we were just talking.",
      },
    ],

    sequence: [
      "Oh. Yeah, I figured someone said something. It was one party. The music was loud — whatever.",
      "I mean, it's college. Everyone drinks. I'm not doing anything every other person on this floor isn't doing.",
      "I've missed like two classes. That's honestly nothing.",
      "...yeah, I went through a breakup. Like a month ago. It sucked. But I'm over it.",
      "Some nights I just don't want to be around people but I also don't want to sit with my thoughts. You know?",
      "I hadn't really thought about it like that — the difference between drinking with people versus drinking so you don't have to feel something.",
      "I don't think I have a problem. But I guess... maybe I've been leaning on it more than I should lately.",
      "I'll think about it. I'm not promising anything, but yeah. I'll think about it.",
    ],

    takeaway: "With Jordan, focus on the person, not the behavior. \"I'm not worried about the party — I'm worried about you\" lands very differently than a conduct conversation.",
  },

  // ─────────────────────────────────────────────────────────────

  depression: {
    name:          'The Depressed Roommate',
    subtitle:      'Withdrawal + Possible Depression',
    description:   'A resident told you their roommate hasn\'t left the room in 3 days. The lights are always off, they\'re barely eating, and they probably haven\'t been to class. You are now at the door checking in on the roommate directly.',
    trainingGoals: [
      'Recognize withdrawal as a warning sign',
      'Understand that asking about suicide does NOT "plant the idea"',
      'Balance genuine care with confidentiality',
      'Make warm referrals to on-campus counseling resources',
    ],
    characterName: 'Sarah',
    avatarLetter:  'S',
    opening: "*opens the door a crack* ...oh. Hey.",

    keywords: [
      {
        pattern:  /eat|food|meal|hungry|dining/i,
        response: "I've had some crackers. I'm not really hungry. It's hard to care about food right now.",
      },
      {
        pattern:  /class|school|going|attend|lecture|professor/i,
        response: "I haven't been going. I keep telling myself tomorrow I'll go back. But then tomorrow comes and I just can't make myself.",
      },
      {
        pattern:  /hurt|harm|suicide|self.harm|safe|thoughts|ending/i,
        response: "*quietly* No, I'm not thinking about hurting myself. I just feel... really hopeless. Like things won't get better. I know that's not rational but it's how it feels.",
      },
      {
        pattern: /counseling appointment|same day session|resources|reach out/i,
        response: "I can try calling the counseling center, I guess. I didn't know you could just call and make an appointment.",
      },
      {
        pattern:  /counseling|therapist|therapy|mental health|resources|help|appointment|center/i,
        response: "I always thought you had to be like... in actual crisis to go there. Like something has to happen first. I didn't know you could just go.",
      },
      {
        pattern:  /roommate|told|noticed|worried|concern|said something/i,
        response: "I figured they'd say something. I feel bad that they worried. I didn't want to make it a whole thing.",
      },
      {
        pattern:  /burden|bother|trouble|important|matter|serious/i,
        response: "I just didn't want to take up anyone's time with it. It didn't feel serious enough.",
      },
      {
        pattern:  /how long|days|week|time|when/i,
        response: "A few days, I think. I kind of lost track. The days blur together when you're just in here.",
      },
      {
        pattern: /here for you|talk to me|need to talk/i,
        response: "Thank you. I guess I just haven't really talked to anyone about it. I didn't want to make it a thing, you know? It's been rough.",
      },
      {
        pattern: /have you thought about killing yourself|have you thought about commiting suicide/i,
        response: "*quietly* No, I'm not thinking about hurting myself.",
      },
      {
        pattern: /walk|take|counseling center/i,
        response: "Okay. I will go with you. Or I will call the counseling center."
      },
      {
        pattern: /resources|temporary|support/i,
        response: "I know there are resources available. I just haven't had the energy to look into them.",
      },
      {
        pattern: /together|help you|here for you/i,
        response: "Thank you.",
      },
      {
        pattern: /feel|feeling|emotion|cope|dealing|stress|selfcare|self care/i,
        response: "I just feel sad and stuck. Like I'm trying but it's not really making a difference. I don't know if this is just how college is supposed to feel or if something's actually wrong with me.",
      },
      {
        pattern:  /light|dark|outside|room|curtain/i,
        response: "The light kind of hurts right now. It's easier with it dark.",
      },
    ],

    sequence: [
      "*quietly* Yeah, I'm fine. Just tired.",
      "I've just been staying in. I needed a few days.",
      "...I don't know. I haven't felt like going. I keep telling myself I'll go tomorrow.",
      "Everything just feels really heavy right now. Like it's hard to explain. I'm not sad about anything specific, I just feel kind of... stuck.",
      "*quiet for a moment* No. I haven't been thinking about hurting myself. I just feel like things aren't going to get better.",
      "I didn't want to bother anyone. It didn't feel serious enough to make it into a thing.",
      "I didn't know you could just make an appointment. I thought you had to be in crisis.",
      "...maybe. I think I'd be okay with that. I don't want to keep feeling like this.",
    ],

    takeaway: "With Casey, your presence matters more than your words. Showing up, staying calm, and not filling every silence with advice is often exactly what someone needs.",
  },
};


// ═══════════════════════════════════════════════════════════════
//  FEEDBACK RULES
// ═══════════════════════════════════════════════════════════════

const CHECKS = [
  {
    id: 'open_questions',
    test: (text) => /\b(how|what|tell me|walk me|sounds like|I hear|been like|feel like|what's going|what's been)\b/i.test(text),
    didWell:  (name) => `You used open-ended questions that gave ${name} room to talk — "how" and "what" questions invite real answers instead of just yes or no.`,
    tryNext:  (name) => `Try more open-ended questions with ${name}: "What's been going on?" or "Tell me more about that." They're much harder to deflect than closed questions.`,
  },
  {
    id: 'normalization',
    test: (text) => /\b(normal|lot of people|makes sense|totally|I get it|I hear you|not alone|common|others|many students|a lot of)\b/i.test(text),
    didWell:  (name) => `You normalized ${name}'s experience — saying things feel valid or that others struggle too reduces shame and keeps people talking.`,
    tryNext:  (name) => `Try normalizing what ${name} shared. Phrases like "that makes total sense" or "a lot of people feel that way" lower defenses and make it easier to open up.`,
  },
  {
    id: 'non_judgmental',
    test: (text) => !/\b(you should|you need to|you have to|you must|why didn't you|you shouldn't|that's bad|you can't)\b/i.test(text),
    didWell:  (name) => `You kept a non-judgmental tone with ${name} — no "you should" or "you need to." That kind of language is one of the fastest ways to close a conversation down.`,
    tryNext:  (name) => `With ${name}, watch for "you should" or "you need to" — it puts people on the defensive. Try "I wonder if..." or "what would it look like if you..." instead.`,
  },
  {
    id: 'direct_checkin',
    test: (text) => /\b(are you okay|how are you really|been sleeping|been eating|going to class|when did|how long|last time|been a while)\b/i.test(text),
    didWell:  (name) => `You asked ${name} specific, direct check-in questions — about sleep, eating, class — which is much more effective than a general "how are you?"`,
    tryNext:  (name) => `Be more specific and direct with ${name}: "Are you sleeping? Eating?" or "When did you last go to class?" Vague check-ins are easy to brush off.`,
  },
  {
    id: 'empathy',
    test: (text) => /\b(that sounds|that makes sense|I can imagine|I hear you|that must|sounds really|sounds tough|sounds hard|I'm glad|I'm sorry|appreciate|thank you for)\b/i.test(text),
    didWell:  (name) => `You reflected empathy before jumping to solutions — acknowledging what ${name} shared first is one of the most powerful things you can do in these conversations.`,
    tryNext:  (name) => `Before offering ${name} information or next steps, reflect what you heard: "That sounds really hard" or "I can imagine how exhausted you must be." It signals you're actually listening.`,
  },
  {
    id: 'resources',
    test: (text) => /\b(counseling|mental health|resources|help|support|someone to talk|appointment|center|advisor|walk|go with)\b/i.test(text),
    didWell:  (name) => `You mentioned resources or offered ${name} a referral — and you did it in a way that kept the conversation going rather than using it as an exit.`,
    tryNext:  (name) => `Consider offering ${name} a warm, specific referral: "Our counseling center can usually get you in within a few days — I could even walk over with you." A general 'there\'s help out there' is easy to ignore.`,
  },
];


// ═══════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════

let currentScenarioId   = null;
let conversationHistory = [];      // [{role, content}]
let responseState       = null;    // { seqIndex, usedKeywords }
let isWaiting           = false;


// ═══════════════════════════════════════════════════════════════
//  DOM REFS
// ═══════════════════════════════════════════════════════════════

const scenarioSelect     = document.getElementById('scenario-select');
const scenarioInfo       = document.getElementById('scenario-info');
const scenarioNameEl     = document.getElementById('scenario-name');
const scenarioSubtitleEl = document.getElementById('scenario-subtitle');
const scenarioDescEl     = document.getElementById('scenario-description');
const goalsListEl        = document.getElementById('training-goals-list');

const chatAvatar         = document.getElementById('chat-avatar');
const chatCharLabel      = document.getElementById('chat-character-label');
const chatWindow         = document.getElementById('chat-window');
const chatEmpty          = document.getElementById('chat-empty');

const messageInput       = document.getElementById('message-input');
const sendBtn            = document.getElementById('send-btn');

const feedbackBtn        = document.getElementById('feedback-btn');
const feedbackBox        = document.getElementById('feedback-box');
const feedbackContent    = document.getElementById('feedback-content');
const feedbackLoading    = document.getElementById('feedback-loading');
const newSessionBtn      = document.getElementById('new-session-btn');


// ═══════════════════════════════════════════════════════════════
//  SCENARIO SELECTION
// ═══════════════════════════════════════════════════════════════

scenarioSelect.addEventListener('change', () => {
  const id = scenarioSelect.value;
  if (!id) { scenarioInfo.classList.add('hidden'); return; }

  const s = SCENARIOS[id];
  currentScenarioId   = id;
  conversationHistory = [];
  responseState       = { seqIndex: 0, usedKeywords: new Set() };

  // Fill info panel
  scenarioNameEl.textContent     = s.name;
  scenarioSubtitleEl.textContent = s.subtitle;
  scenarioDescEl.textContent     = s.description;
  goalsListEl.innerHTML          = s.trainingGoals.map(g => `<li>${g}</li>`).join('');
  scenarioInfo.classList.remove('hidden');

  // Reset chat
  chatAvatar.textContent    = s.avatarLetter;
  chatCharLabel.textContent = `Talking with: ${s.characterName}`;
  clearChat();

  // Show opening message
  pushHistory('assistant', s.opening);
  renderMessage('resident', s.opening, s.characterName);

  // Enable controls
  messageInput.disabled    = false;
  messageInput.placeholder = `Type what you would say to ${s.characterName}...`;
  sendBtn.disabled         = false;
  feedbackBtn.disabled     = false;
  feedbackBox.classList.add('hidden');

  messageInput.focus();
});


// ═══════════════════════════════════════════════════════════════
//  SEND MESSAGE
// ═══════════════════════════════════════════════════════════════

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text || !currentScenarioId || isWaiting) return;

  isWaiting = true;
  messageInput.value    = '';
  messageInput.disabled = true;
  sendBtn.disabled      = true;

  renderMessage('user', text, 'You');
  pushHistory('user', text);

  // Simulate a thinking delay (feels more natural)
  const delay = 700 + Math.random() * 700;
  const typingEl = renderTyping();

  setTimeout(() => {
    typingEl.remove();

    const reply = getNextResponse(currentScenarioId, text);
    renderMessage('resident', reply, SCENARIOS[currentScenarioId].characterName);
    pushHistory('assistant', reply);

    isWaiting             = false;
    messageInput.disabled = false;
    sendBtn.disabled      = false;
    messageInput.focus();
  }, delay);
}

// Pick the next response: keyword match first, then sequence, then fallback
function getNextResponse(scenarioId, userMessage) {
  const s = SCENARIOS[scenarioId];

  // Try keyword match
  for (let i = 0; i < s.keywords.length; i++) {
    if (!responseState.usedKeywords.has(i) && s.keywords[i].pattern.test(userMessage)) {
      responseState.usedKeywords.add(i);
      return s.keywords[i].response;
    }
  }

  // Fall through to ordered sequence
  if (responseState.seqIndex < s.sequence.length) {
    return s.sequence[responseState.seqIndex++];
  }

  // All responses used — gentle wrap-ups
  const wraps = [
    "I don't know... this is a lot to think about.",
    "Thanks for actually listening. I think I need to sit with some of this.",
    "Yeah. I hear you. Let me think about it.",
  ];
  return wraps[Math.floor(Math.random() * wraps.length)];
}


// ═══════════════════════════════════════════════════════════════
//  FEEDBACK
// ═══════════════════════════════════════════════════════════════

feedbackBtn.addEventListener('click', () => {
  const userMessages = conversationHistory.filter(m => m.role === 'user');
  if (userMessages.length < 2) {
    alert('Have a little more of a conversation before requesting feedback!');
    return;
  }

  // Show box with loading state
  feedbackContent.innerHTML = '';
  feedbackContent.appendChild(feedbackLoading);
  feedbackLoading.style.display = 'flex';
  feedbackBox.classList.remove('hidden');
  feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'start' });

  feedbackBtn.disabled    = true;
  feedbackBtn.textContent = 'Reviewing your conversation...';

  // Small delay so the loading indicator is visible
  setTimeout(() => {
    const result = generateFeedback(currentScenarioId, conversationHistory);
    feedbackLoading.style.display = 'none';
    feedbackContent.innerHTML = buildFeedbackHTML(result);

    feedbackBtn.disabled    = false;
    feedbackBtn.textContent = 'Get Debrief & Feedback';
  }, 900);
});

function generateFeedback(scenarioId, messages) {
  const s         = SCENARIOS[scenarioId];
  const userText  = messages
    .filter(m => m.role === 'user')
    .map(m => m.content)
    .join(' ');

  const didWell = [];
  const tryNext = [];

  for (const check of CHECKS) {
    if (check.test(userText)) {
      didWell.push(check.didWell(s.characterName));
    } else {
      tryNext.push(check.tryNext(s.characterName));
    }
  }

  // Guarantee at least one item in each bucket
  if (didWell.length === 0) {
    didWell.push(
      `You showed up and initiated the conversation — that first step is genuinely the hardest part for most student leaders, and you did it.`
    );
  }
  if (tryNext.length === 0) {
    tryNext.push(
      `Try using silence intentionally. After ${s.characterName} shares something real, pause for a beat before responding — it signals you're taking in what they said.`
    );
  }

  return {
    didWell:  didWell.slice(0, 3),
    tryNext:  tryNext.slice(0, 3),
    takeaway: s.takeaway,
  };
}

function buildFeedbackHTML({ didWell, tryNext, takeaway }) {
  const list = (items) =>
    '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';

  return `
    <h4>What you did well</h4>
    ${list(didWell)}
    <h4>What to try next time</h4>
    ${list(tryNext)}
    <h4>Key takeaway</h4>
    <p>${takeaway}</p>
  `;
}


// ═══════════════════════════════════════════════════════════════
//  NEW SESSION
// ═══════════════════════════════════════════════════════════════

newSessionBtn.addEventListener('click', () => {
  currentScenarioId   = null;
  conversationHistory = [];
  responseState       = null;

  scenarioSelect.value = '';
  scenarioInfo.classList.add('hidden');
  feedbackBox.classList.add('hidden');

  chatAvatar.textContent    = '?';
  chatCharLabel.textContent = 'Select a scenario to begin';
  clearChat();

  messageInput.disabled    = true;
  messageInput.placeholder = 'Type what you would say...';
  sendBtn.disabled         = true;
  feedbackBtn.disabled     = true;
  feedbackBtn.textContent  = 'Get Debrief & Feedback';

  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ═══════════════════════════════════════════════════════════════
//  DOM HELPERS
// ═══════════════════════════════════════════════════════════════

function clearChat() {
  chatWindow.innerHTML = '';
  const empty = document.createElement('div');
  empty.className = 'chat-empty';
  empty.id = 'chat-empty';
  empty.innerHTML = `
    <div class="chat-empty-icon">💬</div>
    <p>Select a scenario above to start your practice conversation.</p>
    <p class="chat-empty-sub">You'll type what you'd say. The resident will respond.</p>
  `;
  chatWindow.appendChild(empty);
}

function renderMessage(side, text, label) {
  // Remove empty state if present
  const empty = document.getElementById('chat-empty');
  if (empty) empty.remove();

  const wrapper = document.createElement('div');
  wrapper.className = `msg ${side}`;

  const lbl = document.createElement('div');
  lbl.className   = 'msg-label';
  lbl.textContent = label;

  const bubble = document.createElement('div');
  bubble.className   = 'msg-bubble';
  bubble.textContent = text;

  wrapper.appendChild(lbl);
  wrapper.appendChild(bubble);
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function renderTyping() {
  const empty = document.getElementById('chat-empty');
  if (empty) empty.remove();

  const wrapper = document.createElement('div');
  wrapper.className = 'msg resident typing';

  const lbl = document.createElement('div');
  lbl.className   = 'msg-label';
  lbl.textContent = SCENARIOS[currentScenarioId]?.characterName ?? 'Resident';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';

  wrapper.appendChild(lbl);
  wrapper.appendChild(bubble);
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return wrapper;
}

function pushHistory(role, content) {
  conversationHistory.push({ role, content });
}
