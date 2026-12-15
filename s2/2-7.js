
const uprising = [
    "This is what President Snow calls an uprising (rebellion).",
    "A leather bag filled with food and a flask (small bottle) of hot tea.",
    "Cinnaが残していった、毛皮の裏地が付いた手袋もある。",
    "これから進む方向を示すように、葉のない木から折った小枝が三本、雪の上に置かれている。"
];

scene.push(...uprising);

// The journey through the woods
const journey = {
    message: "This is what I leave for Gale at our usual meeting place on the first Sunday after the Harvest Festival.",
    path: "I have continued on through the cold, misty woods, breaking a path that will be unfamiliar to Gale but is simple for my feet to find.",
    destination: "それは湖へ続いている。",
    privacy: "いつもの待ち合わせ場所はもう安全ではないと思うし、今日はGaleにすべてを話すために、それ以上の場所が必要だ。"
};

scene.push(...Object.values(journey));

const concerns = [
    "But will he even come?",
    "If he doesn't, I'll have no choice but to risk going to his house in the dead of night.",
    "彼に知らせなければならないことがある……彼に手伝ってもらって考えたいこともある……",
    "Mayor Underseeのテレビで見たことの意味が分かると、私はドアへ向かい、廊下を走り出した。"
];

scene.push(...concerns);

// An unexpected encounter
const mayorEncounter = [
    "Just in time, too, because the mayor came up the steps moments later.",
    "I gave him a wave.",
    "「Madgeを探しているのかい？」と、彼は親しそうに言った。",
    "「はい。ドレスを見せたいんです」と私は言った。"
];

scene.push(...mayorEncounter);

const wewe = {
    response: "“Well, you know where to find her.”",
    sound: "Just then, another round of beeping came from his study.",
    expression: "彼の顔が急に険しくなった。",
    excuse: "「失礼」と彼は言った。"
};

scene.push(...Object.values(interruption));

// Returning to normal
const hallway = [
    "He went into his study and closed the door tightly.",
    "I waited in the hall until I had composed myself.",
    "自然にふるまわなければ、と自分に言い聞かせた。",
    "それからMadgeの部屋へ行くと、彼女は鏡の前に座り、波打つ金髪をとかしていた。"
];

scene.push(...hallway);

const madgeRoom = [
    "She was in the same pretty white dress she'd worn on reaping day.",
    "She saw my reflection behind her and smiled.",
    "「まあ、すてき。」",
    "「まるでキャピトルの通りから、そのまま出てきたみたい。」"
];

scene.push(...madgeRoom);

// The mockingjay pin
const pin = [
    "I stepped in closer.",
    "My fingers touched the mockingjay.",
    "「今では私のピンまでそうなのね。」",
    "「あなたのおかげで、キャピトルではMockingjaysが大人気よ。」"
];

scene.push(...pin);

const giftConversation = {
    question: "Are you sure you don't want it back?” I asked.",
    answer: "“Don't be silly, it was a gift,” said Madge.",
    ribbon: "彼女はお祝い用の金色のリボンで髪を結んだ。",
    followUp: "「ところで、それはどこで手に入れたの？」と私は尋ねた。"
};

scene.push(...Object.values(giftConversation));

const familyHistory = [
    "“It was my aunt's,” she said.",
    "“But I think it's been in the family a long time.”",
    "「Mockingjayを選ぶなんて、変わっているね」と私は言った。",
    "反乱のときに起きたことを考えると、そう思うんだ。"
];

scene.push(...familyHistory);

// The history of the jabberjays
const birdHistory = [
    "With the jabber-jays backfiring on the Capitol and all.",
    "The jabberjays were muttations (genetically altered creatures), genetically enhanced (changed through genes) male birds created by the Capitol as weapons to spy on rebels in the districts.",
    "彼らは人間の言葉を長く覚えて繰り返せたので、反乱軍のいる場所へ送られ、私たちの言葉を集めてキャピトルへ持ち帰った。",
    "反乱軍はそのことに気づき、うそを覚えさせて彼らをキャピトルへ送り返し、逆に利用した。"
];

scene.push(...birdHistory);

