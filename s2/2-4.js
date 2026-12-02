"use strict";

// The journey continues toward District Eleven.
const openingScene = {
  returnToTrain: "We slog back to the train in silence.",
  haymitch: "In the hallway outside my door, Haymitch gives my shoulder a pat and says, “You could do a lot worse, you know.”",
  compartment: "He heads off to his compartment, taking the smell of wine with him.",
  bedroom: "In my room, I remove my sodden (soaked) slippers, my wet robe and pajamas."
};

const roomThoughts = [
  "引き出しにはほかにも服があるが、私は下着のままベッドの掛け布団にもぐり込む。",
  "ハイミッチとの会話を考えながら、暗闇をじっと見つめる。"
];

// The Capitol's expectations are becoming impossible to ignore.
const futureConcerns = [
  "Everything he said was true about the Capitol's expectations, my future with Peeta, even his last comment.",
  "Of course, I could do a lot worse than Peeta.",
  "That isn't really the point, though, is it?",
  "One of the few freedoms we have in District 12 is the right to marry who we want or not marry at all."
];

const marriageQuestions = {
  first: "そして今、その自由さえ私から奪われてしまった。",
  second: "スノー大統領は、私たちに子どもを持つよう強制するのだろうか。"
};

// The annual reaping (the yearly lottery) creates another fear.
const reapingHistory = {
  children: "If we do, they'll have to face the reaping (the yearly lottery) each year.",
  arena: "And wouldn't it be something to see the child of not one but two victors (winners) chosen for the arena?",
  previousGames: "Victors' children have been in the ring before.",
  publicReaction: "It always causes a lot of excitement and generates talk about how the odds are not in that family's favor."
};

const CapitolTheory = [
  "しかし、それがあまりにも頻繁に起こるので、単なる運の問題とは思えない。",
  "ゲイルは、議事堂がわざと抽選 (chūsen, drawing by lot) を操作し、話題を盛り上げていると信じている。"
];

// Haymitch's life offers a warning.
const HaymitchHistory = [
  "Given all the trouble I've caused, I've probably guaranteed any child of mine a spot in the Games.",
  "I think of Haymitch, unmarried, no family, blotting out the world with drink.",
  "He could have had his choice of any woman in the district.",
  "And he chose solitude (being alone)."
];

const descriptionOfLoneliness = {
  correction: "孤独という言葉ではない。そんな言葉は穏やかすぎる。",
  reality: "むしろ、独房 (dokubō, a solitary confinement cell) に閉じ込められているようなものだ。"
};

const memoryOfTheArena = [
  "Was it because, having been in the arena, he knew it was better than risking the alternative?",
  "I had a taste of that alternative when they called Prim's name on reaping day and I watched her walk to the stage to her death.",
  "But as her sister I could take her place, an option forbidden to our mother.",
  "My mind searches frantically (in a panicked rush) for a way out."
];

console.log(
  "スノー大統領に、私の人生をこんなふうに決めさせるわけにはいかない。",
  "たとえ自分の命を絶つことになっても。"
);

// Escape seems like the only possible solution.
const escapePlan = {
  firstThought: "Before that, though, I'd try to run away.",
  disappearance: "What would they do if I simply vanished (disappeared)?",
  forest: "Disappeared into the woods and never came out?",
  family: "Could I even manage to take everyone I love with me, start a new life deep in the wild?"
};

const realityCheck = [
  "可能性はとても低いが、不可能ではない。",
  "私は頭を振って、その考えを追い払う。"
];

// Returning to the present is necessary.
const tourPreparation = [
  "This is not the time to be making wild escape plans.",
  "I must focus on the Victory Tour.",
  "Too many people's fates (future outcomes) depend on my giving a good show.",
  "Dawn comes before sleep does, and there's Effie rapping (knocking) on my door."
];

const morningRoutine = {
  clothes: "引き出しの一番上にある服を適当に着て、食堂車まで重い足取りで向かう。",
  travelDay: "今日は移動日だから、起きる時間は関係ないと思っていたが、昨日の準備は駅に行くためだけだったらしい。"
};

const preparationDialogue = {
  makeover: "Today I'll get the works from my prep team.",
  complaint: "“Why? It's too cold for anything to show,” I grumble.",
  response: "“Not in District Eleven,” says Effie.",
  destination: "District 11."
};

const firstStop = [
  "ここが最初の訪問先だ。",
  "ルーの故郷なので、できればほかの地区から始めたかった。"
];

// The Victory Tour follows a fixed route.
const tourSchedule = [
  "But that's not how the Victory Tour works.",
  "Usually it kicks off in 12 and then goes in descending (decreasing) district order to 1, followed by the Capitol.",
  "The victor's district is skipped and saved for very last.",
  "Since 12 puts on the least fabulous celebration — usually just a dinner for the tributes and a victory rally in the square, where nobody looks like they're having any fun — it's probably best to get us out of the way as soon as possible."
];

