const opening = [
    "“No!” I cry, and spring forward.",
    "It's too late to stop the arm from descending, and I instinctively know I won't have the power to block it.",
    "私は、むちとGaleの間に飛び込んだ。",
    "彼の傷ついた体をできるだけ守ろうと、両腕を広げた。だから、むちをそらすものは何もなかった。"
];

// The first strike
const impact = {
    first: "I take the full force of it across the left side of my face.",
    second: "The pain is blinding and instantaneous (happening immediately).",
    reaction: [
        "目の前に強い光がいくつも走り、私はひざをついた。",
        "片手でほおをおさえ、もう片方の手で体を支えた。"
    ]
};

const injury = [
    "I can already feel the welt (a raised mark on the skin) rising up, the swelling closing my eye.",
    "The stones beneath me are wet with Gale's blood, the air heavy with its scent.",
    "「やめて！彼を殺してしまう！」私は大声で叫んだ。",
    "私は、むちを持つ男の顔をちらりと見た。"
];

// An unfamiliar face
const attacker = {
    appearance: [
        "Hard, with deep lines, a cruel mouth.",
        "灰色の髪はほとんどなくなるまで短くそられていた。目は真っ黒で、長くまっすぐな鼻は冷たい空気で赤くなっていた。",
        "The powerful arm lifts again, his sights set on me.",
        "My hand flies to my shoulder, hungry for an arrow, but, of course, my weapons are stashed (hidden away) in the woods."
    ],
    nextMove: "I grit my teeth in anticipation of the next lash."
};

// Someone interrupts the punishment
const interruption = [
    "“Hold it!” a voice barks.",
    "Haymitch appears and trips over a Peacekeeper lying on the ground.",
    "それはDariusだった。",
    "赤い髪のおでこから、大きな紫色のこぶが出ていた。"
];

const darius = [
    "He's knocked out but still breathing.",
    "What happened?",
    "Galeを助けようとして、私が来る前にここへ来たのだろうか。",
    "Haymitch ignores him and pulls me to my feet roughly."
];

const haymitch = [
    "“Oh, excellent.”",
    "彼は私のあごの下に手を入れ、顔を上げさせた。",
    "“She's got a photo shoot next week modeling wedding dresses.",
    "来週、ウェディングドレスの写真撮影がある。私の顔のことを、スタイリストにどう説明すればいいのだろう。"
];

// Recognition
const disguise = [
    "I see a flicker of recognition in the eyes of the man with the whip.",
    "Bundled against the cold, my face free of makeup, my braid tucked carelessly under my coat, it wouldn't be easy to identify me as the victor of the last Hunger Games.",
    "特に、顔の半分がはれている今は、見分けるのがもっと難しいだろう。",
    "But Haymitch has been showing up on television for years, and he'd be difficult to forget."
];

const accusation = {
    statement: [
        "The man rests the whip on his hip.",
        "“She interrupted the punishment of a confessed criminal.”",
        "この男の話し方や命令するような声、そして変わったなまりは、何か危険なことが起こりそうだと感じさせる。",
        "彼はいったいどこから来たのだろう。"
    ],
    districts: ["District 11?", "3?", "From the Capitol itself?"]
};

// Haymitch refuses to back down
const protest = [
    "“I don't care if she blew up the blasted Justice Building! Look at her cheek! Think that will be camera ready in a week?” Haymitch snarls.",
    "The man's voice is still cold, but I can detect a slight edge of doubt.",
    "「それは私の問題ではない」と男は言った。",
    "「そうか？それなら、これからは君の問題になるぞ、友よ。」"
];

const threat = {
    first: "The first call I make when I get home is to the Capitol,” says Haymitch.",
    second: "“Find out who authorized you to mess up my victor's pretty little face!”",
    japanese: [
        "「彼は密猟（poaching：illegal hunting）をしていた。彼女には関係ないだろう？」と男は言った。",
        "「彼は彼女のいとこだ。」Peetaは、私のもう片方の腕を優しく支えていた。"
    ]
};