const birdEnding = [
    "When this was discovered, the jabberjays were left to die.",
    "In a few years, they became extinct (no longer existing) in the wild, but not before " +
        "they had mated with female mockingbirds, creating an entirely new species.",
    "「でもMockingjaysは兵器ではなかったわ」とMadgeが言った。",
    "「ただの歌を歌う鳥よ。」"
];

scene.push(...birdEnding);

// What the Capitol failed to understand
const mockingjayDiscussion = [
    "Right?”",
    "“Yeah, I guess so,” I said.",
    "でも、それは本当ではない。",
    "Mockingbirdは、ただの歌を歌う鳥だ。"
];

scene.push(...mockingjayDiscussion);

const natureOfMockingjays = [
    "A mockingjay is a creature the Capitol never intended to exist.",
    "They hadn't counted on the highly controlled jabberjay having the brains to adapt to the wild, to pass on its genetic code, to thrive in a new form.",
    "彼らは、その鳥に生きようとする力があるとは考えていなかった。",
    "今、雪の中を歩きながら、Mockingjaysたちが枝の上を飛び回り、ほかの鳥の歌を覚えてまねし、それを新しい歌に変えていくのが見える。"
];

scene.push(...natureOfMockingjays);

// Memories of Rue
const rueMemories = [
    "As always, they remind me of Rue.",
    "I think of the dream I had the last night on the train, where I followed her in mockingjay form.",
    "もう少し長く眠って、彼女が私をどこへ連れて行こうとしていたのか知りたかった。",
    "湖までの道のりは、かなり長い。"
];

scene.push(...rueMemories);

// Gale's absence
const galeSituation = [
    "If he decides to follow me at all, Gale's going to be put out (annoyed) by this excessive (too much) use of energy that could be better spent in hunting.",
    "He was conspicuously (noticeably) absent from the dinner at the mayor's house, although the rest of his family came.",
    "Hazelleは、彼は病気で家にいると言ったが、それがうそなのは明らかだった。",
    "Harvest Festivalでも、彼を見つけることはできなかった。"
];

scene.push(...galeSituation);

const huntingDetails = [
    "Vick told me he was out hunting.",
    "That was probably true.",
    "After a couple of hours, I reach an old house near the edge of the lake.",
    "Maybe “house” is too big a word for it."
];

scene.push(...huntingDetails);

// The old house
const oldHouse = [
    "It's only one room, about twelve feet square.",
    "My father thought that a long time ago there were a lot of buildings — " +
        "you can still see some of the foundations — and people came to them to play and fish in the lake.",
    "この家がほかの建物より長く残ったのは、コンクリートでできているからだ。",
    "床も屋根も天井も、すべてコンクリートだ。"
];

scene.push(...oldHouse);

const windowsAndFireplace = [
    "Only one of four glass windows remains, wavy and yellowed by time.",
    "There's no plumbing (water pipes) and no electricity, but the fireplace still works " +
        "and there's a woodpile in the corner that my father and I collected years ago.",
    "霧が煙を隠してくれることを期待して、小さな火をつける。",
    "火がつく間、空いた窓の下に積もった雪を掃き出す。"
];

scene.push(...windowsAndFireplace);

const childhoodMemories = [
    "Then I sit on the tiny concrete hearth (fireplace floor), thawing out by the fire and waiting for Gale.",
    "It's a surprisingly short time before he appears.",
    "彼は肩に弓をかけ、途中で見つけたらしい死んだ野生の七面鳥をベルトから下げている。",
    "入るかどうか考えているように、彼は戸口に立っている。"
];

scene.push(...childhoodMemories);

// Gale finally arrives
const arrival = [
    "He holds the unopened leather bag of food, the flask, Cinna's gloves.",
    "Gifts he will not accept because of his anger at me.",
    "彼の気持ちはよく分かる。",
    "私も母に同じことをしたのではなかっただろうか。"
];

scene.push(...arrival);

const confrontation = [
    "I look in his eyes.",
    "His temper can't quite mask the hurt, the sense of betrayal he feels at my engagement to Peeta.",
    "今日のこの会合が、Galeを永遠に失わないための最後の機会だ。",
    "何時間もかけて説明しても、彼に拒絶されるかもしれない。"
];

scene.push(...confrontation);