const finalDestination = {
  schedule: "今年はヘイミッチが優勝して以来初めて、ツアーの最後の訪問先が12区になる。議事堂はそのために盛大な行事を用意する予定だ。",
  celebration: "12区での最後の行事には、議事堂がお金を出してくれる。"
};

// Breakfast has been prepared for Katniss.
const breakfast = [
  "I try to enjoy the food like Hazelle said.",
  "The kitchen staff clearly wants to please me.",
  "They've prepared my favorite, lamb stew with dried plums, among other delicacies (special foods).",
  "Orange juice and a pot of steaming hot chocolate wait at my place at the table."
];

const mealReaction = [
  "たくさん食べたし、食事に文句はないが、楽しんでいるとは言えない。",
  "「ほかのみんなはどこ？」と私は尋ねる。"
];

// Effie explains why the others are missing.
const diningConversation = {
  question: "“Oh, who knows where Haymitch is,” says Effie.",
  expectation: "I didn't really expect Haymitch, because he's probably just getting to bed.",
  cinna: "“Cinna was up late working on organizing your garment car.",
  wardrobe: "彼は私のために百着以上の服を用意したに違いないわ。"
};

const eveningClothes = "あなたの夕方の服はとても美しいわ。」";

const preparationDetails = [
  "And Peeta's team is probably still asleep.",
  "“Doesn't he need prepping?” I ask.",
  "“Not the way you do,” Effie replies.",
  "What does this mean?"
];

const unwantedTreatment = [
  "男子の中には体毛を残せた者もいたのに、女子は誰もそうではなかった。",
  "小川でペータを洗ったときのことを今でも覚えている。"
];

// The preparation team begins its work.
const groomingMemory = {
  sunlight: "Very blond in the sunlight, once the mud and blood had been washed away.",
  face: "Only his face remained completely smooth.",
  beards: "Not one of the boys grew a beard, and many were old enough to.",
  question: "I wonder what they did to them."
};

const prepTeamCondition = [
  "私の準備チームは、コーヒーを飲み、色とりどりの小さな錠剤を分け合っていて、私よりも疲れているように見える。",
  "私が見る限り、脚の毛のような大事件でもない限り、彼らは正午前には起きない。"
];

// Hair removal was not something Katniss wanted to repeat.
const familiarRoutine = [
  "I was so happy when it grew back in, too.",
  "As if it were a sign that things might be returning to normal.",
  "I run my fingers along the soft, curly down on my legs and give myself over to the team.",
  "None of them are up to their usual chatter, so I can hear every strand being yanked from its follicle (the tiny root of a hair)."
];

const bathingRoutine = {
  first: "顔と髪にクリームを塗られ、強くて嫌なにおいのする液体を入れた浴槽につからなければならない。",
  second: "そのあと、もっと不快ではない別の液体で、さらに二回入浴する。"
};

const treatmentResult = [
  "I'm plucked and scoured and massaged and anointed (covered with oil) until I'm raw.",
  "Flavius tilts up my chin and sighs.",
  "“It's a shame Cinna said no alterations on you.”",
  "“Yes, we could really make you something special,” says Octavia."
];

const stylistsComments = [
  "「彼女がもっと大人になったら」と、ヴェニアは少し厳しい口調で言った。",
  "「そうしたら、彼も私たちに好きにさせるしかないわ。」"
];

// The Capitol's strange fashion choices are difficult to understand.
const possibleAlterations = {
  question: "“When she's older,” says Venia almost grimly. “Then he'll have to let us.”",
  confusion: "Do what?",
  lips: "Blow my lips up like President Snow's?",
  tattoo: "Tattoo my breasts?"
};

const moreAlterations = [
  "胸にタトゥーを入れるの？",
  "肌をマゼンタ色に染めて、宝石を埋め込むの？"
];

const fashionIdeas = [
  "Cut decorative patterns in my face?",
  "Give me curved talons (sharp claws)?",
  "Or cat's whiskers?",
  "I saw all these things and more on the people in the Capitol."
];

const CapitolFashion = [
  "彼らは自分たちが私たちにはどれほど異様に見えるか、本当にわかっていないのだろうか。",
  "昼食の時間になり、エフィー、シナ、ポーシャ、ヘイミッチ、ペータはすでに食事を始めていた。私は重い気持ちで、ほとんど話すことができなかった。"
];

// The others seem much more excited about the tour.
const lunchScene = {
  conversation: "They're raving about the food and how well they sleep on trains.",
  excitement: "Everyone's all full of excitement about the tour.",
  exception: "Well, everyone but Haymitch.",
  hangover: "He's nursing a hangover (the unpleasant feeling after drinking alcohol) and picking at a muffin."
};

const appetite = [
  "私はスープを少しずつかき回し、スプーンで一口か二口食べるだけだった。",
  "自分の将来の夫として決められたペータの顔さえ見られない。もちろん、彼のせいではないとわかっている。"
];

// The conversation continues until the train stops.
const trainInterruption = [
  "People notice, try to bring me into the conversation, but I just brush them off.",
  "At some point, the train stops.",
  "Our server reports it will not just be for a fuel stop — some part has malfunctioned (stopped working properly) and must be replaced.",
  "It will require at least an hour."
];