// Peeta steps forward
const peweta = [
    "“And she's my fiancé.",
    "So if you want to get to him, expect to go through both of us.”",
    "もしかすると、この地区で立ち向かえるのは私たち三人だけなのかもしれない。",
    "このようなことは長く続かないだろう。必ず何か悪い結果が起こる。"
];

const priorities = {
    current: "But at the moment, all I care about is keeping Gale alive.",
    guards: "The new Head Peacekeeper glances over at his backup squad.",
    familiarFaces: [
        "ほっとしながら、彼らがホブで知っている昔からの友人たちだと分かった。",
        "彼らの表情を見れば、この状況を楽しんでいないことが分かる。"
    ]
};

// Purnia steps forward
const purnia = [
    "One, a woman named Purnia who eats regularly at Greasy Sae's, steps forward stiffly.",
    "“I believe, for a first offense, the required number of lashes has been dispensed, sir.",
    "初めての罪なら、必要な回数のむちはもう終わったと思います。",
    "死刑でなければ、ですが。その場合は、銃殺隊によって実行することになります。"
];

const protocol = {
    question: "“Is that the standard protocol (official procedure) here?” asks the Head Peacekeeper.",
    answer: "“Yes, sir,” Purnia says, and several others nod in agreement.",
    explanation: [
        "彼らの誰も本当の決まりを知らないと思う。",
        "ホブでは、七面鳥を持ってきた人がいれば、みんなで足の肉を取り合うのが普通だからだ。"
    ]
};

// The Head Peacekeeper makes his decision
const warning = [
    "“Very well.",
    "Get your cousin out of here, then, girl.",
    "それから、彼が意識を取り戻したら、次に国会議事堂の土地で密猟をしたときは、私が自分で銃殺隊を集めると伝えろ。",
    "The Head Peacekeeper wipes his hand along the length of the whip, splattering us with blood."
];

const departure = [
    "Then he coils it into quick, neat loops and walks off.",
    "Most of the other Peacekeepers fall in an awkward formation behind him.",
    "少人数の兵士たちはその場に残り、Dariusの体を手足から持ち上げた。",
    "私はPurniaが去る前に目を合わせ、「ありがとう」と口だけで伝えた。"
];

const gratitwude = [
    "She doesn't respond, but I'm sure she understood.",
    "“Gale.”",
    "私は彼の手首をしばっている結び目を、うまくほどこうとした。",
    "誰かがナイフを渡し、Peetaがロープを切った。"
];

const rescue = {
    collapse: "Gale collapses to the ground.",
    instruction: "“Better get him to your mother,” says Haymitch.",
    transportation: [
        "担架はなかったが、服の売り場にいた年配の女性が、店の台として使っていた板を売ってくれた。",
        "「どこで手に入れたかは言わないでね」と彼女は言い、残りの商品を急いで片づけた。"
    ]
};




// Fear spreads through the square
const square = [
    "Most of the square has emptied, fear getting the better of compassion.",
    "But after what just happened, I can't blame anyone.",
    "Galeを板の上にうつぶせにしたとき、彼を運べる人はほんの少ししか残っていなかった。",
    "Haymitch、Peeta、そしてGaleと同じ仕事場で働く二人の鉱山労働者が、彼を持ち上げた。"
];

const leevy = {
    introduction: "Leevy, a girl who lives a few houses down from mine in the Seam, takes my arm.",
    history: "My mother kept her little brother alive last year when he caught the measles.",
    offer: [
        "「家まで帰るのを手伝おうか？」",
        "彼女の灰色の目には恐怖があったが、それでも強い決意が見えた。"
    ]
};

const request = [
    "“No, but can you get Hazelle? Send her over?” I ask.",
    "“Yeah,” says Leevy, turning on her heel.",
    "「Leevy！」私は彼女を呼んだ。",
    "「子どもたちは連れてこないで。」"
];

const prwomise = {
    reply: "“No. I'll stay with them myself,” she says.",
    thanks: "“Thanks.”",
    action: [
        "私はGaleの上着をつかみ、ほかの人たちの後を急いで追いかけた。",
        "「そこに雪を当てろ」とHaymitchが肩越しに言った。"
    ]
};

