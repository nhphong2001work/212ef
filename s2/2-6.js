const transcript = [];

const add = (...sentences) => transcript.push(...sentences);

// The first sign that everything is about to change.
const opening = [
    `In that one slight motion, I see the end of hope, the beginning of the destruction of everything I hold dear in the world.`,
    `I can't guess what form my punishment will take, how wide the net will be cast, but when it is finished, there will most likely be nothing left.`,
    `So you would think that at this moment, I would be in utter (complete) despair.`,
    `Here's what's strange.`
];
add(...opening);

const emotionalShift = {
    relief: `私が一番強く感じているのは、安心した気持ちだった。`,
    decision: `もうこの勝負をやめられるのだ。`
};
add(...Object.values(emotionalShift));

const decisionMaking = [
    `That the question of whether I can succeed in this venture (undertaking) has been answered, even if that answer is a resounding (very strong) no.`,
    `That if desperate (extremely urgent) times call for desperate measures, then I am free to act as desperately as I wish.`,
    `Only not here, not quite yet.`,
    `It's essential to get back to District 12, because the main part of any plan will include my mother and sister, Gale and his family.`
];
add(...decisionMaking);

const peopleToBring = [
    `Peetaも、一緒に来てくれるなら連れて行きたい。`,
    `Haymitchもリストに加える。`
];
add(...peopleToBring);

// Planning an escape means deciding who can be trusted.
const escapePlan = [
    `These are the people I must take with me when I escape into the wild.`,
    `How I will convince them, where we will go in the dead of winter, what it will take to evade capture are unanswered questions.`,
    `But at least now I know what I must do.`,
    `So instead of crumpling (collapsing) to the ground and weeping, I find myself standing up straighter and with more confidence than I have in weeks.`
];
add(...escapePlan);

const publicPerformance = {
    smile: `少しおかしな笑顔だったが、無理に作ったものではなかった。`,
    announcement: `President Snowが観客を静かにさせ、「Capitolで二人の結婚式を開くのはどうだろう」と言ったとき、私は喜びでぼうっとした少女を自然に演じた。`
};
add(...Object.values(publicPerformance));

const weddingConversation = [
    `Caesar Flickerman asks if the president has a date in mind.`,
    `“Oh, before we set a date, we better clear it with Katniss's mother,” says the president.`,
    `The audience gives a big laugh and the president puts his arm around me.`,
    `“Maybe if the whole country puts its mind to it, we can get you married before you're thirty.”`
];
add(...weddingConversation);

const playfulExchange = [
    `「新しい法律を作らないといけないでしょうね」と、私はくすくす笑いながら言う。`,
    `「必要ならそうしよう」と、大統領は秘密を共有するような楽しそうな様子で言った。`
];
add(...playfulExchange);

const partyOpening = [
    `Oh, the fun we two have together.`,
    `The party, held in the banquet room of President Snow's mansion, has no equal.`,
    `The fortyfoot ceiling has been transformed (changed completely) into the night sky, and the stars look exactly as they do at home.`,
    `I suppose they look the same from the Capitol, but who would know?`
];
add(...partyOpening);

const nightSky = {
    cityLights: `この街の明かりが強すぎて、ここでは星が見えない。`,
    musicians: `床と天井の真ん中あたりでは、音楽家たちが白い雲のようなものに乗って浮かんでいたが、何で支えられているのかは見えなかった。`
};
add(...Object.values(nightSky));

const roomDescription = [
    `Traditional dining tables have been replaced by innumerable (too many to count) stuffed sofas and chairs, some surrounding fireplaces, others beside fragrant (pleasant-smelling) flower gardens or ponds filled with exotic fish, so that people can eat and drink and do whatever they please in the utmost (greatest) comfort.`,
    `There's a large tiled area in the center of the room that serves as everything from a dance floor, to a stage for the performers who come and go, to another spot to mingle with the flamboyantly (in a very colorful and noticeable way) dressed guests.`,
    `But the real star of the evening is the food.`,
    `Tables laden with delicacies (special and delicious foods) line the walls.`
];
add(...roomDescription);