const EffiesSchedule = [
  "しばらくすると、列車が止まる。",
  "給油だけではなく、故障した部品を交換する必要があると、係員が知らせてくる。"
];

// Effie starts worrying about the delay.
const delayReaction = {
  first: "This sends Effie into a state.",
  schedule: "She pulls out her schedule and begins to work out how the delay will impact every event for the rest of our lives.",
  frustration: "Finally I just can't stand to listen to her anymore.",
  outburst: "“No one cares, Effie!” I snap."
};

const argument = [
  "Everyone at the table stares at me, even Haymitch, who you'd think would be on my side in this matter since Effie drives him nuts.",
  "I'm immediately put on the defensive.",
  "「『もう誰も気にしていない！』と言って、私は立ち上がり、食堂車を出る。」",
  "列車の中は急に息苦しく感じられ、今は本当に気分が悪い。"
];

// Katniss leaves the train to get some fresh air.
const outsideTrain = {
  exit: "I find the exit door, force it open — triggering some sort of alarm, which I ignore — and jump to the ground, expecting to land in snow.",
  weather: "But the air's warm and balmy (pleasantly warm) against my skin.",
  trees: "The trees still wear green leaves.",
  question: "How far south have we come in a day?"
};

const walkingAlongTheTrack = [
  "エフィーに言ったことをすでに後悔しながら、明るい日差しに目を細め、線路沿いを歩く。",
  "今の私の状況は、彼女のせいではない。"
];

// She considers returning to apologize.
const apologyThoughts = [
  "I should go back and apologize.",
  "My outburst (sudden angry reaction) was the height of bad manners, and manners matter deeply to her.",
  "But my feet continue on along the track, past the end of the train, leaving it behind.",
  "An hour's delay."
];

const distanceEstimate = [
  "私は少なくとも片道二十分は歩けるし、十分な時間を残して戻ってこられる。",
  "けれど数百ヤード進んだところで地面に座り、遠くを見つめる。"
];

const thoughtsOfLeaving = [
  "If I had a bow and arrows, would I just keep going?",
  "After a while I hear footsteps behind me.",
  "It'll be Haymitch, coming to chew me out.",
  "It's not like I don't deserve it, but I still don't want to hear it."
];

const warningToTheStranger = [
  "「今は説教を聞く気分じゃない」と、靴のそばにある雑草のかたまりに向かって警告する。",
  "「手短にするよ。」"
];

// Peeta comes to sit beside her.
const PeetaArrives = {
  arrival: "Peeta takes a seat beside me.",
  mistakenIdentity: "“I thought you were Haymitch,” I say.",
  response: "“No, he's still working on that muffin.”",
  artificialLeg: "I watch as Peeta positions his artificial leg."
};

const shortConversation = [
  "「つらい日だね？」",
  "「何でもない」と私は答える。"
];

// Peeta wants to apologize.
const PeetaApology = [
  "He takes a deep breath.",
  "“Look, Katniss, I've been wanting to talk to you about the way I acted on the train.",
  "I mean, the last train.",
  "The one that brought us home."
];

const GaleConversation = [
  "ゲイルと何か関係があることを、僕は知っていた。",
  "正式に君と会う前から、僕は彼に嫉妬していた。」"
];

const PeetaExplanation = {
  fairness: "And it wasn't fair to hold you to anything that happened in the Games.",
  apology: "I'm sorry.”",
  reaction: "His apology takes me by surprise.",
  confession: "It's true that Peeta froze me out after I confessed that my love for him during the Games was something of an act."
};

const reactionToHisApology = [
  "でも、私はそのことを彼のせいにはしない。",
  "アリーナでは、私はその恋愛関係を最大限に利用していた。"
];

// Katniss is still unsure about her own feelings.
const uncertainFeelings = [
  "There had been times when I didn't honestly know how I felt about him.",
  "I still don't, really.",
  "“I'm sorry, too,” I say.",
  "I'm not sure for what exactly."
];

const difficultTruth = [
  "彼のことを自分がどう思っているのか、本当にはわからない時もあった。",
  "今でも、よくわからない。"
];

// Peeta explains that he wants them to become friends.
const friendshipOffer = {
  first: "“There's nothing for you to be sorry about.",
  second: "You were just keeping us alive.",
  third: "But I don't want us to go on like this, ignoring each other in real life and falling into the snow every time there's a camera around.",
  fourth: "So I thought if I stopped being so, you know, wounded, we could take a shot at just being friends,” he says."
};

const KatnissResponse = [
  "「いいよ」と私は答える。",
  "彼の申し出のおかげで、少し気持ちが楽になった。"
];

// The conversation has finally started again.
const finalThoughts = [
  "Less duplicitous (dishonest) somehow.",
  "It would be nice if he'd come to me with this earlier, before I knew that President Snow had other plans and just being friends was not an option for us anymore.",
  "But either way, I'm glad we're speaking again."
];