// Walking home
const snow = [
    "I scoop up a handful of snow and press it against my cheek, numbing a bit of the pain.",
    "My left eye's tearing heavily now, and in the dimming light it's all I can do to follow the boots in front of me.",
    "歩きながら、Galeの仕事仲間であるBristelとThornが、何が起きたのか話し合っているのが聞こえた。",
    "Galeは、いつものようにCrayの家へ行ったに違いない。"
];

const crayHouse = {
    reason: "He'd done it a hundred times, knowing Cray always pays well for a wild turkey.",
    discovery: "Instead he found the new Head Peacekeeper, a man they heard someone call Romulus Thread.",
    mystery: [
        "誰もCrayがどうなったのか知らない。",
        "今朝、彼はまだホブで酒を買っていて、この地区を支配しているように見えたのに、今はどこにもいない。"
    ]
};

// The arrest
const arrest = [
    "Thread put Gale under immediate arrest and, of course, since he was standing there holding a dead turkey, there was little Gale could say in his own defense.",
    "Word of his predicament (difficult situation) spread quickly.",
    "彼は広場へ連れていかれ、自分の罪を認めるよう強制された。",
    "そして、その場ですぐにむち打ちの刑を受けることになった。"
];

const punishment = {
    lashes: "By the time I showed up, he'd been lashed at least forty times.",
    collapse: "He passed out around thirty.",
    reaction: [
        "「七面鳥だけを持っていて運がよかったな」とBristelが言った。",
        "「いつもの獲物を全部持っていたら、もっとひどいことになっていただろう。」"
    ]
};

console.log("The square has finally fallen silent.");
console.log("But Gale still needs help.");


// The story of Darius and Gale
const crewReport = [
    "“He told Thread he found it wandering around the Seam.",
    "Said it got over the fence and he'd stabbed it with a stick.",
    "それでも犯罪だった。",
    "「でも、武器を持って森にいたと知られていたら、間違いなく彼は殺されていただろう」とThomは言った。"
];

const dariusReport = {
    question: "“What about Darius?” Peeta asks.",
    explanation: "“After about twenty lashes, he stepped in, saying that was enough.",
    action: "でも、Purniaのように賢く正式な方法で止めたわけではなかった。",
    result: "彼はThreadの腕をつかみ、Threadはむちの持ち手で彼の頭を殴った。"
};

const reaction = [
    "“Nothing good waiting for him,” says Bristel.",
    "“Doesn't sound like much good for any of us,” says Haymitch.",
    "雪が強く、ぬれて降り始め、visibility (how clearly things can be seen) はさらに悪くなった。",
    "私は前を行く人たちの後ろを歩き、目よりも耳を頼りにして家へ向かった。"
];

const arrival = {
    light: "A golden light colors the snow as the door opens.",
    mother: "My mother, who was no doubt waiting for me after a long day of " +
        "unexplained absence, takes in the scene.",
    announcement: "「新しい責任者よ」とHaymitchが言った。",
    response: "母は、ほかに説明する必要もないというように、軽くうなずいた。"
};

const mothersTransformation = [
    "I'm filled with awe, as I always am, as I watch her transform from a woman who calls me to kill a spider " +
        "to a woman immune to fear.",
    "When a sick or dying person is brought to her ...",
    "このときだけ、母は自分が何者なのかを本当に分かっているのだと私は思う。",
    "すぐに、長い台所のテーブルが片づけられ、清潔な白い布が広げられ、Galeがその上に運ばれた。"
];

const treatment = {
    firstStep: "My mother pours water from a kettle into a basin while ordering Prim to pull a series of her remedies from the medicine cabinet.",
    supplies: "Dried herbs and tinctures (liquid medicines made from plants) and store-bought bottles.",
    observation: "私は母の手を見ていた。長く細い指で薬草をつぶし、液体を何滴か洗面器に入れていた。",
    nextStep: "母は熱い液体に布をひたしながら、Primに二つ目の薬を作るよう指示した。"
};

