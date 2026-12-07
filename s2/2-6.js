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