console.log("Chapter scene data loaded.");


const record = (line) => console.log(line);

// Scene transcript: dialogue, paintings, and the arrival in District Eleven.

const block01 = [
  `“So what's wrong?” he asks.`,
  `I can't tell him.`,
  `I pick at the clump (a compact mass) of weeds.`,
  `“Let's start with something more basic.`,
];
block01.forEach(record);

const block01Translation = {
  first: `「君が僕を救うためなら命をかけると分かっているのに、好きな色も知らないなんて不思議だと思わない？」と彼は言う。`,
  second: `思わず笑みがこぼれる。`,
};
Object.values(block01Translation).forEach(record);

record(`“Green.`);
record(`What's yours?”`);

const block02Details = [
  `“Orange,” he says.`,
  `“Orange?`,
];
block02Details.forEach(record);

record(`「エフィーの髪みたいな色？」と私は言う。`);
record(`「もう少し落ち着いた色だよ」と彼は言う。`);

const block03 = {
  first: `“More like ... sunset.”`,
  second: `Sunset.`,
  third: `I can see it immediately, the rim of the descending sun, the sky streaked with soft shades of orange.`,
  fourth: `Beautiful.`,
};
for (const line of Object.values(block03)) record(line);

const block03Translation = [
  `トラのユリのクッキーを思い出し、Peetaがまた話してくれるようになった今、President Snowのことを最初から全部話したくてたまらない。`,
  `でも、Haymitchはそんなことを望まないと分かっている。`
];
block03Translation.forEach(record);

const block04First = `I'd better stick to small talk.`;
const block04Second = `“You know, everyone's always raving about your paintings.`;
record(block04First);
record(block04Second);

const block04English = {
  third: `I feel bad I haven't seen them,” I say.`,
  fourth: `“Well, I've got a whole train car full.”`,
};
Object.values(block04English).forEach(record);

const block04Japanese = {
  first: `彼は立ち上がり、私に手を差し出す。`,
  second: `「おいで」と彼は言う。`,
};
Object.values(block04Japanese).forEach(record);

const block05 = [
  `It's good to feel his fingers entwined (twisted or linked together) with mine again, not for show but in actual friendship.`,
  `We walk back to the train hand in hand.`,
  `At the door, I remember.`,
  `“I've got to apologize to Effie first.”`,
];
block05.forEach(record);

const block05Translation = {
  first: `「大げさなくらい謝ってもいいよ」とPeetaが言う。`,
  second: `みんながまだ昼食をとっている食堂車に戻ると、私はEffieに謝るが、自分では大げさすぎると思うその謝罪も、彼女にとっては失礼な態度の埋め合わせ(umeawase, compensation)にちょうどよいくらいだろう。`,
};
Object.values(block05Translation).forEach(record);

record(`To her credit, Effie accepts graciously.`);
record(`She says it's clear I'm under a lot of pressure.`);

const block06Details = [
  `And her comments about the necessity of someone attending to the schedule only last about five minutes.`,
  `Really, I've gotten off easily.`,
];
block06Details.forEach(record);

record(`Effieの話が終わると、Peetaは絵を見せるために、私を何両か先の車両へ連れていく。`);
record(`私はどんな絵を想像していたのか、自分でも分からない。`);

const block07 = {
  first: `Larger versions of the flower cookies maybe.`,
  second: `But this is something entirely different.`,
  third: `Peeta has painted the Games.`,
  fourth: `Some you wouldn't get right away, if you hadn't been with him in the arena yourself.`,
};
for (const line of Object.values(block07)) record(line);

const block07Translation = [
  `洞窟のすき間から水がしたたり落ちる様子。`,
  `乾いた池の底。`
];
block07Translation.forEach(record);

const block08First = `A pair of hands, his own, digging for roots.`;
const block08Second = `Others any viewer would recognize.`;
record(block08First);
record(block08Second);

const block08English = {
  third: `The golden horn called the Cornucopia (a horn-shaped container symbolizing abundance).`,
  fourth: `Clove arranging the knives inside her jacket.`,
};
Object.values(block08English).forEach(record);

const block08Japanese = {
  first: `その一つは、ブロンドで緑の目をした、Glimmerと思われる獣だった。うなり声を上げながら、私たちに向かってくる。`,
  second: `そして、私。`,
};
Object.values(block08Japanese).forEach(record);

const block09 = [
  `I am everywhere.`,
  `High up in a tree.`,
  `Beating a shirt against the stones in the stream.`,
  `Lying unconscious in a pool of blood.`,
];
block09.forEach(record);

const block09Translation = {
  first: `一つはどれだか分からないが、Peetaの熱が高かったときの私の姿なのかもしれず、私の目とまったく同じ銀色がかった灰色の霧から現れている。`,
  second: `「どう思う？」と彼が尋ねる。`,
};
Object.values(block09Translation).forEach(record);

record(`“I hate them,” I say.`);
record(`I can almost smell the blood, the dirt, the unnatural breath of the mutt.`);