const eyeCheck = [
    "My mother glances my way.",
    "“Did it cut your eye?”",
    "「いいえ、ただはれすぎて目が開かないだけです」と私は答えた。",
    "「もっと雪を当てなさい」と母は言った。でも、私のことは明らかに優先されていなかった。"
];

const concern = {
    question: "“Can you save him?” I ask my mother.",
    reaction: "She says nothing as she wrings out the cloth and holds it in the air to cool somewhat.",
    reassurance: "「心配するな」とHaymitchが言った。",
    history: "「Crayが来る前は、むち打ちがよくあった。彼らを連れていく先は、いつも彼女だったんだ。」"
};

const memorwies = [
    "I can't remember a time before Cray, a time when there was a Head Peacekeeper who used the whip freely.",
    "But my mother must have been around my age and still working at the apothecary (a shop that sells medicine) shop with her parents.",
    "当時から、母の手には人を治す力があったに違いない。",
    "母はとても優しく、Galeの背中のひどい傷をきれいにし始めた。"
];

const helplessness = [
    "I feel sick to my stomach, useless, the remaining snow dripping from my glove into a puddle on the floor.",
    "Peeta puts me in a chair and holds a cloth filled with fresh snow to my cheek.",
    "HaymitchはBristelとThornに家へ帰るよう言い、二人が出ていく前に手にお金を渡しているのが見えた。",
    "「君たちの仕事がどうなるか分からないな」と彼は言った。"
];

const farewell = {
    response: "They nod and accept the money.",
    arrival: "Hazelle arrives, breathless and flushed, fresh snow in her hair.",
    action: "彼女は何も言わず、テーブルの横の椅子に座り、Galeの手を取り、自分の唇に当てた。",
    focus: "私の母は、そんなHazelleのことさえ気にかけなかった。"
};

// The mother's treatment continues
const healingRoom = [
    "She's gone into that special zone that includes only herself and the patient and occasionally Prim.",
    "The rest of us can wait.",
    "母の専門的な手でも、傷をきれいにし、残せる皮膚を整え、薬を塗って軽く包帯を巻くまでには長い時間がかかった。",
    "血がなくなるにつれて、むちの一撃一撃がどこに当たったのかが見えた。そして、自分の顔の傷にも同じ痛みを感じた。"
];

const pain = {
    comparison: "I multiply my own pain once, twice, forty times and can only hope that Gale remains unconscious.",
    realization: "Of course, that's too much to ask for.",
    movement: "彼の唇から、うめき声がもれた。",
    reaction: "Hazelle stroked his hair and whispered something while my mother and Prim went through their meager (very small) store of painkillers, the kind usually accessible only to doctors."
};

const medicine = [
    "They are hard to come by, expensive, and always in demand.",
    "My mother has to save the strongest for the worst pain, but what is the worst pain?",
    "私にとっては、今感じている痛みがいつも一番つらい。",
    "もし私が決める立場なら、苦しんでいる人を見るのが苦手なので、痛み止めは一日でなくなってしまうだろう。"
];

const mothersDecision = [
    "My mother tries to save them for those who are actually in the process of dying, to ease them out of the world.",
    "Since Gale is regaining consciousness, they decide on an herbal concoction (a mixture of ingredients) he can take by mouth.",
    "「それでは足りない」と私は言った。",
    "「それを飲ませても、頭痛さえほとんど止められない。」"
];

// A disagreement over the medicine
const argument = {
    reaction: [
        "They stare at me.",
        "“That won't be enough, I know how it feels."
    ],
    treatment: "“We'll combine it with sleep syrup, Katniss, and he'll manage it.",
    explanation: "薬草は腫れをおさえるためのものなの」と母は落ち着いて説明し始めた。"
};

const outburst = [
    "“Just give him the medicine!” I scream at her.",
    "「彼に薬をあげて！」",
    "「彼がどれだけ痛みに耐えられるか、あなたに決める権利があるの？」と私は母に叫んだ。",
    "Galeは私の声を聞いて動き始め、私に手を伸ばそうとした。"
];

