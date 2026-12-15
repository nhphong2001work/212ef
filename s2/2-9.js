// Someone gives my shoulder a shake and I sit up.
// I've fallen asleep with my face on the table.
const openingDetails = [
  `白い布が、傷のないほうの頬に跡を残している。`,
  `もう片方の頬は、Threadにむちで打たれた場所がひどく痛む。`
];

const morningScene = {
  gale: `Gale's dead to the world, but his fingers are locked around mine.`,
  bread: `I smell fresh bread and turn my stiff neck to find Peeta looking down at me with such a sad expression.`,
  observation: `彼は少し前から、私たちを見ていたような気がする。`,
  peeta: `「もう上で寝なさい、Katniss。彼のことは私が見ているから」とPeetaは言う。`
};

const conversation = [
  `“Peeta. About what I said yesterday, about running—” I begin.`,
  `“I know,” he says.`,
  `「説明することは何もない」と彼は言う。`,
  `淡い雪の朝の光の中、カウンターにパンが置かれているのが見える。`
];

const thingsINotice = {
  expression: `The blue shadows under his eyes.`,
  sleep: `I wonder if he slept at all.`,
  thought: `あまり長くは眠れなかったはずだ。`,
  memory: `昨日、彼が私と一緒に行くと言ったことや、Galeを守るために隣に立ったこと、そして私がほとんど何も返していないのに、彼がすべてを私と一緒にしようとしてくれていることを思い出す。`
};

const decision = [
  `No matter what I do, I'm hurting someone.`,
  `“Peeta—”`,
  `「もう寝なさい、いい？」と彼は言う。`,
  `階段を手探りで上がり、布団にもぐると、すぐに眠りに落ちた。`
];

const nightmare = {
  beginning: `At some point, Clove, the girl from District 2, enters my dreams.`,
  chase: `She chases me, pins me to the ground, and pulls out a knife to cut my face.`,
  wound: `ナイフは頬に深く入り、大きな傷を作る。`,
  change: `それからCloveは変わり始める。顔は長くなって鼻先のようになり、皮膚から黒い毛が生え、爪は長いかぎ爪へと伸びるが、目だけは変わらない。`
};

const muttTransformation = [
  `She becomes the mutta-tion form of herself, the wolflike creation of the Capitol that terrorized us the last night in the arena.`,
  `Tossing back her head, she lets out a long, eerie howl that is picked up by other mutts nearby.`,
  `Cloveは傷から流れる血をなめ始め、一度なめるたびに顔に新たな痛みが走る。`,
  `私は声にならない叫び声を上げて目を覚まし、汗をかきながら震えている。`
];

const wakingUp = {
  memory: `Cradling my damaged cheek in my hand, I remind myself that it was not Clove but Thread who gave me this wound.`,
  wish: `I wish that Peeta were here to hold me, until I remember I'm not supposed to wish, that anymore.`,
  choice: `私はGaleと反乱を選んだ。Peetaとの未来は、Capitolが決めたことであって、私が望んだことではない。`,
  recovery: `目の周りの腫れは引き、少し目を開けられるようになった。`
};

const stormOutside = [
  `I push aside the curtains and see the snowstorm has strengthened to a full-out blizzard.`,
  `There's nothing but whiteness and the howling wind that sounds remarkably like the muttations.`,
  `私は、激しい風と深く積もる雪をもたらす吹雪を歓迎する。`,
  `これなら、本当のオオカミ、つまりPeacekeepersたちが私の家に来るのを防げるかもしれない。`
];

// Time to think and make a plan.
const possibleFuture = {
  firstThought: `A few days to think.`,
  secondThought: `To work out a plan.`,
  people: `GaleとPeetaとHaymitchが、みんなそばにいる。`,
  gift: `この吹雪は贈り物だ。`
};