// The real reason for the meeting
const warning1 = [
    "Instead I go straight to the heart of my defense.",
    "“President Snow personally threatened to have you killed,” I say.",
    "Galeは少し眉を上げたが、怖がったり驚いたりしている様子はほとんどない。",
    "「ほかには誰かいるのか？」"
];

scene.push(...warning);

const familyThreat = [
    "“Well, he didn't actually give me a copy of the list.",
    "But it's a good guess it includes both our families,” I say.",
    "それを聞いて、彼は火のそばまで来た。",
    "彼は暖炉の前にしゃがみ、体を温める。"
];

scene.push(...familyThreat);

// The conversation becomes difficult
const finalExchange = [
    "“Unless what?”",
    "“Unless nothing, now,” I say.",
    "もちろん、もっと説明する必要がある。でも、どこから話せばいいのか分からず、私はただ火を暗い気持ちで見つめていた。",
    "一分ほどそうしていると、Galeが沈黙を破った。"
];

scene.push(...finalExchange);

const closingLine = "“Well, thanks for the heads-up (warning).”";

scene.push(closingLine);

// Render the completed passage
console.log(scene.join("\n"));

// The conversation begins with a familiar mixture of frustration and affection.
const openin2g = [
  "I turn to him, ready to snap, but I catch the glint in his eye.",
  "I hate myself for smiling.",
  "面白い時ではないけれど、彼にとっては突然すぎる話だったのだと思う。",
  "私たちは、どうせ何があっても全員殺されてしまう。"
];

const situation = {
  plan: "I do have a plan, you know.",
  response: "Yeah, I bet it's a stunner.",
  action: "He tosses the gloves on my lap.",
  reaction: "Here. I don't want your fiancé’s old gloves."
};

// A small misunderstanding about the gloves.
const gloves = [
  "He's not my fiancé.",
  "That's just part of the act.",
  "そして、これは彼の手袋ではない。",
  "Cinnaのものだったと私は言う。"
];

let dfdf = "Give them back, then.";
console.log(conversation);

const gesture = [
  "He pulls on the gloves, flexes his fingers, and nods in approval.",
  "At least I'll die in comfort.",
  "ずいぶん楽観的だね。",
  "もちろん、あなたは何が起きたのか知らないけれど。"
];

// Katniss finally begins explaining everything.
const explanatiqon = [
  "Let's have it.",
  "I decide to begin with the night Peeta and I were crowned victors of the Hunger Games.",
  "Haymitchが大統領の怒りについて警告した夜から、話を始めることにした。",
  "家に戻った後も、ずっと不安な気持ちが消えなかった。"
];

const memories = {
  firstWarning: "President Snow's visit to my house",
  district: "the murders in District 11",
  atmosphere: "the tension in the crowds",
  engagement: "the last-ditch effort of the engagement",
  conclusion: "my certainty that I'll have to pay"
};

const details = [
  "I tell him about the uneasiness that dogged me even once I was back home.",
  "President Snow's visit to my house, the murders in District 11.",
  "人々の間に広がる緊張感についても話した。",
  "婚約だけでは十分ではなかったという大統領の態度も説明した。"
];

// Gale listens without interrupting.
const gale = {
  listening: true,
  interruption: false,
  activity: [
    "While I talk, he tucks the gloves in his pocket.",
    "He occupies himself with turning the food in the leather bag into a meal for us."
  ]
};

const mealPreparation = [
  "Toasting bread and cheese, coring apples, placing chestnuts in the fire to roast.",
  "I watch his hands, his beautiful, capable fingers.",
  "彼の手には傷があった。",
  "しかし、その指は強くて器用だった。"
];

const hands = {
  description: "Scarred, as mine were before the Capitol erased all marks from my skin.",
  strength: "but strong and deft.",
  abilities: [
    "Hands that have the power to mine coal but the precision to set a delicate snare.",
    "Hands I trust."
  ]
};

let tea = "I pause to take a drink of tea from the flask before I tell him about my homecoming.";
console.log(tea);

// Gale reacts to the story.
const reaction = [
  "Well, you really made a mess of things.",
  "I'm not even done.",
  "彼は今のところ十分に聞いたと言った。",
  "そして、私の計画について話すように求めた。"
];

const announcement = {
  action: "I take a deep breath.",
  plan: "We run away."
};

console.log(announcement.plan);

