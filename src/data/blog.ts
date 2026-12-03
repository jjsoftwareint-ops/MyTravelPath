// The blog diary. One entry per post, newest first. Voice, layout and AdSense rules: .claude/skills/blogdiary/SKILL.md

export type Block =
  | { type: 'p'; text: string } // one short paragraph, RichText markup
  | { type: 'h'; text: string; icon?: string } // short heading; icon = a file name in assets/emoji/
  | { type: 'emoji'; name: string } // big 3D emoji (assets/emoji/<name>.png) as a visual rest
  | { type: 'space' } // extra breathing room
  | { type: 'list'; items: string[] }
  | { type: 'dishes'; items: { icon: string; text: string }[] } // list with a 3D emoji per item (file name in assets/emoji/); when no free photo exists, the dish name in `text` is a Google Images link
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'quote'; text: string }
  | { type: 'verdict'; text: string }
  | {
      type: 'img'
      src: string // file in assets/blog/, shown whole
      alt: string
      caption: string
      /** Source page of the photo; the image links to it. */
      href: string
      credit: { author: string; license: string; licenseUrl: string; via?: string } // via: where the file came from (default Wikimedia Commons)
    }
  | { type: 'photo'; src: string; alt: string; caption?: string } // our own photo (file in assets/blog/), shown whole, no outside credit; no caption by default (user, 2026-12-03)
  | { type: 'video'; id: string; title: string; caption: string } // YouTube player; id = the part after youtu.be/ (no ?si= tracking)
  | { type: 'route'; cityId: string; pathId: string; text: string } // link to a walking route page
  | { type: 'ad'; slot: 'inArticle' } // a manual AdSense slot, max two per post (see AdSlot.tsx)
  | { type: 'saju' } // the for-fun "Your saju for today" box (components/SajuToday.tsx)

export type Post = {
  id: string
  title: string
  description: string // meta description and social preview
  teaser: string // one short sentence for the title list
  icon: string // 3D emoji after the title on the post page (file name in assets/emoji/)
  date: string // first published, YYYY-MM-DD
  updated: string // last changed, YYYY-MM-DD
  keywords: string[]
  body: Block[]
}

