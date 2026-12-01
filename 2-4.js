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