const surprise = [
  "What?",
  "This has actually caught him off guard.",
  "私たちは森へ行き、そこから逃げる。",
  "彼の表情からは何も読み取れなかった。"
];

// Katniss prepares herself for an argument.
let argument = [
  "Will he laugh at me, dismiss this as foolishness?",
  "I rise in agitation, preparing for an argument."
];

const previousConversation = {
  reminder: "You said yourself you thought that we could do it!",
  occasion: "That morning of the reaping.",
  unfinished: "You said—"
};

// An unexpected reaction changes everything.
const movement = [
  "He steps in and I feel myself lifted off the ground.",
  "The room spins, and I have to lock my arms around Gale's neck to brace myself."
];

const happiness = {
  expression: "He's laughing, happy.",
  protest: "Hey!",
  sharedReaction: "but I'm laughing, too."
};

let decision = "Gale sets me down but doesn't release his hold on me.";

console.log("Okay, let's run away.");

const agreement = [
  "Really?",
  "You don't think I'm mad?",
  "彼は本当に一緒に来てくれるのだろうか。",
  "私の心にあった重い気持ちが、少しずつ軽くなっていく。"
];

const commitment = {
  answer: "I do think you're mad and I'll still go with you.",
  sincerity: "He means it.",
  welcome: "Not only means it but welcomes it.",
  confidence: "We can do it. I know we can."
};

// Their escape plan finally becomes real.
const escapePlan = [
  "Let's get out of here and never come back!",
  "You're sure?",
  "子供たちもいるから、簡単ではないと思う。",
  "森に入ってから、あなたが考えを変えるのは嫌だ。"
];

const reassurance = {
  answer: "I'm sure.",
  emphasis: "I'm completely, entirely, one hundred percent sure.",
  gesture: "He tilts his forehead down to rest against mine and pulls me closer."
};

const warmth = [
  "His skin, his whole being, radiates heat from being so near the fire.",
  "I close my eyes, soaking in his warmth.",
  "雪でぬれた革と煙、そしてリンゴのにおいがした。",
  "ゲームが始まる前に一緒に過ごした冬の日々を思い出す。"
];

let silence = "I don't try to move away. Why should I, anyway?";

// A confession neither of them expected.
const wew = {
  voice: "His voice drops to a whisper.",
  words: "I love you."
};

const response = [
  "That's why.",
  "I never see these things coming.",
  "物事はいつも突然起こる。",
  "逃げる計画を話していたのに、次の瞬間にはこんなことに向き合わなければならない。"
];

let answer = "I come up with what must be the worst possible response.";

console.log("I know.");

const misunderstanding = [
  "It sounds terrible.",
  "Like I assume he couldn't help loving me but that I don't feel anything in return.",
  "彼が離れようとしたので、私は彼をつかんだ。",
  "私が彼にとってどんな存在なのか、彼も分かっているはずだ。"
];

const explanationToGale = {
  beginning: "I know!",
  feeling: "And you... you know what you are to me.",
  problem: "It's not enough.",
  response: "He breaks my grip."
};

const fear = [
  "Gale, I can't think about anyone that way now.",
  "All I can think about, every day, every waking minute since they drew Prim's name at the reaping, is how afraid I am.",
  "毎日、私は恐怖のことばかり考えている。",
  "ほかのことを考える余裕はほとんどない。"
];

const possibility = [
  "And there doesn't seem to be room for anything else.",
  "If we could get somewhere safe, maybe I could be different.",
  "安全な場所へ行けたら、何かが変わるかもしれない。",
  "でも、私にも分からない。"
];

let uncertainty = "I don't know.";

// Gale accepts her uncertainty.
const acceptance = [
  "I can see him swallowing his disappointment.",
  "So, we'll go. We'll find out.",
  "彼は火のほうへ戻った。",
  "焼け始めていた栗を火から取り出した。"
];

const familyConcerns = {
  mother: "My mother's going to take some convincing.",
  katniss: "I guess he's still going, anyway.",
  mood: "But the happiness has fled, leaving an all-too-familiar strain in its place."
};

const nextSteps = [
  "Mine, too.",
  "I'll just have to make her see reason.",
  "長い散歩に連れて行こう。",
  "ほかに選択肢がないことを分かってもらわなければならない。"
];