const endlessFood = [
    `想像できるものも、今まで考えたこともないものも、すべて目の前に並んでいた。`,
    `牛や豚やヤギが丸ごと焼かれ、串の上でまだ回っていた。`
];
add(...endlessFood);

const foodDetails = [
    `Huge platters of fowl stuffed with savory (salty or spicy, not sweet) fruits and nuts.`,
    `Ocean creatures drizzled in sauces or begging to be dipped in spicy concoctions (mixtures).`,
    `Countless cheeses, breads, vegetables, sweets, waterfalls of wine, and streams of spirits (strong alcoholic drinks) that flicker with flames.`,
    `My appetite has returned with my' desire to fight back.`
];
add(...foodDetails);

const appetite = {
    hunger: `食べることを何週間も心配していたので、今はお腹がぺこぺこだ。`,
    request: `「この部屋にあるものを全部味見したい」とPeetaに言う。`
};
add(...Object.values(appetite));

const peetaReaction = [
    `I can see him trying to read my expression, to figure out my transformation (change).`,
    `Since he doesn't know that President Snow thinks I have failed, he can only assume that I think we have succeeded.`,
    `Perhaps even that I have some genuine happiness at our engagement.`,
    `His eyes reflect his puzzlement (confusion) but only briefly, because we're on camera.`
];
add(...peetaReaction);

const tastingRules = {
    advice: `「それなら、少しずつ食べたほうがいいよ」と彼は言った。`,
    promise: `「わかった。一つの料理につき一口だけにする」と私は言った。`
};
add(...Object.values(tastingRules));

// The first taste quickly changes the plan.
const firstTable = [
    `My resolve is almost immediately broken at the first table, which has twenty or so soups, when I encounter a creamy pumpkin brew sprinkled with slivered (cut into thin pieces) nuts and tiny black seeds.`,
    `“I could just eat this all night!” I exclaim.`,
    `But I don't.`,
    `I weaken again at a clear green broth that I can only describe as tasting like springtime, and again when I try a frothy pink soup dotted with raspberries.`
];
add(...firstTable);

const fashionAttention = {
    gathering: `人々が現れ、名前を交換し、写真を撮り、頬に軽くキスをした。`,
    accessories: `どうやら私のmockingjayのピンが新しい流行になったらしく、何人かが自分のアクセサリーを見せに来た。`
};
add(...Object.values(fashionAttention));

const mockingjayTrend = [
    `My bird has been replicated (copied) on belt buckles, embroidered into silk lapels, even tattooed in intimate (private) places.`,
    `Everyone wants to wear the winner's token (symbol).`,
    `I can only imagine how nuts (very angry) that makes President Snow.`,
    `But what can he do?`
];
add(...mockingjayTrend);

const publicReaction = [
    `ここではThe Gamesが大人気だった。ベリーは恋人を救おうとする必死な少女のしるしにすぎなかったからだ。`,
    `Peetaと私は誰かを探そうとはしなかったが、いつも人々のほうから近づいてきた。`
];
add(...publicReaction);

const partyAttention = [
    `We are what no one wants to miss at the party.`,
    `I act delighted, but I have zero interest in these Capitol people.`,
    `They are only distractions from the food.`,
    `Every table presents new temptations, and even on my restricted one-taste-per-dish regimen (routine), I begin filling up quickly.`
];
add(...partyAttention);

const roastedBird = {
    tasting: `小さな焼き鳥を手に取り、かじると、舌いっぱいにオレンジソースの味が広がった。`,
    reaction: `とてもおいしい。`
};
add(...Object.values(roastedBird));

const foodWaste = [
    `But I make Peeta eat the remainder because I want to keep tasting things, and the idea of throwing away food, as I see so many people doing so casually, is abhorrent (deeply unacceptable) to me.`,
    `After about ten tables I'm stuffed, and we've only sampled a small number of the dishes available.`,
    `Just then my prep team descends on us.`,
    `They're nearly incoherent (unable to speak clearly) between the alcohol they've consumed and their ecstasy (great excitement) at being at such a grand affair (event).`
];
add(...foodWaste);