const newLife = [
  `Before I go down to face this new life, though, I take some time making myself acknowledge what it will mean.`,
  `Less than a day ago, I was prepared to head into the wilderness (a wild area with few people) with my loved ones in midwinter, with the very real possibility of the Capitol pursuing us.`,
  `あの計画は、どこから見ても危険なものだった。`,
  `しかし今、私はそれ以上に危険なことをしようとしている。`
];

const dangerAhead = {
  rebellion: `Fighting the Capitol assures their swift retaliation (an act of revenge).`,
  arrest: `I must accept that at any moment I can be arrested.`,
  arrival: `昨夜のようにドアがノックされ、私を連れ去るためにPeacekeepersの一団がやって来る。`,
  torture: `拷問を受けるかもしれない。`
};

const possiblePunishment = [
  `Mutilation (serious damage to the body).`,
  `A bullet through my skull in the town square, if I'm fortunate enough to go that quickly.`,
  `Capitolには、人を殺すためのさまざまな方法がある。`,
  `こうしたことを想像すると恐ろしい。でも考えてみれば、どれもずっと頭の片すみにあった。`
];

const pastExperiences = {
  games: `I've been a tribute (a person chosen for the Games) in the Games.`,
  president: `Been threatened by the president.`,
  whipping: `顔をむちで打たれた。`,
  target: `私はすでに狙われている。`
};

const familyAtRisk = [
  `Now comes the harder part.`,
  `I have to face the fact that my family and friends might share this fate.`,
  `Prim.`,
  `Primのことを考えるだけで、私の決意はすべて崩れてしまう。`
];

const fear = {
  responsibility: `It's my job to protect her.`,
  panic: `I pull the blanket up over my head, and my breathing is so rapid I use up all the oxygen and begin to choke for air.`,
  promise: `CapitolにPrimを傷つけさせるわけにはいかない。`,
  realization: `そのとき、私は気づく。`
};

const primsPast = [
  `They already have.`,
  `They have killed her father in those wretched mines.`,
  `彼女が飢え死にしそうになったときも、彼らは何もしなかった。`,
  `彼女を出場者に選び、その後、姉がゲームで死ぬまで戦うのを見せた。`
];

const comparison = {
  prim: `She has been hurt far worse than I had at the age of twelve.`,
  rue: `And even that pales (seems less important) in comparison with Rue's life.`,
  air: `窓ガラスのすき間から入る冷たい空気を吸い込みながら、毛布を押しのける。`,
  reason: `Prim... Rue... 私が戦おうとする理由は、まさに彼女たちではないだろうか。`
};

const reasonsToFight = [
  `彼女たちにされたことはひどく間違っていて、正当化できないほど悪い。だから戦うしかないのではないか。`,
  `誰にも、彼女たちが受けたような扱いをする権利はないからではないか。`,
  `Yes.`,
  `恐怖に飲み込まれそうなとき、思い出すべきなのはこれだ。`
];

const purpose = {
  meaning: `What I am about to do, whatever any of us are forced to endure, it is for them.`,
  district: `It's too late to help Rue, but maybe not too late for those five little faces that looked up at me from the square in District 11.`,
  rory: `RoryとVickとPosyには、まだ間に合う。`,
  prim: `Primにも、まだ間に合う。`
};

const galesIdea = [
  `Gale is right.`,
  `If people have the courage, this could be an opportunity.`,
  `彼はまた、私が始めたのだから、私にはもっと多くのことができるという点でも正しい。`,
  `ただ、具体的に何をすべきかは、まったく分からない。`
];

const firstStep = {
  choice: `But deciding not to run away is a crucial first step.`,
  shower: `I take a shower, and this morning my brain is not assembling lists of supplies for the wild, but trying to figure out how they organized that uprising in District 8.`,
  people: `多くの人が、はっきりとCapitolに逆らって行動していた。`,
  question: `計画されていたのか、それとも長年の憎しみや不満が一気に爆発しただけなのか。`
};

const districtQuestions = [
  `How could we do that here?`,
  `Would the people of District 12 join in or lock their doors?`,
  `昨日、Galeがむち打たれた後、広場から人々はすぐにいなくなった。`,
  `でも、それはみんな無力だと感じていて、何をすればいいか分からないからではないだろうか。`
];