const galeOpinion = {
  mother: "She'll understand.",
  memory: "I watched a lot of the Games with her and Prim.",
  prediction: "She won't say no to you."
};

let hope = "I hope not.";

const atmosphere = [
  "The temperature in the house seems to have dropped twenty degrees in a matter of seconds.",
  "Haymitch will be the real challenge.",
  "Haymitchが本当の問題になるだろう。",
  "彼は栗を置いて、私のほうを向いた。"
];

const question = {
  subject: "Haymitch?",
  reaction: "Gale abandons the chestnuts.",
  concern: "You're not asking him to come with us?"
};

const explanation = [
  "I have to, Gale.",
  "I can't leave him and Peeta because they'd—",
  "私は彼らを置いていくことはできない。",
  "彼らは私の居場所を聞き出すために、ひどい目に遭わされる。"
];

let interruption = "His scowl cuts me off.";

console.log("What?");

const disagreement = [
  "I'm sorry.",
  "I didn't realize how large our party was.",
  "彼は怒った口調でそう言った。",
  "私は彼らが殺されるまで拷問されると説明した。"
];

const danger = {
  explanation: "They'd torture them to death, trying to find out where I was.",
  question: "What about Peeta's family?",
  prediction: "They'll never come."
};

const suspicion = [
  "In fact, they probably couldn't wait to inform on us.",
  "Which I'm sure he's smart enough to realize.",
  "彼は家族が私たちを裏切るかもしれないと考えていた。",
  "もし彼が逃げることを選ばなかったら、どうするのだろう。"
];

let questionAboutPeeta = "What if he decides to stay?";

const difficultAnswer = [
  "I try to sound indifferent, but my voice cracks.",
  "Then he stays.",
  "彼を置いていくのかと、Galeは私に尋ねた。",
  "私はPrimと母を守るためだと答えた。"
];

const priorities = {
  first: "To save Prim and my mother, yes.",
  correction: "I mean, no!",
  determination: "I'll get him to come."
};

const nextQuestion = [
  "And me, would you leave me?",
  "Gale's expression is rock hard now.",
  "もし母親を説得できなかったら、どうするのだろう。",
  "冬に三人の幼い子供を連れて、荒野へ行くことは簡単ではない。"
];

let reassuran2ce = "Hazelle won't refuse. She'll see sense.";

const argumentContinues = [
  "Suppose she doesn't, Katniss.",
  "What then?",
  "彼は答えを求めていた。",
  "私は、彼女を説得する必要があると答えた。"
];

const frustration = {
  command: "Then you have to force her, Gale.",
  question: "Do you think I'm making this stuff up?",
  emotion: "My voice is rising in anger as well."
};

const alternativeExplanation = [
  "No.",
  "I don't know.",
  "もしかしたら、大統領は私を操っているだけかもしれない。",
  "大統領は私たちの結婚式を準備している。"
];

const galeReasoning = {
  crowd: "You saw how the Capitol crowd reacted.",
  possibility: "I don't think he can afford to kill you.",
  peeta: "Or Peeta.",
  finalQuestion: "How's he going to get out of that one?"
};

const angryResponse = [
  "Well, with an uprising in District Eight, I doubt he's spending much time choosing my wedding cake!",
  "I shout.",
  "第八地区では反乱が起きている。",
  "結婚式のケーキを選んでいる場合ではない。"
];

let regret = "The instant the words are out of my mouth I want to reclaim them.";

const unexpectedNews = [
  "Their effect on Gale is immediate—the flush on his cheeks, the brightness of his gray eyes.",
  "There's an uprising in Eight?",
  "彼は小さな声で尋ねた。",
  "私は彼を落ち着かせようとした。"
];

const clarification = [
  "I try to backpedal.",
  "To defuse him, as I tried to defuse the districts.",
  "本当に反乱なのかどうかは分からない。",
  "ただ、街には落ち着かない人々がいる。"
];

let explanationOfEvents = "I don't know if it's really an uprising. There's unrest. People in the streets.";

const pressure = {
  action: "Gale grabs my shoulders.",
  question: "What did you see?"
};

const confession = [
  "Nothing! In person.",
  "I just heard something.",
  "私は市長のテレビで何かを見た。",
  "見るつもりではなかったのに、見てしまった。"
];