const prepTeam = {
    question: `「どうして食べていないの？」とOctaviaが尋ねた。`,
    answer: `「食べたけれど、もう一口も入らない」と私は言った。`
};
add(...Object.values(prepTeam));

const strangeAdvice = [
    `They all laugh as if that's the silliest thing they've ever heard.`,
    `“No one lets that stop them!” says Flavius.`,
    `They lead us over to a table that holds tiny stemmed (with a narrow base) wineglasses filled with clear liquid.`,
    `“Drink this!”`
];
add(...strangeAdvice);

const mysteriousDrink = [
    `Peetaがグラスを一つ取って飲もうとすると、みんなが大騒ぎした。`,
    `「ここではだめ！」とOctaviaが叫んだ。`
];
add(...mysteriousDrink);

const explanation = [
    `“You have to do it in there,” says Venia, pointing to doors that lead to the toilets.`,
    `“Or you'll get it all over the floor!”`,
    `Peeta looks at the glass again and puts it together.`,
    `“You mean this will make me puke?”`
];
add(...explanation);

console.log(transcript.join("\n"));

const passage = [];

// The party and its strange customs.
const openin1g = [
    "My prep team laughs hysterically (in an uncontrolled, excited way).",
    "“Of course, so you can keep eating,” says Octavia.",
    "“I've been in there twice already.",
    "Everyone does it, or else how would you have any fun at a feast?”",
    "私は何も言えず、小さなきれいなグラスと、そのグラスが意味することを見つめていた。",
    "Peetaはグラスをテーブルに戻した。その動きは、まるで爆発でもするかのように正確だった。"
];

passage.push(...opening);

const dance = {
    invitation: "“Come on, Katniss, let's dance.”",
    movement:
        "Music filters down from the clouds as he leads me away from the team, the table, " +
        "and out onto the floor.",
    hometown:
        "We know only a few dances at home, the kind that go with fiddle " +
        "(a violin used in folk music) and flute music and require a good deal of space.",
    capitol: "But Effie has shown us some that are popular in the Capitol.",
    slowMusic: "音楽はゆっくりで夢のようだった。Peetaは私を抱き寄せ、ほとんど足を動かさずに円を描くように踊った。",
    simpleDance: "この踊りなら、小さな皿の上でもできそうだった。"
};

passage.push(
    dance.invitation,
    dance.movement,
    dance.hometown,
    dance.capitol,
    dance.slowMusic,
    dance.simpleDance
);

// Peeta begins to explain what is bothering him.
passage.push(
    "We're quiet for a while.",
    "Then Peeta speaks in a strained voice.",
    "“You go along, thinking you can deal with it, thinking maybe they're not so bad, and then—”",
    "He cuts himself off.",
    "私が思い浮かべたのは、母が親から食べ物をもらえない子どもたちを診ているとき、"
        + "台所のテーブルに横たわっていた、やせ細った子どもたちの体だった。",
    "もっと食べ物が必要なのだ。"
);

const memories = [
    "Now that we're rich, she'll send some home with them.",
    "But often in the old days, there was nothing to give and the child was past saving, anyway.",
    "And here in the Capitol they're vomiting (throwing up) for the pleasure of filling their bellies again and again.",
    "Not from some illness of body or mind, not from spoiled food.",
    "パーティーでは、みんながそうする。",
    "それが当たり前なのだ。"
];

passage.push(...memories);

// A memory of Gale's family puts the Capitol's behavior into perspective.
const GaleFamily = {
    firstVisit: "One day when I dropped by to give Hazelle the game, Vick was home sick with a bad cough.",
    familySituation:
        "Being part of Gale's family, the kid has to eat better than ninety percent of the rest of District 12.",
    foodStory:
        "But he still spent about fifteen minutes talking about how they'd opened a can of corn syrup " +
        "from Parcel Day and each had a spoonful on bread and were going to maybe have more later in the week.",
    tea:
        "Hazelleは、せきが楽になるように、お茶に少し入れてもいいと言った。"
        + "でも、ほかの家族ももらわないと、彼は安心できなかった。",
    question: "Galeの家でそうなら、ほかの家ではどうなのだろう。"
};