const leadership = {
  guidance: `We need someone to direct us and reassure us this is possible.`,
  doubt: `And I don't think I'm that person.`,
  catalyst: `私は反乱のきっかけになったかもしれない。でも、リーダーには強い信念が必要で、私はまだ自分でも完全に賛成しているわけではない。`,
  courage: `揺るがない勇気を持つ人。でも私は、自分の勇気を見つけるだけでも苦労している。`
};

const wordsAndCourage = [
  `Someone with clear and persuasive (able to convince people) words, and I'm so easily tongue-tied (unable to speak easily).`,
  `Words.`,
  `言葉について考えると、Peetaのことを思い出す。`,
  `人々は彼の言葉をすべて受け入れている。`
];

const peetaAndWords = {
  influence: `He could move a crowd to action, I bet, if he chose to.`,
  expression: `Would find the things to say.`,
  thought: `でも、彼はそんなことを考えたこともないだろう。`,
  downstairs: `階下では、母とPrimが元気のないGaleの世話をしている。`
};

const treatment = [
  `The medicine must be wearing off, by the look on his face.`,
  `I brace myself for another fight but try to keep my voice calm.`,
  `「もう一度、注射をしてくれない？」`,
  `「必要ならするわ。`
];

const snowCoat = {
  explanation: `We thought we'd try the snow coat first,” says my mother.`,
  bandages: `She has removed his bandages.`,
  heat: `背中から熱が出ているのが、目で見て分かるほどだ。`,
  cloth: `母は赤く腫れた肌にきれいな布を置き、Primにうなずく。`
};

const mixture = [
  `Prim comes over, stirring what appears to be a large bowl of snow.`,
  `But it's tinted a light green and gives off a sweet, clean scent.`,
  `雪の薬だ。`,
  `Primはその薬を慎重にすくい、布の上にのせ始める。`
];

const galesRelief = {
  sound: `I can almost hear the sizzle (a hissing sound) of Gale's tormented skin meeting the snow mixture.`,
  reaction: `His eyes flutter open, perplexed (confused), and then he lets out a sound of relief.`,
  mother: `「雪があってよかったわ」と母が言う。`,
  summer: `真夏にむち打ちの傷を治すのはどんな感じだろうと考える。焼けつくような暑さと、水道から出るぬるい水しかない。`
};

const warmWeather = [
  `“What did you do in warm months?” I ask.`,
  `A crease appears between my mother's eyebrows as she frowns.`,
  `「ハエが来ないようにしていたわ。」`,
  `そのことを考えると、胃がむかむかする。`
];

const healing = {
  cloth: `She fills a handkerchief with the snow-coat mixture and I hold it to the weal (a raised mark left by a blow) on my cheek.`,
  relief: `Instantly the pain withdraws.`,
  explanation: `雪の冷たさだけでなく、母が加えた薬草の汁にも、痛みを感じにくくする効果がある。`,
  reaction: `「ああ。」`
};

const questions = [
  `That's wonderful.`,
  `Why didn't you put this on him last night?`,
  `「まず傷が落ち着くのを待つ必要があったの」と母は言う。`,
  `それがどういう意味なのか正確には分からない。でも、うまくいくのなら、母に質問する必要はない。`
];

const apology = {
  confidence: `She knows what she's doing, my mother.`,
  regret: `I feel a pang of remorse (deep regret) about yesterday, the awful things I yelled at her as Peeta and Haymitch dragged me from the kitchen.`,
  firstWords: `「ごめんなさい。`,
  explanation: `昨日、あなたに大声で怒鳴ってしまったこと。`
};

const mothersReply = [
  `“I've heard worse,” she says.`,
  `“You've seen how people are, when someone they love is in pain.”`
];

console.log(openingDetails);
console.log(morningScene);
console.log(nightmare);
console.log(purpose);
console.log(mothersReply);