const block10Details = [
  `“All I do is go around trying to forget the arena and you've brought it, back to life.`,
  `How do you remember these things so exactly?”`,
];
block10Details.forEach(record);

record(`「毎晩、夢に見るんだ」と彼は言う。`);
record(`彼の言いたいことは分かる。`);

const block11 = {
  first: `Nightmares (frightening dreams) — which I was no stranger to before the Games — now plague me whenever I sleep.`,
  second: `But the old standby, the one of my father being blown to bits in the mines, is rare.`,
  third: `Instead I relive versions of what happened in the arena.`,
  fourth: `My worthless attempt to save Rue.`,
};
for (const line of Object.values(block11)) record(line);

const block11Translation = [
  `Peetaが血を流して死にかけている姿。`,
  `私の手の中で、ふくらんだGlimmerの体が崩れていく。`
];
block11Translation.forEach(record);

const block12First = `Cato's horrific end with the muttations (genetically altered creatures).`;
const block12Second = `These are the most frequent visitors.`;
record(block12First);
record(block12Second);

const block12English = {
  third: `“Me, too.`,
  fourth: `Does it help?`,
};
Object.values(block12English).forEach(record);

const block12Japanese = {
  first: `それを絵に描けば、忘れられるの？`,
  second: `「分からない。」`,
};
Object.values(block12Japanese).forEach(record);

const block13 = [
  `I think I'm a little less afraid of going to sleep at night, or I tell myself I am,” he says.`,
  `“But they haven't gone anywhere.”`,
  `“Maybe they won't.`,
  `Haymitch’s haven't.`,
];
block13.forEach(record);

const block13Translation = {
  first: `Haymitchはそう言わないが、暗い場所で眠りたがらないのはそのためだと思う。`,
  second: `「いや。」`,
};
Object.values(block13Translation).forEach(record);

record(`But for me, it's better to wake up with a paintbrush than a knife in my hand,” he says.`);
record(`“So you really hate them?”`);

const block14Details = [
  `“Yes.`,
  `But they're extraordinary.`,
];
block14Details.forEach(record);

record(`「本当に」と私は言う。`);
record(`実際、その通りだ。`);

const block15 = {
  first: `But I don't want to look at them anymore.`,
  second: `“Want to see my talent?`,
  third: `Cinna did a great job on it.”`,
  fourth: `Peeta laughs.`,
};
for (const line of Object.values(block15)) record(line);

const block15Translation = [
  `「またあとで」と彼は言う。`,
  `列車が動き出し、窓の外では景色が流れていく。`
];
block15Translation.forEach(record);

const block16First = `“Come on, we're almost to District Eleven.`;
const block16Second = `Let's go take a look at it.”`;
record(block16First);
record(block16Second);

const block16English = {
  third: `We go down to the last car on the train.`,
  fourth: `There are chairs and couches to sit on, but what's wonderful is that the back windows retract (pull back or withdraw) into the ceiling so you're riding outside, in the fresh air, and you can see a wide sweep of the landscape.`,
};
Object.values(block16English).forEach(record);

const block16Japanese = {
  first: `乳牛の群れが草を食べている、広くて何もない畑が続いている。`,
  second: `木が多い私たちの故郷とはまったく違う。`,
};
Object.values(block16Japanese).forEach(record);

const block17 = [
  `We slow slightly and I think we might be coming in for another stop, when a fence rises up before us.`,
  `Towering at least thirty-five feet in the air and topped with wicked coils of barbed (fitted with sharp points) wire, it makes ours back in District 12 look childish.`,
  `My eyes quickly inspect the base, which is lined with enormous metal plates.`,
  `There would be no burrowing (digging underground) under those, no escaping to hunt.`,
];
block17.forEach(record);

const block17Translation = {
  first: `その先には見張り台があり、間隔(kankaku, interval)をあけて並んでいる。武装した(busō shita, armed)警備員がいて、周りの野花の畑にはまったく似合わない。`,
  second: `「これは珍しいね」とPeetaが言う。`,
};
Object.values(block17Translation).forEach(record);

record(`Rue did give me the impression that the rules in District 11 were more harshly enforced.`);
record(`But I never imagined something like this.`);

const block18Details = [
  `Now the crops begin, stretched out as far as the eye can see.`,
  `Men, women, and children wearing straw hats to keep off the sun straighten up, turn our way, take a moment to stretch their backs as they watch our train go by.`,
];
block18Details.forEach(record);

record(`遠くに果樹園(kajuen, orchard)が見え、Rueは木の一番高い枝から果物を集める仕事をしていたのだろうかと思う。`);
record(`小さな小屋の集まりがあちこちに現れるが、Seamの家と比べればずっと立派なものの、どこも人がいない。`);

const block19 = {
  first: `Every hand must be needed for the harvest.`,
  second: `On and on it goes.`,
  third: `I can't believe the size of District 11.`,
  fourth: `“How many people do you think live here?” Peeta asks.`,
};
for (const line of Object.values(block19)) record(line);