const freshBlood = {
    movement: "The movement causes fresh blood to stain his bandages and an agonized (showing great pain) sound to come from his mouth.",
    order: "“Take her out,” says my mother.",
    removal: "HaymitchとPeetaは、私が母にひどい言葉を叫んでいる間、部屋から私を抱えて連れ出した。",
    restraint: "私が抵抗するのをやめるまで、二人は予備の寝室のベッドに私を押さえつけた。"
};

const privateConversation = [
    "They pin me down on a bed in one of the extra bedrooms until I stop fighting.",
    "While I lie there, sobbing, tears trying to squeeze out of the slit of my eye, I hear Peeta whisper to Haymitch about President Snow, about the uprising (a revolt against a government) in District 8.",
    "「彼女はみんなに逃げてほしいんだ」とPeetaは言った。",
    "しばらくして、母が部屋に入ってきて、私の顔の手当てをした。"
];

const mothersComfort = {
    action: "Then she holds my hand, stroking my arm, while Haymitch fills her in on what happened with Gale.",
    question: "“So it's starting again?” she says.",
    memory: "「前と同じように？」",
    answer: "「見たところ、そうらしい」とHaymitchが答えた。"
};

const cray = [
    "“Who'd have thought we'd ever be sorry to see old Cray go?”",
    "Cray would have been disliked, anyway, because of the uniform he wore, but it was his habit of luring " +
        "(tricking or attracting someone) starving young women into his bed for money that made him an object of loathing " +
        "(strong hatred) in the district.",
    "本当に生活が苦しいとき、お腹をすかせた若い女性たちは、家族の食べ物を買うために少しのお金を得ようと、夜になると彼の家の前に集まっていた。",
    "父が死んだとき、もし私がもっと年上だったら、私もその中の一人になっていたかもしれない。"
];

const survival = {
    alternative: "Instead I learned to hunt.",
    feelings: "I don't know exactly what my mother means by things starting again, but I'm too angry and hurting to ask.",
    realization: "でも、もっと悪い時代が戻ってくるという考えは頭に残っていた。",
    suddenNoise: "ドアベルが鳴ったとたん、私はベッドから飛び起きた。"
};

// Someone is at the door
const suspicion = [
    "Who could it be at this hour of the night?",
    "There's only one answer.",
    "「彼を連れていかせない」と私は言った。",
    "「狙われているのはお前かもしれないぞ」とHaymitchが私に言った。"
];

const exchange = {
    katniss: "“Or you,” I say.",
    haymitch: "“Not my house,” Haymitch points out.",
    decision: "「でも、ドアは私が開ける」とHaymitchが言った。",
    mother: "「いいえ、私が開けます」と母は静かに言った。"
};

const visitor = [
    "We all go, though, following her down the hallway to the insistent ring of the bell.",
    "When she opens it, there's not a squad of Peacekeepers but a single, snow-caked figure.",
    "Madgeだった。",
    "彼女は小さく、ぬれた段ボール箱を私に差し出した。"
];

const medicineBox = [
    "“Use these for your friend,” she says.",
    "I take off the lid of the box, revealing half a dozen vials (small glass bottles) of clear liquid.",
    "「これは母の薬なの。",
    "母が持っていってもいいと言ってくれた。"
];

const madge = {
    request: "「お願いだから、使って。」",
    departure: "She runs back into the storm before we can stop her.",
    reaction: "「変わった子だな」とHaymitchがつぶやいた。",
    realization: "母がGaleに与えた薬では、やはり足りなかった。"
};

const painReturns = [
    "His teeth are gritted and his flesh shines with sweat.",
    "My mother fills a syringe (a medical tool for injecting medicine) with the clear liquid from one of the vials and shoots it into his arm.",
    "すぐにGaleの顔から力が抜け始めた。",
    "「それは何の薬？」とPeetaが尋ねた。"
];