export const posts: Post[] = [
  {
    id: '2026-12-03-1740',
    title: 'Odeng: how to eat fish-cake skewers at a Korean street cart',
    description:
      'How a Korean fish-cake cart works: take a skewer yourself, broth in a paper cup, pay by the number of sticks. Prices, and why it is also called eomuk.',
    teaser: 'You help yourself, and you pay at the end.',
    icon: 'oden',
    date: '2026-12-03',
    updated: '2026-12-03',
    keywords: ['Odeng', 'Eomuk', 'FishCake', 'KoreanStreetFood', 'WinterInKorea', 'BusanFood', 'KoreanFood', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'eomuk-skewers-broth.jpg',
        alt: 'Folded fish cakes on wooden skewers soaking in a steel tray of broth at a street cart, with radish in the next tray',
        caption: 'Fish-cake skewers in the hot broth, with radish in the tray next to them.',
        href: 'https://commons.wikimedia.org/wiki/File:Eomuk-kkochi.jpg',
        credit: { author: 'Choe Kwangmo', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "When it gets cold in Korea, almost every street-food cart has a steaming steel tray of fish cakes on sticks. Most people call it **오뎅** (odeng). The official word is **어묵** (eomuk).",
      },
      {
        type: 'p',
        text: "It's fish paste pressed into thin sheets, folded onto a long wooden skewer and left to soak in a hot broth. It's soft, a little salty, and it warms your hands and your stomach at the same time.",
      },
      {
        type: 'p',
        text: "I used to eat odeng a lot in winter, on my way to work in the morning. In **Yeouido** and **Noryangjin**, where many commuters pass, there were many **포차** (pocha), street stalls selling tteokbokki and odeng.",
      },
      {
        type: 'photo',
        src: 'eomuk-me-hongdae.jpg',
        alt: 'Me eating an odeng skewer at night beside a street stall in Hongdae, the big pot of broth with skewers in front, face blurred',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'oden', text: 'How the cart works' },
      {
        type: 'p',
        text: "Nobody brings you a plate. You stand at the cart and help yourself:",
      },
      {
        type: 'list',
        items: [
          'Take a skewer from the tray and eat it right there, standing.',
          'Fill a paper cup with broth from the big ladle. You can go back for more.',
          'Put soy sauce on it. There is usually a spray bottle or a little brush for it on the counter.',
          'Keep your empty sticks. When you are done, the owner counts them and you pay.',
        ],
      },
      {
        type: 'p',
        text: "Bring some cash. Many carts are cash only, and there is no tipping.",
      },
      {
        type: 'img',
        src: 'eomuk-four-skewers.jpg',
        alt: 'Four fish-cake skewers on a plastic-covered plate, the one on the right red and spicy, a bottle of soy sauce behind',
        caption: 'Four skewers. The red one on the right is the spicy kind.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%98%A4%EB%8E%85%EA%B3%BC_%EB%A7%A4%EC%9A%B4%EC%98%A4%EB%8E%85.jpg',
        credit: { author: 'LR0725', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'money_bag', text: 'What it costs' },
      {
        type: 'p',
        text: "In Seoul one skewer is usually about **₩1,000**. In Busan, news reports found ₩1,200 to ₩1,400 for the spicy **불오뎅** (bul-odeng), fire fish cake, at Haeundae Market.",
      },
      {
        type: 'p',
        text: "Tourist spots can push it. A stall near a famous temple in Busan asked ₩3,000 for one skewer, and it made the national news. If there is no price board, ask before you take one.",
      },
      {
        type: 'p',
        text: "The broth was always a free extra, so it was news too when some stalls started charging for it: ₩100 for the paper cup, or ₩500 if you only want the broth.",
      },
      { type: 'space' },
      { type: 'h', icon: 'fish', text: 'Odeng or eomuk?' },
      {
        type: 'p',
        text: "**오뎅** (odeng) comes from Japanese oden, a stew of fish cakes, radish and eggs. **어묵** (eomuk) is the Korean word for the fish cake itself, and it's the one Korea's language guides have asked people to use for decades. At the cart, both work. I say odeng, like most people.",
      },
      {
        type: 'p',
        text: "Busan is famous for its fish cakes. You will see odeng shops and carts all through its old markets.",
      },
      { type: 'route', cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Our Busan walk goes through the Nampo-dong markets, where the fish-cake stalls are' },
      {
        type: 'p',
        text: "I always had mine with soy sauce. When I had to go, I took the broth with me in its paper cup, in my hands.",
      },
    ],
  },
  {
    id: '2026-12-02-1831',
    title: 'Christmas cake in Korea: why the cake is the main event',
    description:
      'Why Koreans buy a Christmas cake: there is no Christmas dinner, just a strawberry and fresh cream cake. What it looks like, and what it costs this year.',
    teaser: 'In Korea, Christmas is about the cake.',
    icon: 'shortcake',
    date: '2026-12-02',
    updated: '2026-12-03',
    keywords: ['ChristmasCake', 'KoreanChristmas', 'ChristmasInKorea', 'StrawberryCake', 'KoreanBakery', 'KoreanDessert', 'SeoulChristmas', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'christmas-cake-korea-bear.jpg',
        alt: 'A white Korean Christmas cake topped with a little bear in a Santa hat, a snowy fir tree, a cookie tree and red and green presents',
        caption: 'A Korean Christmas cake, bought on Christmas Eve.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea_Christmas_cake_(5287864641).jpg',
        credit: { author: 'Sungmin Yun', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Many countries have a Christmas cake. Britain has fruitcake, France has bûche de Noël, Italy has panettone. Korea has the [크리스마스 케이크](https://www.google.com/search?tbm=isch&q=%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EC%BC%80%EC%9D%B4%ED%81%AC) (keuriseumaseu keikeu), and for a lot of people the cake is the whole Christmas.",
      },
      {
        type: 'p',
        text: "Christmas is a public holiday here, but there is no **Christmas dinner**. No turkey, no roast, no special family dish. Couples go out on [a date](https://koreatravelpath.com/blog/2026-11-26-1750/), friends meet up, and on the 24th almost everyone brings home a cake.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'Strawberries and fresh cream', icon: 'strawberry' },
      {
        type: 'p',
        text: "The classic one is **딸기 생크림 케이크** (ttalgi saengkeurim keikeu): soft sponge, whipped cream and strawberries on top. It's very close to the Japanese Christmas cake. Korean [strawberries are in season](https://koreatravelpath.com/blog/2026-11-19-1639/) in December, so it's the right time for it.",
      },
      {
        type: 'img',
        src: 'christmas-cake-korea-strawberry.jpg',
        alt: 'A small round strawberry mousse cake piled high with halved strawberries, on a white plate in a Korean café',
        caption: 'A strawberry cake in a Korean café, three days before Christmas.',
        href: 'https://commons.wikimedia.org/wiki/File:20241222_%EB%94%B8%EA%B8%B0_%EC%BC%80%EC%9D%B4%ED%81%AC.jpg',
        credit: { author: 'Striker9498', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "From November the bakery chains put them in their windows. Bakeries and hotels take **pre-orders**, and a lot of people order early and pick the cake up on Christmas Eve.",
      },
      {
        type: 'img',
        src: 'korean-bakery-cake-fridge.jpg',
        alt: 'Inside a Korean bakery chain: bread in baskets with price tags at the front, a glass fridge of whole cakes at the back',
        caption: 'A Korean bakery: bread at the front, the cake fridge at the back.',
        href: 'https://www.flickr.com/photos/28755382@N00/4525578032',
        credit: { author: 'jgmarcelino', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "The other favourite is an **ice cream cake**. In Korea many of them look like cartoon characters.",
      },
      {
        type: 'photo',
        src: 'korean-character-ice-cream-cakes.jpg',
        alt: 'A shop fridge in Korea with ice cream cakes shaped like a pink peach character, a chocolate bear and an orange lion character, plus Happy Birthday cakes',
        caption: 'Kakao character ice cream cakes in a Baskin-Robbins fridge in Korea.',
      },
      {
        type: 'p',
        text: "I took that photo in a **Baskin-Robbins** in Korea. I love the Kakao characters and they looked so cute, but I walked out without buying one.",
      },
      { type: 'h', text: 'From 23,000 to 600,000 won', icon: 'money_bag' },
      {
        type: 'p',
        text: "This year a supermarket strawberry cake costs about 23,000 won. The **hotel cakes** in Seoul are a different world: the most expensive one is 600,000 won, and the kitchen makes only three a day.",
      },
      {
        type: 'p',
        text: "If you're in Korea at Christmas, just get a strawberry cake from a bakery near your stay and share it on the 24th. You don't need a hotel cake for that.",
      },
    ],
  },
  {
    id: '2026-12-01-1541',
    title: 'Why Koreans eat seaweed soup on their birthday (miyeokguk)',
    description:
      'Why Koreans eat seaweed soup, miyeokguk, on their birthday: the new-mother custom behind it, the whale story, and why students never eat it before an exam.',
    teaser: 'The birthday bowl is really for your mum.',
    icon: 'pot_of_food',
    date: '2026-12-01',
    updated: '2026-12-03',
    keywords: ['Miyeokguk', 'SeaweedSoup', 'KoreanBirthday', 'KoreanCulture', 'KoreanFood', 'KoreanCustoms', 'Suneung', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'miyeokguk-seaweed-soup.jpg',
        alt: 'A grey ceramic bowl of Korean seaweed soup, dark green seaweed in a clear broth, on a wooden table',
        caption: 'Miyeokguk, the soup on every Korean birthday table.',
        href: 'https://commons.wikimedia.org/wiki/File:Miyeok-guk.jpg',
        credit: { author: 'National Institute of Korean Language', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Ask a Korean friend what they had for breakfast on their birthday. Odds are it was **미역국** (miyeokguk): a dark green soup of soft seaweed, usually cooked with beef and a splash of sesame oil.",
      },
      {
        type: 'p',
        text: "It looks like a birthday dish, but the soup is really about someone else: your mother.",
      },
      { type: 'h', text: 'A bowl for your mum', icon: 'shortcake' },
      {
        type: 'p',
        text: "In Korea, a new mother eats seaweed soup after giving birth, often at every meal for weeks. Seaweed is full of iron, iodine and calcium, and every grandmother will tell you it helps the body recover.",
      },
      {
        type: 'p',
        text: "So on your birthday you eat the soup your mum ate the week you arrived. It's a small **thank-you to your mother**, and plenty of mums still get up early to cook it for their grown-up kids.",
      },
      {
        type: 'p',
        text: "Where did the idea come from? An old story says people watched **whales** eat seaweed after giving birth and copied them. Nobody can prove it, but I like that story.",
      },
      {
        type: 'p',
        text: "I don't keep it for birthdays. I make miyeokguk whenever I feel run down, or just when I crave it.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'img',
        src: 'miyeokguk-korean-home-table.jpg',
        alt: 'A Korean home dinner table seen from above, with side dishes in the middle and a bowl of seaweed soup and rice at every seat',
        caption: 'A Korean home table, with a bowl of seaweed soup at every seat.',
        href: 'https://commons.wikimedia.org/wiki/File:2016%EB%85%84_5%EC%9B%94_31%EC%9D%BC_%ED%95%9C%EA%B5%AD_%EC%9A%94%EB%A6%AC_DSC01430.jpg',
        credit: { author: 'Choe Kwangmo', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      { type: 'h', text: 'Never before an exam', icon: 'memo' },
      {
        type: 'p',
        text: "Seaweed is slippery, and in Korean you can \"slip\" in an exam the way you fail one in English. So students skip the soup on exam day, and parents keep it out of the lunch box on **수능** (suneung), the big university entrance exam.",
      },
      {
        type: 'p',
        text: "The joke goes further: **미역국 먹었다** (miyeokguk meogeotda), \"I ate seaweed soup\", is an old way of saying you failed. A student whose birthday falls on exam day has a real dilemma.",
      },
      {
        type: 'p',
        text: "When a Korean friend has a birthday, ask if they had their miyeokguk. If they have an exam the next day, don't offer them any.",
      },
    ],
  },
  {
    id: '2026-11-30-2002',
    title: '100 Days of Deception on Netflix, and the real Seoul house behind it',
    description:
      "100 Days of Deception: a pickpocket spies inside the colonial government in 1932 Seoul. What it's about, and the real red-brick house behind its set.",
    teaser: 'A pickpocket, a spy mission and a 100-day clock.',
    icon: 'clapper_board',
    date: '2026-11-30',
    updated: '2026-12-03',
    keywords: ['100DaysOfDeception', 'KDrama', 'Netflix', 'KimYouJung', 'ParkJinYoung', 'Dilkusha', 'Gyeongseong', 'SeoulHistory', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "My pick for a cold weekend is **100 Days of Deception**, **100일의 거짓말** (baegirui geojinmal), a Korean drama on Netflix. The last two episodes aired this weekend, so all 16 are there now, and you can watch them in one go.",
      },
      {
        type: 'video',
        id: 'P0ElxnFyfXY',
        title: '100 Days of Deception | Official Trailer | Netflix',
        caption: 'The official trailer. Video: Netflix K-Content on YouTube.',
      },
      { type: 'h', text: 'What it is about', icon: 'hourglass_not_done' },
      {
        type: 'p',
        text: "Seoul, 1932. The city is called **경성** (Gyeongseong) and Korea is under Japanese rule. Lee Ga-kyung is the best pickpocket in town, and all she wants is a ticket to America.",
      },
      {
        type: 'p',
        text: "Then a secret independence group makes her an offer. She goes undercover as a trainee interpreter inside the colonial government, and she has **100 days** to get what they need. The man she has to fool is its star interpreter.",
      },
      {
        type: 'p',
        text: "**Kim You-jung** plays the thief and **Park Jin-young**, Jinyoung of GOT7, plays the interpreter. The director made Extraordinary Attorney Woo, and in Korea the show kept coming first in its weekend time slot.",
      },
      {
        type: 'p',
        text: "There are spies, a forbidden romance and a lot of really nice 1930s coats and hats.",
      },
      {
        type: 'p',
        text: "I watched every episode, and after the last one I cried for ten minutes. Netflix calls the story fiction, but the history around it is real.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The house is real', icon: 'house_with_garden' },
      {
        type: 'img',
        src: 'dilkusha-seoul-house.jpg',
        alt: 'Dilkusha, a two-storey red-brick house with arched white windows and a tall chimney, in Jongno, Seoul',
        caption: 'Dilkusha in Jongno, the red-brick house behind the drama’s Huiwon.',
        href: 'https://commons.wikimedia.org/wiki/File:Dilkusha_House_Seoul_02.jpg',
        credit: { author: 'Grapesurgeon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Two of the resistance fighters live undercover in a red-brick house the show calls Huiwon. Its art team built it after **Dilkusha**, **딜쿠샤** (dilkusha), a real house that still stands in Jongno, Seoul.",
      },
      {
        type: 'p',
        text: "An American reporter, Albert Taylor, built it for his family in the 1920s and named it in Persian: \"palace of a joyful heart\". It was restored in 2021 and is now a small museum run by the Seoul Museum of History.",
      },
      {
        type: 'img',
        src: 'dilkusha-seoul-living-room.jpg',
        alt: 'A living room at Dilkusha with a red-brick fireplace, pale blue walls, a patterned rug and old lamps',
        caption: 'Inside Dilkusha, the rooms furnished again as a family home.',
        href: 'https://commons.wikimedia.org/wiki/File:Dilkusha_House_Seoul_12.jpg',
        credit: { author: 'Grapesurgeon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "A small thing fans have noticed: in the drama the house's first owner is a British reporter. The real one was American.",
      },
      {
        type: 'p',
        text: "It's up a quiet lane near Dongnimmun Station. Check the Seoul Museum of History website for the opening days before you go.",
      },
      {
        type: 'p',
        text: "I haven't been inside Dilkusha myself yet.",
      },
      { type: 'space' },
      {
        type: 'p',
        text: "The song that stays in your head after the last episode is **환희** (hwanhui), \"joy\", by **Lee Young-hoon**, from the drama's soundtrack.",
      },
      {
        type: 'video',
        id: 'gMlXqKOPjWQ',
        title: 'Lee Young-hoon - 환희 (hwanhui), 100 Days of Deception OST',
        caption: 'The song with its lyrics. Video: Lyrical on YouTube.',
      },
      {
        type: 'p',
        text: "Start it on a cold weekend. Then, if you're in Seoul, go and see the real house.",
      },
    ],
  },
  {
    id: '2026-11-29-1627',
    title: 'Hotteok: the Korean sweet pancake you should not bite too fast',
    description:
      'What hotteok is, the fillings to try (brown sugar, seeds, glass noodles), how to eat it without burning your mouth, and where to find it in Seoul and Busan.',
    teaser: 'The filling is lava. Everybody learns that once.',
    icon: 'pancakes',
    date: '2026-11-29',
    updated: '2026-12-03',
    keywords: ['Hotteok', 'KoreanStreetFood', 'KoreanSnack', 'WinterInKorea', 'BusanFood', 'SeoulFood', 'KoreanFood', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'hotteok-seed-cup.jpg',
        alt: 'A hand holding a folded seed hotteok in a paper cup, stuffed with sunflower and pumpkin seeds, on a busy evening street',
        caption: 'Seed hotteok, folded into a paper cup so you can eat it as you walk.',
        href: 'https://commons.wikimedia.org/wiki/File:Ssiat-hotteok.jpg',
        credit: { author: 'bryan...', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "When it gets cold in Korea, small carts with a hot griddle show up on street corners. Some sell fish bread. The ones with the longer queue often sell **호떡** (hotteok).",
      },
      {
        type: 'p',
        text: "It's a soft yeast dough wrapped around **brown sugar, cinnamon and crushed nuts**, fried in oil until the outside is crisp. By the time it reaches you, the sugar inside has melted into syrup.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'hot_face', text: 'How not to burn your tongue' },
      {
        type: 'p',
        text: "That syrup is really hot. Many first-timers take a big bite right into the middle. Don't do that.",
      },
      {
        type: 'img',
        src: 'hotteok-syrup-inside.jpg',
        alt: 'A bitten hotteok held between fingers, showing the shiny brown sugar syrup inside',
        caption: 'The brown sugar turns to syrup inside. Start from the edge.',
        href: 'https://commons.wikimedia.org/wiki/File:Hotteokfilling.jpg',
        credit: { author: 'keizie', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'list',
        items: [
          'Take it in its paper cup or folded paper, so the syrup stays off your fingers and your coat.',
          'Bite the edge first and let the steam out.',
          'Give it a minute. It is still great warm, and much kinder.',
        ],
      },
      {
        type: 'p',
        text: "Most stalls charge about ₩1,500 to ₩2,500 for one. The famous one at **Namdaemun Market** is ₩2,500.",
      },
      {
        type: 'p',
        text: "At home I make it from an instant **hotteok mix**. Street hotteok in Korea tastes better, of course, but the mix is quick and easy.",
      },
      { type: 'space' },
      { type: 'h', icon: 'peanuts', text: 'Which one to try' },
      {
        type: 'img',
        src: 'hotteok-griddle-press.jpg',
        alt: 'Hotteok frying in oil on a street griddle in Busan, one being flattened with a round metal press, a tray of seeds behind',
        caption: 'A hotteok griddle in Busan. The round press flattens each one, and the seeds wait in the tray.',
        href: 'https://commons.wikimedia.org/wiki/File:Busan_20241221_131804.jpg',
        credit: { author: 'Ka23 13', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'dishes',
        items: [
          { icon: 'pancakes', text: "**Classic**: brown sugar, cinnamon and nuts. Start here." },
          { icon: 'peanuts', text: "**씨앗호떡** (ssiat hotteok), seed hotteok: Busan's version. After frying, it's cut open and stuffed with sunflower and pumpkin seeds. Look for it around **BIFF Square** in Nampo-dong." },
          { icon: 'bread', text: "[야채호떡](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8C%80%EB%AC%B8%20%EC%95%BC%EC%B1%84%ED%98%B8%EB%96%A1) (yachae hotteok), vegetable hotteok: savoury, filled with glass noodles and vegetables, at Namdaemun Market. Expect a queue." },
          { icon: 'teacup_without_handle', text: "[녹차호떡](https://www.google.com/search?tbm=isch&q=%EB%85%B9%EC%B0%A8%ED%98%B8%EB%96%A1) (nokcha hotteok), green tea hotteok: a green dough you'll see around **Insadong**." },
        ],
      },
      {
        type: 'p',
        text: "Hotteok came to Korea with Chinese merchants, and Koreans made it sweet. It even gave the language a saying: **호떡집에 불났다** (hotteokjibe bul natda), the hotteok shop is on fire, for any place that's suddenly loud and chaotic.",
      },
      { type: 'route', cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Our Busan walk passes BIFF Square and the Nampo-dong markets, where the seed hotteok carts stand' },
      {
        type: 'p',
        text: "Fish bread is cuter, but on a cold evening I would pick hotteok. Eat it in its paper cup, start at the edge, and wait a minute.",
      },
    ],
  },
  {
    id: '2026-11-28-1730',
    title: 'Korean age: why a bowl of rice cake soup makes you a year older',
    description:
      'Why Koreans ask your age, how Korean age worked, what changed in 2023, and tteokguk, the New Year rice cake soup that adds a year.',
    teaser: "In Korea you don't turn a year older on your birthday. You eat it.",
    icon: 'steaming_bowl',
    date: '2026-11-28',
    updated: '2026-12-03',
    keywords: ['KoreanAge', 'Tteokguk', 'KoreanNewYear', 'Seollal', 'KoreanCulture', 'KoreanFood', 'NewYearInKorea', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'tteokguk-bowl.jpg',
        alt: 'A white bowl of tteokguk, rice cake soup, topped with strips of egg and roasted seaweed',
        caption: 'Tteokguk, rice cake soup, the bowl Koreans eat on New Year’s morning.',
        href: 'https://commons.wikimedia.org/wiki/File:Tteokguk_2.jpg',
        credit: { author: '최광모', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Meet a Korean friend of a friend, and one question usually comes early: **how old are you?** It isn't nosy. The answer decides how you two will talk, and who gets to be **언니** (eonni), big sister.",
      },
      {
        type: 'p',
        text: "There's an older, cuter way to ask: **떡국 몇 그릇 먹었어요?** (tteokguk myeot geureut meogeosseoyo?), how many bowls of tteokguk have you eaten?",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'One bowl, one year' },
      {
        type: 'p',
        text: "**떡국** (tteokguk) is a light soup of sliced white rice cakes, usually in beef broth, with egg and seaweed on top. Families eat it on the morning of **Seollal** (설날), the Lunar New Year, and many on 1 January too.",
      },
      {
        type: 'p',
        text: "The old saying goes that **you only turn a year older once you've eaten it**. A Joseon scholar even gave it a nickname: **첨세병** (cheomsebyeong), the cake that adds a year.",
      },
      {
        type: 'list',
        items: [
          'The long white rice cake the slices come from stands for a long life.',
          'The oval slices look like old coins, a wish for money.',
          'The white colour is a clean start to the year.',
        ],
      },
      {
        type: 'img',
        src: 'tteokguk-slices.jpg',
        alt: 'A bowl of tteokguk with white oval rice cake slices, egg strips and fish in a pale broth',
        caption: 'The white ovals are the rice cake, cut from one long stick.',
        href: 'https://commons.wikimedia.org/wiki/File:Tteokguk_(rice_cake_soup)_02.jpg',
        credit: { author: 'EBS', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'So how old are you?' },
      {
        type: 'p',
        text: "Under the old **Korean age**, you were 1 on the day you were born, and everyone got a year older together on 1 January. A baby born on 31 December turned 2 the next morning.",
      },
      {
        type: 'p',
        text: "In June 2023 the law switched to international age, **만 나이** (man nai), the one you know from home. Daily life hasn't fully followed. Plenty of people still count by the year they were born, and some rules do too: you can buy alcohol from 1 January of the year you turn 19.",
      },
      {
        type: 'p',
        text: "When the law changed, I got younger on paper. Honestly, I never felt older anyway: my heart has stayed at 27.",
      },
      {
        type: 'p',
        text: "So when someone asks, the easiest answer is your birth year. Koreans ask it that way all the time: **몇 년생이에요?** (myeot nyeonsaeng-ieyo?), what year were you born?",
      },
      {
        type: 'p',
        text: "You don't have to wait for New Year to try the soup. Many Korean restaurants serve it all year, often with dumplings as **떡만둣국** (tteok-mandu-guk).",
      },
      {
        type: 'p',
        text: "I like that a birthday is yours, but getting older is something Korea does together. Seollal next year falls on 7 February. Eat your bowl that morning, and you get your year the old way.",
      },
    ],
  },
  {
    id: '2026-11-27-1652',
    title: "Why Seoul rings a bell 33 times on New Year's Eve",
    description:
      "At midnight on New Year's Eve, Seoul rings the Bosingak bell 33 times. Where the number comes from, who rings it, and how to be there.",
    teaser: 'Europe has fireworks at midnight. Seoul has a bell.',
    icon: 'bell',
    date: '2026-11-27',
    updated: '2026-12-03',
    keywords: ['NewYearInKorea', 'Bosingak', 'SeoulNewYear', 'NewYearsEve', 'Jongno', 'KoreanCulture', 'SeoulInDecember', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'bosingak-pav.jpg',
        alt: 'Bosingak, a two-storey wooden bell pavilion with red pillars and a tiled roof, between office towers in Jongno, Seoul',
        caption: 'Bosingak in Jongno, the bell pavilion in the middle of Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:Bosingak_Bell_Pavilion,_Seoul_(1)_(26259311707).jpg',
        credit: { author: 'Richard Mortel', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "At midnight in Europe the sky fills with fireworks. In Seoul, a crowd counts down in the street outside **보신각** (Bosingak), a bell pavilion in Jongno, and then a bell rings, slowly, 33 times.",
      },
      {
        type: 'p',
        text: "Koreans call it **제야의 종** (jeya-ui jong), the New Year's Eve bell, and it goes out live on TV across the country.",
      },
      {
        type: 'p',
        text: "I've never been to Bosingak at midnight myself. I watch it on TV or a YouTube live, and some years I counted down in church instead.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'bell', text: 'Why 33' },
      {
        type: 'p',
        text: "The number is older than the party. In the Joseon dynasty Seoul was a walled city, and **a bell told the gates when to open and close**: 28 strikes at night to shut them, 33 at dawn to open them again.",
      },
      {
        type: 'p',
        text: "The 33 comes from **Buddhism**, from its 33 heavens, as a wish for a peaceful country. Since 1953 Seoul has borrowed the dawn count to open the new year.",
      },
      {
        type: 'img',
        src: 'bosingak-bell.jpg',
        alt: 'The old bronze Bosingak bell, dark and weathered, on display in a museum hall',
        caption: 'The old Bosingak bell, cast in the 1400s, now in the National Museum of Korea.',
        href: 'https://commons.wikimedia.org/wiki/File:Bosingak_Bell,_Joseon_Dynasty,_1468_(17846650145).jpg',
        credit: { author: 'Gary Todd', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "The bell you hear is a newer one. The old bell, more than 500 years old, now rests in the **National Museum of Korea**, where you can see it any day.",
      },
      { type: 'space' },
      { type: 'h', icon: 'alarm_clock', text: 'Being there' },
      {
        type: 'p',
        text: "The ringers are about a dozen ordinary people the city picks each year from public nominations. Last time they included a bus driver who had saved his passengers.",
      },
      {
        type: 'p',
        text: "Last year the roads around Bosingak closed from 6 pm, and the last subways and buses ran later than usual. In other years trains have skipped Jonggak Station that night, so plan to walk the last bit. Come well before 11 pm and dress really warm.",
      },
      {
        type: 'p',
        text: "Gwanghwamun Square, a short walk away, holds its own countdown show with light art on the buildings, if the crowd at the bell is too much.",
      },
      {
        type: 'p',
        text: "I like that Seoul starts the year with a bell. If you go, stand close for the 33rd strike, then find somewhere warm.",
      },
      { type: 'route', cityId: 'seoul', pathId: 'naksan-cheonggyecheon', text: 'Our night walk along the city wall and Cheonggyecheon ends a few streets from Bosingak' },
    ],
  },
  {
    id: '2026-11-26-1750',
    title: "Christmas in Korea is a couples' holiday: where Seoul lights up for it",
    description:
      "In Korea, Christmas Eve is a date night, not a family dinner. Why couples took it, and the lights they walk under, from Cheonggyecheon to a lit garden.",
    teaser: 'Families already have two holidays of their own.',
    icon: 'christmas_tree',
    date: '2026-11-26',
    updated: '2026-12-03',
    keywords: ['ChristmasInKorea', 'KoreanChristmas', 'ChristmasEve', 'ChristmasDate', 'SeoulLights', 'Cheonggyecheon', 'SeoulInDecember', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'christmas-cheonggyecheon-lights.jpg',
        alt: 'Christmas light figures and snowflakes glowing over the Cheonggyecheon stream at night, people walking along the bank',
        caption: 'Christmas lights over the Cheonggyecheon stream in Seoul, a classic Christmas Eve walk.',
        href: 'https://commons.wikimedia.org/wiki/File:Christmas_Festival_at_Cheonggyecheon.jpg',
        credit: { author: 'Christian Bolz', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "In Europe, Christmas is the big family dinner. In Korea, **크리스마스 이브** (keuriseumaseu ibeu), Christmas Eve, is **a date night**, as big as Valentine's Day.",
      },
      {
        type: 'p',
        text: "On the 24th the streets under the lights fill with couples holding hands, and single friends joke that Christmas is meant to be spent with Kevin, the boy from Home Alone.",
      },
      {
        type: 'p',
        text: "That was me too: on Christmas I used to walk around with my girlfriend just to feel the atmosphere, and we'd go out to see the light displays.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'love_letter', text: 'Why couples got it' },
      {
        type: 'p',
        text: "Most Koreans aren't Christian, and families already have two long holidays of their own, **설날** (Seollal) and **추석** (Chuseok), three days each around one big table. Christmas is a single day off.",
      },
      {
        type: 'p',
        text: "There's an old reason too. For decades Korea had a night curfew, and Christmas Eve was one of the few nights it was lifted. Couples made the most of it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'purple_heart', text: 'How the night goes' },
      {
        type: 'p',
        text: "Dinner is booked weeks ahead, but most of the evening is a walk under the lights, and in December the lights are everywhere:",
      },
      {
        type: 'list',
        items: [
          "**The stream.** The [서울빛초롱축제](https://www.google.com/search?tbm=isch&q=%EC%84%9C%EC%9A%B8%EB%B9%9B%EC%B4%88%EB%A1%B1%EC%B6%95%EC%A0%9C%20%EC%B2%AD%EA%B3%84%EC%B2%9C) (Seoul Bitchorong Chukje), the Seoul Lantern Festival, fills Cheonggyecheon with light sculptures every evening from 6 to 11 pm. This winter it runs from 11 December to 31 January. Last winter there was also a Christmas market and a carousel on Gwanghwamun Square next door.",
          "**Myeong-dong.** The whole front of a department store plays a Christmas film, and the lit trees outside **Myeongdong Cathedral** are five minutes away.",
          "**A garden of lights.** Out in Gapyeong, the **Garden of Morning Calm** wraps its trees and whole hillsides in coloured lights from 4 December to 14 March. Couples go for the afternoon and stay until dark.",
        ],
      },
      {
        type: 'img',
        src: 'seoul-lantern-festival-cheonggyecheon.jpg',
        alt: 'Glowing lantern figures in red, orange and green robes standing in a row along the Cheonggyecheon stream at night, reflected in the water',
        caption: 'Lantern figures on the Cheonggyecheon stream at the Seoul Lantern Festival.',
        href: 'https://www.flickr.com/photos/99958070@N02/10610606963',
        credit: { author: 'travel oriented', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "The lanterns stretch from Cheonggye Plaza down to Samil Bridge, so you can walk the whole stream in one evening.",
      },
      {
        type: 'img',
        src: 'morning-calm-lights-hearts.jpg',
        alt: 'A big tree covered in white and purple lights at night, with heart-shaped light arches in front of it',
        caption: 'Light hearts at the Garden of Morning Calm, the one date spot outside Seoul.',
        href: 'https://www.flickr.com/photos/99958070@N02/9461499691',
        credit: { author: 'travel oriented', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "My [Garden of Morning Calm post](https://koreatravelpath.com/blog/2026-11-20-1713/) has the bus and the hours. The [Christmas markets post](https://koreatravelpath.com/blog/2026-11-13-1755/) has the markets, and the Myeong-dong film has [its own post](https://koreatravelpath.com/blog/2026-11-07-0709/).",
      },
      {
        type: 'img',
        src: 'christmas-gwanghwamun-square-night.jpg',
        alt: 'Gwanghwamun Square from above at blue hour in December, the statue of Admiral Yi, lit market stalls and the palace gate with mountains behind',
        caption: 'Gwanghwamun Square in December, lit up from the Admiral Yi statue to the palace gate.',
        href: 'https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg',
        credit: { author: 'Seoul Tourism Organization', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'If you visit at Christmas' },
      {
        type: 'p',
        text: "On the 24th itself every lit street is full of couples, which is half the fun. If you'd rather see the lights in peace, **go on a weekday before Christmas**, and on the day, start early in the evening.",
      },
      {
        type: 'img',
        src: 'christmas-myeongdong-cathedral-trees.jpg',
        alt: 'A row of lit Christmas trees with coloured baubles along a red-brick wall at night',
        caption: 'The Christmas trees outside Myeongdong Cathedral after dark.',
        href: 'https://commons.wikimedia.org/wiki/File:Christmas_trees_of_Myeongdong_Cathedral_20231223.jpg',
        credit: { author: 'Nat4Eben', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      { type: 'route', cityId: 'seoul', pathId: 'seoul-station-myeongdong', text: 'Myeong-dong, the department store film and the cathedral, on our evening walk' },
      {
        type: 'p',
        text: "If you're in Seoul on 24 December with someone you like, just walk under the lights. That's Christmas the Korean way. On your own, the lights on the stream are just as pretty, and restaurants are easier to get the next day.",
      },
    ],
  },
  {
    id: '2026-11-25-2051',
    title: 'Why Koreans eat red bean porridge on the winter solstice (dongji)',
    description:
      'What dongji, the winter solstice, means in Korea: red porridge that keeps bad spirits away, a rice ball for every year of your age, and free bowls in Seoul.',
    teaser: 'On the longest night, the ghosts hate red.',
    icon: 'steaming_bowl',
    date: '2026-11-25',
    updated: '2026-12-03',
    keywords: ['Dongji', 'WinterSolstice', 'Patjuk', 'RedBeanPorridge', 'KoreanFood', 'KoreanCulture', 'SeoulInDecember', 'Unhyeongung', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'dongji-patjuk-bowl.jpg',
        alt: 'A bowl of thick dark red bean porridge with white rice balls in it, on a straw mat',
        caption: 'Patjuk with its chewy rice balls, the dish of the longest night.',
        href: 'https://commons.wikimedia.org/wiki/File:Patjuk.jpg',
        credit: { author: 'wizdata', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "On 22 December this year, Korea has its longest night. The day is called **동지** (dongji), the winter solstice, and it has its own food: **팥죽** (patjuk), a thick, dark red porridge of red beans and rice.",
      },
      {
        type: 'p',
        text: "Its old name is **작은 설** (jageun seol), the little New Year. From here on the days get longer again, so people treated it as the moment the year turns.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'ghost', text: "Why red" },
      {
        type: 'p',
        text: "The longest night was when bad spirits were strongest, and they were believed to **hate the colour red**. So families cooked a big pot, offered a bowl to their ancestors and splashed porridge around the house to keep bad luck out.",
      },
      {
        type: 'p',
        text: "Floating in it are **새알심** (saealsim), chewy rice balls named after bird eggs. Some families give everyone as many as their age. People say you only turn a year older once you've had your dongji porridge. New Year's rice cake soup has the same saying.",
      },
      {
        type: 'p',
        text: "Last year was a **애동지** (aedongji), a 'baby dongji', because the day fell early in the lunar month. Porridge then was thought to be bad luck for children, so people made red bean rice cake, [팥시루떡](https://www.google.com/search?tbm=isch&q=%ED%8C%A5%EC%8B%9C%EB%A3%A8%EB%96%A1) (pat-sirutteok), instead. This year it falls mid-month, so the porridge is back.",
      },
      {
        type: 'img',
        src: 'dongji-patjuk-pot.jpg',
        alt: 'A big metal pot full of red bean porridge with a ladle, small bowls stacked beside it',
        caption: 'A big pot of patjuk, ladled out bowl by bowl.',
        href: 'https://commons.wikimedia.org/wiki/File:Korean_red_bean_porridge-Patjuk-01.jpg',
        credit: { author: 'taylorandayumi', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'red_paper_lantern', text: 'Free bowls in Seoul' },
      {
        type: 'p',
        text: "You can try it in Seoul too. Seoul's heritage sites mark the day, and last year all of these were free:",
      },
      {
        type: 'list',
        items: [
          "**Unhyeongung** (운현궁), a royal house near Anguk Station: on dongji itself, **400 bowls of porridge** from 11:30 until they ran out, plus traditional games and a 2026 calendar poster.",
          "**National Folk Museum** (국립민속박물관, Gungnip Minsok Bangmulgwan) inside Gyeongbokgung: a dongji ceremony anyone could bow at, a mask dance and talisman stamps. In porridge years it has handed out up to 1,000 bowls.",
          "**Namsangol Hanok Village** (남산골한옥마을, Namsangol Hanok Maeul): a Saturday before the day, with talisman making, red bean tea, rice cakes and free desk calendars.",
        ],
      },
      {
        type: 'p',
        text: "The calendars are a dongji custom too: the royal observatory used to hand out next year's almanac on this day. The 2026 programmes aren't out yet, so check the venues on Naver Map in mid-December. Any other winter day, porridge shops sell the sweeter [단팥죽](https://www.google.com/search?tbm=isch&q=%EB%8B%A8%ED%8C%A5%EC%A3%BD) (danpatjuk).",
      },
      { type: 'route', cityId: 'seoul', pathId: 'seoul-palaces', text: 'The National Folk Museum and the royal palaces around it, on our map' },
      {
        type: 'p',
        text: "If you are in Seoul on 22 December, have one hot bowl outside in the cold. And count your rice balls before you start.",
      },
    ],
  },
  {
    id: '2026-11-25-2027',
    title: "Korea's first sunrise of the year: what it means and where to watch it",
    description:
      "Why Koreans get up in the dark on 1 January to watch the first sunrise, what they wish for, and where to see it without a car: Seoul, Jeongdongjin, Busan, Jeju.",
    teaser: 'The real New Year party starts at 7:30 in the morning.',
    icon: 'sunrise',
    date: '2026-11-25',
    updated: '2026-12-03',
    keywords: ['FirstSunrise', 'Haedoji', 'KoreanNewYear', 'NewYearInKorea', 'Jeongdongjin', 'Haeundae', 'SeongsanIlchulbong', 'KoreaInWinter', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'first-sunrise-busan-crowd.jpg',
        alt: 'A dark crowd on a beach facing the sea as a red sun rises over the horizon',
        caption: "New Year's morning on a Busan beach: thousands of people, all facing the same way.",
        href: 'https://commons.wikimedia.org/wiki/File:Busan_New_Year_Festival.jpg',
        credit: { author: 'Busan Metropolitan City', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "In most of Europe, New Year's Day starts with a late breakfast. In Korea, people get up in the dark, climb a hill or stand on a frozen beach, and wait in silence for the sun.",
      },
      {
        type: 'p',
        text: "This is **해돋이** (haedoji), the first sunrise of the year. Going out to greet it is called **해맞이** (haemaji), and for many people it's as much a part of New Year as the midnight countdown.",
      },
      {
        type: 'p',
        text: "The first sunrise I remember best was on **Jirisan** (지리산), in the army. We had to climb the mountain to see it.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'sunrise', text: 'Why the first sunrise' },
      {
        type: 'p',
        text: "You make a **wish** (소원, sowon) as the sun comes up over the edge. Festivals hand out paper slips to write it on, and plenty of people go as a couple or with family.",
      },
      {
        type: 'p',
        text: "Then everyone goes home for a bowl of [떡국](https://www.google.com/search?tbm=isch&q=%EB%96%A1%EA%B5%AD) (tteokguk), rice cake soup. The old saying goes that you only turn a year older once you've eaten it.",
      },
      {
        type: 'img',
        src: 'first-sunrise-seoul-han-river.jpg',
        alt: 'People in winter coats on a bridge over the Han River, holding up phones toward a low orange sun beside a tall tower',
        caption: 'The first sunrise of 2023 over the Han River, seen from Seongsu-dong in Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:2023_sunrise_09_(52599232104).jpg',
        credit: { author: 'Korean Culture and Information Service (Kim Sunjoo)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'train', text: 'Where to watch it without a car' },
      {
        type: 'list',
        items: [
          "**Seoul**: the sun rose at 7:47 last year. Hills like **Achasan** (아차산) and **Haneul Park** (하늘공원, Haneul Gongwon) had free district festivals last year with music and wishes, and a Han River bridge works too.",
          "**Jeongdongjin** (정동진), Gangneung: a little station right on the beach, about two hours from Seoul by KTX. The sun came up around 7:39 last year, a few minutes before Seoul.",
          "**Haeundae** (해운대), Busan: the biggest crowd. News reports expected more than 100,000 people on the beach last year.",
          "**Seongsan Ilchulbong** (성산일출봉), Jeju: the 'sunrise peak'. Last year's festival ran from 31 December into New Year's morning, and the places for the summit sunrise filled up early.",
        ],
      },
      {
        type: 'img',
        src: 'first-sunrise-seongsan-ilchulbong.jpg',
        alt: 'The flat-topped crater of Seongsan Ilchulbong in silhouette against an orange morning sky, with calm water in front',
        caption: 'Seongsan Ilchulbong on Jeju at sunrise.',
        href: 'https://commons.wikimedia.org/wiki/File:Sunrise_with_Seongsan_Ilchulbong.jpg',
        credit: { author: 'Sukkim1996', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      { type: 'route', cityId: 'gangwon-do', pathId: 'gangneung', text: "Jeongdongjin's sunrise station and 30 more Gangneung places on our map" },
      {
        type: 'p',
        text: "Dress for minus ten: New Year's mornings here can be that cold. Get there an hour early, bring something hot to drink, and book an east-coast train for 31 December as soon as you can. This year's sunrise times should be close to last year's.",
      },
      {
        type: 'p',
        text: "If you're in Korea on 1 January, set an alarm. A Seoul hill is enough, but the sea is better.",
      },
    ],
  },
  {
    id: '2026-11-24-1702',
    title: 'Lovely Runner filming locations: the blue gate, the bridge and the pond',
    description:
      "Where Lovely Runner was filmed: Sol's house and the blue gate in Suwon, the confession at Hwahongmun, the bike ride by the pond and a stream in Seoul.",
    teaser: 'A family still lives behind the blue gate.',
    icon: 'umbrella_with_rain_drops',
    date: '2026-11-24',
    updated: '2026-12-03',
    keywords: ['LovelyRunner', 'LovelyRunnerFilmingLocations', 'KDrama', 'Suwon', 'Hwaseong', 'Haenggungdong', 'ByeonWooSeok', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "In **Lovely Runner** (선재 업고 튀어, Seonjae eopgo twieo), Sol goes back in time to save Sun-jae, the singer she loves, and lands in the year they were both nineteen. Most of those school-days scenes were filmed in one old corner of **Suwon**, an hour from Seoul, and you can walk all of them in an afternoon.",
      },
      {
        type: 'p',
        text: "I haven't watched it myself yet, but it's on my watch list now.",
      },
      {
        type: 'img',
        src: 'lovely-runner-yongyeon-night.jpg',
        alt: 'A lit pavilion on a small hill above a dark pond at night, the fortress wall glowing on the left and a gate on the right, all reflected in the water',
        caption: 'Banghwasuryujeong above Yongyeon pond at night, where Sun-jae and Sol ride a bike together. Hwahongmun is on the right.',
        href: 'https://commons.wikimedia.org/wiki/File:Hwahongmun_(68475987).jpeg',
        credit: { author: 'Eunghyo Lee', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', via: 'Wikimedia Commons' },
      },
      { type: 'video', id: '5kk0dYa8Ccc', title: 'Lovely Runner official trailer', caption: 'The official trailer, from CJ ENM.' },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'umbrella_with_rain_drops', text: 'Two houses, one lane' },
      {
        type: 'p',
        text: "In the lanes of **Haenggung-dong** (행궁동), Sol's house and Sun-jae's house face each other across one narrow alley. Sol's is a café now. Across the lane is the **blue gate** where the two of them share a yellow umbrella in the rain.",
      },
      {
        type: 'p',
        text: "A family really lives behind that gate. Fans take one photo from the lane and move on quietly, and I'd ask you to do the same.",
      },
      {
        type: 'p',
        text: "The painted walls where Sol pins Sun-jae to the wall on the way to school are five minutes away, in the mural village.",
      },
      { type: 'space' },
      { type: 'h', icon: 'blue_heart', text: 'The gate, and a stream in Seoul' },
      {
        type: 'p',
        text: "Ten minutes on is **Hwahongmun** (화홍문), the water gate in the old fortress wall where Sun-jae finally confesses. Right beside it, a pavilion looks down on a small pond, and at night it glows just like it does on screen.",
      },
      {
        type: 'img',
        src: 'lovely-runner-hwahongmun.jpg',
        alt: 'A stone bridge with seven arches and a pavilion on top, water falling over steps below it and a fountain in the stream',
        caption: 'Hwahongmun, the fortress water gate where Sun-jae confesses.',
        href: 'https://commons.wikimedia.org/wiki/File:Hwahongmun_20240929_004.jpg',
        credit: { author: 'Mobius6', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "The scene where it all begins is in Seoul. Sol slips while reaching for Sun-jae's watch in [Seongbukcheon](https://www.google.com/search?tbm=isch&q=%EC%84%B1%EB%B6%81%EC%B2%9C%20%EC%84%A0%EC%9E%AC%20%EC%97%85%EA%B3%A0%20%ED%8A%80%EC%96%B4) (성북천), a small stream five minutes from Sungshin Women's University Station on line 4. It's a calm neighbourhood stream, far quieter than Cheonggyecheon.",
      },
      { type: 'route', cityId: 'gyeonggi-do', pathId: 'hwaseong', text: 'All six Suwon filming spots on our fortress walk map' },
      {
        type: 'p',
        text: 'Go to Suwon on a weekday afternoon, walk the wall, and stay until the lights come on at the pond.',
      },
    ],
  },
  {
    id: '2026-11-23-1651',
    title: 'Jeju Olle trail in winter: which route to walk',
    description:
      'Walking the Jeju Olle trail in winter? Take the south coast routes, warmer and less windy, past ripe tangerines. Plus ferries, the 5 pm rule and safety calls.',
    teaser: 'The island has two winters.',
    icon: 'tangerine',
    date: '2026-11-23',
    updated: '2026-12-03',
    keywords: ['JejuOlle', 'JejuOlleTrail', 'OlleTrail', 'Jeju', 'Seogwipo', 'Tangerine', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Jeju has two winters. The cold **northwest wind** comes in from Siberia and hits the north side first, where Jeju City and the airport are. Hallasan stands in its way, so the south coast around **Seogwipo** stays a couple of degrees warmer, and Jeju City gets strong wind on about five times as many days.",
      },
      {
        type: 'img',
        src: 'olle-winter-tangerines.jpg',
        alt: 'A field of tangerine trees full of ripe orange fruit, a small farm shed and tall dark trees behind under a grey sky',
        caption: 'A tangerine orchard on Olle route 7, Seogwipo.',
        href: 'https://commons.wikimedia.org/wiki/File:Jejuolle-route-07(4).jpg',
        credit: { author: 'Jeju Olle Foundation', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "So if you're walking the **Olle trail** (제주올레, Jeju Olle) between December and February, walk the south.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'tangerine', text: 'South coast, orange trees' },
      {
        type: 'p',
        text: "Routes **5, 6 and 7** follow the Seogwipo coast. From mid-November to the end of December, the orchards beside the path are full of **gamgyul** (감귤), Jeju's tangerines, behind low black stone walls. Picking farms stay open into January.",
      },
      {
        type: 'p',
        text: "Route 6 is the gentle one and ends at the market in town. Route 7 is the cliff route, and route 5 passes the old camellia grove at Wimi. I loved all three, even in fog and drizzle.",
      },
      {
        type: 'img',
        src: 'olle-winter-route5.jpg',
        alt: 'A paved path through a tunnel of dark green trees, two benches on the left and the blue sea at the end',
        caption: 'Olle route 5, where the path opens onto the sea.',
        href: 'https://commons.wikimedia.org/wiki/File:Jejuolle-route-05(5).jpg',
        credit: { author: 'Jeju Olle Foundation', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      { type: 'route', cityId: 'jeju', pathId: 'jeju-olle-trail', text: 'Olle routes 5, 6 and 7 on one map, one colour per route, with the stamp boxes' },
      { type: 'space' },
      { type: 'h', icon: 'ferry', text: 'Keep a spare day' },
      {
        type: 'list',
        items: [
          "⛴️ Udo, Gapado and Chuja-do are Olle routes too, but their **ferries stop in high wind**, and winter has plenty of it. The last boat back from Udo goes around 17:00 from November to February.",
          "🌬️ Route 17 on the north coast ends near the airport. Save it for a calm day.",
          "⏰ The Olle office asks walkers to **finish by 5 pm in winter** (6 pm in summer). Start in the morning.",
          "📞 Walking alone? Tell the **Jeju Olle call centre** your route before you set off, and they'll ring you every hour to check you're fine (weekdays 08:00 to 18:30, weekends 09:00 to 18:00).",
        ],
      },
      {
        type: 'p',
        text: "In winter, walk the south coast. Tangerines on one side, the sea on the other, and be back before it gets dark.",
      },
    ],
  },
  {
    id: '2026-11-22-1755',
    title: 'Reply 1988: the Netflix K-drama that brings the old days back',
    description:
      'Our Netflix pick for old Korea: Reply 1988. Coal briquettes by the gate, side dishes passed next door and mums chatting on the alley bench.',
    teaser: 'Before the apartments, there was the alley.',
    icon: 'houses',
    date: '2026-11-22',
    updated: '2026-12-03',
    keywords: ['Reply1988', 'Kdrama', 'KdramaOnNetflix', 'OldSeoul', 'Korea1980s', 'Ssangmundong', 'Hyeri', 'ParkBogum', 'KdramaRecommendation', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "If a Korean friend tells you to watch just one drama, there's a good chance it's **Reply 1988**, **응답하라 1988** (eungdap-hara 1988). Koreans shorten it to **응팔** (eung-pal).",
      },
      {
        type: 'img',
        src: 'old-seoul-street-1988.jpg',
        alt: 'A Seoul shopping street in 1988: a green boxy car parked in front of small shops with hand-painted signs and piles of bags on the pavement',
        caption: 'A Seoul shopping street in February 1988, the year the drama is set.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea_-_Seoul_-_John_TDY_-_February_1988_2.jpg',
        credit: { author: 'Barbara Ann Spengler', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Most of Seoul now lives in tall apartment blocks. This drama goes back to before that: five families in one small alley in **Ssangmun-dong**, in the north of the city, gates open, everyone in everyone's business. Nobody fights a villain. The director has said the alley itself is the heart of the story.",
      },
      {
        type: 'p',
        text: "I watched every episode, and it brought so much back: the songs from the 대학가요제 (daehak gayoje), the university song festival on TV, the singers and dance groups everyone loved, even the snacks and the TV ads.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'houses', text: 'Things Seoul has almost lost' },
      {
        type: 'list',
        items: [
          "🔥 **Coal briquettes**, [연탄](https://www.google.com/search?tbm=isch&q=%EC%97%B0%ED%83%84%20%EA%B3%A8%EB%AA%A9) (yeontan): round grey blocks full of holes that heated the house. The burnt-out ones piled up white beside the gate.",
          "🍲 **Side dishes next door**: whoever made too much sent a bowl to the neighbours, and the bowl never came back empty.",
          "🪑 **The alley bench**, **평상** (pyeongsang): a low wooden platform where the mums sat in the evening, trimming vegetables and talking about their husbands and their in-laws.",
          "📻 **Late-night radio**: teenagers in their rooms with **별이 빛나는 밤에** (byeori binnaneun bame), \"On a Starry Night\", the music show hosted by the singer Lee Moon-sae.",
        ],
      },
      {
        type: 'video',
        id: 'c-EMf3JdxUA',
        title: 'Reply 1988 | Trailer with English subtitles',
        caption: 'The trailer with English subtitles, from Viu Philippines.',
      },
      {
        type: 'p',
        text: "The first two episodes are slow. Give it time. Later it gets very emotional, with small family moments like a dad buying a birthday cake.",
      },
      { type: 'space' },
      { type: 'h', icon: 'clapper_board', text: 'Before you press play' },
      {
        type: 'list',
        items: [
          "📺 It's on **Netflix** in many countries: 20 episodes of about an hour and a half each.",
          "🤫 It hides who Deok-sun (played by **Hyeri**) marries until the very last episode, and Korea split into two camps over it. Don't google it.",
          "📍 The alley was mostly a set. **Ssangmun Station** (line 4) is real, though, and the small lanes behind exit 2 still have that low, cosy feel.",
        ],
      },
      {
        type: 'p',
        text: "Watch it for the alley, not the plot. I think it's the closest you can get to old Seoul on a screen.",
      },
    ],
  },
  {
    id: '2026-11-21-1750',
    title: "Camellias on Jeju: Korea's winter flower",
    description:
      'Camellias flower in Korea all winter: pink ones from November, red ones until spring. What the flower means, and where to see them on Jeju.',
    teaser: 'The flower that blooms three times.',
    icon: 'love_letter',
    date: '2026-11-21',
    updated: '2026-12-03',
    keywords: ['Camellia', 'Dongbaek', 'Jeju', 'CamelliaHill', 'KoreaWinter', 'WinterFlowers', 'WhenTheCamelliaBlooms', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Korea's winter flower is the camellia, **dongbaekkkot** (동백꽃). It opens when almost nothing else does, red against dark green leaves, sometimes with snow on them.",
      },
      {
        type: 'photo',
        src: 'camellia-field.jpg',
        alt: 'A path between camellia trees covered in red flowers, black stone walls on the left, fallen petals on the ground and a mountain behind',
        caption: 'Camellias in full flower along a stone-walled path on Jeju.',
      },
      {
        type: 'p',
        text: "I love this about the red one. It doesn't drop its petals one by one. **The whole flower falls**, still perfect, and lies on the path. Koreans say a camellia **blooms three times**: on the tree, on the ground, and in your heart.",
      },
      {
        type: 'img',
        src: 'camellia-fallen.jpg',
        alt: 'A whole red camellia flower lying on a grey stone path, with two more fallen flowers behind it',
        caption: 'A red camellia falls in one piece.',
        href: 'https://commons.wikimedia.org/wiki/File:Fallen_common_camellia_flower.jpg',
        credit: { author: 'Kjoonlee', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Its flower meaning is **\"I love you more than anyone\"**. If the name sounds familiar, you may know the K-drama [When the Camellia Blooms](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EB%B0%B1%EA%BD%83%20%ED%95%84%20%EB%AC%B4%EB%A0%B5) (동백꽃 필 무렵). The heroine is called Dong-baek, and her bar is called Camellia.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'Pink first, red later' },
      {
        type: 'p',
        text: "There are two kinds. The pink **aegi-dongbaek** (애기동백), \"baby camellia\", opens first, from **November to January**, and drops its petals one at a time. The native red **dongbaek** (동백) comes later and stays through winter into early spring. That's the one that falls whole, and by February the ground under the old trees turns red.",
      },
      {
        type: 'img',
        src: 'camellia-pink.jpg',
        alt: 'A pink camellia flower with a yellow centre in front of dark leaves, more pink flowers behind',
        caption: 'Pink camellias at Camellia Hill, Jeju, photographed on 12 November.',
        href: 'https://www.flickr.com/photos/59899594@N00/5253866724/',
        credit: { author: 'golbenge', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: "Where to see it on Jeju" },
      {
        type: 'list',
        items: [
          "🏞️ [Camellia Hill](https://www.google.com/search?tbm=isch&q=%EC%B9%B4%EB%A9%9C%EB%A6%AC%EC%95%84%ED%9E%90%20%EB%8F%99%EB%B0%B1) (카멜리아힐): about **6,000 trees of 500 kinds**, so something is always in flower. Its camellia festival began on 20 November.",
          "🌳 [Wimi dongbaek grove](https://www.google.com/search?tbm=isch&q=%EC%9C%84%EB%AF%B8%20%EB%8F%99%EB%B0%B1%EB%82%98%EB%AC%B4%EA%B5%B0%EB%9D%BD) (위미 동백나무군락): a village woman, Hyun Maeng-chun, saved for years to buy bare land and planted camellia seeds there as a wall against the sea wind. More than 500 of her trees still stand.",
          "🌿 [Dongbaek Forest](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EB%B0%B1%ED%8F%AC%EB%A0%88%EC%8A%A4%ED%8A%B8) (동백포레스트): round, clipped pink trees, best from late December into January. Go in the morning.",
          "🌊 In Busan, **Dongbaek Island** at Haeundae is named after the flower. Its camellias start in December and peak in mid-January.",
        ],
      },
      {
        type: 'img',
        src: 'camellia-red.jpg',
        alt: 'A camellia bush with glossy dark leaves, two red flowers and a bud',
        caption: 'Red camellias opening at Camellia Hill.',
        href: 'https://www.flickr.com/photos/59899594@N00/5253866948/',
        credit: { author: 'golbenge', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "One more thing: for centuries Koreans pressed the seeds into **dongbaek-gireum** (동백기름), camellia oil, and combed it through their hair.",
      },
      {
        type: 'p',
        text: "On Jeju before January, you'll see the pink ones. For the red carpet under the old trees, go in February.",
      },
      { type: 'route', cityId: 'jeju', pathId: 'hallasan-winter-trekking', text: 'Hallasan in winter: snow trails, the 1100 Highland and the camellia gardens on one map' },
    ],
  },
  {
    id: '2026-11-20-1713',
    title: 'Garden of Morning Calm lights: worth the trip from Seoul without a car?',
    description:
      'The Garden of Morning Calm lighting festival runs from 4 December to 14 March. What you see, the ticket price, and the train and bus there and back from Seoul.',
    teaser: 'The last bus leaves before the garden closes.',
    icon: 'sparkles',
    date: '2026-11-20',
    updated: '2026-12-03',
    keywords: ['GardenOfMorningCalm', 'LightingFestival', 'Gapyeong', 'KoreaWinter', 'WinterLights', 'DayTripFromSeoul', 'NamiIsland', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Every winter the **Garden of Morning Calm**, 아침고요수목원 (Achim Goyo Sumogwon), wraps its trees, hedges and whole hillsides in lights. This is the photo of Korean winter you've probably seen already. It's in a mountain valley in Gapyeong, about two hours east of central Seoul by train and bus.",
      },
      {
        type: 'img',
        src: 'morning-calm-lights-pond.jpg',
        alt: 'A frozen pond at night, ringed by trees and shrubs covered in pink, blue and yellow lights',
        caption: 'The Garden of Morning Calm after dark in winter.',
        href: 'https://www.flickr.com/photos/99958070@N02/9464279614/',
        credit: { author: 'travel oriented', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "The lights are called **오색별빛정원전** (osaek byeolbit jeongwonjeon), the garden of five-coloured starlight. They're on from **4 December to 14 March**.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Is it worth the trip?' },
      {
        type: 'p',
        text: "I think it's worth it if you make it the end of a Gapyeong day. Two hours each way is a lot for one evening walk. With Nami Island in the afternoon and the garden at dusk, it's a full day out.",
      },
      {
        type: 'p',
        text: 'Get there before sunset. You see the garden in daylight first, then the lights come on at dusk and the valley goes blue and purple around you.',
      },
      {
        type: 'img',
        src: 'morning-calm-lights-purple-tree.jpg',
        alt: 'A bare tree at night with every branch covered in small purple and white lights',
        caption: 'Every branch gets its own string of lights.',
        href: 'https://www.flickr.com/photos/99958070@N02/9464278812/',
        credit: { author: 'travel oriented', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "A ticket is **₩11,000** for adults and you buy it at the gate. There is no booking, so nothing sells out. Dress warmer than you would in Seoul: it's a valley in the hills and you're outside the whole time.",
      },
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Without a car' },
      {
        type: 'list',
        items: [
          '🚆 ITX-Cheongchun train from **Yongsan** or **Cheongnyangni** to **Cheongpyeong Station**. The Gyeongchun subway line stops there too.',
          '🚌 City bus **30-6** from the station to the garden, which is the last stop. A taxi takes about 20 minutes.',
          '⏰ During the lights the garden is open 10:00 to 21:00, and until 23:00 on Saturdays. Last entry is an hour before closing.',
          '{red:The last bus back leaves the garden at 20:00}, on Saturdays too. After that you need a taxi.',
        ],
      },
      {
        type: 'p',
        text: "There is also the Gapyeong city tour bus, ₩8,000 for a day pass, {red:not running on Wednesdays}. It's handy for getting between the sights, but its last bus leaves the garden at 18:25 in December and January, about an hour after dark. I'd ride it there and take the 30-6 back.",
      },
      {
        type: 'img',
        src: 'morning-calm-lights-hill.jpg',
        alt: 'A snowy garden slope at night with trees and bushes lit in blue, green, yellow and purple',
        caption: 'The lights climb the slope behind the garden.',
        href: 'https://www.flickr.com/photos/99958070@N02/9464279522/',
        credit: { author: 'travel oriented', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "It's worth it as the last stop of a Gapyeong day. Go on a weekday, arrive around four, and check the bus times at the stop before you walk in.",
      },
      { type: 'route', cityId: 'gyeonggi-do', pathId: 'gapyeong', text: 'Gapyeong day trip: Nami Island, the gardens and the lake cafés' },
    ],
  },
  {
    id: '2026-11-20-0617',
    title: 'How to fold the jjimjilbang lamb towel (and why Koreans crack eggs on their heads)',
    description:
      'The sheep towel, the egg cracked on a friend’s forehead and the cold sikhye: the jjimjilbang you know from K-dramas, and how to fold the towel yourself.',
    teaser: 'Lose at rock-paper-scissors, wear the egg.',
    icon: 'ewe',
    date: '2026-11-20',
    updated: '2026-12-03',
    keywords: ['Jjimjilbang', 'SheepTowel', 'Yangmeori', 'KoreanSauna', 'KDrama', 'Sikhye', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "If you've watched K-dramas, you've seen it: someone in a jjimjilbang T-shirt on a heated floor, a towel on their head shaped like two little sheep ears. That's the [양머리](https://www.google.com/search?tbm=isch&q=%EC%B0%9C%EC%A7%88%EB%B0%A9%20%EC%96%91%EB%A8%B8%EB%A6%AC) (yangmeori), the lamb towel, and it lives in the **찜질방 (jjimjilbang)**, the Korean bathhouse.",
      },
      {
        type: 'img',
        src: 'jjimjilbang-lamb-towel-dog.jpg',
        alt: 'A small black and grey dog lying on a pink blanket with a white towel rolled into sheep ears on its head',
        caption: 'The lamb towel suits everyone. Even Byeol.',
        href: 'https://www.flickr.com/photos/59899594@N00/4285140922',
        credit: { author: 'Seongbin Im', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "Nobody knows who folded the first one. The story goes that it took off after the drama **My Lovely Sam-soon**, and it never left the screen. It's a little silly, and it's perfect for a cold day.",
      },
      { type: 'space' },
      { type: 'h', icon: 'ewe', text: 'Fold your own' },
      {
        type: 'list',
        items: [
          'Take the small towel from the front desk and lay it flat.',
          'Fold it lengthwise into three, so you have a long strip.',
          'Roll both ends tightly in towards the middle, and stop when the gap is about as wide as your head.',
          'Put the flat middle on top of your head. The two rolls sit over your ears like curls. Baa.',
        ],
      },
      {
        type: 'p',
        text: "It isn't a rule, just fun, and it makes every photo better.",
      },
      {
        type: 'img',
        src: 'jjimjilbang-kiln-corridor.jpg',
        alt: 'A long tiled corridor with arched doors to the hot kiln rooms and a painted mural on a curved stone wall',
        caption: 'The hot kiln rooms of a jjimjilbang, each behind its own little arch.',
        href: 'https://commons.wikimedia.org/wiki/File:2020-03-11_20.39.31_%EC%B0%9C%EC%A7%88%EB%B0%A9_%EB%B6%88%EA%B0%80%EB%A7%88.jpg',
        credit: { author: 'Choikwangmo9', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'egg', text: 'Eggs, on your head' },
      {
        type: 'p',
        text: "The snack is [맥반석 계란](https://www.google.com/search?tbm=isch&q=%EB%A7%A5%EB%B0%98%EC%84%9D%20%EA%B3%84%EB%9E%80) (maekbanseok gyeran), eggs baked slowly in the hot rooms until the shells turn brown. There's also a game: play rock-paper-scissors, and the loser gets an egg cracked on their forehead.",
      },
      {
        type: 'img',
        src: 'jjimjilbang-baked-eggs.jpg',
        alt: 'Five brown baked eggs on a white plate, two of them peeled',
        caption: 'Baked eggs: browner and firmer than boiled ones.',
        href: 'https://commons.wikimedia.org/wiki/File:Maekbanseok_Gyeran_2.jpg',
        credit: { author: '국립국어원 (National Institute of Korean Language)', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en' },
      },
      {
        type: 'p',
        text: "These eggs are harder than boiled ones, so go gently.",
      },
      {
        type: 'p',
        text: "Wash it down with an ice-cold [식혜](https://www.google.com/search?tbm=isch&q=%EC%B0%9C%EC%A7%88%EB%B0%A9%20%EC%8B%9D%ED%98%9C) (sikhye), a sweet rice drink with soft grains of rice floating in it. Egg, sikhye and lamb towel are the classic set.",
      },
      {
        type: 'p',
        text: "That's my favourite part too. After the hot rooms, a cold sikhye is the best.",
      },
      {
        type: 'img',
        src: 'sikhye-cans.jpg',
        alt: 'Two drink cans on a table, sikhye and sujeonggwa',
        caption: 'Sikhye (left) and sujeonggwa, a cinnamon and ginger punch. Both come in cans too.',
        href: 'https://commons.wikimedia.org/wiki/File:Korean_traditional_punches-01.jpg',
        credit: { author: 'L. W. Yang', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      },
      {
        type: 'p',
        text: "Even BTS did the full set. Jimin and Jungkook spent a sauna day with Choo Sung-hoon, sikhye and all:",
      },
      {
        type: 'video',
        id: 'blxtdZKpq_U',
        title: 'BTS Jungkook and Jimin at the sauna with Choo Sung-hoon',
        caption: 'Choo Sung-hoon’s own channel.',
      },
      {
        type: 'p',
        text: "How the baths, the hot rooms and the old stone kilns work is in [my Korean sauna post](https://koreatravelpath.com/blog/korean-sauna-stone-oven-for-humans/). Bring a friend.",
      },
    ],
  },
  {
    id: '2026-11-19-1639',
    title: 'Strawberry season in Korea: when it is, where to eat them',
    description:
      'Strawberry season in Korea runs from about December to April, in winter. Where to eat them in Seongsu, Seoul: rice cakes, bagels and bakeries on our map.',
    teaser: 'Here they ripen in the snow.',
    icon: 'strawberry',
    date: '2026-11-19',
    updated: '2026-12-03',
    keywords: ['KoreanStrawberry', 'StrawberrySeason', 'Seongsu', 'SeongsuCafe', 'SeoulBakery', 'Chapssaltteok', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "In Korea, strawberries are a winter fruit. They ripen in warm greenhouses from about December to April, so while Europe waits for June, Seoul eats them with snow outside. The big, soft, very sweet one you'll see everywhere is [설향](https://www.google.com/search?tbm=isch&q=%EC%84%A4%ED%96%A5%20%EB%94%B8%EA%B8%B0) (seolhyang).",
      },
      {
        type: 'p',
        text: "Once the berries are in, strawberry desserts pop up all over town, from towers of [딸기빙수](https://www.google.com/search?tbm=isch&q=%EB%94%B8%EA%B8%B0%EB%B9%99%EC%88%98) (ttalgi-bingsu), strawberry shaved ice, to strawberry cream sandwiches in the convenience stores. I would spend that day in **Seongsu**, the old warehouse quarter. The lanes on my map there are full of bakeries.",
      },
      {
        type: 'p',
        text: "I love strawberries, but in Korea they're really expensive. I love bingsu too, as long as it's not too sweet.",
      },
      {
        type: 'img',
        src: 'seoul-strawberry-bingsu.jpg',
        alt: 'A bowl of shaved ice piled with sliced strawberries, rice cakes and one whole strawberry on top',
        caption: 'Ttalgi-bingsu, strawberry shaved ice, at a café in central Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:Ttalgi-bingsu.jpg',
        credit: { author: 'Wei-Te Wong', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'strawberry', text: 'Where the berries go' },
      {
        type: 'p',
        text: "**Hanjeongseon** on Yeonmujang-gil makes [찹쌀떡](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EC%A0%95%EC%84%A0%20%EC%B0%B9%EC%8C%80%EB%96%A1) (chapssal-tteok), soft rice-cake balls with fruit inside. The one to try is the [쑥 생딸기](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EC%A0%95%EC%84%A0%20%EC%91%A5%20%EC%83%9D%EB%94%B8%EA%B8%B0) (ssuk saeng-ttalgi): a whole fresh strawberry in green mugwort dough. You taste the herb first, then the juice, and the berry is too big for one bite. The flavours change with the fruit.",
      },
      {
        type: 'p',
        text: "**Hearts Bakery** fills a bagel with fresh strawberries, strawberry cream and pistachio cream with crunchy kadaif, the [딸기 두바이 베이글](https://www.google.com/search?tbm=isch&q=%ED%95%98%EC%B8%A0%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EB%94%B8%EA%B8%B0%EB%91%90%EB%B0%94%EC%9D%B4%EB%B2%A0%EC%9D%B4%EA%B8%80) (ttalgi dubai beigeul). It is very sweet. Share it.",
      },
      {
        type: 'p',
        text: "At **Etre Bake House** people queue for the salt bread and financiers. Have them with a strawberry latte.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'croissant', text: 'Bread in between' },
      {
        type: 'p',
        text: "**Onion** is a bakery café in an old factory building, with raw concrete walls. The bread everyone carries out is the [팡도르](https://www.google.com/search?tbm=isch&q=%EC%96%B4%EB%8B%88%EC%96%B8%20%ED%8C%A1%EB%8F%84%EB%A5%B4) (pangdoreu), a tall golden loaf covered in powdered sugar. There's a queue at weekends.",
      },
      {
        type: 'img',
        src: 'seongsu-onion-pastry-counter.jpg',
        alt: 'Trays of croissants, pain au chocolat and sugar-dusted breads on a steel bakery counter',
        caption: 'The bread counter at Onion in Seongsu, in December.',
        href: 'https://www.flickr.com/photos/73479994@N00/52929818829',
        credit: { author: 'lazy fri13th', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "For brunch, **Friends & Yard** puts fresh strawberries and ricotta in its salad while the berries are in season.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seongsu-dong',
        text: 'Our Seongsu map, with every bakery and café as a pin',
      },
      {
        type: 'p',
        text: 'Go on a weekday morning, before the lanes fill up. Then walk it all off under the bare trees of Seoul Forest.',
      },
    ],
  },
  {
    id: '2026-11-18-1652',
    title: 'Where to see snow in Korea without hiking up a mountain',
    description:
      'Snowy Seoraksan by cable car, frost trees on Balwangsan, a white birch forest and the Goblin fir path: easy places to see real snow in Korea by train and bus.',
    teaser: 'The cable car does the climbing.',
    icon: 'snowflake',
    date: '2026-11-18',
    updated: '2026-12-03',
    keywords: ['KoreaWinter', 'SnowInKorea', 'Gangwon', 'Seoraksan', 'Balwangsan', 'WondaeriBirchForest', 'Goblin', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Snow in Seoul is mostly a few wet flakes that are gone by lunch. For the deep kind that squeaks under your boots, you go east to **Gangwon-do**, the mountain province. I think January and February are the best months for it.",
      },
      {
        type: 'p',
        text: "And you don't have to climb anything. Cable cars and flat forest paths take you there.",
      },
      {
        type: 'img',
        src: 'seoraksan-snow-valley.jpg',
        alt: 'A wide riverbed of snow-covered boulders below rocky mountains under a blue sky',
        caption: 'A snowed-in riverbed in Seoraksan National Park.',
        href: 'https://www.flickr.com/photos/34922584@N00/279600012',
        credit: { author: 'Fred Ojardias', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Flickr' },
      },
      { type: 'space' },
      { type: 'h', icon: 'mountain', text: 'Up by cable car' },
      {
        type: 'p',
        text: "At **Seoraksan** a cable car takes about five minutes up to the bare rock of Gwongeumseong. Snowy peaks on one side, the **East Sea** on the other. It stops in strong wind, so go up in the morning.",
      },
      {
        type: 'img',
        src: 'seoraksan-snow-ridge-sea.jpg',
        alt: 'Snow-covered Seoraksan ridges with towns and the sea in the distance',
        caption: 'Seoraksan in snow, with Sokcho and the sea behind.',
        href: 'https://www.flickr.com/photos/69135870@N00/4486324882',
        credit: { author: 'mendhak', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "At **Balwangsan**, above the Olympic ski slopes of Pyeongchang, a longer ride of about 20 minutes takes you to the top, almost 1,500 m up. On cold mornings the trees there are covered in [상고대](https://www.google.com/search?tbm=isch&q=%EB%B0%9C%EC%99%95%EC%82%B0%20%EC%83%81%EA%B3%A0%EB%8C%80) (sanggodae). That isn't snow. Freezing fog sticks to every twig and turns the whole forest white, and it melts as soon as the sun reaches it. So take the first cable car.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'evergreen_tree', text: 'Walks that stay flat' },
      {
        type: 'p',
        text: "In Inje, the [Wondae-ri birch forest](https://www.google.com/search?tbm=isch&q=%EC%9D%B8%EC%A0%9C%20%EC%9B%90%EB%8C%80%EB%A6%AC%20%EC%9E%90%EC%9E%91%EB%82%98%EB%AC%B4%EC%88%B2%20%EA%B2%A8%EC%9A%B8) is about 690,000 white trunks standing in white snow. A wide forest road climbs to it in about an hour. {red:It is closed on Mondays and Tuesdays}, and in winter the last entry is at 2 pm.",
      },
      {
        type: 'p',
        text: "Near Jinbu (Odaesan) KTX station, the [fir path to Woljeongsa](https://www.google.com/search?tbm=isch&q=%EC%9B%94%EC%A0%95%EC%82%AC%20%EC%A0%84%EB%82%98%EB%AC%B4%EC%88%B2%EA%B8%B8%20%EB%88%88) temple is about 1 km of flat earth under tall old trees. It's where Kim Shin and Eun-tak confess their love in **Goblin**, and with snow on the branches it looks just like the drama.",
      },
      {
        type: 'p',
        text: "Then end the day in warm water. **Seorak Waterpia** in Sokcho has outdoor hot-spring pools facing the ridges you rode up that morning.",
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'winter-trekking',
        text: 'Our winter map: Seoraksan, Balwangsan, the birch forest and the Goblin fir path',
      },
      {
        type: 'p',
        text: "Pack gloves and a warm hat. You don't need hiking boots.",
      },
    ],
  },
  {
    id: '2026-11-17-1720',
    title: 'What the first snow means in Korea: a date with no time and no place',
    description:
      'In Korea, couples promise to meet on the day of the first snow. Why it feels like first love, the nail-dye wish, a king\'s snow prank and the drama song.',
    teaser: 'You call when the flakes come.',
    icon: 'snowflake',
    date: '2026-11-17',
    updated: '2026-12-03',
    keywords: ['FirstSnow', 'KoreanRomance', 'KoreanCulture', 'KDrama', 'Goblin', 'Chimaek', 'SeoulWinter', 'LifeInKorea'],
    body: [
      {
        type: 'p',
        text: 'In Korea you can make a date with no time and no place. **첫눈 오면 만나자 (cheonnun omyeon mannaja)**: "let\'s meet when the first snow falls." When the flakes come, you call, and you go.',
      },
      {
        type: 'p',
        text: "I have my own first-snow story. On a first-snow night, I once told someone I liked how I felt.",
      },
      {
        type: 'p',
        text: 'The first snow is **첫눈 (cheonnun)**, and its 첫 (cheot) is the same "first" as in **첫사랑 (cheotsarang)**, first love. People say a first-snow promise has to be kept, and that whoever you are with when it falls is someone who matters.',
      },
      {
        type: 'img',
        src: 'first-snow-red-maple.jpg',
        alt: 'Snowflakes falling on a red maple tree in front of dark pine trees',
        caption: 'First snow on red maple leaves in Jongno, Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_First_Snowfall_in_Seoul_24_(10922101805).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'p',
        text: "This year it came early. Seoul's official first snow fell on the morning of **8 November**, twelve days before the usual date. It counts as soon as the observer at the weather station in Jongno sees flakes, and this time the flakes didn't settle. Lots of people missed it. I think if you didn't see it, your promise is still waiting.",
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'A wish on your nails' },
      {
        type: 'p',
        text: "In summer, girls dye their nails orange-red with crushed [봉숭아](https://www.google.com/search?tbm=isch&q=%EB%B4%89%EC%88%AD%EC%95%84%20%EB%AC%BC%EB%93%A4%EC%9D%B4%EA%B8%B0) (bongsunga) petals, garden balsam. If the colour is still on your nails when the first snow falls, your first love comes true. But nails grow, so it's not easy.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: 'Kings played with the first snow too. The Joseon royal records tell how the retired king **Taejong** packed fresh first snow into a parcel, called it medicine and had it sent to his older brother. It was an old game. If the snow parcel fooled you, you owed the sender a treat. If you caught the messenger first, the sender owed you one.',
      },
      { type: 'space' },
      { type: 'h', icon: 'poultry_leg', text: 'Chicken, beer and a love song' },
      {
        type: 'p',
        text: 'Dramas made it even more romantic. In **My Love from the Star**, the heroine says snowy days call for [치맥](https://www.google.com/search?tbm=isch&q=%EC%B9%98%EB%A7%A5) (chimaek), chicken and beer, and fried-chicken orders jumped in China after the episode aired.',
      },
      {
        type: 'p',
        text: '**Goblin** gave Korea its first-snow song: Ailee\'s **첫눈처럼 너에게 가겠다 (cheonnuncheoreom neoege gagetda)**, "I will go to you like the first snow". Save it for the next time the forecast shows a snowflake.',
      },
      {
        type: 'video',
        id: '6rS7OUGXUik',
        title: 'Ailee, "I will go to you like the first snow", Goblin OST, official audio',
        caption: 'Official audio from the Goblin soundtrack. Video: STONE MUSIC on YouTube.',
      },
      {
        type: 'p',
        text: 'If real snow falls while you are in Seoul, take one photo and send it to someone. In Korea, they will know what you mean.',
      },
    ],
  },
  {
    id: '2026-11-16-1634',
    title: 'Saju cafés in Seoul: your future, read from the hour you were born',
    description:
      'Saju cafés in Hongdae and Jongno read your fortune from your birth date and hour. What a reading is like, the couples question, and the robot that draws your face.',
    teaser: 'Bring your birth hour. And your crush\'s.',
    icon: 'crystal_ball',
    date: '2026-11-16',
    updated: '2026-12-03',
    keywords: ['Saju', 'SajuCafe', 'KoreanFortuneTelling', 'Hongdae', 'Jongno', 'SeoulCafe', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'Before a new job, a wedding or a new year, many Koreans go and have their **사주 (saju)** read. Saju means "four pillars": the year, month, day and hour you were born. A reader turns them into eight characters, your **팔자 (palja)**, and reads your life from those.',
      },
      {
        type: 'p',
        text: 'It is in everyday speech, too. When someone has an easy life, Koreans say **팔자 좋다 (palja jota)**: their eight characters are good. Surveys say about four in ten Korean adults have paid for a reading at least once.',
      },
      {
        type: 'img',
        src: 'saju-tents-night.jpg',
        alt: 'A row of lit fortune-telling tents on a Seoul pavement at night, signs reading saju, gunghap and tarot',
        caption: 'Street tents at night: 사주 (saju), 궁합 (gunghap) and 타로 (tarot) on every sign.',
        href: 'https://www.flickr.com/photos/9190330@N06/6319787850',
        credit: { author: 'theaucitron', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      { type: 'saju' },
      { type: 'space' },
      { type: 'h', icon: 'hot_beverage', text: 'Your future, with coffee' },
      {
        type: 'p',
        text: 'The readings have moved into cafés. **Hongdae** has a whole [타로 거리](https://www.google.com/search?tbm=isch&q=%ED%99%8D%EB%8C%80%20%ED%83%80%EB%A1%9C%EA%B1%B0%EB%A6%AC) (taro geori), tarot street, lined with small saju and tarot cafés, and **Jongno** and Insadong have their own.',
      },
      {
        type: 'img',
        src: 'tarot-saju-cafe.jpg',
        alt: 'People seated on stools inside a small glass-fronted tarot and saju café, seen from the street',
        caption: 'A small tarot and saju café: you sit down, give your birth date and listen.',
        href: 'https://www.flickr.com/photos/69047098@N00/4615098387',
        credit: { author: 'Jessica Gardner', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: 'You give your birth date and, if you know it, the hour. A reading takes half an hour to an hour. Tarot is the cheaper choice; a saju reading costs more, often tens of thousands of won. Prices are not fixed anywhere, so ask before you sit down.',
      },
      {
        type: 'p',
        text: "I haven't tried a saju café myself. I watch readings on YouTube, though, and it's fun to see what people get told.",
      },
      {
        type: 'p',
        text: 'The favourite question is **궁합 (gunghap)**: how well two people match. Couples come in together, and some people check a blind date\'s birth date before they even meet. Look for an "English OK" sign on the door.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'robot', text: 'The robot will see you now' },
      {
        type: 'p',
        text: 'The newest readers are machines. On Hongdae\'s tarot street, AI kiosks draw your cards and print the reading on a slip for about ₩3,000 to ₩5,000. Their owners say foreign visitors like them because there is no language to struggle with.',
      },
      {
        type: 'p',
        text: 'A café in Jongno goes further. An AI shaman reads your saju for ₩7,000 and prints you a lucky charm card. Then a [robot](https://www.google.com/search?tbm=isch&q=AI%20%EA%B4%80%EC%83%81%20%EB%A1%9C%EB%B4%87) looks you in the eye, reads your face, which Koreans call **관상 (gwansang)**, and draws your portrait while it talks, for ₩8,000. There is a queue at weekends.',
      },
      {
        type: 'p',
        text: "I wouldn't plan my life on it. But a reading with a friend, a printed charm and a robot portrait make a fun, very Korean hour. I think it's a better souvenir than another keyring.",
      },
    ],
  },
  {
    id: '2026-11-15-1720',
    title: 'Roasted sweet potatoes: the snack Korea cannot stop buying this month',
    description:
      'Roasted sweet potato (gun-goguma) is the snack of the Korean winter, and sales are jumping. What it tastes like, what Koreans eat it with, and where to find one.',
    teaser: 'Chewy skin, a creamy middle and a bowl of cold radish water.',
    icon: 'roasted_sweet_potato',
    date: '2026-11-15',
    updated: '2026-12-03',
    keywords: ['GunGoguma', 'RoastedSweetPotato', 'KoreanStreetFood', 'KoreanWinter', 'KoreanFood', 'KoreaInNovember', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'Walk past a Korean convenience store this month and you may smell it before you see it: a hot, sugary, slightly burnt smell. That is **군고구마 (gun-goguma)**, a roasted sweet potato, and it is the snack of the cold season.',
      },
      {
        type: 'p',
        text: 'Seven-Eleven says its roasted sweet potato sales were up 248% in the two weeks to 3 November, compared with the month before. Its delivery sales were nine times last year\'s.',
      },
      {
        type: 'img',
        src: 'gungoguma-drum-oven.jpg',
        alt: 'Sweet potatoes on a metal tray being pushed into a rusty drum roaster on a street',
        caption: 'The classic street roaster: a drum with the potatoes inside.',
        href: 'https://commons.wikimedia.org/wiki/File:Gungoguma_drum_can_(sweet_potato_roaster)_2.jpg',
        credit: { author: '국립국어원 (National Institute of Korean Language)', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Skin on, straight from the drum' },
      {
        type: 'p',
        text: 'The potato is roasted whole over a fire, skin on, until the outside goes chewy and the inside turns soft, creamy and very sweet. You eat it hot, and you blow on it before the first bite.',
      },
      {
        type: 'img',
        src: 'gungoguma-cut-open.jpg',
        alt: 'Roasted sweet potatoes cut open on a flowery plate, showing bright yellow flesh',
        caption: 'Cut open: the bright yellow middle.',
        href: 'https://commons.wikimedia.org/wiki/File:Gun-goguma_3.jpg',
        credit: { author: '촉촉지구', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
      },
      {
        type: 'p',
        text: 'You will hear about two kinds. **밤고구마 (bam-goguma)**, the chestnut sweet potato, is drier and firmer. **호박고구마 (hobak-goguma)**, the pumpkin sweet potato, is yellow, moist and softer.',
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "The classic partner is cold [동치미](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EC%B9%98%EB%AF%B8) (dongchimi), radish-water kimchi. A hot sweet bite, then a sip of cold, sharp broth. I think it's the best snack pairing in Korea.",
      },
      { type: 'space' },
      { type: 'h', icon: 'convenience_store', text: 'Where to find one' },
      {
        type: 'p',
        text: 'The old street carts are getting rarer. A cart costs about ₩300,000 to buy, and vendors say the margin is thin. So more people now buy from convenience stores and department stores, and the big convenience store chains all sell roasted sweet potatoes.',
      },
      {
        type: 'p',
        text: "Everyone likes roasted sweet potatoes. When I was younger, I saw sellers like this on so many streets.",
      },
      {
        type: 'p',
        text: 'Look for the smoke first. A cart sold them for ₩2,000–3,000 in central Seoul in 2021, and sweet potatoes have got dearer since.',
      },
      {
        type: 'p',
        text: "It's cheap, warm and filling. Buy one on a cold evening and eat it outside.",
      },
    ],
  },
  {
    id: '2026-11-14-1814',
    title: 'Kimjang: the weekend Korea makes a whole winter of kimchi',
    description:
      "It's kimjang season. Across Korea, families salt cabbages and make a winter's worth of kimchi together. What it is, what you'll see, and where to try it.",
    teaser: 'Pink rubber gloves, a mountain of cabbage, the whole family on the floor.',
    icon: 'leafy_green',
    date: '2026-11-14',
    updated: '2026-12-03',
    keywords: ['Kimjang', 'Kimchi', 'KoreanFood', 'KoreaInNovember', 'MuseumKimchikan', 'Insadong', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: "If you're in Korea in late November and a market is stacked high with cabbages, it isn't a sale. It's **김장 (gimjang)**, kimjang, the weekend a family makes its whole winter of kimchi in one go.",
      },
      {
        type: 'img',
        src: 'kimjang-seoul-plaza.jpg',
        alt: 'Seen from above, thousands of people in red aprons making kimchi at long yellow tables on Seoul Plaza',
        caption: "Seoul's kimchi-making and sharing festival on Seoul Plaza: thousands of red aprons, one giant batch for neighbours in need.",
        href: 'https://commons.wikimedia.org/wiki/File:Seoul_Kimchi_Making_Sharing_Festival_13_(15600628527).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'gloves', text: 'What actually happens' },
      {
        type: 'p',
        text: 'The cabbages are cut in half and salted overnight. Next day everyone sits on the floor around a plastic sheet in **pink rubber gloves** and rubs the red paste between every leaf: chilli powder, garlic, radish and [새우젓](https://www.google.com/search?tbm=isch&q=%EC%83%88%EC%9A%B0%EC%A0%93) (saeujeot), tiny salted shrimp.',
      },
      {
        type: 'p',
        text: "The finished kimchi goes into jars or, in a lot of homes, a [김치냉장고](https://www.google.com/search?tbm=isch&q=%EA%B9%80%EC%B9%98%EB%83%89%EC%9E%A5%EA%B3%A0) (gimchi naengjanggo), a second fridge just for kimchi. UNESCO lists kimjang as intangible heritage. Everyone in the family turns up to help.",
      },
      {
        type: 'p',
        text: "I make kimchi at home myself, and it tastes a bit different every time. For me the speed of fermenting matters most. I like it a little over-fermented, and not too salty.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'img',
        src: 'kimjang-pink-gloves.jpg',
        alt: 'Hands in pink rubber gloves rubbing red chilli paste into halved cabbages on a plastic sheet',
        caption: 'The pink gloves are part of the uniform.',
        href: 'https://commons.wikimedia.org/wiki/File:%EA%B9%80%EC%B9%98_%EA%B9%80%EC%9E%A5_Making_kimchi_IMG_2919.jpg',
        credit: { author: 'Anattadairy', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      {
        type: 'p',
        text: "This year the cabbages are cheaper than last year, but salted shrimp went up by more than 30%, so the shrimp is this season's big complaint.",
      },
      { type: 'space' },
      { type: 'h', icon: 'house_with_garden', text: 'Can you join in?' },
      {
        type: 'p',
        text: "Families don't usually invite strangers, but you can make your own whole-cabbage kimchi at **Museum Kimchikan** in Insadong, the kimchi museum. Booking sites sell the class with museum entry for about ₩29,000, and you take your kimchi home. The museum is open 10:00–18:00, {red:closed on Mondays}.",
      },
      {
        type: 'p',
        text: "Or just walk through a market this week. You'll see the cabbage stacks and the tubs of red paste everywhere.",
      },
      {
        type: 'p',
        text: "If a Korean friend says they're doing kimjang this weekend, say yes. You'll go home with a box of kimchi.",
      },
    ],
  },
  {
    id: '2026-11-14-0011',
    title: 'The AI-sung song at No. 1 in Korea: "Did you become the adult you dreamed of?"',
    description:
      "A song with an AI voice just went to No. 1 on Melon, Korea's biggest music chart. What it's about, who made it, and why people in their 30s and 40s love it.",
    teaser: 'The voice was made by AI, the words by a person.',
    icon: 'musical_note',
    date: '2026-11-14',
    updated: '2026-12-03',
    keywords: ['AIMusic', 'KoreanMusic', 'MelonChart', 'Meomuru', 'Suno', 'KoreanBallad', 'LifeInKorea'],
    body: [
      {
        type: 'p',
        text: "On Friday afternoon, 13 November, a song whose singer doesn't exist went to No. 1 on **Melon**, Korea's biggest music chart. It's called **꿈꾸던 어른이 되었나요? (kkumkkudeon eoreuni doeeonnayo)**, \"Did you become the adult you dreamed of?\", and it's the first song made with AI to top that chart.",
      },
      {
        type: 'video',
        id: 'xC8qdrj3Pjk',
        title: 'Meomuru, "Did you become the adult you dreamed of?", lyric video',
        caption: 'The whole song, with the Korean lyrics on screen. Video: 태초의 고막 (taechoui gomak) on YouTube.',
      },
      { type: 'space' },
      { type: 'h', icon: 'microphone', text: 'So who is singing?' },
      {
        type: 'p',
        text: 'Nobody, in the usual sense. The artist goes by **머무르 (meomureu)**, "to stay a while", and wrote the lyrics and steered the production. The voice was made with **Suno**, an AI music app, and AI helped with the melody too.',
      },
      {
        type: 'p',
        text: "It came out in June with no big launch and climbed slowly by word of mouth, until this week it passed the new K-pop idol songs.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'sparkles', text: 'Why it hits at 35' },
      {
        type: 'p',
        text: "It's a rock ballad about the grown-up you pictured as a kid and the one you actually turned into: busy, worried, a little worn out. Two thirds of its listeners on Melon are in their 30s and 40s.",
      },
      {
        type: 'p',
        text: "I get it. Most of the chart is idol pop for teenagers, and this one asks the question you ask yourself on a Sunday night before the work week.",
      },
      {
        type: 'p',
        text: "Could you tell the voice is AI? I don't think I could. Korean music apps don't mark AI songs, so many listeners only found out from the news. Some kept playing it anyway. Others say a machine has no business singing about growing up.",
      },
      {
        type: 'p',
        text: 'Real singers are joining in. The singer **Kwon In-ha** posted [a cover](https://youtu.be/WR0WOzeAA2E) on YouTube, so you can play the human version right after the AI one and pick your favourite.',
      },
    ],
  },
  {
    id: '2026-11-13-1755',
    title: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without',
    description:
      "This December Seoul has a Victorian street in Jamsil, a 1980s New York inside a mall and a market in front of a palace. Which ones are worth your evening.",
    teaser: 'One of them is a 1980s New York. Inside a mall.',
    icon: 'christmas_tree',
    date: '2026-11-13',
    updated: '2026-12-03',
    keywords: ['SeoulChristmas', 'ChristmasMarket', 'Gwanghwamun', 'LotteWorldTower', 'TheHyundaiSeoul', 'SeoulInDecember', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "This December, Seoul has a Victorian English street, a 1980s New York inside a department store and a whole Christmas market in front of a palace. One of them makes people queue for four hours. I'd rather spend those four hours on the other three.",
      },
      {
        type: 'img',
        src: 'seoul-christmas-gwanghwamun.jpg',
        alt: 'Gwanghwamun Square at night from above, with a lit Christmas tree, market stalls and the palace gate at the end of the avenue',
        caption: 'Gwanghwamun Square last December, market and tree in the middle, the palace gate at the end.',
        href: 'https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg',
        credit: { author: 'Seoul Tourism Organization', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      { type: 'space' },
      { type: 'h', icon: 'hourglass_not_done', text: 'The four-hour one' },
      {
        type: 'p',
        text: "**The Hyundai Seoul** in Yeouido built [New York in the 1980s](https://www.google.com/search?tbm=isch&q=%EB%8D%94%ED%98%84%EB%8C%80%20%EC%84%9C%EC%9A%B8%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%202026%20%EB%89%B4%EC%9A%95) on its fifth floor: thirteen red-brick buildings, yellow taxis, a news stand, and a chimney that really puffs steam. It's the Christmas all over Instagram right now.",
      },
      {
        type: 'p',
        text: "The problem is the queue. The online booking crashed on day one, and last year people without a booking waited three to four hours. Here is the inside, no queue needed:",
      },
      {
        type: 'video',
        id: 'FkPe4JIjecs',
        title: 'A 4K walk through The Hyundai Seoul Christmas Village 2026',
        caption: 'A walk through the 1980s New York street on the fifth floor, in 4K (video: The City TV on YouTube).',
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: "The three I'd pick" },
      {
        type: 'p',
        text: "🇬🇧 **Lotte Town Christmas Market**, Jamsil. A Victorian English street on the lawn under Korea's tallest tower: red brick, a clock tower, a carousel, carols, and a light show around the mall after dark. **19 November to 3 January**. You book online, and the weekend Fast Passes go first, so pick a weekday.",
      },
      {
        type: 'p',
        text: "🏯 **Gwanghwamun Market**. Stalls and a giant tree on the square, with the palace gate glowing at the end of the avenue. No ticket, you only pay for what you eat. It's part of the city's winter festival (**4 December to 31 January**); listings put the market itself at **11 December to 10 January**, but the city hasn't confirmed the days yet.",
      },
      {
        type: 'p',
        text: "🎬 **Shinsegae, Myeong-dong**. The whole front of the department store becomes a Christmas film every evening from 17:00 to midnight, until the end of January. I wrote about it [here](https://koreatravelpath.com/blog/2026-11-07-0709/).",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-station-myeongdong',
        text: 'Our walk from Seoul Station to the Myeong-dong lights',
      },
      {
        type: 'p',
        text: "My plan for a December night: Lotte in the afternoon, Gwanghwamun at dusk, Myeong-dong at the end. Only one booking, and no four-hour queue. Wear more than you think, because Seoul goes below zero after dark.",
      },
    ],
  },
  {
    id: '2026-11-12-1825',
    title: 'Is a hanok stay worth the price?',
    description:
      'A night in a hanok often costs more than a hotel, and your bed is a quilt on the floor. What you get for the money, what a night costs in Jeonju and Seoul, and what to check before you book.',
    teaser: 'You pay hotel money to sleep on the floor.',
    icon: 'house_with_garden',
    date: '2026-11-12',
    updated: '2026-12-03',
    keywords: ['HanokStay', 'Bukchon', 'Jeonju', 'Ondol', 'KoreaTravel', 'SeoulTravel'],
    body: [
      {
        type: 'p',
        text: "A night in a **한옥 (hanok)**, a traditional Korean house, often costs more than a good hotel. You sleep on quilts on the floor, and the doors are made of paper. I'd still like to try it once.",
      },
      {
        type: 'p',
        text: "I was born and grew up in Seoul, and I've never actually stayed in one. They're pricey.",
      },
      {
        type: 'img',
        src: 'hanok-stay-room.jpg',
        alt: 'A hanok guest room with a warm yellow floor, paper lattice windows, an old wooden chest and a stack of folded quilts',
        caption: 'Your bed for the night: that pile of quilts in the middle.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_20150119_08_(16321479002).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'sleeping_face', text: 'The warm floor' },
      {
        type: 'p',
        text: "You lay the bedding out yourself: a **요 (yo)**, a padded mat, and an **이불 (ibul)**, a thick quilt. Under it is the **온돌 (ondol)**, the heated floor, so on a cold night you lie down on warmth. For many guests this is the best part.",
      },
      {
        type: 'p',
        text: 'The doors are wooden frames covered in **한지 (hanji)**, mulberry paper. Morning light comes through it soft and early, so you wake up with the sun, like it or not.',
      },
      {
        type: 'img',
        src: 'hanok-stay-house.jpg',
        alt: 'A small hanok guesthouse in Bukchon with carved wooden doors, a curved tiled roof and a stone lantern in the yard',
        caption: 'A hanok stay in Bukchon, Seoul, seen from its little yard.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_20150119_04_(16136482787).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'p',
        text: "Then comes the evening. In Bukchon the busiest lane closes to visitors at 17:00, and in Jeonju the day-trippers catch their buses home. The old lanes get quiet, and **you get to stay**.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'money_bag', text: 'The price, honestly' },
      {
        type: 'p',
        text: "A simple room in **Jeonju** can cost under ₩100,000 a night. The pretty ones, with a private bathroom and a small yard, are often ₩200,000 or more. In Seoul's **Bukchon**, a whole house can run to a few hundred dollars. If Seoul is too expensive, try Jeonju.",
      },
      {
        type: 'dishes',
        items: [
          { icon: 'dollar_banknote', text: 'Book one night. You get the whole experience in one, and the second costs just as much.' },
          { icon: 'bed', text: 'Bad back? Many hanok stays now have rooms with a real bed. Check the photos.' },
          { icon: 'shower', text: 'Check the bathroom. Some older houses share one across the yard.' },
          { icon: 'alarm_clock', text: 'Check-in is often at 4 pm and check-out at noon, so you get a slow morning.' },
          { icon: 'pot_of_food', text: 'No snacks on the quilt. Some houses charge a cleaning fee for stains.' },
        ],
      },
      {
        type: 'img',
        src: 'hanok-stay-roofs.jpg',
        alt: 'Curved tiled hanok roofs in Bukchon with a snowy granite mountain behind',
        caption: 'Bukchon\'s roofs in January, with Bukhansan behind.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_20150119_06_(16321479692).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hanok-villages',
        text: 'Bukchon, Ikseon-dong and the lanes in between are on our Seoul hanok walk.',
      },
      {
        type: 'route',
        cityId: 'gyeongju-jeonju',
        pathId: 'jeonju',
        text: 'Staying in Jeonju instead? Pungnammun and the lit lanes after dark are on our Jeonju walk.',
      },
      {
        type: 'p',
        text: "I think it's worth it for one night. You pay for a warm floor and a quiet evening in an old neighbourhood. If the price is too much, pick Jeonju and a weekday.",
      },
    ],
  },
  {
    id: '2026-11-11-1728',
    title: 'What to wear in Seoul in December',
    description:
      'Seoul in December is around 3 °C by day and below zero at night. What Koreans actually wear, the short or long puffer question, and the hot packs in every convenience store.',
    teaser: 'Short puffer or long? Both, honestly.',
    icon: 'coat',
    date: '2026-11-11',
    updated: '2026-12-03',
    keywords: ['SeoulWinter', 'WhatToWear', 'KoreaInDecember', 'KoreanFashion', 'Padding', 'SeoulTravel', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Pack for real cold. Seoul in December is around **3 °C in the afternoon and below zero at night**, and the wind between the buildings makes it feel colder. It is a dry cold, so wear layers rather than one giant jacket.",
      },
      {
        type: 'photo',
        src: 'hongdae-winter-night.jpg',
        alt: 'A crowded Hongdae street on a winter night, trees wrapped in white lights and people in padded coats',
        caption: 'Our photo: Hongdae on a winter night. Count the padded coats.',
      },
      { type: 'space' },
      { type: 'h', icon: 'coat', text: 'The puffer question' },
      {
        type: 'p',
        text: "Every Korean owns a **패딩 (paeding)**, a padded down jacket. A few winters back the whole country wore the knee-length [롱패딩](https://www.google.com/search?tbm=isch&q=%EB%A1%B1%ED%8C%A8%EB%94%A9) (rong-paeding), and the streets were full of them.",
      },
      {
        type: 'p',
        text: "I wear duck or goose down. It's light and warm. Some days a long padded coat, some days a normal-length one.",
      },
      {
        type: 'p',
        text: "Now the short one, the **숏패딩 (syot-paeding)**, is the fashion pick, some cropped above the waist. But when a real cold snap arrives, the long ones come straight back out. So take a warm short puffer for the city, and don't worry about a long one on the coldest days. Nobody will look twice.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'snowflake', text: 'What else to pack' },
      {
        type: 'dishes',
        items: [
          { icon: 'coat', text: 'Thin warm layers under the puffer: a thermal top and leggings. Subways, shops and cafés are heated, so you will be taking layers off all day.' },
          { icon: 'scarf', text: 'A big scarf, and gloves that work on a phone screen. You will be checking the map with cold fingers.' },
          { icon: 'hiking_boot', text: 'Shoes with grip. Seoul is hilly, and the old lanes of Bukchon and Naksan get icy.' },
          { icon: 'fire', text: '[핫팩](https://www.google.com/search?tbm=isch&q=%ED%95%AB%ED%8C%A9) (hat-paek), hot packs: little heat pouches from any convenience store. When a cold snap hits, Korean stores sell several times more than usual. One in each pocket.' },
          { icon: 'lotion_bottle', text: 'Hand cream and lip balm. The heated rooms dry everything out.' },
        ],
      },
      {
        type: 'p',
        text: 'One more thing: Korean homes and hanok stays heat through the floor, the **온돌 (ondol)**. Take your shoes off, sit down, and the floor does the rest.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hongdae-hot-places',
        text: 'The street in our photo is on the Hongdae walk: the Red Road, the old railway park and Sinchon next door.',
      },
      {
        type: 'p',
        text: "A short puffer, thin layers, shoes with grip and a hot pack in each pocket. Dress like that and you'll be fine on a December night in Seoul.",
      },
    ],
  },
  {
    id: '2026-11-11-0011',
    title: 'Bungeoppang season: Korean fish bread, from ₩1,000 to Dubai pistachio',
    description:
      "Korea's winter fish bread is back on the street. What bungeoppang is, red bean or custard, why it costs ₩1,000 now, and the Dubai pistachio version.",
    teaser: 'Red bean or custard? Choose carefully.',
    icon: 'fish',
    date: '2026-11-11',
    updated: '2026-12-03',
    keywords: ['Bungeoppang', 'KoreanStreetFood', 'FishBread', 'DubaiChocolate', 'KoreanWinter', 'SeoulFood', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "When the first cold week comes, little carts appear on street corners in Korea, and the fish are back: **붕어빵 (bungeoppang)**, fish bread.",
      },
      {
        type: 'img',
        src: 'bungeoppang-rack.jpg',
        alt: 'Rows of golden fish-shaped bungeoppang cooling on a rack at a street stall',
        caption: 'Fresh off the iron, crisp at the edges.',
        href: 'https://commons.wikimedia.org/wiki/File:%ED%95%9C%EA%B5%AD%EA%B8%B0%ED%96%89_%EA%B9%80%EC%9E%A5_%EC%9D%8C%EC%8B%9D_%EB%B6%95%EC%96%B4%EB%B9%B5.jpg',
        credit: {
          author: 'EBS (Korea Educational Broadcasting System)',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        },
      },
      {
        type: 'p',
        text: "It's a fish-shaped waffle, thin and crisp outside, hot and soft inside. There's no fish in it. The classic filling is sweet red bean paste, and the other one is custard.",
      },
      {
        type: 'p',
        text: "This matters more than you'd think. Koreans are either **팥붕 (pat-bung)**, team red bean, or **슈붕 (syu-bung)**, team custard, and they will ask you.",
      },
      {
        type: 'p',
        text: "I'm on the custard side, but red bean is fine too.",
      },
      {
        type: 'photo',
        src: 'bungeoppang-stall.jpg',
        alt: 'A steaming street stall with fish bread on a rack and a handwritten sign: custard cream or red bean',
        caption: 'Our photo: the big choice, handwritten in three languages.',
      },
      { type: 'space' },
      { type: 'h', icon: 'money_bag', text: 'One fish, ₩1,000' },
      {
        type: 'p',
        text: "Fish bread used to be the cheapest treat on the street, three for ₩1,000. This season most Seoul stalls ask **₩1,000 for one**, and about ₩1,500 around Gangnam and Hongdae. Red beans have nearly doubled in price in three years, and the gas and paper bags cost more too.",
      },
      {
        type: 'p',
        text: "The carts are getting rarer, so people are happy to live near one. Koreans call it a **붕세권 (bung-segwon)**, a fish-bread neighbourhood. To find a cart, locals use the app **가슴속 3천원 (gaseumsok samcheonwon)**, '3,000 won in your heart', the cash you keep in your coat for exactly this.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'img',
        src: 'bungeoppang-pair.jpg',
        alt: 'Two bungeoppang fish breads on a paper sheet',
        caption: 'Two fish, one each. Or two for you.',
        href: 'https://commons.wikimedia.org/wiki/File:Boong_o_bbang.jpg',
        credit: {
          author: 'Penny Richards',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        },
      },
      { type: 'h', icon: 'fish', text: 'Then it went to Dubai' },
      {
        type: 'p',
        text: "Last winter Korea was crazy about **Dubai chocolate**, and fish bread got a Dubai version too. The [두바이 붕어빵](https://www.google.com/search?tbm=isch&q=%EB%91%90%EB%B0%94%EC%9D%B4%20%EB%B6%95%EC%96%B4%EB%B9%B5) (dubai bungeoppang) swapped the beans for pistachio cream and crunchy kadaif pastry.",
      },
      {
        type: 'p',
        text: "It cost about ₩5,000, five times a plain one, and up to ₩12,000 in some Gangnam cafés. Many shops made only a few dozen a day, and people still queued. If you spot one this winter, try it once. Then go back to the ₩1,000 one.",
      },
      {
        type: 'p',
        text: "Buy it hot from a cart and eat it right there on the street. Carry some cash and try both fillings. Koreans also argue about eating it head first or tail first.",
      },
    ],
  },
  {
    id: '2026-11-10-0420',
    title: 'A whale on the ceiling: Media and Art by Incheon Airport',
    description:
      "Two resorts beside Incheon Airport: Inspire's whale on a giant LED ceiling, Paradise City's art, spa and indoor funfair, and free shuttles from arrivals.",
    teaser: 'And a gold pumpkin in the lobby next door.',
    icon: 'airplane',
    date: '2026-11-10',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'IncheonAirport', 'InspireResort', 'AuroraShow', 'ParadiseCity', 'Cimer', 'Yeongjongdo'],
    body: [
      {
        type: 'p',
        text: "Most visitors only see the airport island, **영종도 (Yeongjong-do)**, from the plane window. Right beside the runways sit two big resorts with a whale on the ceiling, a spa and an indoor funfair, and both run **free shuttles** from the arrivals floor.",
      },
      { type: 'space' },
      { type: 'h', icon: 'spouting_whale', text: 'Inspire: a whale on the ceiling' },
      {
        type: 'p',
        text: "**Inspire** puts a hotel, a mall, an indoor water park and a concert arena under one roof. Its main street, **Aurora**, is 150 m long and 25 m high, and its ceiling and walls are one giant LED screen.",
      },
      {
        type: 'img',
        src: 'resort-inspire-aurora.jpg',
        alt: 'Visitors looking up at a huge LED ceiling and walls glowing pink and purple with a giant winged creature',
        caption: 'Aurora street at Inspire, during one of its shows.',
        href: 'https://heypop.kr/n/103063',
        credit: {
          author: 'INSPIRE Entertainment Resort',
          license: 'press photo',
          licenseUrl: 'https://www.inspireresorts.com/en/entertainment/attraction-venue/aurora',
          via: 'HEYPOP',
        },
      },
      {
        type: 'p',
        text: "A three-minute show plays through the day, and it is free. In **Under the Blue Land**, a humpback whale swims right over your head, and everyone films it. Round the corner, the **Rotunda** chandelier of 156 LED panels starts moving at quarter past and quarter to.",
      },
      {
        type: 'video',
        id: 'UTb4Mk1BAV8',
        title: 'Inspire resort whale show, full version',
        caption: 'The whole whale show, filmed by a visitor on the YouTube channel 편식어른이 (Pyeonsik Eoreuni).',
      },
      {
        type: 'p',
        text: 'Show times change with the seasons, so check the [Aurora schedule](https://www.inspireresorts.com/en/entertainment/attraction-venue/aurora) before you go.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'hot_springs', text: 'Paradise City: art and a spa' },
      {
        type: 'p',
        text: "A few minutes from Terminal 1, **Paradise City** is the pick for art lovers. Thousands of artworks hang around the resort, and a gold **Yayoi Kusama** pumpkin, 2.5 m tall, sits in the hotel lobby.",
      },
      {
        type: 'p',
        text: "Getting there is fun too. Besides the free shuttle bus, the airport's **maglev train** now runs as a free tourist ride from Terminal 1 and stops at Paradise City station. It floats on magnets and runs Tuesday to Sunday, 10:00 to 17:00.",
      },
      {
        type: 'img',
        src: 'resort-paradise-pumpkin.jpg',
        alt: 'A large gold pumpkin sculpture covered in black dots in a round marble hotel lobby',
        caption: "Yayoi Kusama's pumpkin in the Paradise City lobby.",
        href: 'https://m.place.naver.com/place/304210835/photo',
        credit: { author: 'Paradise City', license: 'press photo', licenseUrl: 'https://www.p-city.com/', via: 'Naver Map' },
      },
      {
        type: 'p',
        text: "Then there is **씨메르 (Ssimereu)**, Cimer, an art spa that plays with Korea's **찜질방 (jjimjilbang)** bathhouse culture, with pools under a glass roof. Across the plaza, **Wonderbox** is an indoor funfair themed on the night, teacups included.",
      },
      {
        type: 'img',
        src: 'resort-paradise-cimer.jpg',
        alt: 'An indoor pool with white loungers under a glass roof, lined by white arched balconies',
        caption: 'The glass-roofed pool at Cimer.',
        href: 'https://m.place.naver.com/place/1776546877/photo',
        credit: { author: 'Paradise City', license: 'press photo', licenseUrl: 'https://www.p-city.com/', via: 'Naver Map' },
      },
      {
        type: 'img',
        src: 'resort-paradise-wonderbox.jpg',
        alt: 'Giant teacup rides under a striped red, yellow and purple tent ceiling with lights',
        caption: 'The teacups at Wonderbox.',
        href: 'https://m.place.naver.com/place/1176188623/photo',
        credit: { author: 'Paradise City', license: 'press photo', licenseUrl: 'https://www.p-city.com/', via: 'Naver Map' },
      },
      {
        type: 'p',
        text: "I'd go to Inspire for the whale and the screens, and to Paradise City for the art and a long soak. Both are a free bus ride from Terminal 1, so you can easily do the two in one day.",
      },
      {
        type: 'route',
        cityId: 'incheon',
        pathId: 'yeongjongdo',
        text: 'The shuttle stops, the beaches and the sunset spots are on our Yeongjongdo map.',
      },
      {
        type: 'p',
        text: "If I had to pick just one, I'd go for the whale.",
      },
    ],
  },
  {
    id: '2026-11-09-2255',
    title: "Korean convenience store food in 2026: what's hot, and how to eat it there",
    description:
      "The Korean convenience store snacks everyone is buying in 2026, from roasted sweet potatoes to K-pop bread, and how locals cook ramen and eat right in the store.",
    teaser: 'A sweet potato, a K-pop bread and a ramen machine.',
    icon: 'convenience_store',
    date: '2026-11-09',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KoreanConvenienceStore', 'KoreanSnacks', 'CU', 'GS25', 'HangangRamen', 'BananaMilk'],
    body: [
      {
        type: 'p',
        text: "Back home, the corner shop is where you grab milk on the way home. In Korea, the **편의점 (pyeonuijeom)**, convenience store, is a sightseeing stop. Between July and September, foreign shoppers spent about **two-thirds more** at the two biggest chains, CU and GS25, than a year before.",
      },
      {
        type: 'img',
        src: 'cvs-banana-milk.jpg',
        alt: 'Little jar-shaped bottles of Korean banana, strawberry and melon flavoured milk in a row',
        caption: 'Binggrae banana milk, the chubby jar every visitor buys at least once.',
        href: 'https://commons.wikimedia.org/wiki/File:Binggrae_Banana_Flavored_Milk_04_(15723530512).jpg',
        credit: {
          author: 'Korea.net / KOCIS',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
        },
      },
      { type: 'space' },
      { type: 'h', icon: 'bread', text: 'On the shelf right now' },
      {
        type: 'dishes',
        items: [
          {
            icon: 'roasted_sweet_potato',
            text: "[군고구마](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EA%B5%B0%EA%B3%A0%EA%B5%AC%EB%A7%88) (gun-goguma), a roasted sweet potato from the little oven by the till. At CU it now outsells the steamed bun **three to one**, and foreign shoppers bought more than twice as many as last year.",
          },
          {
            icon: 'bread',
            text: "[리센느 빵](https://www.google.com/search?tbm=isch&q=CU%20%EB%A6%AC%EC%84%BC%EB%8A%90%20%EB%B9%B5) (Rescene ppang) at CU: each bun hides one of 27 **photo cards** of the K-pop group RESCENE. More than two million sold, and fans trade the rare cards.",
          },
          {
            icon: 'books',
            text: "[민음사 빵](https://www.google.com/search?tbm=isch&q=GS25%20%EB%AF%BC%EC%9D%8C%EC%82%AC%20%EB%B9%B5) (Minumsa ppang) at GS25 came wrapped like a classic novel with a **bookmark** inside. It sold out to the very end and is already gone. Sniff.",
          },
          {
            icon: 'cookie',
            text: "[두쫀쿠](https://www.google.com/search?tbm=isch&q=%EB%91%90%EC%AB%80%EC%BF%A0) (dujjonku), the Dubai chewy cookie, is still in tourists' baskets at both chains.",
          },
          {
            icon: 'chocolate_bar',
            text: "7-Eleven's [생초코파이 가토오쇼콜라](https://www.google.com/search?tbm=isch&q=%EC%84%B8%EB%B8%90%EC%9D%BC%EB%A0%88%EB%B8%90%20%EC%83%9D%EC%B4%88%EC%BD%94%ED%8C%8C%EC%9D%B4%20%EA%B0%80%ED%86%A0%EC%98%A4%EC%87%BC%EC%BD%9C%EB%9D%BC) (saeng chocopie gateau au chocolat), a chilled choco pie from Japan, here for this season only.",
          },
        ],
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'Cook it there, eat it there' },
      {
        type: 'p',
        text: "Many visitors are surprised that you can eat right there. There's a **hot-water tap**, a microwave and a counter by the window, and Koreans often eat dinner there.",
      },
      {
        type: 'p',
        text: "I used to go to Korean convenience stores a lot. There's so much instant food you can heat in their microwave, like dumplings and sausages, and the 도시락 (dosirak), the lunch boxes, are quite good.",
      },
      {
        type: 'p',
        text: "Many stores, especially along the Han River, have a [라면 조리기](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EB%9D%BC%EB%A9%B4%20%EC%A1%B0%EB%A6%AC%EA%B8%B0) (ramyeon jorigi), a ramen machine. Buy a packet, put the noodles in the store's paper bowl, press the button, and it boils them for you. That's **한강라면 (Hangang ramyeon)**, the K-drama picnic. CU's ramen library in Hongdae stocks 255 kinds, and foreigners buy most of them.",
      },
      {
        type: 'p',
        text: "Then there are the combos. [마크정식](https://www.google.com/search?tbm=isch&q=%EB%A7%88%ED%81%AC%EC%A0%95%EC%8B%9D) (Mark jeongsik) mixes cup tteokbokki with spaghetti cup noodles, a sausage and cheese, invented by a fan of GOT7's Mark. [뚱바 커피](https://www.google.com/search?tbm=isch&q=%EB%9A%B1%EB%B0%94%20%EC%BB%A4%ED%94%BC) (ttungba keopi) is banana milk poured over a pouch of hazelnut coffee in a cup of ice.",
      },
      {
        type: 'img',
        src: 'cvs-roasted-sweet-potatoes.jpg',
        alt: 'Roasted sweet potatoes piled on hot stones in a metal tray',
        caption: 'Sweet potatoes roasting on hot stones, Daegu.',
        href: 'https://commons.wikimedia.org/wiki/File:Roasted_Sweet_Potatoes_in_South_Korea.jpg',
        credit: {
          author: 'Brücke-Osteuropa',
          license: 'CC0',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
        },
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Skip a restaurant once. Get a hot sweet potato, a banana milk and a machine ramen, and eat at the window like Koreans do.",
      },
      {
        type: 'p',
        text: 'What would go in your basket first?',
      },
    ],
  },
  {
    id: '2026-11-08-2329',
    title: 'Our Blues: the Jeju drama that walks with you',
    description:
      'We kept thinking of the Netflix drama Our Blues on the Jeju Olle trail. Why this bittersweet, warm Jeju story stays with you after the last episode.',
    teaser: 'Some shows you finish. This one came along on the trail.',
    icon: 'blue_heart',
    date: '2026-11-08',
    updated: '2026-12-03',
    keywords: ['OurBlues', 'KDrama', 'Netflix', 'Jeju', 'JejuOlle', 'LeeByungHun', 'HanJiMin', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "The Jeju Olle trail runs with the sea on one side and black stone walls on the other. That is the island of **Our Blues** (우리들의 블루스, urideurui beulluseu).",
      },
      {
        type: 'p',
        text: "It's a Netflix series set in a small fishing village on Jeju. There's no single hero. Every few episodes belong to someone new: a fishmonger, a beginner haenyeo diver, a man selling groceries from his truck, an old woman at the five-day market.",
      },
      { type: 'video', id: '1C7Nph5gFxQ', title: 'Our Blues | Official Trailer | Netflix', caption: 'The official trailer, from Netflix K-Content.' },
      { type: 'space' },
      { type: 'h', text: 'Bitter and warm at once', icon: 'pot_of_food' },
      {
        type: 'p',
        text: "Nothing gets solved neatly. People are tired, stubborn, in debt, still angry at their parents. Then someone puts a bowl of food in front of someone else without a word, and it's warm again.",
      },
      {
        type: 'p',
        text: "Korean has a word close to it: **짠하다** (jjanhada). It's the ache you feel for someone you love when life is being hard on them. You feel it in almost every episode.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "One story is about a son, played by **Lee Byung-hun**, who has blamed his mother all his life. I won't spoil it. Just keep tissues near you for the last episodes, and maybe a pot of [된장찌개](https://www.google.com/search?tbm=isch&q=%EB%90%9C%EC%9E%A5%EC%B0%8C%EA%B0%9C) (doenjang jjigae), soybean paste stew.",
      },
      {
        type: 'p',
        text: "Young-hee, the twin sister with Down syndrome, is played by **Jung Eun-hye**, a real painter with Down syndrome. Her scenes are the gentlest in the whole show.",
      },
      {
        type: 'p',
        text: "The show ends on a simple line: we weren't born to be unhappy, **we were born to be happy**.",
      },
      {
        type: 'p',
        text: "I watched it too. Life is not easy, and the show doesn't pretend it is, but the people keep going forward anyway.",
      },
      { type: 'space' },
      { type: 'h', text: 'The women of the sea', icon: 'water_wave' },
      {
        type: 'p',
        text: "The show also shows the life of the [해녀](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EC%A3%BC%20%ED%95%B4%EB%85%80) (haenyeo), Jeju's women divers. They dive for sea urchin, shellfish and seaweed with **no oxygen tank**, one held breath at a time.",
      },
      {
        type: 'p',
        text: "Han Ji-min plays a beginner, a \"baby haenyeo\" at the bottom of the ranks, and Go Doo-shim one of the best divers in the village. The younger one calls the older women 삼춘 (samchun), Jeju's word for an elder neighbour. I like how the beginner finds her place among them.",
      },
      {
        type: 'p',
        text: "Listen for the **숨비소리** (sumbisori) when a diver comes up: a long whistle as she lets out the breath she held below. Their way of life is on the **UNESCO** list of intangible heritage.",
      },
      { type: 'space' },
      { type: 'h', text: 'Watch it, then walk it', icon: 'hiking_boot' },
      {
        type: 'p',
        text: "In the show, Jeju is where people work hard, gossip at the market and still stop to look at the sea in the evening. Walking the Olle, you see that island, not only the holiday one.",
      },
      {
        type: 'p',
        text: "The drama's market scenes are said to borrow the look of **Seogwipo Maeil Olle Market**, where Olle route 6 ends.",
      },
      {
        type: 'p',
        text: "Watch it slowly, one person's story at a time. It's bittersweet and warm.",
      },
      { type: 'route', cityId: 'jeju', pathId: 'jeju-olle-trail', text: 'Jeju Olle Trail 5-6-7: cliffs, camellias and the Seogwipo market at the end of route 6' },
    ],
  },
  {
    id: '2026-11-08-1956',
    title: 'Hidden gems near Seoul Station',
    description:
      'Two hours at Seoul Station? Walk the garden on an old overpass, see art in a spiral car-park ramp and the old station hall, then stroll into Myeong-dong.',
    teaser: 'Your train can wait. There is a garden on top of the road.',
    icon: 'train',
    date: '2026-11-08',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'SeoulStation', 'Seoullo7017', 'CultureStationSeoul284', 'DockingSeoul', 'SeoulLayover', 'ThingsToDoInSeoul'],
    body: [
      {
        type: 'p',
        text: "Most people only see Seoul Station from the platform, with a coffee in one hand and a suitcase in the other. Next time, leave two hours before your train. The few streets around it have three things almost every tourist walks straight past.",
      },
      {
        type: 'img',
        src: 'seoullo-night.jpg',
        alt: 'The Seoullo 7017 walkway lit in blue at night, with planters and small trees, between office towers',
        caption: 'Seoullo 7017 after dark.',
        href: 'https://commons.wikimedia.org/wiki/File:Night_View_in_Seoullo_7017_01.jpg',
        credit: { author: '분당선M', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'A garden on top of a road', icon: 'herb' },
      {
        type: 'p',
        text: 'Right outside the station, an old car overpass has become [서울로7017](https://www.google.com/search?tbm=isch&q=%EC%84%9C%EC%9A%B8%EB%A1%9C7017) (Seoullo 7017), a garden walkway about **17 m above the traffic**. It runs for around a kilometre, with planters, small trees and benches the whole way, and buses and trains rolling underneath you.',
      },
      {
        type: 'p',
        text: "If you've walked New York's High Line, you'll get the idea, only this one starts at a train station. It's open 24 hours, and I think it's nicest after dark, when the deck lights up. There are lifts to the street, so you can bring your suitcase.",
      },
      { type: 'space' },
      { type: 'h', text: 'Art in a car-park ramp', icon: 'performing_arts' },
      {
        type: 'p',
        text: 'Below the deck stands [문화역서울284](https://www.google.com/search?tbm=isch&q=%EB%AC%B8%ED%99%94%EC%97%AD%EC%84%9C%EC%9A%B8284) (Munhwayeok Seoul 284), the old red-brick station with the green dome. It is an exhibition hall now, and the old waiting hall alone is worth the detour. {red:It is closed on Mondays} and between shows.',
      },
      {
        type: 'img',
        src: 'culture-station-seoul-284.jpg',
        alt: 'The old Seoul Station building, red brick with a green dome, seen across a wide road',
        caption: 'The old station, now Culture Station Seoul 284.',
        href: 'https://commons.wikimedia.org/wiki/File:Culture_Station_Seoul_284_(_2014_08_05_).jpg',
        credit: { author: 'HaulS', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      {
        type: 'p',
        text: 'Then the odd one: [Docking Seoul](https://www.google.com/search?tbm=isch&q=%EB%8F%84%ED%82%B9%EC%84%9C%EC%9A%B8) (도킹서울, doking seoul), the old spiral parking ramp at the north end of the station, now filled with **public art**. You walk in from the Seoullo deck or from the Lotte Mart rooftop. Entry is free, and it is {red:closed on Mondays} too.',
      },
      {
        type: 'p',
        text: "For a layover, I'd do Seoullo at sunset, the art ramp, then walk into Myeong-dong for street food and the [Shinsegae light show](https://koreatravelpath.com/blog/2026-11-07-0709/).",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-station-myeongdong',
        text: 'Our Seoul Station to Myeong-dong map has every stop, the lifts and the toilets',
      },
    ],
  },
  {
    id: '2026-11-07-2106',
    title: 'Tourist trains: a heated floor, a wood stove and a tea ceremony',
    description:
      'Korea has trains you ride for the ride: one with heated-floor rooms, one with a wood stove, one with a tea ceremony. Which still run and how to book.',
    teaser: 'Take your shoes off, this train has a heated floor.',
    icon: 'hot_springs',
    date: '2026-11-07',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KoreaTrain', 'GoldTrain', 'VTrain', 'STrain', 'Ondol', 'Korail', 'ScenicTrain'],
    body: [
      {
        type: 'p',
        text: "Some Korean trains are not about arriving. I usually take the fastest train to save time, but these are the opposite: slow, a little silly, and they can sell out in minutes on a weekend.",
      },
      {
        type: 'img',
        src: 'tourtrain-gold-train-viaduct.jpg',
        alt: 'A yellow diesel locomotive pulling the long West Sea Gold Train along a concrete viaduct, hills behind it',
        caption: 'The West Sea Gold Train on its opening run in 2015.',
        href: 'https://commons.wikimedia.org/wiki/File:West_Gold_Train_11_(16237733390).jpg',
        credit: { author: 'Korea.net (Republic of Korea)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The one with a heated floor', icon: 'house_with_garden' },
      {
        type: 'p',
        text: 'The [서해금빛열차](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8) (Seohae-geumbit-yeolcha), the West Sea Gold Train, runs from Yongsan to Iksan along the west coast (see the [route map](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84)). Its best car has [온돌마루실](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EC%98%A8%EB%8F%8C%EB%A7%88%EB%A3%A8%EC%8B%A4) (ondol-maru-sil): nine private rooms with a **온돌** (ondol), heated floor, where you take your shoes off and sit on the floor.',
      },
      {
        type: 'p',
        text: 'Each room takes three to six people and costs an extra ₩30,000 to ₩40,000, depending on the source. The café car has a [foot bath](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EC%A1%B1%EC%9A%95%EC%B9%B4%ED%8E%98), but reports differ on whether it is open now. The train runs only a few days a week.',
      },
      {
        type: 'img',
        src: 'tourtrain-gold-train-ondol-room.jpg',
        alt: 'Two floor chairs with backrests in front of a wooden lattice screen, beside a window',
        caption: 'Floor seats in a Gold Train room. Shoes off.',
        href: 'https://commons.wikimedia.org/wiki/File:West_Gold_Train_07.jpg',
        credit: { author: 'Korea.net (Republic of Korea)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'img',
        src: 'tourtrain-gold-train-corridor.jpg',
        alt: 'A narrow train corridor with a stepping-stone path on the floor and wooden room partitions on one side',
        caption: 'The hanok-style corridor inside the train.',
        href: 'https://commons.wikimedia.org/wiki/File:West_Gold_Train_28_(15802633964).jpg',
        credit: { author: 'Korea.net (Republic of Korea)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'The slow, scenic ones', icon: 'mountain' },
      {
        type: 'list',
        items: [
          '[V-Train](https://www.google.com/search?tbm=isch&q=V-Train%20Korail%20Buncheon%20Cheoram): three retro cars with a charcoal stove and big windows. It rolls through the mountain gorges between Cheoram (in Taebaek, Gangwon) and Buncheon (in Bonghwa, North Gyeongsang) in about 1 hour 10 minutes. See the [route map](https://www.google.com/search?tbm=isch&q=%EB%B0%B1%EB%91%90%EB%8C%80%EA%B0%84%ED%98%91%EA%B3%A1%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84) and [inside the train](https://www.google.com/search?tbm=isch&q=%EB%B0%B1%EB%91%90%EB%8C%80%EA%B0%84%ED%98%91%EA%B3%A1%EC%97%B4%EC%B0%A8%20%EB%82%B4%EB%B6%80). One guide says there is no air-conditioning and no toilet on board.',
          '[S-Train](https://www.google.com/search?tbm=isch&q=S-Train%20Korail%20Namdo%20Sea%20train): **two routes**. One goes from Seoul to Yeosu on the Jeolla Line, through **Jeonju**, Namwon and Suncheon. The other runs along the south coast from Busan on the Gyeongjeon Line. Both are slow, with a turtle painted on the nose and a tea room where a traditional tea ceremony is held ([see inside](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8F%84%ED%95%B4%EC%96%91%EC%97%B4%EC%B0%A8%20%EB%82%B4%EB%B6%80%20%EB%8B%A4%EB%8F%84)). See the [route map](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8F%84%ED%95%B4%EC%96%91%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84).',
          '[DMZ Train](https://www.google.com/search?tbm=isch&q=DMZ%20%ED%8F%89%ED%99%94%EC%9D%B4%EC%9D%8C%EC%97%B4%EC%B0%A8%20%EB%8F%84%EB%9D%BC%EC%82%B0): Seoul Station to Dorasan, only as part of an organised tour, on the second and fourth Friday of the month, reports say. It restarted in April 2026. See the [route map](https://www.google.com/search?tbm=isch&q=DMZ%20%ED%8F%89%ED%99%94%EC%9D%B4%EC%9D%8C%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84%20%EC%84%9C%EC%9A%B8%EC%97%AD%20%EB%8F%84%EB%9D%BC%EC%82%B0%EC%97%AD). [Check the dates and book](https://www.korailtravel.com/web/submain/subTrain.asp).',
        ],
      },
      {
        type: 'img',
        src: 'tourtrain-v-train.jpg',
        alt: 'The white and red front of the V-Train locomotive, number 4460, at a mountain station',
        caption: 'The V-Train locomotive at a mountain station.',
        href: 'https://commons.wikimedia.org/wiki/File:Front_of_V-train.JPG',
        credit: { author: 'acrofan', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      },
      {
        type: 'img',
        src: 'tourtrain-s-train.jpg',
        alt: 'A blue locomotive with a painted turtle-dragon face and waves on its nose, waiting at a platform',
        caption: 'The S-Train locomotive, with its painted turtle nose.',
        href: 'https://commons.wikimedia.org/wiki/File:S-TRAIN.JPG',
        credit: { author: '인생살이', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'route',
        cityId: 'gyeongju-jeonju',
        pathId: 'jeonju',
        text: 'Getting off at Jeonju? Our Jeonju map has the hanok lanes, the royal shrine and the lotus pond',
      },
      {
        type: 'p',
        text: 'The O-Train, a mountain loop that older guides still list, stopped running in 2020.',
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Korail lists them all under **테마열차** (tema-yeolcha), theme trains, with a page for each. Book early. They can sell out within minutes on weekends and often skip Mondays or Tuesdays, so check the timetable before you book a hotel. If I took one, it would be the Gold Train with a friend, for the heated floor.",
      },
    ],
  },
  {
    id: '2026-11-07-1245',
    title: 'KTX, SRT or ITX? Which Korean train you actually need',
    description:
      'SRT merged into KTX on 1 September 2026. Which Korean train is which, which Seoul station to use, which seat to pick and how to book.',
    teaser: 'Three train names, one of them already gone.',
    icon: 'train',
    date: '2026-11-07',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KTX', 'SRT', 'ITX', 'KoreaTrain', 'Korail', 'SeoulToBusan', 'KoreaTransport'],
    body: [
      {
        type: 'p',
        text: 'Korean trains are easy to ride and strangely hard to name. KTX, SRT, ITX. And the guide you read last year is probably out of date.',
      },
      {
        type: 'p',
        text: "Me, I always take the fastest train. It saves time.",
      },
      {
        type: 'p',
        text: 'Here is the short version.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'SRT is gone', icon: 'train' },
      {
        type: 'p',
        text: 'Since 1 September, every high-speed train is **KTX**, booked in one app, **Korail+**. Fares fell about 10%. If a guide says "download the SRT app", skip it.',
      },
      { type: 'space' },
      { type: 'h', text: 'Which name is which', icon: 'railway_car' },
      {
        type: 'table',
        head: ['Name', 'What it is'],
        rows: [
          ['KTX', 'The fast one. Seoul to Busan in a little over 2 hours. The old SRT trains count as KTX now.'],
          ['ITX-Saemaeul, Mugunghwa', 'Slower and cheaper, with many stops. Reports say Seoul to Busan takes four to five hours. Fine for short hops, not for long ones.'],
        ],
      },
      {
        type: 'p',
        text: 'A KTX-Eum or KTX-Sancheon is just a newer KTX model. Same ticket, same ticket window.',
      },
      { type: 'space' },
      { type: 'h', text: 'Pick the right station', icon: 'ticket' },
      {
        type: 'p',
        text: 'Seoul has more than one high-speed station, and your destination decides which one:',
      },
      {
        type: 'list',
        items: [
          '**Seoul Station:** Busan, Daegu, Gyeongju, Ulsan',
          '**Yongsan:** Jeonju, Gwangju, Mokpo, Yeosu',
          '**Suseo:** Busan and the southeast, Gwangju. Handy if you sleep in Gangnam or Jamsil.',
          '**Cheongnyangni:** Gangneung, Andong',
        ],
      },
      {
        type: 'p',
        text: "Check the departure station on the booking screen before you pay. Two stations can serve the same city, so this is an easy mistake to make.",
      },
      { type: 'space' },
      { type: 'h', text: 'Which seat to pick', icon: 'ticket' },
      {
        type: 'p',
        text: 'Most KTX trains have two classes: **standard** and a roomier one. The older KTX and the KTX-Sancheon call it **first class**, [특실](https://www.google.com/search?tbm=isch&q=KTX%20%ED%8A%B9%EC%8B%A4) (teuk-sil). The newer KTX-Eum and KTX-Cheongryong call it **superior**, [우등실](https://www.google.com/search?tbm=isch&q=KTX%20%EC%9A%B0%EB%93%B1%EC%8B%A4) (udeung-sil).',
      },
      {
        type: 'p',
        text: "The roomier seats are wider with more legroom, and first class has just one seat on one side of the aisle. On a two-hour ride I would stay in standard. It pays off if you are tall, or travelling on a packed holiday weekend.",
      },
      {
        type: 'p',
        text: 'Travelling with friends or family? Look for the table seats, [가족석](https://www.google.com/search?tbm=isch&q=KTX%20%EA%B0%80%EC%A1%B1%EC%84%9D) (gajok-seok): four seats around a table, two facing forward and two backwards. Pick them on the seat map.',
      },
      {
        type: 'p',
        text: 'Some seats on older trains face backwards, and some rows face each other across a table. Your ticket shows the direction, so pick a forward-facing seat on the seat map if backwards makes you queasy.',
      },
      {
        type: 'p',
        text: 'If the reserved seats are sold out, Korail often sells a **standing ticket**. It is a fine fallback for a short hop and a miserable one for the whole way to Busan. Big suitcases go in the racks at the ends of each carriage, and those fill fast, so board early.',
      },
      { type: 'space' },
      { type: 'h', text: 'Booking as a foreigner', icon: 'mobile_phone' },
      {
        type: 'p',
        text: 'Korail\'s **English website** takes overseas cards and needs no Korean phone number, only a name, an email and a password. The Korail+ app can be fussier with foreign cards, so if a payment fails, switch to the website.',
      },
      {
        type: 'p',
        text: 'Tickets go on sale at **7:00 AM, two months before** the day, and weekends and holidays sell out. Type your name exactly as it is in your passport.',
      },
      {
        type: 'p',
        text: 'One trap in Gyeongju: the KTX stops at Gyeongju Station, outside the old town. Bus 700 into town takes roughly 40 to 55 minutes for about ₩1,500, and a taxi about 20.',
      },
      {
        type: 'p',
        text: 'Seoul to Busan: KTX from Seoul Station, or from Suseo if you sleep in Gangnam. Around ₩54,000 each way. Jeonju: KTX from Yongsan. Book on the English website, two months ahead, and stay in standard unless you are tall.',
      },
    ],
  },
  {
    id: '2026-11-07-0709',
    title: "It's Finally Here!!! Shinsegae Christmas Media Facade 2026",
    description:
      "Shinsegae's Myeong-dong store turns its outer wall into a Christmas screen from 6 November. What is on it, where to stand, and the video.",
    teaser: 'A bear, a balloon boat and a whole building.',
    icon: 'christmas_tree',
    date: '2026-11-07',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Christmas', 'ShinsegaeSquare', 'Myeongdong', 'MediaFacade', 'SeoulChristmas', 'ChristmasInSeoul'],
    body: [
      {
        type: 'p',
        text: 'The first big Christmas light show of the season is here. The **Shinsegae** main store in Myeong-dong turns its whole outer wall into a Christmas screen in the evenings, and it is free to watch.',
      },
      {
        type: 'video',
        id: 'hUwDfLQEa38',
        title: "It's Finally Here!!! Shinsegae Christmas Media Facade 2026",
        caption: 'The 2026 Christmas film on the Shinsegae wall. Video: Seoul Walking Day on YouTube.',
      },
      { type: 'h', text: 'What is on the wall', icon: 'christmas_tree' },
      {
        type: 'p',
        text: 'A bear puts a Christmas wish letter on a **balloon boat**, travels along with it and helps finish the Christmas tree.',
      },
      {
        type: 'p',
        text: "It is a little story, not just flashing lights, and that's why I like it as the first stop of the season.",
      },
      { type: 'h', text: 'Where to stand', icon: 'round_pushpin' },
      {
        type: 'p',
        text: 'The viewing point is the plaza in front of the store, known as the **한국은행 분수대** (Hanguk Eunhaeng bunsudae), the Bank of Korea fountain. Take **Hoehyeon Station** (Line 4).',
      },
      {
        type: 'p',
        text: '**Last season the show ran from 17:00 to midnight.** This year\'s hours were not announced yet, so check on the day.',
      },
      {
        type: 'p',
        text: "More on this week in Korea on my [events page](https://koreatravelpath.com/this-week/).",
      },
      {
        type: 'p',
        text: "Free, easy to reach and a nice first Christmas stop. Dress warmly.",
      },
    ],
  },
  {
    id: '2026-11-06-2323',
    title: 'My pick for you: Mr. Sunshine on Netflix',
    description:
      'My pick for you: Mr. Sunshine, a Korean drama about the fight to keep a country, from the writer of Goblin. With the official Netflix trailer.',
    teaser: 'A big story from the last days of old Korea.',
    icon: 'clapper_board',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['MrSunshine', 'KDrama', 'Nonsan', 'Netflix', 'KoreanDrama', 'LeeByungHun', 'KimTaeRi', 'HistoricalDrama', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'My pick for you this weekend is **Mr. Sunshine**, on Netflix. It is about people who fought to keep their country in the last days of old Korea, and it is one of the dramas I would send to a friend first.',
      },
      {
        type: 'video',
        id: 'rPJSo4fhtRU',
        title: 'Mr. Sunshine | Official Trailer [HD] | Netflix',
        caption: 'The official Netflix trailer. Video: Netflix on YouTube.',
      },
      { type: 'h', text: 'What it is about', icon: 'fire' },
      {
        type: 'p',
        text: 'Eugene is born into slavery, escapes to America and comes back as a US Marine officer. Ae-shin is a noblewoman who secretly fights as a **sniper**. Both are pulled into the fight to keep Korea free.',
      },
      {
        type: 'p',
        text: 'It comes from Kim Eun-sook, the writer of **Goblin**, with Lee Byung-hun and Kim Tae-ri in the lead roles. Twenty-four episodes, so start it on a weekend.',
      },
      {
        type: 'p',
        text: '**Be warned, it is not light viewing. It is about a country losing its freedom, and it is sad. Keep tissues close.**',
      },
      {
        type: 'p',
        text: "I watched it all. It's a bittersweet love story set in a sad time of Korean history.",
      },
      { type: 'h', text: 'Then visit the set', icon: 'classical_building' },
      {
        type: 'p',
        text: 'You can stand where it was filmed. **Sunshine Studio** in Nonsan is the main open set, with the **Glory Hotel** from the story.',
      },
      {
        type: 'p',
        text: "I stopped at the set myself, on my way home from Jeonju.",
      },
      {
        type: 'p',
        text: "My K-drama map has it too, plus two more places where Mr. Sunshine was filmed.",
      },
      {
        type: 'route',
        cityId: 'theme',
        pathId: 'k-drama-shooting-spots',
        text: 'See the Mr. Sunshine set on our K-drama shooting spots map',
      },
      {
        type: 'p',
        text: "It's sad, but I think it's worth every episode. Keep tissues close and start it on a free weekend.",
      },
    ],
  },
  {
    id: '2026-11-06-1815',
    title: 'Puppy kindergarten in Korea: an entrance exam, a school bus and a class president',
    description:
      'Korean puppy kindergartens test new pupils on "sit" and "wait", send a bus in the morning, mail a daily report home and now elect class presidents.',
    teaser: 'Sit, wait, then run for class president.',
    icon: 'dog_face',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'PuppyKindergarten', 'KoreanDogs', 'PuppySchool', 'Jindo', 'ILiveAlone', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: 'In Korea, a lot of puppies go to school. Not a weekend obedience class: a proper **강아지 유치원** (gangaji yuchiwon), puppy kindergarten, with a teacher, a school bus and a note home every day.',
      },
      {
        type: 'p',
        text: 'And to get in, you take an exam.',
      },
      {
        type: 'img',
        src: 'dogschool-jindo-puppy.jpg',
        alt: 'A fluffy cream-coloured Jindo puppy lying on a blanket, looking straight at the camera with its tongue out',
        caption: 'A 진돗개 (Jindotgae) puppy, Korea\'s own breed. Future applicant, nervous about "wait".',
        href: 'https://commons.wikimedia.org/wiki/File:Jindo_puppy.jpg',
        credit: { author: 'beethoven_e', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The entrance exam', icon: 'memo' },
      {
        type: 'p',
        text: 'Teachers check whether a puppy stays calm without its owner, gets along with other puppies and can do **"sit"** and **"wait"**. A puppy that bites or panics can be turned away.',
      },
      {
        type: 'p',
        text: 'Pass, and the day looks very familiar. A bus collects the pupils in the morning. Owners get an [알림장](https://www.google.com/search?tbm=isch&q=%EA%B0%95%EC%95%84%EC%A7%80%20%EC%9C%A0%EC%B9%98%EC%9B%90%20%EC%95%8C%EB%A6%BC%EC%9E%A5) (allimjang), a daily note with photos: what they ate, who they played with and how the toilet went. Some schools hold sports days and a midterm-style review twice a year.',
      },
      {
        type: 'p',
        text: 'And then there is nap time: a whole class asleep in a row, each puppy on its own mat under its own little blanket.',
      },
      {
        type: 'video',
        id: 'yrQIlFhhjsM',
        title: 'Puppies enjoy nap time in the dog kindergarten, SBS TV Animal Farm',
        caption: 'Nap time at a puppy kindergarten. Video: SBS TV Animal Farm on YouTube.',
      },
      { type: 'space' },
      { type: 'h', text: 'Vote for me, woof', icon: 'ballot_box_with_ballot' },
      {
        type: 'p',
        text: 'This year, puppy kindergartens started electing class presidents. Candidates get [campaign posters](https://www.google.com/search?tbm=isch&q=%EA%B0%95%EC%95%84%EC%A7%80%20%EC%9C%A0%EC%B9%98%EC%9B%90%20%EB%B0%98%EC%9E%A5%20%EC%84%A0%EA%B1%B0%20%ED%8F%AC%EC%8A%A4%ED%84%B0) promising more playtime and better snacks. One school wants home-training videos before a puppy may stand. And the voting? At some schools, the puppies crowd around the candidate they like.',
      },
      {
        type: 'p',
        text: "It went national in May, when the cartoonist Kian84's puppy won on the TV show **I Live Alone**.",
      },
      {
        type: 'img',
        src: 'dogschool-donggyeongi-puppies.jpg',
        alt: 'Two puppies standing on grass, one brindle and one white, both with their tongues out',
        caption: 'Two 동경이 (Donggyeongi) puppies, a short-tailed Korean breed. Clearly running on a joint ticket.',
        href: 'https://commons.wikimedia.org/wiki/File:Two_Puppy_Donggyeongi.jpg',
        credit: { author: 'Korea Heritage Service', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      {
        type: 'p',
        text: 'Why all this? Most Korean owners call their pet family, and on one big shopping site, pet strollers now outsell baby strollers.',
      },
      {
        type: 'p',
        text: "I really like the daily photo report on what the puppy ate and who it played with. I think I would fail the \"wait\" test myself.",
      },
    ],
  },
  {
    id: '2026-11-06-0547',
    title: 'Is Daiso skincare in Korea actually good?',
    description:
      'Is Daiso skincare in Korea any good? Some of it. How to spot the trusted K-beauty brands that make Daiso-only lines, and where to shop them.',
    teaser: "Some of it. Here's how to tell.",
    icon: 'lipstick',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KBeauty', 'Daiso', 'KoreanSkincare', 'SeoulShopping', 'Myeongdong'],
    body: [
      {
        type: 'p',
        text: "Back home, a one-euro shop is where you buy batteries and birthday candles. Not face cream. In Korea, people happily buy skincare at **Daiso** (다이소), and nobody finds it strange.",
      },
      {
        type: 'p',
        text: "So, is it actually any good? Honest answer: some of it. Some of it is just cheap.",
      },
      {
        type: 'p',
        text: "I go to Daiso often myself. It's everywhere, and it has most things I need.",
      },
      {
        type: 'img',
        src: 'daiso-gunja.jpg',
        alt: 'A Daiso shop front in Seoul with a red logo and a red and white striped awning',
        caption: 'A Daiso branch by Gunja Station, Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:Daiso_Gunja-yeok_branch_20180914_104416.jpg',
        credit: { author: 'LERK', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', icon: 'lotion_bottle', text: 'Look for names you know' },
      {
        type: 'p',
        text: "Every so often a brand Korea already trusts makes a little line just for Daiso. Those are the ones worth a look.",
      },
      {
        type: 'p',
        text: "VT started the craze with [Reedle Shot](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EC%9D%B4%EC%86%8C%20%EB%A6%AC%EB%93%A4%EC%83%B7), the ampoule sticks that make your skin tingle. VT said the Daiso version keeps **the same key ingredient** as its full-size bottle, just smaller and mixed a bit differently. People went from branch to branch hunting for it for months.",
      },
      {
        type: 'p',
        text: "Since then more big names have come to the shelf: **Mamonde** from Amorepacific, **AHC**, **LG H&H**, **Tony Moly**, **Nature Republic**, Aekyung's **Luna** make-up, even the make-up artist **Jung Saem Mool**. Who is there changes, so half the fun is seeing who's new.",
      },
      {
        type: 'p',
        text: "And the no-name jars? A Daiso official told reporters that most of its cosmetics come from big Korean labs like **Kolmar Korea** and **Cosmax**. I'd still be careful with a mystery jar. It could be good, or it could be a waste of money.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'shopping_bags', text: 'Before you fill the basket' },
      {
        type: 'list',
        items: [
          'The biggest Daiso is by **Myeongdong Station**: 12 floors, tax refund on site and staff who speak several languages. The queue for the lift is part of the experience.',
          '**Hongdae** has another big one near Hongik University Station, handy if you stay on that side of town.',
          'Almost nothing costs more than 5,000 won, so bring your passport for the tax refund once your basket adds up. [Our Olive Young post](https://koreatravelpath.com/blog/2026-11-01-2013/) explains how it works.',
          "The famous ones sell out. Not on the shelf? Try the next branch; about 1,600 Daiso shops have a beauty corner.",
          'Patch-test anything tingly first if your skin is fussy.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Go for the names you know, and read the label on the back of the box. Leave the mystery jars for another day. It's a nice way to try a K-beauty trend before you buy the full bottle.",
      },
      {
        type: 'p',
        text: "Which brand would make you stop at the Daiso shelf? Tell me on the Contact page.",
      },
    ],
  },
  {
    id: '2026-11-05-1817',
    title: 'Why Seoul\'s plain alleys look prettier than its palaces',
    description:
      'Why plain Seoul alleys of red brick, wires and chili-pepper pots charm visitors more than the palaces, and where to see them before they go.',
    teaser: 'Nobody sells tickets for the best view in Seoul.',
    icon: 'houses',
    date: '2026-11-05',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Seoul', 'SeoulAlleys', 'Haebangchon', 'HuamDong', 'RedBrick'],
    body: [
      {
        type: 'p',
        text: "Visitors keep saying it, and I agree: the most Korean thing in Seoul is not a palace. It's a plain uphill **골목** (golmok), an alley, with red brick houses, a tangle of wires and a scooter parked by a door.",
      },
      {
        type: 'p',
        text: "Koreans walk past these alleys every day without looking up. Nobody built them for tourists, and I think that's the charm.",
      },
      {
        type: 'img',
        src: 'alleys-haebangchon-uphill.jpg',
        alt: 'A narrow uphill lane between red brick and white houses, with utility poles, a web of overhead wires and blue street signs under a bright sky',
        caption: 'An ordinary uphill lane in Haebangchon. Try counting the wires.',
        href: 'https://commons.wikimedia.org/wiki/File:Haebangchon_itaewon_alley.jpg',
        credit: { author: 'Sgroey', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Red brick, flat roofs', icon: 'brick' },
      {
        type: 'p',
        text: 'Europe has red brick too, but not with flat roofs on top. Here the roof is flat, and it gets used: laundry, a chair for the evening, a row of pots.',
      },
      {
        type: 'img',
        src: 'alleys-huam-dong-rooftops.jpg',
        alt: 'A hillside of low red brick houses with flat rooftops, laundry and potted plants, stretching to apartment blocks in the haze',
        caption: 'Red brick houses stacked up the slope in Huam-dong, below Namsan.',
        href: 'https://commons.wikimedia.org/wiki/File:Huam-Dong,_Seoul,_South_Korea.jpg',
        credit: { author: 'Doug Sun Beams', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' },
      },
      {
        type: 'p',
        text: 'Look down, too. Chili peppers and lettuce grow in old [styrofoam boxes](https://www.google.com/search?tbm=isch&q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%ED%85%83%EB%B0%AD%20%EA%B3%A8%EB%AA%A9) and red [고무대야](https://www.google.com/search?tbm=isch&q=%EA%B3%A0%EB%AC%B4%EB%8C%80%EC%95%BC%20%ED%85%83%EB%B0%AD) (gomu daeya), rubber basins. Round mirrors hang at blind corners so cars and grandmas see each other coming.',
      },
      {
        type: 'p',
        text: 'At night the alleys stay lit, which surprises visitors from cities where back streets feel risky. One night photo of a plain alley got more than 400,000 likes.',
      },
      {
        type: 'p',
        text: 'The alley is a K-drama star, too. **Reply 1988** is set in one lane in Ssangmun-dong, and its sweetest night has no couple in it: Deok-sun\'s dad surprises her with a birthday cake of her own.',
      },
      {
        type: 'video',
        id: 'm9dyMTm-NHk',
        title: 'Reply 1988, Deok-sun\'s birthday cake from her dad',
        caption: 'Deok-sun\'s dad and a cake of her own. Video: Reply 1988 (tvN), uploaded by Mez\'s Fav on YouTube.',
      },
      { type: 'space' },
      { type: 'h', text: 'Go before they\'re gone', icon: 'person_walking' },
      {
        type: 'p',
        text: "Many of these hills are waiting for **redevelopment**, and when it comes, the brick houses make way for apartment towers. The rooftop gardens go with them.",
      },
      {
        type: 'p',
        text: "Real families live here, so keep your voice low and your camera away from windows. A good hill to start with is **해방촌** (Haebangchon), with **후암동** (Huam-dong) right next door.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'haebangchon-evening',
        text: 'Our Haebangchon evening walk: the 108 Stairs, the market alleys and rooftop-level views over Yongsan.',
      },
      {
        type: 'p',
        text: "Skip one palace and give an hour to a plain alley. For me it's the most Korean view in Seoul, and it's free.",
      },
    ],
  },
  {
    id: '2026-11-05-0437',
    title: 'KPop Demon Hunters in Seoul: the places are real, the stadium is not',
    description:
      'Where KPop Demon Hunters happens in real Seoul: the Naksan city wall, the Bukchon roofs, Namsan Tower, uncut gimbap and a tiger badge that sells out.',
    teaser: 'Bring gimbap. Do not climb the roofs.',
    icon: 'tiger_face',
    date: '2026-11-05',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KPopDemonHunters', 'Seoul', 'NaksanPark', 'Bukchon', 'NSeoulTower', 'Gimbap'],
    body: [
      {
        type: 'p',
        text: "**KPop Demon Hunters** won two Oscars this year, and the best news for fans is that most of it happens in real Seoul. You can visit the places for the price of a subway ride.",
      },
      {
        type: 'p',
        text: "Not all of it is real, though. In the film, the big final concert happens in a stadium under **Namsan Tower**. The real tower has a cable car, a lot of love padlocks and no stadium.",
      },
      {
        type: 'img',
        src: 'kpdh-naksan-city-wall-night.jpg',
        alt: 'A stone city wall lit in warm yellow at night, a wide path beside it with people walking, and the lights of Seoul below a dark mountain',
        caption: 'The wall at Naksan Park after dark. Bring someone you would sing with.',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%82%99%EC%82%B0%EA%B3%B5%EC%9B%90.jpg',
        credit: { author: 'Shinhee Kim', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The date course', icon: 'night_with_stars' },
      {
        type: 'p',
        text: "Rumi and Jinu's night talk happens on the **Seoul City Wall** at **낙산공원** (Naksan Gongwon), Naksan Park. The wall glows yellow after dark and the park never closes, so you can go as late as you like. Readers of a Korean newspaper voted it the film spot they most want to visit.",
      },
      {
        type: 'p',
        text: 'In **북촌** (Bukchon) they sing on the hanok rooftops. Real families live under those roofs, so admire them from the street.',
      },
      {
        type: 'video',
        id: 'fjOeJssZX_Q',
        title: 'KPop Demon Hunters, "Free", official lyric video',
        caption: 'Rumi and Jinu\'s duet, "Free". Video: Sony Pictures Animation on YouTube.',
      },
      {
        type: 'img',
        src: 'kpdh-bukchon-alley-namsan.jpg',
        alt: 'A sunny Bukchon lane between traditional tiled-roof hanok houses, with Namsan Tower and the city towers in the distance',
        caption: 'Bukchon\'s roofs, with Namsan Tower behind: two film spots in one look.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_01.jpg',
        credit: { author: 'Bgag', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'Snacks and souvenirs', icon: 'convenience_store' },
      {
        type: 'p',
        text: "Rumi eats her [김밥](https://www.google.com/search?tbm=isch&q=%ED%86%B5%EA%B9%80%EB%B0%A5) (gimbap) [whole, uncut](https://www.google.com/search?tbm=isch&q=KPop%20Demon%20Hunters%20Rumi%20gimbap). Korean convenience stores now sell uncut rolls, and CU, the biggest chain, said sales to foreign customers jumped 185% after the film.",
      },
      {
        type: 'p',
        text: "Derpy the tiger and Sussie the magpie come from old folk paintings of a [까치호랑이](https://www.google.com/search?tbm=isch&q=%EA%B9%8C%EC%B9%98%ED%98%B8%EB%9E%91%EC%9D%B4) (kkachi-horangi), a tiger with a magpie. The **National Museum of Korea** sells a badge of the pair that sold out in 20 minutes last summer, with people queuing before opening. The museum is free, but the badge is hard to get.",
      },
      {
        type: 'p',
        text: "And Huntrix's stadium in Jamsil? {red:Closed for remodelling}, due to reopen in December.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'naksan-cheonggyecheon',
        text: 'Rumi and Jinu\'s wall on our map: the Naksan city wall at night, then down to the Cheonggyecheon stream.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hanok-villages',
        text: 'The Bukchon roofs on our hanok village walk, with the alley hours on the page.',
      },
      {
        type: 'p',
        text: "Walk the wall at night, look at the roofs from the street, and eat your gimbap any way you like.",
      },
    ],
  },
  {
    id: '2026-11-04-1852',
    title: 'Busan fireworks: skip the seat, bring the chicken',
    description:
      'The Busan Fireworks Festival lights up the Gwangan Bridge for one hour this Saturday. The beach is free, the seats are not, and locals bring 치맥 (chimaek).',
    teaser: 'We watched last year\'s on a laptop in Berlin.',
    icon: 'fireworks',
    date: '2026-11-04',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Busan', 'BusanFireworksFestival', 'Gwangalli', 'GwanganBridge', 'Chimaek'],
    body: [
      {
        type: 'p',
        text: 'Last year I watched the Busan fireworks on a YouTube live in Berlin. A waterfall of fire poured off the Gwangan Bridge, and G-Dragon came out of the speakers.',
      },
      {
        type: 'p',
        text: "This Saturday it happens again. This time I'd love to be on the sand.",
      },
      {
        type: 'img',
        src: 'busan-fireworks-gwangan-bridge.jpg',
        alt: 'Huge red, orange and white fireworks bursting over a long suspension bridge lit in purple, with the city towers below and the colours reflected in the sea',
        caption: 'The Gwangan Bridge as a stage. The whole bay is the front row.',
        href: 'https://commons.wikimedia.org/wiki/File:The_Busan_International_Fireworks_Festival.jpg',
        credit: { author: 'Busan Metropolitan City', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'One hour, one bridge', icon: 'fireworks' },
      {
        type: 'p',
        text: '**Gwangalli Beach** (광안리, Gwangalli) is a long curve of sand with a 7 km bridge lit in colour across the whole bay. On Saturday, from 19:00, the bridge becomes the stage: a guest show from China first, then Busan\'s own, then the finale.',
      },
      {
        type: 'p',
        text: "Last year 1.17 million people came. That's as many people as a whole city, on one beach.",
      },
      { type: 'space' },
      { type: 'h', text: 'Seat or sand?', icon: 'poultry_leg' },
      {
        type: 'p',
        text: "There are paid seats: ₩70,000 for a chair, ₩100,000 for a chair with a table, and you have to be sitting in it by 18:00 or they can turn you away. I think those are for tourists.",
      },
      {
        type: 'p',
        text: 'Locals come in the afternoon with a mat, a box of fried chicken and a can of beer. The combination has its own word, **치맥** (chimaek), chicken plus maekju (beer), and a beach at sunset is where it tastes best. The sand is free, and so is the side view from Igidae and Dongbaek Island if the beach is already full.',
      },
      {
        type: 'img',
        src: 'busan-fireworks-from-the-beach.jpg',
        alt: 'Green, white and red fireworks over the bridge seen from the beach, with a crowd of silhouettes holding up phones in the foreground',
        caption: 'The view from the sand: everyone films, nobody minds.',
        href: 'https://commons.wikimedia.org/wiki/File:Busan_Firework_Festival_2008-1.jpg',
        credit: { author: 'RedMosQ', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Busan_Firework_Festival_2008-1.jpg' },
      },
      { type: 'space' },
      { type: 'h', text: 'If you miss Saturday', icon: 'bridge_at_night' },
      {
        type: 'p',
        text: "The bridge does not go dark for the rest of the year. Every Saturday a swarm of drones draws pictures over the water, free, at 19:00 and 21:00 in winter.",
      },
      {
        type: 'p',
        text: 'One warning for the big night: afterwards, Gwangan Station is a wall of people. Walk one stop further to Geumnyeonsan and you will be on a train while the others are still queuing.',
      },
      {
        type: 'route',
        cityId: 'busan',
        pathId: 'villages-and-hotspots',
        text: 'Our Gwangalli evening on a map: the walk under the bridge, the fish market and the Saturday drone show.',
      },
      {
        type: 'p',
        text: "Skip the seat, buy the chicken, and be on the sand before the sun goes down.",
      },
    ],
  },
  {
    id: '2026-11-03-1842',
    title: 'Gyeongju in autumn: hanbok by day, a glowing bridge by night',
    description:
      'Gyeongju in autumn: rent a 한복 (hanbok), walk the royal tombs and Hwangnidan-gil, then watch the bridge and palace pond light up at night.',
    teaser: 'The town works two shifts.',
    icon: 'fallen_leaf',
    date: '2026-11-03',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Gyeongju', 'Hanbok', 'KoreaAutumn', 'GyeongjuNightView', 'Silla'],
    body: [
      {
        type: 'p',
        text: 'Gyeongju works two shifts. By day, you put on a hanbok (한복), stand in front of a grassy hill and make a friend take sixty photos. By night, a whole bridge turns orange.',
      },
      {
        type: 'p',
        text: 'This was the capital of the Silla kingdom for nearly a thousand years. That grassy hill is a king\'s tomb. Nobody here finds that strange.',
      },
      {
        type: 'p',
        text: "I first came here as a high-school student on a school trip. Most Korean students do.",
      },
      {
        type: 'img',
        src: 'gyeongju-woljeonggyo-night.jpg',
        alt: 'A long roofed wooden bridge with two pavilions at each end, lit orange and green against a deep blue evening sky and reflected in the water',
        caption: 'Woljeonggyo Bridge at blue hour. Save your phone battery for this one.',
        href: 'https://commons.wikimedia.org/wiki/File:Illuminated_Woljeonggyo_Bridge_at_blue_hour_in_Gyeongju_South_Korea.jpg',
        credit: { author: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Day shift: hanbok and tombs', icon: 'camera_with_flash' },
      {
        type: 'p',
        text: "Hanbok rental shops cluster around **Hwangnidan-gil** (황리단길), the café and gift-shop street in old hanok-style buildings, and near the tomb park. You rent by the hour, and one guide says two hours is plenty. Pick a colour that stands out against green grass, like pink.",
      },
      {
        type: 'img',
        src: 'gyeongju-hwangnidan-gil.jpg',
        alt: 'A paved street at dusk lined with hanok-style buildings and shops, a lamp post in the middle and a few people walking',
        caption: 'Hwangnidan-gil at dusk.',
        href: 'https://commons.wikimedia.org/wiki/File:Hwangnidan-gil_01.jpg',
        credit: { author: 'Seefooddiet', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      {
        type: 'p',
        text: 'Then wander through **Daereungwon** (대릉원), a park of 23 royal tomb mounds. One of them, Cheonmachong, is open, so you can actually walk inside a tomb.',
      },
      {
        type: 'p',
        text: 'Snack as you go: [십원빵](https://www.google.com/search?tbm=isch&q=%EC%8B%AD%EC%9B%90%EB%B9%B5) (sibwon-ppang), the little 10-won bread the street is known for.',
      },
      { type: 'space' },
      { type: 'h', text: 'The newer spots', icon: 'sparkles' },
      {
        type: 'p',
        text: 'The old railway station is now an exhibition space, Gyeongju Culture Center 1918, with a retro photo corner out front. And the OAR Museum is a new art museum whose big glass window frames the tomb mounds like a painting. It is {red:closed on Tuesdays}.',
      },
      { type: 'space' },
      { type: 'h', text: 'Are the leaves out yet?', icon: 'maple_leaf' },
      {
        type: 'p',
        text: 'Forecasts put Gyeongju\'s peak in early to mid November. The ginkgo spots go first, and Bulguksa temple is forecast around 10 November. These are forecasts, not a promise, so look at a fresh photo before you book.',
      },
      { type: 'space' },
      { type: 'h', text: 'Night shift: the lights', icon: 'night_with_stars' },
      {
        type: 'p',
        text: 'After dark, **Woljeonggyo Bridge** and **Wolji pond** light up, and both are open until 22:00. By day you cross the river on stepping stones. At night you walk over the bridge itself, which is the better deal.',
      },
      {
        type: 'img',
        src: 'gyeongju-wolji-sunset.jpg',
        alt: 'A golden-lit pavilion on a stone wall mirrored in a still pond under a purple and orange sunset sky, a second pavilion on the left',
        caption: 'Wolji pond at sunset, just as the lights come on.',
        href: 'https://commons.wikimedia.org/wiki/File:Anapji_pond,_Korea.jpg',
        credit: { author: 'hyungname (via Pixabay)', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      {
        type: 'img',
        src: 'gyeongju-wolji-night.jpg',
        alt: 'A pavilion on a stone wall lit golden at night, reflected in a dark pond, with pine trees on the left',
        caption: 'Donggung Palace and Wolji pond at night.',
        href: 'https://commons.wikimedia.org/wiki/File:Donggung_Palace_%26_Wolji_Pond,_Gyeongju_-_Donggung2687.jpg',
        credit: { author: 'lumoplank', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      {
        type: 'p',
        text: "Get to Wolji for sunset. The sky turns pink and purple, then the lights come on one by one and the halls mirror in the water. Many call it the best night view in Gyeongju. The old star-watching tower, Cheomseongdae, also gets a media-art show projected onto it at night, so check the time.",
      },
      {
        type: 'p',
        text: 'From Seoul, take the KTX-Eum from Cheongnyangni Station to Gyeongju Station, or the KTX from Seoul Station to Singyeongju Station. Check the timetable, and give it two days.',
      },
      {
        type: 'route',
        cityId: 'gyeongju-jeonju',
        pathId: 'gyeongju',
        text: 'Our Gyeongju walk, pin by pin: tombs, café street and the pond at night.',
      },
      {
        type: 'p',
        text: "The hanbok is fun, but for me the lit-up bridge at night is the main reason to go.",
      },
    ],
  },
  {
    id: '2026-11-03-0119',
    title: 'Why do Koreans drink iced coffee in the snow?',
    description:
      'Why Koreans order iced americano all winter: what 얼죽아 (eol-juk-a) means, plus the two words that get you an iced or a hot one.',
    teaser: 'Yes, the cup still has ice in it.',
    icon: 'ice_cube',
    date: '2026-11-03',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'IcedAmericano', 'KoreanCafe', 'KoreanSlang', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: "At a Korean bus stop in January, the wind hurts your face. The woman next to you may be wearing a puffer coat down to her ankles, and in her gloved hand there is a clear cup, ice rattling, straw in.",
      },
      {
        type: 'p',
        text: "Yes, it's iced coffee.",
      },
      {
        type: 'p',
        text: 'Welcome to **얼죽아** (eol-juk-a), short for 얼어 죽어도 아이스 아메리카노 (eoreo jugeodo aiseu amerikano). Iced americano, even if I freeze to death. Koreans say it about themselves, proudly, like the name of a club.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'But why?', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Ask around and you get three answers. One: the heating. Buses, shops, offices and even the floors are warm, so under that puffer you get hot fast. Two: the taste. The ice melts slowly, the coffee changes as you drink, and a cold cup is easy to sip at a desk for hours.",
      },
      {
        type: 'p',
        text: 'Three is not really an answer. It is the cup you order every day, so why would December change anything?',
      },
      {
        type: 'p',
        text: "Inside, you unzip, you unwind the scarf, and the cold cup suddenly makes sense. Outside, your fingers get cold. There is even a coat version, **얼죽코** (eol-juk-ko), a coat even if I freeze to death, for people who skip the puffer to keep the outfit.",
      },
      { type: 'space' },
      { type: 'h', text: 'Join the club, or stay warm', icon: 'hot_beverage' },
      {
        type: 'list',
        items: [
          '**아아** (a-a): iced americano. Order it, keep your face calm, and do not shiver. That is the rule.',
          '**뜨아** (tteu-a): hot americano, short for 뜨거운 아메리카노 (tteugeoun amerikano). No shame in it.',
          'English works too. Just say "hot americano" clearly.',
        ],
      },
      {
        type: 'p',
        text: "Hot or iced in December, order whichever you like. Many Koreans, as you can see, are team ice.",
      },
    ],
  },
  {
    id: '2026-11-02-1940',
    title: 'The chocolate stick Koreans use to say "I like you"',
    description:
      'Pepero Day on 11 November: why Koreans give each other chocolate sticks, and how it became the day many use to tell a crush how they feel.',
    teaser: 'The date is four sticks in a row.',
    icon: 'chocolate_bar',
    date: '2026-11-02',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'PeperoDay', 'Pepero', 'KoreanDating', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: "Try explaining Pepero Day to someone who has never heard of it. On 11 November, Koreans give each other biscuit sticks dipped in chocolate: Pepero (빼빼로, ppaeppaero). Why that day? Write the date in numbers. 11/11. It looks like four sticks standing in a row. That's the whole reason.",
      },
      {
        type: 'p',
        text: "I like that it's that simple.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'img',
        src: 'pepero-sticks.jpg',
        alt: 'Twenty-three chocolate-coated biscuit sticks laid out in a fan on a wooden table, each with a bare biscuit handle at the bottom',
        caption: 'Pepero, the classic. The bare end is the handle.',
        href: 'https://commons.wikimedia.org/wiki/File:Lotte_pepero_original_chocolate_flavored_biscuit_sticks.jpg',
        credit: { author: 'Fumikas Sagisavas', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'The day to say it', icon: 'purple_heart' },
      {
        type: 'p',
        text: 'Pepero Day works like a second Valentine\'s Day. Couples swap boxes, and friends and co-workers get one too. But the real drama is the 고백 (gobaek), the confession. [Many young Koreans use 11 November](https://www.koreanclass101.com/lesson/mustknow-korean-holiday-words-10-pepero-day) to tell a crush how they feel.',
      },
      {
        type: 'p',
        text: "I shared Pepero with colleagues and friends too, not only with someone I loved.",
      },
      {
        type: 'p',
        text: "A box of sticks is the cheapest gift in the shop, and I think that's the nice part. You don't need a big gesture. If the answer is no, you only gave away a snack.",
      },
      { type: 'space' },
      { type: 'h', text: 'Nobody planned it', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Nobody announced the day. It is said to have started with [teenage girls](https://www.koreatimes.co.kr/southkorea/society/20241107/how-pepero-day-got-started-in-korea) swapping Pepero and wishing each other to be \"slim like Pepero\".",
      },
      {
        type: 'p',
        text: "The same date is also [Farmers' Day](https://tilnote.io/pages/67315eafa2655b428d1b632c), and the agriculture ministry would like you to eat [가래떡](https://www.google.com/search?tbm=isch&q=%EA%B0%80%EB%9E%98%EB%96%A1) (garaetteok) instead, the long white rice cake.",
      },
      {
        type: 'p',
        text: "This year's [limited boxes](https://news.mtn.co.kr/news-detail/2026101411291266453) have Stray Kids, Hello Kitty and Cinnamoroll, and the cartoon dog Ganadi. If you are in Korea this month, buy one and give it to someone you like, or to a friend.",
      },
      {
        type: 'p',
        text: "Pepero Day is a small gift and an easy way to tell someone you like them.",
      },
    ],
  },
  {
    id: '2026-11-01-2013',
    title: 'Why tourists queue outside a Korean drugstore at 9 am',
    description:
      'Why people queue outside Olive Young before it opens: the free skin tests, the passport rule at the till, the sale months, and what the staff are trained to answer.',
    teaser: 'Bring your passport for the tax refund.',
    icon: 'shopping_bags',
    date: '2026-11-01',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'OliveYoung', 'KBeauty', 'Seoul', 'Shopping'],
    body: [
      {
        type: 'p',
        text: 'At 9 am on a rainy Friday in July 2025, more than ten foreigners were already standing outside Olive Young N Seongsu. The doors opened at 10. One visitor from China had come at 8:30 for a free [skin test](https://www.hankyung.com/article/2025071877871) she had seen on Xiaohongshu, the Chinese social app.',
      },
      {
        type: 'p',
        text: "This is a chain of drugstores. Olive Young (올리브영, Ollibeuyeong) has about 1,500 shops across Korea, selling skincare, make-up and health products. In most countries nobody queues outside a chemist. Here they do.",
      },
      {
        type: 'p',
        text: "I buy my mask packs at Olive Young when they have a 1+1 offer.",
      },
      {
        type: 'p',
        text: 'By August, foreign shoppers had passed [1 trillion won in purchases](https://dailypharm.com/user/news/341955) this year, up 47% on the year before.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Bring your passport for the tax refund', icon: 'passport_control' },
      {
        type: 'img',
        src: 'olive-young-myeongdong.jpg',
        alt: 'Shoppers queueing at the checkout counters of a large Olive Young shop under a green screen, with signs along the counters asking customers to prepare their physical passport for an immediate tax refund',
        caption: 'The tills at Olive Young Myeongdong in August 2024. The signs say it in English and Chinese.',
        href: 'https://commons.wikimedia.org/wiki/File:Olive_Young_Myeongdong.jpg',
        credit: { author: 'Sgroey', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'list',
        items: [
          '**Your physical passport**, the original. The signs at the tills say so in English and Chinese.',
          '**Visitors only.** The refund is for foreign visitors staying less than six months.',
          '**Instant refund at the till** for a purchase under 1 million won, up to 5 million in total. There is a minimum per receipt, about 15,000 won, though some guides still say 30,000. Ask before you shop.',
          '**Missed it?** Keep every receipt and claim at the airport when you leave.',
        ],
      },
      { type: 'space' },
      { type: 'h', text: 'Ask how, not what', icon: 'information' },
      {
        type: 'p',
        text: '[Foreign customers keep asking how to use a product](https://www.mt.co.kr/living/2026/05/24/2026052115171352019) and in what order a routine goes. About 12,000 shop staff are being trained in English, Chinese and Japanese to answer.',
      },
      {
        type: 'p',
        text: 'So ask. "What order?" gets you further than "what is popular?".',
      },
      { type: 'space' },
      { type: 'h', text: 'The line is for the skin test', icon: 'droplet' },
      {
        type: 'p',
        text: 'At the Seongsu shop the skin diagnosis is the draw: [about 30 to 35 people a day](https://www.fnnews.com/news/202511171423440715), booked on the day. Bookings open at 10 am and the test starts at 11. On a busy morning the slots can be gone within ten minutes.',
      },
      {
        type: 'p',
        text: 'Go early, and keep a plan B. The shop also does personal colour tests, and the Anguk shop adds hanbok experiences.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seongsu-dong',
        text: 'Seongsu Popup Street + Forest, the neighbourhood around the Seongsu shop',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hanok-villages',
        text: 'Hanok Villages, with Anguk Station in the middle of the walk',
      },
      { type: 'space' },
      { type: 'h', text: 'When to go', icon: 'calendar' },
      {
        type: 'p',
        text: 'The big sale, 올영세일 (olyeong-seil), comes four times a year: March, June, September and December. This December\'s is listed for 30 November to 6 December. A smaller monthly sale, 올영데이 (olyeong-dei), runs on the 25th to the 27th. Dates move, so check the app.',
      },
      { type: 'space' },
      { type: 'h', text: 'What goes in the basket', icon: 'sparkles' },
      {
        type: 'p',
        text: 'What do Koreans buy again and again, once the hype is over? Five that keep coming up:',
      },
      {
        type: 'list',
        items: [
          '[Aestura Atobarrier 365 Cream](https://www.google.com/search?tbm=isch&q=%EC%97%90%EC%8A%A4%ED%8A%B8%EB%9D%BC%20%EC%95%84%ED%86%A0%EB%B2%A0%EB%A6%AC%EC%96%B4%20365%20%ED%81%AC%EB%A6%BC). A safe first moisturiser, best for dry or sensitive skin. It sells out.',
          '[Round Lab Birch Juice Moisturizing Sunscreen](https://www.google.com/search?tbm=isch&q=%EB%9D%BC%EC%9A%B4%EB%93%9C%EB%9E%A9%20%EC%9E%90%EC%9E%91%EB%82%98%EB%AC%B4%20%EC%88%98%EB%B6%84%20%EC%84%A0%ED%81%AC%EB%A6%BC). It feels like a light moisturiser, not a sticky sunscreen.',
          '[Hera UV Protector Tone Up Sunscreen](https://www.google.com/search?tbm=isch&q=%ED%97%A4%EB%9D%BC%20UV%20%ED%94%84%EB%A1%9C%ED%85%8D%ED%84%B0%20%ED%86%A4%EC%97%85%20%EC%84%A0%ED%81%AC%EB%A6%BC). A tone-up sunscreen that evens out your skin without make-up.',
          '[Skinfood Carrot Carotene Calming Water Pad](https://www.google.com/search?tbm=isch&q=%EC%8A%A4%ED%82%A8%ED%91%B8%EB%93%9C%20%EC%BA%90%EB%A1%AF%20%EC%B9%B4%EB%A1%9C%ED%8B%B4%20%EC%B9%B4%EB%B0%8D%20%EC%9B%8C%ED%84%B0%20%ED%8C%A8%EB%93%9C). A soft pad you can split in two for a mini toner mask.',
          '[Dr. G Red Blemish Clear Soothing Cream](https://www.google.com/search?tbm=isch&q=%EB%8B%A5%ED%84%B0%EC%A7%80%20%EB%A0%88%EB%93%9C%20%EB%B8%94%EB%A0%88%EB%AF%B8%EC%89%AC%20%ED%81%B4%EB%A6%AC%EC%96%B4%20%EC%88%98%EB%94%A9%20%ED%81%AC%EB%A6%BC). It spread partly through army base shops, the PX, where soldiers were asked to buy it for friends and family.',
        ],
      },
      {
        type: 'p',
        text: "Then pick two things and ask the staff how to use them.",
      },
      {
        type: 'p',
        text: "Go in with two questions, and bring your passport for the tax refund. For me, the free tests and the staff are what make the queue worth it.",
      },
    ],
  },
  {
    id: '2026-10-31-2018',
    title: 'Remembering Itaewon, four years on',
    description:
      'On 29 October 2022 a crowd crush in Itaewon took 159 lives. What happened, what has changed, and where the families are still waiting for answers.',
    teaser: 'The families are still waiting for answers.',
    icon: 'candle',
    date: '2026-10-31',
    updated: '2026-12-03',
    keywords: ['Itaewon', 'Remembrance', 'Seoul', 'Halloween', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "This is not a funny post. On 29 October 2022, reports estimate about 100,000 people were out in Seoul's Itaewon for the Halloween weekend. At about 10:20 pm a crowd crush began in a narrow, sloping alley beside the Hamilton Hotel, about 45 metres long and 3.2 metres wide at its narrowest. Reports put the start anywhere between 10:08 and 10:20.",
      },
      { type: 'h', text: 'The people we lost' },
      {
        type: 'list',
        items: [
          '**159** people died. The [Korea JoongAng Daily](https://www.koreajoongangdaily.com/korea/never-again-such-an-injustice-lee-vows-to-protect-public-on-anniversary-of-itaewon-tragedy/12945044) reports a 160th death was recognised in June 2026 as linked to the disaster.',
          '**196** people were injured, according to the [Korea Times](https://www.koreatimes.co.kr/southkorea/20261029/lee-vows-to-leave-no-suspicions-unresolved-on-4th-anniv-of-itaewon-crowd-crush).',
          '**26** of those who died were foreign nationals, from 14 countries.',
          '**Mostly young:** an early count of the victims listed 4 teenagers and 96 people in their twenties.',
        ],
      },
      {
        type: 'p',
        text: "Every one of them was someone's child, friend or neighbour.",
      },
      { type: 'h', text: 'What the investigations found' },
      {
        type: 'p',
        text: 'Police had 137 officers on duty in Itaewon that night. The national police\'s own investigation, announced in January 2023, found that a lack of safety precautions and police errors contributed to the deaths, which came mostly from suffocation.',
      },
      {
        type: 'p',
        text: 'In September 2024 a court convicted three police officers, among them the former head of the Yongsan police station, of negligence. The court said the crush was not a natural disaster and could have been prevented.',
      },
      { type: 'h', text: 'Where things stand' },
      {
        type: 'p',
        text: 'Four years on, who was responsible is still being worked out. A revised special law passed in September 2026, and the commission investigating the disaster now has until September 2027. Its interim findings, announced on 27 October, say the interior ministry\'s situation room learned of the crush at 10:48 pm.',
      },
      {
        type: 'p',
        text: 'The fourth anniversary memorial was held on 29 October at Gwanghwamun Square, with about 1,000 people. They included 35 relatives of foreign victims, invited to Seoul by the government. President Lee Jae Myung, the first sitting president to attend, promised that no one will "fall victim to such an injustice again due to the absence or negligence of the state."',
      },
      {
        type: 'p',
        text: 'A representative of the bereaved families asked for a thorough investigation, so that their short lives are not wiped out in vain.',
      },
      { type: 'h', text: 'What has changed' },
      {
        type: 'p',
        text: "Halloween in Seoul is now run as a safety operation. This year's plan covers 14 areas, with AI crowd cameras, drones and subway trains that can skip crowded stations. My [Halloween post](https://koreatravelpath.com/blog/2026-10-31-2013/) has the details.",
      },
      { type: 'h', text: 'If you are in Itaewon' },
      {
        type: 'p',
        text: 'Flowers and notes were left at Itaewon Station Exit 1 in 2022, and this year\'s candlelit march from Noksapyeong ended at the alley beside it. Korean media report that a memorial march is planned around Itaewon on 31 October.',
      },
      {
        type: 'p',
        text: 'If you meet it, step aside and keep your voice low.',
      },
      {
        type: 'quote',
        text: 'To the families and friends of the 159 people who died, including the 26 who came from abroad, and to everyone who was hurt that night: we are deeply sorry for your loss. We remember them. May they rest in peace.',
      },
    ],
  },
  {
    id: '2026-10-31-2013',
    title: "Korean ghosts don't want candy. They want justice.",
    description:
      "Halloween in Korea is a night out for grown-ups, the real ghost season is summer, and Seoul runs a safety plan for the weekend. What to know before you go.",
    teaser: 'The real horror season here is July.',
    icon: 'jack-o-lantern',
    date: '2026-10-31',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Halloween', 'KoreanGhosts', 'Gwisin', 'Hongdae', 'Itaewon', 'Everland', 'LotteWorld', 'KoreaCulture'],
    body: [
      {
        type: 'p',
        text: "Don't buy a bowl of sweets. Nobody is coming to your door. Halloween here is spelled **핼러윈** (haelleowin) in the newspapers and **할로윈** (hallowin) on most shop signs, and it is mostly a party for grown-ups, not a doorbell holiday for kids.",
      },
      {
        type: 'p',
        text: 'The sociologist Linus Owens wrote in 2022 that it is celebrated primarily by young adults. So Koreans took the costumes, kept the night out and left the trick-or-treating behind.',
      },
      {
        type: 'img',
        src: 'halloween-lotte-world-performance.jpg',
        alt: 'A marching band in orange and purple uniforms plays in front of a giant jack-o-lantern and pumpkin mascots at Lotte World',
        caption: 'Lotte World in Seoul, November 2019. A brass band, a giant pumpkin and not a single doorbell.',
        href: 'https://commons.wikimedia.org/wiki/File:Halloween_Performance_at_Lotte_World.jpg',
        credit: { author: 'Ethan Doyle White', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      { type: 'h', text: 'A very bored missionary', icon: 'calendar' },
      {
        type: 'p',
        text: "The oldest known Halloween note from Korea is a complaint. On 31 October 1908 a missionary, Ethel Mills, wrote that it was \"Halloween night and nothing to do in Korea.\"",
      },
      {
        type: 'p',
        text: "Five years later, missionaries in Pyongyang threw a proper children's party, with popcorn, pumpkin lights and a man dressed as a witch telling fortunes. Both stories come from the historian Robert Neff in the Korea Times.",
      },
      {
        type: 'p',
        text: 'The party-night version came much later. Korea Times reporting after 2022 says Itaewon bars, clubs and hotels began hosting Halloween parties in the 1990s, when more young foreigners were arriving. The foreigners partied, Koreans noticed, and the district became the place to be.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'Korean ghosts keep a different calendar', icon: 'ghost' },
      {
        type: 'p',
        text: 'If you come from a place where the scary season is autumn, Korea has the calendar upside down. Here it is summer. Horror films and TV specials are timed for the hottest weeks, a bone-chilling way to beat the heat, as the Korea Herald put it in 2016.',
      },
      {
        type: 'p',
        text: 'There is even a word for it: **납량특집** (nabryang teukjip), a "cool-down special". The idea is that a good fright makes the humid air feel thinner.',
      },
      {
        type: 'p',
        text: "And the ghosts themselves are not mischievous. The classic is the **처녀귀신** (cheonyeo gwisin), a young woman who died unmarried, in a white hanbok with long black hair. You know she is near when the temperature and the wind suddenly change.",
      },
      {
        type: 'p',
        text: "Folktales treat these ghosts as resentful, staying behind because of an injustice or unfinished business. They don't want candy.",
      },
      {
        type: 'p',
        text: 'The **구미호** (gumiho), a nine-tailed fox, and the **도깨비** (dokkaebi), a fairy-tale goblin, are regulars in the same stories.',
      },
      { type: 'h', text: 'What to wear', icon: 'performing_arts' },
      {
        type: 'p',
        text: 'Korean ghosts make good costumes, and they are easy to explain at a party. The [저승사자](https://www.google.com/search?tbm=isch&q=%EC%A0%80%EC%8A%B9%EC%82%AC%EC%9E%90) (jeoseung-saja), the underworld messenger, is the closest thing to a grim reaper: an all-black suit and a hat, or a black coat and a traditional [갓](https://www.google.com/search?tbm=isch&q=%EA%B0%93) (gat) for the full effect.',
      },
      {
        type: 'p',
        text: "The Saja Boys in KPop Demon Hunters borrow the name and the look. Last October the Seoul Economic Daily reported that the top five US Halloween costume searches on Google Trends were all KPop Demon Hunters characters, with Jinu of the Saja Boys in fourth.",
      },
      {
        type: 'list',
        items: [
          '**Cheap props:** Daiso sells devil-horn headbands, scar stickers and face paint. Korean blog roundups quote 1,000 to 2,000 won, so check in store.',
          "**Not a police uniform:** wearing one when you are not an officer is illegal under Korea's police uniform law, and Korean news reports say police have watched online sellers around Halloween. Yes, even as a joke.",
        ],
      },
      { type: 'h', text: 'The night Seoul does not joke about', icon: 'candle' },
      {
        type: 'p',
        text: "This part is quieter. On 29 October 2022 a crowd crush in a narrow Itaewon alley killed 159 people, among them visitors from 14 other countries. I wrote a separate post to remember them: [Remembering Itaewon, four years on](https://koreatravelpath.com/blog/2026-10-31-2018/).",
      },
      {
        type: 'p',
        text: 'Halloween has been run as a crowd-safety operation ever since. For this year Seoul and the national government drew up a plan for 14 areas, with eight priority zones: Itaewon, Hongdae (홍대), Ikseon-dong, Myeongdong, the Seongsu café street, the Konkuk University food street, Gangnam Station and Apgujeong Rodeo. The Kyunghyang Shinmun reported on 22 October more than 3,000 staff, AI crowd cameras and drones.',
      },
      {
        type: 'p',
        text: 'Two things matter if you go out on the night. Itaewon-ro is closed to cars on 31 October, and so is one lane of Hongdae\'s club street. And at crowded stations (Itaewon, Hongik Univ., Seongsu, Konkuk Univ.) trains may pass without stopping. If yours rolls straight past the platform, it is on purpose. Plan to walk to the next station.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hongdae-hot-places',
        text: 'Hongdae, Sinchon, Ewha & Yeonhui, for an ordinary evening in the same streets',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seongsu-dong',
        text: 'Seongsu Popup Street + Forest',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'Or scream in daylight', icon: 'ticket' },
      {
        type: 'p',
        text: "The theme parks treat Halloween as a season, not a night. Everland's zombie show, Blood City Zero: Gate of Hell, runs from 12 September to 22 November, daily from 4 to 9 pm and included in the park ticket, according to the park's September announcement. The horror maze is a separate paid ticket.",
      },
      {
        type: 'p',
        text: "Lotte World Adventure's autumn season runs to 15 November, reports say. I think both are far calmer than a Hongdae pavement on a Saturday night. Check the parks' own pages before you go, because the dates differ between sources.",
      },
      {
        type: 'img',
        src: 'halloween-lotte-world-decorations.jpg',
        alt: 'A giant jack-o-lantern wreath of autumn leaves on a lamp post under a Horror Halloween sign at Lotte World',
        caption: 'A lamp post at Lotte World, November 2019. The sign says "Horror Halloween". The pumpkin looks pleased about it.',
        href: 'https://commons.wikimedia.org/wiki/File:Halloween_Decorations_at_Lotte_World.jpg',
        credit: { author: 'Ethan Doyle White', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: "Dress up, skip the doorbell, check the train and be kind to the crowd.",
      },
    ],
  },
  {
    id: '2026-10-30-1145',
    title: 'Sir Patrick Stewart has died at 86. Korean cinemas haven\'t said goodbye yet.',
    description:
      'The actor behind Captain Picard and Professor X died on 28 October 2026. His last screen role, in Avengers: Doomsday, is still due in Korean cinemas this December.',
    teaser: 'His last film hasn\'t opened here yet.',
    icon: 'candle',
    date: '2026-10-30',
    updated: '2026-12-03',
    keywords: ['PatrickStewart', 'StarTrek', 'XMen', 'AvengersDoomsday', 'ProfessorX', 'Logan', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "**Sir Patrick Stewart** died at his home in Los Angeles on 28 October 2026, at 86. His spokesperson, Kelly Bush Novak, said he had \"a brief and poignant journey with Alzheimer's Disease and Lewy Body Dementia.\" His wife, Sunny Ozell, was with him.",
      },
      {
        type: 'img',
        src: 'patrick-stewart-peabody.jpg',
        alt: 'Sir Patrick Stewart, in a grey suit, holding an award beside Peabody Awards director Horace Newcomb',
        caption: 'Sir Patrick Stewart (right) receiving a Peabody Award from director Horace Newcomb, May 2012.',
        href: 'https://commons.wikimedia.org/wiki/File:Patrick_Stewart_(7268383816).jpg',
        credit: { author: 'Anders Krusberg / Peabody Awards', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      },
      { type: 'h', text: 'The man millions met twice', icon: 'camera' },
      {
        type: 'p',
        text: 'He played Captain Jean-Luc Picard on **Star Trek: The Next Generation** from 1987, then returned to the role across three seasons of **Star Trek: Picard**. He played **Professor Charles Xavier** in the X-Men films from 2000 onward, a role he was set to reprise once more. Hugh Jackman, his X-Men co-star for over a decade, called him one of the greats of stage and screen; Marvel Studios said it was "deeply saddened" by his passing.',
      },
      { type: 'h', text: 'Sixty years on stage first', icon: 'performing_arts' },
      {
        type: 'p',
        text: 'Before any of that, Stewart spent decades with the **Royal Shakespeare Company**, won two Olivier Awards, and was knighted in 2010 for services to drama. His 2023 memoir, *Making It So*, was a New York Times bestseller.',
      },
      { type: 'space' },
      { type: 'h', text: "Korea's own goodbye to Wolverine", icon: 'admission_tickets' },
      {
        type: 'p',
        text: "As far as I know, Stewart never filmed in Korea or visited it. But Korean cinemas still have a link to his story. **Logan**, his and Jackman's last outing together as Professor X and Wolverine, opened at No. 1 here in March 2017 and drew about 2.1 million admissions, a strong result for an R-rated film.",
      },
      {
        type: 'p',
        text: "And he isn't finished on Korean screens yet. Stewart's last performance as Professor X is already filmed, for **Avengers: Doomsday**, due in US cinemas on 18 December 2026; a Korean release poster lists 16 December, which would match how recent Marvel films have tended to open a day or two early here. The first teaser shows Professor X caught in a collision of two film universes, widely read as the end of the X-Men line he has played since 2000.",
      },
      {
        type: 'p',
        text: "His last Professor X scene was filmed months ago, before anyone knew it would be a goodbye. Rest well, Sir Patrick.",
      },
    ],
  },
  {
    id: '2026-10-30-0845',
    title: 'Is Nami Island a country? Its passport, money and flag explained',
    description:
      "In 2006 a tourist island east of Seoul declared \"cultural independence\" from South Korea. It still issues its own passports and currency today, flag and all.",
    teaser: 'It has its own flag, its own money, and a passport you can actually buy.',
    icon: 'passport_control',
    date: '2026-10-30',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'NamiIsland', 'Naminara', 'Gapyeong', 'Micronation', 'WinterSonata', 'KoreaHistory'],
    body: [
      {
        type: 'p',
        text: "**Nami Island** (남이섬, Namiseom) is at its prettiest right about now, a half-moon of maples and metasequoia an hour east of Seoul. Since 2006 it has also called itself a country. Not a real one, but it has kept up the act ever since.",
      },
      {
        type: 'p',
        text: "I went with my girlfriend in autumn for the maple leaves. There are even animals you can feed.",
      },
      {
        type: 'img',
        src: 'naminara-autumn.jpg',
        alt: 'Red and orange maple trees over a lakeside path on Nami Island in autumn, with visitors walking underneath',
        caption: 'Nami Island in autumn, the season everyone is actually there for.',
        href: 'https://commons.wikimedia.org/wiki/File:0012-10-12_(2024-11-12)_*Gapyeong_-_Chuncheon_*Gyeonggi_-_Gangwon.jpg',
        credit: { author: 'Katsujiro Maekawa', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      {
        type: 'p',
        text: "At the ferry pier two flags fly side by side: the Taegeukgi, and one you won't see anywhere else. The second one is the flag of the country that does not exist.",
      },
      {
        type: 'img',
        src: 'naminara-ferry.jpg',
        alt: 'The Nami Island ferry at the pier, flying the South Korean flag and several other flags',
        caption: 'The ferry pier at Namiseom. Look closely and the Naminara flag flies with the rest.',
        href: 'https://commons.wikimedia.org/wiki/File:Gapyeong-Nami_Island_Ferry.jpg',
        credit: { author: 'Minseong Kim', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: "On 1 March 2006, the company that runs the island, **Namisum Inc.**, declared its \"cultural independence\" and renamed itself the **나미나라공화국** (naminara gonghwaguk), the Naminara Republic. \"나라\" (nara) just means \"country\" in Korean, so the name is literally \"Nami's Country\". The reason, as the story goes, was simple marketing. The tourist wave from the Korean drama **Winter Sonata** (겨울연가, gyeoul yeonga), filmed here in 2002, was expected to fade within a few years, so the company looked for something nobody else had. It chose a country.",
      },
      { type: 'h', text: "Its own visa and money", icon: 'money_bag' },
      {
        type: 'p',
        text: "Buy a ferry ticket and you are, technically, buying an entry visa. The ferry and the prices are in my day-trip guide:",
      },
      {
        type: 'route',
        cityId: 'gyeonggi-do',
        pathId: 'gapyeong',
        text: 'Gapyeong day-trip guide',
      },
      {
        type: 'p',
        text: "The round trip costs about **₩19,000** for an adult, less for children. Inside, the republic has its own stamps, its own phone cards and its own currency, called the Nami (some say Nami Tongbo). The information centre changes won into it on the way in and back again on the way out. It even appointed its own ambassadors. Of course, it's all just for fun.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'The general the island is named for' },
      {
        type: 'img',
        src: 'naminara-nami-tomb.jpg',
        alt: "A grave mound and stone guardian statues on Nami Island, built as General Nami's cenotaph",
        caption: "The cenotaph on Nami Island, built around an older stone cairn said to mark General Nami's grave.",
        href: 'https://commons.wikimedia.org/wiki/File:%EB%82%A8%EC%9D%B4%EC%84%AC_(36).JPG',
        credit: { author: 'Jocelyndurrey', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: 'The island, and the republic, are both named after **General Nami** (남이, Nami), a Joseon general executed for treason at 28 under King Sejo in 1468. The mound and stone guardians above look like his grave. They are not. His real grave is in Hwaseong, and this one is a cenotaph that the island\'s founder, **Min Byung-do**, built in 1965 around a far older stone cairn, after buying what was then a half-wild sandbar in the Han River.',
      },
      { type: 'h', text: "Nobody is fooled, and that's fine", icon: 'face_with_raised_eyebrow' },
      {
        type: 'p',
        text: "Of course, no government recognises the Naminara Republic. Even South Korea's small community of hobbyist micronation builders doesn't: one of their own wikis says it exists only to make money. I think that's a strange complaint to make about a resort. An older estimate put annual visitors at around 1.5 million, Japanese tourists especially, which would make it one of the most visited pretend countries anywhere.",
      },
      {
        type: 'p',
        text: "It isn't a real country. It's a theme the island has kept up for almost twenty years, and I think that's what makes it fun.",
      },
    ],
  },
  {
    id: '2026-10-30-0542',
    title: 'What the stickers on Korean restaurant doors mean',
    description:
      'The blue ribbon, the red ribbon and the 100-year shop sign: who hands each one out, what it really tells you, and which one to trust when you are hungry.',
    teaser: 'Not every sticker on the door means the same thing.',
    icon: 'ribbon',
    date: '2026-10-30',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'BlueRibbon', 'RedRibbon', 'Baengnyeongage', 'KoreanFood', 'RestaurantGuide', 'Michelin', 'Nopo'],
    body: [
      {
        type: 'p',
        text: "Walk down any food street in Korea and you see signs on the doors. A blue bow here, a red sticker there, a small plaque that says the shop is a \"hundred years\" something. From the street they look alike, but they mean very different things.",
      },
      {
        type: 'p',
        text: "Here is who hands out what, and how much I would trust each one.",
      },
      {
        type: 'photo',
        src: 'ribbon-stickers-2025.webp',
        alt: 'A blue Blue Ribbon Survey 2025 sticker next to a red Red Ribbon by Blue Ribbon Survey and Coca-Cola 2025 sticker',
        caption: 'Two stickers side by side. Left: 블루리본서베이 2025 수록 (beullu ribon seobei 2025 surok), "listed in the 2025 edition". Right: 코카-콜라와 어울리는 맛집 (koka-kolla-wa eoullineun matjip), "a restaurant that goes with Coca-Cola".',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'Blue ribbons', icon: 'blue_circle' },
      {
        type: 'p',
        text: 'The **Blue Ribbon Survey** (블루리본 서베이, beullu ribon seobei) is Korea\'s first restaurant guide. It started in November 2005 and brings out a new edition every year. It is a private guide, not a government list.',
      },
      {
        type: 'p',
        text: 'The ribbons are easy to read. **One** means worth a return visit. **Two** means worth recommending to others. **Three** means the best in its field. The 2026 Seoul edition gave three ribbons to 43 restaurants, six of them new, according to news reports.',
      },
      {
        type: 'p',
        text: "At heart it is a readers' vote. The scoring looks at taste, atmosphere, service, price, creativity and tradition. Reports differ on whether a panel of experts still has a say, so I would not call it either a pure poll or an expert verdict.",
      },
      {
        type: 'p',
        text: 'Compare Michelin, which came to Seoul with its 2017 edition. Anonymous inspectors, stars, one company\'s opinion. Blue Ribbon is closer to a very large, well organised poll.',
      },
      { type: 'h', text: 'Red ribbons', icon: 'red_paper_lantern' },
      {
        type: 'p',
        text: 'The **Red Ribbon** (레드리본, redeu ribon) sounds like the next level up. It is not. In 2024 the Blue Ribbon Survey teamed up with Coca-Cola, and the red sticker went to 550 restaurants nationwide whose food, in the campaign\'s words, goes well with a fizzy drink.',
      },
      {
        type: 'p',
        text: 'A sticker and a nameplate go on the door, and the list sits on the Blue Ribbon website, Naver Map and KakaoMap. The first campaign was announced to run until about October 2024, but the sticker in the photo above is dated 2025, so the campaign seems to have continued.',
      },
      {
        type: 'p',
        text: "So blue is a vote, and red is a partnership. Nothing wrong with that, but red is not a ranking.",
      },
      { type: 'h', text: 'Hundred-year shops', icon: 'hourglass_not_done' },
      {
        type: 'photo',
        src: 'baeknyeon-gage-logo.jpg',
        alt: 'The logo of the 백년가게 (baengnyeon gage) programme',
        caption: 'Logo: 백년가게 (baengnyeon gage), Ministry of SMEs and Startups, shown only to identify it.',
      },
      {
        type: 'p',
        text: '**백년가게** (baengnyeon gage, "hundred-year shop") is the odd one out, because it is the only one run by the state. The Ministry of SMEs and Startups (중소벤처기업부, jungsobencheo-gieopbu) has been designating them since 2018.',
      },
      {
        type: 'p',
        text: 'The name promises more than it asks. A shop needs **30 years** in the same line of business, and it has to pass a paper review, a site visit and a committee. The "hundred years" is a hope for how long it will last. The version for makers, **백년소공인** (baengnyeon sogongin), asks for 15 years.',
      },
      {
        type: 'p',
        text: 'A designation lasts five years. This summer the ministry added 150 more shops and 150 makers, which brings the totals to 1,545 shops and 1,053 makers, according to its figures.',
      },
      {
        type: 'p',
        text: 'What it tells you: this place has survived, is run properly and matters to its neighbourhood. What it does not tell you: whether you will like the food.',
      },
      { type: 'h', text: 'All the signs side by side', icon: 'door' },
      {
        type: 'list',
        items: [
          '**Blue Ribbon** (블루리본, beullu ribon): a restaurant guide, mostly reader scores. Many diners liked it.',
          '**Red Ribbon** (레드리본, redeu ribon): the same guide with Coca-Cola, since 2024. Goes well with a fizzy drink, not a rank.',
          '**백년가게** (baengnyeon gage): the ministry, since 2018. Thirty years or more and well run, nothing on taste.',
          '**노포** (nopo): nobody gives it. It just means an old shop, with no test at all.',
          '**Michelin**: anonymous inspectors. Stars, and Bib Gourmand for good value.',
        ],
      },
      { type: 'h', text: 'Which one to trust', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Hungry, in a street you do not know? Read them together. A blue ribbon on a shop that is also a 백년가게 (baengnyeon gage) is the strongest sign you will get at street level: many diners liked it, and it has lasted. A red sticker on its own doesn't tell you much.",
      },
      {
        type: 'p',
        text: "And look at the year. Both stickers in the photo carry 2025, the edition they come from. The lists change, but old stickers often stay on the doors.",
      },
      {
        type: 'p',
        text: "Blue means many diners liked it. A hundred-year shop means it has lasted. Red means a Coke partner. None of them promises that you will like it.",
      },
    ],
  },
  {
    id: 'seoul-put-zombies-on-the-tour-bus',
    title: 'Seoul put zombies on the sightseeing bus',
    description:
      'The city tour bus runs a zombie outbreak through downtown Seoul this Halloween: vaccine kits, an emergency broadcast, actors in fake blood climbing aboard. Sold out, naturally. What it is and why it fits Korea perfectly.',
    teaser: 'Sold out before Halloween, naturally.',
    icon: 'jack-o-lantern',
    date: '2026-10-29',
    updated: '2026-12-03',
    keywords: ['Seoul', 'Halloween', 'ZombieBus', 'SeoulCityTourBus', 'KZombie', 'KoreaTravel', 'SeoulAtNight', 'Gwanghwamun'],
    body: [
      {
        type: 'p',
        text: 'The red double-decker that usually carries tourists past the palaces has, since 20 October, been carrying them into a zombie outbreak. Officially it is the **Tiger World Zombie Attack** night tour of the Seoul City Tour Bus. Online it is just "the Seoul zombie bus", and the videos went everywhere within a week.',
      },
      {
        type: 'p',
        text: "First: it is sold out. All of it. The operator has a notice up saying so. But it has run before and will run again, and I think the idea is too good not to write about.",
      },
      {
        type: 'img',
        src: 'seoul-tiger-bus.jpg',
        alt: 'The red Seoul City Tour Tiger open-top bus crossing the road in front of Seoul City Hall in daylight',
        caption: 'The Tiger Bus on an ordinary day in front of City Hall. At night in October, add fake blood.',
        href: 'https://commons.wikimedia.org/wiki/File:Seoul_Tiger_Open_Top_Bus.jpg',
        credit: { author: 'Minseong Kim', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'What actually happens', icon: 'oncoming_bus' },
      {
        type: 'p',
        text: "You check in at the Gwanghwamun ticket office by six, swap your booking for a wristband and a **백신키트 (baeksin kiteu)**, a \"vaccine kit\". The bus leaves at 18:40 or 19:00 and does not stop for 90 minutes. Nobody gets off.",
      },
      {
        type: 'p',
        text: 'Somewhere past Myeong-dong the audio guide cuts out and an emergency broadcast comes on: **감염 속보 (gamyeom sokbo)**, "infection breaking news". From then on, at the stops where a normal tour would let you off, the doors open and the zombies get on.',
      },
      {
        type: 'p',
        text: 'They are actors in full make-up and fake blood. Some stagger alongside the bus, some lie collapsed on the pavement outside Namsangol Hanok Village or the DDP, some lunge at the people waiting at the bus stop who did not buy a ticket and had no idea. The ones who board come up the stairs. Safety staff tell you when to use the vaccine kit, the zombies retreat, the tour continues to Changdeokgung as if nothing happened. The loop ends at the Sejong Center, Gyeongbokgung glowing behind it.',
      },
      {
        type: 'p',
        text: 'The audio runs in Korean, English, Chinese and Japanese. The fine print says it is not for the easily frightened, pregnant women, young children or anyone with a heart condition, and that "scare levels vary by person". Tickets were about $28 on the English site, two per person, and the whole October run sold out. Day-ticket buyers get a random invitation to the night bus as a consolation lottery.',
      },
      { type: 'emoji', name: 'ghost' },
      { type: 'h', text: 'Why this is so Korean', icon: 'face_screaming_in_fear' },
      {
        type: 'p',
        text: "The organiser told the Korea Herald the interest comes from foreign fans of KPop Demon Hunters and Korean zombie dramas. Korea has quietly become the world's zombie country: Train to Busan, Kingdom with its Joseon-era undead in horsehair hats, #Alive, All of Us Are Dead, and a Netflix variety show where celebrities run from zombies through real Seoul streets.",
      },
      {
        type: 'p',
        text: "In Europe, a city sightseeing bus is the least cool thing a tourist can do. Here the same bus company turned it into a zombie outbreak for Halloween. Taking something boring and making it a game with a script, props and a photo moment is the same idea that gives Korea its themed cafés, its escape rooms on every corner and the costumes in the hanok villages.",
      },
      {
        type: 'p',
        text: "There is also a quieter reason. Since the Itaewon tragedy of 2022, Halloween in Seoul has been careful: fewer street crowds, more police, no city-run parties. A ticketed bus with a fixed number of seats and safety staff on board is Halloween fun the city can say yes to.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'If you missed it', icon: 'crescent_moon' },
      {
        type: 'list',
        items: [
          'It will come back. The same company ran a "Summer Horror Night" zombie tour in 2019 and a summer night edition this August with ghost scenes around Namsan. Check the Seoul City Tour Bus site in July and early October.',
          'On 30 and 31 October the ordinary night tour has ghost-costumed guides, a face-painting booth and a photo zone at the Gwanghwamun stop, no zombie ticket needed.',
          'The daytime Tiger Bus is a normal hop-on hop-off with 15 stops, and the night route without zombies is still the easiest way to see the palaces and the DDP lit up without walking.',
          'Or walk the same streets after dark for nothing: our Naksan to Cheonggyecheon night route passes Dongdaemun and the DDP, which is where the zombie bus has its best stop.',
        ],
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'naksan-cheonggyecheon',
        text: 'Naksan Park at sunset, the city wall down to Dongdaemun, then Cheonggyecheon by night. 5.6 km.',
      },
      {
        type: 'p',
        text: "I think the best tourism idea in Seoul this year came from the bus company. Book the next run the moment it opens, and sit upstairs.",
      },
    ],
  },
  {
    id: 'danpung-nori-korea-goes-to-the-mountains',
    title: 'Danpung-nori: the week Korea goes to the mountains',
    description:
      'Autumn leaves are a national event in Korea, with forecast maps, chartered buses and daily visitor caps. When the colour peaks in 2026, where to see it in Seoul, and how to avoid the crowd.',
    teaser: 'The leaves have a forecast, like the weather.',
    icon: 'maple_leaf',
    date: '2026-10-29',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Danpung', 'AutumnInKorea', 'Seoul', 'Naejangsan', 'Bukhansan', 'Deoksugung', 'Hiking', 'KoreaVsEurope'],
    body: [
      {
        type: 'p',
        text: "Every autumn, the Korean evening news has a forecast for the leaves.",
      },
      {
        type: 'p',
        text: "A map of the country, a date on every mountain, updated when the weather changes. People plan weekends around it. There's even a word for it, **단풍놀이 (danpung-nori)**, literally \"playing in the red leaves\".",
      },
      {
        type: 'img',
        src: 'naejangsan-autumn.jpg',
        alt: 'A painted wooden pavilion at Naejangsan with maple branches turning orange and red in front of it',
        caption: 'Naejangsan (내장산), the mountain Koreans name first when you say 단풍 (danpung).',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%82%B4%EC%9E%A5%EC%82%B0%EC%9D%98_%EB%8B%A8%ED%92%8D1.jpg',
        credit: { author: 'Shunshan Piao', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: 'The leaf forecast', icon: 'deciduous_tree' },
      {
        type: 'p',
        text: 'The colour comes down the country like a slow red wave: north first, high first. Seoraksan (설악산) in the north-east goes around 20 October, Seoul\'s mountains in the first days of November, Naejangsan (내장산) in the south-west right after, and Jeju last.',
      },
      {
        type: 'table',
        head: ['Where', 'Peak colour, 2026'],
        rows: [
          ['Seoraksan (설악산), Gangwon', 'around 20 Oct'],
          ['Bukhansan (북한산), Seoul', 'around 4 Nov'],
          ['Naejangsan (내장산), Jeolla', 'around 4 Nov'],
          ['Hallasan (한라산), Jeju', 'around 6 Nov'],
        ],
      },
      {
        type: 'p',
        text: "Those are the Forest Service dates. The weather office publishes its own, a few days later, because it waits for more of the mountain to turn before it will say \"peak\". So every mountain has two dates, and the newspapers print both.",
      },
      {
        type: 'p',
        text: "The leaves are also turning later every year. Autumn nights have to drop to 5 degrees before the leaves start to change, and warm Septembers keep pushing that night back. The forecasters say the big mountains now turn about a week later than they did in the 1990s.",
      },
      { type: 'space' },
      { type: 'h', text: "Up the mountain together", icon: 'hiking_boot' },
      {
        type: 'p',
        text: "In much of Europe, autumn leaves are something you see on the way to work. In Korea people travel to see them. Ten million people visited the national parks in the two leaf months last year, a quarter of the whole year squeezed into eight weeks.",
      },
      {
        type: 'p',
        text: "The engine behind this is the **산악회 (sanakhoe)**, the hiking club. Every office, church, apartment block and online café seems to have one. The club charters a coach, leaves Seoul before sunrise on Saturday, drives four hours to the mountain of the week, climbs it, and drives back in time for dinner.",
      },
      {
        type: 'p',
        text: "Then there is the outfit. A Korean hiking club at the trailhead looks like a summit expedition: matching shell jackets, two poles each, a hat with a neck flap, a backpack with a hip belt. The trail is mostly wooden stairs. But it gets dark and cold fast at five o'clock in November, so I think the jacket makes sense.",
      },
      {
        type: 'p',
        text: "At the top, people queue for a photo with the summit stone. Thirty people in line at Gwanaksan (관악산) on a weekday morning is normal. Then out come the kimbap, the cup noodle and often a bottle of **막걸리 (makgeolli)**, the milky rice wine.",
      },
      {
        type: 'p',
        text: "The famous mountains now limit visitors. Naejangsan lets only **790 people a day** onto its best section, from 19 October to 17 November, and Seoraksan's prettiest valley needs a reservation until the end of November. Without one, a ranger will turn you back.",
      },
      { type: 'emoji', name: 'fallen_leaf' },
      { type: 'h', text: 'The yellow version', icon: 'camera' },
      {
        type: 'p',
        text: "For me, Seoul's best autumn colour is the yellow of the **은행나무 (eunhaengnamu)**, the ginkgo. It lines the old streets of the city centre and goes gold about a week before the maples.",
      },
      {
        type: 'p',
        text: "In Europe you may only see a ginkgo in a botanical garden, with a label. Goethe had one in Weimar and wrote a love poem about it. In Seoul it is the street tree. There are a hundred thousand of them, on ordinary roads, planted like plane trees.",
      },
      {
        type: 'p',
        text: "It is a strange tree to see on every street. The ginkgo is the last survivor of a family that was already old when the dinosaurs arrived. Every other relative is a fossil. It has no close living cousins, it is nearly extinct in the wild, and it survived in Chinese and Korean temple gardens for a thousand years before anyone in the West had seen a leaf.",
      },
      {
        type: 'img',
        src: 'deoksugung-autumn.jpg',
        alt: 'Deoksugung palace seen from above in November, its grounds full of yellow ginkgo and red maples against the office towers of central Seoul',
        caption: 'Deoksugung (덕수궁) from above in early November. The yellow is ginkgo, the red is maple, the grey is City Hall.',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%8D%95%EC%88%98%EA%B6%81%EC%9D%98_%EA%B0%80%EC%9D%84.jpg',
        credit: { author: '라성민', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
      },
      {
        type: 'p',
        text: "The ginkgo has one problem, and everyone in Seoul knows it. The female trees drop a fruit that smells really bad, like dog poop on the pavement. About a quarter of Seoul's ginkgo street trees are female.",
      },
      {
        type: 'p',
        text: "So every September, before the fruit falls, district teams go out with cherry pickers, nets and a machine that grips the trunk and shakes it, and take the fruit down early. One district is replacing 115 female trees with males this year.",
      },
      {
        type: 'list',
        items: [
          '**덕수궁 돌담길 (Deoksugung doldam-gil)**, the lane along the palace wall: the gold tunnel in the photo above, two minutes from City Hall station, flat, free. Best around 10 November.',
          '**삼청동 (Samcheong-dong)** and the lane along Gyeongbokgung (경복궁)\'s east wall: cafés on one side, palace wall on the other, late October to early November.',
          '**북한산 둘레길 (Bukhansan Dulle-gil)**, the trail round the foot of the big mountain: all the colour of the national park, none of the stairs, and it holds a few days longer than the summit.',
          '**남산 (Namsan)**: the lazy one. A paved loop, a cable car, and the leaves stay until mid November.',
        ],
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'bukhansan-dulle-gil-1-3',
        text: 'Our Bukhansan Dulle-gil map, sections 1 to 3: the easy forest trail round the park, with the November closure dates and last-entry times in the notes.',
      },
      {
        type: 'p',
        text: "If you want to try it with a guide, Seoul runs a **Hiking Week** from 26 October to 15 November this year, one mountain per week, with free boots and poles for foreign visitors at the Seoul Hiking Tourism Centers. There is a lantern night hike along the old city wall in the last week.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', text: "How I'd do it", icon: 'compass' },
      {
        type: 'list',
        items: [
          'Go on a weekday. The coaches run at weekends. The same trail on a Tuesday is a different mountain.',
          'If it must be a weekend, be walking by eight. Entrances jam after nine at the famous places.',
          'Dress like the clubs, a little. The forest is dark by half past five, and last entry on the mountain trails is **17:00**.',
          'Bukhansan closes some trails from **15 November to 15 December** for fire season. The fine for walking a closed one is up to ₩500,000, which buys a lot of makgeolli (막걸리).',
          'A week of wind and rain can end the show early. If the forecast says storm, go this week, not next.',
        ],
      },
      {
        type: 'p',
        text: "Try it once the Korean way: up a mountain, in the queue, with the clubs and the noodles. Then walk the ginkgo streets on a weekday morning. They cost nothing, you don't need a coach, and I think the photos are better.",
      },
    ],
  },
  {
    id: 'why-korea-is-awake-at-midnight',
    title: 'Why is Korea still awake at midnight?',
    description:
      'Hongdae at 1 am looks like a European city at 7 pm. Where the lights, the late restaurants and the all-night shops come from, and why some of it is fading.',
    teaser: 'Europe is in bed, Seoul is ordering chicken.',
    icon: 'night_with_stars',
    date: '2026-10-28',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Seoul', 'Hongdae', 'Sinchon', 'SeoulNightlife', 'Yasik', 'ConvenienceStore', 'KoreaVsEurope', 'KoreaCulture'],
    body: [
      {
        type: 'p',
        text: 'Coming back to Seoul from Berlin, the thing that hit me was not the food or the traffic. It was the clock.',
      },
      {
        type: 'p',
        text: 'At 11 pm in **홍대 (Hongdae)** the street is still filling up. People are arriving, not leaving. In **신촌 (Sinchon)** every second sign is lit, and the restaurants are not wiping tables, they are seating.',
      },
      {
        type: 'p',
        text: "My own late nights in Seoul were mostly studying. I remember coming out of the library late for a break and looking up at the stars. And once I got stuck in a PC bang with a friend, playing games all night.",
      },
      {
        type: 'p',
        text: "In many European cities, 11 pm looks like this: the kitchen closed an hour ago, the tram is half empty, and the only light on the street comes from a kebab shop.",
      },
      {
        type: 'img',
        src: 'hongdae-night.jpg',
        alt: 'A narrow Hongdae street at night, packed with people under bright shop signs and neon',
        caption: 'Hongdae on a Saturday night. This is the quiet end.',
        href: 'https://commons.wikimedia.org/wiki/File:Hongdae_Party_District_at_Night,_Seoul.jpg',
        credit: { author: 'Ken Eckert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', icon: 'owl', text: '"Dark and silent", said the city' },
      {
        type: 'p',
        text: "Back in 2014 Seoul published a guide to 58 places that stay open all night. The official who presented it said it plainly: \"Most European cities become dark and silent at night.\" It was meant as a selling point.",
      },
      {
        type: 'p',
        text: "Twelve years on, it is still the plan. This August the city announced a new night-time economy push, calling itself a 24-hour city and aiming for 5 trillion won more spent after dark within five years.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'convenience_store', text: 'The machinery behind the lights' },
      {
        type: 'p',
        text: 'Lights need something to shine on. Korea has built a whole set of systems that assume you will be out late.',
      },
      {
        type: 'list',
        items: [
          '[편의점](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EC%95%BC%EA%B0%84) (pyeonuijeom), convenience stores: about 55,000 nationwide at the last industry count, roughly one for every 950 people, the densest in the world. Most never lock the door.',
          '**야식 (yasik)**, food after 10 pm: a word, not an exception. Delivery apps now run until 5 am, and Coupang Eats reportedly went 24 hours in Seoul and the big cities this year.',
          '[올빼미버스](https://www.google.com/search?tbm=isch&q=%EC%98%AC%EB%B9%BC%EB%AF%B8%EB%B2%84%EC%8A%A4) (olppaemi beoseu), the Owl Bus: 14 night routes for after the last train, which in Seoul leaves around midnight.',
          '**2차 (i-cha)** and **3차 (sam-cha)**, the second and third round: dinner is only the start, then a bar, then karaoke or a [포장마차](https://www.google.com/search?tbm=isch&q=%ED%8F%AC%EC%9E%A5%EB%A7%88%EC%B0%A8) (pojangmacha), a tent bar on the pavement.',
        ],
      },
      {
        type: 'p',
        text: "City data puts about 342,000 people on the move in Seoul between midnight and 4 am. That's as many people as a whole town.",
      },
      {
        type: 'img',
        src: 'daegu-street-food-night.jpg',
        alt: 'Street food stalls lit up at night on a pavement in Daegu, with customers standing at the counters',
        caption: 'Street food stalls at night near Keimyung University, Daegu. The same scene plays out in every Korean city.',
        href: 'https://commons.wikimedia.org/wiki/File:Street_Food_in_Daegu,_South_Korea.jpg',
        credit: { author: 'Ken Eckert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', icon: 'sleeping_face', text: 'Why Europe goes to bed' },
      {
        type: 'p',
        text: 'It is not that Europeans dislike fun. The rules are different, and so is the history.',
      },
      {
        type: 'p',
        text: 'In Germany, **Ruhezeit**, the legal quiet time, runs from about 10 pm to 6 am, and all of Sunday. Shops are closed on Sundays by state law. A sign reading **Küchenschluss 22 Uhr**, kitchen closes at ten, is normal, and nobody argues with it.',
      },
      {
        type: 'p',
        text: "Korea, meanwhile, works long. The average was 1,833 hours a year in 2025, against an OECD average of 1,736. Leave the office at eight, and dinner starts at nine and the evening at ten. I think the late nights come from the long hours as much as from fun.",
      },
      {
        type: 'p',
        text: "Density does the rest. Seoul puts over nine million people in one city, so a food street is never far away. A kitchen open at 2 am can live on that. A European town of 30,000 can't.",
      },
      { type: 'space' },
      { type: 'h', icon: 'crescent_moon', text: 'One night, two clocks' },
      {
        type: 'p',
        text: 'Put a Friday in Seoul next to a Friday in a German city and the two days barely overlap.',
      },
      {
        type: 'table',
        head: ['Time', 'Seoul', 'Germany'],
        rows: [
          ['20:00', 'Leaving the office. Dinner starts now.', 'Dinner is over. Tatort is on.'],
          ['22:00', 'Second round. "One more."', 'Küchenschluss. Ruhezeit begins. Shh.'],
          ['00:00', 'Last train. Taxi, or stay?', 'Lights off. The kebab shop glows alone.'],
          ['02:00', 'Chicken and beer, in a 24-hour place or on the sofa.', 'Silence.'],
          ['04:00', 'Clubs still going. Apps still delivering.', 'The baker clocks in.'],
          ['05:30', 'First train. Hangover soup.', 'First tram, same hour, far fewer regrets.'],
        ],
      },
      {
        type: 'p',
        text: "The soup is **해장국 (haejangguk)**, and whole restaurants exist for the morning after. Both timetables feel normal to the people who live them.",
      },
      {
        type: 'p',
        text: "One small aside. Even Koreans say the night is getting shorter, with restaurants trimming hours and pubs closing by the thousand. In Hongdae, though, many restaurants are still open until midnight.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'clinking_beer_mugs', text: "In the end" },
      {
        type: 'p',
        text: "Korea stays awake at midnight because the city is built for late nights. Europe goes to bed because its laws protect the quiet. I like that in Seoul you can still eat [치맥](https://www.google.com/search?tbm=isch&q=%EC%B9%98%EB%A7%A5) (chimaek), fried chicken with beer, at 2 am.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hongdae-hot-places',
        text: 'Walk the Red Road busking street in Hongdae with our map. Best after 7 pm.',
      },
      {
        type: 'p',
        text: 'One practical note. Last trains in Seoul moved half an hour earlier in 2025 on Lines 1 to 8, so check the time in Naver Map before the **2차 (i-cha)**, or keep taxi money aside.',
      },
    ],
  },
  {
    id: 'bugaksan-opens-after-58-years',
    title: '58 years later, the mountain behind the Blue House is open',
    description:
      'The last locked trail on Bugaksan, behind Cheong Wa Dae, opened on 17 October 2026, after 58 years and nine months. What opened and what we could not confirm.',
    teaser: 'It is open round the clock.',
    icon: 'mountain',
    date: '2026-10-27',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Seoul', 'Bugaksan', 'Bukaksan', 'BlueHouse', 'CheongWaDae', 'KoreaTrends', 'Hiking'],
    body: [
      {
        type: 'p',
        text: 'On 17 October the last locked trail on **북악산 (Bugaksan)** opened. The mountain stands right behind **청와대 (Cheong Wa Dae)**, the Blue House, Korea\'s presidential compound. For almost six decades, most of it was off limits to ordinary walkers.',
      },
      {
        type: 'p',
        text: 'It is not a hidden mountain. It is the green peak behind Gyeongbokgung in most photos of the palace. You could photograph it, but you could not climb all of it.',
      },
      {
        type: 'img',
        src: 'bugaksan-folk-museum.jpg',
        alt: 'A green, rocky peak rising behind the tower of the National Folk Museum, with a path and a palace wall in the foreground',
        caption: 'Bugaksan rising behind the National Folk Museum, inside the Gyeongbokgung grounds.',
        href: 'https://commons.wikimedia.org/wiki/File:Bugaksan_and_National_Folk_Museum_of_Korea.jpg',
        credit: { author: 'Tristan Surtel', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', icon: 'hourglass_not_done', text: 'Why it was closed' },
      {
        type: 'p',
        text: 'On 21 January 1968, 31 North Korean commandos tried to reach the Blue House. The raid is known as the **김신조 (Kim Sin-jo)** incident, after one of the men. Afterwards the hills behind the compound were closed for security.',
      },
      {
        type: 'p',
        text: 'By the calendar that is 58 years and about nine months. Korean papers round it up to 59 years.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'door', text: 'It opened one slice at a time' },
      {
        type: 'table',
        head: ['When', 'What opened'],
        rows: [
          ['2007', '4.3 km of the Seoul city wall trail, from Changuimun to Waryong Park'],
          ['2020', '2.2 km of trail on the north side'],
          ['April 2022', '3.0 km on the south-east side'],
          ['17 Oct 2026', 'The last 1.32 km, on the south-west side toward Cheongun-dong'],
        ],
      },
      {
        type: 'p',
        text: 'So the opening was never one big day. It came in four steps, and this one finishes the set.',
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'What the new 1.32 km is like' },
      {
        type: 'p',
        text: 'It climbs the south-west slope above Cheongun-dong, in Jongno-gu. Most of it follows an old patrol path the soldiers used, so less of the mountain had to be dug up.',
      },
      {
        type: 'p',
        text: 'Four new viewing spots look over Inwangsan, Namsan, the Blue House grounds, Gyeongbokgung and the streets of Seoul.',
      },
      {
        type: 'img',
        src: 'bugaksan-south-trail-bench.jpg',
        alt: 'A wooden bench on a granite rock under pine trees, looking out over a hazy Seoul',
        caption: 'A bench on Bugaksan\'s south trail, opened in 2022 (photo from March 2022). The new south-west section is a different stretch.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukaksan_Mountain_11.jpg',
        credit: { author: 'Republic of Korea (Korean Culture and Information Service)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
      },
      {
        type: 'p',
        text: "The trail starts at **Dolgorae Shelter**, the first rest stop on the way up from Changuimun. Then come rocky outcrops and pine groves, and **Manse Dongbang**, a spring beside a rock carved with a wish for the king's long life. Further on stands the Jan. 21 Incident Pine, which still has bullet holes from 1968.",
      },
      { type: 'space' },
      { type: 'h', icon: 'flashlight', text: 'Open all night, with guards' },
      {
        type: 'p',
        text: 'The Presidential Security Service says all the trails, the new one included, are open 24 hours a day.',
      },
      {
        type: 'p',
        text: 'It is a strange kind of open. The presidential office moved back to the Blue House, and in March the service chose to keep the mountain open round the clock under what it calls "open security, low-profile security".',
      },
      {
        type: 'p',
        text: 'Expect patrols and cameras. Six information centres (Changuimun, Cheongundae, Gokjang, Sukjeongmun, Malbawi and Samcheong) run daily from 09:00 to 18:00. The area is still a security zone.',
      },
      {
        type: 'p',
        text: "I'm not sure whether you need to show ID or take a pass at an entrance. Ask at an information centre first.",
      },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: "What I think" },
      {
        type: 'p',
        text: "I like it. For years you could only photograph this mountain from Gyeongbokgung. Now you can climb it too.",
      },
      {
        type: 'p',
        text: "One thing to keep in mind: \"open 24 hours\" is a promise from the security service, and the president lives next door. Rules at the gates can change, so check on the day.",
      },
      {
        type: 'p',
        text: "I think it's worth a visit. Go in daylight, and ask the information centre what is open that day.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'inwang-mountain-trail',
        text: 'Next door: the Inwangsan trail, one of the mountains you can see from the new viewing spots',
      },
      {
        type: 'p',
        text: "Sources: the Korea Herald (16 Oct 2026), Seoul Economic Daily (5 Mar and 13 Oct 2026) and Kyunghyang Shinmun (13 Oct 2026).",
      },
    ],
  },
  {
    id: 'kakao-t-for-foreigners',
    title: "The taxi app that won't let tourists in",
    description:
      "In Seoul the street is closed to taxis and the app has a lock. Kakao's side door for foreigners is k.ride: email login, card from abroad. What to know.",
    teaser: 'Your email is enough.',
    icon: 'taxi',
    date: '2026-10-26',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KakaoT', 'Kride', 'Taxi', 'Seoul', 'KoreaApps'],
    body: [
      {
        type: 'p',
        text: "Seoul at 11 pm, in the rain. The street is full of taxis, and not one of them will stop for you.",
      },
      {
        type: 'p',
        text: 'Some are not even looking. One driver told a Korean news outlet in 2017 that he waits in a side street with his lights off, until the app rings with a passenger heading his way. A passenger he refuses on the street counts against him. A call from the app does not.',
      },
      {
        type: 'p',
        text: "So the street is closed and the app is the door. I think in Seoul at night, hailing a taxi by hand is close to impossible now. That is my view, not a statistic.",
      },
      {
        type: 'p',
        text: "The shift itself is clear. A 2020 Seoul Institute survey found 42% of passengers already booked through an app, and in 2021 the city estimated Kakao's share of the app market at nearly 90%.",
      },
      { type: 'space' },
      { type: 'h', icon: 'door', text: 'And the door has a lock' },
      {
        type: 'p',
        text: "The door is **카카오 T (Kakao T)**. It runs on a Kakao account and a Korean phone number, and guides say paying works best with a Korean card. Most tourists have none of the three.",
      },
      {
        type: 'p',
        text: "For me, that is Korean online life in one example. Easy once you are inside, a locked door from the outside. Banks, delivery, ticketing and taxis all do it.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'mobile_phone', text: 'The side door' },
      {
        type: 'p',
        text: "Kakao quietly built one. It is called **k.ride**, it comes from Kakao Mobility, the same company as Kakao T, and it has been out since 2024. The App Store lists May 2024, Korean press covered the launch on 4 June 2024, and the store page shows an update on 21 October 2026.",
      },
      {
        type: 'p',
        text: "If you heard news about a \"new Kakao app for foreigners\", it may be this one, or one of two other stories. This month Kakao Bank opened its services to foreigners. Last November Kakao Pay added a Global Home screen for foreign residents.",
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'What changes' },
      {
        type: 'table',
        head: ['', 'Kakao T', 'k.ride'],
        rows: [
          ['Sign-up', 'Kakao account and Korean phone verification, as guides describe it', 'Google, Apple or email account'],
          ['Payment', 'Korean cards work best; paying the driver is the fallback', 'Credit cards issued abroad'],
          ['Language', 'Three languages on its App Store page', 'Four (English, Japanese, two Chinese scripts), plus translated destination search and driver chat'],
        ],
      },
      {
        type: 'p',
        text: "It plugs into Kakao T's taxi network in Korea, and it works beyond Korea too: the App Store lists 35 countries, from the US and Germany to Japan and Thailand. The store says chat and search translation covers 133 languages. At launch the company said about 100.",
      },
      { type: 'space' },
      { type: 'h', icon: 'stopwatch', text: 'What it costs' },
      {
        type: 'p',
        text: "Not the same as the meter, and not the same on every car. Kakao's own price page for k.ride lists four types:",
      },
      {
        type: 'list',
        items: [
          '**Standard** (Kakao T Blue partner taxis): the meter fare plus a 10% service fee.',
          '**Deluxe**: the meter fare, a flexible fee of 0 to 5,000 won, and the 10% service fee.',
          '**Comfort** (Kakao T Venti): its own fare, 4,000 won for the first 800 m, a demand multiplier of 0.8 to 4.0, and the 10% fee.',
          '**Luxury** (Kakao T Black): from 6,000 won, a multiplier of 0.7 to 4.0, and the 10% fee.',
        ],
      },
      {
        type: 'p',
        text: "So the cheapest way in is Standard, and it costs the meter plus 10%. Kakao says the service fee can change with demand and traffic. One 2026 travel guide warns that the app can default to a pricier type, so check which car is selected before you confirm. That tip is from a blog, not Kakao.",
      },
      {
        type: 'p',
        text: "Is that dearer than Kakao T for Koreans? Probably about the same on a short ride and more on a long one. Reports from 2021 put Kakao T's fees at up to 3,000 won for a Blue call and 1,000 won (2,000 at night) for a smart call, while a regular call had none. Ten percent of a 10,000 won ride is 1,000 won, and it only passes 3,000 won when the meter is above 30,000 won. Those 2021 figures may have changed, so check the estimate in the app.",
      },
      {
        type: 'p',
        text: 'And set it up before you land. Add your card and language on hotel Wi-Fi, not on the pavement at 11 pm.',
      },
      {
        type: 'p',
        text: "Install [k.ride](https://apps.apple.com/us/app/k-ride-taxi-cab-travel/id6474654222) on the plane and add your card at the hotel. Then you're ready when it rains at 11 pm and the taxis go dark.",
      },
    ],
  },
  {
    id: 'bukangi-the-shark-of-busan',
    title: 'A shark moved into a Busan park canal',
    description:
      'A 3 m dusky shark swam into a canal in a Busan park, got a nickname, an honorary job, trademark filings and 1.5 million visits. What we know so far.',
    teaser: 'Would you have gone to look?',
    icon: 'shark',
    date: '2026-10-25',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Busan', 'Bukangi', 'Shark', 'KoreaTrends', 'Bukhang'],
    body: [
      {
        type: 'p',
        text: "On 18 September, somebody spotted a shark in a landscaped canal in a city park, a short walk from Busan Station.",
      },
      {
        type: 'p',
        text: "Within a month it had a nickname, an honorary city job, a pile of trademark filings and over a million visitors. Its name is **부캉이 (bukang-i)**.",
      },
      { type: 'space' },
      { type: 'h', icon: 'shark', text: 'Who is 부캉이 (bukang-i)?' },
      {
        type: 'p',
        text: 'The name is a pun on a place. The park sits at Busan\'s North Port, **북항 (Bukhang)**. Say 북항이 (bukhang-i), "the one from Bukhang", quickly and it comes out as 부캉이 (bukang-i).',
      },
      {
        type: 'p',
        text: "According to Kyunghyang Weekly, the park's operator coined it and used it in its social posts. The same article looked at an online claim that the name was a plot to make North Korea sound friendly, a play on 북한 (Bukhan), and found no evidence for it.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'A guess, then a correction' },
      {
        type: 'img',
        src: 'dusky-shark-noaa.jpg',
        alt: 'A small grey-brown shark held across the deck of a boat by a researcher in an orange life vest and white glove',
        caption: 'A young dusky shark held by a NOAA researcher. 부캉이 (bukang-i) is about 3 m long, far bigger than this one.',
        href: 'https://commons.wikimedia.org/wiki/File:Carcharhinus_obscurus_noaa.jpg',
        credit: { author: 'NOAA', license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/' },
      },
      {
        type: 'p',
        text: 'At first it was called a **무태상어 (mutae-sangeo)**, a sandbar shark. On 6 October the National Institute of Fisheries Science corrected that: a female **흑상어 (heuk-sangeo)**, a dusky shark, about 3 m long.',
      },
      {
        type: 'p',
        text: 'The clue was a ridge of skin between the two back fins. The sandbar shark has no such ridge.',
      },
      {
        type: 'p',
        text: 'Dusky sharks are listed as Endangered by the IUCN. They grow slowly, breed slowly, and can reach about 4.2 m.',
      },
      { type: 'space' },
      { type: 'h', icon: 'stopwatch', text: 'How the month went' },
      {
        type: 'table',
        head: ['Date', 'What happened'],
        rows: [
          ['18 Sep', 'Spotted in the canal'],
          ['29 Sep', 'First guided release attempt; named honorary city ambassador'],
          ['2 to 3 Oct', 'A net snags on the canal bottom and the shark swims over it'],
          ['6 Oct', 'Identified as a dusky shark'],
          ['21 Oct', 'Third attempt, with divers: it leaves the canal'],
          ['24 Oct', 'Found about 2 km away, in good health'],
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Why a million people came' },
      {
        type: 'p',
        text: 'Before the shark, the park saw about 2,000 visitors on an average weekend, reports say. Then came Chuseok, the harvest holiday.',
      },
      {
        type: 'p',
        text: 'On 25 September about 136,000 people came in one day. The park passed one million visits on 5 October, and by 20 October the count was 1.54 million.',
      },
      {
        type: 'p',
        text: 'It is free, it is next to a station, and it is a real wild animal where nobody expected one. A student at Pukyong National University even built a "where is Bukangi now" page where people post sightings.',
      },
      { type: 'space' },
      { type: 'h', icon: 'flashlight', text: 'Fans and flashlights' },
      {
        type: 'p',
        text: "But all the attention was not good for the shark. On 7 October the fisheries institute reported a scrape near the shark's snout. It said bright lights shone at night make the shark swerve suddenly, and asked visitors to stop.",
      },
      {
        type: 'p',
        text: 'Experts also said they could not confirm it was feeding, and the water was cooling. That is why the city pushed to guide it out.',
      },
      {
        type: 'p',
        text: "I think a shark in a dead-end canal is a lost animal, not an attraction. If you are European, you may remember the whale that swam up the Thames in 2006. It drew the same crowds on the bank.",
      },
      { type: 'space' },
      { type: 'h', icon: 'ribbon', text: 'Ambassadors and trademarks' },
      {
        type: 'p',
        text: 'On 29 September Busan named the shark an honorary PR ambassador, after an Instagram poll where 91% of over 8,000 voters said yes. The city now uses it in its social and YouTube posts.',
      },
      {
        type: 'p',
        text: 'The merch rush was faster. The Seoul Shinmun reports five trademark applications from 21 September, three days after the sighting, covering about 40 products such as keyrings, clothes and plush toys.',
      },
      {
        type: 'p',
        text: "Busan said it would file its own in October and respond to the private filings, so that no single party owns a name the whole city used. A filing alone grants nothing; the examiners decide. I side with the city here.",
      },
      { type: 'space' },
      { type: 'h', icon: 'water_wave', text: 'Where is it now?' },
      {
        type: 'p',
        text: 'On 21 October the third rescue attempt worked and the shark swam out of the canal. On 25 October it was reported healthy about 2 km away, near the Busan Port International Passenger Terminal, not yet in open sea.',
      },
      {
        type: 'p',
        text: 'That will be out of date soon. For the current position, try the fan-made site [부캉스 (bukang-seu)](https://boocance.vercel.app/), which maps sightings sent in by visitors. It is not an official tracker. Busan City\'s live broadcast from 29 September is [still on YouTube](https://youtu.be/61LTo2BjNyE).',
      },
      {
        type: 'p',
        text: "I hope 부캉이 (bukang-i) stays in the open sea, where nobody is watching. The crowds were fun for a while, but it's a wild shark that lost its way.",
      },
    ],
  },
  {
    id: 'korean-sauna-stone-oven-for-humans',
    title: 'The Korean sauna is a stone oven for humans',
    description:
      "Korea's traditional sauna started as a stone dome fired with pine logs. Where the kiln came from, how it works, and how to sweat without cooking yourself.",
    teaser: 'Would you climb into one?',
    icon: 'hot_springs',
    date: '2026-10-25',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Jjimjilbang', 'KoreanSauna', 'Hanjeungmak', 'Seoul'],
    body: [
      {
        type: 'p',
        text: "This Korean pastime sounds a bit scary. You pay a small fee, walk into a stone dome that was heated by burning logs, and sit there until you've had enough.",
      },
      {
        type: 'p',
        text: "I call it **a stone oven for humans**. Nobody gets baked, of course.",
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'How the oven works' },
      {
        type: 'photo',
        src: 'forest-herbal-land-kilns.jpg',
        alt: 'A row of small brick and clay kiln entrances with iron doors and red curtains, under a corrugated metal wall and roof beams',
        caption: 'The kilns at Forest Herbal Land, seen from the yard. Photo: Korea Tourism Organization, KOGL Type 1.',
      },
      {
        type: 'photo',
        src: 'forest-herbal-land-kiln-room.jpg',
        alt: 'Inside a kiln room: a rough clay dome lit orange, with a round wooden floor',
        caption: 'Inside one of the kiln rooms: a round wooden floor under a rough clay dome. Photo: Korea Tourism Organization, KOGL Type 1.',
      },
      {
        type: 'p',
        text: 'The old kind is called 한증막 (hanjeungmak). It is a dome of stone, heated by burning pine wood inside it.',
      },
      {
        type: 'p',
        text: 'The order matters. One hanjeungmak on Mount Palgong told a newspaper in 2012 that it burns pine logs for about three hours, lets the heat settle, rakes the ash out, and only then opens the door.',
      },
      {
        type: 'p',
        text: "A women's sweat lodge on Ganghwa Island, visited in 2014, worked the same way. Fire first, and once it had burned out, people crawled in and sat on green pine twigs. So it really works like a wood-fired oven.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'hourglass_not_done', text: 'Older than it looks' },
      {
        type: 'p',
        text: 'Reports say the first record of the **한증소 (hanjeungso)**, the early kiln sauna, is in the Annals of Sejong in the 15th century. It was medicine, supported by the state and run by Buddhist monks, and men and women got separate buildings from 1429.',
      },
      {
        type: 'p',
        text: "So sweating as a cure is not a new wellness trend. The state was already running it about 600 years ago.",
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Then came the jjimjilbang' },
      {
        type: 'p',
        text: 'Today the kiln lives inside the **찜질방 (jjimjilbang)**, the Korean bathhouse that boomed in the 1990s. The hanjeungmak was folded into it, and the hot version is called a 불가마 (bulgama), the fire kiln.',
      },
      {
        type: 'p',
        text: "I go to a jjimjilbang often, especially in winter when my body feels stiff.",
      },
      {
        type: 'p',
        text: 'A jjimjilbang has two halves. The baths are same-gender and nude. Everything else is shared: you wear the T-shirt and shorts from the front desk and walk between hot rooms, salt rooms, ice rooms, a snack bar and a sleeping floor.',
      },
      {
        type: 'p',
        text: 'If you know a German sauna, expect a different mood. There it is nude and mixed, and people go to be quiet. Here the hot rooms are a place to hang out, with families and friends together on the floor.',
      },
      { type: 'space' },
      { type: 'h', icon: 'hot_face', text: 'The charcoal kiln' },
      {
        type: 'p',
        text: 'The wildest version is the **숯가마 (sutgama)**, the charcoal kiln. Makers fire a clay kiln for days to turn wood into charcoal, and the leftover heat becomes a sauna.',
      },
      {
        type: 'p',
        text: 'A 2012 newspaper report described the inside of such a kiln at 150 to 300 °C. Its advice for beginners: 30 seconds in, 30 seconds out, then a little longer each round. About 30 minutes of heat in total, spread over two hours.',
      },
      {
        type: 'p',
        text: "There's one on my map. 숲속한방랜드 (Supsok Hanbang-raendeu), or Forest Herbal Land, sits in the woods near Sinchon, with its own charcoal kilns. Write-ups from 2025 describe low, middle and high kilns and advise beginners to start in the middle.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'indoors-trip',
        text: 'Forest Herbal Land is pinned on our Indoors Trip map, with the museums and the Magok greenhouse.',
      },
      { type: 'space' },
      { type: 'h', icon: 'roasted_sweet_potato', text: 'Sweet potatoes and sleepy cats' },
      {
        type: 'photo',
        src: 'jjimjilbang-yard-night.jpg',
        alt: 'A dim kiln yard at night: a wooden platform with towels and a black-and-white cat sitting on a red mat, a charcoal brazier on the right and a TV on the wall',
        caption: 'The kiln yard at night: a wooden platform to rest on, a charcoal brazier, and a cat on a red mat.',
      },
      {
        type: 'p',
        text: 'The best part was outside. Next to the kilns there was a charcoal brazier, and I ate a **군고구마 (gungogu-ma)**, a sweet potato roasted on it.',
      },
      {
        type: 'photo',
        src: 'jjimjilbang-sweet-potatoes.jpg',
        alt: 'Sweet potatoes wrapped in foil on a grill over glowing red charcoal',
        caption: 'Sweet potatoes roasting in foil over the coals.',
      },
      {
        type: 'p',
        text: "Cats live in the yard too. They like it there because it's warm.",
      },
      {
        type: 'photo',
        src: 'jjimjilbang-cat.jpg',
        alt: 'A black-and-white cat on a wooden bench pressing its chin into an open hand',
        caption: "One of the yard's cats, enjoying a scratch under the chin.",
      },
      { type: 'space' },
      { type: 'h', icon: 'stopwatch', text: 'Do not cook yourself' },
      {
        type: 'p',
        text: 'The boring part matters. A Hallym University professor, quoted in a 2001 Seoul Shinmun article, said not to stay in the heat for more than 10 minutes at a time.',
      },
      {
        type: 'p',
        text: 'The same article says the pulse can reach 160 to 170 after about five minutes, which is a sprint, sitting down. It tells people with high blood pressure, diabetes, severe obesity or chest pain to skip it, and so anyone hungry, stuffed or within two hours of a drink.',
      },
      {
        type: 'p',
        text: "And the far-infrared sales pitch? The professor said those rays reach only 1 to 2 cm into the body, and no sauna could show a measurement. It's one old article, so don't take it as certain. I'd just enjoy the heat and skip the miracle claims.",
      },
      { type: 'space' },
      { type: 'h', icon: 'egg', text: 'What to eat' },
      {
        type: 'p',
        text: 'The classic snack-bar order is [맥반석 계란](https://www.google.com/search?tbm=isch&q=%EB%A7%A5%EB%B0%98%EC%84%9D+%EA%B3%84%EB%9E%80) (maekbanseok gyeran), eggs baked until the shells turn brown, with a cold cup of [식혜](https://www.google.com/search?tbm=isch&q=%EC%8B%9D%ED%98%9C) (sikhye), a sweet rice punch.',
      },
      { type: 'space' },
      { type: 'h', icon: 'door', text: 'Your first visit' },
      {
        type: 'list',
        items: [
          'Shoes go in a locker at the entrance. Its key gets you the key to your clothes locker.',
          'Shower first, then the bath. The wet area is same-gender and nude.',
          'Drink water between rounds, and step out when you feel dizzy.',
        ],
      },
      {
        type: 'p',
        text: "Try it on a cold evening. Do short rounds, drink plenty of water, and ignore the miracle claims. You'll leave warm and very hungry.",
      },
    ],
  },
  {
    id: 'which-hanok-village-are-you',
    title: 'Which hanok village in Seoul? Bukchon, Ikseon-dong, Insadong or Namsangol',
    description:
      'Bukchon, Ikseon-dong, Insadong or Namsangol? Each hanok village in Seoul has its own mood. How to pick, and the one where you can walk inside.',
    teaser: 'Which one is your best pick?',
    icon: 'house_with_garden',
    date: '2026-10-24',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Hanok', 'Bukchon', 'Ikseondong', 'Insadong', 'Seoul'],
    body: [
      {
        type: 'p',
        text: 'Ask five people for a hanok neighbourhood in Seoul and you will get five answers. The traditional house, hanok, shows up in more than one place, and each place has a different mood.',
      },
      {
        type: 'p',
        text: 'So here is a quick test. Pick the one that sounds like you.',
      },
      { type: 'space' },
      { type: 'h', icon: 'camera', text: '1. Bukchon: the famous one' },
      {
        type: 'img',
        src: 'bukchon-alley.jpg',
        alt: 'A quiet sloping alley in Bukchon, with a brick wall covered in red roses on the left and traditional tiled-roof hanok houses on the right',
        caption: 'Bukchon: tiled roofs, steep lanes, and the photo everyone wants.',
        href: 'https://commons.wikimedia.org/wiki/File:Flowery_alley_lined_with_hanok_houses_and_red_rosebush_in_Bukchon_Hanok_Village_Seoul.jpg',
        credit: { author: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: '북촌 (Bukchon, "the north village") is the one on every postcard. Tiled roofs step down a hill between two palaces. It is beautiful, and it is also where people actually live.',
      },
      {
        type: 'p',
        text: 'That is why the busiest lane is open to visitors only from **10:00 to 17:00**, with a ₩100,000 fine outside those hours. Go early, keep your voice down, and do not block the lane for photos.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: '2. Ikseon-dong: the cute one' },
      {
        type: 'img',
        src: 'ikseon-dong-alley.jpg',
        alt: 'A narrow alley in Ikseon-dong lined with small shops and cafés in old low buildings',
        caption: 'Ikseon-dong: tiny alleys, tiny cafés.',
        href: 'https://commons.wikimedia.org/wiki/File:Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_1.jpg',
        credit: { author: 'S h y numis', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: "익선동 (Ikseon-dong) is a block of small hanok from the 1920s. The same developer, 정세권 (Jeong Se-gwon), is credited with Bukchon's hanok as well.",
      },
      {
        type: 'p',
        text: 'A redevelopment plan fell through, so owners rented the old houses to cafés and small restaurants. A few years later it was one of Seoul\'s trendiest lanes. It is probably the most popular hanok spot right now, so expect a crowd.',
      },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: '3. Insadong: the artsy one' },
      {
        type: 'img',
        src: 'insadong-street.jpg',
        alt: 'A paved street in Insadong with tiled-roof restaurant fronts, vertical signs and people walking',
        caption: 'Insadong: signs, tea and souvenirs. Not all hanok, all charm.',
        href: 'https://commons.wikimedia.org/wiki/File:Seoul-Insadong-Street-01.jpg',
        credit: { author: 'travelmate2021', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
      },
      {
        type: 'p',
        text: '인사동 (Insadong) is a street of galleries, tea houses and craft shops. Honestly, it is not mostly hanok houses. But it feels old Seoul, and it is the easiest place to buy a gift.',
      },
      { type: 'space' },
      { type: 'h', icon: 'door', text: '4. Namsangol: the one you can walk into' },
      {
        type: 'img',
        src: 'namsangol-inside.jpg',
        alt: 'Inside a hanok at Namsangol Hanok Village: wooden cabinets and a lantern along a white wall, a folding screen on the right and a paper-covered floor',
        caption: 'Inside a Namsangol hanok: a furnished room, open to visitors.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%98%A5%EC%9D%B8%EB%8F%99%EC%9C%A4%EC%94%A8%EA%B0%80%EC%98%A5_%EC%82%AC%EC%A7%84_(2).jpg',
        credit: { author: '록콜롤룸', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: "The [남산골한옥마을](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EC%82%B0%EA%B3%A8%ED%95%9C%EC%98%A5%EB%A7%88%EC%9D%84) (Namsangol Hanok Village) is a garden with five old hanok. They were moved here from around Seoul, and the village opened in 1998. Nobody lives here, and entry is free.",
      },
      {
        type: 'p',
        text: "And this is the one place on my list where you can go **deep inside a hanok**. In Bukchon you only see the outside, because people live there. Here you can step into the houses and look around the rooms, which are shown furnished the way their owners lived.",
      },
      {
        type: 'p',
        text: "Each house has its own story. One belonged to a military officer, one to a master carpenter, and one was a family shrine house.",
      },
      {
        type: 'p',
        text: 'A small warning: some houses have steps at the entrance, so it is not easy with a wheelchair or a pushchair.',
      },
      {
        type: 'p',
        text: "There is even a time capsule, buried in 1994. It is meant to be opened in the year 2394.",
      },
      {
        type: 'p',
        text: "The village is closed on Mondays, but opening days and hours can change, so check the official site (hanokmaeul.co.kr) before you go.",
      },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'So, which one are you?' },
      {
        type: 'table',
        head: ['If you like…', 'Go to'],
        rows: [
          ['The famous photo', 'Bukchon'],
          ['Cute cafés and alleys', 'Ikseon-dong'],
          ['Tea, art and gifts', 'Insadong'],
          ['Going inside a hanok, for free', 'Namsangol'],
        ],
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hanok-villages',
        text: '🗺️ Our Hanok Villages walk connects Bukchon, Ikseon-dong and Insadong in one day.',
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Bukchon in the morning, Ikseon-dong for a coffee, and Namsangol when you want to step inside a hanok for real.",
      },
      {
        type: 'p',
        text: "Which one are you? Tell me on the Contact page.",
      },
    ],
  },
  {
    id: 'why-young-koreans-love-pansori',
    title: 'Why is a centuries-old song style suddenly cool?',
    description:
      'Pansori is old Korean storytelling in song, and the crowd is meant to shout. Why young people love it now, the tiger song everyone hummed, and where to see it live.',
    teaser: 'Plus the tiger song everyone hummed.',
    icon: 'drum',
    date: '2026-10-23',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Pansori', 'Gugak', 'Leenalchi', 'KoreanMusic', 'KoreaTrends'],
    body: [
      {
        type: 'p',
        text: "A man hits a drum. A woman sings for hours, playing every character in the story. And the audience keeps yelling at her, on purpose.",
      },
      {
        type: 'p',
        text: 'That is **판소리** (pansori), and the yelling is part of the deal. When the singer nails a line, you shout **얼쑤!** (eolssu!), which means roughly "yes, go on!". The shouts have a name, **추임새** (chuimsae).',
      },
      {
        type: 'p',
        text: "I like a concert where shouting is part of the show.",
      },
      {
        type: 'img',
        src: 'pansori-unhyeongung.jpg',
        alt: 'A pansori performance on an outdoor stage: a singer in a pink and yellow hanbok stands, while a drummer in white sits cross-legged with a barrel drum',
        caption: 'One singer, one drummer: a pansori show at Unhyeongung, Seoul, 2013.',
        href: 'https://commons.wikimedia.org/wiki/File:Pansori_performance_in_Unhyeon_Palace_1.jpg',
        credit: { author: 'Wikimedia Commons contributor', license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/' },
      },
      {
        type: 'p',
        text: 'The singer is the [소리꾼](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EC%86%8C%EB%A6%AC%EA%BE%BC) (sorikkun) and the drummer is the [고수](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EA%B3%A0%EC%88%98) (gosu). The drummer is no sidekick. He shouts back too.',
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "For a long time it felt like school-trip music.",
      },
      { type: 'space' },
      { type: 'h', icon: 'tiger_face', text: 'Then a tiger showed up' },
      {
        type: 'p',
        text: 'A band called [이날치](https://www.google.com/search?tbm=isch&q=%EC%9D%B4%EB%82%A0%EC%B9%98%20%EB%B0%B4%EB%93%9C) (Leenalchi) took a scene from the epic [수궁가](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EC%88%98%EA%B6%81%EA%B0%80) (Sugungga), the one about a tiger, and put a dance beat under it. The song is [범 내려온다](https://youtu.be/SmTRaSg2fTQ) (beom naeryeoonda), "the tiger comes down". The link is the stage video with a dance company that took off.',
      },
      {
        type: 'p',
        text: 'Suddenly everyone was quoting it. There was even a meme, **1일 1범** (il-il beom), "one tiger a day", like a daily vitamin.',
      },
      {
        type: 'p',
        text: "Reports say the tourism board videos using it were watched hundreds of millions of times across platforms. That's a lot for a song about a tiger, from a very old epic.",
      },
      { type: 'space' },
      { type: 'h', icon: 'microphone', text: 'Song So-hee, the plot twist' },
      {
        type: 'p',
        text: 'One small detail first. [송소희](https://www.google.com/search?tbm=isch&q=%EC%86%A1%EC%86%8C%ED%9D%AC) (Song So-hee) is a folk singer, **경기민요** (Gyeonggi minyo), not a pansori singer. They are two kinds of traditional Korean singing, like cousins.',
      },
      {
        type: 'p',
        text: 'She was the child star everyone called **국악소녀** (gugak-sonyeo), "the traditional music girl". She grew up. Reports say she now plays big festival stages and writes rock songs that keep her folk voice.',
      },
      { type: 'h', icon: 'musical_note', text: 'Hear her' },
      {
        type: 'video',
        id: 'Zbo7UY8dxh8',
        title: 'Song So-hee, Not a Dream (live)',
        caption: 'Not a Dream, live. A clip of this song reportedly passed 13 million views before it was even released; it came out properly in March 2025. Video: Song So-hee on YouTube.',
      },
      {
        type: 'list',
        items: [
          '[함바칼레](https://youtu.be/YENUe7tTa9k) (Hamba Kahle): the title song of her EP Re:5, which she performed at a big indoor festival this year.',
          '[설화](https://youtu.be/2Cvdk4DzjI0) (seolhwa): her fresh take on the folk song Miryang Arirang, from 2019.',
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'Why does it work?' },
      {
        type: 'p',
        text: "My guesses, no science:",
      },
      {
        type: 'list',
        items: [
          '**It sounds like nothing on your playlist.** The voice bends, cracks and growls. Autotune cannot do that.',
          '**Pop is crowded.** A real pansori in a sea of idol songs stands out like a hanbok in a nightclub.',
          '**The memes made it safe.** Someone called it **조선의 힙스터** (Joseon-ui hipseuteo), the "Joseon hipster". Once it is a joke, it is allowed to be cool.',
        ],
      },
      {
        type: 'p',
        text: 'Some fans of the old style roll their eyes at three-minute remixes. Fair. But think of the remix as the trailer, and the live show as the movie.',
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'Catch it live' },
      {
        type: 'list',
        items: [
          'The [국립국악원](https://www.google.com/search?tbm=isch&q=%EA%B5%AD%EB%A6%BD%EA%B5%AD%EC%95%85%EC%9B%90) (Gungnip Gugagwon, National Gugak Center) in Seoul puts on traditional shows. A news report says foreigners were about a third of the audience at its Saturday shows in July, so you will not be the only one.',
          'One travel guide says state-run theatres close online booking at 6 pm the day before. We could not confirm it, so check the official site.',
          'Bring your **얼쑤** (eolssu). If the show invites you to shout, shout.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Start with the tiger song, then go hear the drum live.",
      },
      {
        type: 'p',
        text: "If you hummed **범 내려온다** (beom naeryeoonda) while reading this, tell me on the Contact page.",
      },
    ],
  },
  {
    id: 'palace-dates-and-museum-shops',
    title: 'The hottest date spot in Seoul is 600 years old',
    description:
      'Koreans in their 20s and 30s are swapping trendy cafés for palaces and museums: palace staycations, cute museum goods and a royal tea room you win by lottery. Why, and how to join in.',
    teaser: 'Why Koreans now go on dates in palaces.',
    icon: 'red_paper_lantern',
    date: '2026-10-23',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Gyeongbokgung', 'Museum', 'Souvenirs', 'SeoulPalaces', 'KoreaTrends'],
    body: [
      {
        type: 'p',
        text: "Which is the better date spot in Seoul right now: a trendy café in Seongsu, or a palace finished in 1395?",
      },
      {
        type: 'p',
        text: "More and more Koreans in their 20s and 30s pick the palace. The word going around is [궁캉스](https://www.google.com/search?tbm=isch&q=%EA%B6%81%EC%BA%89%EC%8A%A4) (gungkangseu): 궁 (palace) plus 바캉스 (vacance, as in holiday).",
      },
      {
        type: 'img',
        src: 'gyeongbokgung-geunjeongjeon.jpg',
        alt: 'Geunjeongjeon, the throne hall of Gyeongbokgung palace, seen across its stone courtyard',
        caption: 'Geunjeongjeon, the throne hall at Gyeongbokgung.',
        href: 'https://commons.wikimedia.org/wiki/File:Gyeongbokgung(palace)_Geunjeongjeon(hall).jpg',
        credit: { author: 'Brady Bellini', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: "Why the palace?" },
      {
        type: 'p',
        text: "Nobody knows for sure, but here is what I think.",
      },
      {
        type: 'list',
        items: [
          '**Quiet.** After a month of queueing for 버터떡 (beoteo-tteok), a palace courtyard feels like a deep breath.',
          '**Cheap.** A palace ticket costs a few thousand won, and visitors in hanbok get in free.',
          '**Pretty without trying.** Stone, tiled roofs, a mountain behind them. The photos take themselves.',
          '**It is having a moment.** Reports say Korea\'s national museums passed 10 million visitors in a year for the first time, and Gyeongbokgung drew a record of about 6.9 million in 2025.',
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Not quite like Europe' },
      {
        type: 'p',
        text: 'In a lot of Europe, a palace is a school trip. You go once, follow an audio guide, take your photo and leave.',
      },
      {
        type: 'p',
        text: 'In Seoul the palace sits in the middle of a working city, and plenty of visitors dress up in hanbok to stroll around in it. It feels less like a monument and more like a very old park where people hang out.',
      },
      {
        type: 'p',
        text: 'Museums too. The shop in a European museum sells postcards. Here, it sells a tiny Buddha that keeps selling out.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'teddy_bear', text: '뮷즈 (myut-jeu): souvenirs with a story' },
      {
        type: 'p',
        text: '[뮷즈](https://www.google.com/search?tbm=isch&q=%EB%AE%B7%EC%A6%88) (myut-jeu) is the National Museum of Korea\'s goods line, a mash-up of museum and goods: things shaped like the museum\'s treasures.',
      },
      {
        type: 'img',
        src: 'pensive-bodhisattva.jpg',
        alt: 'The gilt-bronze Pensive Bodhisattva, a slim seated figure with one leg crossed and a hand raised to the cheek',
        caption: 'A 반가사유상 (banga-sayusang, the Pensive Bodhisattva) from the museum, the kind of treasure the miniatures copy.',
        href: 'https://commons.wikimedia.org/wiki/File:Pensive_Bodhisattva_01.jpg',
        credit: { author: '국립중앙박물관 (National Museum of Korea)', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      {
        type: 'p',
        text: 'The star is a tiny [반가사유상](https://www.google.com/search?tbm=isch&q=%EB%B0%98%EA%B0%80%EC%82%AC%EC%9C%A0%EC%83%81%20%EB%AF%B8%EB%8B%88%EC%96%B4%EC%B2%98) (banga-sayusang) figure. More than 60,000 have sold in total, and it kept selling out after **BTS\'s RM** was reported to own one.',
      },
      {
        type: 'p',
        text: "The numbers are big. Museum goods took in about 21.8 billion won in the first half of 2026 alone, nearly double the same stretch last year. The shoppers used to be mostly middle-aged. Now they are in their 20s and 30s.",
      },
      {
        type: 'p',
        text: 'Some reports tie part of the boom to the **K-Pop Demon Hunters** craze, which sent fans looking for the real museum pieces.',
      },
      { type: 'space' },
      { type: 'h', icon: 'teacup_without_handle', text: 'The palace tea room' },
      {
        type: 'p',
        text: 'The hardest ticket might be [경복궁 생과방](https://www.google.com/search?tbm=isch&q=%EA%B2%BD%EB%B3%B5%EA%B6%81%20%EC%83%9D%EA%B3%BC%EB%B0%A9) (Gyeongbokgung Saenggwabang), a seasonal royal tea room where you eat the kind of sweets served at court.',
      },
      {
        type: 'p',
        text: "There's no open-run here. It runs on a **lottery** through Ticketlink: you enter, and winners pick a date. Sessions are small, around 34 guests per slot according to blogs, and it comes in seasons, so check the dates before you plan.",
      },
      { type: 'p', text: "So you need some luck to get in." },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hanok-villages',
        text: '🗺️ Our Hanok Villages walk starts at Gyeongbokgung and runs through the old palace quarter.',
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'How to do it' },
      {
        type: 'list',
        items: [
          'Gyeongbokgung is closed on **Tuesdays**. Plan around it.',
          'Rent a hanbok around Anguk. Wearers get into the royal palaces free.',
          'Check the 생과방 (saenggwabang) dates on Ticketlink before you fly, and enter the lottery early.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "I think it makes sense. After years of going from one hot spot to the next, a calm, cheap place that is 600 years old feels new.",
      },
      {
        type: 'p',
        text: "Palace or café, where would you take a date? Tell me on the Contact page.",
      },
    ],
  },
  {
    id: 'korea-falls-back-in-love-with-pens',
    title: 'Why Korea is falling back in love with pens',
    description:
      'Copying books by hand, decorating diaries and shoes, writing real letters: the analog hobbies that Korea cannot stop talking about, and how to try them on your trip.',
    teaser: 'What is bringing people back to the pen?',
    icon: 'pen',
    date: '2026-10-23',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Pilsa', 'Dakku', 'Stationery', 'Seongsu', 'KoreaTrends', 'Analog'],
    body: [
      {
        type: 'p',
        text: "In some Seoul cafés you'll see a table of friends and nobody is on their phone. They're bent over notebooks, copying sentences out of books with pens that cost more than their coffee.",
      },
      {
        type: 'p',
        text: "This is [필사](https://www.google.com/search?tbm=isch&q=%ED%95%84%EC%82%AC) (pilsa), which simply means \"copying by hand\".",
      },
      { type: 'space' },
      { type: 'h', icon: 'books', text: 'Pilsa: slow reading, on purpose' },
      {
        type: 'p',
        text: "The idea is simple. Take a book you like and write it out by hand, slowly, word by word.",
      },
      {
        type: 'p',
        text: "Pilsa books and notebooks have reportedly sold several times over within a single year. It's a bit like meditation for people who can't sit still. The sentence goes through your hand and not only your eyes, so it stays with you.",
      },
      {
        type: 'p',
        text: "It's a little funny that people then photograph their notebooks for Instagram. There's even a hashtag, #필사스타그램 (pilsa-stagram). I still like it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'ribbon', text: '다꾸 (dakku) and 신꾸 (sinkku): decorate everything' },
      {
        type: 'p',
        text: '[다꾸](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EA%BE%B8) (dakku) is short for 다이어리 꾸미기 (daieori kkumigi), decorating your diary. Stickers, washi tape, tiny clippings, a page that ends up looking like a collage.',
      },
      {
        type: 'p',
        text: 'Then the habit escaped the notebook. Korean news calls it [별다꾸](https://www.google.com/search?tbm=isch&q=%EB%B3%84%EB%8B%A4%EA%BE%B8) (byeol-dakku), "decorating everything": phones, tumblers, bags, and shoes.',
      },
      {
        type: 'p',
        text: "Shoes even have their own word, [신꾸](https://www.google.com/search?tbm=isch&q=%EC%8B%A0%EA%BE%B8) (sinkku), from 신발 꾸미기 (sinbal kkumigi). Earlier this year jelly shoes brought it back in a big way, with charms and pins in every hole. One fashion app reported jelly-shoe sales up more than forty times over a year, and Dongdaemun market became the place to decorate them on the spot.",
      },
      {
        type: 'p',
        text: "To be honest, \"analog\" is a bit of a stretch here. Half of this hobby is shopping, and for some people buying the stickers is the hobby.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'love_letter', text: 'The handwritten letter is back' },
      {
        type: 'p',
        text: "This is my favourite part. The [손편지](https://www.google.com/search?tbm=isch&q=%EC%86%90%ED%8E%B8%EC%A7%80) (sonpyeonji), the handwritten letter, is having a quiet comeback.",
      },
      {
        type: 'p',
        text: 'Korea has "slow mailboxes", [느린 우체통](https://www.google.com/search?tbm=isch&q=%EB%8A%90%EB%A6%B0%20%EC%9A%B0%EC%B2%B4%ED%86%B5) (neurin ucheton). You write a letter to yourself or someone you love, and it arrives up to a year later. A Seoul news report from January says the experience at the letter museum in Dobong (편지문학관, pyeonji-munhakgwan) is popular.',
      },
      {
        type: 'p',
        text: "A text takes two seconds and gets lost in the chat. A letter takes ten minutes, and you keep it in a drawer.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seongsu-dong',
        text: '🗺️ Want to browse stationery? Our Seongsu walk passes Point of View, a three-floor shop of stationery and objects.',
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'Try it on your trip' },
      {
        type: 'list',
        items: [
          'Copy one line from the book you brought into a small notebook. Add the date. That is pilsa, you are officially in.',
          'Buy a few stickers or a charm and decorate something small. A luggage tag is a nice start.',
          'Write a letter to yourself in a slow mailbox and forget about it for a year. Future you will be thrilled.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "I think the pen is only the excuse. What people really want is ten quiet minutes for themselves, offline and cheap.",
      },
      {
        type: 'p',
        text: "If you try pilsa on your trip, tell me about it on the Contact page.",
      },
    ],
  },
  {
    id: 'is-the-long-line-worth-it',
    title: 'Is the long line really worth it?',
    description:
      'Korea loves a queue: the dessert café, the bakery, the noodle shop with 90 people outside. When is the wait worth it, and how many minutes is too many?',
    teaser: 'How long would you wait for a dessert?',
    icon: 'hourglass_not_done',
    date: '2026-10-23',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Waiting', 'OpenRun', 'Cafe', 'Bakery', 'SeoulFood', 'Dessert', 'KoreaTrends', 'Seongsu'],
    body: [
      {
        type: 'p',
        text: 'Walk through Seongsu or Hongdae on a Saturday and you will see it. A line curling around the corner, everybody on their phone, all waiting for one bakery.',
      },
      {
        type: 'p',
        text: 'Koreans even have a word for the sprint before opening time: **open-run** (오픈런, opeun-reon). People show up before the doors do.',
      },
      { type: 'p', text: 'So the question every visitor ends up asking: is it actually worth it?' },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'Why does everyone queue?' },
      {
        type: 'p',
        text: "A long line works as advertising. When sixty people are waiting, everyone thinks the place must be good.",
      },
      { type: 'p', text: "Then there is the photo. A cake you waited an hour for looks better on your feed, and somehow it even tastes better." },
      {
        type: 'p',
        text: 'And sometimes the shop really is great. That happens too. It is just less common than the line suggests.',
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'What is in the line right now' },
      {
        type: 'p',
        text: "Trends move fast here. One craze follows the next, and lately it is all chewy, crunchy, or both:",
      },
      {
        type: 'dishes',
        items: [
          { icon: 'cookie', text: '[두쫀쿠](https://www.google.com/search?tbm=isch&q=%EB%91%90%EC%AB%80%EC%BF%A0) (dujjonku), the Dubai chewy cookie that started the run.' },
          { icon: 'butter', text: '[버터떡](https://www.google.com/search?tbm=isch&q=%EC%83%81%ED%95%98%EC%9D%B4%20%EB%B2%84%ED%84%B0%EB%96%A1) (beoteo-tteok), the "Shanghai butter rice cake": chewy inside, crisp at the edges.' },
          { icon: 'baguette_bread', text: '[초코바게트](https://www.google.com/search?tbm=isch&q=%EC%B4%88%EC%BD%94%EB%B0%94%EA%B2%8C%ED%8A%B8) (choco baguette), a baguette with a deep, dark chocolate flavour.' },
          { icon: 'mango', text: '**양쯔깐루** (Yangzhi Ganlu), the Hong Kong style mango dessert with sago.' },
        ],
      },
      {
        type: 'img',
        src: 'mango-pomelo-sago.jpg',
        alt: 'A square bowl of mango pomelo sago: yellow mango pieces, pomelo and tiny sago pearls in a creamy mango base',
        caption: 'Mango pomelo sago, the Hong Kong dessert behind 양쯔깐루 (Yangzhi Ganlu).',
        href: 'https://commons.wikimedia.org/wiki/File:MangoPomeloSago_1.jpg',
        credit: { author: 'Thomas.Lu', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      },
      {
        type: 'p',
        text: 'Notice something? Every one of them is easy to photograph and easy to queue for. I do not think that is an accident.',
      },
      {
        type: 'p',
        text: "And the cycle is fast. Yakgwa, tanghulu, Dubai chocolate, 두쫀쿠 (dujjonku), now butter rice cake: a dessert craze in Korea can be over in a few months. Earlier this year, the hottest ones in Seongsu had weekend waits of several hours. By the time you read this, the line may have moved on to something else.",
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'Where the lines gather' },
      {
        type: 'p',
        text: 'Queues are not random. They pile up on a few streets, and once you know them you can plan around them.',
      },
      {
        type: 'list',
        items: [
          '[연무장길](https://www.google.com/search?tbm=isch&q=%EC%84%B1%EC%88%98%20%EC%97%B0%EB%AC%B4%EC%9E%A5%EA%B8%B8) (Yeonmujang-gil) in Seongsu. The main street of the old warehouse district, lined with pop-up spaces, bakeries and brunch spots. Weekends are the busiest, and some pop-ups hand out queue tickets or want a reservation on the day.',
          '[Hongdae](https://www.google.com/search?tbm=isch&q=%ED%99%8D%EB%8C%80) (홍대). Cafés, snack stalls and dessert shops all around the station. Lines tend to be longest on weekends, afternoon into evening.',
        ],
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seongsu-dong',
        text: '🗺️ Heading to Seongsu anyway? Our Seongsu Popup Street + Forest walk passes Yeonmujang-gil.',
      },
      { type: 'space' },
      { type: 'h', icon: 'stopwatch', text: 'How long is too long?' },
      { type: 'p', text: 'Here is my rule of thumb. Not science, just a starting point. Yours may differ.' },
      {
        type: 'table',
        head: ['Wait', 'Verdict'],
        rows: [
          ['Under 15 min', '😀 Just go'],
          ['15 to 30 min', '🙂 Fine, if it is the reason you came'],
          ['30 to 60 min', '😐 Only with time to spare and a real craving'],
          ['Over 1 hour', '🙅 Skip it, your day is worth more'],
        ],
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'croissant', text: 'Bakery' },
      {
        type: 'p',
        text: 'Bakeries are the easiest to judge, because you can see the tray. When the good stuff sells out by early afternoon, the line is telling you to come earlier or not at all.',
      },
      { type: 'h', icon: 'shortcake', text: 'Dessert café' },
      {
        type: 'p',
        text: 'This is where lines fool people most, and the trendy ones above are the perfect example. You are often paying for the hype and the photo. The dessert is usually fine, rarely life-changing.',
      },
      { type: 'p', text: 'Forty-five minutes for a good cake is hard to defend. A bad one even harder.' },
      { type: 'h', icon: 'steaming_bowl', text: 'Restaurant' },
      {
        type: 'p',
        text: 'Restaurants are different. A noodle shop with a lunch line of office workers is worth 20 or 30 minutes. The line usually moves faster than it looks, and the food is the whole point.',
      },
      { type: 'space' },
      { type: 'h', icon: 'mobile_phone', text: 'Queue smarter' },
      {
        type: 'list',
        items: [
          'Go on a weekday, before opening or in the quiet hour around 3 pm.',
          'Use a waiting app. Many popular places let you join the line from your phone and come back when your turn is close. **CatchTable Global** is the one to try as a visitor: travel guides say you can sign up with Google, Apple or an email address. **Tabling** is mostly built for locals and usually wants a Korean phone number.',
          'Do not wander too far. If your name is called and you are not there, you can lose your spot, so keep an eye on the app.',
          'Look for a **QR code** at the shop front. Some places put one by the door: scan it, join the waiting list online, then wander off and come back when your turn is close. It is the easiest trick of all, and it saves you from standing there. If it asks for a Korean phone number, look for a "no Korean number" option before you walk away.',
          'Ask the staff how long it will take. They know, and they usually tell you straight.',
          'Keep a plan B two doors down. Korean streets are full of good places with no line at all.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "For me, about 20 minutes is the limit for food, and maybe 40 for a bakery you really want. Longer than that, you spend too much of your trip standing in line.",
      },
      {
        type: 'p',
        text: "What is the longest you have waited for something in Korea, and was it worth it? Tell me on the Contact page.",
      },
    ],
  },
]

export const findPost = (id?: string) => posts.find((p) => p.id === id)

/** Neighbours in the newest-first list: `newer` is the post before it, `older` the one after. */
export function neighbours(id: string) {
  const i = posts.findIndex((p) => p.id === id)
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined }
}

/** Posts grouped by month, keeping the newest-first order. */
export function postsByMonth() {
  const groups: { month: string; posts: Post[] }[] = []
  for (const p of posts) {
    const month = p.date.slice(0, 7)
    const last = groups[groups.length - 1]
    if (last && last.month === month) last.posts.push(p)
    else groups.push({ month, posts: [p] })
  }
  return groups
}

export const blogUpdated = posts.reduce((a, p) => (a > p.updated ? a : p.updated), '2026-10-01')