const block19Translation = [
  `私は首を横に振る。`,
  `学校では、ここは大きな地区だと教わるだけだ。`
];
block19Translation.forEach(record);

const block20First = `No actual figures on the population.`;
const block20Second = `But those kids we see on camera waiting for the reaping (the selection of tributes) each year, they can't be but a sampling of the ones who actually live here.`;
record(block20First);
record(block20Second);

const block20English = {
  third: `What do they do?`,
  fourth: `Have preliminary drawings?`,
};
Object.values(block20English).forEach(record);

const block20Japanese = {
  first: `先に当選者を決めて、その子たちが群衆の中にいるようにするのだろうか。`,
  second: `いったいどうしてRueが、代わりに立つ者など風しかいないあの舞台に立つことになったのだろう。`,
};
Object.values(block20Japanese).forEach(record);

const block21 = [
  `I begin to weary of the vastness (great size or extent), the endlessness of this place.`,
  `When Effie comes to tell us to dress, I don't object.`,
  `I go to my compartment and let the prep team do my hair and makeup.`,
  `Cinna comes in with a pretty orange frock (a dress) patterned with autumn leaves.`,
];
block21.forEach(record);

const block21Translation = {
  first: `Peetaはこの色をとても気に入るだろうと思う。`,
  second: `EffieはPeetaと私を集め、その日の予定を最後にもう一度説明する。`,
};
Object.values(block21Translation).forEach(record);

record(`In some districts the victors ride through the city while the residents cheer.`);
record(`But in 11 — maybe because there's not much of a city to begin with, things being so spread out, or maybe because they don't want to waste so many people while the harvest is on — the public appearance is confined to the square.`);

const block22Details = [
  `It takes place before their Justice Building, a huge marble structure.`,
  `Once, it must have been a thing of beauty, but time has taken its toll.`,
];
block22Details.forEach(record);

record(`テレビでさえ、ツタが崩れかけた建物の正面を覆い、屋根が傾いているのが見える。`);
record(`広場の周りには古びた店が並び、そのほとんどが閉まっている。`);

const block23 = {
  first: `Wherever the wellto-do live in District 11, it's not here.`,
  second: `Our entire public performance will be staged outside on what Effie refers to as the verandah (a roofed porch), the tiled expanse between the front doors and the stairs that's shaded by a roof supported by columns.`,
  third: `Peeta and I will be introduced, the mayor of 11 will read a speech in our honor, and we'll respond with a scripted (written in advance) thank-you provided by the Capitol.`,
  fourth: `If a victor had any special allies among the dead tributes, it is considered good form to add a few personal comments as well.`,
};
for (const line of Object.values(block23)) record(line);

const block23Translation = [
  `本当はRueとThreshについても話すべきだが、家で何度書こうとしても、二人のことを話すと感情を抑えられなくなり、目の前の紙には何も書けなかった。`,
  `幸い、Peetaはすでに短い文章を考えていて、少し直せば二人分の言葉として使える。`
];
block23Translation.forEach(record);

const block24First = `At the end of the ceremony, we'll be presented with some sort of plaque (a flat commemorative plate), and then we can withdraw to the Justice Building, where a special dinner will be served.`;
const block24Second = `As the train is pulling into the District 11 station, Cinna puts the finishing touches on my outfit, switching my orange hairband for one of metallic gold and securing the mockingjay pin I wore in the arena to my dress.`;
record(block24First);
record(block24Second);

const block24English = {
  third: `There's no welcoming, committee on the platform, just a squad of eight Peacekeepers who direct us into the back of an armored truck.`,
  fourth: `Effie sniffs as the door clanks closed behind us.`,
};
Object.values(block24English).forEach(record);

const block24Japanese = {
  first: `「全員ではないよ、Effie」と私は思う。`,
  second: `「私だけだ。」`,
};
Object.values(block24Japanese).forEach(record);

const block25 = [
  `Just me, I think.`,
  `The truck lets us out at the back of the Justice Building.`,
  `We're hurried inside.`,
  `I can smell an excellent meal being prepared, but it doesn't block out the odors of mildew (a type of mold) and rot.`,
];
block25.forEach(record);

const block25Translation = {
  first: `周りを見る時間はまったく与えられなかった。`,
  second: `広場で国歌が始まるのが聞こえ、私たちは正面玄関へ急いで向かう。`,
};
Object.values(block25Translation).forEach(record);

record(`Someone clips a microphone on me.`);
record(`Peeta takes my left hand.`);

const block26Details = [
  `The mayor's introducing us as the massive doors open with a groan.`,
  `“Big smiles!” Effie says, and gives us a nudge.`,
];
block26Details.forEach(record);

record(`私たちの足が前へと動き始める。`);
record(`いよいよだ。`);