passage.push(
    GaleFamily.firstVisit,
    GaleFamily.familySituation,
    GaleFamily.foodStory,
    GaleFamily.tea,
    GaleFamily.question
);

const conversation = [
    "“Peeta, they bring us here to fight to the death for their entertainment,” I say.",
    "“Really, this is nothing by comparison.”",
    "“I know.",
    "I know that.",
    "ただ、ときどき、もう耐えられなくなる。",
    "そのせいで……自分が何をするか分からないほどだ。"
];

passage.push(...conversation);

const dangerousThoughts = [
    "He pauses, then whispers, “Maybe we were wrong, Katniss.”",
    "“About what?” I ask.",
    "“About trying to subdue (bring under control) things in the districts,” he says.",
    "My head turns swiftly from side to side, but no one seems to have heard.",
    "カメラチームは貝料理のテーブルで足を止めていた。"
        + "周りで踊っているカップルも、酔っているか、自分たちのことで頭がいっぱいで、気づいていなかった。",
    "「ごめん」と彼は言った。"
];

passage.push(...dangerousThoughts);

// Katniss tries to stop the conversation before anyone notices.
passage.push(
    "He should be.",
    "This is no place to be voicing such thoughts.",
    "“Save it for home,” I tell him.",
    "Just then Portia appears with a large man who looks vaguely familiar.",
    "Portiaは、その男性を新しいゲームメーカーの責任者、Plutarch Heavensbeeだと紹介した。",
    "PlutarchはPeetaに、私と一緒に踊ってもいいかと尋ねた。"
);

const introduction = {
    handover:
        "Peeta's recovered his camera face and good-naturedly passes me over, " +
        "warning the man not to get too attached.",
    reluctance: "I don't want to dance with Plutarch Heavensbee.",
    discomfort: "I don't want to feel his hands, one resting against mine, one on my hip.",
    explanation:
        "I'm not used to being touched, except by Peeta or my family, and I rank Gamemakers " +
        "somewhere below maggots (worm-like young flies) in terms of creatures I want in contact with my skin.",
    distance:
        "彼は私の気持ちに気づいたようで、踊っている間、私と少し距離を保っていた。",
    smallTalk:
        "私たちはパーティーや出し物、食べ物について軽く話した。"
        + "そのあと、彼は訓練中にパンチを避けることについて冗談を言った。"
};

passage.push(
    introduction.handover,
    introduction.reluctance,
    introduction.discomfort,
    introduction.explanation,
    introduction.distance,
    introduction.smallTalk
);

// Katniss finally recognizes the man from the training session.
const punchBowl = [
    "I don't get it, and then I realize he's the man who tripped backward into the punch bowl " +
        "when I shot an arrow at the Gamemakers during the training session.",
    "Well, not really.",
    "I was shooting an apple out of their roast pig's mouth.",
    "But I made them jump.",
    "「ああ、あのときの人ね」と私は笑った。彼がパンチボウルに落ちたことを思い出したのだ。",
    "「そうです。」"
];

passage.push(...punchBowl);

const PlutarchResponse = {
    recovery: "And you'll be pleased to know I've never recovered,” says Plutarch.",
    thought:
        "I want to point out that twenty-two dead tributes (young people chosen to compete in the Games) " +
        "will never recover from the Games he helped create, either.",
    reply: "But I only say, “Good.",
    question: "So, you're the Head Gamemaker this year?",
    honor: "それは大変な名誉でしょうね。",
    job:
        "彼は「ここだけの話、その仕事を引き受ける人はあまりいなかった」と言った。"
};

passage.push(
    PlutarchResponse.recovery,
    PlutarchResponse.thought,
    PlutarchResponse.reply,
    PlutarchResponse.question,
    PlutarchResponse.honor,
    PlutarchResponse.job
);