const televisionScene = {
  location: "the mayor's television",
  people: "There was a crowd, and fires.",
  peacekeepers: "the Peacekeepers were gunning people down",
  resistance: "but they were fighting back."
};

const guilt = [
  "I bite my lip and struggle to continue describing the scene.",
  "Instead I say aloud the words that have been eating me up inside.",
  "これは私のせいだと、Galeに話した。",
  "アリーナで私がしたことが、すべての原因だと思っていた。"
];

const regretfulThoughts = [
  "And it's my fault, Gale.",
  "Because of what I did in the arena.",
  "もしあのとき、あの実で自分を殺していたら、何も起きなかったかもしれない。",
  "Peetaは家に帰ることができ、ほかの人たちも安全だったはずだ。"
];

const galePerspective = {
  opening: "Safe to do what?",
  tone: "he says in a gentler tone.",
  questions: [
    "Starve?",
    "Work like slaves?",
    "Send their kids to the reaping?"
  ]
};

const opportunity = [
  "You haven't hurt people—you've given them an opportunity.",
  "They just have to be brave enough to take it.",
  "鉱山でも、戦いたいと考えている人たちがいる。",
  "もう変化は始まっているんだ。"
];

const rebellion = {
  excitement: "Don't you see? It's happening!",
  possibility: "It's finally happening!",
  question: "If there's an uprising in District Eight, why not here?",
  continuation: "Why not everywhere?"
};

let unfinishedThought = "This could be it, the thing we've been—";

const warning = [
  "Stop it!",
  "You don't know what you're saying.",
  "第十二地区の外にいる治安維持隊は、DariusやCrayとは違う。",
  "彼らにとって、地区の人々の命には何の価値もない。"
];

const harshResponse = {
  answer: "That's why we have to join the fight!",
  tone: "he answers harshly."
};

const argumentEscalates = [
  "No!",
  "We have to leave here before they kill us and a lot of other people, too!",
  "私はまた大声で叫んでいた。",
  "彼がなぜ分かってくれないのか、理解できなかった。"
];

const rejection = {
  movement: "Gale pushes me roughly away from him.",
  words: "You leave, then.",
  decision: "I'd never go in a million years."
};

const frustrationAgain = [
  "You were happy enough to go before.",
  "I don't see how an uprising in District Eight does anything but make it more important that we leave.",
  "彼が怒っている理由は分かっていた。",
  "しかし、今はPeetaのことを彼に言うことができない。"
];

let unfinishedArgument = "You're just mad about—";

const finalQuestion = [
  "What about your family?",
  "What about the other families, Katniss?",
  "逃げることができない家族もたくさんいる。",
  "もう自分たちだけを守ることについて考えるべきではない。"
];

const galeBeliefs = {
  beginning: "Don't you see?",
  rebellion: "It can't be about just saving us anymore.",
  condition: "Not if the rebellion's begun!",
  expression: "Gale shakes his head, not hiding his disgust with me."
};

const finalWords = [
  "You could do so much.",
  "He throws Cinna's gloves at my feet.",
  "彼は考えを変えたと言った。",
  "キャピトルで作られたものは、もう欲しくない。"
];

const departure = {
  decision: "I changed my mind.",
  rejection: "I don't want anything they made in the Capitol.",
  action: "And he's gone."
};

// Katniss is left alone with the gloves and her thoughts.
const aftermath = [
  "I look down at the gloves.",
  "Anything they made in the Capitol?",
  "彼の言葉は私に向けられたものだったのだろうか。",
  "彼は私をキャピトルの人形のように考えているのだろうか。"
];

const finalThoughts = {
  question: "Does he think I am now just another product of the Capitol and therefore something untouchable?",
  emotion: "The unfairness of it all fills me with rage.",
  conflict: "But it's mixed up with fear over what kind of crazy thing he might do next."
};

console.log(finalThoughts);