const block27 = {
  first: `This is where I have to convince everybody how in love I am with Peeta, I think.`,
  second: `The solemn (serious and formal) ceremony is pretty tightly mapped out, so I'm not sure how to do it.`,
  third: `It's not a time for kissing, but maybe I can work one in.`,
  fourth: `There's loud applause, but none of the other responses we got in the Capitol, the cheers and whoops (shouts of excitement) and whistles.`,
};
for (const line of Object.values(block27)) record(line);

const block27Translation = [
  `屋根のあるベランダを歩いていくと、屋根が終わり、強い日差しの中、大理石(dairiseki, marble)の大きな階段の上に立つ。`,
  `目が光に慣れると、広場の建物には、荒れた様子を隠すための旗が飾られているのが見えた。`
];
block27Translation.forEach(record);

record(`It's packed with people, but again, just a fraction of the number who live here.`);

const stage = {
  platform: `As usual, a special platform has been constructed at the bottom of the stage for the families of the dead tributes.`,
  threshFamily: `On Thresh's side, there's only an old woman with a hunched (bent forward) back and a tall, muscular girl I'm guessing is his sister.`,
  rueFamily: `On Rue's ... I'm not prepared for Rue's family.`,
  parents: `Her parents, whose faces are still fresh with sorrow.`
};

const rueSiblings = `彼女の5人の弟や妹は、彼女によく似ていた。`;
const rueAppearance = `細い体つきと、明るく輝く茶色の目。`;

const openingScene2 = [
  `They form a flock (group of birds) of small dark birds.`,
  `The applause dies out and the mayor gives the speech in our honor.`,
  `Two little girls come up with tremendous bouquets of flowers.`,
  `Peeta does his part of the scripted (prepared in advance) reply and then I find my lips moving to conclude it.`
];

const preparation = `幸い、母とPrimが何度も練習してくれたので、眠っていても言えるくらいだ。`;
const personalNotes = `Peetaは自分の言葉をカードに書いていたが、それを取り出さなかった。`;

const peetaSpeech = {
  introduction: `Instead he speaks in his simple, winning style about Thresh and Rue making it to the final eight, about how they both kept me alive—thereby keeping him alive—and about how this is a debt we can never repay.`,
  hesitation: `And then he hesitates before adding something that wasn't written on the card.`,
  concern: `Maybe because he thought Effie might make him remove it.`,
  promise: `“It can in no way replace your losses, but as a token of our thanks we'd like for each of the tributes' families from District Eleven to receive one month of our winnings every year for the duration (length of time) of our lives.”`
};

const audienceReaction = `人々は思わず、驚きの声やざわめきを上げた。`;
const historicalContext = `Peetaがしたことには、これまで例がなかった。`;

const questions = [
  `I don't even know if it's legal.`,
  `He probably doesn't know, either, so he didn't ask in case it isn't.`,
  `As for the families, they just stare at us in shock.`,
  `Their lives were changed forever when Thresh and Rue were lost, but this gift will change them again.`
];

const financialSupport = [
  `優勝者の賞金の一か月分があれば、家族は一年間暮らせるだろう。`,
  `私たちが生きている限り、彼らがお腹をすかせることはない。`
];

let reaction = `I look at Peeta and he gives me a sad smile.`;
const rememberedVoice = `I hear Haymitch's voice.`;
const haymitchComment = `“You could do a lot worse.”`;
const realization = `At this moment, it's impossible to imagine how I could do any better.`;

const kiss = `この贈り物は……本当に完璧だ。`;
const affection = `だから、つま先立ちになって彼にキスをしても、無理をしているようには感じなかった。`;

const ceremonyDetails = {
  plaque: `The mayor steps forward and presents us each with a plaque (commemorative plate) that's so large I have to put down my bouquet to hold it.`,
  ending: `The ceremony's about to end when I notice one of Rue's sisters staring at me.`,
  description: `She must be about nine and is almost an exact replica of Rue, down to the way she stands with her arms slightly extended.`,
  expression: `Despite the good news about the winnings, she's not happy.`
};

const girlsExpression = `実際、彼女の目には、私を責める気持ちが表れていた。`;
const uncomfortableQuestion = `私がRueを助けられなかったからだろうか。`;

const realizationOfGuilt = [
  `No.`,
  `It's because I still haven't thanked her, I think.`,
  `A wave of shame rushes through me.`,
  `The girl is right.`
];

const responsibility = `Peetaにすべてを任せて、何も言わずにここに立っているなんて、どうしてできるだろう。`;
const rueMemory = `もしRueが勝っていたら、私の死を黙って見過ごすことは決してなかったはずだ。`;

const flowers = `I remember how I took care in the arena to cover her with flowers, to make sure her loss did not go unnoticed.`;
const gesture = `But that gesture will mean nothing if I don't support it now.`;
const interruption = `“Wait!”`;
const movement = `I stumble forward, pressing the plaque to my chest.`;

const speechDeadline = `私が話すために与えられた時間はもう過ぎていたが、それでも何かを言わなければならない。`;
const obligation = `私はあまりにも多くの借りがある。`;