const newGamemaker = [
    "“So much responsibility as to how the Games turn out.”",
    "Yeah, the last guy's dead, I think.",
    "He must know about Seneca Crane, but he doesn't look the least bit concerned.",
    "“Are you planning the Quarter Quell (a special anniversary edition of the Games) Games already?” I say.",
    "「ええ、もちろんです。」",
    "「実は何年も前から準備されています。」"
];

passage.push(...newGamemaker);

// The next Hunger Games are already being planned.
const planning = {
    arenas: "Arenas aren't built in a day.",
    flavor:
        "But the, shall we say, flavor (character or style) of the Games is being determined now.",
    meeting:
        "Believe it or not, I've got a strategy (a plan for achieving a goal) meeting tonight,” he says.",
    watch:
        "Plutarch steps back and pulls out a gold watch on a chain from a vest pocket.",
    reaction:
        "彼はふたを開け、時間を見て、顔をしかめた。",
    leaving: "「もうすぐ行かなければ」と彼は言った。"
};

passage.push(
    planning.arenas,
    planning.flavor,
    planning.meeting,
    planning.watch,
    planning.reaction,
    planning.leaving
);

const midnight = [
    "He turns the watch so I can see the face.",
    "“It starts at midnight.”",
    "“That seems late for—” I say, but then something distracts me.",
    "Plutarch has run his thumb across the crystal (the glass cover) face of the watch " +
        "and for just a moment an image appears, glowing as if lit by candlelight.",
    "それは、もう一羽のマネシカケスだった。",
    "私のドレスについているピンとまったく同じだった。"
];

passage.push(...midnight);

// The watch reveals something unusual.
const mockingjayWatch = {
    disappearance: "Only this one disappears.",
    closing: "He snaps the watch closed.",
    compliment: "“That's very pretty,” I say.",
    response: "“Oh, it's more than pretty.",
    uniqueness: "それは世界に一つだけの特別なものだった。",
    instruction:
        "私について誰かに聞かれたら、もう家に帰って寝たと言ってほしい。"
};

passage.push(
    mockingjayWatch.disappearance,
    mockingjayWatch.closing,
    mockingjayWatch.compliment,
    mockingjayWatch.response,
    mockingjayWatch.uniqueness,
    mockingjayWatch.instruction
);

const secretMeeting = [
    "The meetings are supposed to be kept secret.",
    "But I thought it'd be safe to tell you.”",
    "“Yes.",
    "Your secret's safe with me,” I say.",
    "彼と握手をすると、彼は小さくお辞儀をした。これはCapitolではよく見られるしぐさだった。",
    "「それでは、来年の夏のゲームで会いましょう、Katniss。」"
];

passage.push(...secretMeeting);

const farewell = {
    wishes:
        "Best wishes on your engagement, and good luck with your mother.”",
    answer: "“I'll need it,” I say.",
    crowd:
        "Plutarch disappears and I wander through the crowd, looking for Peeta, as strangers congratulate me.",
    compliments:
        "On my engagement, on my victory at the Games, on my choice of lipstick.",
    reaction:
        "私は返事をしたが、本当はPlutarchが自慢していた、世界に一つだけのきれいな時計のことを考えていた。",
    suspicion: "その時計には、何か不思議なところがあった。"
};

passage.push(
    farewell.wishes,
    farewell.answer,
    farewell.crowd,
    farewell.compliments,
    farewell.reaction,
    farewell.suspicion
);

// Katniss tries to understand why Plutarch showed her the watch.
const finalThoughts = [
    "Almost clandestine (secret and hidden).",
    "But why?",
    "Maybe he thinks someone else will steal his idea of putting a disappearing mockingjay on a watch face.",
    "Yes, he probably paid a fortune for it and now he can't show it to anyone " +
        "because he's afraid someone will make a cheap, knockoff (cheap copy) version.",
    "Only in the Capitol."
];

passage.push(...finalThoughts);

const completeText = passage.join("\n");
console.log(completeText);