const opening = {
  atTheFire: [
    `I sink down next to the fire, desperate for comfort, to work out my next move.`,
    `I calm myself by thinking that rebellions don't happen in a day.`,
    `Galeは明日になるまで、炭鉱で働く人たちと話すことができない。`,
    `その前にHazelleに会えれば、彼を落ち着かせてくれるかもしれない。`,
  ],
  tonight: [
    `But I can't go now.`,
    `If he's there, he'll lock me out.`,
    // みんなが寝たあとなら、今夜行けるかもしれない……
    `Hazelleは洗濯を終わらせるために、夜遅くまで働くことがよくある。`,
  ],
  plan: [
    `I could go then, tap at the window, tell her the situation so she'll keep Gale from doing anything foolish.`,
    `My conversation with President Snow in the study comes back to me.`,
    `私の相談役たちは、君が問題のある相手になるのではないかと心配していた。だが、君は問題を起こすつもりはないんだろう？`,
    `「いいえ。」`,
  ],
  snow: [
    `“That's what I told them.`,
    `I said any girl who goes to such lengths to preserve her life isn't going to be interested in throwing it away with both hands.”`,
    `Hazelleが家族を守るために、どれほど一生懸命働いてきたかを思う。`,
    `きっと、このことでは彼女も私の味方になってくれる。`,
  ],
};

const planning = {
  daylight: [
    `Or won't she?`,
    `It must be getting on toward noon now and the days are so short.`,
    `暗くなってから森にいる必要はない。`,
    `小さな火の残りを踏み消し、食べ物の残りを片づけて、Cinnaの手袋をベルトにしまう。`,
  ],
  gloves: [
    `I guess I'll hang on to them for a while.`,
    `In case Gale has a change of heart.`,
    `Galeが手袋を地面に投げたときの顔を思い出す。`,
    `彼は手袋を、そして私を、ひどく嫌がっていた……`,
  ],
  oldHouse: [
    `I trudge through the woods and reach my old house while there's still light.`,
    `My conversation with Gale was an obvious setback, but I'm still determined to carry on with my plan to escape District 12.`,
    `次はPeetaを探すことにする。`,
    `不思議なことに、彼はツアーで私が見たものをいくつか見ているので、Galeよりも話を聞いてくれるかもしれない。`,
  ],
  meetingPeeta: [
    `I run into him as he's leaving the Victor's Village.`,
    `“Been hunting?” he asks.`,
    `彼がそれをいい考えだと思っていないのは、見ればわかる。`,
    `「別に。」`,
  ],
};

const conversation = {
  walking: [
    `“Going to town?” I ask.`,
    `“Yes.`,
    `「家族と夕食を食べることになっているんだ」と彼は言う。`,
    `「それなら、町まで一緒に歩いて行くよ。」`,
  ],
  quietRoad: [
    `The road from the Victor's Village to the square gets little use.`,
    `It's a safe enough place to talk.`,
    `でも、どうしても言葉が出てこない。`,
    `Galeにその話を持ちかけたときは、大失敗だった。`,
  ],
  hesitation: [
    `I gnaw on my chapped lips.`,
    `The square gets closer with every step.`,
    `またすぐに機会があるとは限らない。`,
    `私は深く息を吸い、言葉を一気に口にした。`,
  ],
  proposal: [
    `“Peeta, if I asked you to run away from the district with me, would you?”`,
    `Peeta takes my arm, bringing me to a stop.`,
    `私が本気かどうか、顔を見て確かめる必要もなかった。`,
    `「どうして聞くのかによる。」`,
  ],
};

const escapeDiscussion = {
  district: [
    `“President Snow wasn't convinced by me.`,
    `There's an uprising in District Eight.`,
    `「ここから出なければならない」と私は言う。`,
    `「『私たち』って、あなたと私だけのこと？」`,
  ],
  others: [
    `“No.`,
    `Who else would be going?” he asks.`,
    `「私の家族。」`,
    `「あなたの家族も、来たいなら一緒に。」`,
  ],
  gale: [
    `“Haymitch, maybe,” I say.`,
    `“What about Gale?” he says.`,
    `「わからない。」`,
    `「彼には別の計画があるのかもしれない」と私は言う。`,
  ],
  decision: [
    `Peeta shakes his head and gives me a rueful smile.`,
    `“I bet he does.`,
    `「もちろん、Katniss。僕も行くよ。」`,
    `少しだけ希望がわいてくる。`,
  ],
};