const morphling = {
    origin: "“It's from the Capitol.",
    name: "“It's called morphling,” my mother answers.",
    surprise: "「MadgeがGaleを知っていたなんて、知らなかった」とPeetaが言った。",
    explanation: "「以前、彼女にイチゴを売っていたから」と私は少し怒ったように答えた。"
};

const strawberries = [
    "“We used to sell her strawberries,” I say almost angrily.",
    "What am I angry about, though?",
    "彼女が薬を持ってきてくれたことに怒っているわけではない。",
    "「あの子はイチゴがかなり好きみたいだな」とHaymitchが言った。"
];

const jealousy = {
    reaction: "That's what nettles me.",
    implication: "It's the implication that there's something going on between Gale and Madge.",
    feeling: "それが気に入らない。",
    answer: "「彼女は私の友達よ」と私はそれだけ言った。"
};

const rest = [
    "Now that Gale has drifted away on the painkiller, everyone seems to deflate.",
    "Prim makes us each eat some stew and bread.",
    "Hazelleには部屋が用意されたが、ほかの子どもたちのところへ帰らなければならなかった。",
    "HaymitchとPeetaも残るつもりだったが、母は二人にも家へ帰って寝るように言った。"
];

const nightWatch = [
    "She knows it's pointless to try this with me and leaves me to tend Gale while she and Prim rest.",
    "Alone in the kitchen with Gale, I sit on Hazelle's stool, holding his hand.",
    "しばらくすると、私の指が彼の顔に触れた。",
    "これまで触れる理由がなかった彼の顔の部分に、私はそっと触れていく。"
];

// A quiet moment beside Gale
const familiarDetails = {
    features: "His heavy, dark eyebrows, the curve of his cheek, the line of his nose, the hollow at the base of his neck.",
    touch: "I trace the outline of stubble on his jaw and finally work my way to his lips.",
    description: "彼の唇は柔らかく、ふっくらしていて、少し乾いていた。",
    finalMoment: "彼の息が、冷えた私の肌を温めた。"
};

console.log("The night is quiet, but Gale is finally resting.");


// A quiet moment beside Gale.
// Memories from the woods return without warning.
const memories = [
  "Does everyone look younger asleep?",
  "Because right now he could be the boy I ran into in the woods years ago, the one who accused me of stealing from his traps.",
];

// 二人とも父親がいなくて、怖い思いをしていた。
 // それでも、家族を守るために必死に頑張っていた。
const childhood = {
  memories: [
    "What a pair we were—fatherless, frightened, but fiercely committed, too, to keeping our families alive.",
    "Desperate, yet no longer alone after that day, because we'd found each other.",
  ],
  moments: [
    "I think of a hundred moments in the woods, lazy afternoons fishing, the day I taught him to swim, that time I twisted my knee and he carried me home.",
    "Mutually counting on each other, watching each other's backs, forcing each other to be brave.",
  ],
};

// Looking at their relationship from another perspective.
let imaginedScenario = [
  "For the first time, I reverse our positions in my head.",
  "I imagine watching Gale volunteering to save Rory in the reaping, having him torn from my life, becoming some strange girl's lover to stay alive, and then coming home with her.",
];

// 彼女の隣で暮らすことを想像する。
 // そして、彼女と結婚すると約束する。
const imaginedFuture = {
  thoughts: [
    "Living next to her.",
    "Promising to marry her.",
  ],
};

// Strong emotions are difficult to control.
const emotions = {
  hatred: "The hatred I feel for him, for the phantom girl, for everything, is so real and immediate that it chokes me.",
  feelings: [
    "Gale is mine.",
    "I am his.",
  ],
};

// ほかのことは考えられない。
 // なぜ彼が死にそうになるまで、それに気づかなかったのだろう。
const realization = [
  "Anything else is unthinkable.",
  "Why did it take him being whipped within an inch of his life to see it?",
];

// Facing the truth about herself.
const selfReflection = [
  "Because I'm selfish.",
  "I'm a coward.",
];

// 私は役に立てるときでさえ、自分が助かるために逃げてしまう。
 // そして、逃げられない人たちを苦しみの中に残してしまう。