const confession = [
  `And even if I had pledged (promised) all my winnings to the families, it would not excuse my silence today.`,
  `“Wait, please.”`,
  `I don't know how to start, but once I do, the words rush from my lips as if they've been forming in the back of my mind for a long time.`,
  `“I want to give my thanks to the tributes of District Eleven,” I say.`
];

const womenOnStage = `Threshの側にいる二人の女性を見る。`;
const firstWords = `「Threshとは、一度だけ話したことがあります。」`;

const threshMemories = [
  `Just long enough for him to spare (let live) my life.`,
  `I didn't know him, but I always respected him.`,
  `For his power.`,
  `For his refusal to play the Games on anyone's terms but his own.`
];

const careersAndThresh = `最初からCareerたちは彼を仲間にしようとしたが、彼は応じなかった。`;
const respect = `その点を私は尊敬していた。`;

const oldWoman = `For the first time the old hunched woman — is she Thresh's grandmother? — raises her head and the trace of a smile plays on her lips.`;

const silentAudience = {
  observation: `The crowd has fallen silent now, so silent that I wonder how they manage it.`,
  explanation: `They must all be holding their breath.`,
  movement: `I turn to Rue's family.`,
  confession: `“But I feel as if I did know Rue, and she'll always be with me.`
};

const rueConnection = `でも、Rueのことは知っていたように感じるし、彼女はこれからもずっと私の心の中にいる。`;
const beautifulThings = `美しいものを見るたびに、彼女を思い出す。`;

const memoriesOfRue = [
  `I see her in the yellow flowers that grow in the Meadow by my house.`,
  `I see her in the mockingjays that sing in the trees.`,
  `But most of all, I see her in my sister, Prim.`,
  `My voice is undependable, but I am almost finished.`
];

const gratitudeForChildren = `「あなたたちの子どもたちに感謝します。」`;
const addressTheCrowd = `私はあごを上げて、群衆に向き直った。`;

const finalThanks = `“And thank you all for the bread.”`;
const vulnerableMoment = `I stand there, feeling broken and small, thousands of eyes trained on me.`;
const pause = `There's a long pause.`;
const firstWhistle = `Then, from somewhere in the crowd, someone whistles Rue's four-note mocking-jay tune.`;

const orchardSignal = `果樹園（kajuen, orchard）での仕事が終わったことを知らせる合図だった。`;
const arenaSignal = `アリーナで安全を意味する合図だった。`;

const whistler = [
  `By the end of the tune, I have found the whistler, a wizened (old and wrinkled) old man in a faded red shirt and overalls.`,
  `His eyes meet mine.`,
  `What happens next is not an accident.`,
  `It is too well executed to be spontaneous (unplanned), because it happens in complete unison (all together).`
];

const salute = `群衆の一人ひとりが、左手の真ん中の三本の指を唇に当て、私に向かって差し出した。`;
const districtTradition = `それはDistrict 12の合図で、アリーナでRueに最後の別れを告げたときのものだった。`;

const snowAndTheDistricts = [
  `If I hadn't spoken to President Snow, this gesture might move me to tears.`,
  `But with his recent orders to calm the districts fresh in my ears, it fills me with dread.`,
  `What will he think of this very public salute to the girl who defied the Capitol?`,
  `The full impact of what I've done hits me.`
];

const unintendedAction = `私はただ感謝を伝えたかっただけなのに、危険な行動を引き起こしてしまった。`;
const dangerousMessage = `District 11の人々による、反抗（hankō, dissent）のしるしだった。`;

const politicalConsequences = [
  `This is exactly the kind of thing I am supposed to be defusing (making less dangerous)!`,
  `I try to think of something to say to undermine what has just happened, to negate it, but I can hear the slight burst of static (radio interference) indicating my microphone has been cut off and the mayor has taken over.`,
  `Peeta and I acknowledge a final round of applause.`,
  `He leads me back toward the doors, unaware that anything has gone wrong.`
];

const dizziness = `私は気分がおかしくなり、少し立ち止まらなければならなかった。`;
const sunlight = `明るい日差しの小さな光が、目の前で踊るように見えた。`;

const shortConversation1 = [
  `“Are you all right?” Peeta asks.`,
  `“Just dizzy.`,
  `The sun was so bright,” I say.`,
  `I see his bouquet.`
];

const forgottenFlowers = `「花を置き忘れた」と、私は小さな声で言った。`;
const peetaOffers = `「僕が取ってくるよ」と彼は言った。`;

const finalMoments = {
  response: `“I can,” I answer.`,
  building: `We would be safe inside the Justice Building by now, if I hadn't stopped, if I hadn't left my flowers.`,
  view: `Instead, from the deep shade of the verandah (porch), we see the whole thing.`,
  approach: `A pair of Peacekeepers dragging the old man who whistled to the top of the steps.`
};

const execution = `彼を群衆の前でひざまずかせる（hizamazukaseru, make kneel）。`;
const finalShot = `そして、彼の頭を撃ち抜く（uchinuku, shoot through）。`;

console.log(stage.platform);
console.log(peetaSpeech.promise);
console.log(finalMoments.view);