const leaving = {
  hope: [
    `“You will?”`,
    `“Yeah.`,
    `「でも、君が本当に行くとは少しも思っていない」と彼は言う。`,
    `私は腕を乱暴に引き離す。`,
  ],
  challenge: [
    `“Then you don't know me.`,
    `Be ready.`,
    `いつになるかわからない。`,
    `私は歩き出し、彼は一、二歩後ろをついてくる。`,
  ],
  katniss: [
    `“Katniss,” Peeta says.`,
    `I don't slow down.`,
    `彼がそれを悪い考えだと思っているなら、聞きたくない。ほかに方法がないからだ。`,
    `「Katniss、ちょっと待って。」`,
  ],
  catchingUp: [
    `I kick a dirty, frozen chunk of snow off the path and let him catch up.`,
    `The coal dust makes everything look especially ugly.`,
    `「君が望むなら、本当に一緒に行くよ。」`,
    `ただ、Haymitchも交えて、よく話し合ったほうがいいと思う。`,
  ],
};

const strangeNoise = {
  warning: [
    `Make sure we won't be making things worse for everyone.`,
    `He raises his head.`,
    `「あれは何だ？」`,
    `私はあごを上げる。`,
  ],
  square: [
    `I've been so consumed with my own worries, I haven't noticed the strange noise coming from the square.`,
    `A whistling, the sound of an impact, the intake of breath from a crowd.`,
    `「来て」とPeetaが言う。彼の顔は急に険しくなる。`,
    `私はなぜなのかわからない。`,
  ],
  reaction: [
    `I can't place the sound, even guess at the situation.`,
    `But it means something bad to him.`,
    `広場に着くと、何かが起きているのは明らかだが、人が多すぎて見えない。`,
    `Peetaは菓子店の壁際にある木箱に上がり、広場を見ながら私に手を差し出す。`,
  ],
  crate: [
    `I'm halfway up when he suddenly blocks my way.`,
    `“Get down.`,
    `「ここから離れろ！」`,
    `彼はささやいているが、その声には強い命令の響きがある。`,
  ],
};

const squareCrowd = {
  orders: [
    `“What?” I say, trying to force my way back up.`,
    `“Go home, Katniss!`,
    `「すぐに行く、約束する！」と彼は言う。`,
    `何が起きているにせよ、それはひどいことだ。`,
  ],
  pushingThrough: [
    `Whatever it is, it's terrible.`,
    `I yank away from his hand and begin to push my way through the crowd.`,
    `人々の手が私を後ろへ押し戻す。`,
    `人々は低い声でささやく。`,
  ],
  voices: [
    `“Get out of here, girl.”`,
    `“Only make it worse.”`,
    `「何をするつもりだ？」`,
    `「彼を殺させたいのか？」`,
  ],
  determination: [
    `But at this point, my heart is beating so fast and fierce I hardly hear them.`,
    `I only know that whatever waits in the middle of the square is meant for me.`,
    `やっと広場の空いた場所に出ると、自分の考えが正しかったとわかる。`,
    `Peetaも正しかった。`,
  ],
};

const finalScene = {
  discovery: [
    `And those voices were right, too.`,
    `Gale's wrists are bound to a wooden post.`,
    `彼が先ほど撃った野生の七面鳥(shichimenchou, wild turkey)が、首にくぎを打たれて頭上につるされている。`,
    `彼の上着は地面に投げ捨てられ、シャツは引き裂かれている。`,
  ],
  gale: [
    `He slumps unconscious on his knees, held up only by the ropes at his wrists.`,
    `What used to be his back is a raw, bloody slab of meat.`,
    `彼の後ろに立っているのは、見たことのない男だが、制服を見て誰かわかる。`,
    `それは地区の治安部隊の責任者が着る制服だ。`,
  ],
  peacekeeper: [
    `This isn't old Cray, though.`,
    `This is a tall, muscular man with sharp creases in his pants.`,
    `男が腕を上げ、むちを振り上げるのを見て、ようやく状況の全体が少しずつわかってくる。`,
  ],
};

const firstHalf = Object.values(opening).flat()
  .concat(Object.values(planning).flat())
  .concat(Object.values(conversation).flat())
  .concat(Object.values(escapeDiscussion).flat());

const secondHalf = Object.values(leaving).flat()
  .concat(Object.values(strangeNoise).flat())
  .concat(Object.values(squareCrowd).flat())
  .concat(Object.values(finalScene).flat());

const transcript = firstHalf.concat(secondHalf);

console.log(transcript.join("\n"));