const guilt = {
  thoughts: [
    "I'm the kind of girl who, when she might actually be of use, would run to stay alive and leave those who couldn't follow to suffer and die.",
    "This is the girl Gale met in the woods today.",
  ],
};

console.log("No wonder I won the Games. No decent person ever does.");

// A weak attempt to defend herself.
let defense = "You saved Peeta, I think weakly.";

// District 12 no longer feels like a place she can return to.
const districtTwelve = [
  "But now I question even that.",
  "I knew good and well that my life back in District 12 would be unlivable if I let that boy die.",
];

// 自分が嫌になって、テーブルに頭を置く。
 // あの場所で死んでいればよかったと思う。
const regret = {
  action: "I rest my head forward on the edge of the table, overcome with loathing for myself.",
  wishes: [
    "Wishing I had died in the arena.",
    "Wishing Seneca Crane had blown me to bits the way President Snow said he should have when I held out the berries.",
  ],
};

// The berries may reveal her true intentions.
const berries = {
  symbol: "The berries.",
  realization: "I realize the answer to who I am lies in that handful of poisonous fruit.",
};

// もしPeetaを失ったら、District 12で生きていけないと思ったから助けたのなら、私はひどい人間だ。
 // 彼を愛していたから助けたのなら、まだ自分勝手だが、許されるかもしれない。
const possibleMotives = [
  "If I held them out to save Peeta because I knew I would be shunned if I came back without him, then I am despicable.",
  "If I held them out because I loved him, I am still self-centered, although forgivable.",
];

const rebellion = {
  possibility: "But if I held them out to defy the Capitol, I am someone of worth.",
  uncertainty: "The trouble is, I don't know exactly what was going on inside me at that moment.",
};

// Questioning the meaning of the rebellion.
const questions = [
  "Could it be the people in the districts are right?",
  "That it was an act of rebellion, even if it was an unconscious one?",
];

// 心の奥では、逃げるだけでは自分や家族、友達を守れないと分かっているはずだ。
 // たとえ逃げることができても、それですべてが解決するわけではない。
const deeperThoughts = [
  "Because, deep down, I must know it isn't enough to keep myself, or my family, or my friends alive by running away.",
  "Even if I could.",
  "It wouldn't fix anything.",
  "It wouldn't stop people from being hurt the way Gale was today.",
];

// District 12 and the arena are not so different.
const w = {
  comparison: "Life in District 12 isn't really so different from life in the arena.",
  lesson: "At some point, you have to stop running and turn around and face whoever wants you dead.",
};

// 勇気を出すことが一番難しい。
 // でも、Galeにとっては難しいことではない。
const courage = [
  "The hard thing is finding the courage to do it.",
  "Well, it's not hard for Gale.",
];

const personalities = {
  gale: "He was born a rebel.",
  katniss: "I'm the one making an escape plan.",
};

// An apology and a quiet moment.
let apology = "I'm so sorry.";
let action = "I lean forward and kiss him.";

// Dialogue begins.
const conversation = [
  {
    speaker: "Gale",
    line: "Hey, Catnip.",
    condition: "His eyelashes flutter and he looks at me through a haze of opiates.",
  },
  {
    speaker: "Katniss",
    line: "Hey, Gale",
  },
  {
    speaker: "Gale",
    line: "Thought you'd be gone by now",
  },
];

// 彼はもう私がいなくなったと思っていた。
 // 私はここにいると伝える。
const response = [
  "I say.",
  "he says.",
];

// The decision is no longer complicated.
const choices = {
  first: "My choices are simple.",
  second: "I can die like quarry in the woods or I can die here beside Gale.",
};

// 私はどこにも行かない。
 // ここに残って、いろいろな問題を起こすつもりだ。
const promise = [
  "I'm not going anywhere.",
  "I'm going to stay right here and cause all kinds of trouble.",
];

const agreement = {
  gale: "Me, too",
  reaction: "Gale says.",
  ending: "He just manages a smile before the drugs pull him back under.",
};
