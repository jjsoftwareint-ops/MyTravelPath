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
    id: 'second-korea-trip-winter',
    title: 'Second trip to Korea in winter: 10-day itinerary',
    description:
      'Second trip to Korea in winter: a 10-day itinerary for Seoul and the sea at Gangneung, with train times, a day with sheep and the best day to land.',
    teaser: 'I changed my mind about Busan.',
    icon: 'snowflake',
    date: '2027-01-01',
    updated: '2027-01-01',
    keywords: ['KoreaItinerary', 'SecondTripToKorea', 'KoreaInWinter', '10DaysInKorea', 'Gangneung', 'Mukho', 'Haebangchon', 'Daegwallyeong', 'KoreaTravel'],
    body: [
      {
        type: 'photo',
        src: 'second-korea-trip-winter-plan.jpg',
        alt: 'Drawn plan of a second Korea trip in winter, one snowy picture for each of the 10 days: Seoul, Haebangchon, Changdeokgung, Gangneung, Mukho, Gyeongpo, Snow and sheep, back to Seoul, Greenhouse and river, Home',
      },
      {
        type: 'p',
        text: 'This is my plan for a second trip, and Busan is not in it. In [my plan for a first trip](https://koreatravelpath.com/blog/first-korea-trip-winter/) I wrote that I would keep Busan for the second one. I changed my mind, because I don\'t think Busan is the best option in winter.',
      },
      {
        type: 'p',
        text: 'I picked **Gangneung** (강릉) on the East Sea. The fast train from Seoul takes about two hours. From there you can go to a fishing town on one day and up into the snow on another, and sleep in the same bed every night.',
      },
      {
        type: 'table',
        head: ['Day', 'Daytime', 'Evening'],
        rows: [
          ['1', 'Land, bring the suitcase to the hotel', 'Skating in front of Seoul City Hall'],
          ['2', 'Sleep in, then a museum', '[Haebangchon](https://koreatravelpath.com/seoul/haebangchon-evening/)'],
          ['3', '[Changdeokgung and the Secret Garden](https://koreatravelpath.com/seoul/seoul-palaces/)', 'Changgyeonggung, then dinner in Ikseon-dong'],
          ['4', 'Train to [Gangneung](https://koreatravelpath.com/gangwon-do/gangneung/), Anmok Coffee Street', 'Raw fish at Gangneung Port'],
          ['5', '[Mukho](https://koreatravelpath.com/gangwon-do/donghae/): murals and lighthouse', 'Walkway over the sea, grilled fish'],
          ['6', 'Ojukheon, soft tofu, Gyeongpo Lake', 'Gyeongpo Beach'],
          ['7', '[Goblin fir forest and sheep farm](https://koreatravelpath.com/gangwon-do/winter-trekking/)', 'Jungang Market in Gangneung'],
          ['8', 'Last coffee by the sea, train to Seoul', 'Charcoal sauna near Sinchon'],
          ['9', 'Greenhouse in Magok', 'River bus and ramyeon'],
          ['10', 'Airport train', 'Fly home'],
        ],
      },
      {
        type: 'p',
        text: 'I left out N Seoul Tower and Myeong-dong, because I think you saw them the first time.',
      },
      { type: 'space' },
      { type: 'h', icon: 'bed', text: 'Before you book' },
      {
        type: 'p',
        text: 'Book the same hotel near **Seoul Station** (서울역) twice, for the first three nights and the last two. Ask if they can keep your big suitcase in between, because not every hotel does. Then you take only a small bag to Gangneung, for four nights near the station there.',
      },
      {
        type: 'p',
        text: 'I would land on a Friday: 8, 15 or 22 January 2027. Then every place is open on its day. {red:Changdeokgung, Changgyeonggung, the War Memorial, the Skyvalley in Mukho and the greenhouse in Magok are all closed on Mondays.} {red:From 6 to 9 February it is Seollal} (설날), the Lunar New Year. Many small restaurants close then, and train tickets sell out.',
      },
      {
        type: 'table',
        head: ['Day', 'From and to', 'About'],
        rows: [
          ['1, 10', 'Airport and Seoul Station, express train', '43 min from Terminal 1'],
          ['4', 'Seoul to Gangneung, KTX at 9:55', '2 hours'],
          ['5', 'Gangneung to Mukho, KTX at 9:36, back at 18:50', '35 min each way'],
          ['6', 'Taxis around Gyeongpo', '6 to 9 min each'],
          ['7', 'Gangneung to Jinbu, KTX at 10:14, back at 18:04', '20 min each way'],
          ['8', 'Gangneung to Seoul, KTX at 12:23', '2 hours 10 min'],
          ['9', 'Magok to Yeouido, river bus', '42 min'],
        ],
      },
      {
        type: 'p',
        text: 'These are the train times for the right weekdays at the start of January 2027. Trains on Saturday and Sunday are different, so check them again when you buy the tickets.',
      },
      { type: 'space' },
      { type: 'h', icon: 'ice_skate', text: 'Days 1 to 3: Seoul again' },
      {
        type: 'p',
        text: 'The rink in front of City Hall is open until 9 February 2027, and until 00:30 on a Friday night. I skated a lot as a kid, on used speed skates from my grandpa, and I fell down so many times. If you are too tired after the flight, just walk around the strawberry market next to the ice. How to get a ticket is in [my ice skating post](https://koreatravelpath.com/blog/2026-12-11-1729/).',
      },
      {
        type: 'p',
        text: 'The picture says Leeum Museum of Art for Day 2, but {red:Leeum has no exhibition until 2 March 2027}. Before that I would go to the **War Memorial of Korea** (전쟁기념관), which is a big history museum. Go there after lunch, because you should be in Haebangchon by about 16:30.',
      },
      {
        type: 'p',
        text: '**Haebangchon** (해방촌) is best from about an hour before sunset. You go up the **108 Stairs** (108계단), or take the small lift next to them. Dinner is under the glass roof of **Sinheung Market** (신흥시장). After that you see the city lights from the road above, and the walk ends at the lit city wall. It is 2.4 km on a steep hill, so wear shoes with grip. If there is ice, I would go to the National Museum of Korea instead, which is open late on Saturdays.',
      },
      {
        type: 'img',
        src: 'changdeokgung-secret-garden-snow.jpg',
        alt: 'A small square pavilion with green doors and red railings at Changdeokgung, snow on its tiled roof and bare trees behind it',
        caption: 'Seungjaejeong (승재정), a pavilion in the Secret Garden, with snow on its roof.',
        href: 'https://commons.wikimedia.org/wiki/File:Changdeokgung_Palace_Snow_11_(16076879592).jpg',
        credit: { author: 'Jeon Han / Korea.net', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'p',
        text: '**Changdeokgung** (창덕궁) gets the whole afternoon of Day 3. The main gate is under repair, so go in by Geumhomun, the gate just to its left. You can see the Secret Garden only on a guided tour, and it needs its own ticket as well as the palace ticket. Booking opens on [the Secret Garden page](https://ticket.khs.go.kr/reservation/02/02000005) six days before, at 10:00 Korean time. Look for an English tour around 14:30. The tour takes 70 minutes, and from the gate to the garden it is a 15-minute walk. {red:Nobody is let in late.}',
      },
      {
        type: 'p',
        text: 'A gate in the wall takes you to **Changgyeonggung** (창경궁), the palace next door. I took my wedding photos there. See the old glass greenhouse first, while it is light. The palace is open until 21:00, with the last entry at 20:00.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'water_wave', text: 'Days 4 to 6: the sea in winter' },
      {
        type: 'p',
        text: 'In Gangneung, leave your bag at the hotel and take a taxi to **Anmok Coffee Street** (안목 커피거리), about nine minutes. The cafés stand in a row along the beach. Find a seat at a window and look at the sea from there, because the wind outside is cold. Gangneung Port is at the end of the beach, and you can eat raw fish there.',
      },
      {
        type: 'photo',
        src: 'mukho-snow-sunrise.jpg',
        alt: 'Hundreds of small houses with snow on their roofs on a hill in Mukho, a white lighthouse at the top and the sun rising over the sea behind it',
        caption: 'Mukho on a snowy morning. Photo: Korea Tourism Organization, KOGL Type 1.',
      },
      {
        type: 'p',
        text: 'On Day 5 you walk up this hill. **Mukho** (묵호) is a fishing town, and the people who live here painted their life on the walls of the lanes, **Nongol-gil** (논골담길). In the paintings you see squid, rubber boots and a grandfather carrying fish on his back.',
      },
      {
        type: 'p',
        text: 'The white lighthouse is at the top. Next to it is the **Skyvalley** (도째비골 스카이밸리), a walkway with a glass floor, with the last ticket at 16:30. Then go down to the **Haerang** (해랑) walkway over the water, which is open until 21:00. {red:It closes in bad weather.} The lanes are steep, so after fresh snow I would go to **Cheongok Cave** (천곡동굴) instead. It is in Donghae, the city Mukho belongs to. If you are finished early, there is also a KTX back at 17:15.',
      },
      {
        type: 'p',
        text: 'Day 6 is the slow one. Start at **Ojukheon** (오죽헌), a house with black bamboo around it. The woman on the 50,000 won note, Shin Saimdang, lived there. Lunch is soft tofu in **Chodang** (초당), and then you walk along Gyeongpo Lake to the beach.',
      },
      { type: 'space' },
      { type: 'h', icon: 'ewe', text: 'Day 7: a fir forest and sheep' },
      {
        type: 'p',
        text: 'In the morning you go to the fir forest at **Woljeongsa** (월정사), a temple. It is in the drama Goblin, and I had the songs of that drama stuck in my head. The other places are in [my Goblin post](https://koreatravelpath.com/blog/2026-12-09-1607/).',
      },
      {
        type: 'photo',
        src: 'sheep-farm-feeding-own.jpg',
        alt: 'A man in a blue jacket feeding hay from a wicker basket to a white sheep over a wooden fence, with families and more sheep behind',
      },
      {
        type: 'p',
        text: 'This is the **Daegwallyeong sheep farm** (대관령양떼목장). There was no snow when I went, but the hills are high and they are often white in winter. A snowy mountain is always pretty. The sheep are mostly in the barn in the cold months, and you can feed them hay there.',
      },
      {
        type: 'list',
        items: [
          '**10:14** KTX to **Jinbu** (진부), then a taxi to the forest, 16 minutes. Walk to the temple, about 1 km.',
          '**12:05** bus 226 back to Jinbu, 20 minutes. Eat something quick.',
          '**13:00** bus 240 to **Hoenggye** (횡계), 20 minutes, then bus 440 at **13:30** to the farm, 10 minutes. The last ticket is at 16:00.',
          '**16:15** bus 440 to Hoenggye, then bus 420 at **16:35** to Jinbu, and a short taxi to the station.',
          '**18:04** KTX to Gangneung.',
        ],
      },
      {
        type: 'p',
        text: '{red:There is no train back to Gangneung between 13:56 and 18:04.} Bus times can change, so ask at your hotel the day before. If this is too many buses for you, leave out the forest and take a taxi from Jinbu Station straight to the farm, about half an hour. Take a taxi back too, and you can catch the 13:56 train.',
      },
      { type: 'space' },
      { type: 'h', icon: 'ferry', text: 'Days 8 and 9: sauna, then the river' },
      {
        type: 'p',
        text: 'You are back in Seoul at 14:33 and the big suitcase is waiting. In the evening I would go to **Forest Herbal Land** (숲속한방랜드), the charcoal sauna near Sinchon. It was in the first plan too. I often go to a sauna in winter when my body feels stiff, so I put it in again. The hot rooms are open until 21:00. [This is what it looks like inside](https://koreatravelpath.com/blog/korean-sauna-stone-oven-for-humans/).',
      },
      {
        type: 'p',
        text: 'On Day 9 sleep in, and go to the big greenhouse of **Seoul Botanic Park** (서울식물원) in Magok. The last entry is at 16:00. From there it is about 1 km on foot to the pier, and you take the **Han River Bus** (한강버스), a boat, to Yeouido around sunset.',
      },
      {
        type: 'p',
        text: '{red:The boat stops in bad weather, and from January the piers close one after another for building work.} Look at [hgbus.co.kr](https://www.hgbus.co.kr) that morning. If it does not run, take the subway to Yeouido.',
      },
      {
        type: 'p',
        text: 'I know Yeouido from winter mornings. I often ate [odeng](https://koreatravelpath.com/blog/2026-12-03-1740/) (오뎅), fish cake on a stick, at a stall there on my way to work, and took the hot broth with me in a paper cup. For your last evening I would get ramyeon at a convenience store by the river, with an egg in it.',
      },
    ],
  },
  {
    id: 'heyri-retro-museum',
    title: 'A 1970s Korean street in a Heyri museum, with my parents',
    description:
      'A 1970s Korean street inside a museum in Heyri, Paju: the hair salon, coffee house and classroom my parents remembered, with tickets, hours and bus.',
    teaser: 'My parents stopped at every shop.',
    icon: 'houses',
    date: '2026-12-30',
    updated: '2026-12-30',
    keywords: ['HeyriArtVillage', 'Paju', 'RetroKorea', '1970sKorea', 'KoreanMuseum', 'DayTripFromSeoul', 'KoreaWithParents', 'KoreaTravel'],
    body: [
      {
        type: 'photo',
        src: 'heyri-museum-village-own.jpg',
        alt: 'Looking down on the tiled and rusty tin roofs of an old Korean village built inside a museum, baskets of red chillies drying on top, a market stall below and a painted village on the wall behind',
      },
      {
        type: 'p',
        text: 'My mom pointed at the red chillies on the tin roof and said her mother dried them the same way.',
      },
      {
        type: 'p',
        text: 'All of this is indoors. It is the **Museum of Korean Modern and Contemporary History** (한국근현대사박물관) in **Heyri Art Village** (헤이리예술마을) in Paju, north of Seoul. The basement is built like a town from the 1960s and 70s, with shops, lanes and houses. I went with my parents, who grew up in those years.',
      },
      {
        type: 'photo',
        src: 'heyri-museum-lane-own.jpg',
        alt: 'A narrow lane with wooden steps going up between old houses, a red and white cigarette sign on the left and a big red post box on the right',
      },
      {
        type: 'p',
        text: 'The red sign in this lane says **dambae** (담배), cigarettes. The small white one behind it is for a **daeseoso** (대서소), an office where someone wrote your official papers for you.',
      },
      {
        type: 'p',
        text: 'My parents stopped at every shop and talked. Their old days came back to them, and some of mine came back to me.',
      },
      { type: 'space' },
      { type: 'h', icon: 'scissors', text: 'The hair salon and the coffee house' },
      {
        type: 'photo',
        src: 'heyri-museum-hair-salon-own.jpg',
        alt: 'A pink 1970s hair salon with mannequins: a hairdresser in a flowered apron, a customer at the mirror and another under a big red hair dryer, with old hairstyle posters on the wall',
      },
      {
        type: 'p',
        text: 'My mom stayed longest at the hair salon. She said the perm had to be very curly so it would last for months, and all the mothers on her street came home with the same hair. The red helmet on the right is the dryer.',
      },
      {
        type: 'photo',
        src: 'heyri-museum-dabang-own.jpg',
        alt: 'An old Korean coffee house with a record player and a green telephone on the counter, a woman in red behind it and two old men playing a board game by the window',
      },
      {
        type: 'p',
        text: 'My dad was already humming before I saw where the music came from. This is a **dabang** (다방), an old coffee house, and they play **Assi** (아씨), the song of a TV drama from 1970. People also came to a dabang for a **seon** (선), a first meeting with someone your family had picked for you to marry.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'house_with_garden', text: 'The candy man, and a room like my grandma\'s' },
      {
        type: 'photo',
        src: 'heyri-museum-yeot-seller-own.jpg',
        alt: 'A mannequin of a candy seller holding big scissors over a wooden tray of pale yellow candy, a boy with a metal bowl looking up at him, old pots and shoes in the cart below',
      },
      {
        type: 'p',
        text: 'The man with the big scissors sells **yeot** (엿), a chewy candy made from grain. Children didn\'t need money. They brought him empty bottles, worn-out shoes or broken pots, and he gave them yeot. My dad said he once brought a pot that was still good. He got his candy, but his mother was angry when she found out.',
      },
      {
        type: 'photo',
        src: 'heyri-museum-grandparents-room-own.jpg',
        alt: 'A room with a yellow floor and a black wardrobe inlaid with mother-of-pearl; a grandfather with a newspaper, a baby in a blue walker and a grandmother holding a red silk skirt',
      },
      {
        type: 'p',
        text: 'When I was a baby I lived in my grandma\'s hanok, and I still remember lying with my back flat on [the warm floor](https://koreatravelpath.com/blog/2026-12-06-1912/). The black wardrobe is a **jagaejang** (자개장). The shiny birds and flowers on it are cut from seashell.',
      },
      { type: 'space' },
      { type: 'h', icon: 'pen', text: 'Upstairs is the school' },
      {
        type: 'photo',
        src: 'heyri-museum-stationery-shop-own.jpg',
        alt: 'A crowded old stationery shop with two mannequin boys looking at notebooks, toys, marbles, teddy bears and red helmets on the shelves',
      },
      {
        type: 'p',
        text: 'Almost every primary school had a **munbanggu** (문방구) near the gate, a shop with pencils, toys and cheap sweets. I know shops like this from my own childhood too. I used to go in with a few coins and take forever to choose.',
      },
      {
        type: 'photo',
        src: 'heyri-museum-classroom-own.jpg',
        alt: 'An old classroom with a song written on the blackboard, mannequin children raising their hands, black rubber shoes on a rack and metal lunch boxes stacked on a stove',
      },
      {
        type: 'p',
        text: 'In the classroom, look at the metal lunch boxes on the stove. In winter the children put their **dosirak** (도시락) there to warm up. My mom said the rice in the bottom box always burned, so everyone wanted a place in the middle.',
      },
      {
        type: 'p',
        text: 'On the way home my parents were still telling each other these stories. Some of them I had never heard before.',
      },
      { type: 'space' },
      { type: 'h', icon: 'ticket', text: 'Tickets, hours and the bus' },
      {
        type: 'p',
        text: 'The museum is open from **10:00 to 18:00**. {red:It is closed on Mondays}, except when the Monday is a public holiday. It stays open on New Year\'s Day and over **Seollal** (설날). A ticket is **₩8,000**, or ₩6,000 for children from 3 years old to the end of primary school. Go in by 16:00 at the latest, so you have time to see all the floors.',
      },
      {
        type: 'p',
        text: 'The lanes are narrow and there are a lot of steps, so go slowly if your parents are with you. You can take photos without a flash or a tripod, but you can\'t bring food or drinks in.',
      },
      {
        type: 'p',
        text: 'From **Hongik University Station** (홍대입구역), exit 1, bus **2200** takes about 45 to 50 minutes to Heyri. Get off at **Heyri gate 1** (헤이리1번게이트) and walk through the village to gate 4. The museum is right there.',
      },
      { type: 'route', cityId: 'gyeonggi-do', pathId: 'paju', text: 'Heyri is a stop on my Paju map' },
    ],
  },
  {
    id: 'first-korea-trip-winter',
    title: 'First trip to Korea in winter: a 10-day itinerary',
    description:
      'First trip to Korea in winter: a 10-day itinerary with one hotel in Seoul, two day trips by subway, a charcoal sauna and the best day to land.',
    teaser: 'I left Busan out on purpose.',
    icon: 'airplane',
    date: '2026-12-28',
    updated: '2026-12-28',
    keywords: ['KoreaItinerary', 'FirstTimeInKorea', 'KoreaInWinter', '10DaysInKorea', 'Seoul', 'Suwon', 'Incheon', 'Jjimjilbang', 'KoreaTravel'],
    body: [
      {
        type: 'photo',
        src: 'first-korea-trip-winter-plan.jpg',
        alt: 'Drawn plan of a first Korea trip in winter, one snowy picture for each of the 10 days: Myeong-dong, Royal Palaces, Hanok Villages, Gangnam, Suwon Fortress, Museum and Naksan, Incheon, Seongsu-dong and Euljiro, Sauna and Hongdae, Home',
      },
      {
        type: 'p',
        text: 'If a friend came to Korea for the first time, in winter, for 10 days, I would give them this plan. I want you to enjoy Korea a little more slowly, instead of jumping from place to place.',
      },
      {
        type: 'p',
        text: 'You stay in the same hotel in **Seoul** (서울) for the whole trip, so you unpack your big suitcase only once. On two of the days you take the subway to **Suwon** (수원) and **Incheon** (인천), about an hour each way, and come back to Seoul in the evening. I would keep Busan for the second trip, because on a first one you would lose too much time on trains.',
      },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'The 10 days' },
      {
        type: 'table',
        head: ['Day', 'Daytime', 'Evening'],
        rows: [
          ['1', 'Land, bring the suitcase to the hotel', '[Seoullo 7017 and Myeong-dong](https://koreatravelpath.com/seoul/seoul-station-myeongdong/)'],
          ['2', '[Gyeongbokgung palace](https://koreatravelpath.com/seoul/seoul-palaces/)', 'Deoksugung palace with its lights on'],
          ['3', '[Bukchon hanok lanes](https://koreatravelpath.com/seoul/hanok-villages/)', 'Dinner in Ikseon-dong, then Insadong'],
          ['4', 'Bongeunsa temple, Starfield Library, K-Star Road', '[Back streets of Gangnam](https://koreatravelpath.com/seoul/gangnam-night-streets/)'],
          ['5', '[Suwon and its fortress](https://koreatravelpath.com/gyeonggi-do/hwaseong/)', 'The wall at dusk, then fried chicken'],
          ['6', '[National Museum of Korea](https://koreatravelpath.com/seoul/indoors-trip/)', '[Naksan Park and the city wall](https://koreatravelpath.com/seoul/naksan-cheonggyecheon/)'],
          ['7', '[Incheon China Town](https://koreatravelpath.com/incheon/china-town/)', '[Sunset at Wolmido](https://koreatravelpath.com/incheon/wolmido-sunset/)'],
          ['8', '[Seoul Forest and Seongsu-dong](https://koreatravelpath.com/seoul/seongsu-dong/)', '[Neon lanes of Euljiro](https://koreatravelpath.com/seoul/euljiro-after-dark/)'],
          ['9', 'Charcoal sauna near Sinchon', '[Music in Hongdae](https://koreatravelpath.com/seoul/hongdae-hot-places/)'],
          ['10', 'Airport train', 'Fly home'],
        ],
      },
      {
        type: 'p',
        text: 'The links open each walk with its map. I would land on a Friday, because then every place is open on its day. {red:Gyeongbokgung is closed on Tuesdays. Deoksugung and the Wolmi Sea Train in Incheon are closed on Mondays. The lighting shops in Euljiro are closed on Sundays.}',
      },
      { type: 'space' },
      { type: 'h', icon: 'bed', text: 'Day 1: a hotel near Seoul Station' },
      {
        type: 'p',
        text: 'I would book a hotel near **Seoul Station** (서울역), because the airport train ends there. The express takes about 43 minutes from Terminal 1 and a bit longer from Terminal 2. The normal train takes about an hour. Line 1 goes from the same station to both Suwon and Incheon, and you can walk to Myeong-dong.',
      },
      {
        type: 'p',
        text: 'That walk is enough for the first evening. You go over **Seoullo 7017** (서울로7017), a garden on an old road bridge, and down to the Shinsegae department store. Until 31 January 2027 its whole front is a Christmas film, every evening from 17:00. I saw it last year and stopped for the 3D effect. Then you eat street food in **Myeong-dong** (명동) and go back to the hotel on foot.',
      },
      { type: 'space' },
      { type: 'h', icon: 'houses', text: 'Days 2 to 4: palaces, hanok lanes, Gangnam' },
      {
        type: 'img',
        src: 'gyeongbokgung-hyangwonjeong-snow.jpg',
        alt: 'The green and red two-storey Hyangwonjeong pavilion at Gyeongbokgung with snow on its roof and garden, a bare rocky mountain behind it under a blue sky',
        caption: 'Hyangwonjeong at Gyeongbokgung after a morning of snow.',
        href: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Snowfall_in_Gyeongbokgung_22_(11318865406).jpg',
        credit: { author: 'Jeon Han / Korea.net', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'p',
        text: 'If it snows, change the plan and go to **Gyeongbokgung** (경복궁) that day, unless it is a Tuesday. This pavilion, **Hyangwonjeong** (향원정), is at the very back, so keep walking after the throne hall.',
      },
      {
        type: 'p',
        text: 'In winter the palace closes at 17:00, with the last entry at 16:00. I would come for the guard ceremony at 14:00 and stay until they close. **Deoksugung** (덕수궁) is open until 21:00, with the last entry at 20:00, so you can eat first.',
      },
      {
        type: 'photo',
        src: 'korea-trip-bukchon-lane-own.jpg',
        alt: 'A lane in Bukchon between brick and tile hanok walls, visitors in jackets walking uphill under a blue sky',
      },
      {
        type: 'p',
        text: '**Bukchon** (북촌) has far too many people now. When I went, I was exhausted within an hour. I still think it is worth it, above all on a date. People live in these houses, and the best-known lane, Bukchon-ro 11-gil, is open to visitors only from 10:00 to 17:00. From Bukchon, walk down to **Ikseon-dong** (익선동) for dinner. The old houses there are restaurants and cafés.',
      },
      {
        type: 'p',
        text: 'Day 4 is on the other side of the river. Bongeunsa temple and the big library in the Starfield mall are across the road from each other, so you can warm up inside after the temple. In the evening, the streets behind Gangnam Station are full of grill restaurants.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'metro', text: 'Days 5 to 7: Suwon, Naksan, Incheon' },
      {
        type: 'p',
        text: 'Take Line 1 to **Suwon** (수원) and a taxi from the station to the old palace, Hwaseong Haenggung. From there you walk through the painted lanes to the fortress wall and follow it to **Seojangdae** (서장대), the lookout on the hill. Be up there when it gets dark. The wall runs right through the city, past houses and cafés.',
      },
      {
        type: 'img',
        src: 'naksan-city-wall-winter-night.jpg',
        alt: 'The old Seoul city wall at Naksan lit white at night, winding downhill between bare trees, with a tall lit tower and the city behind it',
        caption: 'The city wall at Naksan after dark.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%84%9C%EC%9A%B8_%ED%95%9C%EC%96%91%EB%8F%84%EC%84%B1(%EC%84%9C%EC%9A%B8_%E6%BC%A2%E9%99%BD%E9%83%BD%E5%9F%8E,_Fortress_Wall_of_Seoul)_2011%EB%85%84_11%EC%9B%94_%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD_%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C_%EB%AA%85%EC%86%8C_(Seoul_best_attractions)_%EC%82%AC%EB%B3%B8_-%EB%82%99%EC%82%B0%EC%95%BC%EA%B2%BD1-1.jpg',
        credit: { author: 'Seoul Metropolitan Fire & Disaster Headquarters', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
      {
        type: 'p',
        text: 'This wall goes down from **Naksan Park** (낙산공원). You walk along it on the evening of Day 6. I walked there often when I lived in Seoul, with my best friend. The night view is really soothing, and it calmed my heavy mind when I had worries.',
      },
      {
        type: 'p',
        text: 'Before that, the day is slow. Sleep in, and stay in the National Museum, where it is warm. Then take Line 4 from Ichon to Hyehwa and go up before sunset. The city wall leads down to Dongdaemun, and from there you follow **Cheonggyecheon** (청계천), the stream, back to the centre. The whole walk is 5.6 km. If you are cold or tired, take the subway at Dongdaemun. The Seoul Lantern Festival is on the last part of the stream until 31 January 2027, from 18:00 to 23:00.',
      },
      {
        type: 'photo',
        src: 'korea-trip-fairy-tale-village-own.jpg',
        alt: 'A house in Incheon\'s Fairy Tale Village painted with a castle and Snow White, with a big Pinocchio figure sitting in front',
      },
      {
        type: 'p',
        text: 'On Day 7 you meet this Pinocchio in **Incheon** (인천). Fairy Tale Village is five minutes from the top of China Town. Before you go up, eat **jajangmyeon** (짜장면) in China Town, where these black-bean noodles were invented.',
      },
      {
        type: 'p',
        text: 'For the sunset, go on to **Wolmido** (월미도) and sit in a café by the sea. In the first half of January the sun sets around 17:30, and at the end of the month closer to 18:00. I would take the Sea Train from Incheon Station two hours before that. The last one leaves at about 17:05, so come back by bus.',
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Days 8 and 9: cafés, then a charcoal sauna' },
      {
        type: 'p',
        text: 'Day 8 is for cafés. See the deer in Seoul Forest, then walk into **Seongsu-dong** (성수동) for coffee and bread. Be in **Euljiro** (을지로) by 17:30, before the lighting shops close (by 17:00 on a Saturday).',
      },
      {
        type: 'photo',
        src: 'charcoal-sauna-stone-oven-own.jpg',
        alt: 'A tall stone oven with a bright fire glowing in its small arched door, people in red sauna clothes standing in front of it, one taking a photo',
      },
      {
        type: 'p',
        text: 'I melted here with a friend of mine, and after it my body felt like an udon noodle. They burn wood in this oven for days to make charcoal. When the fire is out, the stone stays hot, and you go in and sit there. I call it [a stone oven for humans](https://koreatravelpath.com/blog/korean-sauna-stone-oven-for-humans/).',
      },
      {
        type: 'p',
        text: 'It is a winter trip, so this sounds good to me for Day 9. When my body feels stiff in winter, I go to a **jjimjilbang** (찜질방), a Korean sauna. After the heat I drink a cold **sikhye** (식혜), a sweet rice drink.',
      },
      {
        type: 'p',
        text: '**Forest Herbal Land** (숲속한방랜드) is a charcoal sauna in the woods near Sinchon. The charcoal rooms are open from 8:00 to 21:00. Go in the afternoon, and **Hongdae** (홍대) is close for the last evening. I lived not far from it. Many restaurants are open until midnight, and there is more street music on Fridays and Saturdays.',
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'Before you book' },
      {
        type: 'p',
        text: '{red:From 6 to 9 February 2027 it is Seollal} (설날), the Lunar New Year holiday, and many small shops and restaurants close for a day or two. I would come before or after it.',
      },
      {
        type: 'p',
        text: 'January is the coldest month in Seoul. On an average day it is about 2 °C in the afternoon and −5 °C at night. I wear duck or goose down, because it is light and warm. Bring shoes with grip too, because the lanes in Bukchon and the steps at Naksan can be icy. The rest is in [what to wear in Seoul in December](https://koreatravelpath.com/blog/2026-11-11-1728/).',
      },
      {
        type: 'p',
        text: 'With nine days I would leave out Incheon, and with eight days Suwon too. I would keep Naksan.',
      },
    ],
  },
  {
    id: 'banpo-rainbow-fountain',
    title: 'Banpo Bridge rainbow fountain and Han River ramyeon',
    description:
      'Banpo Bridge rainbow fountain show times and season, how Han River ramyeon from the machine works, and my spring evening by the river.',
    teaser: 'I came for the rainbow fountain and ate ramyeon by the river first.',
    icon: 'rainbow',
    date: '2026-12-25',
    updated: '2026-12-25',
    keywords: ['BanpoBridge', 'MoonlightRainbowFountain', 'HangangRamyeon', 'HanRiver', 'HangangPark', 'SeoulNight', 'SeoulSpring', 'KoreaTravel'],
    body: [
      {
        type: 'photo',
        src: 'banpo-rainbow-fountain-night-own.jpg',
        alt: 'Banpo Bridge at night with the fountain falling into the Han River in pink, blue and green light, bicycles parked on the path in front',
      },
      {
        type: 'p',
        text: 'This is the rainbow fountain at **Banpo Bridge** (반포대교). When I took this photo the water was purple and blue near me, then green, and pink at the far end.',
      },
      {
        type: 'p',
        text: 'I came for this show, but I got there early, while the sky was still blue. I wanted to sit by the Han River for a while first.',
      },
      {
        type: 'photo',
        src: 'han-river-picnic-tents-own.jpg',
        alt: 'Small purple and yellow pop-up tents on the grass by the Han River, people sitting by the water, N Seoul Tower on the hill across the river under a blue sky',
      },
      {
        type: 'p',
        text: 'On a warm day like this, a lot of people come out with a blanket or a small tent, like the purple and yellow ones here. Couples come on dates, and friends come just to hang out.',
      },
      {
        type: 'p',
        text: 'The willows were just turning green, and across the river I could see **N Seoul Tower** on its hill. I sat there for a long time and enjoyed the view.',
      },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'Hangang ramyeon (한강라면) on my little cushion' },
      {
        type: 'p',
        text: 'Before the show I went to the convenience store for **Hangang ramyeon** (한강라면), instant noodles cooked right by the river. The line for the machine went almost to the door, and I thought I would miss the fountain. It took seven minutes. Korean people are very fast.',
      },
      {
        type: 'p',
        text: 'You buy the noodles and a paper bowl, and the machine adds hot water and boils them in about three and a half minutes. I had mine with an egg.',
      },
      {
        type: 'p',
        text: 'I had brought a little cushion for the bench and the ground. I sat on it with my ramyeon and looked at the river while it got dark.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'rainbow', text: 'The rainbow fountain show' },
      {
        type: 'p',
        text: 'Then the music started, and water came down from the side of the bridge into the river. The lights changed with the song.',
      },
      {
        type: 'p',
        text: 'The fountain\'s full name is the **Moonlight Rainbow Fountain** (달빛무지개분수). It runs along both sides of the bridge, about 1,140 m in all, and Guinness lists it as the longest bridge fountain in the world.',
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'If you want to go' },
      {
        type: 'p',
        text: '{red:The fountain is off now. The official season is 15 March to the end of October.}',
      },
      {
        type: 'p',
        text: 'I think it will start earlier than March in 2027, because the weather is unusually warm this winter. In 2024 it started on 1 April, so the date can change. The city has not announced anything yet.',
      },
      {
        type: 'p',
        text: 'Each show lasts 20 minutes. In June 2026 the city cut them to three a night, at **19:30, 20:00 and 20:30**, to save energy. Its [Hangang Park fountain page](https://hangang.seoul.go.kr/www/contents/856.do?mid=508) still lists more shows than that, so I would plan for one of these three and check again before you go. There is no show in strong wind, when rain is forecast, or when the river is too muddy.',
      },
      {
        type: 'p',
        text: 'Small tents are allowed only in marked zones, from March to November. In spring 2026 they had to be down by 19:00, before the 19:30 show. You can stay on a blanket all evening.',
      },
      {
        type: 'p',
        text: 'From **Express Bus Terminal Station** (lines 3, 7 and 9), exit 8-1, it is about a 15-minute walk to Banpo Hangang Park. The lawn and the steps by the water both face the bridge, and the three floating buildings of **Sevit Island** (세빛섬) are right next to it.',
      },
      { type: 'route', cityId: 'seoul', pathId: 'gangnam-night-streets', text: 'The fountain is a stop on my Gangnam night walk' },
    ],
  },
  {
    id: '2026-12-22-1655',
    title: 'Sebae in Korea: bow, sebaetdon and yut nori',
    description:
      'Learn sebae, the Korean New Year bow: the steps, the phrase to say, usual sebaetdon amounts and the yut nori game families play after.',
    teaser: 'I always picked my cutest toy as my game piece.',
    icon: 'person_bowing',
    date: '2026-12-22',
    updated: '2026-12-22',
    keywords: ['Sebae', 'KoreanNewYearBow', 'Sebaetdon', 'YutNori', 'Seollal', 'LunarNewYear', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'sebae-kids-hanbok.jpg',
        alt: 'Small children in colourful hanbok kneeling and bowing deeply on a play mat',
        caption: 'Children in hanbok doing sebae, the New Year bow.',
        href: 'https://commons.wikimedia.org/wiki/File:Sebae1.jpg',
        credit: { author: 'snoopdrew', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: '**Sebae** (세배) is the deep bow that children and younger family members make to their elders on the morning of **Seollal** (설날), the Lunar New Year. You get down on your knees and touch your head to your hands. The grown-ups answer with good wishes and an envelope of money.',
      },
      {
        type: 'p',
        text: 'In 2027 Seollal falls on Sunday 7 February, and the holiday runs from 6 to 9 February. The bow happens in the morning, before the [tteokguk](https://koreatravelpath.com/blog/2026-12-13-1834/) (떡국) and the rest of the day.',
      },
      {
        type: 'p',
        text: 'At my family home, relatives came in the morning. The kids lined up in front of the grandparents, then the aunts and uncles. No hanbok for me, just my normal clothes. My brother and I ate with the family, got our envelopes and went back to the living room for the game.',
      },
      { type: 'space' },
      { type: 'h', icon: 'person_bowing', text: 'How to do the New Year bow' },
      {
        type: 'p',
        text: 'Put one hand over the other. Men put the **left hand on top**, women the **right hand on top**. Lift your hands up to eye level, then bend down and put them on the floor.',
      },
      {
        type: 'list',
        items: [
          'Kneel on your left knee first, then your right, and sit back on your heels.',
          'Bend forward until your forehead almost touches the back of your hands.',
          'Stay there for a second, then stand up and give a small nod.',
        ],
      },
      {
        type: 'p',
        text: 'Strictly speaking, you bow in silence and the elder speaks first, with **deokdam** (덕담), wishes for the new year. In real life almost every kid says **saehae bok mani badeuseyo** (새해 복 많이 받으세요), "receive a lot of luck in the new year", while bowing. I did too.',
      },
      {
        type: 'p',
        text: 'If a Korean friend invites you home for Seollal, nobody will check which hand is on top. A slow bow and the phrase will make the grandparents smile. Do not worry if you forget the exact floor position. Stand, bow and say **saehae bok mani badeuseyo** (새해 복 많이 받으세요) politely.',
      },
      { type: 'space' },
      { type: 'h', icon: 'red_envelope', text: 'Sebaetdon: the envelope' },
      {
        type: 'p',
        text: 'The New Year money is **sebaetdon** (세뱃돈). You take the envelope with both hands, never one. Korean news this year put the usual amounts roughly like this:',
      },
      {
        type: 'table',
        head: ['Age', 'Usual sebaetdon (세뱃돈)'],
        rows: [
          ['Before school', '₩10,000 to ₩30,000'],
          ['Primary school', '₩30,000 to ₩50,000'],
          ['Middle and high school', '₩50,000 to ₩100,000'],
        ],
      },
      {
        type: 'p',
        text: 'The wishes are not always sweet. Many young Koreans dread Seollal for questions like "when are you getting married?", "did you find a job?" or "did you gain weight?". These are rude questions, not a visitor etiquette test, so you can give a short answer or change the subject.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'game_die', text: 'Yut nori: the game after the bow' },
      {
        type: 'img',
        src: 'yut-nori-sticks-flying.jpg',
        alt: 'Four wooden sticks flying through the air above women in hanbok kneeling by a small wooden game board',
        caption: 'Yut sticks in the air at the National Folk Museum of Korea on Seollal.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea_2013_Seollal_10.jpg',
        credit: { author: 'Korea.net / Jeon Han', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: '**Yut nori** (윷놀이) is the Seollal board game. You throw four wooden sticks, flat on one side and round on the other, and count how many land flat side up. That tells you how far your piece moves:',
      },
      {
        type: 'list',
        items: [
          'one flat side up: **do** (도), pig, 1 step',
          'two: **gae** (개), dog, 2 steps',
          'three: **geol** (걸), sheep, 3 steps',
          'four: **yut** (윷), cow, 4 steps',
          'none, all round side up: **mo** (모), horse, 5 steps',
        ],
      },
      {
        type: 'p',
        text: 'Each team has four pieces, **mal** (말), on a board of 29 spots, and the first team to bring all four home wins. Throw yut or mo and you throw again. Land on the other team\'s piece and it goes back to the start, and you throw again. Land on your own piece and you carry it along, **eopgi** (업기), "piggyback". Small rules change from family to family, so agree on them before the first throw.',
      },
      {
        type: 'p',
        text: 'My relatives and I played after sebae. Sometimes we bet small money, 100 won, just to make it more fun. Everyone clapped and laughed and shouted at the sticks. I never used the normal pieces. I went to my toys and picked the cutest figure I had as my player.',
      },
      {
        type: 'p',
        text: 'Funny detail for 2027: geol, the three-step throw, is the sheep, and 2027 is the [Year of the Sheep](https://koreatravelpath.com/blog/2026-12-18-1752/).',
      },
      { type: 'space' },
      { type: 'h', icon: 'red_paper_lantern', text: 'Where to play it on a Seollal trip' },
      {
        type: 'img',
        src: 'yut-nori-folk-museum-visitors.jpg',
        alt: 'Visitors in winter coats and girls in hanbok gathered around yut sticks on a straw mat in a palace courtyard',
        caption: 'Visitors watching a yut nori throw at the National Folk Museum of Korea.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea_2013_Seollal_13.jpg',
        credit: { author: 'Korea.net / Jeon Han', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'You do not need a Korean family. Over Seollal, museums and old houses in Seoul set out traditional games for anyone who walks in. For Seollal 2026, **Unhyeongung** (운현궁) had yut nori, arrow throwing and archery, and the **Seoul Museum of History** (서울역사박물관) had folk games from Korea and other countries. **Namsangol Hanok Village** (남산골한옥마을) holds a Seollal festival every year, and the **National Folk Museum of Korea** (국립민속박물관) in the photos above has played yut nori with visitors before.',
      },
      {
        type: 'p',
        text: 'The 2027 programmes are not out yet, so check those sites in the week before the holiday. It is a nice way to spend a day when many small shops and restaurants are closed.',
      },
      {
        type: 'p',
        text: 'I have not thrown yut sticks in years. When I call my parents this Seollal, I want to ask if that box of toys is still somewhere in the house.',
      },
    ],
  },
  {
    id: '2026-12-20-1815',
    title: 'Daeboreum in Korea: nuts, five-grain rice and moon fires',
    description:
      'Daeboreum in Korea on 21 February 2027: why Koreans crack nuts, eat five-grain rice and burn a moon house, and where to see it in Seoul and Busan.',
    teaser: 'My mom still calls to tell me to look at the moon.',
    icon: 'full_moon',
    date: '2026-12-20',
    updated: '2026-12-20',
    keywords: ['Daeboreum', 'JeongwolDaeboreum', 'FullMoon', 'KoreanCulture', 'LunarNewYear', 'Busan', 'Seoul', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'daeboreum-full-moon-crowd.jpg',
        alt: 'A full moon in the night sky above a crowd standing around a tall straw cone covered in white paper wishes',
        caption: 'Under the full moon at a Daeboreum festival in Seoul. The straw moon house is covered in paper wishes.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea-Daeboreumnal-Full_Moon_Festival-04.jpg',
        credit: { author: 'hojusaram', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Two weeks after [Seollal](https://koreatravelpath.com/blog/2026-12-13-1834/), Korea has one more night for the moon. **Jeongwol Daeboreum** (정월대보름) is the first full moon of the lunar year, and in 2027 it falls on **Sunday 21 February**.',
      },
      {
        type: 'p',
        text: 'Last year my mom called me on Daeboreum. She didn\'t say much. Just: "Go outside and look at the moon tonight."',
      },
      {
        type: 'p',
        text: 'So I did, from my street in Berlin. The moon was very big, bright and so round. I stood there longer than I planned, and I felt a little closer to home.',
      },
      {
        type: 'p',
        text: "I think my grandma's generation did a lot more than look up. This is what the day is about, and where you can still join in.",
      },
      { type: 'space' },
      { type: 'h', icon: 'peanuts', text: 'Cracking nuts in the morning' },
      {
        type: 'p',
        text: 'The day starts with **bureom** (부럼). Early in the morning you crack nuts with your teeth: walnuts, peanuts, chestnuts, pine nuts or ginkgo. The old belief is that it keeps your teeth strong and stops boils for the whole year. The loud crack is also said to scare bad spirits away.',
      },
      {
        type: 'img',
        src: 'daeboreum-bureom-nuts.jpg',
        alt: 'A woven basket filled with walnuts, chestnuts, white ginkgo nuts and small brown nuts',
        caption: 'A basket of bureom, the nuts for Daeboreum morning.',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%B6%80%EB%9F%BC_Bureom_00152150.jpg',
        credit: { author: 'Seo Heon-gang', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "When I was a kid there was a bowl of peanuts and walnuts on the table that morning. My dad cracked a walnut with his teeth and laughed when I couldn't. In the end I used my hand.",
      },
      {
        type: 'p',
        text: 'In the week before, supermarkets and markets sell small bags of mixed nuts for it, so this is an easy custom to try on a trip.',
      },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'Five-grain rice and old vegetables' },
      {
        type: 'img',
        src: 'daeboreum-ogokbap-namul.jpg',
        alt: 'A stone bowl of reddish rice with beans, in front of five small plates of dried, seasoned vegetables',
        caption: 'Ogokbap with dried namul, the Daeboreum meal.',
        href: 'https://commons.wikimedia.org/wiki/File:Ogokbap(five-grain_rice)_boreum_namul.jpg',
        credit: { author: 'jyleen21', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'The meal is **ogokbap** (오곡밥), rice cooked with five grains. Today that is usually sticky rice, millet, sorghum, red beans and black beans. It is a little chewy, and the beans turn it reddish.',
      },
      {
        type: 'p',
        text: 'Next to it come **mugeun namul** (묵은 나물), vegetables dried last year and soaked again, such as pumpkin, radish greens and bracken. Families share the rice with neighbours. An old saying goes that eating ogokbap from three houses with different family names brings you luck.',
      },
      {
        type: 'p',
        text: 'Some people also drink a small cup of cold rice wine in the morning, **gwibalgi-sul** (귀밝이술), "ear-brightening wine". The idea is that you will hear good news all year. If you don\'t drink, a warm tea is fine too.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'hot_face', text: 'Sell your summer heat' },
      {
        type: 'p',
        text: 'My favourite custom is **deowi palgi** (더위팔기), selling your heat. On Daeboreum morning you call a friend\'s name. If they answer, you say **nae deowi sagara** (내 더위 사가라), "buy my heat", and now they will suffer the summer heat instead of you.',
      },
      {
        type: 'p',
        text: 'So the trick is not to answer anyone that morning. In primary school my best friend called my name across the classroom. I said "what?", and half the class shouted it at me. That summer was really hot, of course.',
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Burning the moon house' },
      {
        type: 'p',
        text: 'At night comes the big one, **daljip taeugi** (달집태우기). People build a tall cone of straw and pine branches, the "moon house", and tie paper wishes to it. When the full moon rises, they set it on fire, and the smoke takes the wishes up and the bad luck away.',
      },
      {
        type: 'p',
        text: 'In the fields, kids used to swing tin cans of burning wood on a wire, [jwibul-nori](https://www.google.com/search?tbm=isch&q=%EC%A5%90%EB%B6%88%EB%86%80%EC%9D%B4) (쥐불놀이). Now you mostly see it at festivals, behind a safety rope.',
      },
      {
        type: 'img',
        src: 'daeboreum-haeundae-daljip.jpg',
        alt: 'A huge bonfire on a sandy beach sending up a column of grey smoke, with a crowd along the sea behind it',
        caption: 'The moon house on Haeundae Beach, Busan.',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%B6%80%EC%82%B0_%EB%8B%AC%EC%A7%91%ED%83%9C%EC%9A%B0%EA%B8%B0.jpg',
        credit: { author: '히히히', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'Where to see it in 2027' },
      {
        type: 'p',
        text: 'In **Busan**, the biggest fire is on **Haeundae Beach**, at the Haeundae Dalmaji festival. In 2026 it ran on the sand from 16:00 to 19:20, and the moon house was lit when the moon came up. **Gwangalli Beach** burns one the same evening.',
      },
      {
        type: 'p',
        text: 'In **Seoul**, **Namsangol Hanok Village** (남산골한옥마을) at Chungmuro holds a Daeboreum day every year, and from 2023 to 2025 it burned a moon house too.',
      },
      {
        type: 'p',
        text: 'These events have been free. The 2027 programmes come out only a few weeks before, so check the Haeundae and Namsangol pages in February.',
      },
      { type: 'route', cityId: 'busan', pathId: 'haeundae-coast', text: 'Our Haeundae coastal walk goes along the same beach' },
      { type: 'route', cityId: 'seoul', pathId: 'hanok-villages', text: 'Namsangol is the calm extra stop on our hanok village walk' },
      {
        type: 'p',
        text: 'This year I will look at the moon from Berlin again. Maybe I will buy a bag of walnuts at the Asia mart first, and then call my mom.',
      },
    ],
  },
  {
    id: '2026-12-18-1752',
    title: 'Year of the Sheep 2027 in Korea: find your zodiac animal',
    description:
      'Year of the Sheep 2027 in Korea: when it starts, a table to find your own animal, why Koreans ask your tti, and where to see the 12 animals.',
    teaser: 'In Korea, your animal tells people your age.',
    icon: 'ewe',
    date: '2026-12-18',
    updated: '2026-12-22',
    keywords: ['YearOfTheSheep', 'KoreanZodiac', 'Tti', 'Seollal', 'LunarNewYear', 'KoreanCulture', 'Gyeongju', 'KoreaTravel'],
    body: [
      {
        type: 'photo',
        src: 'zodiac-sheep-closeup-own.jpg',
        alt: 'A fluffy white sheep with a yellow ear tag looking up from a wooden pen',
      },
      {
        type: 'p',
        text: "In a few weeks Korea starts talking about sheep. 2027 is the **Year of the Sheep**, and you'll see the same soft animal on New Year cards, in fortune apps and on TV.",
      },
      {
        type: 'p',
        text: 'Koreans call it **jeongmi-nyeon** (정미년), the year of the red sheep. 2026 was the year of the red horse, and the horse now hands over to the sheep.',
      },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'When the Year of the Sheep starts' },
      {
        type: 'p',
        text: 'Not on 1 January. The zodiac year changes at **Seollal** (설날), the Lunar New Year, and in 2027 that is **Sunday 7 February**. The holiday runs from 6 to 9 February, so book trains early if you travel around then.',
      },
      {
        type: 'p',
        text: 'Fortune tellers often use another day, **ipchun** (입춘), the first day of spring in the old calendar, around 4 February. So if you were born in January or early February, check twice. You may belong to the animal of the year before.',
      },
      {
        type: 'p',
        text: 'Why red? Every year also has one of five elements, and 2027 is fire. Fire is red, so it is the red sheep.',
      },
      { type: 'space' },
      { type: 'h', icon: 'crystal_ball', text: 'Find your animal' },
      {
        type: 'p',
        text: 'There are twelve animals, always in the same order, and each comes back every twelve years. Find the year you were born:',
      },
      {
        type: 'table',
        head: ['Animal', 'In Korean', 'Born in'],
        rows: [
          ['Rat', 'jwi-tti (쥐띠)', '1984, 1996'],
          ['Ox', 'so-tti (소띠)', '1985, 1997'],
          ['Tiger', 'horangi-tti (호랑이띠)', '1986, 1998'],
          ['Rabbit', 'tokki-tti (토끼띠)', '1987, 1999'],
          ['Dragon', 'yong-tti (용띠)', '1988, 2000'],
          ['Snake', 'baem-tti (뱀띠)', '1989, 2001'],
          ['Horse', 'mal-tti (말띠)', '1990, 2002, 2026'],
          ['Sheep', 'yang-tti (양띠)', '1991, 2003, 2027'],
          ['Monkey', 'wonsungi-tti (원숭이띠)', '1980, 1992'],
          ['Rooster', 'dak-tti (닭띠)', '1981, 1993'],
          ['Dog', 'gae-tti (개띠)', '1982, 1994'],
          ['Pig', 'dwaeji-tti (돼지띠)', '1983, 1995'],
        ],
      },
      {
        type: 'p',
        text: 'Sheep people are said to be gentle, kind and a little artistic, and also shy and slow to decide. That is what the fortune books say, anyway.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'Why Koreans ask your tti (띠)' },
      {
        type: 'p',
        text: 'In Korea, **mueun tti-yeyo?** (무슨 띠예요?), "what is your animal?", is a soft way to ask someone\'s age. Asking straight out can feel rude. The animal gives the year, and the year tells people how politely to speak to you.',
      },
      {
        type: 'p',
        text: "The first time I visited my best friend's home, the grandmother asked my tti before anything else. I told her, and she nodded. She knew my age and how to talk to me in one second.",
      },
      {
        type: 'p',
        text: 'Two people with the same animal, twelve years apart, are **ttidonggap** (띠동갑). People say it with a laugh when a couple, or a boss and a new colleague, turn out to share an animal.',
      },
      {
        type: 'p',
        text: "Me? If you ask about the stars, I'm a Taurus. I don't really believe in any zodiac. But the animals are our tradition, and I like that every year has its own animal.",
      },
      {
        type: 'p',
        text: "For personality, Koreans looked at something else. When I was younger it was **blood type**. In school, friends tried to guess mine from how I acted, and there was even a film called [My Boyfriend Is Type B](https://www.google.com/search?tbm=isch&q=B%ED%98%95%20%EB%82%A8%EC%9E%90%EC%B9%9C%EA%B5%AC%20%EC%98%81%ED%99%94). Now of course it's **MBTI**. At dinners with colleagues, people ask your four letters long before your animal.",
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'Where to see the twelve animals' },
      {
        type: 'img',
        src: 'zodiac-fortune-machines.jpg',
        alt: 'A row of wooden capsule machines under a tiled roof, each marked with a zodiac animal sign',
        caption: 'Zodiac fortune machines in Gyeongju: pick your animal, get your fortune in a capsule.',
        href: 'https://commons.wikimedia.org/wiki/File:Wooden_vending_machines_delivering_capsules_of_Chinese_zodiac_fortune-telling_in_Gyeongju_South_Korea.jpg',
        credit: { author: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'In **Gyeongju**, the old Silla capital, the twelve animals guard the tomb of **General Kim Yu-sin** (김유신). They are carved in stone around its base, each with an animal head and a weapon, dressed in plain clothes instead of armour. The sheep has big curled horns.',
      },
      {
        type: 'p',
        text: 'I went to Gyeongju on a school trip in high school, like most Korean students. We walked past big round tombs all day, but nobody showed us these animals. Next time I want to find my own one in the stone.',
      },
      {
        type: 'img',
        src: 'zodiac-sheep-relief.jpg',
        alt: 'A stone relief of a standing figure with a sheep head and curled horns, holding a weapon',
        caption: 'The sheep among the twelve guardians around General Kim Yu-sin’s tomb, Gyeongju.',
        href: 'https://commons.wikimedia.org/wiki/File:Tomb_of_General_Kim_Yusin_05.JPG',
        credit: { author: 'Lawinc82', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'In Seoul, the twelve animals stand in a circle next to the **National Folk Museum of Korea**, on the Gyeongbokgung grounds. Find yours and take a photo with it.',
      },
      {
        type: 'img',
        src: 'zodiac-statues-seoul.jpg',
        alt: 'Twelve grey stone statues of the zodiac animals standing in a circle on a wet plaza',
        caption: 'The zodiac circle next to the National Folk Museum in Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:Chinese_Zodiac_statues_in_Seoul.jpg',
        credit: { author: 'Christophe95', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'The hour you were born has an animal too. My [saju café post](https://koreatravelpath.com/blog/2026-11-16-1634/) explains how fortune tellers read it.',
      },
      { type: 'route', cityId: 'seoul', pathId: 'seoul-palaces', text: 'Our palace walk ends at the National Folk Museum, right by the zodiac circle' },
      {
        type: 'p',
        text: 'If you would rather meet a real sheep, go to the **Daegwallyeong sheep farm** in Gangwon-do. A path of about 1.2 km goes round the fence, and the sheep graze on the green hills right beside it.',
      },
      {
        type: 'photo',
        src: 'sheep-farm-hills-own.jpg',
        alt: 'White sheep and lambs grazing on a green hillside behind a wire fence, with bare trees and more sheep further up',
      },
      {
        type: 'p',
        text: 'I went on a sunny day, got a little basket of hay and fed them over the fence. They push their whole nose into the basket.',
      },
      {
        type: 'photo',
        src: 'sheep-farm-feeding-own.jpg',
        alt: 'A man in a blue jacket feeding hay from a wicker basket to a white sheep over a wooden fence, with families and more sheep behind',
      },
      {
        type: 'p',
        text: 'In winter the sheep stay mostly in the barn, and you can still feed them hay there.',
      },
      { type: 'route', cityId: 'gangwon-do', pathId: 'winter-trekking', text: 'The sheep farm is on our Gangwon winter map, near the Balwangsan cable car' },
      {
        type: 'p',
        text: 'On Seollal I will call my parents and say **saehae bok mani badeuseyo** (새해 복 많이 받으세요), like every year. This time it is the year of the sheep.',
      },
    ],
  },
  {
    id: '2026-12-15-1637',
    title: "What to buy at Olive Young for Korea's dry winter",
    description:
      "Korean winter air is dry outside and in. What to buy at Olive Young for it: one barrier cream, lip and hand care, sheet masks, and when the sales are.",
    teaser: 'The warm floor is lovely. The air it leaves is not.',
    icon: 'lotion_bottle',
    date: '2026-12-15',
    updated: '2026-12-15',
    keywords: ['OliveYoung', 'KoreanSkincare', 'WinterSkincare', 'KBeauty', 'KoreaWinter', 'DrySkin', 'SeoulShopping', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'olive-young-skincare-aisle.jpg',
        alt: 'A long, bright aisle of skincare shelves inside an Olive Young shop',
        caption: 'The skincare aisle of an Olive Young shop in Wonju.',
        href: 'https://commons.wikimedia.org/wiki/File:2020-04-17_22.19.24_%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81_%EC%9B%90%EC%A3%BC%EB%8B%A8%EA%B5%AC%EC%A0%90.jpg',
        credit: { author: 'Choi Kwang-mo', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'When winter starts in Korea, my skin feels it first. My face feels tight after washing, my lips crack, and the backs of my hands go rough.',
      },
      {
        type: 'p',
        text: "So in December I end up at **Olive Young** (올리브영), the drugstore chain you find on almost every corner. This is what I'd put in a winter basket, and when to buy it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'Why winter here dries you out' },
      {
        type: 'p',
        text: 'Korean winters are cold and very dry. The wind comes down from Siberia, and on clear days the air outside has almost no water in it.',
      },
      {
        type: 'p',
        text: "Inside it's dry too. Korean homes heat the floor, **ondol** (온돌), and offices, cafés and hotels keep the heating high. Sitting on a warm floor is the best feeling in winter, but the air in the room gets very dry.",
      },
      {
        type: 'p',
        text: "I really don't like dry air. Wherever I live, the humidifier goes on as soon as the heating does. In a hotel room without one, a wet towel over a chair helps a little.",
      },
      { type: 'space' },
      { type: 'h', icon: 'lotion_bottle', text: 'Start with one good cream' },
      {
        type: 'p',
        text: "Every year Olive Young names award winners from what people actually bought. This year's list came from about 190 million receipts. In the cream category, [Aestura Atobarrier 365 Cream](https://www.google.com/search?tbm=isch&q=%EC%97%90%EC%8A%A4%ED%8A%B8%EB%9D%BC%20%EC%95%84%ED%86%A0%EB%B2%A0%EB%A6%AC%EC%96%B4365%20%ED%81%AC%EB%A6%BC) keeps coming first.",
      },
      {
        type: 'p',
        text: "It's a **ceramide** cream for dry, sensitive skin, the kind that helps your skin hold on to its own water. It was on my list in [the Olive Young queue post](https://koreatravelpath.com/blog/2026-11-01-2013/) too, and in winter it's the one I'd pick first.",
      },
      {
        type: 'p',
        text: 'If your skin is oily, a light gel cream is fine in the morning. Use the rich one at night, when the heating runs longest.',
      },
      {
        type: 'p',
        text: "For the body, [Illiyoon Ceramide Ato Lotion](https://www.google.com/search?tbm=isch&q=%EC%9D%BC%EB%A6%AC%EC%9C%A4%20%EC%84%B8%EB%9D%BC%EB%A7%88%EC%9D%B4%EB%93%9C%20%EC%95%84%ED%86%A0%20%EB%A1%9C%EC%85%98) won the body moisturiser prize in 2025. It comes in a big pump bottle that lasts the whole winter.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'droplet', text: 'Lips, hands and a mask at night' },
      {
        type: 'p',
        text: 'Lips crack first. [Torriden Solid-In Ceramide Lip Essence](https://www.google.com/search?tbm=isch&q=%ED%86%A0%EB%A6%AC%EB%93%A0%20%EC%86%94%EB%A6%AC%EB%93%9C%EC%9D%B8%20%EC%84%B8%EB%9D%BC%EB%A7%88%EC%9D%B4%EB%93%9C%20%EB%A6%BD%20%EC%97%90%EC%84%BC%EC%8A%A4) topped the lip care list in the 2025 awards. Put a thick layer on before bed.',
      },
      {
        type: 'p',
        text: 'For hands, the 2025 winner was [Beyond Classic Hand Cream Deep Moisture](https://www.google.com/search?tbm=isch&q=%EB%B9%84%EC%9A%98%EB%93%9C%20%ED%81%B4%EB%9E%98%EC%8B%9D%20%ED%95%B8%EB%93%9C%ED%81%AC%EB%A6%BC%20%EB%94%A5%20%EB%AA%A8%EC%9D%B4%EC%8A%A4%EC%B2%98). Keep a small tube in your coat pocket. Cold wind after washing your hands is what dries them most.',
      },
      {
        type: 'p',
        text: "Then sheet masks. I buy mine at Olive Young when there's a **1+1** offer, buy one and get one more, and I stock up. In winter I put one on at night, when my face feels tight after a whole day in the heating.",
      },
      {
        type: 'p',
        text: "**Mediheal** and **Torriden** masks are always near the top of the bestseller list. Leave it on for the time on the pack, pat in what's left, then put cream on top so the water doesn't just dry out again.",
      },
      {
        type: 'img',
        src: 'olive-young-shelves.jpg',
        alt: 'Shelves of skincare bottles and boxes with promotion signs inside an Olive Young shop',
        caption: 'Promotion shelves at the front of the shop.',
        href: 'https://commons.wikimedia.org/wiki/File:2020-04-17_22.17.55_%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81_%EC%9B%90%EC%A3%BC%EB%8B%A8%EA%B5%AC%EC%A0%90.jpg',
        credit: { author: 'Choi Kwang-mo', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'When to buy' },
      {
        type: 'p',
        text: "The big sale, **olyeong-seil** (올영세일), comes four times a year: March, June, September and December. This December's ended on 6 December, so the next big one is in March.",
      },
      {
        type: 'p',
        text: "You don't have to wait for it. A smaller sale, **olyeong-dei** (올영데이), runs on the 25th to the 27th of most months, and there are **1+1** offers on the shelf all year. This month's should be 25 to 27 December, so if you are in Korea at Christmas, that's a good day to go. Dates can move, so check the app first.",
      },
      {
        type: 'p',
        text: 'If you are visiting, bring your passport. Many branches take the tax off right at the till once you spend ₩15,000 or more. [My queue post](https://koreatravelpath.com/blog/2026-11-01-2013/) explains how it works.',
      },
      {
        type: 'table',
        head: ['For', 'What to look for'],
        rows: [
          ['Face', 'a ceramide barrier cream'],
          ['Body', 'a big pump lotion'],
          ['Lips', 'a thick lip essence for the night'],
          ['Hands', 'a small tube for your pocket'],
          ['Tired skin', 'sheet masks, on a 1+1 day'],
        ],
      },
      {
        type: 'p',
        text: "And if you stay in Korea for the winter, get a small humidifier too. The cream works much better when the room isn't so dry.",
      },
    ],
  },
  {
    id: '2026-12-14-1709',
    title: 'We Are All Trying Here review: a K-drama about envy, pride and how hard Korean life can be',
    description:
      'My review of We Are All Trying Here, the 2026 K-drama by the writer of My Mister: what it is about, and what it shows about comparing and pride in Korea.',
    teaser: 'Twenty years, eight friends and one man still waiting for his first film.',
    icon: 'clapper_board',
    date: '2026-12-14',
    updated: '2026-12-14',
    keywords: ['WeAreAllTryingHere', 'KDrama', 'KDramaReview', 'Netflix', 'KooKyoHwan', 'GoYounJung', 'ParkHaeYoung', 'KoreanCulture', 'LifeInKorea', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "My pick this week is **We Are All Trying Here**. I binge-watched all 12 episodes. I laughed out loud, and a few episodes later I was crying. It reminded me that life in Korea is not easy.",
      },
      {
        type: 'p',
        text: "The Korean title is much longer: **Moduga jasinui mugachihamgwa ssaugo itda** (모두가 자신의 무가치함과 싸우고 있다), \"everyone is fighting their own worthlessness\". Koreans just call it **Mojamussa** (모자무싸). It aired on JTBC in April and May, about 70 minutes an episode, and it's on Netflix in many countries.",
      },
      {
        type: 'video',
        id: '2W9wOtwEWE8',
        title: 'We Are All Trying Here | Official Trailer | Netflix',
        caption: 'The official trailer with English subtitles. Video: Netflix K-Content on YouTube.',
      },
      { type: 'space' },
      { type: 'h', text: 'What it is about', icon: 'clapper_board' },
      {
        type: 'p',
        text: "**Hwang Dong-man** (Koo Kyo-hwan) has wanted to direct a film for twenty years. He never made one. He was in a university film club with seven friends, the **Group of Eight**, and now they are directors, producers and company bosses. He is the only one still waiting for his first film.",
      },
      {
        type: 'p',
        text: "He lives in his older brother's small flat, teaches and does part-time jobs, and still goes to every meeting of the eight. There he talks too much and criticises everyone, older or younger. You want to stop him, and you also understand him.",
      },
      {
        type: 'p',
        text: "Then he meets **Byeon Eun-a** (Go Youn-jung), a producer at a film company. She reads scripts so harshly that people call her **Dokki** (도끼), \"the axe\". She looks calm, but she carries a lot inside. The two first stand side by side at a [railway crossing](https://www.google.com/search?tbm=isch&q=%EB%AA%A8%EC%9E%90%EB%AC%B4%EC%8B%B8%20%EC%8B%A0%ED%9D%A5%EB%8F%99%20%EA%B8%B0%EC%B0%BB%EA%B8%B8), waiting for the barrier to go up. The crossing comes back again and again. It's a real one, in **Singheung-dong** (신흥동), Gwangju, right in front of the neighbourhood office and about five minutes' walk from Songjeong Park station.",
      },
      {
        type: 'p',
        text: "It's written by **Park Hae-young**, who wrote My Mister and My Liberation Notes, so you know there will be tears. But it's funny too. It started slowly in Korea and then came first in its time slot almost every week to the end.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Why Korean life is not easy', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Korea is a place where people compare a lot. As a kid you hear about **eomchina** (엄친아), \"mom's friend's son\", the perfect boy who studies better and gets the better job. When you grow up, it doesn't stop. At a reunion the questions come fast: where do you work, where do you live, when are you getting married?",
      },
      {
        type: 'p',
        text: "That is the Group of Eight. They meet as friends, but every meeting is also a ranking. Dong-man is at the bottom, and the others feel a bit better about themselves next to him. Watching it, I recognised so many dinners from my own life. It wasn't nice to watch, but it's true.",
      },
      {
        type: 'p',
        text: "Since I left Korea, I notice the difference more. People ask me what I like doing, not how much I earn. In Korea a slow start feels like falling behind, and everyone can see it.",
      },
      { type: 'space' },
      { type: 'h', text: 'Pride, the Korean way', icon: 'red_heart' },
      {
        type: 'p',
        text: "The word to know is **jajonsim** (자존심), pride or self-respect. In Korea it is a big thing. You protect it, you don't show you are hurting, and you keep **chemyeon** (체면), your face in front of others. Dong-man shouts and criticises because that is how he protects his. Even his successful friend, the director **Park Gyeong-se** (Oh Jung-se), is secretly jealous of him. Nobody in the show is really fine.",
      },
      {
        type: 'p',
        text: "One line stayed with me. Dong-man asks: **Nae insaengi wae ne maeume deureoya haneundeyo?** (내 인생이 왜 네 마음에 들어야 하는데요?), \"Why does my life have to please you?\" I think many Koreans wanted to say that at least once.",
      },
      {
        type: 'p',
        text: "There is also a small sign on the barrier at that railway crossing: **Gachyeosseul ttae dolpahaseyo** (갇혔을 때 돌파하세요), \"if you are trapped, break through\". It's a real safety sign for cars stuck between the barriers, but in the drama it sounds like advice to Dong-man and Eun-a.",
      },
      {
        type: 'p',
        text: "All 12 episodes come to about 14 hours, so a binge takes a whole weekend. In Korea it aired on Saturday and Sunday nights, one episode each night, so Korean viewers waited a whole week for the next two.",
      },
      {
        type: 'p',
        text: "Give it two or three episodes, keep some tissues close, and if you liked [Our Blues](https://koreatravelpath.com/blog/2026-11-08-2329/), you will like this one. I finished it feeling a bit lighter.",
      },
    ],
  },
  {
    id: '2026-12-13-1834',
    title: 'Seollal food: what Koreans eat at Lunar New Year, from tteokguk to jeon',
    description:
      'What Koreans eat at Seollal, the Lunar New Year: tteokguk that makes you a year older, plates of fried jeon, and where to taste them in Seoul.',
    teaser: 'The whole house smells of frying oil.',
    icon: 'steaming_bowl',
    date: '2026-12-13',
    updated: '2026-12-13',
    keywords: ['Seollal', 'SeollalFood', 'KoreanNewYearFood', 'Tteokguk', 'Jeon', 'LunarNewYear', 'KoreanFood', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'women-frying-bindaetteok.jpg',
        alt: 'Two women in red aprons frying round pancakes on a big griddle at a market stall',
        caption: 'Women frying bindaetteok (빈대떡), mung bean pancakes, at Gwangjang Market in Seoul.',
        href: 'https://commons.wikimedia.org/wiki/File:Women_pan-frying_Korean_pancakes-01.jpg',
        credit: { author: 'Pfc. Bo Park, US Army', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Women_pan-frying_Korean_pancakes-01.jpg', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: '**Seollal** (설날), the Lunar New Year, is the biggest food day of the Korean year. In 2027 it falls on Sunday 7 February. Families travel home for it, and the table is a big part of why: a bowl of **tteokguk** (떡국) in the morning and plates and plates of fried **jeon** (전).',
      },
      {
        type: 'p',
        text: 'When I was a kid, our relatives came to our home for Seollal. My mom and my grandma cooked for everyone, and my brother helped them. The whole house smelled of oil.',
      },
      {
        type: 'p',
        text: 'After breakfast came **sebae** (세배), the deep New Year bow to the grown-ups. I did it in my normal clothes, no hanbok, and said **saehae bok mani badeuseyo** (새해 복 많이 받으세요), "receive a lot of luck in the new year". Then came the envelope of New Year money, **sebaetdon** (세뱃돈). Of course that was the part I waited for.',
      },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'Tteokguk: one bowl, one year older' },
      {
        type: 'img',
        src: 'seollal-tteokguk-table.jpg',
        alt: 'A bowl of tteokguk with sliced rice cakes, beef and yellow egg strips, with side dishes behind it',
        caption: 'A bowl of tteokguk, the rice cake soup of Seollal morning.',
        href: 'https://commons.wikimedia.org/wiki/File:Tteokguk.jpg',
        credit: { author: 'soscs', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Tteokguk is a clear soup with thin oval slices of rice cake, usually with beef, strips of egg and a little seaweed on top. Almost every family eats it on Seollal morning.',
      },
      {
        type: 'p',
        text: 'Every part of it means something. The rice cake starts as a long white stick, **garaetteok** (가래떡), for a long life. Sliced into rounds, it looks like old coins, for money in the new year. And it is white, for a clean start.',
      },
      {
        type: 'p',
        text: 'People also say you only get a year older once you have eaten your tteokguk, the old [Korean age](https://koreatravelpath.com/blog/2026-11-28-1730/) way of counting. In the north of the country many families eat **manduguk** (만둣국), dumpling soup, instead, or put rice cakes and dumplings in one bowl.',
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Jeon: a whole morning at the pan' },
      {
        type: 'p',
        text: 'Jeon are slices of vegetables, fish or meat dipped in flour and egg and fried in a pan. For Seollal most families make a few kinds:',
      },
      {
        type: 'list',
        items: [
          '**hobak-jeon** (호박전), round slices of zucchini',
          '**donggeurang-ttaeng** (동그랑땡), little patties of minced meat and tofu',
          '**dongtae-jeon** (동태전), thin fillets of pollock',
          '**sanjeok** (산적), skewers of beef, spring onion and other things',
        ],
      },
      {
        type: 'img',
        src: 'hobak-jeon.jpg',
        alt: 'Round slices of zucchini fried golden in egg batter on a white plate',
        caption: 'Hobak-jeon (호박전), zucchini slices fried in egg.',
        href: 'https://commons.wikimedia.org/wiki/File:Hobak-jeon.jpg',
        credit: { author: 'hyun chun kim', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'It takes hours, and in most homes it is the women who stand at the pan. In ours it was my mom and my grandma, with my brother next to them, and the rest of us took the hot ones off the plate when nobody was looking.',
      },
      {
        type: 'p',
        text: 'This is changing. In 2022 the Confucian academy **Sungkyunkwan** (성균관) said fried food does not have to go on the holiday ancestor table at all. And more families now buy their jeon ready-made, from markets and department stores, and even as a small pack at the convenience store.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'shopping_bags', text: 'Where to taste it on a trip' },
      {
        type: 'p',
        text: 'You do not need a Korean family to try these. Tteokguk is on the menu at many Korean restaurants all year, and most of all in winter.',
      },
      {
        type: 'p',
        text: 'For jeon, go to a traditional market. At **Gwangjang Market** (광장시장) in Seoul, women fry bindaetteok and other jeon at the stalls all day, and you sit right there to eat them. In the weeks before Seollal, markets all over the country sell jeon by the box to families who do not fry at home.',
      },
      {
        type: 'img',
        src: 'jeongseon-market-jeon.jpg',
        alt: 'A woman in an apron frying jeon at a market stall, with trays of finished pancakes and skewers in front',
        caption: 'Jeon and skewers fresh from the pan at the market in Jeongseon, Gangwon-do.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea-Jeongseon-Making_Korean_pancakes_(jeon)_at_a_market-01.jpg',
        credit: { author: 'Junho Jung', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'If you are in Korea over Seollal itself, many small restaurants and market stalls close for a day or two, so go a few days before or after.',
      },
      {
        type: 'p',
        text: 'Now I live far away, so on Seollal morning I call my parents. I still miss that smell of oil in the house.',
      },
    ],
  },
  {
    id: '2026-12-12-1820',
    title: 'Tangerine picking on Jeju, and why every Korean home has a box of gyul in winter',
    description:
      'Tangerine picking on Jeju runs from about October to January. What it costs, how to cut them, and why Koreans eat gyul by the box all winter.',
    teaser: 'A box on the warm floor, and a bowl of peels by bedtime.',
    icon: 'tangerine',
    date: '2026-12-12',
    updated: '2026-12-12',
    keywords: ['Tangerine', 'Gyul', 'JejuTangerine', 'TangerinePicking', 'Hallabong', 'JejuWinter', 'Seogwipo', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'jeju-tangerine-orchard.jpg',
        alt: 'Yellow and orange tangerines hanging among dark green leaves in a Jeju orchard',
        caption: 'Tangerines ripening in an orchard on Jeju.',
        href: 'https://commons.wikimedia.org/wiki/File:KOCIS_Trip_to_Jeju_Island_and_Seoul_(6279202476).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'In winter, almost every Korean home has a box of **gyul** (귤), small sweet tangerines. Most of them grow on **Jeju**, the warm island in the south. You buy them by the box, put the box on the floor, and the whole family keeps reaching into it until it is empty.',
      },
      {
        type: 'p',
        text: "I ate so many when I was a kid. At my grandma's house the floor was heated, so I lay on it under a thick blanket and peeled one tangerine after another. By the evening there was a little pile of peels next to me.",
      },
      {
        type: 'p',
        text: 'If you are in Korea between October and January, you can also go to Jeju and pick them yourself.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'house_with_garden', text: 'A box on the warm floor' },
      {
        type: 'p',
        text: 'In Korea, a warm room with a pile of tangerines is a picture of winter itself. You see it in dramas, on TV ads and in almost every living room. The floor is warm, the box stays cool by the door, and you take a few at a time.',
      },
      {
        type: 'p',
        text: 'Markets, supermarkets and fruit trucks sell them in boxes and in red net bags. One tip from Korean homes: when you open a box, take them all out and check them. One soft or mouldy tangerine spoils the ones next to it. Throw that one away whole, and keep the rest somewhere cool.',
      },
      {
        type: 'p',
        text: "Eat a lot of them and your **palms can turn a little yellow**. Koreans joke about it every winter. It comes from **beta-carotene**, the same colour as in carrots, and it is harmless. It fades when you eat fewer. If the whites of your eyes turn yellow too, that is something else, and you should see a doctor.",
      },
      { type: 'space' },
      { type: 'h', icon: 'scissors', text: 'Picking your own on Jeju' },
      {
        type: 'img',
        src: 'jeju-olle-7-tangerine-field.jpg',
        alt: 'A wide field of small orange-fruited trees in front of a farm shed and tall dark trees, under a grey winter sky',
        caption: 'A tangerine field along Olle route 7, at the end of January.',
        href: 'https://commons.wikimedia.org/wiki/File:Jejuolle-route-07(4).jpg',
        credit: { author: 'Jeju Olle Foundation', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'The outdoor tangerine season runs from about **mid-October to January**. Most picking farms are around **Seogwipo** (서귀포), on the south side of the island, where the winter is milder. Look for the words **gamgyul ttagi** (감귤따기), "tangerine picking", on signs by the road.',
      },
      {
        type: 'p',
        text: 'The cheapest one I found is the **Citrus Museum** (감귤박물관) in Seogwipo, which has its own orchards. Last winter it ran picking every day in December for **₩5,000** a person. Staff show you how, you eat some under the trees, and you take home about **1 kg** that you picked yourself. There is no picking when it rains. This winter\'s dates were not out when I wrote this, so check before you go.',
      },
      {
        type: 'p',
        text: 'Private farms charge more, roughly **₩5,000 to ₩20,000**, and some add extras like a small monorail ride or tea. Most give you a basket and a pair of scissors.',
      },
      {
        type: 'p',
        text: 'Cut the stem short and flat, right at the top of the fruit. Farmers say the little green star on top must stay whole. A long stem also pokes holes in the other tangerines in your bag.',
      },
      {
        type: 'p',
        text: 'When I walked **Olle routes 5, 6 and 7**, the paths went past stone walls with orange trees behind them, in fog and drizzle. Even on a grey day you could see the orange from far away.',
      },
      {
        type: 'route',
        cityId: 'jeju',
        pathId: 'jeju-olle-trail',
        text: 'Olle routes 5 to 7 on our map: the warm south coast of Seogwipo, where most of the tangerine fields are.',
      },
      { type: 'space' },
      { type: 'h', icon: 'mountain', text: 'Hallabong after New Year' },
      {
        type: 'img',
        src: 'jeju-hallabong-tree.jpg',
        alt: 'Big bright orange hallabong fruits with a bump on top, hanging on a leafy tree',
        caption: 'Hallabong on Jeju. See the bump on top?',
        href: 'https://commons.wikimedia.org/wiki/File:Jeju_hallabong.jpg',
        credit: { author: 'Matt Kieffer', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Gyul is not the only one. After New Year come the bigger kinds, and the famous one is **hallabong** (한라봉). It has a bump on top, and Koreans say it looks like **Hallasan**, the mountain in the middle of Jeju. That is where the name comes from. In America the same fruit is sold as **Sumo citrus**.',
      },
      {
        type: 'p',
        text: 'Its main harvest starts in **January**, and a lot of it is sold before **Seollal** (설날), the Lunar New Year, when people give boxes as gifts. You will also see **cheonhyehyang** (천혜향), whose name means "a scent from heaven", and **redhyang** (레드향), with a deep red-orange skin that peels easily.',
      },
      {
        type: 'p',
        text: 'One thing to know: eat them in Korea. Most countries, the US and the EU countries too, do not let travellers bring in fresh fruit, so a box in your suitcase will be taken at the airport.',
      },
      {
        type: 'p',
        text: 'I still like eating gyul the old way best, on a warm floor under a blanket, with the box close by.',
      },
    ],
  },
  {
    id: '2026-12-11-1729',
    title: 'Ice skating in Seoul: the Seoul Plaza rink for ₩1,000, open past midnight',
    description:
      'The Seoul Plaza ice rink runs 18 Dec 2026 to 9 Feb 2027: ₩1,000 with skates and helmet, open past midnight on weekends, and how to book from abroad.',
    teaser: 'Skates, a helmet and an hour on the ice for a thousand won.',
    icon: 'ice_skate',
    date: '2026-12-11',
    updated: '2026-12-11',
    keywords: ['IceSkating', 'SeoulPlaza', 'SeoulOnIce', 'SeoulWinter', 'SeoulInDecember', 'Deoksugung', 'DateNightSeoul', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'seoul-plaza-rink-night.jpg',
        alt: 'People skating at night on the Seoul Plaza ice rink, with a lit Christmas tree and office towers behind',
        caption: 'The Seoul Plaza rink at night, with the Christmas tree behind.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea-Seoul-City_Hall_ice_rink-01.jpg',
        credit: { author: 'LWY', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Every winter, the big lawn in front of **Seoul City Hall** turns into an outdoor ice rink. This season it opens on **18 December 2026** and runs to **9 February 2027**, under a new name: **Seoul On Ice**.',
      },
      {
        type: 'p',
        text: "A session costs **₩1,000**, and that includes the skates, a helmet and knee pads. It is the same price as when the rink first opened. I can't think of anything cheaper to do in the middle of Seoul.",
      },
      {
        type: 'p',
        text: 'I skated a lot as a kid. It started when my grandpa gave me a pair of used **speed skates**. Speed skates have long, thin blades, so they are hard to balance on. I fell down so many times, but little by little I could ride them.',
      },
      {
        type: 'p',
        text: 'When I was a high school student, I went skating again. This time it was on **figure skates**, and they were much easier and more comfortable.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'admission_tickets', text: 'What ₩1,000 gets you' },
      {
        type: 'p',
        text: 'Each session takes up to **600 skaters**. You pick a session, put on the rental skates and helmet, and go.',
      },
      {
        type: 'p',
        text: 'If you are visiting Korea, you can book online through **Naver Booking** (네이버 예약). Short-stay foreigners verify themselves with their **passport**, so you do not need a Korean ID. There is a ticket office at the rink too, but sessions can fill up, so on a Friday night I would book ahead.',
      },
      {
        type: 'p',
        text: 'You will not be the only foreigner on the ice. Last winter, more than a quarter of all skaters came from abroad.',
      },
      {
        type: 'img',
        src: 'seoul-plaza-rink-sunny.jpg',
        alt: 'Skaters in colourful jackets on the Seoul Plaza rink on a sunny winter day, with tall office buildings around',
        caption: 'A sunny day on the Seoul Plaza rink.',
        href: 'https://commons.wikimedia.org/wiki/File:Seoul_Plaza_IceSatingRink_20150106_04_(15598454063).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      { type: 'space' },
      { type: 'h', icon: 'christmas_tree', text: 'Skating past midnight' },
      {
        type: 'p',
        text: 'This season the rink stays open late. On **Fridays and Saturdays** it closes at **00:30**, after midnight. On **Christmas Eve** and **New Year\'s Eve** it stays open until **01:00**.',
      },
      {
        type: 'p',
        text: "That makes it an easy date. Christmas in Korea is a couples' holiday ([my Christmas post](https://koreatravelpath.com/blog/2026-11-26-1750/) has the places that light up), and an hour on the ice in front of City Hall fits right in.",
      },
      {
        type: 'p',
        text: 'The side facing **Deoksugung** (덕수궁) is open this year, behind a clear wall, so you look toward the palace from the ice. After skating, you can walk the stone-wall road along the palace under the lamps.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-palaces',
        text: 'Deoksugung and its stone-wall road are on our Seoul palaces map, a few steps from the rink.',
      },
      {
        type: 'p',
        text: "There is also a **strawberry market** by the rink, and a shop with goods of **Haechi** (해치), Seoul's mascot.",
      },
      { type: 'space' },
      { type: 'h', icon: 'scarf', text: 'Before you go' },
      {
        type: 'img',
        src: 'seoul-plaza-rink-city-hall.jpg',
        alt: 'Children and adults skating in front of the old stone City Hall building in Seoul, under a blue sky',
        caption: 'Skating in front of the old City Hall building.',
        href: 'https://commons.wikimedia.org/wiki/File:Seoul_Plaza_IceSatingRink_20150106_01_(16218310495).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'list',
        items: [
          '**Getting there**: **City Hall Station** (시청역) on subway lines 1 and 2 is right next to the plaza. This year the ticket office and skate rental are on the south side, near the City Hall crossroads.',
          '**Gloves**: wear them. When you fall, your hands go down on the ice first.',
          '**Clothes**: warm but light. A short padded jacket is easier to move in than a long one.',
          '**Weather**: the rink closes in bad weather and on days with a high fine dust alert.',
          "**Questions**: Seoul's city helpline **120** (+82-2-120 from a foreign phone) answers in English.",
        ],
      },
      {
        type: 'p',
        text: 'If you have never skated, do not worry. Most people there just go round slowly, holding on to the wall or to each other.',
      },
    ],
  },
  {
    id: '2026-12-10-1733',
    title: 'Ice fishing in Korea: the Pyeongchang Trout Festival in January, by KTX from Seoul',
    description:
      'The Pyeongchang Trout Festival runs 8 January to 9 February 2027: ice fishing on a frozen river, bare-hand catching, sledding, and how to get there by KTX.',
    teaser: 'Sit by a hole in the ice and wait for a trout.',
    icon: 'fishing_pole',
    date: '2026-12-10',
    updated: '2026-12-27',
    keywords: ['IceFishing', 'PyeongchangTroutFestival', 'KoreaWinterFestival', 'Pyeongchang', 'Gangwon', 'KoreaInJanuary', 'Hwacheon', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'trout-festival-ice-letters.jpg',
        alt: 'Big letters carved from ice spelling TROUT FESTIVAL, standing in the snow with frosted trees and mountains behind',
        caption: 'The ice letters at the Pyeongchang Trout Festival in Jinbu.',
        href: 'https://commons.wikimedia.org/wiki/File:Pyeongchang_Trout_Festival_(3).jpg',
        credit: { author: 'Christian Bolz', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Every January, rivers in Gangwon-do freeze hard enough to walk on. Then thousands of people sit on the ice, each one over a small round hole, and wait for a fish. Koreans call it **eoreum-naksi** (얼음낚시), ice fishing, and in January whole festivals are built around it.',
      },
      {
        type: 'p',
        text: 'The easiest one to reach without a car is the **Pyeongchang Trout Festival** (평창송어축제). This winter it runs from **8 January to 9 February 2027**, every day from 09:00 to 17:00, on the frozen **Odaecheon** (오대천) stream in Jinbu. On the last day it closes at 14:00. It was meant to open on 1 January, but the ice came late, so check [the festival site](https://festival700.or.kr/) before you go.',
      },
      {
        type: 'p',
        text: 'To me, a snowy mountain is always pretty. Here you get the snow, the mountains and a frozen river in one place, about an hour and a half from Seoul.',
      },
      {
        type: 'p',
        text: "I went fishing only once as a kid, normal fishing with my father. I don't remember much of it. But I do remember going to an ice festival with my parents. I touched an igloo, and we made a snowman there together.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'ice_cube', text: 'Fishing on the ice' },
      {
        type: 'img',
        src: 'trout-festival-rods-on-ice.jpg',
        alt: 'Two short ice fishing rods and a small green scoop net lying on the snowy ice of a frozen river',
        caption: 'Short ice fishing rods and a scoop for the hole, Pyeongchang.',
        href: 'https://commons.wikimedia.org/wiki/File:Pyeongchang_Trout_Festival_01_(32736524625).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'With an ice fishing ticket you get your own hole in the ice. You do need a rod, and the festival does not lend them. Bring one, or buy a short ice rod at the shop on site. Live bait is not allowed.',
      },
      {
        type: 'p',
        text: "On last season's price list, ice fishing cost **₩25,000** for adults and ₩20,000 for primary school kids. Children who are not at school yet go in free with a parent. Check the festival site for this year's prices before you go.",
      },
      {
        type: 'list',
        items: [
          '**Tent fishing**: your own small tent on the ice, out of the wind. It is the only ticket you can book ahead. As a foreigner, you book it by phone: +82-33-336-4000.',
          '**Indoor fishing**: a warm room with a pool, a free rod and **one fish guaranteed**. Good for kids, or if you get cold easily.',
          '**Bare-hand catching**, maenson-japgi (맨손잡기): you get into a cold pool in a T-shirt and shorts and catch a trout with your hands. Clothes, shoes, a towel and a locker come with the ticket.',
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Eating what you catch' },
      {
        type: 'p',
        text: 'This is the best part. Take your trout to the food village, and they clean and cook it for you for an extra fee. You can have it as raw slices, [songeo-hoe](https://www.google.com/search?tbm=isch&q=%EC%86%A1%EC%96%B4%ED%9A%8C) (송어회), or grilled with salt, [songeo-gui](https://www.google.com/search?tbm=isch&q=%EC%86%A1%EC%96%B4%EA%B5%AC%EC%9D%B4) (송어구이).',
      },
      {
        type: 'p',
        text: 'If you catch nothing, the restaurants there sell trout dishes too, from sashimi on rice to a spicy fish stew. You may take home two trout a day per person.',
      },
      {
        type: 'img',
        src: 'trout-festival-sledding-river.jpg',
        alt: 'People sledding on a wide frozen river in low winter sun, with mountains and a long snow slide behind them',
        caption: 'Sledding on the frozen river, with the snow slide behind.',
        href: 'https://commons.wikimedia.org/wiki/File:Pyeongchang_Trout_Festival_(4).jpg',
        credit: { author: 'Christian Bolz', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Between rounds of fishing there are rides on the snow and ice: a long snow sled, snow rafting, ice bikes, ice karts and old wooden sleds you push with sticks. Each ride costs a few thousand won, or you buy one pass for all of them.',
      },
      { type: 'space' },
      { type: 'h', icon: 'train', text: 'Getting there by KTX' },
      {
        type: 'p',
        text: 'Take the KTX to **Jinbu (Odaesan)** station. It is about 1 hour 20 minutes from **Cheongnyangni** and 1 hour 40 minutes from **Seoul Station**. I always take the fastest train to save time, so I would go from Cheongnyangni. From Jinbu station a taxi to the festival takes about ten minutes.',
      },
      {
        type: 'p',
        text: 'Buses also run from Dong Seoul terminal to Jinbu every 30 to 60 minutes. Go early in the morning, so you get more hours on the river.',
      },
      {
        type: 'p',
        text: 'Dress for real cold. Pyeongchang in January is often well below zero, and sitting still on ice is colder than walking. Wear a long padded coat, thick socks and gloves you can still move your fingers in.',
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'winter-trekking',
        text: 'The festival is on our Gangwon winter map, with the Odaesan fir forest and the snowy hills of Daegwallyeong nearby.',
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'The bigger one: Hwacheon' },
      {
        type: 'img',
        src: 'hwacheon-ice-fishing-crowd.jpg',
        alt: 'Hundreds of people ice fishing in rows on a wide frozen river, with a snowy mountain behind',
        caption: 'Ice fishing at the Hwacheon Sancheoneo Ice Festival, January 2023.',
        href: 'https://commons.wikimedia.org/wiki/File:Hwacheon_Sancheoneo_Ice_Festival_01_(52620586388).jpg',
        credit: { author: 'Republic of Korea (Korea.net)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'The most famous ice fishing festival in Korea is the **Hwacheon Sancheoneo Ice Festival** (화천산천어축제), from **9 to 31 January 2027** on the Hwacheon stream. Sancheoneo (산천어) is a mountain trout. The festival is much bigger, and it has its own fishing area and grilling area just for foreign visitors.',
      },
      {
        type: 'p',
        text: 'It is harder to reach, though. There is no train, and the bus from Dong Seoul terminal takes more than three hours each way. For a day trip from Seoul, I would pick Pyeongchang.',
      },
    ],
  },
  {
    id: '2026-12-09-1607',
    title: 'Goblin filming locations in Korea: the breakwater, the fir forest, Kim Shin’s house and more',
    description:
      'Where Goblin was filmed in Korea: the Jumunjin breakwater, the snowy fir forest at Woljeongsa, Kim Shin’s house in Seoul, Incheon and Anseong.',
    teaser: 'Blow out a candle and see who turns up.',
    icon: 'candle',
    date: '2026-12-09',
    updated: '2026-12-09',
    keywords: ['Goblin', 'GoblinKDrama', 'GoblinFilmingLocations', 'KDrama', 'GongYoo', 'Jumunjin', 'Woljeongsa', 'Unhyeongung', 'Incheon', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'goblin-seongnamsa-steps.jpg',
        alt: 'Stone steps climbing between round green shrubs to the main hall of Seongnamsa temple in Anseong',
        caption: 'The stone steps up to the main hall of Seongnamsa in Anseong.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%95%88%EC%84%B1_%EC%84%9D%EB%82%A8%EC%82%AC_%EB%8C%80%EC%9B%85%EC%A0%84.jpg',
        credit: { author: 'Academy of Korean Studies (Yu Nam-hae)', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "I watched **Goblin** (도깨비) in 2017, alone, in Korea. Everyone was talking about it, and the songs were playing everywhere. Every winter I think of it again.",
      },
      {
        type: 'p',
        text: "It's a fantasy romance from tvN, 16 episodes, first shown in the winter of 2016. **Kim Shin** (Gong Yoo) was a general more than 900 years ago. Now he is a goblin with a sword stuck in his chest, and only his bride can pull it out. Then he meets a high-school girl, **Ji Eun-tak** (Kim Go-eun). A Grim Reaper (Lee Dong-wook) lives in his house too. This summer, ten years on, tvN sent the cast on a trip together for an anniversary show.",
      },
      {
        type: 'video',
        id: 'y1ClsA-zt-I',
        title: 'Guardian: The Lonely and Great God (Goblin), official trailer',
        caption: 'The official trailer. Video: CJ ENM Global on YouTube.',
      },
      {
        type: 'p',
        text: "Almost every place in the drama is real. Here they are by region, so you can pick the ones on your way.",
      },
      { type: 'space' },
      { type: 'h', text: 'Gangwon: the breakwater and the fir forest', icon: 'water_wave' },
      {
        type: 'p',
        text: "The scene everyone remembers is in the first episode. It's Eun-tak's birthday, she is alone by the sea, and she blows out a candle. The goblin appears with a bunch of **buckwheat flowers**, **memilkkot** (메밀꽃). She asks what the flowers mean. He says: lover.",
      },
      {
        type: 'p',
        text: "That was filmed on the breakwater at **Yeongjin Beach** (영진해변) in Jumunjin, north of Gangneung, in October 2016. During the shoot the sea came over the breakwater, and the crew had to move in a hurry. I went there once. I don't remember the year anymore, only that it was cold and grey, and I didn't bring flowers. People were waiting at the end of the breakwater to take their photo one by one.",
      },
      {
        type: 'img',
        src: 'goblin-yeongjin-beach.jpg',
        alt: 'A wide view of Yeongjin Beach in Jumunjin on a grey winter day, with people on the sand and the Goblin breakwater on the right',
        caption: 'Yeongjin Beach in Jumunjin, December 2016, a few weeks after Goblin started. The breakwater is on the right.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%98%81%EC%A7%84%ED%95%B4%EB%B3%80_2016-12-18_12.41.41.jpg',
        credit: { author: 'Choe Kwangmo', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'gangneung',
        text: 'Our Gangneung map, with the Goblin breakwater, the fish market and the BTS bus stop',
      },
      {
        type: 'p',
        text: "Inland, in Odaesan, the [fir forest path to Woljeongsa](https://www.google.com/search?tbm=isch&q=%EC%9B%94%EC%A0%95%EC%82%AC%20%EC%A0%84%EB%82%98%EB%AC%B4%EC%88%B2%EA%B8%B8%20%EB%88%88) (월정사 전나무숲길) is where Kim Shin and Eun-tak confess their love in the snow. It's about 1 km of flat path under some 1,700 tall firs, from the temple gate to the bridge. Go after a snowfall, early in the morning, and it looks just like the drama.",
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'winter-trekking',
        text: 'Our Gangwon winter map, with the fir forest path and how to get there from Jinbu station',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Seoul: Kim Shin’s house and the Grim Reaper’s wall', icon: 'house_with_garden' },
      {
        type: 'p',
        text: "The goblin's house is the [Western-style Yanggwan](https://www.google.com/search?tbm=isch&q=%EC%9A%B4%ED%98%84%EA%B6%81%20%EC%96%91%EA%B4%80%20%EB%8F%84%EA%B9%A8%EB%B9%84) (양관) of **Unhyeongung** (운현궁) in Jongno. It now stands on a university campus, so you can only see it from outside the Unhyeongung wall. Unhyeongung itself, a royal family home, is open to visit.",
      },
      {
        type: 'img',
        src: 'goblin-gwanghwamun-snow.jpg',
        alt: 'Gwanghwamun Gate in falling snow, with a snow-covered stone haetae statue in front and city buildings behind',
        caption: 'Gwanghwamun in the snow. In the second episode Kim Shin and Eun-tak walk past it, back from Quebec.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea_Seoul_Snow_23.jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "The goblin can open a door and step out anywhere in the world. Their trip abroad was filmed in Quebec City in Canada, and when they come back through the door, they step out by **Gyeongbokgung** and walk past Gwanghwamun Gate. Close by in Bukchon, [Gamgodang-gil](https://www.google.com/search?tbm=isch&q=%EA%B0%90%EA%B3%A0%EB%8B%B9%EA%B8%B8) (감고당길) is the lane where Kim Shin and Eun-tak first pass each other.",
      },
      {
        type: 'p',
        text: "My favourite character is the Grim Reaper. He's gloomy, but he's funny, and he's sad at the same time. He has no memory of his past life, and he falls for **Sunny**, who runs a chicken restaurant. Their sad first kiss was filmed in [Samcheong-dong](https://www.google.com/search?tbm=isch&q=%EC%82%BC%EC%B2%AD%EB%8F%99%20%EB%8F%84%EA%B9%A8%EB%B9%84%20%EC%A0%80%EC%8A%B9%EC%82%AC%EC%9E%90%20%EC%8D%A8%EB%8B%88) (삼청동), just up the road.",
      },
      {
        type: 'img',
        src: 'goblin-deoksugung-wall.jpg',
        alt: 'The stone-wall road along Deoksugung palace at night, with coloured paper lanterns in the trees and a woman walking beside the wall',
        caption: 'Deoksugung’s stone-wall road on an autumn evening.',
        href: 'https://commons.wikimedia.org/wiki/File:%EB%B0%A4%EC%9D%98_%EB%8D%95%EC%88%98%EA%B6%81_%EB%8F%8C%EB%8B%B4%EA%B8%B8.jpg',
        credit: { author: 'Sungslim', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "His scenes also take you to **Deoksugung Doldam-gil** (덕수궁 돌담길), the road along the old wall of Deoksugung palace. Of course I've walked it too. It's in the middle of the city, but along the wall it feels quiet. The palace stays open until nine in the evening.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-palaces',
        text: 'Our Seoul palaces map, with Gyeongbokgung, Deoksugung and the stone-wall road',
      },
      { type: 'space' },
      { type: 'h', text: 'Incheon and Anseong', icon: 'red_paper_lantern' },
      {
        type: 'p',
        text: "Eun-tak's neighbourhood was filmed in old Incheon, and you can walk most of it in an afternoon from Incheon Station:",
      },
      {
        type: 'list',
        items: [
          '🌳 [Jayu Park](https://www.google.com/search?tbm=isch&q=%EC%9D%B8%EC%B2%9C%20%EC%9E%90%EC%9C%A0%EA%B3%B5%EC%9B%90%20%EB%8F%84%EA%B9%A8%EB%B9%84) (자유공원), Freedom Park, on the hill above China Town, where Kim Shin and Eun-tak go for a walk in episode 6.',
          '🏛️ [Jemulpo Club](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EB%AC%BC%ED%8F%AC%EA%B5%AC%EB%9D%BD%EB%B6%80) (제물포구락부), a red-brick club house from 1901 just below the park. Entry costs nothing, 09:30 to 17:30, {red:closed on Mondays}.',
          '📚 [Hanmi Bookstore](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EB%AF%B8%EC%84%9C%EC%A0%90%20%EB%B0%B0%EB%8B%A4%EB%A6%AC) (한미서점), the yellow second-hand bookshop on Baedari book street. It is still a working shop, and a sign asks visitors to take photos from outside.',
          '🏘️ [Songhyeon Park](https://www.google.com/search?tbm=isch&q=%EC%86%A1%ED%98%84%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90%20%EB%8F%84%EA%B9%A8%EB%B9%84) (송현근린공원), about 20 minutes on foot from the bookshops: the lane in front of Eun-tak’s home.',
          '🌊 [Cheongna Lake Park](https://www.google.com/search?tbm=isch&q=%EC%B2%AD%EB%9D%BC%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90%20%EB%8F%84%EA%B9%A8%EB%B9%84) (청라호수공원), further west, for their long talks in episodes 4 and 13.',
        ],
      },
      {
        type: 'p',
        text: "South of Seoul, in Anseong, the small mountain temple [Seongnamsa](https://www.google.com/search?tbm=isch&q=%EC%95%88%EC%84%B1%20%EC%84%9D%EB%82%A8%EC%82%AC%20%EB%8F%84%EA%B9%A8%EB%B9%84%20%EA%B3%84%EB%8B%A8) (석남사) is where the goblin keeps a memorial tablet for his sister, and it's linked to the scene with the sky lanterns. The stone steps up to the main hall are the spot fans come for, and a small sign in the temple marks the filming. Fans also list the Catholic shrine [Mirinae Holy Site](https://www.google.com/search?tbm=isch&q=%EC%95%88%EC%84%B1%20%EB%AF%B8%EB%A6%AC%EB%82%B4%EC%84%B1%EC%A7%80) (미리내성지) nearby, so the two make one day out.",
      },
      {
        type: 'route',
        cityId: 'theme',
        pathId: 'k-drama-shooting-spots',
        text: 'Our K-drama map, with the Goblin spots and 20 more filming locations',
      },
      { type: 'space' },
      { type: 'h', text: 'The songs', icon: 'musical_note' },
      {
        type: 'p',
        text: "The music was so popular. It was stuck in my head for weeks. [Stay With Me](https://youtu.be/pcKR0LPwoYs) by **Chanyeol** of EXO and **Punch** was the first song released for the drama, and in 2024 its music video became the first from a K-drama soundtrack to pass 500 million views on YouTube. **Beautiful** by **Crush** plays from the very first episode.",
      },
      {
        type: 'p',
        text: "Ailee's first-snow song came first on every big Korean chart at the end of January 2017, a week after the last episode. I wrote about that one in [my first-snow post](https://koreatravelpath.com/blog/2026-11-17-1720/).",
      },
      {
        type: 'p',
        text: "If you haven't seen it yet, watch it in winter. The scenes I loved most are the flowers on the breakwater, the red door, the first snow, and the moment the old general's loyalty is finally paid back in the present day.",
      },
    ],
  },
  {
    id: '2026-12-08-2207',
    title: "Hoppang: the hot steamed buns in every Korean convenience store's steamer",
    description:
      "What hoppang is, what's inside (red bean, vegetable, pizza), how to eat one without burning your tongue, and where to buy it in Korea in winter.",
    teaser: 'The bread you have to blow on before you bite.',
    icon: 'dumpling',
    date: '2026-12-08',
    updated: '2026-12-08',
    keywords: ['Hoppang', 'Jjinppang', 'SteamedBun', 'KoreanSnack', 'ConvenienceStore', 'KoreaWinter', 'KoreanFood', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'hoppang-red-bean.jpg',
        alt: 'A white steamed bun torn in two, showing a thick dark red bean filling inside',
        caption: 'A red bean hoppang, torn in half.',
        href: 'https://commons.wikimedia.org/wiki/File:%ED%98%B8%EB%B9%B5_01_02.jpg',
        credit: { author: 'National Institute of Korean Language', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'When the air turns cold in Korea, a round glass steamer appears next to the counter in convenience stores. Inside, soft white buns sit on the racks, warm and a little damp from the steam. That is **hoppang** (호빵).',
      },
      {
        type: 'p',
        text: 'The name is simple. **Ho** (호) is the sound you make when you blow on something hot, and **ppang** (빵) means bread. So it is the bread you blow on before you bite.',
      },
      {
        type: 'p',
        text: 'For me hoppang is a winter thing. When I was at school, I bought one at the small corner shop on the way home. These days I just get it at a convenience store. It is easier, and there is one on almost every corner.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'bread', text: "What's inside" },
      {
        type: 'p',
        text: 'Hoppang is the packaged version of **jjinppang** (찐빵), Korean steamed bread. The dough is soft, white and a little sweet, and the filling sits in the middle. Koreans have been buying it every winter for more than fifty years, and the name now means almost any steamed bun like this.',
      },
      {
        type: 'list',
        items: [
          '**Danpat** (단팥), sweet red bean paste: the classic one.',
          '**Yachae** (야채), vegetable: a savoury filling, a bit like the inside of a dumpling.',
          '**Pizza** (피자): tomato sauce and cheese, for people who want something salty.',
        ],
      },
      {
        type: 'p',
        text: 'Every winter there are new flavours as well. This year the company that made the first hoppang brought out twenty new ones, with fillings like taco, basil cheese and taro milk tea. The convenience store chains sell their own too, from a spicy pizza bun to a curry one.',
      },
      {
        type: 'p',
        text: 'I like both red bean and vegetable. Sometimes, not often, I take a pizza one.',
      },
      { type: 'space' },
      { type: 'h', icon: 'glass_of_milk', text: 'How I eat it' },
      {
        type: 'img',
        src: 'hoppang-whole.jpg',
        alt: 'A single round white steamed bun with a soft, wrinkled top on a white background',
        caption: 'A whole hoppang, fresh from the steamer.',
        href: 'https://commons.wikimedia.org/wiki/File:%ED%98%B8%EB%B9%B5_01_01.jpg',
        credit: { author: 'National Institute of Korean Language', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'Each bun sits on a thin sheet of paper. Peel it off the bottom first.',
      },
      {
        type: 'p',
        text: 'Then I eat the bottom half first and leave the top for later, because the filling inside is really hot. If you bite straight into the middle, you will burn your tongue. Blow on it, like the name says.',
      },
      {
        type: 'p',
        text: "The funny thing is, I like to drink milk with it. A hot red bean bun and a glass of cold milk go really well together, at least for me.",
      },
      { type: 'space' },
      { type: 'h', icon: 'convenience_store', text: 'Where to buy one' },
      {
        type: 'img',
        src: 'hoppang-steamer.jpg',
        alt: 'A round red and glass bun steamer with metal racks, standing on the counter of a convenience store',
        caption: 'The hoppang steamer on a convenience store counter.',
        href: 'https://commons.wikimedia.org/wiki/File:Hoppang_machine.jpg',
        credit: { author: 'TFurban', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'At a **convenience store** (편의점, pyeonuijeom) the buns wait in the glass steamer by the counter, so you get one hot right away. This winter one bun costs about **₩1,500 to ₩1,900**, and there is often a **2+1** deal: buy two and the third is free.',
      },
      {
        type: 'p',
        text: 'Supermarkets sell packs of hoppang to warm up at home in the microwave. We did that at home too. At a **traditional market** (전통시장, jeontong sijang) you can find bigger handmade jjinppang, often steamed right at the stall. Sometimes we bought them there too.',
      },
      {
        type: 'p',
        text: "The most famous jjinppang comes from **Anheung** (안흥) in Hoengseong, Gangwon-do. The dough rises with **makgeolli** (막걸리), Korean rice wine, and travellers on the old road to the East Sea used to stop there for a bun.",
      },
      {
        type: 'p',
        text: 'Outside Korea it is harder. I bought hoppang once at the Asia mart in Berlin, but it was too pricey. So for me it is something I eat in Korea.',
      },
      {
        type: 'p',
        text: "If you are in Korea this winter, walk into a convenience store on a cold evening and take one from the steamer. Red bean if it's your first time.",
      },
    ],
  },
  {
    id: '2026-12-07-1745',
    title: 'Yuja-cha: the Korean winter tea for a sore throat, and the jar worth taking home',
    description:
      'What yuja-cha (Korean citron tea) is, why Koreans make it when someone catches a cold, how to drink it, and how to bring a jar home.',
    teaser: 'The cup a Korean family makes you when you catch a cold.',
    icon: 'hot_beverage',
    date: '2026-12-07',
    updated: '2026-12-07',
    keywords: ['Yujacha', 'YujaTea', 'CitronTea', 'Yuzu', 'KoreanTea', 'KoreaWinter', 'KoreanFood', 'Goheung', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'yuja-tea-seoul-cafe.jpg',
        alt: 'A wide white cup of pale yellow yuja tea on a wooden saucer, with thin strips of citron peel floating in it, on a café tray',
        caption: 'A cup of yuja-cha in a Seoul café, with the thin strips of peel in the tea.',
        href: 'https://commons.wikimedia.org/wiki/File:Korean_yuja_tea.jpg',
        credit: { author: 'Drew Lietzow', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Korean_yuja_tea.jpg', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'When someone in a Korean home catches a cold in winter, a jar comes out of the fridge. Someone spoons a thick orange marmalade into a mug, pours hot water over it and hands it to you. That is **yuja-cha** (유자차), Korean citron tea.',
      },
      {
        type: 'p',
        text: "When I had a cold as a kid, there was always a cup of it waiting for me. It's sweet, a little sour and a little bitter, and it smells like a very fragrant lemon. I held the mug with both hands and drank it slowly. The soft peel at the bottom I always ate last.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'tangerine', text: 'What yuja is' },
      {
        type: 'p',
        text: "**Yuja** (유자) is a small, bumpy yellow citrus. You may know it by its Japanese name, yuzu. It's the same fruit. It is too sour and too full of seeds to eat like a mandarin, so in Korea it goes into a jar with sugar.",
      },
      {
        type: 'p',
        text: 'Most of it grows on the warm south coast. **Goheung** (고흥) in South Jeolla grows about 60 percent of Korea\'s yuja, and the farmers pick it in November. So late autumn is when the fresh yuja arrives and many families make a new jar.',
      },
      {
        type: 'p',
        text: "The fruit is rich in vitamin C, and that's the old reason Koreans drink it for a cold. I can't promise it cures anything. But a hot, sweet drink is really kind to a sore throat, and it warms you up from the inside.",
      },
      { type: 'space' },
      { type: 'h', icon: 'teacup_without_handle', text: 'How you make it and drink it' },
      {
        type: 'img',
        src: 'yuja-tea-and-marmalade.jpg',
        alt: 'A small bowl of golden yuja marmalade full of peel strips, next to a glass mug of yuja tea',
        caption: 'Yuja marmalade, yuja-cheong (유자청), and the tea made from it.',
        href: 'https://commons.wikimedia.org/wiki/File:Yujacha.jpg',
        credit: { author: 'National Institute of Korean Language', license: 'CC BY-SA 2.0 KR', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: 'The jar holds **yuja-cheong** (유자청), a kind of marmalade. The whole fruit is sliced thin, peel and all, and packed with about the same weight of sugar or honey. After a while the sugar melts into a golden syrup full of soft peel.',
      },
      {
        type: 'p',
        text: 'To make a cup, stir two or three spoonfuls into hot water. The peel sinks, and most people eat it at the end with the spoon. It tastes a bit like candied lemon peel.',
      },
      {
        type: 'p',
        text: "You don't need a Korean kitchen to try it. Most Korean cafés have yuja-cha on the menu in winter, next to ginger tea and jujube tea. In summer the same marmalade becomes **yuja ade** (유자에이드), with ice and sparkling water. At home people also stir it into black tea or spread it on toast like jam.",
      },
      { type: 'space' },
      { type: 'h', icon: 'shopping_bags', text: 'Taking a jar home' },
      {
        type: 'img',
        src: 'yuja-tea-jar.jpg',
        alt: 'A glass jar of yuja tea marmalade with a gold lid and a label reading Yuzu Tea, Traditional Korean Tea',
        caption: 'A jar for export, labelled "Yuzu Tea" in English and yuja-cha (유자차) in Korean.',
        href: "https://commons.wikimedia.org/wiki/File:T'Best_Yuzu_Tea.jpg",
        credit: { author: 'Achim Raschka', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "A jar of yuja-cha is one of the easiest food gifts to take home from Korea. Every supermarket has a shelf of them, often labelled **honey citron tea** in English, and some mix in ginger. Online, a 1 kg jar costs roughly ₩7,000 to ₩11,000.",
      },
      {
        type: 'list',
        items: [
          "**Put it in your checked bag.** On international flights, liquids and pastes over 100 ml can't go in your hand luggage, and a jar of marmalade counts as one. Wrap it in clothes and put it in a plastic bag in case the lid leaks.",
          '**Keep it in the fridge once it is open.** It keeps for months there.',
        ],
      },
      {
        type: 'p',
        text: "You can find it abroad too. In Berlin I sometimes buy a jar at the Asia mart. On a grey winter afternoon a cup of it tastes like home.",
      },
      {
        type: 'p',
        text: "If you are in Korea this winter and feel a cold coming, order a hot yuja-cha in any café. It's the first thing my family would make for you.",
      },
    ],
  },
  {
    id: '2026-12-06-1912',
    title: 'Ondol: why Korean floors are warm, and why everyone sits on them',
    description:
      "What ondol is, how Korea's heated floors work from the old fire hole to today's apartments, and what it means for a winter stay in Korea.",
    teaser: 'In a Korean home, the warmest seat is the floor.',
    icon: 'fire',
    date: '2026-12-06',
    updated: '2026-12-06',
    keywords: ['Ondol', 'KoreanCulture', 'HeatedFloor', 'Hanok', 'Yeontan', 'KoreaWinter', 'KoreanHome', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'ondol-fire-hole-woodburn.jpg',
        alt: 'A woodburned picture of a hanok wall with a paper window and a lattice door; below it, a woman in a headscarf crouches by a small stone fire hole, feeding the fire that heats the room above',
        caption: 'Feeding the fire hole under a hanok room: an ondol scene burned into wood by the woodburning master Kim Yeong-jo, for a heritage calendar.',
        href: 'https://commons.wikimedia.org/wiki/File:2022_%EB%AC%B8%ED%99%94%EC%9C%A0%EC%82%B0_%EB%8B%AC%EB%A0%A5_%EB%82%99%ED%99%94%EC%9E%A5_%EC%9D%B4%EB%AF%B8%EC%A7%80_%EB%82%99%ED%99%94%EC%9E%A5_%EB%B3%B4%EC%9C%A0%EC%9E%90_%EA%B9%80%EC%98%81%EC%A1%B0_%E4%BD%9C_12%EC%9B%94_%EC%98%A8%EB%8F%8C%EB%AC%B8%ED%99%94.jpg',
        credit: { author: 'Cultural Heritage Administration', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "In Korea you take your shoes off at the door, and in winter the first thing you notice is the floor. It's warm. Not a little warm, really warm, like a stone that has been in the sun all day.",
      },
      {
        type: 'p',
        text: "That's **ondol** (온돌), Korea's underfloor heating. The word means \"warm stone\". Koreans have heated their rooms from below for many centuries, and it shaped how we live: we sit on the floor, eat at low tables on the floor and sleep on the floor.",
      },
      {
        type: 'p',
        text: "I grew up on warm floors. Until I moved to Berlin, I never lived in a home without one.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'fire', text: 'How the old ondol works' },
      {
        type: 'p',
        text: "In a traditional house the fire burns in a fire hole, the **agungi** (아궁이), usually in the kitchen, which sits lower than the rooms. The heat and smoke run through channels under flat stones, the **gudeul** (구들), and leave by a chimney on the far side of the house. The stones soak up the heat and keep the room warm long after the fire is out.",
      },
      {
        type: 'p',
        text: "The same fire also boiled the rice in the big iron pot above it. One fire, dinner and a warm room.",
      },
      {
        type: 'p',
        text: "The floor is never warm everywhere. The spot nearest the fire is the **araenmok** (아랫목), the hottest part of the room, and the far side is the **winmok** (윗목). The araenmok went to grandparents and guests. In many homes a bowl of rice waited there under a blanket for whoever came home late.",
      },
      { type: 'space' },
      { type: 'h', icon: 'houses', text: "My grandma's yeontan" },
      {
        type: 'p',
        text: "When I was a baby, I lived in my grandma's hanok. I still remember its big wooden door with a round ring for a handle. As far as I remember, she heated the floor with **yeontan** (연탄), round coal briquettes with holes through them.",
      },
      {
        type: 'p',
        text: "The toilet was out in the front yard, so going there at night in winter was so cold. When I came back, I got under the blanket and put my back flat on the warm floor. I still remember that feeling. I also ate a lot of mandarins on that floor, haha.",
      },
      {
        type: 'photo',
        src: 'yeontan-hanok-yard-ai.jpg',
        alt: 'Round black coal briquettes stacked against a stone wall with a tiled top, in the sunny yard of a hanok with wooden lattice doors and a raised wooden floor',
        caption: 'AI-generated illustration',
      },
      {
        type: 'p',
        text: "A standard yeontan weighs about 3.5 kg and has 22 holes, so it burns slowly and evenly. For decades most Korean homes burned them. Someone had to get up in the night to change the briquette, or the floor went cold by morning.",
      },
      {
        type: 'p',
        text: "They had a dark side too. The gas could leak up through cracks in the floor, and carbon monoxide poisoning was a real fear in those winters. Today only a few older homes still burn yeontan, and every winter volunteers carry briquettes up the steep lanes to them. You also still meet yeontan in barbecue restaurants, where pork is grilled over it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'bed', text: 'Ondol today, and on your trip' },
      {
        type: 'p',
        text: "Now most Korean apartments have hot-water pipes under the floor, heated by a gas boiler. I lived in apartments like that all my life in Korea. The idea hasn't changed: warm floor, shoes off, and the floor is where you sit.",
      },
      {
        type: 'list',
        items: [
          "**Hanok stays:** you sleep on a thin mattress, a **yo** (요), laid on the warm floor. Some rooms get very hot at night, so ask how to turn it down. More in my post on [whether a hanok stay is worth it](https://koreatravelpath.com/blog/2026-11-12-1825/).",
          "**Jjimjilbang:** people lie down right on the heated floor to warm up. How it works is in my [Korean sauna post](https://koreatravelpath.com/blog/2026-11-20-0617/).",
          '**Restaurants with floor seats:** you sit on a cushion at a low table, so wear socks without holes and trousers you can sit cross-legged in.',
          '**A Korean flat or guesthouse:** the floor heating has its own control panel on the wall, often only in Korean. Ask your host which button is which.',
        ],
      },
      {
        type: 'p',
        text: "Floor heating dries the air a lot. In Berlin I'm fine with a radiator, but I don't like dry air, so I always run a humidifier with any heater. In a Korean hotel room, a wet towel hung over a chair helps too.",
      },
      {
        type: 'p',
        text: "If you visit in winter, sit on the floor for a while. It's the warmest place in the room.",
      },
    ],
  },
  {
    id: '2026-12-05-2010',
    title: 'Skiing in Korea without a car: shuttle buses from Seoul and which resort to pick',
    description: 'How to go skiing from Seoul without a car: the train to Elysian Gangchon, shuttle buses to Vivaldi Park, the KTX to Yongpyong and first-day tips.',
    teaser: 'I learned one move on my first day: make an A.',
    icon: 'skier',
    date: '2026-12-05',
    updated: '2026-12-05',
    keywords: ['KoreaSki', 'SkiingInKorea', 'ElysianGangchon', 'VivaldiPark', 'Yongpyong', 'Snowboard', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'yongpyong-ski-slopes.jpg',
        alt: 'A wide view of snowy ski slopes on forested mountains at Yongpyong, with a flat white base area and resort hotels on the right under a blue sky',
        caption: "The slopes at Yongpyong in Pyeongchang, Korea's oldest ski resort.",
        href: 'https://commons.wikimedia.org/wiki/File:Ski_slopes_of_YongPyong_Resort,_2013-03-10.jpg',
        credit: { author: 'Kalatpadai', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "I went skiing in Korea as a university student. None of us had a car, so we took the bus from Seoul, bought an unlimited lift ticket and stayed on the slopes until our legs were shaking.",
      },
      {
        type: 'p',
        text: "You can do the same as a visitor. The ski resorts are a couple of hours from Seoul, and most of them run buses or sit near a train station. The season has already started: **Yongpyong** opened on 22 November and **Elysian Gangchon** on 28 November. Most resorts stay open into March.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'train', text: 'Pick a resort by how you get there' },
      {
        type: 'p',
        text: "Without a car, I'd choose the resort by how easy it is to reach.",
      },
      {
        type: 'list',
        items: [
          "**Elysian Gangchon** in Chuncheon is the easiest. It sits by **Baegyang-ri Station** on the Gyeongchun Line, the train you can catch in eastern Seoul, and in the ski season a free shuttle waits at the exit. It's a smaller resort, good for a first day.",
          "**Vivaldi Park** in Hongcheon is big and busy. This season its shuttle buses run from Seoul, Gyeonggi and Incheon until 1 March. Book a seat on the resort's website before you go.",
          "**Yongpyong** in Pyeongchang is where the Winter Olympics slalom races were held. Take the KTX from **Seoul Station** or **Cheongnyangni** to **Jinbu Station**, then a local bus or a taxi. It's far enough that two days feel better than one.",
        ],
      },
      {
        type: 'p',
        text: "If you don't want to plan anything, book a day tour. One Vivaldi Park package costs about ₩110,000 for the round-trip bus from Hongdae or Euljiro, a 7-hour lift ticket, skis and ski clothes. For about ₩135,000 you also get a one-hour lesson in English. It's for foreign visitors only, so bring your passport, and bring your own gloves and goggles, because they aren't included.",
      },
      { type: 'space' },
      { type: 'h', icon: 'skier', text: 'Make an A with your skis' },
      {
        type: 'p',
        text: "On my first day a friend taught me one thing: make an A with your skis. Tips close together, tails wide apart. That shape slows you down and stops you. In English lessons they call it the pizza.",
      },
      {
        type: 'p',
        text: "I fell a lot anyway. With an unlimited ticket I didn't mind. Every time I fell, I got up, took the lift again and tried once more. By the afternoon I could get down the beginner slope without sitting in the snow.",
      },
      {
        type: 'p',
        text: "Rent your gear at the resort or at the rental shops on the road in. They rent ski jackets and trousers too, so you don't have to pack ski clothes. Underneath, wear warm layers, the same as for [a December day in Seoul](https://koreatravelpath.com/blog/2026-11-11-1728/). Weekdays are much quieter than weekends.",
      },
      { type: 'space' },
      { type: 'h', icon: 'snowboarder', text: 'Ski or snowboard?' },
      {
        type: 'p',
        text: "I only tried skiing. Someday I want to try snowboarding, because I like surfing, and people say riding a board on snow feels close to riding a wave. You see a lot of snowboarders on Korean slopes, most of them young.",
      },
      {
        type: 'p',
        text: "If you surf or skateboard, a board might suit you. If you've done neither, most people find skis easier on the first day, because standing up and stopping come faster.",
      },
      { type: 'space' },
      { type: 'h', icon: 'hot_springs', text: 'Night skiing, barbecue and a hot bath' },
      {
        type: 'p',
        text: "Korean resorts keep many slopes lit after dark, so you can go on skiing into the night. The snow gets harder and colder, and the white slopes under the lights look really pretty.",
      },
      {
        type: 'photo',
        src: 'samgyeopsal-after-skiing.jpg',
        alt: 'Rolled slices of pork belly and a long piece of kimchi sizzling on a tilted grill pan, next to a steel tray of lettuce, sauces, bean sprouts and pickled radish, and a bowl of spring onion salad on a wooden table',
      },
      {
        type: 'p',
        text: "The evening was my favourite part. After skiing we ate **samgyeopsal** (삼겹살), grilled pork belly wrapped in lettuce with kimchi. We were so hungry we kept ordering more. Then we went to the hot spa and sat in the warm water until our legs stopped hurting.",
      },
      {
        type: 'p',
        text: "Many resorts have a spa, a sauna or a water park, like **Ocean World** at Vivaldi Park. Back in Seoul, a [jjimjilbang](https://koreatravelpath.com/blog/2026-11-20-0617/) does the same job.",
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'winter-trekking',
        text: 'Not a skier? Our Gangwon winter map has cable cars, snow walks and hot springs',
      },
      {
        type: 'p',
        text: "If I go again this winter, I'll take the train to Gangchon and finally rent a snowboard.",
      },
    ],
  },
  {
    id: '2026-12-04-1827',
    title: 'Janggeumi hanbok: why young Koreans dress as palace maids at Gyeongbokgung',
    description:
      'The Dae Jang Geum palace-maid hanbok is the new look at Gyeongbokgung: what it is, why it beat the princess style, and how to rent one.',
    teaser: 'Nobody wants to be the princess this year.',
    icon: 'red_paper_lantern',
    date: '2026-12-04',
    updated: '2026-12-22',
    keywords: ['Hanbok', 'JanggeumiHanbok', 'DaeJangGeum', 'Gyeongbokgung', 'HanbokRental', 'KDrama', 'SeoulTravel', 'KoreaTravel'],
    body: [
      {
        type: 'img',
        src: 'janggeumi-hanbok-costume.jpg',
        alt: "A life-size cut-out of a palace maid from the drama Dae Jang Geum, in a blue-green jacket and a long navy skirt, standing in a red wooden palace kitchen with brass bowls on the shelves",
        caption: "The palace-maid look from Dae Jang Geum, on a cut-out in the drama's kitchen set at the old theme park in Yangju.",
        href: 'https://commons.wikimedia.org/wiki/File:Korea-Dae_Jang_Geum_Theme_Park-29.jpg',
        credit: { author: 'karendotcom127', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Walk around **Gyeongbokgung** this autumn and you'll see something new. Groups of young Korean women in a plain sky-blue jacket, a blue skirt, a white apron and a red ribbon in their hair. Some even carry a wooden rice spatula.",
      },
      {
        type: 'p',
        text: "It's the [janggeumi hanbok](https://www.google.com/search?tbm=isch&q=%EC%9E%A5%EA%B8%88%EC%9D%B4%20%ED%95%9C%EB%B3%B5) (장금이 한복), the clothes of a palace kitchen maid from the drama **Dae Jang Geum**. The red ribbon is a [daenggi](https://www.google.com/search?tbm=isch&q=%EB%8C%95%EA%B8%B0%20%EB%A8%B8%EB%A6%AC) (댕기), tied at the end of a long braid.",
      },
      {
        type: 'p',
        text: "I laughed when I first saw it. I watched every episode of that drama, and now people walk around the palace dressed as Jang-geum's friends from the kitchen.",
      },
      { type: 'space' },
      { type: 'h', icon: 'camera_with_flash', text: 'The maid, not the princess' },
      {
        type: 'p',
        text: "For years the usual rental was the princess look: pink or pastel silk, gold patterns, a wide skirt. Many shops also rent **fusion hanbok** with lace, glitter and big hoop petticoats.",
      },
      {
        type: 'img',
        src: 'gyeongbokgung-hanbok-jump.jpg',
        alt: 'A young woman in a pink hanbok jumping in front of the main throne hall of Gyeongbokgung on a sunny winter day',
        caption: 'The classic pink hanbok in front of the throne hall at Gyeongbokgung.',
        href: 'https://commons.wikimedia.org/wiki/File:Gyeongbokgung_Hanbok_06_(32957992201).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Young Korean women now say the fusion style feels a bit tacky. The maid clothes feel real, like you stepped into the drama as one of the characters. And they're funny on camera. People film short videos walking in tiny palace-maid steps or dancing to K-pop in front of the halls. One dance video in the maid look and a **bobusang** (보부상), old travelling peddler, costume passed 900,000 views.",
      },
      {
        type: 'p',
        text: "Hanbok shops near the palace feel it. One shop told a Korean newspaper that almost all its customers used to be foreign tourists. Now three or four in ten are Korean. The funny part is that many of these young women have never watched the drama.",
      },
      {
        type: 'p',
        text: "The timing fits, too. This October the government started a campaign to wear hanbok properly, and rental shops near the palaces promised to stock more traditional hanbok.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'television', text: 'The drama behind it' },
      {
        type: 'p',
        text: "Dae Jang Geum (대장금), called **Jewel in the Palace** in English, came out over twenty years ago on MBC. It has 54 episodes. **Lee Young-ae** plays Jang-geum, an orphan girl who starts in the royal kitchen, the **suragan** (수라간), and later becomes the king's first female doctor.",
      },
      {
        type: 'img',
        src: 'dae-jang-geum-palace-kitchen-set.jpg',
        alt: 'The royal kitchen set from Dae Jang Geum: a red wooden hall with low tables, iron pots and rows of dishes',
        caption: 'The royal kitchen set from the drama, where Jang-geum learns to cook.',
        href: 'https://commons.wikimedia.org/wiki/File:Korea-Dae_Jang_Geum_Theme_Park-41.jpg',
        credit: { author: 'karendotcom127', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "It was huge. The whole country watched it, and it was sold to about 90 countries. At home we watched it together in the evening, and I always got hungry. Every episode had a royal dish in it, and the kitchen maids fought over who cooked best for the king.",
      },
      {
        type: 'p',
        text: "Jang-geum's friends in the kitchen wore exactly this blue jacket and apron. So when I see it at Gyeongbokgung, I don't see a costume. I see the girls from the suragan.",
      },
      {
        type: 'video',
        id: 'q7HQZOrVX6g',
        title: 'Jewel in the Palace official trailer, Channel K',
        caption: 'A short trailer for the drama. Video: Channel K India on YouTube.',
      },
      {
        type: 'p',
        text: "I also visited **Dae Jang Geum Park** (대장금파크) in Yongin, south of Seoul, MBC's big outdoor set where its historical dramas are filmed. Palace gates, a market street, village houses with thatched roofs. Walking there felt like being an extra waiting for the camera to roll. It's out in the countryside, so it's a day trip, not a quick stop.",
      },
      { type: 'space' },
      { type: 'h', icon: 'admission_tickets', text: 'How to rent one at Gyeongbokgung' },
      {
        type: 'p',
        text: "Most rental shops are on the streets around **Gyeongbokgung Station** (Line 3). A basic hanbok for four hours is about ₩15,000 to ₩25,000. Themed outfits can cost more, and a simple braid or hair bun is sometimes included, sometimes up to ₩10,000.",
      },
      {
        type: 'list',
        items: [
          '**Go in the morning.** The maid sets run out first. On a weekday morning in late November, every maid set at one shop near the palace was already booked.',
          '**Wear it into the palace.** In a hanbok, entry to Gyeongbokgung is free (otherwise ₩3,000). It also works at Changdeokgung, Changgyeonggung, Deoksugung and Jongmyo. You need a hanbok top and skirt or trousers; a jacket over jeans does not count.',
          'Gyeongbokgung is {red:closed on Tuesdays}. From November to February it is open 9:00 to 17:00, last entry at 16:00.',
          '**Dress warm underneath.** A rental hanbok is thin, and the big palace courtyards are windy in winter.',
        ],
      },
      {
        type: 'p',
        text: "I rented a hanbok once with my bestie. The skirt was long and I kept stepping on it, and the wind went straight through the thin silk. We still stayed until the light got soft over the pond at **Gyeonghoeru**. If I go again, I'll pick the maid look and a spatula.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-palaces',
        text: 'Gyeongbokgung and the four other palaces, with their opening days, on our palace walk',
      },
      {
        type: 'p',
        text: "Palaces are a date spot in Seoul too. More on that in my post on [palace dates and museum shops](https://koreatravelpath.com/blog/palace-dates-and-museum-shops/).",
      },
    ],
  },
  {
    id: '2026-12-03-1740',
    title: 'Odeng: how to eat fish-cake skewers at a Korean street cart',
    description:
      'How a Korean odeng (eomuk) cart works: take a skewer, broth in a paper cup, pay by the sticks. What it costs, where to find one and what to say.',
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
        text: "When it gets cold in Korea, almost every street-food cart has a steaming steel tray of fish cakes on sticks. Most people call it **odeng** (오뎅). The official word is **eomuk** (어묵).",
      },
      {
        type: 'p',
        text: "It's fish paste pressed into thin sheets, folded onto a long wooden skewer and left to soak in a hot broth. It's soft, a little salty, and it warms your hands and your stomach at the same time. In Seoul one skewer is usually about ₩1,000, and you eat it standing right at the cart.",
      },
      {
        type: 'p',
        text: "I used to eat odeng a lot in winter, on my way to work in the morning. In **Yeouido** and **Noryangjin**, where many commuters pass, there were many **pocha** (포차), street stalls selling [tteokbokki](https://www.google.com/search?tbm=isch&q=%EB%96%A1%EB%B3%B6%EC%9D%B4) (떡볶이) and odeng. One skewer and a cup of broth, and my cold fingers worked again before the subway.",
      },
      {
        type: 'photo',
        src: 'eomuk-me-hongdae.jpg',
        alt: 'Me eating an odeng skewer at night beside a street stall in Hongdae, the big pot of broth with skewers in front, face blurred',
      },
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
        text: "Bring some cash. Many carts are cash only, and there is no tipping. Some now show a bank account number or a QR code for a transfer, but that needs a Korean bank app, so a few ₩1,000 notes are still the easiest way.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'img',
        src: 'eomuk-four-skewers.jpg',
        alt: 'Four fish-cake skewers on a plastic-covered plate, the one on the right red and spicy, a bottle of soy sauce behind',
        caption: 'Four skewers. The red one on the right is the spicy kind.',
        href: 'https://commons.wikimedia.org/wiki/File:%EC%98%A4%EB%8E%85%EA%B3%BC_%EB%A7%A4%EC%9A%B4%EC%98%A4%EB%8E%85.jpg',
        credit: { author: 'LR0725', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "To find one, look near busy subway exits, bus stops and old markets, mostly from late autumn to early spring. Many tteokbokki stalls keep an odeng tray on the side. Some convenience stores sell fish cakes by the counter in winter too, but the cart is more fun.",
      },
      { type: 'space' },
      { type: 'h', icon: 'money_bag', text: 'What it costs' },
      {
        type: 'p',
        text: "In Seoul one skewer is usually about **₩1,000**. In Busan, news reports found ₩1,200 to ₩1,400 for the spicy **bul-odeng** (불오뎅), fire fish cake, at Haeundae Market.",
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
      { type: 'h', icon: 'speech_balloon', text: 'What to say at the cart' },
      {
        type: 'p',
        text: "You can do all of it with a smile and a finger. A few words still make it nicer, and the owner will be happy you tried.",
      },
      {
        type: 'table',
        head: ['Say', 'Meaning'],
        rows: [
          ['eomuk hana meogeulgeyo (어묵 하나 먹을게요)', "I'll have one fish cake"],
          ['maeun geo isseoyo? (매운 거 있어요?)', 'Do you have a spicy one?'],
          ['gungmul (국물)', 'the broth'],
          ['kadeu dwaeyo? (카드 돼요?)', 'Can I pay by card?'],
          ['eolmayeyo? (얼마예요?)', 'How much is it?'],
          ['jal meogeotseumnida (잘 먹었습니다)', 'Thank you, that was good'],
        ],
      },
      {
        type: 'p',
        text: "When you finish, hand over your sticks and say **eolmayeyo** (얼마예요). The owner counts them and tells you the total. If you want to stay a bit longer, just take another skewer. Nobody will hurry you.",
      },
      { type: 'space' },
      { type: 'h', icon: 'fish', text: 'Odeng or eomuk?' },
      {
        type: 'p',
        text: "**Odeng** (오뎅) comes from Japanese oden, a stew of fish cakes, radish and eggs. **Eomuk** (어묵) is the Korean word for the fish cake itself, and it's the one Korea's language guides have asked people to use for decades. At the cart, both work. I say odeng, like most people.",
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
    title: 'Christmas cake in Korea: why there is no Christmas dinner',
    description: 'Christmas cake in Korea: strawberry or ice cream, what to order, typical prices, pre-order timing and the Korean phrase to collect it at the bakery.',
    teaser: 'In Korea, Christmas is about the cake.',
    icon: 'shortcake',
    date: '2026-12-02',
    updated: '2026-12-22',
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
        text: "Many countries have a Christmas cake. Britain has fruitcake, France has bûche de Noël, Italy has panettone. Korea has the [Christmas cake](https://www.google.com/search?tbm=isch&q=%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EC%BC%80%EC%9D%B4%ED%81%AC) (크리스마스 케이크), and for a lot of people the cake is the whole Christmas.",
      },
      {
        type: 'p',
        text: "Christmas is a public holiday here, but there is no **Christmas dinner**. No turkey, no roast, no special family dish. Couples go out on [a date](https://koreatravelpath.com/blog/2026-11-26-1750/), friends meet up, and on the 24th almost everyone brings home a cake.",
      },
      {
        type: 'p',
        text: "So if you are in Korea for Christmas, do what Koreans do. Buy a strawberry and fresh cream cake from a bakery, order it a few days ahead if you can, and eat it on Christmas Eve.",
      },
      { type: 'h', text: 'Strawberries and fresh cream', icon: 'strawberry' },
      {
        type: 'p',
        text: "The classic one is the **ttalgi saengkeurim keikeu** (딸기 생크림 케이크): soft sponge, whipped cream and strawberries on top. It's very close to the Japanese Christmas cake. Korean [strawberries are in season](https://koreatravelpath.com/blog/2026-11-19-1639/) in December, so it's the right time for it.",
      },
      {
        type: 'img',
        src: 'christmas-cake-korea-strawberry.jpg',
        alt: 'A small round strawberry mousse cake piled high with halved strawberries, on a white plate in a Korean café',
        caption: 'A strawberry cake in a Korean café, three days before Christmas.',
        href: 'https://commons.wikimedia.org/wiki/File:20241222_%EB%94%B8%EA%B8%B0_%EC%BC%80%EC%9D%B4%ED%81%AC.jpg',
        credit: { author: 'Striker9498', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', via: 'Wikimedia Commons' },
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "The other favourite is an **ice cream cake**. In Korea many of them look like cartoon characters.",
      },
      {
        type: 'photo',
        src: 'korean-character-ice-cream-cakes.jpg',
        alt: 'A shop fridge in Korea with ice cream cakes shaped like a pink peach character, a chocolate bear and an orange lion character, plus Happy Birthday cakes',
      },
      {
        type: 'p',
        text: "I took that photo in a **Baskin-Robbins** in Korea. I love the Kakao characters and they looked so cute. I stood at the fridge for a long time, but I walked out without buying one.",
      },
      { type: 'space' },
      { type: 'h', text: 'How to order one', icon: 'calendar' },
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
        text: "Ordering ahead is cheaper. This year the big bakery and café chains give about 10 to 30% off in their apps, on cakes that cost about ₩31,000 to ₩42,000 at full price. One big bakery chain takes orders until 19 December and hands the cakes out from 21 to 25 December.",
      },
      {
        type: 'p',
        text: "The apps are in Korean and often want a Korean phone number. If that stops you, just walk in and buy one from the fridge. At one café chain about three in four pre-ordered cakes were picked up on the 24th or the 25th, so the shops are busy those two days. Go early in the day for the best choice.",
      },
      {
        type: 'p',
        text: "If you did order, say **keikeu yeyakaesseoyo** (케이크 예약했어요), I ordered a cake, and give your name or phone number. The box usually comes with candles and a plastic knife.",
      },
      { type: 'space' },
      { type: 'h', text: 'From 23,000 to 600,000 won', icon: 'money_bag' },
      {
        type: 'p',
        text: "This year a supermarket strawberry cake costs about 23,000 won. The **hotel cakes** in Seoul are a different world: the most expensive one is 600,000 won, and the kitchen makes only three a day.",
      },
      {
        type: 'p',
        text: "Most hotel cakes cost a lot less than that, but many are made in small numbers, some only 50 in total or two a day, and hotels report they fill up. If you want one, book it now.",
      },
      {
        type: 'p',
        text: "If you're in Korea at Christmas, just get a strawberry cake from a bakery near your stay and share it on the 24th. You don't need a hotel cake for that.",
      },
      { type: 'space' },
      { type: 'h', text: 'Which cake should you get?', icon: 'shortcake' },
      {
        type: 'p',
        text: 'For a first Christmas in Korea, choose a strawberry and fresh cream cake. It is not too sweet, it is easy to share and it is the one you will see in most bakery windows.',
      },
      {
        type: 'table',
        head: ['Choice', 'Good for', 'What to expect'],
        rows: [
          ['Fresh cream and strawberries', 'One or two people', 'The light, classic Korean Christmas cake'],
          ['Character ice cream cake', 'A friend or family child', 'A cute box and a freezer run before the party'],
          ['Hotel cake', 'A special evening', 'Smaller production, premium packaging and a confirmed booking'],
        ],
      },
      {
        type: 'p',
        text: 'Ask for candles with the cake. Many bakeries include them in the box, but a small convenience store sells a pack too.',
      },
      {
        type: 'p',
        text: "On Christmas Eve I used to walk around the city with my ex-girlfriend, just to feel the atmosphere and look at the lights. After that, cake at home felt like the right end to the night. For where to go before the cake, see [the Seoul Christmas markets](https://koreatravelpath.com/blog/2026-11-13-1755/).",
      },
    ],
  },
  {
    id: '2026-12-01-1541',
    title: 'Why Koreans eat seaweed soup on their birthday (miyeokguk)',
    description:
      'Why Koreans eat seaweed soup, miyeokguk, on their birthday: the new-mother custom, how it is made, where to try it and why students skip it before exams.',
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
        text: "Ask a Korean friend what they had for breakfast on their birthday. Odds are it was **miyeokguk** (미역국): a dark green soup of soft seaweed, usually cooked with beef and a splash of sesame oil.",
      },
      {
        type: 'p',
        text: "It looks like a birthday dish, but the soup is really about someone else: your mother. Koreans eat it on their birthday to remember the soup she ate after giving birth to them.",
      },
      { type: 'h', text: 'A bowl for your mum', icon: 'shortcake' },
      {
        type: 'p',
        text: "In Korea, a new mother eats seaweed soup after giving birth, often at every meal for weeks. Seaweed is full of iron, iodine and calcium, and every grandmother will tell you it helps the body recover.",
      },
      {
        type: 'p',
        text: "It still happens today. Hospitals and postpartum care centres, **sanhujoriwon** (산후조리원), serve it so often that some mothers say they can't look at seaweed soup for a while afterwards.",
      },
      {
        type: 'p',
        text: "So on your birthday you eat the soup your mum ate the week you arrived. It's a small **thank-you to your mother**, and plenty of mums still get up early to cook it for their grown-up kids.",
      },
      {
        type: 'p',
        text: "Where did the idea come from? An old story says people watched **whales** eat seaweed after giving birth and copied them. Nobody can prove it, but I like that story.",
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
      { type: 'h', text: 'A soup I make when I am tired', icon: 'steaming_bowl' },
      {
        type: 'p',
        text: "I don't keep it for birthdays. I make miyeokguk whenever I feel run down, or just when I crave it. A big pot lasts me two or three days, and it tastes better on the second day.",
      },
      {
        type: 'p',
        text: "It's an easy soup. You soak dried seaweed in water until it grows soft and big, cut it, and fry it in sesame oil with a little garlic and beef. Then you add water and let it simmer until the broth turns a little milky.",
      },
      {
        type: 'p',
        text: "Beef is the usual version, [sogogi miyeokguk](https://www.google.com/search?tbm=isch&q=%EC%86%8C%EA%B3%A0%EA%B8%B0%20%EB%AF%B8%EC%97%AD%EA%B5%AD) (소고기 미역국). Some families make it with clams, mussels or fish instead, and that one is lighter.",
      },
      { type: 'space' },
      { type: 'h', text: 'Where to try it', icon: 'round_pushpin' },
      {
        type: 'p',
        text: "You don't need a birthday. Many Korean set-meal places serve seaweed soup as the soup of the day, and some restaurants serve nothing else. Search **miyeokguk** (미역국) on Naver Map near your stay and you will find one.",
      },
      {
        type: 'p',
        text: "Supermarkets and convenience stores sell instant seaweed soup in cups and pouches too. It's not like a homemade one, but on a cold night in a hotel room it's nice.",
      },
      {
        type: 'p',
        text: "If a Korean friend has a birthday, ask **miyeokguk meogeosseo?** (미역국 먹었어?), did you have your seaweed soup? It's a very Korean way to say happy birthday, together with **saengil chukahae** (생일 축하해).",
      },
      { type: 'space' },
      { type: 'h', text: 'Never before an exam', icon: 'memo' },
      {
        type: 'p',
        text: "Seaweed is slippery, and in Korean you can \"slip\" in an exam the way you fail one in English. So students skip the soup on exam day, and parents keep it out of the lunch box on **suneung** (수능), the big university entrance exam.",
      },
      {
        type: 'p',
        text: "The joke goes further: **miyeokguk meogeotda** (미역국 먹었다), \"I ate seaweed soup\", is an old way of saying you failed. A student whose birthday falls on exam day has a real dilemma.",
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
    description: 'The house in 100 Days of Deception is based on Dilkusha, a real 1920s house in Seoul. Free entry, closing days and the subway there.',
    teaser: 'A pickpocket, a spy mission and a 100-day clock.',
    icon: 'clapper_board',
    date: '2026-11-30',
    updated: '2026-12-03',
    keywords: ['100DaysOfDeception', '100DaysOfDeceptionHouse', 'KDrama', 'Netflix', 'KimYouJung', 'ParkJinYoung', 'Dilkusha', 'Gyeongseong', 'SeoulHistory', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "My pick for a cold weekend is **100 Days of Deception** (100일의 거짓말), a Korean drama on Netflix. The last two episodes aired at the end of November, so all 16 are there now, and you can watch them in one go.",
      },
      {
        type: 'p',
        text: "If you are looking for the house: the red-brick house in the drama is based on **Dilkusha**, a real house from the 1920s in Jongno, Seoul. It's a small free museum now, open Tuesday to Sunday, about ten minutes on foot from **Dongnimmun Station** (line 3).",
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
        text: "Seoul, 1932. The city is called **Gyeongseong** (경성) and Korea is under Japanese rule. Lee Ga-kyung is the best pickpocket in town, and all she wants is a ticket to America.",
      },
      {
        type: 'p',
        text: "Then a secret independence group makes her an offer. She goes undercover as a trainee interpreter inside the colonial government, and she has **100 days** to get what they need. The man she has to fool is its star interpreter.",
      },
      {
        type: 'p',
        text: "**Kim You-jung** plays the thief and **Park Jin-young**, Jinyoung of GOT7, plays the interpreter. The director made Extraordinary Attorney Woo, and in Korea the show kept coming first in its weekend time slot. There are spies, a forbidden romance and a lot of really nice 1930s coats and hats.",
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
        text: "Two of the resistance fighters live undercover in a red-brick house the show calls Huiwon. It's their secret base. Its art team built it after **Dilkusha**, **dilkusha** (딜쿠샤), a real house that still stands in Jongno, Seoul.",
      },
      {
        type: 'p',
        text: "An American reporter, Albert Taylor, built it for his family in the 1920s and named it in Persian: \"palace of a joyful heart\". He helped send Korea's 1919 Declaration of Independence out to the world, and Japan later forced him and his wife out of Korea. The house was restored in 2021 and is now a small museum run by the Seoul Museum of History.",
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
      { type: 'space' },
      { type: 'h', text: 'Visiting Dilkusha', icon: 'round_pushpin' },
      {
        type: 'list',
        items: [
          '🕘 **Open** Tuesday to Sunday, 09:00 to 18:00, last entry 17:30.',
          '🚫 {red:Closed every Monday} (open if Monday is a public holiday) and {red:on 1 January}.',
          '🎟️ **Entry is free.** You can look around without booking.',
          '🗣️ **Guided tours** in Korean, English or Japanese need booking: call the Dilkusha desk on +82 70 4126 8853 a week before.',
          '📍 17 Sajik-ro 2-gil, Jongno-gu.',
        ],
      },
      {
        type: 'p',
        text: "Take **line 3** to **Dongnimmun Station** and use exit 3. Walk straight towards the Independence Gate, turn left at the big crossing towards Sajik Tunnel, then go up the lane beside a small church. It takes about ten minutes. You can also walk from **Seodaemun Station** (line 5), exit 4. The house sits on the hill behind Gyeonghuigung palace.",
      },
      {
        type: 'p',
        text: "Right next to the house stands a huge old ginkgo tree. It marks the site of the home of General Gwon Yul, a famous Joseon commander. I haven't been inside Dilkusha myself yet.",
      },
      { type: 'space' },
      { type: 'h', text: 'More real history, and the song', icon: 'musical_note' },
      {
        type: 'p',
        text: "If the drama makes you curious about the real independence fighters, **Seodaemun Prison History Hall** is right by Dongnimmun Station, exit 5. The red-brick prison held many of them. From November to February it's open 09:30 to 17:00 (last entry 16:30), and adult entry is ₩3,000. It is {red:closed on Mondays}, {red:1 January} and {red:the days of Seollal and Chuseok}.",
      },
      {
        type: 'p',
        text: "The song that stays in your head after the last episode is **hwanhui** (환희), \"joy\", by **Lee Young-hoon**, from the drama's soundtrack.",
      },
      {
        type: 'video',
        id: 'gMlXqKOPjWQ',
        title: 'Lee Young-hoon - hwanhui (환희), 100 Days of Deception OST',
        caption: 'The song with its lyrics. Video: Lyrical on YouTube.',
      },
      {
        type: 'p',
        text: "Start it on a cold weekend. Then, if you're in Seoul, go and see the real house. For another drama from a sad time in Korean history, see [my Mr. Sunshine post](https://koreatravelpath.com/blog/2026-11-06-2323/).",
      },
    ],
  },
  {
    id: '2026-11-29-1627',
    title: 'Hotteok: the Korean sweet pancake you should not bite too fast',
    description: 'What hotteok is, the fillings to try, how to eat it without burning your mouth, and where to find it in Seoul and Busan.',
    teaser: 'Start at the edge, and give it a minute.',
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
        text: "When it gets cold in Korea, small carts with a hot griddle show up on street corners. Some sell [fish bread](https://koreatravelpath.com/blog/2026-11-11-0011/). The ones with the longer queue often sell **hotteok** (호떡).",
      },
      {
        type: 'p',
        text: "It's a soft yeast dough wrapped around **brown sugar, cinnamon and crushed nuts**, fried in oil until the outside is crisp. By the time it reaches you, the sugar inside has melted into syrup. One costs about ₩1,500 to ₩2,500 at most stalls.",
      },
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
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "To order, point and say **hotteok hana juseyo** (호떡 하나 주세요), one hotteok please. Change hana (하나) to dul (둘) for two. Many stalls fry them in batches, so you may wait a few minutes. Bring some cash for the small carts.",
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
          { icon: 'peanuts', text: "**Ssiat hotteok** (씨앗호떡), seed hotteok: Busan's version. After frying, it's cut open and stuffed with sunflower and pumpkin seeds. Look for it around **BIFF Square** in Nampo-dong." },
          { icon: 'bread', text: "[Yachae hotteok](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8C%80%EB%AC%B8%20%EC%95%BC%EC%B1%84%ED%98%B8%EB%96%A1) (야채호떡), vegetable hotteok: savoury, filled with glass noodles and vegetables, at Namdaemun Market. Expect a queue." },
          { icon: 'teacup_without_handle', text: "[Nokcha hotteok](https://www.google.com/search?tbm=isch&q=%EB%85%B9%EC%B0%A8%ED%98%B8%EB%96%A1) (녹차호떡), green tea hotteok: a green dough you'll see around **Insadong**." },
        ],
      },
      {
        type: 'p',
        text: "Hotteok came to Korea with Chinese merchants, and Koreans made it sweet. It even gave the language a saying: **hotteokjibe bul natda** (호떡집에 불났다), the hotteok shop is on fire, for any place that's suddenly loud and chaotic.",
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'Where to find it' },
      {
        type: 'p',
        text: "Hotteok is a cold-weather snack. The carts come out in late autumn and stay until about early spring. Look near subway exits, in traditional markets and on shopping streets.",
      },
      {
        type: 'p',
        text: "In Seoul, the famous stall at **Namdaemun Market** is ₩2,500, and some reviews already list ₩3,000 for the vegetable one. It's busy at lunchtime and stops when the dough runs out. {red:Most of Namdaemun Market is closed on Sundays}, the hotteok stall too, so go on a weekday or a Saturday.",
      },
      {
        type: 'p',
        text: "In Busan, walk to BIFF Square in Nampo-dong. The seed hotteok carts stand right in the street there, and you eat it as you walk.",
      },
      { type: 'route', cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Our Busan walk passes BIFF Square and the Nampo-dong markets, where the seed hotteok carts stand' },
      { type: 'space' },
      { type: 'h', icon: 'bread', text: 'Hotteok at home' },
      {
        type: 'p',
        text: "At home I make it from an instant **hotteok mix**. Street hotteok in Korea tastes better, of course, but the mix is quick and easy.",
      },
      {
        type: 'p',
        text: "You find the mix in any Korean supermarket. One box has the flour mix, a small bag of yeast and the sugar filling. You add warm water, knead it, let it rest a little, then wrap a spoon of sugar inside each ball and press it flat in an oiled pan. Low heat is better, so the sugar melts all the way.",
      },
      {
        type: 'p',
        text: "One box makes about eight. The dough is sticky, so oil your hands before you shape it. You can mix crushed nuts or seeds into the sugar, and then it's a little like the Busan one.",
      },
      {
        type: 'p',
        text: "Mine are never as round as the street ones. My kitchen smells like a hotteok cart for the whole evening, and I like that.",
      },
      {
        type: 'p',
        text: "Fish bread is cuter, but on a cold evening I would pick hotteok. Eat it in its paper cup, start at the edge, and wait a minute.",
      },
    ],
  },
  {
    id: '2026-11-28-1730',
    title: 'Korean age explained: why a bowl of rice cake soup makes you a year older',
    description:
      'How Korean age works since the 2023 law, why Koreans ask your age, the words that change with it, and tteokguk, the soup for Seollal on 7 February 2027.',
    teaser: "In Korea you don't turn a year older on your birthday. You eat it.",
    icon: 'steaming_bowl',
    date: '2026-11-28',
    updated: '2026-12-03',
    keywords: ['KoreanAge', 'KoreanAgeExplained', 'Tteokguk', 'Seollal', 'KoreanNewYear', 'LearnKorean', 'KoreanCulture', 'KoreanFood', 'NewYearInKorea', 'KoreaTravel'],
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
        text: "Meet a Korean friend of a friend, and one question usually comes early: **how old are you?** It isn't nosy. The answer decides how you two will talk, and who gets to be **eonni** (언니), big sister.",
      },
      {
        type: 'p',
        text: "Since June 2023 the law in Korea uses the same age as the rest of the world: the age you turn on your birthday. In daily life the old count hasn't gone away, and many people simply give their birth year instead.",
      },
      {
        type: 'p',
        text: "There's an older, cuter way to ask: **tteokguk myeot geureut meogeosseoyo?** (떡국 몇 그릇 먹었어요?), how many bowls of tteokguk have you eaten?",
      },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'How Korean age works now' },
      {
        type: 'p',
        text: "Under the old **Korean age**, **seneun nai** (세는 나이), you were 1 on the day you were born, and everyone got a year older together on 1 January. A baby born on 31 December turned 2 the next morning.",
      },
      {
        type: 'p',
        text: "In June 2023 the law switched to international age, **man nai** (만 나이), the one you know from home. Official papers use it now.",
      },
      {
        type: 'p',
        text: "A few rules still use a third count, **yeon nai** (연 나이): this year minus your birth year. School starting age and the army check-up go by it, and so do alcohol and cigarettes: you can buy them from 1 January of the year you turn 19.",
      },
      {
        type: 'table',
        head: ['Count', 'How it works', 'Born March 2000, asked in December 2026'],
        rows: [
          ['man nai (만 나이)', 'birthday age, the legal one', '26'],
          ['yeon nai (연 나이)', 'this year minus birth year', '26'],
          ['seneun nai (세는 나이)', 'old Korean age, 1 at birth', '27'],
        ],
      },
      {
        type: 'p',
        text: "When the law changed, I got younger on paper. I don't feel older anyway. My heart always stays at 27.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'Why Koreans ask your age' },
      {
        type: 'p',
        text: "Age decides how people talk to each other. To someone older you use polite speech, **jondaenmal** (존댓말). Casual speech, **banmal** (반말), comes later, once you are close or the same age.",
      },
      {
        type: 'p',
        text: "It also decides what you call each other. Women call an older woman **eonni** (언니) and an older man **oppa** (오빠). Men say **nuna** (누나) and **hyeong** (형). If you were born in the same year, you are **donggap** (동갑), and in Korean only then are you really **chingu** (친구), friends.",
      },
      {
        type: 'p',
        text: "People still mix the counts, so many give their birth year and their age together. The easiest answer for you is your birth year. Koreans ask it that way all the time: **myeot nyeonsaeng-ieyo?** (몇 년생이에요?), what year were you born?",
      },
      { type: 'space' },
      { type: 'h', icon: 'steaming_bowl', text: 'One bowl, one year' },
      {
        type: 'p',
        text: "**Tteokguk** (떡국) is a light soup of sliced white rice cakes, usually in beef broth, with egg and seaweed on top. Families eat it on the morning of **Seollal** (설날), the Lunar New Year, and many on 1 January too.",
      },
      {
        type: 'p',
        text: "The old saying goes that **you only turn a year older once you've eaten it**. A Joseon scholar even gave it a nickname: **cheomsebyeong** (첨세병), the cake that adds a year.",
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
      {
        type: 'p',
        text: "You don't have to wait for New Year to try the soup. Many Korean restaurants serve it all year, often with dumplings as **tteok-mandu-guk** (떡만둣국).",
      },
      { type: 'space' },
      { type: 'h', icon: 'red_paper_lantern', text: 'Tteokguk on Seollal 2027' },
      {
        type: 'p',
        text: "Seollal next year falls on **Sunday 7 February**. The holiday runs from Saturday 6 to Tuesday 9 February, with Tuesday as the extra day off. Families meet, and in many homes the soup comes after a short memorial for the ancestors, **charye** (차례).",
      },
      {
        type: 'p',
        text: "Then the younger ones bow deeply to their elders, **sebae** (세배), wish them a happy new year and get a little money in an envelope, **sebaetdon** (세뱃돈).",
      },
      {
        type: 'p',
        text: "If you are in Seoul that week, the city is quiet. Many small restaurants {red:close on Seollal day itself}, while convenience stores and big malls stay open. Trains out of Seoul sell out early. For a bowl of tteokguk, go the day before or after.",
      },
      {
        type: 'p',
        text: "I like this custom. A birthday is only yours, but the year at Seollal is one everybody gets together. The [Bosingak bell](https://koreatravelpath.com/blog/2026-11-27-1652/) and the [first sunrise](https://koreatravelpath.com/blog/2026-11-25-2027/) start the solar new year a few weeks earlier.",
      },
    ],
  },
  {
    id: '2026-11-27-1652',
    title: "Bosingak bell on New Year's Eve in Seoul: when to arrive",
    description:
      "Seoul rings the Bosingak bell 33 times at midnight on 31 December. Why 33, when to arrive, which stations to use and what to say at midnight.",
    teaser: 'Europe has fireworks at midnight. Seoul has a bell.',
    icon: 'bell',
    date: '2026-11-27',
    updated: '2026-12-28',
    keywords: ['NewYearInKorea', 'Bosingak', 'BosingakBell', 'SeoulNewYear', 'NewYearsEve', 'Jongno', 'KoreanCulture', 'LearnKorean', 'SeoulInDecember', 'KoreaTravel'],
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
        text: "At midnight in Europe the sky fills with fireworks. In Seoul, a crowd counts down in the street outside **Bosingak** (보신각), a bell pavilion in Jongno, and then a bell rings, slowly, 33 times.",
      },
      {
        type: 'p',
        text: "Koreans call it **jeya-ui jong** (제야의 종), the New Year's Eve bell, and it goes out live on TV across the country. It rings again this year, on the night of **31 December 2026**. The event runs from **23:15 to 00:25**. The city has now published its plan for trains and closed roads, and it's in the part about getting there below.",
      },
      {
        type: 'p',
        text: "I've never been to Bosingak at midnight myself. I watch it on TV or a YouTube live, and some years I counted down in church instead.",
      },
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
        text: "The bell you hear is a newer one. The old bell, more than 500 years old, now rests in the **National Museum of Korea**. The museum is open most days, but it is {red:closed on 1 January}, so see the bell on another day of your trip.",
      },
      { type: 'space' },
      { type: 'h', icon: 'alarm_clock', text: 'When to arrive, and the crowd' },
      {
        type: 'p',
        text: "This year the event runs from **23:15 to 00:25**, with a show before the bell. Last year there were shows on a stage and light art on the front of the pavilion first, then the bell at midnight. The music before and after is free, and you don't need to sign up.",
      },
      {
        type: 'p',
        text: "The ringers are about a dozen ordinary people the city picks each year from public nominations. Last time there were 11, and they included a bus driver who had saved his passengers.",
      },
      {
        type: 'p',
        text: "About **15,000 people** came last year, on a night with a cold-wave warning. Come well before 11 pm if you want to see the pavilion, and dress really warm.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "Gwanghwamun Square, a short walk away, holds its own countdown show with light art on the buildings, if the crowd at the bell is too much.",
      },
      { type: 'space' },
      { type: 'h', icon: 'metro', text: 'Getting there and home' },
      {
        type: 'p',
        text: "The streets around Bosingak close to traffic from 6 pm on 31 December until 7 am the next morning, and {red:Line 1 trains skip Jonggak Station from 11 pm}. So get off one station away and walk the last bit. These stations are all about ten minutes on foot:",
      },
      {
        type: 'list',
        items: [
          '**Jongno 3-ga** (Lines 1, 3 and 5)',
          '**City Hall** (Lines 1 and 2)',
          '**Euljiro 1-ga** (Line 2)',
          '**Gwanghwamun** (Line 5)',
        ],
      },
      {
        type: 'p',
        text: "For the way home, Seoul subway Lines 1 to 9 and the buses near Bosingak run until about **2 am**. That's when the last trains reach the end of the line, so don't leave it to the last minute.",
      },
      {
        type: 'p',
        text: "If you'd rather stay warm, the bell also goes out live on the Seoul city YouTube channel. That's how I usually see it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'What to say at midnight' },
      {
        type: 'p',
        text: "When the bell starts, people turn to whoever is next to them and say **saehae bok mani badeuseyo** (새해 복 많이 받으세요), \"receive a lot of luck in the new year\". You'll hear it for weeks, in shops, in messages and on TV, all the way to the Lunar New Year.",
      },
      {
        type: 'table',
        head: ['Say', 'Korean', 'Meaning'],
        rows: [
          ['saehae bok mani badeuseyo', '새해 복 많이 받으세요', 'Happy New Year (polite, to anyone)'],
          ['saehae bok mani badeo', '새해 복 많이 받아', 'Happy New Year (to a friend)'],
          ['saehae', '새해', 'the new year'],
          ['jeya-ui jong', '제야의 종', "the New Year's Eve bell"],
        ],
      },
      {
        type: 'p',
        text: "The answer is easy: say the same words back. With friends or someone younger, the short form is fine.",
      },
      {
        type: 'p',
        text: "I like that Seoul starts the year with a bell. If you go, stand close for the 33rd strike, then find somewhere warm. A few hours later comes the first sunrise of the year, and my [first sunrise post](https://koreatravelpath.com/blog/2026-11-25-2027/) has where to watch it.",
      },
      { type: 'route', cityId: 'seoul', pathId: 'naksan-cheonggyecheon', text: 'Our night walk along the city wall and Cheonggyecheon ends a few streets from Bosingak' },
    ],
  },
  {
    id: '2026-11-26-1750',
    title: "Christmas in Korea is a couples' holiday: where Seoul lights up for it in 2026",
    description:
      "Christmas Eve in Korea is a date night. Where Seoul lights up in December 2026, from Cheonggyecheon to Myeong-dong, with dates, hours and how to get there.",
    teaser: 'Families already have two holidays of their own.',
    icon: 'christmas_tree',
    date: '2026-11-26',
    updated: '2026-12-03',
    keywords: ['ChristmasInKorea', 'KoreanChristmas', 'ChristmasEve', 'ChristmasDate', 'SeoulLights', 'SeoulLanternFestival', 'Cheonggyecheon', 'SeoulInDecember', 'KoreaTravel'],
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
        text: "In Europe, Christmas is the big family dinner. In Korea, **Christmas Eve** (크리스마스 이브) is **a date night**, as big as Valentine's Day.",
      },
      {
        type: 'p',
        text: "So where do couples go? They walk under the lights. This December that means the lanterns on the **Cheonggyecheon** stream from 11 December, the light film on a department store in **Myeong-dong**, a Christmas market by the Han River and a garden of lights outside the city. Dates, hours and stations are below.",
      },
      {
        type: 'p',
        text: "On the 24th the streets under the lights fill with couples holding hands, and single friends joke that Christmas is meant to be spent with Kevin, the boy from Home Alone.",
      },
      {
        type: 'p',
        text: "That was me too. On Christmas I used to walk around with my ex-girlfriend just to feel the atmosphere, and we'd go out to see the light displays. We never had a real plan. We walked until our hands got cold, then went in somewhere warm.",
      },
      { type: 'space' },
      { type: 'h', icon: 'love_letter', text: 'Why couples got it' },
      {
        type: 'p',
        text: "Most Koreans aren't Christian, and families already have two long holidays of their own, **Seollal** (설날) and **Chuseok** (추석), three days each around one big table. Christmas is a single day off.",
      },
      {
        type: 'p',
        text: "There's an old reason too. For decades Korea had a night curfew, and Christmas Eve was one of the few nights it was lifted. Couples made the most of it.",
      },
      {
        type: 'p',
        text: "The 25th is a public holiday, and it is a slow day. People sleep late, meet friends and finish the Christmas cake from the night before. The cake is a big deal here, so it has [its own post](https://koreatravelpath.com/blog/2026-12-02-1831/). I still remember the ice cream cakes with Kakao characters on them. They looked so cute, but I didn't buy one.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'purple_heart', text: 'Where Seoul lights up this year' },
      {
        type: 'p',
        text: "Dinner is booked weeks ahead, but most of the evening is a walk under the lights, and in December the lights are everywhere:",
      },
      {
        type: 'list',
        items: [
          "**The stream.** The [Seoul Lantern Festival](https://www.google.com/search?tbm=isch&q=%EC%84%9C%EC%9A%B8%EB%B9%9B%EC%B4%88%EB%A1%B1%EC%B6%95%EC%A0%9C%20%EC%B2%AD%EA%B3%84%EC%B2%9C) (서울빛초롱축제) fills Cheonggyecheon with light sculptures every evening from 6 to 11 pm, **11 December to 31 January**, free. Take the subway to **Gwanghwamun** (line 5) or **City Hall** (lines 1 and 2). Next door, the [Gwanghwamun Market](https://www.google.com/search?tbm=isch&q=%EA%B4%91%ED%99%94%EB%AC%B8%EB%A7%88%EC%BC%93%20%EC%82%B0%ED%83%80%EB%A7%88%EC%9D%84) fills the square from 11 December to 10 January.",
          "**Myeong-dong.** The whole front of the **Shinsegae** department store plays a Christmas film every evening from 17:00 to midnight until 31 January, and the lit trees outside **Myeongdong Cathedral** are five minutes away. Get off at **Hoehyeon** (line 4) or **Myeongdong** (line 4).",
          "**The river.** A [Christmas market by the Han River](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EA%B0%95%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%EB%A7%88%EC%BC%93%20%EB%9A%9D%EC%84%AC) opens in **Ttukseom Hangang Park** for four days only, **24 to 27 December**. It's on subway line 7.",
          "**A garden of lights.** Out in Gapyeong, the **Garden of Morning Calm** wraps its trees and whole hillsides in coloured lights from **4 December to 14 March**, open every day, ₩11,000 for an adult. Couples go for the afternoon and stay until dark.",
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
        text: "The lanterns stretch about 1.2 km from Cheonggye Plaza down to Samil Bridge, so you can walk the whole stream in one evening.",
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
        text: "For the garden, take the ITX train to **Cheongpyeong** and then bus 30-6. {red:The last bus back from the garden leaves at 20:00.} My [Garden of Morning Calm post](https://koreatravelpath.com/blog/2026-11-20-1713/) has the timetable. The [Christmas markets post](https://koreatravelpath.com/blog/2026-11-13-1755/) has the markets, and the Myeong-dong film has [its own post](https://koreatravelpath.com/blog/2026-11-07-0709/).",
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
        type: 'p',
        text: "For something to do with your hands, the [ice rink on Seoul Plaza](https://www.google.com/search?tbm=isch&q=%EC%84%9C%EC%9A%B8%EA%B4%91%EC%9E%A5%20%EC%8A%A4%EC%BC%80%EC%9D%B4%ED%8A%B8%EC%9E%A5) opens on **18 December**, right by City Hall Station. On Christmas Eve it stays open until 1 am.",
      },
      {
        type: 'img',
        src: 'christmas-myeongdong-cathedral-trees.jpg',
        alt: 'A row of lit Christmas trees with coloured baubles along a red-brick wall at night',
        caption: 'The Christmas trees outside Myeongdong Cathedral after dark.',
        href: 'https://commons.wikimedia.org/wiki/File:Christmas_trees_of_Myeongdong_Cathedral_20231223.jpg',
        credit: { author: 'Nat4Eben', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', via: 'Wikimedia Commons' },
      },
      {
        type: 'p',
        text: "Koreans just say **Merry Christmas** (메리 크리스마스), the English words in Korean letters. Seoul often drops below zero after dark in December, so wear more than you think. My [December clothes post](https://koreatravelpath.com/blog/2026-11-11-1728/) has the list.",
      },
      { type: 'route', cityId: 'seoul', pathId: 'seoul-station-myeongdong', text: 'Myeong-dong, the department store film and the cathedral, on our evening walk' },
      {
        type: 'p',
        text: "If you're in Seoul on 24 December with someone you like, just walk under the lights. On your own, the lights on the stream are just as pretty, and restaurants are easier to get the next day.",
      },
    ],
  },
  {
    id: '2026-11-25-2051',
    title: 'Why Koreans eat red bean porridge on the winter solstice (dongji)',
    description:
      'Dongji, the winter solstice, is 22 December 2026 in Korea. Why people eat red bean porridge (patjuk), the rice balls by age, and where to try it in Seoul.',
    teaser: 'A bowl of red porridge for the longest night.',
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
        text: "On Tuesday 22 December this year, Korea has its longest night. The day is called **dongji** (동지), the winter solstice, and it has its own food: **patjuk** (팥죽), a thick, dark red porridge of red beans and rice.",
      },
      {
        type: 'p',
        text: "Its old name is **jageun seol** (작은 설), the little New Year. From here on the days get longer again, so people treated it as the moment the year turns. It was the second biggest day of the year after the real New Year.",
      },
      { type: 'space' },
      { type: 'h', icon: 'ghost', text: 'Why red' },
      {
        type: 'p',
        text: "The longest night was when bad spirits were strongest, and they were believed to **hate the colour red**. Red stood for the sun. So families cooked a big pot, offered a bowl to their ancestors and splashed porridge on the gate and the walls to keep bad luck out.",
      },
      {
        type: 'p',
        text: "Floating in it are **saealsim** (새알심), chewy rice balls named after bird eggs. Some families give everyone as many as their age. People say you only turn a year older once you've had your dongji porridge. New Year's [rice cake soup](https://koreatravelpath.com/blog/2026-11-28-1730/) has the same saying.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "Last year was an **aedongji** (애동지), a 'baby dongji', because the day fell early in the lunar month. Porridge then was thought to be bad luck for children, so people made red bean rice cake, [pat-sirutteok](https://www.google.com/search?tbm=isch&q=%ED%8C%A5%EC%8B%9C%EB%A3%A8%EB%96%A1) (팥시루떡), instead. This year dongji falls on the 14th day of the lunar month, mid-month, so the porridge is back.",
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
      { type: 'h', icon: 'calendar', text: 'Calendars, socks and sharing' },
      {
        type: 'p',
        text: "Dongji had other customs too. The royal observatory used to hand out next year's almanac on this day, so a new calendar was a dongji gift. Some Seoul venues still give out free calendars for the coming year.",
      },
      {
        type: 'p',
        text: "Another old custom, **dongji heonmal** (동지헌말), was to sew new traditional socks for the older people in the family and wish them a long, healthy life.",
      },
      {
        type: 'p',
        text: "And the porridge was shared. A family that couldn't make any got a bowl from the neighbours, quietly, so nobody felt embarrassed.",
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
          "**Unhyeongung** (운현궁), a royal house near Anguk Station: on dongji itself, **400 bowls of porridge** from 11:30 until they ran out, plus traditional games and a calendar poster for the new year.",
          "**National Folk Museum** (국립민속박물관) inside Gyeongbokgung: a dongji ceremony anyone could bow at, a mask dance and talisman stamps. In porridge years it has handed out up to 1,000 bowls.",
          "**Namsangol Hanok Village** (남산골한옥마을): a Saturday before the day, with talisman making, red bean tea, rice cakes and free desk calendars.",
        ],
      },
      {
        type: 'p',
        text: "This year's programmes aren't out yet, so check the venues on Naver Map in mid-December. On any other winter day, porridge shops and traditional tea houses in Insadong and Samcheong-dong sell the sweeter [danpatjuk](https://www.google.com/search?tbm=isch&q=%EB%8B%A8%ED%8C%A5%EC%A3%BD) (단팥죽). Supermarkets sell ready-made patjuk in pouches too.",
      },
      {
        type: 'p',
        text: "Patjuk itself is not very sweet. People add a pinch of salt or a spoon of sugar at the table, whichever they like. I like mine with the chewy rice cake balls inside. They are my favourite part.",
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
    title: "Korea's first sunrise of the year: what it means and where to watch it in 2027",
    description: 'Why Koreans watch the first sunrise on 1 January, and the 2027 sunrise times in Seoul, Jeongdongjin, Busan and Jeju, all reached without a car.',
    teaser: 'The real New Year party starts at 7:30 in the morning.',
    icon: 'sunrise',
    date: '2026-11-25',
    updated: '2026-12-03',
    keywords: ['FirstSunrise', 'Haedoji', 'KoreanNewYear', 'NewYearInKorea', 'Jeongdongjin', 'Haeundae', 'SeongsanIlchulbong', 'SeoulSunrise', 'KoreaInWinter', 'KoreaTravel'],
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
        text: "This is **haedoji** (해돋이), the first sunrise of the year. Going out to greet it is called **haemaji** (해맞이), and for many people it's as much a part of New Year as the midnight countdown.",
      },
      {
        type: 'p',
        text: "On 1 January 2027 the sun comes up at about **7:47** in Seoul and between about 7:30 and 7:40 on the east and south coasts. Be in your spot by 7 am, earlier at the big beaches.",
      },
      {
        type: 'p',
        text: "The first sunrise I remember best was on **Jirisan** (지리산), in the army. We had to climb the mountain to see it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'sunrise', text: 'Why the first sunrise' },
      {
        type: 'p',
        text: "You make a **wish**, a **sowon** (소원), as the sun comes up over the edge. Festivals hand out paper slips to write it on, and plenty of people go as a couple or with family.",
      },
      {
        type: 'p',
        text: "Most wishes are plain ones: good health for yourself and your family, a new job, an easier year for money.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "Then everyone goes home for a bowl of [tteokguk](https://www.google.com/search?tbm=isch&q=%EB%96%A1%EA%B5%AD) (떡국), rice cake soup. The old saying goes that you only turn a year older once you've eaten it. My [Korean age post](https://koreatravelpath.com/blog/2026-11-28-1730/) explains that one.",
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
        type: 'table',
        head: ['Place', 'Sunrise, 1 Jan', 'Getting there'],
        rows: [
          ['Seoul hills', 'about 7:47', 'subway, first trains before 6 am'],
          ['Jeongdongjin, Gangneung', 'about 7:39', 'KTX from Seoul, about 2 hours'],
          ['Haeundae, Busan', 'about 7:32', 'Busan subway Line 2, Haeundae Station'],
          ['Seongsan Ilchulbong, Jeju', 'about 7:36', 'bus or taxi from Jeju City'],
        ],
      },
      {
        type: 'p',
        text: "The times are for sea level. On a hill you see the sun a little earlier.",
      },
      {
        type: 'list',
        items: [
          "**Seoul**: hills like **Achasan** (아차산), near Achasan and Gwangnaru stations on Line 5, and **Haneul Park** (하늘공원, Haneul Gongwon), near World Cup Stadium Station on Line 6, had free district festivals last year with music and wish slips. Naksan Park and Namsan were packed too, and a Han River bridge works as well.",
          "**Jeongdongjin** (정동진), Gangneung: a little station right on the beach. Gangneung holds sunrise events there and at Gyeongpo and Jumunjin on 31 December and 1 January. Last year KTX seats from Seoul for 31 December were nearly sold out, so book an east-coast train as soon as you can. The cliff path there was {red:closed during the sunrise hours} last year.",
          "**Haeundae** (해운대), Busan: the biggest crowd. News reports expected more than 100,000 people on the beach last year.",
          "**Seongsan Ilchulbong** (성산일출봉), Jeju: the 'sunrise peak'. Last year's festival ran from 31 December into New Year's morning, and only 500 people could climb to the top at dawn, with passes booked online from 22 December, first come, first served. Without one, **Gwangchigi Beach** (광치기해변) below the peak shows the peak and the sun together.",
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
      { type: 'space' },
      { type: 'h', icon: 'gloves', text: 'What to bring for the cold' },
      {
        type: 'p',
        text: "Dress for minus ten. Last New Year's morning Seoul fell to about minus 10 °C, and the wind on the coast makes it feel colder. You stand still for an hour, so wear more than you would for a walk.",
      },
      {
        type: 'list',
        items: [
          'A long down coat, a hat, gloves and a scarf.',
          'Heat packs, **hatpaek** (핫팩), from any convenience store. Put one in each pocket.',
          'Something hot to drink in a flask.',
          'A small light for a dark hill path, and shoes with grip.',
        ],
      },
      {
        type: 'p',
        text: "Get there an hour early. On the coast people start arriving about two hours before sunrise. My [December clothes post](https://koreatravelpath.com/blog/2026-11-11-1728/) has more on layers.",
      },
      {
        type: 'p',
        text: "If you're in Korea on 1 January, set an alarm. A Seoul hill is enough, but the sea is better. If you stay up for the [Bosingak bell](https://koreatravelpath.com/blog/2026-11-27-1652/) at midnight, it will be a short night.",
      },
    ],
  },
  {
    id: '2026-11-24-1702',
    title: 'Lovely Runner filming locations: the blue gate, the bridge and the pond',
    description: 'Lovely Runner filming locations in Suwon and Seoul: Sol\'s house, the blue gate and Hwahongmun, with the bus, subway and best time to go.',
    teaser: 'A family still lives behind the blue gate.',
    icon: 'umbrella_with_rain_drops',
    date: '2026-11-24',
    updated: '2026-12-03',
    keywords: ['LovelyRunner', 'LovelyRunnerFilmingLocations', 'KDrama', 'Suwon', 'Hwaseong', 'Haenggungdong', 'Hwahongmun', 'Seongbukcheon', 'ByeonWooSeok', 'KoreaTravel'],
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
        text: "The painted walls where Sol pins Sun-jae to the wall on the way to school are five minutes away, in the mural village. The café streets around them, called **Haengridan-gil** (행리단길), were used for filming too, so the whole area feels like the drama.",
      },
      { type: 'space' },
      { type: 'h', icon: 'blue_heart', text: 'The gate and the pond' },
      {
        type: 'p',
        text: "Ten minutes on is **Hwahongmun** (화홍문), the water gate in the old fortress wall. Sun-jae finally confesses on the small footbridge over the stream just below it.",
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
        text: "Right beside it, the pavilion **Banghwasuryujeong** (방화수류정) looks down on a small pond, **Yongyeon** (용연). This is where Sun-jae teaches Sol to ride a bike. At night the pavilion glows just like it does on screen.",
      },
      {
        type: 'p',
        text: "The fortress wall, the gate and the pond are free and open all year, day and night. You only pay if you go into the palace, Hwaseong Haenggung, in the middle of the old town.",
      },
      { type: 'space' },
      { type: 'h', icon: 'water_wave', text: 'Where it begins, in Seoul' },
      {
        type: 'p',
        text: "The scene where it all begins is in Seoul. Sol slips while reaching for Sun-jae's watch in [Seongbukcheon](https://www.google.com/search?tbm=isch&q=%EC%84%B1%EB%B6%81%EC%B2%9C%20%EC%84%A0%EC%9E%AC%20%EC%97%85%EA%B3%A0%20%ED%8A%80%EC%96%B4) (성북천), a small stream five minutes from Sungshin Women's University Station on line 4. It's a calm neighbourhood stream, far quieter than Cheonggyecheon.",
      },
      {
        type: 'p',
        text: "Take exit 2 and walk down to the water by the Seongbuk-gu Office. There are wooden decks, benches and stepping stones on both banks, and you can follow the path along the stream for as long as you like.",
      },
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Getting to Suwon, and when to go' },
      {
        type: 'p',
        text: "The easiest way from Seoul is the red express bus **7770** from **Sadang Station** (line 4), exit 4. Get off at the Jangan Park stop by **Janganmun**, the big north gate. From there Hwahongmun is a short walk east along the wall, and the lanes of Haenggung-dong are just to the south.",
      },
      {
        type: 'p',
        text: "From Gangnam, bus **3000** goes to Suwon too. Or take the subway (line 1 or the Suin-Bundang line) to **Suwon Station**. Cross through the underpass and take city bus 60, 660, 7 or 7-2 to the same Jangan Park stop.",
      },
      {
        type: 'p',
        text: "Go on a weekday if you can, and come in the afternoon. In December it's dark soon after five, so you don't have to wait long for the lights at the pond.",
      },
      { type: 'route', cityId: 'gyeonggi-do', pathId: 'hwaseong', text: 'All six Suwon filming spots on our fortress walk map' },
      {
        type: 'p',
        text: 'Walk the wall, see the blue gate from the lane, and stay until the lights come on at the pond.',
      },
    ],
  },
  {
    id: '2026-11-23-1651',
    title: 'Jeju Olle trail in winter: which route to walk',
    description: 'Jeju Olle trail in winter: routes 5, 6 and 7 on the warmer south coast. Daylight, buses to the start, the Olle passport and what to pack.',
    teaser: 'The island has two winters.',
    icon: 'tangerine',
    date: '2026-11-23',
    updated: '2026-12-22',
    keywords: ['JejuOlle', 'JejuOlleTrail', 'OlleTrail', 'JejuInWinter', 'Jeju', 'Seogwipo', 'Tangerine', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "For a winter walk on the **Olle trail** (제주올레, Jeju Olle), take **routes 5, 6 and 7** on the south coast around **Seogwipo**. I've been to Jeju twice, and these three are the routes I loved.",
      },
      {
        type: 'p',
        text: "The reason is that Jeju has two winters. The cold **northwest wind** comes in from Siberia and hits the north side first, where Jeju City and the airport are. Hallasan stands in its way, so the south coast stays a couple of degrees warmer, and Jeju City gets strong wind on about five times as many days.",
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
        text: "So if you're walking between December and February, walk the south.",
      },
      { type: 'space' },
      { type: 'h', icon: 'tangerine', text: 'South coast, orange trees' },
      {
        type: 'table',
        head: ['Route', 'From and to', 'Length'],
        rows: [
          ['5', 'Namwon Port to Soesokkak', '13.4 km, 4 to 5 hours'],
          ['6', 'Soesokkak to the Olle Tourist Center', '10.1 km, 3 to 4 hours'],
          ['7', 'Olle Tourist Center to Seogwipo Bus Terminal', '12.9 km, 3 to 4 hours'],
        ],
      },
      {
        type: 'p',
        text: "From mid-November to the end of December, the orchards beside the path are full of **gamgyul** (감귤), Jeju's tangerines, behind low black stone walls. Picking farms stay open into January.",
      },
      {
        type: 'p',
        text: "Route 6 is the gentle one and ends at the market in town. Route 7 is the cliff route, and route 5 passes the old [camellia grove at Wimi](https://koreatravelpath.com/blog/2026-11-21-1750/), which flowers in winter. I walked them in fog and drizzle and still loved all three. The deck paths are really well made, and the views are unforgettable.",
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
      { type: 'h', icon: 'sunrise', text: 'Weather and daylight' },
      {
        type: 'p',
        text: "In January Seogwipo averages about 11 °C in the afternoon and 4 °C in the early morning. Jeju City is cooler by day, about 9 °C, with more wind and more rainy days. Snow rarely settles on the coast, but Hallasan above you is often white.",
      },
      {
        type: 'p',
        text: "The days are short. In December and January the sun rises around 7:20 to 7:40 and sets around 17:30 to 17:50, so you have about ten hours of light. The Olle office asks walkers to **finish by 5 pm in winter** (6 pm in summer). If you walk alone, it suggests starting at 9 am, when you are most likely to meet other walkers.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Getting to the start' },
      {
        type: 'p',
        text: "Stay in Seogwipo and walk one route a day. Buses from Jeju Airport to Seogwipo take a little over an hour. For route 5, bus **201** stops at **Namwon Port** (남원포구입구, Namwonpogu ipgu), about 30 minutes east of Seogwipo. Route 6 starts at Soesokkak, where route 5 ends, a short taxi ride from town.",
      },
      {
        type: 'p',
        text: "Route 7 starts at the **Olle Tourist Center** in Seogwipo, a short walk from the market, and ends at the bus terminal with buses back to Jeju City and the airport. Naver Map works in English and shows the bus times.",
      },
      {
        type: 'p',
        text: "The official info desks at Namwon Port (08:30 to 17:00) and the Tourist Center (08:30 to 17:30) close for lunch from 12:00 to 13:00, and {red:on the day of Seollal and Chuseok}.",
      },
      { type: 'space' },
      { type: 'h', icon: 'compass', text: 'Which route is right for you?' },
      {
        type: 'table',
        head: ['You want', 'Pick', 'Why'],
        rows: [
          ['The easiest first walk', 'Route 6', 'Shortest option, gentle distance and an easy finish in Seogwipo'],
          ['Sea views and cliff paths', 'Route 7', 'The best coastal finish, with the bus terminal close at the end'],
          ['A quieter village walk', 'Route 5', 'Port views, orchards and the Wimi camellia grove'],
          ['A full route day', 'Routes 5-6-7', 'Start early and stay overnight in Seogwipo for two or three days'],
        ],
      },
      {
        type: 'p',
        text: 'For a first winter visit, choose route 6 or 7. Route 5 is more enjoyable if you have the whole day and want the orchard and village scenery.',
      },
      { type: 'space' },
      { type: 'h', icon: 'passport_control', text: 'Passport, safety and your bag' },
      {
        type: 'p',
        text: "The [Olle passport](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EC%A3%BC%EC%98%AC%EB%A0%88%20%ED%8C%A8%EC%8A%A4%ED%8F%AC%ED%8A%B8) costs **₩20,000**, printed or in the Olle Pass app. You buy it at the airport, the Tourist Center or an info desk, and stamp it at the start, middle and end of each route. Follow the blue and orange ribbons and the little blue horse signs called [ganse](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EC%A3%BC%EC%98%AC%EB%A0%88%20%EA%B0%84%EC%84%B8) (간세).",
      },
      {
        type: 'list',
        items: [
          "⛴️ Udo, Gapado and Chuja-do are Olle routes too, but their **ferries stop in high wind**, and winter has plenty of it. The last boat back from Udo goes around 17:00 from November to February.",
          "🌬️ Route 17 on the north coast runs past the airport into Jeju City. Save it for a calm day.",
          "📞 Walking alone? Tell the **Jeju Olle call centre** (064-762-2190) your route before you set off, and they'll ring you every hour to check you're fine (weekdays 08:00 to 18:30, weekends 09:00 to 18:00).",
          "🎒 Pack a windproof jacket, a rain layer, gloves, water and a snack. There are few shops between the villages, and wet rock and decks get slippery.",
        ],
      },
      {
        type: 'p',
        text: "In winter, walk the south coast, with tangerines on one side and the sea on the other, and be back before it gets dark.",
      },
    ],
  },
  {
    id: '2026-11-22-1755',
    title: 'Reply 1988: the Netflix K-drama that brings the old days back',
    description:
      'Is Reply 1988 on Netflix, and is it about time travel? What the K-drama is about, what it brings back, and how to visit the real Ssangmun-dong by subway.',
    teaser: 'Before the apartments, there was the alley.',
    icon: 'houses',
    date: '2026-11-22',
    updated: '2026-12-03',
    keywords: ['Reply1988', 'Reply1988Netflix', 'Kdrama', 'KdramaOnNetflix', 'OldSeoul', 'Korea1980s', 'Ssangmundong', 'Hyeri', 'ParkBogum', 'KdramaRecommendation', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "If a Korean friend tells you to watch just one drama, there's a good chance it's **Reply 1988** (응답하라 1988). Koreans shorten it to **eung-pal** (응팔).",
      },
      {
        type: 'p',
        text: "Is it on Netflix? In many countries, yes, the US and the UK among them, but not in every country, so search for it in your own Netflix app. Is it about time travel? No. Nobody jumps through time. It's a family drama set in 1988, with a few short scenes of the grown-up Deok-sun looking back.",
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
        text: "I watched every episode, and it brought so much back: the songs from the daehak gayoje (대학가요제), the university song festival on TV, the singers and dance groups everyone loved, even the snacks and the TV ads.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'houses', text: 'Things Seoul has almost lost' },
      {
        type: 'list',
        items: [
          "🔥 **Coal briquettes**, [yeontan](https://www.google.com/search?tbm=isch&q=%EC%97%B0%ED%83%84%20%EA%B3%A8%EB%AA%A9) (연탄): round grey blocks full of holes that heated the house. The burnt-out ones piled up white beside the gate.",
          "🍲 **Side dishes next door**: whoever made too much sent a bowl to the neighbours, and the bowl never came back empty.",
          "🪑 **The alley bench**, **pyeongsang** (평상): a low wooden platform where the mums sat in the evening, trimming vegetables and talking about their husbands and their in-laws.",
          "📻 **Late-night radio**: teenagers in their rooms with **byeori binnaneun bame** (별이 빛나는 밤에), \"On a Starry Night\", the music show hosted by the singer Lee Moon-sae.",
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
          "📺 There are **20 episodes**, and each one runs about an hour and a half, some closer to two hours. One a night is plenty.",
          "🤫 It hides who Deok-sun (played by **Hyeri**) marries until the very last episode, and Korea split into two camps over it. Don't google it.",
          "🎵 The soundtrack sings old Korean songs again. **sonyeo** (소녀), \"Girl\", is Lee Moon-sae's song in a new voice by Oh Hyuk, and **geokjeong marayo geudae** (걱정말아요 그대), \"Don't Worry\", is sung by Lee Juck.",
          "⏳ If you were hoping for time travel, that's **Lovely Runner**, a different drama: see [where it was filmed](https://koreatravelpath.com/blog/2026-11-24-1702/).",
        ],
      },
      {
        type: 'p',
        text: "I think it's the closest you can get to old Seoul on a screen. Watch it for the alley and the families more than the plot.",
      },
      { type: 'space' },
      { type: 'h', icon: 'metro', text: 'Visiting Ssangmun-dong' },
      {
        type: 'p',
        text: "The alley itself was a set. It was built on an old army site in **Uijeongbu**, a city just north of Seoul, and torn down after the drama ended. Some scenes were shot in other places too: the lane where Deok-sun runs home in episode 2 is a mural village in Incheon.",
      },
      {
        type: 'p',
        text: "The real Ssangmun-dong is still there, and easy to reach. Take **line 4** to **Ssangmun Station**. From Myeongdong it's about half an hour on the same line, with no change.",
      },
      {
        type: 'p',
        text: "The small lanes behind exit 2, which locals now call [Ssangridan-gil](https://www.google.com/search?tbm=isch&q=%EC%8C%8D%EB%A6%AC%EB%8B%A8%EA%B8%B8) (쌍리단길), still have that low, cosy feel. Near the entrance it's like an old market lane, with fried snacks, [tteokbokki](https://www.google.com/search?tbm=isch&q=%EB%96%A1%EB%B3%B6%EC%9D%B4) (떡볶이) and [odeng](https://koreatravelpath.com/blog/2026-12-03-1740/) skewers, and further in there are small new cafés and restaurants.",
      },
      {
        type: 'p',
        text: "Ssangmun-dong is also the home town of **Dooly**, the baby dinosaur from a cartoon many Koreans grew up with, and there's a Dooly Museum in the neighbourhood. People live in these lanes, so walk slowly and keep your voice down.",
      },
    ],
  },
  {
    id: '2026-11-21-1750',
    title: "Camellia season on Jeju: Korea's winter flower",
    description:
      'Camellia season on Jeju runs from late November to March: pink camellias first, red ones in January and February. Where to see them, entry fees and buses.',
    teaser: 'The flower that blooms three times.',
    icon: 'love_letter',
    date: '2026-11-21',
    updated: '2026-12-03',
    keywords: ['Camellia', 'CamelliaSeason', 'Dongbaek', 'Jeju', 'CamelliaHill', 'KoreaWinter', 'WinterFlowers', 'WhenTheCamelliaBlooms', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Korea's winter flower is the camellia, **dongbaekkkot** (동백꽃). It opens when almost nothing else does, red against dark green leaves, sometimes with snow on them.",
      },
      {
        type: 'p',
        text: 'On Jeju the season runs from **late November to March**. The pink ones peak from mid-December into January, and the native red ones from mid-January into early February.',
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
        text: "Its flower meaning is **\"I love you more than anyone\"**. If the name sounds familiar, you may know the K-drama [When the Camellia Blooms](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EB%B0%B1%EA%BD%83%20%ED%95%84%20%EB%AC%B4%EB%A0%B5) (동백꽃 필 무렵, Dongbaekkkot pil muryeop). The heroine is called Dong-baek, and her bar is called Camellia.",
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'Pink first, red later' },
      {
        type: 'p',
        text: "There are two kinds. The pink **aegi-dongbaek** (애기동백), \"baby camellia\", opens first, from **November to January**, and drops its petals one at a time. Most of the big paid gardens are full of it. In early December you may still find many buds, so mid-December is safer.",
      },
      {
        type: 'p',
        text: "The native red **dongbaek** (동백) comes later and stays through winter into early spring. That's the one that falls whole, and by February the ground under the old trees turns red. The red trees grow mostly in villages and old groves, and many of those are free to walk through.",
      },
      {
        type: 'img',
        src: 'camellia-pink.jpg',
        alt: 'A pink camellia flower with a yellow centre in front of dark leaves, more pink flowers behind',
        caption: 'Pink camellias at Camellia Hill, Jeju, photographed on 12 November.',
        href: 'https://www.flickr.com/photos/59899594@N00/5253866724/',
        credit: { author: 'golbenge', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      {
        type: 'p',
        text: "For centuries Koreans also pressed the seeds into **dongbaek-gireum** (동백기름), camellia oil, and combed it through their hair.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'Where to see it on Jeju' },
      {
        type: 'list',
        items: [
          "🏞️ [Camellia Hill](https://www.google.com/search?tbm=isch&q=%EC%B9%B4%EB%A9%9C%EB%A6%AC%EC%95%84%ED%9E%90%20%EB%8F%99%EB%B0%B1) (카멜리아힐): about **6,000 trees of 500 kinds**, so something is always in flower. Its camellia festival began on 20 November. Adults **₩12,000**, open every day 08:30 to 18:00 from November to February, last tickets at 17:00.",
          "🌳 [Wimi dongbaek grove](https://www.google.com/search?tbm=isch&q=%EC%9C%84%EB%AF%B8%20%EB%8F%99%EB%B0%B1%EB%82%98%EB%AC%B4%EA%B5%B0%EB%9D%BD) (위미 동백나무군락): a village woman, Hyun Maeng-chun, saved for years to buy bare land and planted camellia seeds there as a wall against the sea wind. More than 500 of her trees still stand. It's an open village lane, **free**, at its best from mid-January.",
          "🌿 [Dongbaek Forest](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EB%B0%B1%ED%8F%AC%EB%A0%88%EC%8A%A4%ED%8A%B8) (동백포레스트): round, clipped pink trees, best from late December into January. Go in the morning. Adults **₩7,000**, open from 09:00 until about 17:00.",
          "🌸 [Jeju Dongbaek Arboretum](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EC%A3%BC%EB%8F%99%EB%B0%B1%EC%88%98%EB%AA%A9%EC%9B%90) (제주동백수목원): big ball-shaped pink trees near Wimi. Adults **₩8,000**. {red:Closed from late March to mid-November.}",
          "🌺 [Hueree](https://www.google.com/search?tbm=isch&q=%ED%9C%B4%EC%95%A0%EB%A6%AC%20%EB%8F%99%EB%B0%B1) (휴애리): a garden park whose camellia festival last winter ran from mid-November to the end of January. Adults **₩13,000**, 09:00 to 18:00, last entry 16:30.",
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
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Getting there, and photo manners' },
      {
        type: 'p',
        text: "Bus **201** runs along the east and south coast from Jeju Bus Terminal to Seogwipo. Get off at the **Dongbaek Sumogwon (동백수목원)** stop for the arboretum and the Wimi grove. The grove is on [Olle route 5](https://koreatravelpath.com/blog/2026-11-23-1651/), one of the routes I loved on Jeju.",
      },
      {
        type: 'p',
        text: "I walked Olle route 5 on one of my two Jeju trips, in fog and a light drizzle. Along the stone walls in Wimi there were dark green camellia hedges, and a few red flowers lay whole on the wet path. I stopped to take photos more than I walked that day.",
      },
      {
        type: 'p',
        text: "Dongbaek Forest and Hueree are far from the bus stops, so take a taxi from Seogwipo. Camellia Hill is about 15 minutes by taxi from Jungmun. To the driver, say **Kamelliahil ga juseyo (카멜리아힐 가 주세요)**, to Camellia Hill please.",
      },
      {
        type: 'p',
        text: "Part of the Wimi grove is private land, and the lanes run past people's homes. Stay out of the walled yards, and don't pick the flowers or shake the branches to make them fall. At the busy photo spots, take your photo and let the next person in. Mornings are quieter.",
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
    description: 'Garden of Morning Calm lights, 4 Dec 2026 to 14 Mar 2027: hours, the ₩11,000 ticket, and the train and bus 30-6 from Seoul, plus the last bus.',
    teaser: 'The last bus leaves before the garden closes.',
    icon: 'sparkles',
    date: '2026-11-20',
    updated: '2026-12-22',
    keywords: ['GardenOfMorningCalm', 'LightingFestival', 'Gapyeong', 'KoreaWinter', 'WinterLights', 'DayTripFromSeoul', 'NamiIsland', 'Cheongpyeong', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Every winter the **Garden of Morning Calm** (아침고요수목원) wraps its trees, hedges and whole hillsides in lights. This is the photo of Korean winter you've probably seen already. It's in a mountain valley in Gapyeong, about two hours east of central Seoul by train and bus.",
      },
      {
        type: 'p',
        text: "I went there with my ex-girlfriend. You see couples everywhere, because it's a popular date place in winter. Walking slowly under the lights in the cold air, holding hands, was really nice, and we took a lot of photos.",
      },
      {
        type: 'table',
        head: ['Your plan', 'Worth it?', 'Choose this instead'],
        rows: [
          ['Only the garden, no other stop', 'Maybe not', 'Choose a Seoul light event if travel time matters'],
          ['Nami Island plus the garden', 'Yes', 'Leave Nami by mid-afternoon and arrive before dusk'],
          ['A warm indoor evening', 'No', 'Stay in Seoul or pick a palace and museum plan'],
          ['A romantic winter evening', 'Yes', 'Dress for wind and leave before the last bus'],
        ],
      },
      {
        type: 'p',
        text: "Is it worth the trip without a car? I think yes, if you make it the end of a Gapyeong day. The train and one local bus get you there easily. The only hard part is the last bus back.",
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
        text: "The lights are called **osaek byeolbit jeongwonjeon** (오색별빛정원전), the garden of five-coloured starlight. This winter they're on from **4 December 2026 to 14 March 2027**, every day.",
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Is it worth the trip?' },
      {
        type: 'p',
        text: "Two hours each way is a lot for one evening walk. With [Nami Island](https://koreatravelpath.com/blog/2026-10-30-0845/) in the afternoon and the garden at dusk, it's a full day out. I went to Nami Island in autumn for the maples, and there are animals you can feed there.",
      },
      {
        type: 'p',
        text: 'Get there before sunset. You see the garden in daylight first, then the lights come on at 17:00 and the valley goes blue and purple around you.',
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
        text: "Dress warmer than you would in Seoul. It's a valley in the hills and you're outside the whole time. At Christmas I used to walk around with my best friend just for the lights and the atmosphere. If you want lights in the city instead, see [where Seoul lights up for Christmas](https://koreatravelpath.com/blog/2026-11-26-1750/).",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'ticket', text: 'Tickets and hours' },
      {
        type: 'table',
        head: ['Ticket', 'Price'],
        rows: [
          ['Adult', '₩11,000'],
          ['Teenager', '₩8,500'],
          ['Child (36 months to primary school)', '₩7,500'],
          ['65 and over, with ID', '₩9,000'],
        ],
      },
      {
        type: 'p',
        text: "You buy the ticket at the gate. There is no booking, so nothing sells out. At the window, say **eoreun du jang juseyo (어른 두 장 주세요)**, two adult tickets please.",
      },
      {
        type: 'p',
        text: "During the lights the garden is open 10:00 to 21:00, and until 23:00 on Saturdays. Last entry is an hour before closing. Once you walk out you can't go back in, and there is no refund when it rains. Pets and drones are not allowed.",
      },
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Without a car' },
      {
        type: 'list',
        items: [
          '🚆 ITX-Cheongchun train from **Yongsan** or **Cheongnyangni** to **Cheongpyeong Station**, about 35 minutes from Cheongnyangni. Not every train stops there, so check the times in the Korail app. The slower Gyeongchun Line subway stops there too.',
          '🚌 City bus **30-6** from Cheongpyeong bus terminal, via the station, to the garden, which is the last stop. Late afternoon buses leave the terminal at 16:00, 17:20 and 17:50. A taxi takes about 20 minutes.',
          '⏰ Buses back leave the garden at 18:00, 18:30, 18:50 and 20:00. {red:The last bus back leaves the garden at 20:00}, on Saturdays too. After that you need a taxi.',
        ],
      },
      {
        type: 'p',
        text: "For a taxi, say **Achim Goyo Sumogwon ga juseyo (아침고요수목원 가 주세요)**, to the Garden of Morning Calm please. Hailing one can be hard, so read about [the taxi app for foreigners](https://koreatravelpath.com/blog/kakao-t-for-foreigners/) first.",
      },
      {
        type: 'p',
        text: "There is also the Gapyeong city tour bus, ₩8,000 for a day pass, {red:not running on Wednesdays}. It's handy for getting between the sights, but its last bus leaves the garden at 18:25 in December and January, about an hour after dark. I'd ride it there and take the 30-6 back. Some tour companies also run evening shuttle buses from central Seoul during the lights, usually with the garden ticket extra.",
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
        text: "Go on a weekday, arrive around four, and check the bus times at the stop before you walk in.",
      },
      { type: 'route', cityId: 'gyeonggi-do', pathId: 'gapyeong', text: 'Gapyeong day trip: Nami Island, the gardens and the lake cafés' },
    ],
  },
  {
    id: '2026-11-20-0617',
    title: 'How to fold the jjimjilbang lamb towel (and why Koreans crack eggs on their heads)',
    description:
      'How to fold the jjimjilbang lamb towel in four steps, why Koreans crack baked eggs on their heads, and what a first visit costs and how it works.',
    teaser: 'Lose at rock-paper-scissors, wear the egg.',
    icon: 'ewe',
    date: '2026-11-20',
    updated: '2026-12-03',
    keywords: ['Jjimjilbang', 'SheepTowel', 'Yangmeori', 'KoreanSauna', 'KoreanSpa', 'KDrama', 'Sikhye', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "If you've watched K-dramas, you've seen it: someone in a jjimjilbang T-shirt on a heated floor, a towel on their head shaped like two little sheep ears. That's the [yangmeori](https://www.google.com/search?tbm=isch&q=%EC%B0%9C%EC%A7%88%EB%B0%A9%20%EC%96%91%EB%A8%B8%EB%A6%AC) (양머리), the lamb towel, and it lives in the **jjimjilbang** (찜질방), the Korean bathhouse.",
      },
      {
        type: 'p',
        text: 'The eggs on foreheads are a game. Two friends play rock-paper-scissors, and the loser gets a baked egg cracked on their head. You can fold the towel yourself in a minute, and the steps are below.',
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
        text: "It isn't a rule, just fun, and it makes every photo better. If the rolls keep coming loose, roll them tighter and push the towel down a little over your ears.",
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
        text: 'The snack is [maekbanseok gyeran](https://www.google.com/search?tbm=isch&q=%EB%A7%A5%EB%B0%98%EC%84%9D%20%EA%B3%84%EB%9E%80) (맥반석 계란), eggs baked slowly in the hot rooms until the shells turn brown. You buy them at the snack bar, and that is where the rock-paper-scissors starts.',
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
        text: 'These eggs are harder than boiled ones, so go gently. A tap is enough to crack the shell, and everyone laughs anyway.',
      },
      {
        type: 'p',
        text: 'Wash it down with an ice-cold [sikhye](https://www.google.com/search?tbm=isch&q=%EC%B0%9C%EC%A7%88%EB%B0%A9%20%EC%8B%9D%ED%98%9C) (식혜), a sweet rice drink with soft grains of rice floating in it. Egg, sikhye and lamb towel are the classic set.',
      },
      {
        type: 'p',
        text: "That's my favourite part. I go to a jjimjilbang often, mostly in winter when my body feels stiff. I sit in the hot room until my back loosens and I can't take the heat any more. Then I walk out and buy a cold sikhye. After the hot rooms, a cold sikhye is the best.",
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
        text: 'Even BTS did the full set. Jimin and Jungkook spent a sauna day with Choo Sung-hoon, sikhye and all:',
      },
      {
        type: 'video',
        id: 'blxtdZKpq_U',
        title: 'BTS Jungkook and Jimin at the sauna with Choo Sung-hoon',
        caption: 'Choo Sung-hoon’s own channel.',
      },
      { type: 'space' },
      { type: 'h', icon: 'door', text: 'Your first visit' },
      {
        type: 'p',
        text: 'Entry in Seoul usually costs about ₩10,000 to ₩16,000, a little more in the evening. Most big jjimjilbang are open 24 hours and the ticket covers as long as you stay, so some travellers sleep there on the warm floor. A few charge extra for the night, so ask at the desk.',
      },
      {
        type: 'p',
        text: 'Shoes go in a small locker by the door. At the desk you get a key on a wristband, a T-shirt and shorts, and the small towels you need for the sheep ears.',
      },
      {
        type: 'p',
        text: 'The baths are split by gender and everyone is nude there. Look for **yeotang** (여탕) for women and **namtang** (남탕) for men, and shower before you get in the water. The hot rooms, the snack bar and the sleeping floor are shared, and everyone wears the clothes from the desk.',
      },
      {
        type: 'p',
        text: "You won't be the only visitor from abroad. At one big spa in Busan's Centum City, almost half the guests last year came from other countries.",
      },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['eoreun han myeong-iyo (어른 한 명이요)', 'one adult, please'],
          ['gyeran du gae juseyo (계란 두 개 주세요)', 'two eggs, please'],
          ['sikhye han jan juseyo (식혜 한 잔 주세요)', 'one sikhye, please'],
          ['yeotang (여탕) / namtang (남탕)', "women's bath / men's bath"],
        ],
      },
      {
        type: 'p',
        text: 'How the baths, the hot rooms and the old stone kilns work is in [my Korean sauna post](https://koreatravelpath.com/blog/korean-sauna-stone-oven-for-humans/). For the cold walk there and back, see [what to wear in Seoul in December](https://koreatravelpath.com/blog/2026-11-11-1728/). It is more fun with a friend.',
      },
    ],
  },
  {
    id: '2026-11-19-1639',
    title: 'Strawberry season in Korea: when it is, where to pick and eat them',
    description: 'Strawberry season in Korea runs from about December to April. This winter\'s prices, picking farms by subway, hotel buffets and Seongsu bakeries.',
    teaser: 'Here they ripen in the snow.',
    icon: 'strawberry',
    date: '2026-11-19',
    updated: '2026-12-03',
    keywords: ['KoreanStrawberry', 'StrawberrySeason', 'StrawberryPicking', 'Seolhyang', 'StrawberryBuffet', 'Seongsu', 'SeoulBakery', 'KoreaWinter', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Strawberry season in Korea is in winter. The berries grow in warm greenhouses. The first ones reach the shops in late November, and the main season runs from about **December to April**. Picking farms often stay open into May. So in Seoul you eat fresh strawberries with snow outside.",
      },
      {
        type: 'p',
        text: "In season, strawberry desserts pop up all over town, from towers of [ttalgi-bingsu](https://www.google.com/search?tbm=isch&q=%EB%94%B8%EA%B8%B0%EB%B9%99%EC%88%98) (딸기빙수), strawberry shaved ice, to strawberry cream sandwiches in the convenience stores.",
      },
      {
        type: 'p',
        text: "I love strawberries, but in Korea they're really expensive. I just buy mine at the market. What I like most are the strawberry desserts in winter, and bingsu too, as long as it's not too sweet.",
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
      { type: 'h', icon: 'money_bag', text: 'Which berry, and what it costs' },
      {
        type: 'p',
        text: "The big, soft, very sweet one that most Koreans eat is [seolhyang](https://www.google.com/search?tbm=isch&q=%EC%84%A4%ED%96%A5%20%EB%94%B8%EA%B8%B0) (설향). Others to know:",
      },
      {
        type: 'list',
        items: [
          '[geumsil](https://www.google.com/search?tbm=isch&q=%EA%B8%88%EC%8B%A4%20%EB%94%B8%EA%B8%B0) (금실): smaller and pointed, firm, with a smell a bit like peach. Bakers like it.',
          '[jukhyang](https://www.google.com/search?tbm=isch&q=%EC%A3%BD%ED%96%A5%20%EB%94%B8%EA%B8%B0) (죽향): one of the sweetest, with a honey smell. It comes from about late January, often in department stores.',
          '[kingseuberi](https://www.google.com/search?tbm=isch&q=%ED%82%B9%EC%8A%A4%EB%B2%A0%EB%A6%AC%20%EB%94%B8%EA%B8%B0) (킹스베리), King\'s Berry: very big, 30 to 50 g for one berry.',
        ],
      },
      {
        type: 'p',
        text: "This winter started expensive. On 24 November the average shop price in Korea was about ₩32,900 a kilo, almost a fifth less than a week before. That's roughly ₩16,000 for a 500 g punnet. Prices usually rise again before Christmas, when bakeries buy for cakes, and fall from mid-January.",
      },
      {
        type: 'p',
        text: "Supermarkets and market stalls are the cheapest. Department stores sell the rarer, bigger kinds, usually for a lot more. At a stall you can say **ttalgi han paek juseyo (딸기 한 팩 주세요)**: one punnet of strawberries, please.",
      },
      { type: 'space' },
      { type: 'h', icon: 'metro', text: 'Picking your own, by subway' },
      {
        type: 'p',
        text: "Strawberry picking, **ttalgi ttagi cheheom (딸기 따기 체험)**, is a winter day out. You get a small box, pick in a warm greenhouse and take home about 500 g. It usually costs ₩18,000 to ₩22,000 per adult. I haven't tried it myself yet, but it looks like a fun winter day with friends.",
      },
      {
        type: 'p',
        text: "Many farms are in **Namyangju** and **Yangpyeong**, east of Seoul. The easiest to reach are around **Ungilsan station** on the Gyeongui-Jungang subway line, about an hour from central Seoul; some are a walk from the station. You book on Naver for a set time, and many farms are {red:closed on Mondays}. Without Korean, an English-guided day tour is easier.",
      },
      {
        type: 'p',
        text: "**Nonsan**, a big strawberry-growing town, holds a World Strawberry Industry Expo from **26 February to 21 March 2027**. Trains from Yongsan stop at Nonsan station.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'shortcake', text: 'Hotel buffets, bingsu and cake' },
      {
        type: 'p',
        text: "Every winter the big Seoul hotels run a [ttalgi bwipe](https://www.google.com/search?tbm=isch&q=%ED%98%B8%ED%85%94%20%EB%94%B8%EA%B8%B0%EB%B7%94%ED%8E%98) (딸기뷔페), a strawberry buffet, from December into spring. Koreans call it **ttalbwi (딸뷔)** for short. You get cakes, tarts and fresh berries, plus a few hot dishes. This December two of them charge up to ₩165,000 for an adult, and they still fill up, so book early.",
      },
      {
        type: 'p',
        text: "At a chain café, a fresh strawberry bingsu usually costs about ₩11,000 to ₩16,000. Hotels charge far more: last winter one Seoul hotel's strawberry bowl went over ₩100,000.",
      },
      {
        type: 'p',
        text: "The Korean Christmas cake is strawberry too, the **ttalgi saengkeurim keikeu (딸기 생크림 케이크)**. More in [my Christmas cake post](https://koreatravelpath.com/blog/2026-12-02-1831/).",
      },
      { type: 'space' },
      { type: 'h', icon: 'croissant', text: 'A strawberry day in Seongsu' },
      {
        type: 'p',
        text: "For a strawberry day in Seoul, I would go to **Seongsu**, the old warehouse quarter. The lanes on my map there are full of bakeries.",
      },
      {
        type: 'p',
        text: "**Hanjeongseon** on Yeonmujang-gil makes [chapssal-tteok](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EC%A0%95%EC%84%A0%20%EC%B0%B9%EC%8C%80%EB%96%A1) (찹쌀떡), soft rice-cake balls with fruit inside. The one to try is the [ssuk saeng-ttalgi](https://www.google.com/search?tbm=isch&q=%ED%95%9C%EC%A0%95%EC%84%A0%20%EC%91%A5%20%EC%83%9D%EB%94%B8%EA%B8%B0) (쑥 생딸기): a whole fresh strawberry in green mugwort dough. You taste the herb first, then the juice, and the berry is too big for one bite. The flavours change with the fruit.",
      },
      {
        type: 'p',
        text: "**Hearts Bakery** fills a bagel with fresh strawberries, strawberry cream and pistachio cream with crunchy kadaif, the [ttalgi dubai beigeul](https://www.google.com/search?tbm=isch&q=%ED%95%98%EC%B8%A0%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EB%94%B8%EA%B8%B0%EB%91%90%EB%B0%94%EC%9D%B4%EB%B2%A0%EC%9D%B4%EA%B8%80) (딸기 두바이 베이글). It is very sweet. Share it. At **Etre Bake House** people queue for the salt bread and financiers. Have them with a strawberry latte.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: "**Onion** is a bakery café in an old factory building, with raw concrete walls. The bread everyone carries out is the [pangdoreu](https://www.google.com/search?tbm=isch&q=%EC%96%B4%EB%8B%88%EC%96%B8%20%ED%8C%A1%EB%8F%84%EB%A5%B4) (팡도르), a tall golden loaf covered in powdered sugar. There's a queue at weekends.",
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
    description: 'Easy places to see deep snow in Korea: Seoraksan and Balwangsan by cable car, a birch forest and the Goblin fir path, with trains and buses.',
    teaser: 'The cable car does the climbing.',
    icon: 'snowflake',
    date: '2026-11-18',
    updated: '2026-12-03',
    keywords: ['KoreaWinter', 'SnowInKorea', 'Gangwon', 'Seoraksan', 'Balwangsan', 'WondaeriBirchForest', 'Goblin', 'SnowForecast', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Snow in Seoul is mostly a few wet flakes that are gone by lunch. For the deep kind that squeaks under your boots, you go east to **Gangwon-do**, the mountain province.",
      },
      {
        type: 'p',
        text: "Still, a snowy mountain is always pretty to me, even **Bukhansan** right in Seoul. When it turns white on a winter morning, I just stop and look at it for a while.",
      },
      {
        type: 'p',
        text: "And you don't have to climb anything. The easiest places are **Seoraksan** and **Balwangsan**, where a cable car takes you up, and two flat walks: the birch forest in Inje and the fir path at Woljeongsa temple.",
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
      { type: 'h', icon: 'calendar', text: 'When the snow is deepest' },
      {
        type: 'p',
        text: 'I think **January and February** are the best months. The weather records agree. Daegwallyeong, the high pass in Pyeongchang where Balwangsan stands, is one of the snowiest places in Korea, and its average January temperature is about 7 °C below zero.',
      },
      {
        type: 'table',
        head: ['Days with snow, average', 'Daegwallyeong (Balwangsan)', 'Sokcho (below Seoraksan)'],
        rows: [
          ['December', '11', '2'],
          ['January', '13', '5'],
          ['February', '12', '5'],
          ['March', '12', '4'],
        ],
      },
      {
        type: 'p',
        text: "The highlands get snow from December right through March. Sokcho on the coast gets much less, so look for it on the Seoraksan peaks. {red:The Wondae-ri birch forest closes from 2 March to 30 April} every year, so go before March.",
      },
      { type: 'space' },
      { type: 'h', icon: 'mountain', text: 'Up by cable car' },
      {
        type: 'p',
        text: "At **Seoraksan** a cable car takes about five minutes up to the bare rock of Gwongeumseong. Snowy peaks on one side, the **East Sea** on the other. It stops in strong wind, so go up in the morning. The express bus from Seoul to Sokcho takes about 2 hours 20 minutes, and city bus 7 or 7-1 goes on to the park entrance.",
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
        text: "At **Balwangsan**, above the Olympic ski slopes of Pyeongchang, a longer ride of about 20 minutes takes you to the top, almost 1,500 m up. On cold mornings the trees there are covered in [sanggodae](https://www.google.com/search?tbm=isch&q=%EB%B0%9C%EC%99%95%EC%82%B0%20%EC%83%81%EA%B3%A0%EB%8C%80) (상고대). That isn't snow. Freezing fog sticks to every twig and turns the whole forest white, and it melts as soon as the sun reaches it. So take the first cable car.",
      },
      {
        type: 'p',
        text: 'The KTX from Seoul Station to **Jinbu (Odaesan)** takes about 1 hour 40 minutes, then a taxi to Mona Yongpyong, where the cable car starts. I always take the fastest train to save time, and here that is the KTX.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'evergreen_tree', text: 'Walks that stay flat' },
      {
        type: 'p',
        text: "In Inje, the [Wondae-ri birch forest](https://www.google.com/search?tbm=isch&q=%EC%9D%B8%EC%A0%9C%20%EC%9B%90%EB%8C%80%EB%A6%AC%20%EC%9E%90%EC%9E%91%EB%82%98%EB%AC%B4%EC%88%B2%20%EA%B2%A8%EC%9A%B8) is about 690,000 white trunks standing in white snow. A wide forest road climbs to it in about an hour. {red:It is closed on Mondays and Tuesdays}, and in winter the last entry is at 2 pm. Buses run from Seoul to Inje, and a taxi from the Inje bus terminal takes about 20 minutes.",
      },
      {
        type: 'p',
        text: "Near Jinbu (Odaesan) KTX station, the [fir path to Woljeongsa](https://www.google.com/search?tbm=isch&q=%EC%9B%94%EC%A0%95%EC%82%AC%20%EC%A0%84%EB%82%98%EB%AC%B4%EC%88%B2%EA%B8%B8%20%EB%88%88) temple is about 1 km of flat earth under tall old trees. It's where Kim Shin and Eun-tak confess their love in **Goblin**, and with snow on the branches it looks just like the drama. A bus goes there from the Jinbu bus terminal, or take a taxi from the station.",
      },
      {
        type: 'p',
        text: "Then end the day in warm water. **Seorak Waterpia** in Sokcho has outdoor hot-spring pools facing the ridges you rode up that morning. Back in Seoul, a [jjimjilbang](https://koreatravelpath.com/blog/2026-11-20-0617/) does the same job. I go often in winter, when my body feels stiff from the cold.",
      },
      {
        type: 'route',
        cityId: 'gangwon-do',
        pathId: 'winter-trekking',
        text: 'Our winter map: Seoraksan, Balwangsan, the birch forest and the Goblin fir path',
      },
      { type: 'space' },
      { type: 'h', icon: 'gloves', text: 'Forecast and icy paths' },
      {
        type: 'p',
        text: "The Korea Meteorological Administration has [an English forecast page](https://www.weather.go.kr/neng/forecast/short-term.do), and its severe weather page lists heavy snow warnings. In Korean a heavy snow advisory is **daeseol juuibo (대설주의보)**. The government's **Emergency Ready App** sends disaster alerts in English, heavy snow included. Check the cable car website the day before too, because strong wind stops it.",
      },
      {
        type: 'p',
        text: "Paths get slippery where people have pressed the snow flat, so wear shoes with a deep tread. For more grip, Koreans slip small spikes called [aijen](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EC%9D%B4%EC%86%8C%20%EB%8F%84%EC%8B%9C%ED%98%95%20%EC%95%84%EC%9D%B4%EC%A0%A0) (아이젠) over their shoes. This winter Daiso sells a city pair for ₩3,000. The packet says they are not for mountain hiking, but they are fine on a flat icy path.",
      },
      {
        type: 'p',
        text: "Wear layers, and pack gloves and a warm hat. You don't need hiking boots. For the rest of the bag, see [what to wear in Seoul in December](https://koreatravelpath.com/blog/2026-11-11-1728/).",
      },
    ],
  },
  {
    id: '2026-11-17-1720',
    title: 'First snow meaning in Korea: a date with no time and no place',
    description: 'First snow meaning in Korea, from a Korean: the promise to meet when it falls, the text everyone sends, the nail wish and the Goblin song.',
    teaser: 'You call when the flakes come.',
    icon: 'snowflake',
    date: '2026-11-17',
    updated: '2026-12-22',
    keywords: ['FirstSnow', 'FirstSnowMeaning', 'KoreanRomance', 'KoreanCulture', 'LearnKorean', 'KDrama', 'Goblin', 'SeoulWinter'],
    body: [
      {
        type: 'p',
        text: 'In Korea you can make a date with no time and no place. **cheonnun omyeon mannaja (첫눈 오면 만나자)**: "let\'s meet when the first snow falls." When the flakes come, you call, and you go.',
      },
      {
        type: 'p',
        text: "I have my own first-snow story. On a first-snow night, I once told someone I liked how I felt.",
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
      { type: 'h', icon: 'red_heart', text: 'Seeing it with someone' },
      {
        type: 'p',
        text: 'The first snow is **cheonnun (첫눈)**, and its cheot (첫) is the same "first" as in **cheotsarang (첫사랑)**, first love. So the first snow feels a bit like first love.',
      },
      {
        type: 'p',
        text: 'People say a first-snow promise has to be kept. Many also say that if you see the first snow with the person you love, your love comes true. So whoever you are with when it falls is someone who matters.',
      },
      {
        type: 'p',
        text: 'That is why phones get busy the moment it starts. People send a photo of the window, or one short message, to the person they are thinking of. Getting one from someone you like is a nice feeling.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'sparkles', text: 'A wish on your nails, a prank from a king' },
      {
        type: 'p',
        text: "In summer, girls dye their nails orange-red with crushed [bongsunga](https://www.google.com/search?tbm=isch&q=%EB%B4%89%EC%88%AD%EC%95%84%20%EB%AC%BC%EB%93%A4%EC%9D%B4%EA%B8%B0) (봉숭아) petals, garden balsam. If the colour is still on your nails when the first snow falls, your first love comes true. But nails grow, so it's not easy.",
      },
      {
        type: 'p',
        text: 'Kings played with the first snow too. The Joseon royal records tell how the retired king **Taejong** packed fresh first snow into a parcel, called it medicine and had it sent to his older brother. It was an old game. If the snow parcel fooled you, you owed the sender a treat. If you caught the messenger first, the sender owed you one.',
      },
      { type: 'space' },
      { type: 'h', icon: 'poultry_leg', text: 'Chicken, beer and a love song' },
      {
        type: 'p',
        text: 'Dramas made it even more romantic. In **My Love from the Star**, the heroine says snowy days call for [chimaek](https://www.google.com/search?tbm=isch&q=%EC%B9%98%EB%A7%A5) (치맥), chicken and beer, and fried-chicken orders jumped in China after the episode aired.',
      },
      {
        type: 'p',
        text: '**Goblin** gave Korea its first-snow song: Ailee\'s **cheonnuncheoreom neoege gagetda (첫눈처럼 너에게 가겠다)**, "I will go to you like the first snow". The title is a promise: I will come to you the way the first snow comes. Save it for the next time the forecast shows a snowflake.',
      },
      {
        type: 'video',
        id: '6rS7OUGXUik',
        title: 'Ailee, "I will go to you like the first snow", Goblin OST, official audio',
        caption: 'Official audio from the Goblin soundtrack. Video: STONE MUSIC on YouTube.',
      },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'How to say it in Korean' },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['nun (눈)', 'snow (the same word also means eye)'],
          ['cheonnun (첫눈)', 'the first snow'],
          ['cheonnun wasseo (첫눈 왔어!)', 'the first snow is here! (to a friend)'],
          ['hambangnun (함박눈)', 'big, soft flakes'],
          ['jinnunkkaebi (진눈깨비)', 'sleet, half snow and half rain'],
        ],
      },
      {
        type: 'p',
        text: '**cheonnun wasseo (첫눈 왔어)** is the message everyone sends. You can send it to a friend, your mum or a crush.',
      },
      { type: 'space' },
      { type: 'h', icon: 'thermometer', text: 'How to know whether it counts' },
      {
        type: 'p',
        text: 'Korea counts the first snow by observation, not by accumulation. A few flakes in the air can count as the first snow even if the pavement stays dry.',
      },
      {
        type: 'p',
        text: 'For a trip, check the Seoul weather forecast and warnings the day before. Snow may move from west to east or arrive after dark, so look outside more than once. The official observation is made at the weather station in Jongno; snow at the airport or on a mountain a few hours away does not always mean the same moment in central Seoul.',
      },
      {
        type: 'p',
        text: 'If the forecast is close, keep the evening free. That matters more than waiting for a promise to happen exactly at midnight. A café window or a riverside stop is an easy place to watch.',
      },
      {
        type: 'p',
        text: 'If real snow falls while you are in Seoul, take one photo and send it to someone. In Korea, they will know what you mean. For where to find snow without a hike, see [my snow post](https://koreatravelpath.com/blog/2026-11-18-1652/), and for what to pack, [what to wear in Seoul in December](https://koreatravelpath.com/blog/2026-11-11-1728/).',
      },
    ],
  },
  {
    id: '2026-11-16-1634',
    title: 'Saju cafés in Seoul: your future, read from the hour you were born',
    description:
      'What saju is, how a saju café reading works in Hongdae and Jongno, what it costs, what to bring and say, and the robot that reads your face.',
    teaser: "Bring your birth hour. And your crush's.",
    icon: 'crystal_ball',
    date: '2026-11-16',
    updated: '2026-12-03',
    keywords: ['Saju', 'SajuCafe', 'KoreanFortuneTelling', 'Gunghap', 'Hongdae', 'Jongno', 'SeoulCafe', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'Saju is Korean fortune telling, read from the date and hour you were born. Before a new job, a wedding or a new year, many Koreans go and have their **saju** (사주) read. Saju means "four pillars": the year, month, day and hour you were born. A reader turns them into eight characters, your **palja** (팔자), and reads your life from those.',
      },
      {
        type: 'p',
        text: 'It is in everyday speech, too. When someone has an easy life, Koreans say **palja jota** (팔자 좋다): their eight characters are good. Surveys say about four in ten Korean adults have paid for a reading at least once.',
      },
      {
        type: 'img',
        src: 'saju-tents-night.jpg',
        alt: 'A row of lit fortune-telling tents on a Seoul pavement at night, signs reading saju, gunghap and tarot',
        caption: 'Street tents at night: saju (사주), gunghap (궁합) and tarot (타로) on every sign.',
        href: 'https://www.flickr.com/photos/9190330@N06/6319787850',
        credit: { author: 'theaucitron', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', via: 'Flickr' },
      },
      { type: 'saju' },
      { type: 'space' },
      { type: 'h', icon: 'hot_beverage', text: 'Your future, with coffee' },
      {
        type: 'p',
        text: 'The readings have moved into cafés. **Hongdae** has a whole [taro geori](https://www.google.com/search?tbm=isch&q=%ED%99%8D%EB%8C%80%20%ED%83%80%EB%A1%9C%EA%B1%B0%EB%A6%AC) (타로 거리), tarot street, lined with small saju and tarot cafés, and **Jongno** and Insadong have their own.',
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
        text: "I haven't tried a saju café myself. I watch readings on YouTube, though, usually late at night when I should be sleeping. It's fun to see what people get told, and how their faces change when the reader says something true.",
      },
      {
        type: 'p',
        text: 'The favourite question is **gunghap** (궁합): how well two people match. Couples come in together, and some people check a blind date\'s birth date before they even meet. Look for an "English OK" sign on the door.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'What to bring and what to say' },
      {
        type: 'p',
        text: 'The reader will ask if your birthday is solar or lunar. Most of us only know the normal calendar date, so say **yangnyeok** (양력), solar. The lunar one is **eumnyeok** (음력).',
      },
      {
        type: 'p',
        text: 'The birth hour matters because saju splits the day into twelve two-hour blocks, each named after one of the twelve zodiac animals. The hour gives the last two of your eight characters. If you don\'t know it, say so. The reader can still work with the other six, and you can ask your mum by message while you wait.',
      },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['saju bogo sipeoyo (사주 보고 싶어요)', 'I would like a saju reading'],
          ['gunghap bwa juseyo (궁합 봐 주세요)', 'please read how we match'],
          ['yeongeo doeseyo (영어 되세요)?', 'do you speak English?'],
          ['eolmayeyo (얼마예요)?', 'how much is it?'],
        ],
      },
      {
        type: 'p',
        text: 'The busiest time is around the new year, when people want a **sinnyeon unse** (신년운세), a reading for the year ahead. Korean New Year, Seollal, falls on 7 February in 2027, so January is full of them.',
      },
      { type: 'space' },
      { type: 'h', icon: 'robot', text: 'The robot will see you now' },
      {
        type: 'p',
        text: "The newest readers are machines. On Hongdae's tarot street, AI kiosks draw your cards and print the reading on a slip for about ₩3,000 to ₩5,000. Their owners say foreign visitors like them because there is no language to struggle with.",
      },
      {
        type: 'p',
        text: 'A café in Jongno goes further. An AI shaman reads your saju for ₩7,000 and prints you a lucky charm card. Then a [robot](https://www.google.com/search?tbm=isch&q=AI%20%EA%B4%80%EC%83%81%20%EB%A1%9C%EB%B4%87) looks you in the eye, reads your face, which Koreans call **gwansang** (관상), and draws your portrait while it talks, for ₩8,000. There is a queue at weekends.',
      },
      {
        type: 'p',
        text: "I wouldn't plan my life on it. But a reading with a friend, a printed charm and a robot portrait make a fun, very Korean hour. I think it's a better souvenir than another keyring.",
      },
      {
        type: 'p',
        text: 'Korea counts birthdays in its own way in other places too. [Korean age explained](https://koreatravelpath.com/blog/2026-11-28-1730/) is about the rice cake soup that makes you a year older, and [the first sunrise post](https://koreatravelpath.com/blog/2026-11-25-2027/) says where to watch the new year begin.',
      },
    ],
  },
  {
    id: '2026-11-15-1720',
    title: 'Roasted sweet potatoes: the snack Korea cannot stop buying this winter',
    description: 'Roasted sweet potato (gun-goguma) is the snack of the Korean winter. The two kinds, what to eat it with, where to buy one and what to say.',
    teaser: 'Chewy skin, a creamy middle and a bowl of cold radish water.',
    icon: 'roasted_sweet_potato',
    date: '2026-11-15',
    updated: '2026-12-03',
    keywords: ['GunGoguma', 'RoastedSweetPotato', 'KoreanStreetFood', 'KoreanWinter', 'KoreanFood', 'WinterInKorea', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'Walk past a Korean convenience store in winter and you may smell it before you see it: a hot, sugary, slightly burnt smell. That is **gun-goguma** (군고구마), a roasted sweet potato, and it is the snack of the cold season.',
      },
      {
        type: 'p',
        text: "You can buy one at a street cart or at the counter of most convenience stores, usually for ₩2,000 to ₩3,000. It's cheap, warm and filling.",
      },
      {
        type: 'p',
        text: 'This autumn Korea went for it early. Seven-Eleven says its roasted sweet potato sales were up 248% in the two weeks to 3 November, compared with the month before. Its delivery sales were nine times last year\'s.',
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
        text: 'You will hear about two kinds. **Bam-goguma** (밤고구마), the chestnut sweet potato, is drier and firmer. **Hobak-goguma** (호박고구마), the pumpkin sweet potato, is yellow, moist and softer.',
      },
      {
        type: 'p',
        text: "You peel the skin back with your fingers as you go, like a banana. Many people eat the skin too. It's the chewy, caramel part near the skin that I like most.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'ice_cube', text: 'What to eat it with' },
      {
        type: 'p',
        text: "The classic partner is cold [dongchimi](https://www.google.com/search?tbm=isch&q=%EB%8F%99%EC%B9%98%EB%AF%B8) (동치미), radish-water kimchi. A hot sweet bite, then a sip of cold, sharp broth. I think it's the best snack pairing in Korea.",
      },
      {
        type: 'p',
        text: "At home, many Koreans put a piece of ordinary cabbage kimchi on top of each bite. Sweet and sour together sounds strange, but it works. A glass of cold milk is the other favourite, and kids love that one.",
      },
      {
        type: 'p',
        text: "In a [jjimjilbang](https://koreatravelpath.com/blog/2026-11-20-0617/), the Korean sauna, the snack bar sells baked eggs and often baked sweet potatoes too. I go often in winter, and after the hot room I like a cold cup of sweet rice drink, **sikhye** (식혜). A warm sweet potato goes well with it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'convenience_store', text: 'Where to find one' },
      {
        type: 'p',
        text: 'The old street carts are getting rarer. A cart costs about ₩300,000 to buy, and vendors say the margin is thin. So more people now buy from convenience stores and department stores, and the big convenience store chains all sell roasted sweet potatoes.',
      },
      {
        type: 'p',
        text: "Two of the chains sell them all year, and the others start in autumn. Seven-Eleven's one is ₩2,200 this season, and from December it switches to a softer, sweeter kind that has been stored for about three months. Look for the warm box near the counter.",
      },
      {
        type: 'p',
        text: "Everyone likes roasted sweet potatoes. When I was younger, I saw sellers like this on so many streets. My friends and I used to share one paper bag on the way home.",
      },
      {
        type: 'p',
        text: "For a street cart, look for the smoke first. Many carts sell roasted chestnuts, [gunbam](https://www.google.com/search?tbm=isch&q=%EA%B5%B0%EB%B0%A4) (군밤), from the same fire. A cart sold sweet potatoes for ₩2,000 to ₩3,000 in central Seoul in 2021, and sweet potatoes have got dearer since.",
      },
      {
        type: 'p',
        text: "To order, say **gun-goguma hana juseyo** (군고구마 하나 주세요), one roasted sweet potato please. Buy one on a cold evening and eat it outside.",
      },
    ],
  },
  {
    id: '2026-11-14-1814',
    title: 'Kimjang: the weekend Korea makes a whole winter of kimchi',
    description:
      'What kimjang is, when the kimchi-making season runs from Seoul to Jeju, what you eat that day, and where you can make kimchi yourself in Seoul.',
    teaser: 'Pink rubber gloves, a mountain of cabbage, the whole family on the floor.',
    icon: 'leafy_green',
    date: '2026-11-14',
    updated: '2026-12-03',
    keywords: ['Kimjang', 'Kimchi', 'KimchiMaking', 'KoreanFood', 'KoreaInNovember', 'KoreaInDecember', 'MuseumKimchikan', 'Insadong', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: "Kimjang is the day a Korean family makes its whole winter of kimchi in one go. If you're in Korea in late November or early December and a market is stacked high with cabbages, it isn't a sale. It's **gimjang** (김장), usually spelled kimjang.",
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
        text: 'The cabbages are cut in half and salted overnight. Next day everyone sits on the floor around a plastic sheet in **pink rubber gloves** and rubs the red paste between every leaf: chilli powder, garlic, radish and [saeujeot](https://www.google.com/search?tbm=isch&q=%EC%83%88%EC%9A%B0%EC%A0%93) (새우젓), tiny salted shrimp.',
      },
      {
        type: 'p',
        text: 'The finished kimchi goes into jars or, in a lot of homes, a [gimchi naengjanggo](https://www.google.com/search?tbm=isch&q=%EA%B9%80%EC%B9%98%EB%83%89%EC%9E%A5%EA%B3%A0) (김치냉장고), a second fridge just for kimchi. UNESCO lists kimjang as intangible heritage. Everyone in the family turns up to help, and some of the kimchi goes to neighbours.',
      },
      {
        type: 'p',
        text: 'The reward comes at lunch. Someone boils a big piece of pork, and you wrap slices of it in the fresh, still-crunchy kimchi. That is [bossam](https://www.google.com/search?tbm=isch&q=%EA%B9%80%EC%9E%A5%20%EB%B3%B4%EC%8C%88) (보쌈), the meal everyone waits for on kimjang day.',
      },
      {
        type: 'p',
        text: "I make kimchi at home myself, and it tastes a bit different every time. For me the speed of fermenting matters most. Too warm and it turns sour in a few days. I like it a little over-fermented, and not too salty.",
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
      { type: 'space' },
      { type: 'h', icon: 'calendar', text: 'When kimjang season is' },
      {
        type: 'p',
        text: 'Kimjang follows the cold, so it moves south as winter comes. The old rule is to start when the daily low drops below zero and the day stays under about 4 °C on average.',
      },
      {
        type: 'p',
        text: 'In Seoul that is usually around the end of November. Inland in the southwest it is early to mid December, and on the south coast and Jeju it can run until late December. So if you come in early December, families in the south are still at it.',
      },
      {
        type: 'p',
        text: "This season the cabbages were cheaper than last year, but salted shrimp went up by more than 30%, so the shrimp was the big complaint. In Seoul the next season will most likely fall around the end of November again.",
      },
      { type: 'space' },
      { type: 'h', icon: 'house_with_garden', text: 'Can you join in?' },
      {
        type: 'p',
        text: "Families don't usually invite strangers, but you can make your own whole-cabbage kimchi at **Museum Kimchikan** in Insadong, the kimchi museum. Booking sites sell the class with museum entry for about ₩29,000, and you take your kimchi home.",
      },
      {
        type: 'p',
        text: 'The museum is open 10:00 to 18:00, {red:closed on Mondays, 1 January, the Seollal and Chuseok holidays and Christmas Day}. On **Kimchi Day**, 22 November, entry is free.',
      },
      {
        type: 'p',
        text: "Or just walk through a market in kimjang weeks. You'll see the cabbage stacks and the tubs of red paste everywhere. If a Korean friend says they're doing kimjang this weekend, say yes. You'll go home with a box of kimchi.",
      },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'Kimchi words you will hear' },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['baechu kimchi (배추김치)', 'the classic cabbage kimchi'],
          ['kkakdugi (깍두기)', 'cubed radish kimchi'],
          ['geotjeori (겉절이)', 'fresh kimchi, eaten the same day'],
          ['sin kimchi (신김치)', 'sour, well-fermented kimchi'],
          ['mugeunji (묵은지)', 'kimchi aged for many months'],
        ],
      },
      {
        type: 'p',
        text: 'My kind is somewhere near **sin kimchi** (신김치). Sour kimchi is also the one people cook with, in **kimchi jjigae** (김치찌개), kimchi stew, and in fried rice.',
      },
      {
        type: 'p',
        text: 'For more winter food, see [Korean fish-cake skewers at a street cart](https://koreatravelpath.com/blog/2026-12-03-1740/) and [roasted sweet potatoes](https://koreatravelpath.com/blog/2026-11-15-1720/).',
      },
    ],
  },
  {
    id: '2026-11-14-0011',
    title: 'Melon chart No. 1: the AI-sung Korean ballad that beat the K-pop idols',
    description:
      '"Did you become the adult you dreamed of?" by MEOMURU, the AI-sung ballad at No. 1 on Melon: how Korean charts work, how to listen abroad, and the covers.',
    teaser: 'The voice was made by AI, the words by a person.',
    icon: 'musical_note',
    date: '2026-11-14',
    updated: '2026-12-03',
    keywords: ['KPop', 'KoreanMusic', 'MelonChart', 'KoreanCharts', 'KoreanBallad', 'AIMusic', 'Meomuru', 'KoreanCulture'],
    body: [
      {
        type: 'p',
        text: "On Friday afternoon, 13 November, a song whose singer doesn't exist went to No. 1 on **Melon**, Korea's biggest music chart. It's called **kkumkkudeon eoreuni doeeonnayo?** (꿈꾸던 어른이 되었나요?), \"Did you become the adult you dreamed of?\", and it's the first song made with AI to top that chart.",
      },
      {
        type: 'p',
        text: 'It stayed there. When I checked the chart on 3 December, it was still No. 1, above ILLIT and RESCENE.',
      },
      {
        type: 'video',
        id: 'xC8qdrj3Pjk',
        title: 'MEOMURU, "Did you become the adult you dreamed of?", lyric video',
        caption: 'The whole song, with the Korean lyrics on screen. Video: taechoui gomak (태초의 고막) on YouTube.',
      },
      { type: 'space' },
      { type: 'h', icon: 'microphone', text: 'So who is singing?' },
      {
        type: 'p',
        text: 'Nobody, in the usual sense. The artist goes by **MEOMURU** (머무르), "to stay a while". Behind the name is a small songwriting and production team who wrote the lyrics and steered the production. The voice was made with **Suno**, an AI music app, and AI helped with the melody too.',
      },
      {
        type: 'p',
        text: 'It came out on 23 June with no big launch. People used it as background music in their social media clips, it reached No. 1 on YouTube\'s daily music video chart in Korea on 2 September, and it kept climbing on Melon until it passed the new K-pop idol songs.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'sparkles', text: 'Why it hits at 35' },
      {
        type: 'p',
        text: "It's a rock ballad about the grown-up you pictured as a kid and the one you actually turned into: busy, worried, a little worn out. Two thirds of its listeners on Melon are in their 30s and 40s, with people in their 30s the biggest group.",
      },
      {
        type: 'p',
        text: "I get it. Most of the chart is idol pop for teenagers, and this one asks the question you ask yourself on a Sunday night before the work week.",
      },
      {
        type: 'p',
        text: "Could you tell the voice is AI? I don't think I could. Korean music apps don't mark AI songs, so many listeners only found out from the news. Some kept playing it anyway. Others say a machine has no business singing about growing up.",
      },
      { type: 'space' },
      { type: 'h', icon: 'star', text: 'How Korean music charts work' },
      {
        type: 'p',
        text: "Korea has its own music apps. Melon is the biggest, and the others you'll hear about are **Genie**, **FLO**, **Bugs** and **VIBE**. Each app has its own chart, and Melon's is the one Korean music news quotes most.",
      },
      {
        type: 'p',
        text: "Melon's **Top 100** changes every hour. It mixes plays from the last 24 hours with plays from the last hour, half and half, and one listener playing a song again and again counts only once an hour. So a big fandom streaming all night can't hold No. 1 alone. A song needs lots of ordinary listeners.",
      },
      {
        type: 'p',
        text: "The official national chart is the weekly **Circle Chart**, which adds up the Korean apps together with Spotify and Apple Music. On 14 November, on a chart that combines several apps, the AI song was No. 2.",
      },
      { type: 'space' },
      { type: 'h', icon: 'globe_showing_europe_africa', text: 'Listening from abroad, and the covers' },
      {
        type: 'p',
        text: "Melon itself is hard to use outside Korea, because signing up usually needs a Korean phone number. You don't need it for this song. The [official video](https://youtu.be/GxChUrrY4bc) is on MEOMURU's own YouTube channel, and on Apple Music the song is listed in English as **The Adult I Dreamed Of**. Search that title or the name MEOMURU in your music app.",
      },
      {
        type: 'p',
        text: 'Real singers are joining in. The singer **Kwon In-ha** posted [a cover](https://youtu.be/WR0WOzeAA2E) on YouTube, so you can play the human version right after the AI one and pick your favourite.',
      },
      {
        type: 'p',
        text: 'The singer **Jang Han-byul** shared the chorus on Instagram and then a full cover on YouTube, and lots of people sing it in their own videos, in English too. If you liked the AI voice, try one of the human ones. I like hearing a person breathe between the lines.',
      },
      {
        type: 'p',
        text: "For a K-pop film you can follow through real Seoul streets, see [KPop Demon Hunters in Seoul](https://koreatravelpath.com/blog/2026-11-05-0437/).",
      },
    ],
  },
  {
    id: '2026-11-13-1755',
    title: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without',
    description:
      "Seoul Christmas markets 2026: dates, hours, booking and stations for Lotte Town in Jamsil, The Hyundai Seoul's New York village and Gwanghwamun Market.",
    teaser: 'One of them is a 1980s New York. Inside a mall.',
    icon: 'christmas_tree',
    date: '2026-11-13',
    updated: '2026-12-03',
    keywords: ['SeoulChristmasMarket', 'ChristmasMarket', 'LotteTownChristmasMarket', 'TheHyundaiSeoul', 'Gwanghwamun', 'SeoulChristmas', 'SeoulInDecember', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "This December, Seoul has a Victorian English street, a 1980s New York inside a department store and a whole Christmas market in front of a palace. One of them makes people queue for four hours. I'd rather spend those four hours on the other three.",
      },
      {
        type: 'table',
        head: ['Market', 'Dates this season'],
        rows: [
          ['Lotte Town, Jamsil', '19 Nov to 3 Jan'],
          ['The Hyundai Seoul, Yeouido', '10 Nov to 31 Dec'],
          ['Gwanghwamun Market', '11 Dec to 10 Jan'],
          ['Shinsegae light film, Myeong-dong', '6 Nov to 31 Jan'],
        ],
      },
      {
        type: 'img',
        src: 'seoul-christmas-gwanghwamun.jpg',
        alt: 'Gwanghwamun Square at night from above, with a lit Christmas tree, market stalls and the palace gate at the end of the avenue',
        caption: 'Gwanghwamun Square last December, market and tree in the middle, the palace gate at the end.',
        href: 'https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg',
        credit: { author: 'Seoul Tourism Organization', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      {
        type: 'p',
        text: "Christmas here was always about walking for me. I used to go around with my ex-girlfriend just to feel the atmosphere, from one set of lights to the next. Now there is hot food at the end of the walk.",
      },
      { type: 'space' },
      { type: 'h', icon: 'hourglass_not_done', text: 'The four-hour one' },
      {
        type: 'p',
        text: "**The Hyundai Seoul** in Yeouido built [New York in the 1980s](https://www.google.com/search?tbm=isch&q=%EB%8D%94%ED%98%84%EB%8C%80%20%EC%84%9C%EC%9A%B8%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%202026%20%EB%89%B4%EC%9A%95) on its fifth floor: thirteen red-brick buildings up to 10 m tall, yellow taxis, a hot dog cart, a news stand, and steam rising from the street. It's the Christmas all over Instagram right now.",
      },
      {
        type: 'p',
        text: "Entry is free, but the queue is the problem. The online booking crashed on day one, and last year people without a booking waited three to four hours. You book in the store's **The Hyundai Hi** app. The slots up to 9 December are gone, and the next round is announced on the store's Instagram. You can also join the waiting list on the spot in the same app. It runs until **31 December**, a short walk from **Yeouido Station** (lines 5 and 9).",
      },
      {
        type: 'p',
        text: "Here is the inside, no queue needed:",
      },
      {
        type: 'video',
        id: 'FkPe4JIjecs',
        title: 'A 4K walk through The Hyundai Seoul Christmas Village 2026',
        caption: 'A walk through the 1980s New York street on the fifth floor, in 4K (video: The City TV on YouTube).',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: "The three I'd pick" },
      {
        type: 'p',
        text: "🇬🇧 [Lotte Town Christmas Market](https://www.google.com/search?tbm=isch&q=%EB%A1%AF%EB%8D%B0%ED%83%80%EC%9A%B4%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EB%A7%88%EC%BC%93%20%EC%9E%A0%EC%8B%A4), Jamsil. A Victorian English street on the lawn under Korea's tallest tower: red brick, a clock tower, a red phone box, a carousel, carols, and a light show on the hour from 6 to 9 pm. **19 November to 3 January**, roughly 11:30 to 22:00. General entry is free, but you book a time online, and this year foreign visitors can book on **Klook**. The weekend Fast Passes go first, so pick a weekday. Take the subway to **Jamsil** (lines 2 and 8).",
      },
      {
        type: 'p',
        text: "🏯 **Gwanghwamun Market**. Stalls and a giant tree on the square, with the palace gate glowing at the end. No ticket needed. It is part of the city's winter festival and runs **11 December to 10 January**, from the south end of the square to Sejongno Park. The city hasn't posted the hours yet. Last year it opened at 17:30. Get off at **Gwanghwamun** (line 5). The lantern festival on the stream starts the same day, so you can do both.",
      },
      {
        type: 'p',
        text: "If you're in Seoul before the 11th, there is a small winter market open now in the garden behind the **Sejong Center**, right by the square. It runs to 3 January, 11:00 to 21:00 every day, with a 5 m Santa, wool hats, [odeng](https://koreatravelpath.com/blog/2026-12-03-1740/) and hot wine.",
      },
      {
        type: 'p',
        text: "🎬 **Shinsegae, Myeong-dong**. The whole front of the department store becomes a Christmas film every evening from 17:00 to midnight, until the end of January. I saw last year's on my walk from Seoul Station to Myeong-dong. The 3D effect is really good, and it's a nice stop on the way. I wrote about it [here](https://koreatravelpath.com/blog/2026-11-07-0709/). The nearest stop is **Hoehyeon** (line 4).",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'seoul-station-myeongdong',
        text: 'Our walk from Seoul Station to the Myeong-dong lights',
      },
      { type: 'space' },
      { type: 'h', icon: 'round_pushpin', text: 'My plan for a December night' },
      {
        type: 'p',
        text: "Lotte in the afternoon, Gwanghwamun at dusk, Myeong-dong at the end. Only one booking, and no four-hour queue. Jamsil and Gwanghwamun are on opposite sides of the city, so leave time for the subway ride between them.",
      },
      {
        type: 'p',
        text: "Lotte has more than twenty food booths, and the Sejong Center market sells fish bread, hotteok and odeng. If you can't see a price, point and ask **igeo eolmayeyo** (이거 얼마예요), how much is this?",
      },
      {
        type: 'p',
        text: "On 24 and 25 December every market is at its busiest. A weekday evening in early or mid December is calmer, and Gwanghwamun and Lotte both carry on into January. One more market opens only for Christmas: a Han River one in **Ttukseom Hangang Park**, 24 to 27 December.",
      },
      {
        type: 'p',
        text: "Wear more than you think, because Seoul goes below zero after dark. My [December clothes post](https://koreatravelpath.com/blog/2026-11-11-1728/) has what to pack. For where to walk afterwards, see the [Christmas lights post](https://koreatravelpath.com/blog/2026-11-26-1750/).",
      },
    ],
  },
  {
    id: '2026-11-12-1825',
    title: 'Is a hanok stay worth the price? What a night costs in Seoul and Jeonju',
    description: 'Is a hanok stay worth it? What a night costs in Jeonju and Bukchon, sleeping on a heated floor, the Bukchon curfew and what to check first.',
    teaser: 'You pay hotel money to sleep on the floor.',
    icon: 'house_with_garden',
    date: '2026-11-12',
    updated: '2026-12-21',
    keywords: ['HanokStay', 'HanokStaySeoul', 'Bukchon', 'Jeonju', 'JeonjuHanokVillage', 'Ondol', 'KoreaTravel', 'SeoulTravel'],
    body: [
      {
        type: 'p',
        text: "A night in a **hanok** (한옥), a traditional Korean house, often costs more than a good hotel. You sleep on quilts on the floor, and the doors are made of paper. Is it worth it? For one night, I think yes. You pay for a warm floor and a quiet evening in an old neighbourhood, and you can't get either in a hotel.",
      },
      {
        type: 'p',
        text: "I was born and grew up in Seoul. As a kid I slept in my grandma's hanok, on her warm floor, but I've never paid for a hanok stay. They're pricey. I'd still like to try one once.",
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
        text: "You lay the bedding out yourself: a **yo** (요), a padded mat, and an **ibul** (이불), a thick quilt. Under it is the **ondol** (온돌), the heated floor, so on a cold night you lie down on warmth. For many guests this is the best part, and it's why I'd book one in winter.",
      },
      {
        type: 'p',
        text: 'The doors are wooden frames covered in **hanji** (한지), mulberry paper. Morning light comes through it soft and early, so you wake up with the sun, like it or not.',
      },
      {
        type: 'p',
        text: "Take your shoes off before you step up onto the wooden floor. The room is your living room by day and your bedroom at night, so in the morning you fold the bedding and stack it in the corner again.",
      },
      {
        type: 'img',
        src: 'hanok-stay-house.jpg',
        alt: 'A small hanok guesthouse in Bukchon with carved wooden doors, a curved tiled roof and a stone lantern in the yard',
        caption: 'A hanok stay in Bukchon, Seoul, seen from its little yard.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_20150119_04_(16136482787).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'crescent_moon', text: 'Bukchon after five' },
      {
        type: 'p',
        text: "Then comes the evening. When I walk around Bukchon in the afternoon, I'm tired within an hour. There are far too many people. I always wonder how quiet it gets once they've gone.",
      },
      {
        type: 'p',
        text: "The busiest lane, **Bukchon-ro 11-gil**, is a \"red zone\". Tourists may only walk there from 10:00 to 17:00, and {red:outside those hours a tourist visit can cost a ₩100,000 fine}. Guests staying in a house inside the zone are allowed in. Even as a guest, though, don't wander around taking photos after five. The fine is for sightseeing, and people live here.",
      },
      {
        type: 'p',
        text: "In **Jeonju** the day-trippers catch their buses home, and the lit lanes around Pungnammun get quiet too. Either way, the old lanes empty out and **you get to stay**.",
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
        type: 'p',
        text: "To pick a good one, look for the **Korea Quality** (한국관광 품질인증) mark on the listing. The Korea Tourism Organization gives it to places that pass a check on the rooms, safety and cleanliness, and it is valid for three years.",
      },
      {
        type: 'img',
        src: 'hanok-stay-roofs.jpg',
        alt: 'Curved tiled hanok roofs in Bukchon with a snowy granite mountain behind',
        caption: 'Bukchon\'s roofs in January, with Bukhansan behind.',
        href: 'https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_20150119_06_(16321479692).jpg',
        credit: { author: 'Korea.net / Korean Culture and Information Service (Jeon Han)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', icon: 'train', text: 'Getting there' },
      {
        type: 'p',
        text: "**Bukchon** is a short walk from **Anguk Station** (line 3), exit 2. With a big suitcase the hills are hard work, so a taxi to the door is worth it.",
      },
      {
        type: 'p',
        text: "For **Jeonju**, take the KTX from **Yongsan Station** to **Jeonju Station**: about 1 hour 40 minutes on the fastest trains, ₩34,400 one way. From the station a taxi or city bus takes you to the hanok village. Which train to pick is in my [Korean trains post](https://koreatravelpath.com/blog/2026-11-07-1245/).",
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
        text: "Still not sure which Seoul village suits you? I compared them in [this post](https://koreatravelpath.com/blog/which-hanok-village-are-you/). If the price is too much, pick Jeonju and a weekday.",
      },
    ],
  },
  {
    id: '2026-11-11-1728',
    title: 'What to wear in Seoul in December',
    description:
      'Seoul in December is about 4 °C by day and below zero at night, and windy. Down padding, layers, shoes for ice and convenience store hot packs.',
    teaser: 'Short puffer or long? Both, honestly.',
    icon: 'coat',
    date: '2026-11-11',
    updated: '2026-12-03',
    keywords: ['SeoulWinter', 'WhatToWear', 'SeoulInDecember', 'KoreaInDecember', 'KoreanFashion', 'Padding', 'HotPack', 'SeoulTravel', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Pack for real cold. On an average December day Seoul is about **4 °C in the afternoon and −3 °C at night**, and the wind between the buildings makes it feel colder. It is a dry cold, so wear layers rather than one giant jacket.",
      },
      {
        type: 'photo',
        src: 'hongdae-winter-night.jpg',
        alt: 'A crowded Hongdae street on a winter night, trees wrapped in white lights and people in padded coats',
        caption: 'Our photo: Hongdae on a winter night. Count the padded coats.',
      },
      { type: 'space' },
      { type: 'h', icon: 'snowflake', text: 'How cold it really gets' },
      {
        type: 'p',
        text: "Korean weather apps show the **chegam ondo (체감온도)**, the \"feels like\" temperature. Dress for that number. Wind can push it far below the real one: early last December a windy morning in Seoul was forecast to feel like −12 °C, and in January it went below −20 °C.",
      },
      {
        type: 'p',
        text: "The cold comes in waves. When the morning low is expected to stay at −12 °C or below for two days, the weather office issues a **hanpa juuibo (한파주의보)**, a cold-wave advisory. Those are the days for your warmest coat.",
      },
      {
        type: 'p',
        text: "December has about six days with some snow on average, but in Seoul it rarely stays long. For deep snow you go east, see [where to see snow in Korea](https://koreatravelpath.com/blog/2026-11-18-1652/).",
      },
      { type: 'space' },
      { type: 'h', icon: 'coat', text: 'The puffer question' },
      {
        type: 'p',
        text: "Every Korean owns a **paeding (패딩)**, a padded down jacket. A few winters back the whole country wore the knee-length [rong-paeding](https://www.google.com/search?tbm=isch&q=%EB%A1%B1%ED%8C%A8%EB%94%A9) (롱패딩), and the streets were full of them.",
      },
      {
        type: 'p',
        text: "Now the short one, the **syot-paeding (숏패딩)**, is the fashion pick, some cropped above the waist. But when a real cold snap arrives, the long ones come straight back out. So a warm short puffer is fine for the city, and a long one on the coldest days is normal too. Nobody will look twice.",
      },
      {
        type: 'p',
        text: "I wear duck or goose down. It's light and warm. Some days a long padded coat, some days a normal-length one.",
      },
      {
        type: 'p',
        text: "On the label, **deok daun (덕다운)** is duck down and **guseu daun (구스다운)** is goose down, usually with a number like 80/20: down to feathers. That number alone doesn't tell you how warm it is. How much down is inside matters too.",
      },
      {
        type: 'p',
        text: "You can also buy one here without spending much. This winter the convenience store chain CU sells its own light padded jacket for ₩39,900, about half the price of Uniqlo's light one. Korean high-street brands such as SPAO, Topten and Musinsa Standard usually have light down jackets under ₩100,000.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'metro', text: 'Layers for warm trains and shops' },
      {
        type: 'p',
        text: "Inside, Seoul is warm. Koreans wear **naebok (내복)**, thermal underwear, and clothes that are **gimo (기모)**, fleece-lined on the inside. Fleece-lined leggings, [gimo legingseu](https://www.google.com/search?tbm=isch&q=%EA%B8%B0%EB%AA%A8%20%EB%A0%88%EA%B9%85%EC%8A%A4) (기모 레깅스), are a winter basic. Convenience stores sell thermals, tights and gloves now too.",
      },
      {
        type: 'dishes',
        items: [
          { icon: 'coat', text: 'Thin warm layers under the puffer: a thermal top and leggings. Subways, shops and cafés are heated, so you will be taking layers off all day.' },
          { icon: 'scarf', text: 'A big scarf, and gloves that work on a phone screen. You will be checking the map with cold fingers.' },
          { icon: 'lotion_bottle', text: 'Hand cream and lip balm. The heated rooms dry everything out.' },
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'fire', text: 'Ice, hot packs and warm floors' },
      {
        type: 'p',
        text: "Wear shoes with grip. Seoul is hilly, and the old lanes of Bukchon and Naksan get icy. The city's own winter advice is sneakers or hiking boots with a wide sole, hands out of your pockets, and no phone while you walk on ice. Look out for **beullaek aiseu (블랙아이스)**, black ice, a thin layer you can't see.",
      },
      {
        type: 'p',
        text: "Then get a [hat-paek](https://www.google.com/search?tbm=isch&q=%ED%95%AB%ED%8C%A9) (핫팩), a hot pack: a little heat pouch from any convenience store or Daiso. At Daiso a pack of two pocket ones costs ₩1,000. When a cold snap hits, Korean stores sell several times more than usual. One in each pocket.",
      },
      {
        type: 'p',
        text: "The stick-on kind, **buchineun hatpaek (붙이는 핫팩)**, goes on your clothes, never on bare skin. Hot packs can reach 70 °C, and the Korea Consumer Agency warns about burns from them.",
      },
      { type: 'ad', slot: 'inArticle' },
      {
        type: 'p',
        text: 'One more thing: Korean homes and hanok stays heat through the floor, the **ondol (온돌)**. Take your shoes off, sit down, and the floor does the rest.',
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hongdae-hot-places',
        text: 'The street in our photo is on the Hongdae walk: the Red Road, the old railway park and Sinchon next door.',
      },
      {
        type: 'p',
        text: "If snow falls while you're here, read [what the first snow means in Korea](https://koreatravelpath.com/blog/2026-11-17-1720/) and send someone a photo.",
      },
    ],
  },
  {
    id: '2026-11-11-0011',
    title: 'Bungeoppang season: Korean fish bread, from ₩1,000 to Dubai pistachio',
    description: 'Korea\'s winter fish bread is back on the street. Red bean or custard, what it costs, how to find a cart and what to say when you order.',
    teaser: 'Red bean or custard? Choose carefully.',
    icon: 'fish',
    date: '2026-11-11',
    updated: '2026-12-03',
    keywords: ['Bungeoppang', 'KoreanStreetFood', 'FishBread', 'DubaiChocolate', 'KoreanWinter', 'SeoulFood', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "When the first cold week comes, little carts appear on street corners in Korea, and the fish are back: **bungeoppang** (붕어빵), fish bread.",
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
        text: "It's a fish-shaped waffle, thin and crisp outside, hot and soft inside. There's no fish in it. The classic filling is sweet red bean paste, and the other one is custard. This season one usually costs ₩1,000 in Seoul.",
      },
      {
        type: 'p',
        text: "The filling matters more than you'd think. Koreans are either **pat-bung** (팥붕), team red bean, or **syu-bung** (슈붕), team custard, and they will ask you.",
      },
      {
        type: 'p',
        text: "I'm on the custard side, but red bean is fine too. When the custard is still hot, it's so soft, and I always eat the first one too fast.",
      },
      {
        type: 'photo',
        src: 'bungeoppang-stall.jpg',
        alt: 'A steaming street stall with fish bread on a rack and a handwritten sign: custard cream or red bean',
      },
      { type: 'space' },
      { type: 'h', icon: 'money_bag', text: 'One fish, ₩1,000' },
      {
        type: 'p',
        text: "Fish bread used to be the cheapest treat on the street, three for ₩1,000. This season most Seoul stalls ask **₩1,000 for one**, and about ₩1,500 around Gangnam and Hongdae. Red beans have nearly doubled in price in three years, and the gas and paper bags cost more too.",
      },
      {
        type: 'p',
        text: "The carts are getting rarer, so people are happy to live near one. Koreans call it a **bung-segwon** (붕세권), a fish-bread neighbourhood. To find a cart, locals use the app **gaseumsok samcheonwon** (가슴속 3천원), '3,000 won in your heart', the cash you keep in your coat for exactly this.",
      },
      {
        type: 'p',
        text: "When I was younger I saw these sellers on so many streets. Now I sometimes walk past the corner where a cart used to be, and it's just an empty corner.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'How to buy one' },
      {
        type: 'p',
        text: "Carts usually come out when it gets cold and stay until early spring. Their hours change a lot, and a cart can close early when the batter runs out, so the app is useful.",
      },
      {
        type: 'p',
        text: "Carry cash. A few carts take a bank transfer, but that needs a Korean bank app. Then just say the filling and the number:",
      },
      {
        type: 'table',
        head: ['Say', 'Meaning'],
        rows: [
          ['syukeurim se gae juseyo (슈크림 세 개 주세요)', 'three custard, please'],
          ['pat du gae juseyo (팥 두 개 주세요)', 'two red bean, please'],
          ['banban juseyo (반반 주세요)', 'half and half, please'],
          ['eolmayeyo? (얼마예요?)', 'how much is it?'],
        ],
      },
      {
        type: 'p',
        text: "They come in a paper bag, hot. Eat the first one right there on the street. Koreans also argue about eating it head first or tail first.",
      },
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
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Cousins and new fillings' },
      {
        type: 'p',
        text: "You will see a few relatives on the same street. [Ingeoppang](https://www.google.com/search?tbm=isch&q=%EC%9E%89%EC%96%B4%EB%B9%B5) (잉어빵), carp bread, is the same idea, usually with a thinner, crispier skin. [Gukhwappang](https://www.google.com/search?tbm=isch&q=%EA%B5%AD%ED%99%94%EB%B9%B5) (국화빵) is small and round like a chrysanthemum flower.",
      },
      {
        type: 'p',
        text: "Some carts now go beyond red bean and custard, with sweet potato, pizza or corn and cheese. The savoury ones are almost a small meal.",
      },
      {
        type: 'p',
        text: "Last winter Korea was crazy about **Dubai chocolate**, and fish bread got a Dubai version too. The [dubai bungeoppang](https://www.google.com/search?tbm=isch&q=%EB%91%90%EB%B0%94%EC%9D%B4%20%EB%B6%95%EC%96%B4%EB%B9%B5) (두바이 붕어빵) swapped the beans for pistachio cream and crunchy kadaif pastry.",
      },
      {
        type: 'p',
        text: "It cost about ₩5,000, five times a plain one, and up to ₩12,000 in some Gangnam cafés. Many shops made only a few dozen a day, and people still queued. If you spot one this winter, try it once. Then go back to the ₩1,000 one.",
      },
      {
        type: 'p',
        text: "On a cold day I would buy both fillings and eat them walking. For another hot snack from the same kind of cart, see [hotteok](https://koreatravelpath.com/blog/2026-11-29-1627/).",
      },
    ],
  },
  {
    id: '2026-11-10-0420',
    title: 'A whale on the ceiling: Media and Art by Incheon Airport',
    description:
      "Inspire's free LED street and Paradise City's art, Cimer spa and Wonderbox, next to Incheon Airport: free shuttles, show times and prices for a layover.",
    teaser: 'And a gold pumpkin in the lobby next door.',
    icon: 'airplane',
    date: '2026-11-10',
    updated: '2026-12-03',
    keywords: ['IncheonAirportLayover', 'InspireResort', 'AuroraShow', 'ParadiseCity', 'Cimer', 'Wonderbox', 'Yeongjongdo', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Most visitors only see the airport island, **Yeongjong-do** (영종도), from the plane window. Right beside the runways sit two big resorts with a whale on the ceiling, a spa and an indoor funfair, and both run **free shuttles** from the arrivals floor. On a long layover, or on your last day, you can see both.",
      },
      { type: 'space' },
      { type: 'h', icon: 'spouting_whale', text: 'Inspire: a whale on the ceiling' },
      {
        type: 'p',
        text: "**Inspire** puts a hotel, a mall, an indoor water park and a concert arena under one roof. Its main street, **Aurora**, is 150 m long and 25 m high, and its ceiling and walls are one giant LED screen. Walking in is free, and the street is open from 8 am to midnight.",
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
        caption: 'The whole whale show, filmed by a visitor on the YouTube channel Pyeonsik Eoreuni (편식어른이).',
      },
      {
        type: 'p',
        text: "This winter Aurora has turned into a [Santa Village](https://www.google.com/search?tbm=isch&q=%EC%9D%B8%EC%8A%A4%ED%8C%8C%EC%9D%B4%EC%96%B4%20%EC%98%A4%EB%A1%9C%EB%9D%BC%20%EC%82%B0%ED%83%80%EB%B9%8C%EB%A6%AC%EC%A7%80), with a Christmas show on the hour, and a big moving Christmas tree glows in the Rotunda. Santa himself comes from 23 to 27 December. Show times change with the seasons, so check the [Aurora schedule](https://www.inspireresorts.com/en/entertainment/attraction-venue/aurora) before you go.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'h', icon: 'sparkles', text: 'Paradise City: art you can walk past' },
      {
        type: 'p',
        text: "A few minutes from Terminal 1, **Paradise City** is the pick for art lovers. Thousands of artworks hang around the resort, and a gold **Yayoi Kusama** pumpkin, 2.5 m tall, sits in the hotel lobby. Damien Hirst's gold **Golden Legend** is in the lobby too.",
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
        text: "The gallery, **Paradise Art Space**, has a free hall at the entrance with a Jeff Koons statue with a blue glass ball. Its paid exhibition this winter is A.A. Murakami's **New Nature**, until 10 February, ₩7,000 for an adult. It's open 10:00 to 20:00.",
      },
      { type: 'space' },
      { type: 'h', icon: 'hot_springs', text: 'A spa and a funfair' },
      {
        type: 'p',
        text: "Then there is **Cimer** (씨메르), an art spa that plays with Korea's **jjimjilbang** (찜질방) bathhouse culture, with pools under a glass roof. The full pass with the pools is ₩70,000 for an adult from December to February (₩60,000 the rest of the year), for six hours. The jjimjilbang floors alone are ₩40,000 for four hours. Swimsuits go on in the pool zone only, and you can't rent one, so pack yours.",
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
        type: 'p',
        text: "I go to the jjimjilbang a lot in winter, especially when my body feels stiff. After a long sit on a plane that's exactly how it feels. My favourite part is coming out and drinking a cold [sikhye](https://www.google.com/search?tbm=isch&q=%EC%8B%9D%ED%98%9C) (식혜), a sweet rice drink. My [jjimjilbang post](https://koreatravelpath.com/blog/2026-11-20-0617/) explains the towel and the eggs.",
      },
      {
        type: 'p',
        text: "Across the plaza, **Wonderbox** is an indoor funfair themed on the night, teacups included. It's open 11:00 to 19:00, and a day pass is ₩28,000 for an adult.",
      },
      {
        type: 'img',
        src: 'resort-paradise-wonderbox.jpg',
        alt: 'Giant teacup rides under a striped red, yellow and purple tent ceiling with lights',
        caption: 'The teacups at Wonderbox.',
        href: 'https://m.place.naver.com/place/1176188623/photo',
        credit: { author: 'Paradise City', license: 'press photo', licenseUrl: 'https://www.p-city.com/', via: 'Naver Map' },
      },
      { type: 'space' },
      { type: 'h', icon: 'bus', text: 'Getting there from the airport' },
      {
        type: 'p',
        text: "Both shuttles leave from the **first floor**, the arrivals level. The Inspire bus leaves Terminal 1 from stops **2C** and **14C** every 30 minutes and takes about 15 minutes. The Paradise City bus leaves Terminal 1 from stop **3C** every 20 minutes. From Terminal 2 both run less often, so check the times.",
      },
      {
        type: 'p',
        text: "Getting there is fun too. The airport's **maglev train** runs as a free tourist ride from Terminal 1 and stops at Paradise City station. It floats on magnets and runs Tuesday to Sunday, 10:00 to 17:00. {red:No trains on Mondays or on the Seollal and Chuseok holidays.}",
      },
      {
        type: 'p',
        text: "From Seoul Station the airport express train takes about 43 minutes to Terminal 1 (₩13,000), and the all-stop train about an hour (₩4,750).",
      },
      {
        type: 'route',
        cityId: 'incheon',
        pathId: 'yeongjongdo',
        text: 'The shuttle stops, the beaches and the sunset spots are on our Yeongjongdo map.',
      },
      {
        type: 'p',
        text: "I'd go to Inspire for the whale and the screens, and to Paradise City for the art and a long soak. If I had to pick just one, I'd go for the whale.",
      },
    ],
  },
  {
    id: '2026-11-09-2255',
    title: "Korean convenience store food in 2026: what to buy, and how to eat it there",
    description:
      "What to buy at a Korean convenience store in 2026, from roasted sweet potatoes to K-pop bread, how to cook ramen in the store, 1+1 deals and what to say.",
    teaser: 'A sweet potato, a K-pop bread and a ramen machine.',
    icon: 'convenience_store',
    date: '2026-11-09',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KoreanConvenienceStore', 'KoreanSnacks', 'CU', 'GS25', 'HangangRamen', 'BananaMilk', 'KoreaTravelTips', 'KoreanFood'],
    body: [
      {
        type: 'p',
        text: "Back home, the corner shop is where you grab milk on the way home. In Korea, the **pyeonuijeom** (편의점), convenience store, is a sightseeing stop. Between July and September, foreign shoppers spent about **two-thirds more** at the two biggest chains, CU and GS25, than a year before.",
      },
      {
        type: 'p',
        text: "So what should you buy, and how does it work? In short: a hot snack from the counter, a banana milk, something from the 1+1 shelf, and a ramen you cook right there. Most stores are open all night, so it also works as a late dinner.",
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
            text: "[gun-goguma](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EA%B5%B0%EA%B3%A0%EA%B5%AC%EB%A7%88) (군고구마), a roasted sweet potato from the little oven by the till. At CU it now outsells the steamed bun **three to one**, and foreign shoppers bought more than twice as many as last year. I wrote a whole [post about them](https://koreatravelpath.com/blog/2026-11-15-1720/).",
          },
          {
            icon: 'bread',
            text: "[Rescene ppang](https://www.google.com/search?tbm=isch&q=CU%20%EB%A6%AC%EC%84%BC%EB%8A%90%20%EB%B9%B5) (리센느 빵) at CU: each bun hides one of 27 **photo cards** of the K-pop group RESCENE. More than two million sold, and fans trade the rare cards.",
          },
          {
            icon: 'books',
            text: "[Minumsa ppang](https://www.google.com/search?tbm=isch&q=GS25%20%EB%AF%BC%EC%9D%8C%EC%82%AC%20%EB%B9%B5) (민음사 빵) at GS25 came wrapped like a classic novel with a **bookmark** inside. It sold out to the very end and is already gone. Sniff.",
          },
          {
            icon: 'cookie',
            text: "[dujjonku](https://www.google.com/search?tbm=isch&q=%EB%91%90%EC%AB%80%EC%BF%A0) (두쫀쿠), the Dubai chewy cookie, is still in tourists' baskets at both chains.",
          },
          {
            icon: 'chocolate_bar',
            text: "7-Eleven's [saeng chocopie gateau au chocolat](https://www.google.com/search?tbm=isch&q=%EC%84%B8%EB%B8%90%EC%9D%BC%EB%A0%88%EB%B8%90%20%EC%83%9D%EC%B4%88%EC%BD%94%ED%8C%8C%EC%9D%B4%20%EA%B0%80%ED%86%A0%EC%98%A4%EC%87%BC%EC%BD%9C%EB%9D%BC) (생초코파이 가토오쇼콜라), a chilled choco pie from Japan, here for this season only.",
          },
        ],
      },
      {
        type: 'p',
        text: "Limited items sell out fast. The new and seasonal ones usually sit at the end of the aisle.",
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
        text: "I used to go to Korean convenience stores a lot. There's so much instant food you can heat in their microwave, like dumplings and sausages, and the [dosirak](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EB%8F%84%EC%8B%9C%EB%9D%BD) (도시락), the lunch boxes, are quite good. On cold evenings I often had a pack of dumplings and a sausage at the window counter, still in my coat, and it was enough.",
      },
      {
        type: 'p',
        text: "Many stores, especially along the Han River, have a [ramyeon jorigi](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EB%9D%BC%EB%A9%B4%20%EC%A1%B0%EB%A6%AC%EA%B8%B0) (라면 조리기), a ramen machine. Buy a packet, put the noodles in the store's paper bowl, press the button, and it boils them for you. That's **Hangang ramyeon** (한강라면), the K-drama picnic. CU's ramen library in Hongdae stocks 255 kinds, and foreigners buy most of them.",
      },
      {
        type: 'p',
        text: "Then there are the combos. [Mark jeongsik](https://www.google.com/search?tbm=isch&q=%EB%A7%88%ED%81%AC%EC%A0%95%EC%8B%9D) (마크정식) mixes cup tteokbokki with spaghetti cup noodles, a sausage and cheese, invented by a fan of GOT7's Mark. [ttungba keopi](https://www.google.com/search?tbm=isch&q=%EB%9A%B1%EB%B0%94%20%EC%BB%A4%ED%94%BC) (뚱바 커피) is banana milk poured over a pouch of hazelnut coffee in a cup of ice.",
      },
      {
        type: 'p',
        text: "When you finish, clear your spot. Empty cups and wrappers go in the bins by the counter, and a cup stained red with ramen oil counts as general rubbish, not plastic.",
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
      { type: 'h', icon: 'speech_balloon', text: 'Deals, bags and what to say' },
      {
        type: 'p',
        text: "Look for the small tags on the shelf. **1+1** means buy one, get one free, and **2+1** means buy two, get a third free. They are mostly on drinks and snacks, and they usually change each month.",
      },
      {
        type: 'p',
        text: "Most convenience stores no longer hand out plain plastic bags. The cashier will ask if you want a bag, and it costs a little extra, so a tote in your backpack helps. You can also buy a **T-money** card at the till and top it up for the subway and bus. Bring won in cash for the top-up, because a foreign card often won't work for it.",
      },
      {
        type: 'table',
        head: ['What you hear or say', 'Meaning'],
        rows: [
          ['bongtu piryohaseyo? (봉투 필요하세요?)', 'Do you need a bag?'],
          ['aniyo, gwaenchanayo (아니요, 괜찮아요)', 'No, thank you.'],
          ['dewo deurilkkayo? (데워 드릴까요?)', 'Shall I heat it for you? (for a lunch box)'],
          ['ne, dewo juseyo (네, 데워 주세요)', 'Yes, please heat it.'],
          ['won peulleoseu won (원 플러스 원)', '1+1, buy one get one free'],
        ],
      },
      {
        type: 'p',
        text: "Skip a restaurant once. Get a hot sweet potato, a banana milk and a machine ramen, and eat at the window like Koreans do. If you want more warm things to eat this winter, my [hotteok post](https://koreatravelpath.com/blog/2026-11-29-1627/) is a good next read.",
      },
    ],
  },
  {
    id: '2026-11-08-2329',
    title: 'Our Blues on Jeju: the filming locations and the drama that walks with you',
    description: 'Where Our Blues was filmed on Jeju: the five-day market, Seongsan Port, Woljeong beach and Gapado by bus, and why the drama stays with you.',
    teaser: 'Some shows you finish. This one came along on the trail.',
    icon: 'blue_heart',
    date: '2026-11-08',
    updated: '2026-12-03',
    keywords: ['OurBlues', 'OurBluesFilmingLocations', 'KDrama', 'Netflix', 'Jeju', 'JejuOlle', 'Gapado', 'Haenyeo', 'LeeByungHun', 'HanJiMin', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'The Jeju Olle trail runs with the sea on one side and black stone walls on the other. That is the island of **Our Blues** (우리들의 블루스).',
      },
      {
        type: 'p',
        text: "It's a Netflix series set in a small fishing village on Jeju. There's no single hero. Every few episodes belong to someone new: a fishmonger, a beginner haenyeo diver, a man selling groceries from his truck, an old woman at the five-day market.",
      },
      {
        type: 'p',
        text: 'More than **80 percent** of it was filmed on Jeju, and most of the places are a bus ride away.',
      },
      {
        type: 'p',
        text: "I've been to Jeju twice. I walked Olle routes 5, 6 and 7 in fog and light drizzle, and the grey sea I saw there looked a lot like the sea in this show.",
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
        text: "Korean has a word close to it: **jjanhada** (짠하다). It's the ache you feel for someone you love when life is being hard on them. You feel it in almost every episode.",
      },
      {
        type: 'p',
        text: "One story is about a son, played by **Lee Byung-hun**, who has blamed his mother all his life. I won't spoil it. Just keep tissues near you for the last episodes, and maybe a pot of [doenjang jjigae](https://www.google.com/search?tbm=isch&q=%EB%90%9C%EC%9E%A5%EC%B0%8C%EA%B0%9C) (된장찌개), soybean paste stew.",
      },
      {
        type: 'p',
        text: "Young-hee, the twin sister with Down syndrome, is played by **Jung Eun-hye**, a real painter with Down syndrome. Her scenes are the gentlest in the whole show. The show ends on a simple line: we weren't born to be unhappy, **we were born to be happy**.",
      },
      {
        type: 'p',
        text: "I watched it too. Life is not easy, and the show doesn't pretend it is, but the people keep going forward anyway.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The women of the sea', icon: 'water_wave' },
      {
        type: 'p',
        text: "The show also shows the life of the [haenyeo](https://www.google.com/search?tbm=isch&q=%EC%A0%9C%EC%A3%BC%20%ED%95%B4%EB%85%80) (해녀), Jeju's women divers. They dive for sea urchin, shellfish and seaweed with **no oxygen tank**, one held breath at a time.",
      },
      {
        type: 'p',
        text: 'Han Ji-min plays a beginner, a "baby haenyeo" at the bottom of the ranks, and Go Doo-shim one of the best divers in the village. The younger one calls the older women **samchun** (삼춘), Jeju\'s word for an elder neighbour. I like how the beginner finds her place among them.',
      },
      {
        type: 'p',
        text: 'Listen for the **sumbisori** (숨비소리) when a diver comes up: a long whistle as she lets out the breath she held below. Their way of life is on the **UNESCO** list of intangible heritage.',
      },
      { type: 'space' },
      { type: 'h', text: 'Where it was filmed, and the bus there', icon: 'round_pushpin' },
      {
        type: 'table',
        head: ['Place', 'In the show'],
        rows: [
          ['[Goseong Five-day Market](https://www.google.com/search?tbm=isch&q=%EC%84%B1%EC%82%B0%20%EA%B3%A0%EC%84%B1%EC%98%A4%EC%9D%BC%EC%8B%9C%EC%9E%A5) (고성오일시장), Seongsan', 'The market where the characters sell fish, ice and vegetables'],
          ['**Seongsan Port** (성산포항)', 'The early-morning fish auction'],
          ['[Woljeong-ri beach](https://www.google.com/search?tbm=isch&q=%EC%9B%94%EC%A0%95%EB%A6%AC%20%ED%95%B4%EB%B3%80) (월정리 해변)', "Young-ju and Hyun's secret dates"],
          ['**Gapado** (가파도)', 'The trip of Young-ok and Jeong-jun, episodes 11 and 12'],
          ['**Hallasan** (한라산)', 'The hike in the last episodes'],
        ],
      },
      {
        type: 'p',
        text: 'The market, the port and Woljeong are all on the east coast. Bus **201** runs along that coast between Jeju Bus Terminal and Seogwipo and stops at Woljeong, Goseong-ri and Seongsan. Check the stop name in a map app before you get off.',
      },
      {
        type: 'p',
        text: 'The market is open only on days that end in **4 or 9** (the 4th, 9th, 14th and so on), from about **08:00 to 14:00**. Go early. The beach scenes in Woljeong were filmed in front of the Jeju stone-wall theme park.',
      },
      {
        type: 'p',
        text: "Gapado is on the other side of the island. Take a west-coast bus to Moseulpo, walk to **Unjin Port**, and the boat takes about ten minutes. {red:Boats stop in high wind}, so look at the weather first. A taxi app is the quick way back: see [Kakao T for foreigners](https://koreatravelpath.com/blog/kakao-t-for-foreigners/).",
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
      { type: 'route', cityId: 'jeju', pathId: 'jeju-olle-trail-10-gapado', text: 'Gapado and Olle route 10-1: the boat from Unjin Port and the barley island, green in April and May' },
    ],
  },
  {
    id: '2026-11-08-1956',
    title: 'Things to do near Seoul Station before your train',
    description: 'Two hours at Seoul Station? Walk the garden on an old overpass, leave your bag in a locker and stroll to Namdaemun and Myeong-dong.',
    teaser: 'Your train can wait. There is a garden on top of the road.',
    icon: 'train',
    date: '2026-11-08',
    updated: '2026-12-15',
    keywords: ['ThingsToDoNearSeoulStation', 'SeoulStation', 'Seoullo7017', 'CultureStationSeoul284', 'NamdaemunMarket', 'SeoulLayover', 'ThingsToDoInSeoul', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Most people only see Seoul Station from the platform, with a coffee in one hand and a suitcase in the other. Next time, leave two hours before your train. Within a few minutes' walk you can stand in a garden above the traffic, see the old station hall and eat in a big old market. Almost every tourist walks straight past them.",
      },
      {
        type: 'p',
        text: "I always take the fastest train to save time, so I know the feeling of rushing in at the last minute. With two spare hours, it's a much nicer place.",
      },
      {
        type: 'img',
        src: 'seoullo-night.jpg',
        alt: 'The Seoullo 7017 walkway lit in blue at night, with planters and small trees, between office towers',
        caption: 'Seoullo 7017 after dark.',
        href: 'https://commons.wikimedia.org/wiki/File:Night_View_in_Seoullo_7017_01.jpg',
        credit: { author: '분당선M', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'First, drop your bag', icon: 'round_pushpin' },
      {
        type: 'p',
        text: "Seoul Station has subway lockers. A small one costs ₩2,200 for four hours on a weekday, a large one ₩4,400, and a little more at the weekend.",
      },
      {
        type: 'p',
        text: "For a whole day, there is a staffed luggage desk, **T-Luggage**, on the basement floor, on the passage from subway lines 1 and 4 to the airport train and the KTX. It's open 09:00 to 22:00 and can also send your bag to Incheon or Gimpo Airport the same day.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'A garden on top of a road', icon: 'herb' },
      {
        type: 'p',
        text: 'Right outside the station, an old car overpass has become [Seoullo 7017](https://www.google.com/search?tbm=isch&q=%EC%84%9C%EC%9A%B8%EB%A1%9C7017) (서울로7017), a garden walkway about **17 m above the traffic**. It runs for around a kilometre, with planters, small trees and benches the whole way, and buses and trains rolling underneath you.',
      },
      {
        type: 'p',
        text: "If you've walked New York's High Line, you'll get the idea, only this one starts at a train station. It's open 24 hours, and I think it's nicest after dark, when the deck lights up. There are lifts to the street, so you can bring your suitcase.",
      },
      {
        type: 'p',
        text: "Below the deck stands [Culture Station Seoul 284](https://www.google.com/search?tbm=isch&q=%EB%AC%B8%ED%99%94%EC%97%AD%EC%84%9C%EC%9A%B8284) (문화역서울284), the old red-brick station with the green dome. It is a free exhibition hall now, and the old waiting hall alone is worth the detour. {red:It is closed right now}: the art and technology show **Unfold X 2026** ended on 9 December, and the next show is not announced yet. The red-brick front and the dome are still worth a look from the square. When a show is on, it usually opens 10:00 to 18:00, to 19:00 on Wednesdays, and {red:is closed on Mondays}.",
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
        text: "If you read about **Docking Seoul** (도킹서울), the public art in the old spiral parking ramp: {red:it was taken down in 2025} when its two years were up. Don't go looking for it.",
      },
      { type: 'space' },
      { type: 'h', text: 'Walk on to Myeong-dong', icon: 'person_walking' },
      {
        type: 'p',
        text: "The east end of Seoullo comes down near **Hoehyeon Station** (line 4). Next to it is [Namdaemun Market](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8C%80%EB%AC%B8%EC%8B%9C%EC%9E%A5) (남대문시장), the big old market with clothes, kitchen things and street food. Most shops open roughly 9 to 6, and {red:many close on Sundays}.",
      },
      {
        type: 'p',
        text: "Keep walking and you reach **Myeong-dong**, about 20 minutes from the station on foot. In winter, stop at the **Shinsegae** department store on the way. I saw its Christmas light film last year. The 3D effect is really good, and it's right on the walk. It plays every evening from 17:00 to midnight until 31 January. More in [my post about it](https://koreatravelpath.com/blog/2026-11-07-0709/).",
      },
      {
        type: 'p',
        text: "Short on time? Grab a [dosirak](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EB%8F%84%EC%8B%9C%EB%9D%BD) (도시락), a lunch box, from a convenience store and eat it on a Seoullo bench. The quality is quite good, and I've eaten a lot of them.",
      },
      {
        type: 'p',
        text: "For a layover, I'd do Seoullo at sunset, the old station (go inside if a show is on), then walk into Myeong-dong for street food and the light show. If you don't know which train to book home, my [Korean trains post](https://koreatravelpath.com/blog/2026-11-07-1245/) explains them.",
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
    title: "Korea's tourist trains: a heated floor, a stove, a tea ceremony and how to book",
    description:
      "Korea's slow tourist trains this winter: the Gold Train's heated-floor rooms, the V-Train gorge ride, the S-Train, the DMZ train, and how to book them.",
    teaser: 'Take your shoes off, this train has a heated floor.',
    icon: 'hot_springs',
    date: '2026-11-07',
    updated: '2026-12-23',
    keywords: ['KoreaTravel', 'KoreaTrain', 'KoreaTouristTrain', 'GoldTrain', 'VTrain', 'STrain', 'DMZTrain', 'Ondol', 'Korail', 'ScenicTrain'],
    body: [
      {
        type: 'p',
        text: "Some Korean trains are not about arriving. I usually take the fastest train to save time, but these are the opposite: slow, a little silly, and on a weekend they can sell out in minutes.",
      },
      {
        type: 'p',
        text: 'Korail, the national rail company, runs them as **gwangwang yeolcha** (관광열차), tourist trains. You book them like any other train, on the Korail website or the **Korail+** app, and seats open about a month before the day. Four of them are worth knowing this winter.',
      },
      {
        type: 'img',
        src: 'tourtrain-gold-train-viaduct.jpg',
        alt: 'A yellow diesel locomotive pulling the long West Sea Gold Train along a concrete viaduct, hills behind it',
        caption: 'The West Sea Gold Train on its opening run in 2015.',
        href: 'https://commons.wikimedia.org/wiki/File:West_Gold_Train_11_(16237733390).jpg',
        credit: { author: 'Korea.net (Republic of Korea)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'The one with a heated floor', icon: 'house_with_garden' },
      {
        type: 'p',
        text: 'The [West Sea Gold Train](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8) (서해금빛열차) runs from Yongsan in Seoul to Iksan, past Onyang hot springs, Daecheon and Gunsan, in about three hours (see the [route map](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84)). It runs once a day, {red:usually not on Tuesdays and Wednesdays}.',
      },
      {
        type: 'p',
        text: 'Its best car has [ondol maru sil](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EC%98%A8%EB%8F%8C%EB%A7%88%EB%A3%A8%EC%8B%A4) (온돌마루실): nine private rooms with an **ondol** (온돌), a heated floor, where you take your shoes off and sit on the floor. A room takes three to six people and costs **₩40,000 extra** on top of your tickets.',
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
        type: 'p',
        text: 'The café car has a [foot bath](https://www.google.com/search?tbm=isch&q=%EC%84%9C%ED%95%B4%EA%B8%88%EB%B9%9B%EC%97%B4%EC%B0%A8%20%EC%A1%B1%EC%9A%95%EC%B9%B4%ED%8E%98), but reports differ on whether it is open now. The rooms go first on weekends, so try to book on the morning they open.',
      },
      {
        type: 'img',
        src: 'tourtrain-gold-train-corridor.jpg',
        alt: 'A narrow train corridor with a stepping-stone path on the floor and wooden room partitions on one side',
        caption: 'The hanok-style corridor inside the train.',
        href: 'https://commons.wikimedia.org/wiki/File:West_Gold_Train_28_(15802633964).jpg',
        credit: { author: 'Korea.net (Republic of Korea)', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
      },
      {
        type: 'p',
        text: "If I took one, it would be this train with my bestie, for the heated floor. Because it is a tourist train, you can eat and drink on board, beer too, so I would pack a picnic. A warm floor, snacks, a cold beer and fields going by sounds really nice to me.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Through the mountain gorge', icon: 'mountain' },
      {
        type: 'p',
        text: 'The [V-Train](https://www.google.com/search?tbm=isch&q=V-Train%20Korail%20Buncheon%20Cheoram) has three retro cars with a charcoal stove and big windows. It rolls slowly through the gorges between Cheoram (in Taebaek, Gangwon) and Buncheon (in Bonghwa, North Gyeongsang) in about 1 hour 10 minutes, and some trips start further back in Yeongju. See the [route map](https://www.google.com/search?tbm=isch&q=%EB%B0%B1%EB%91%90%EB%8C%80%EA%B0%84%ED%98%91%EA%B3%A1%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84) and [inside the train](https://www.google.com/search?tbm=isch&q=%EB%B0%B1%EB%91%90%EB%8C%80%EA%B0%84%ED%98%91%EA%B3%A1%EC%97%B4%EC%B0%A8%20%EB%82%B4%EB%B6%80).',
      },
      {
        type: 'p',
        text: 'The gorge part, Buncheon to Cheoram, is listed at about **₩8,400** one way. The train {red:skips a couple of weekdays}, and guides disagree on which ones, so look at the calendar before you plan the day. One guide says there is no air-conditioning and no toilet on board.',
      },
      {
        type: 'p',
        text: 'Winter is a nice time for it. Every winter **Buncheon** (분천) station turns into a Santa village, with Christmas shows for children. The last two seasons ran from about 20 December to mid-February and entry was free. This winter\'s dates are not out yet, and heavy snow can change the train times.',
      },
      {
        type: 'img',
        src: 'tourtrain-v-train.jpg',
        alt: 'The white and red front of the V-Train locomotive, number 4460, at a mountain station',
        caption: 'The V-Train locomotive at a mountain station.',
        href: 'https://commons.wikimedia.org/wiki/File:Front_of_V-train.JPG',
        credit: { author: 'acrofan', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'Tea on the south coast, a day at the DMZ', icon: 'teacup_without_handle' },
      {
        type: 'list',
        items: [
          '[S-Train](https://www.google.com/search?tbm=isch&q=S-Train%20Korail%20Namdo%20Sea%20train): **two routes**. One goes from Seoul to Yeosu on the Jeolla Line, through **Jeonju**, Namwon and Suncheon. The other runs along the south coast from Busan on the Gyeongjeon Line. Both are slow, with a turtle painted on the nose and a tea room where a traditional tea ceremony is held ([see inside](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8F%84%ED%95%B4%EC%96%91%EC%97%B4%EC%B0%A8%20%EB%82%B4%EB%B6%80%20%EB%8B%A4%EB%8F%84)). See the [route map](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EB%8F%84%ED%95%B4%EC%96%91%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84). The days change by season, so check the calendar.',
          '[DMZ Train](https://www.google.com/search?tbm=isch&q=DMZ%20%ED%8F%89%ED%99%94%EC%9D%B4%EC%9D%8C%EC%97%B4%EC%B0%A8%20%EB%8F%84%EB%9D%BC%EC%82%B0): Seoul Station to Dorasan, the northernmost station in South Korea, only as part of an organised day tour on Fridays. It came back in April 2026 after six and a half years. There is an ID check near the border, so **bring your passport**. On Korail Travel the Dorasan day tour starts at ₩47,600 this month. See the [route map](https://www.google.com/search?tbm=isch&q=DMZ%20%ED%8F%89%ED%99%94%EC%9D%B4%EC%9D%8C%EC%97%B4%EC%B0%A8%20%EB%85%B8%EC%84%A0%EB%8F%84%20%EC%84%9C%EC%9A%B8%EC%97%AD%20%EB%8F%84%EB%9D%BC%EC%82%B0%EC%97%AD). [Check the dates and book](https://www.korailtravel.com/web/submain/subTrain.asp).',
        ],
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
        text: 'The O-Train, a mountain loop that older guides still list, {red:stopped running in 2020}.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'How to book from abroad', icon: 'ticket' },
      {
        type: 'p',
        text: "Korail's booking app is now called **Korail+**. It replaced KorailTalk on 3 August 2026 and has English among its seven languages. The Korail website has English pages too. Korail lists the tourist trains under **tema-yeolcha** (테마열차), theme trains, with a page for each.",
      },
      {
        type: 'p',
        text: 'Seats open about a month before the day, and weekend dates can go within minutes. The trains often skip Mondays or Tuesdays, so check the timetable before you book a hotel.',
      },
      {
        type: 'p',
        text: 'The DMZ train works differently. It is a tour package, not a plain ticket, so you book it on Korail Travel and cannot buy it at the station.',
      },
      {
        type: 'p',
        text: "For normal trips I will still take the fastest train. A slow train is something I would plan as a day out on its own, with snacks and a friend.",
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
        text: 'Most KTX trains have two classes: **standard** and a roomier one. The older KTX and the KTX-Sancheon call it **first class**, [teuk-sil](https://www.google.com/search?tbm=isch&q=KTX%20%ED%8A%B9%EC%8B%A4) (특실). The newer KTX-Eum and KTX-Cheongryong call it **superior**, [udeung-sil](https://www.google.com/search?tbm=isch&q=KTX%20%EC%9A%B0%EB%93%B1%EC%8B%A4) (우등실).',
      },
      {
        type: 'p',
        text: "The roomier seats are wider with more legroom, and first class has just one seat on one side of the aisle. On a two-hour ride I would stay in standard. It pays off if you are tall, or travelling on a packed holiday weekend.",
      },
      {
        type: 'p',
        text: 'Travelling with friends or family? Look for the table seats, [gajok-seok](https://www.google.com/search?tbm=isch&q=KTX%20%EA%B0%80%EC%A1%B1%EC%84%9D) (가족석): four seats around a table, two facing forward and two backwards. Pick them on the seat map.',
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
    title: "Shinsegae's Christmas light show in Myeong-dong 2026: when to see it",
    description:
      "Shinsegae's Christmas film in Myeong-dong plays daily from 17:00 to midnight until 31 January 2027. What is on it, where to stand and the nearest station.",
    teaser: 'A bear, a balloon boat and a whole building.',
    icon: 'christmas_tree',
    date: '2026-11-07',
    updated: '2026-12-03',
    keywords: ['ShinsegaeChristmas', 'ShinsegaeSquare', 'MediaFacade', 'Myeongdong', 'ChristmasInSeoul', 'SeoulChristmas', 'SeoulInDecember', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "The first big Christmas light show of the season is on. The **Shinsegae** main store in Myeong-dong turns its whole outer wall into a Christmas screen in the evenings, and it is free to watch from the street.",
      },
      {
        type: 'p',
        text: "This year's film started on 6 November and plays **every evening from 17:00 to midnight until 31 January 2027**.",
      },
      {
        type: 'video',
        id: 'hUwDfLQEa38',
        title: "It's Finally Here!!! Shinsegae Christmas Media Facade 2026",
        caption: 'The 2026 Christmas film on the Shinsegae wall. Video: Seoul Walking Day on YouTube.',
      },
      {
        type: 'p',
        text: "On Christmas I used to walk around with my bestie just to feel the atmosphere, and we went out to see the lights. Myeong-dong in December is a good place for that kind of evening.",
      },
      { type: 'space' },
      { type: 'h', text: 'When to see it', icon: 'alarm_clock' },
      {
        type: 'p',
        text: "The film is **3 minutes 40 seconds** long and plays again and again, so you never wait long. It starts at 17:00, when it is already dark in December, and runs until midnight. You don't need a ticket.",
      },
      {
        type: 'p',
        text: "Christmas is the busy time. On Christmas Day last year the crowd filled the pavement before the 17:00 start, and people walking past had to squeeze through the waiting crowd. Police and staff in bright vests were guiding people along the main shopping street of Myeong-dong that night.",
      },
      {
        type: 'p',
        text: "I'd go on a weekday evening before Christmas, or in January, when the film is still on. For the 24th itself, my [Christmas couples post](https://koreatravelpath.com/blog/2026-11-26-1750/) has the other lit streets of Seoul.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'What is on the wall', icon: 'teddy_bear' },
      {
        type: 'p',
        text: "A bear who looks after a post office loads letters full of Christmas wishes onto a **balloon boat**. He travels with them to an ice castle and helps finish the Christmas tree.",
      },
      {
        type: 'p',
        text: "The film uses a 3D trick, so the bear seems to jump out of the wall and waves seem to crash behind the glass. The music is Beethoven's Ninth, the Ode to Joy part, mixed with carols and played by a 60-piece orchestra recorded in Vienna.",
      },
      {
        type: 'p',
        text: "It is a little story with a start and an end, and that's why I like it as the first stop of the season.",
      },
      { type: 'space' },
      { type: 'h', text: 'Where to stand', icon: 'round_pushpin' },
      {
        type: 'p',
        text: "Take **Hoehyeon Station** (Line 4). Exit 7 is about 200 m from the store.",
      },
      {
        type: 'p',
        text: "Right in front of the store is the roundabout with the **Hanguk Eunhaeng bunsudae** (한국은행 분수대), the Bank of Korea fountain. For the whole wall at once, most people stand across the road outside the **Seoul Central Post Office**. From there the whole building fits in one phone photo. That is where the crowd gathers on busy nights, so come a little before the hour you want.",
      },
      { type: 'space' },
      { type: 'h', text: 'Make an evening of it', icon: 'sparkles' },
      {
        type: 'p',
        text: "The lit Christmas trees outside **Myeongdong Cathedral** are about five minutes away. Before that, you can walk from Seoul Station along **Seoullo 7017**, the old overpass turned into a garden walkway, and arrive as it gets dark.",
      },
      {
        type: 'p',
        text: "That's how I saw it last year. I walked from Seoul Station to Myeong-dong, and the wall was a nice stop on the way. The 3D effect really works when you stand and watch for a few minutes. Then I kept walking with the Christmas lights all around.",
      },
      {
        type: 'p',
        text: "The big Christmas tree on **Seoul Plaza**, lit since 16 November, is about ten minutes' walk the other way, by City Hall.",
      },
      { type: 'route', cityId: 'seoul', pathId: 'seoul-station-myeongdong', text: 'Seoul Station to Myeong-dong, the department store film and the cathedral, on our evening walk' },
      {
        type: 'p',
        text: "If you want to say it in Korean, Merry Christmas is simply **meri keuriseumaseu** (메리 크리스마스). On cards and shop windows you'll also see **jeulgeoun seongtanjeol** (즐거운 성탄절), \"a happy Christmas Day\".",
      },
      {
        type: 'p',
        text: "For Christmas markets, see my [Seoul Christmas markets post](https://koreatravelpath.com/blog/2026-11-13-1755/). More on this week in Korea is on my [events page](https://koreatravelpath.com/this-week/).",
      },
      {
        type: 'p',
        text: "Free, easy to reach and a nice first Christmas stop. Dress warmly.",
      },
    ],
  },
  {
    id: '2026-11-06-2323',
    title: 'My pick for you: Mr. Sunshine on Netflix, and the set you can visit',
    description:
      'Mr. Sunshine on Netflix: what the drama is about, and how to visit its open set, Sunshine Studio in Nonsan, with hours, ticket price and the closing day.',
    teaser: 'A big story from the last days of old Korea.',
    icon: 'clapper_board',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['MrSunshine', 'KDrama', 'Nonsan', 'SunshineStudio', 'Netflix', 'KoreanDrama', 'LeeByungHun', 'KimTaeRi', 'HistoricalDrama', 'KDramaFilmingLocations', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'My pick for you this weekend is **Mr. Sunshine**, on Netflix. It is about people who fought to keep their country in the last days of old Korea, and it is one of the dramas I would send to a friend first.',
      },
      {
        type: 'p',
        text: 'And yes, you can walk into its world. The main set, **Sunshine Studio** in Nonsan, is open to visitors. I went there myself, and the practical details are further down.',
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
        text: 'The story is set in the early 1900s in Hanseong, the old name of Seoul, when Japan was taking the country step by step. Ae-shin fights with the **uibyeong** (의병), the righteous army: ordinary people, scholars and farmers who took up guns on their own.',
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
        text: "I watched it all. It's a bittersweet love story set in a sad time of Korean history. The love story is slow and polite, almost no touching, and somehow that made it hurt more.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Then visit the set', icon: 'classical_building' },
      {
        type: 'p',
        text: 'You can stand where it was filmed. **Sunshine Studio** in Nonsan is the main open set, with the **Glory Hotel** from the story, modelled on the Sontag Hotel, an early Western-style hotel in Seoul.',
      },
      {
        type: 'p',
        text: "The whole place is a small town of the early 1900s: tiled hanok, thatched houses, Japanese-style wooden houses, a tram and a copy of the old Jongno shopping street. The Glory Hotel shows highlight clips and props from the drama, with a café upstairs. One shop shows the actors' costumes and rents out period clothes, and there is a tailor's shop from the Apple TV+ series **Pachinko** too.",
      },
      {
        type: 'p',
        text: "I stopped at the set myself, on my way home from Jeonju. Walking down that street felt strange in a good way. I kept thinking of the scenes I had watched at home on the sofa. On the same way home I also stopped at Bear Tree Park in Sejong, so it was a long and happy day.",
      },
      {
        type: 'table',
        head: ['Sunshine Studio', 'Details'],
        rows: [
          ['Open', '10:00 to 18:00, last entry 17:30'],
          ['Closed', '{red:Every Wednesday} (open when it falls on a public holiday)'],
          ['Ticket', '₩15,000 for adults since 15 November 2026, bought at the gate (no booking)'],
          ['Time needed', 'about one hour'],
        ],
      },
      { type: 'space' },
      { type: 'h', text: 'Getting there without a car', icon: 'train' },
      {
        type: 'p',
        text: 'Trains from Yongsan Station in Seoul stop at **Nonsan Station**. The studio is out in Yeonmu, the small town next to the army training camp, so from the station take a taxi. Show the driver the name **Seonsyain Seutyudio** (선샤인스튜디오), or call one with an app. [My taxi app post](https://koreatravelpath.com/blog/kakao-t-for-foreigners/) explains the one that works with a foreign card.',
      },
      {
        type: 'p',
        text: "Go on a weekday morning if you can, and don't pick a Wednesday. It is almost all outdoor streets, so in winter dress for the cold and wear warm shoes.",
      },
      {
        type: 'p',
        text: "My K-drama map has it too, plus two more places where Mr. Sunshine was filmed: the Hapcheon film park and the Choi Champan House village in Hadong.",
      },
      {
        type: 'route',
        cityId: 'theme',
        pathId: 'k-drama-shooting-spots',
        text: 'See the Mr. Sunshine set on our K-drama shooting spots map',
      },
      {
        type: 'p',
        text: "It's sad, but I think it's worth every episode. Watch it first, then go and stand in front of the Glory Hotel.",
      },
    ],
  },
  {
    id: '2026-11-06-1815',
    title: 'Puppy kindergarten in Korea: an entrance exam, a school bus and a class president',
    description:
      'How Korean puppy kindergartens work: the entrance exam, the school bus, the daily report, what a month costs, the class president vote, and dog words.',
    teaser: 'Sit, wait, then run for class president.',
    icon: 'dog_face',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['PuppyKindergarten', 'DogDaycare', 'KoreanDogs', 'PuppySchool', 'Jindo', 'ILiveAlone', 'DogsInSeoul', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'In Korea, a lot of puppies go to school. I mean a proper **gangaji yuchiwon** (강아지 유치원), puppy kindergarten, with a teacher, a school bus and a note home every day. Owners drop their dog off in the morning, or the bus picks it up, and it plays with other dogs until the evening.',
      },
      {
        type: 'p',
        text: 'And to get in, you take an exam.',
      },
      {
        type: 'img',
        src: 'dogschool-jindo-puppy.jpg',
        alt: 'A fluffy cream-coloured Jindo puppy lying on a blanket, looking straight at the camera with its tongue out',
        caption: 'A Jindotgae (진돗개) puppy, Korea\'s own breed. Future applicant, nervous about "wait".',
        href: 'https://commons.wikimedia.org/wiki/File:Jindo_puppy.jpg',
        credit: { author: 'beethoven_e', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      },
      { type: 'space' },
      { type: 'h', text: 'The entrance exam', icon: 'memo' },
      {
        type: 'p',
        text: 'Teachers check whether a puppy stays calm without its owner, gets along with other puppies and can do **"sit"** and **"wait"**. A puppy that bites or panics can be turned away.',
      },
      {
        type: 'p',
        text: 'Some schools are strict. One kindergarten in Gangnam scores ten tasks out of 100 points, from basic commands to waiting for a treat and getting along with other dogs. Under 60 points, no place. The schools say it is about safety, after a few bad bites at dog daycares made the news.',
      },
      {
        type: 'p',
        text: 'Pass, and the day looks very familiar. A bus collects the pupils in the morning. Owners get an [allimjang](https://www.google.com/search?tbm=isch&q=%EA%B0%95%EC%95%84%EC%A7%80%20%EC%9C%A0%EC%B9%98%EC%9B%90%20%EC%95%8C%EB%A6%BC%EC%9E%A5) (알림장), a daily note with photos: what they ate, who they played with and how the toilet went. Some schools hold sports days and a midterm-style review twice a year.',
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
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'What a month costs', icon: 'money_bag' },
      {
        type: 'p',
        text: "It isn't cheap. The Korea Consumer Agency found owners spend about ₩255,000 a month per dog at a puppy kindergarten. That is more than the average Seoul family spends each month on a child's preschool.",
      },
      {
        type: 'p',
        text: "A Seoul city survey came to a similar number for small dogs, about ₩250,000 a month, and about ₩340,000 for big ones. The city also warned that more than a third of the places it checked gave no refund if you stop halfway, so read the contract first.",
      },
      {
        type: 'p',
        text: 'Why all this? Most Korean owners call their pet family, and on one big shopping site, pet strollers now outsell baby strollers.',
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
        caption: 'Two Donggyeongi (동경이) puppies, a short-tailed Korean breed. Clearly running on a joint ticket.',
        href: 'https://commons.wikimedia.org/wiki/File:Two_Puppy_Donggyeongi.jpg',
        credit: { author: 'Korea Heritage Service', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      {
        type: 'p',
        text: "I really like the daily photo report on what the puppy ate and who it played with. I think I would fail the \"wait\" test myself.",
      },
      { type: 'space' },
      { type: 'h', text: 'Dogs you will meet in Seoul', icon: 'person_walking' },
      {
        type: 'p',
        text: "Even on a short trip you'll see how loved these dogs are. Small dogs ride in strollers through parks and shopping streets, and some cafés put a sign on the door to say dogs are welcome. In public places a dog's lead has to be 2 metres or shorter, so people keep them close on busy pavements.",
      },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['ballyeogyeon (반려견)', 'companion dog, the polite word'],
          ['daengdaengi (댕댕이)', 'doggo, the cute slang'],
          ['aegyeon dongban ganeung (애견 동반 가능)', 'dogs welcome, on a shop or café door'],
          ['manjyeodo dwaeyo (만져도 돼요)?', 'can I pet it?'],
        ],
      },
      {
        type: 'p',
        text: 'Always ask before you pet one, and let the dog sniff your hand first.',
      },
    ],
  },
  {
    id: '2026-11-06-0547',
    title: 'Is Daiso skincare in Korea actually good?',
    description:
      'Is Daiso skincare in Korea any good? Some of it. Which trusted K-beauty brands make Daiso-only lines for ₩1,000 to ₩5,000, and how to shop them in Seoul.',
    teaser: "Some of it. Here's how to tell.",
    icon: 'lipstick',
    date: '2026-11-06',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'KBeauty', 'Daiso', 'DaisoSkincare', 'KoreanSkincare', 'SeoulShopping', 'Myeongdong', 'KBeautyHaul'],
    body: [
      {
        type: 'p',
        text: "Back home, a one-euro shop is where you buy batteries and birthday candles. Not face cream. In Korea, people happily buy skincare at **Daiso** (다이소), and nobody finds it strange.",
      },
      {
        type: 'p',
        text: "So, is it actually any good? Honest answer: some of it. The small lines that well-known Korean brands make just for Daiso are worth trying. Every cosmetic there costs between **₩1,000 and ₩5,000**, so the risk is small. The no-name jars are more of a gamble.",
      },
      {
        type: 'p',
        text: "I go to Daiso often myself. It's everywhere, and it has most things I need. I usually go in for one thing, like hangers or a phone cable, and come out with a basket.",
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
        text: "Every so often a brand Korea already trusts makes a little line just for Daiso. Those are the ones worth a look. There were only 7 beauty brands on the shelf at the end of 2022 and about 140 by late 2025, so there is a lot to choose from now.",
      },
      {
        type: 'p',
        text: "VT started the craze with [Reedle Shot](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EC%9D%B4%EC%86%8C%20%EB%A6%AC%EB%93%A4%EC%83%B7), the ampoule sticks that make your skin tingle. VT said the Daiso version keeps **the same key ingredient** as its full-size bottle, just smaller and mixed a bit differently. People went from branch to branch hunting for it for months.",
      },
      {
        type: 'p',
        text: "Since then more big names have come to the shelf: **Mamonde** from Amorepacific, **AHC**, **LG H&H**, **Tony Moly**, **Nature Republic**, Aekyung's **Luna** make-up, even the make-up artist **Jung Saem Mool**, whose Daiso line sold out as soon as it came out in January. Who is there changes, so half the fun is seeing who's new.",
      },
      {
        type: 'p',
        text: "Tony Moly's Daiso brand, [Bonsep](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EC%9D%B4%EC%86%8C%20%EB%B3%B8%EC%85%89) (본셉), is one to look for. Its vitamin C and retinol ampoule kits cost ₩5,000, and so many people wait for them that they top the app's restock-alert list. Reports this year also put a VT sheet mask at ₩1,000 among the things foreign shoppers take home most.",
      },
      {
        type: 'p',
        text: "And the no-name jars? A Daiso official told reporters that most of its cosmetics come from big Korean labs like **Kolmar Korea** and **Cosmax**. I'd still be careful with a mystery jar. It could be good, or it could be a waste of money. Turn the box over: the small print on most boxes names the company behind it.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'shopping_bags', text: 'Before you fill the basket' },
      {
        type: 'list',
        items: [
          'The biggest Daiso is by **Myeongdong Station**: 12 floors, open 10:00 to 22:00, tax refund on site and staff who speak several languages. The queue for the lift is part of the experience.',
          '**Hongdae** has another big one near Hongik University Station, handy if you stay on that side of town.',
          'Almost nothing costs more than 5,000 won, so bring your passport for the tax refund once your basket adds up. [Our Olive Young post](https://koreatravelpath.com/blog/2026-11-01-2013/) explains how it works.',
          "The famous ones sell out. Not on the shelf? Try the next branch; about 1,600 Daiso shops have a beauty corner. The **Daiso Mall** app (in Korean) can show which branch near you still has an item.",
          'Patch-test anything tingly first if your skin is fussy.',
        ],
      },
      { type: 'space' },
      { type: 'h', icon: 'speech_balloon', text: 'Signs and words in the shop' },
      {
        type: 'table',
        head: ['Word', 'Meaning'],
        rows: [
          ['pumjeol (품절)', 'sold out'],
          ['jaeipgo (재입고)', 'back in stock'],
          ['sinsangpum (신상품)', 'new product'],
          ['igeo isseoyo? (이거 있어요?)', 'Do you have this? (show a photo)'],
        ],
      },
      {
        type: 'p',
        text: "For mask packs I still go to Olive Young. I wait for their **1+1** events, buy one get one free, and stock up. For trying a new trend cheaply, Daiso is my first stop.",
      },
      {
        type: 'p',
        text: "Go for the names you know, and read the label on the back of the box. Leave the mystery jars for another day. It's a nice way to try a K-beauty trend before you buy the full bottle.",
      },
    ],
  },
  {
    id: '2026-11-05-1817',
    title: 'Why Seoul\'s plain alleys look prettier than its palaces',
    description:
      'Why plain Seoul alleys of red brick, wires and chili-pepper pots charm visitors, and where to walk them: Haebangchon, the 108 Stairs, Huam-dong and Ihwa.',
    teaser: 'Nobody sells tickets for the best view in Seoul.',
    icon: 'houses',
    date: '2026-11-05',
    updated: '2026-12-03',
    keywords: ['SeoulAlleys', 'Haebangchon', 'HuamDong', '108Stairs', 'IhwaMuralVillage', 'RedBrick', 'Seoul', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Visitors keep saying it, and I agree: the most Korean thing in Seoul is not a palace. It's a plain uphill **golmok** (골목), an alley, with red brick houses, a tangle of wires and a scooter parked by a door.",
      },
      {
        type: 'p',
        text: "Koreans walk past these alleys every day without looking up. Nobody built them for tourists, and I think that's the charm. They cost nothing, and you can walk them at any hour.",
      },
      {
        type: 'img',
        src: 'alleys-haebangchon-uphill.jpg',
        alt: 'A narrow uphill lane between red brick and white houses, with utility poles, a web of overhead wires and blue street signs under a bright sky',
        caption: 'An ordinary uphill lane in Haebangchon. Try counting the wires.',
        href: 'https://commons.wikimedia.org/wiki/File:Haebangchon_itaewon_alley.jpg',
        credit: { author: 'Sgroey', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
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
        text: 'Look down, too. Chili peppers and lettuce grow in old [styrofoam boxes](https://www.google.com/search?tbm=isch&q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%ED%85%83%EB%B0%AD%20%EA%B3%A8%EB%AA%A9) and red [gomu daeya](https://www.google.com/search?tbm=isch&q=%EA%B3%A0%EB%AC%B4%EB%8C%80%EC%95%BC%20%ED%85%83%EB%B0%AD) (고무대야), rubber basins. Round mirrors hang at blind corners so cars and grandmas see each other coming.',
      },
      {
        type: 'p',
        text: 'At night the alleys stay lit, which surprises visitors from cities where back streets feel risky. One night photo of a plain alley got more than 400,000 likes.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'The alley from Reply 1988', icon: 'clapper_board' },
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
      {
        type: 'p',
        text: "I watched every episode. I still remember the songs from the university song festival, the singers and dance groups, the snacks and the TV ads. Watching it brought all of that back.",
      },
      {
        type: 'p',
        text: "Fans should know one thing: that alley was a set, built in **Uijeongbu** and taken down after the show. There is no set to visit. The real lanes in the next section are the closest you'll get. I wrote more about the show in [my Reply 1988 post](https://koreatravelpath.com/blog/2026-11-22-1755/).",
      },
      { type: 'space' },
      { type: 'h', text: 'Where to walk them', icon: 'person_walking' },
      {
        type: 'p',
        text: "A good hill to start with is **Haebangchon** (해방촌). Take subway line 6 to **Noksapyeong**, exit 2, and walk about five minutes uphill. Or take the small green village bus **Yongsan 02** from Sookmyung Women's University Station to the Haebangchon five-way junction.",
      },
      {
        type: 'p',
        text: "Right next door, the **108 Stairs** run down into **Huam-dong** (후암동). A free sloping lift runs beside the steps and carries 15 people, so you can ride up and walk down. Huam-dong has old houses, steep lanes, murals and a small market.",
      },
      {
        type: 'p',
        text: "On the other side of town, the [Ihwa mural village](https://www.google.com/search?tbm=isch&q=%EC%9D%B4%ED%99%94%EB%A7%88%EC%9D%84%20%EB%B2%BD%ED%99%94) (이화마을) climbs up to **Naksan Park**, 10 to 15 minutes uphill from **Hyehwa Station** (line 4), exit 2. Some famous murals were painted over by residents, but many remain. When I lived in Seoul I walked there often with my best friend. The night view from the top is really soothing. It calms my heavy mind when I have worries.",
      },
      {
        type: 'p',
        text: "Go in the late afternoon and stay until the lights come on. That's when the rooftops glow and the lanes go quiet.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'haebangchon-evening',
        text: 'Our Haebangchon evening walk: the 108 Stairs, the market alleys and rooftop-level views over Yongsan.',
      },
      { type: 'space' },
      { type: 'h', text: 'Go before they\'re gone', icon: 'building_construction' },
      {
        type: 'p',
        text: "Many of these hills are waiting for **redevelopment**, and when it comes, the brick houses make way for apartment towers. The rooftop gardens go with them. Parts of Huam-dong and of the hill around Haebangchon were picked for the city's fast-track redevelopment in the last two years.",
      },
      {
        type: 'p',
        text: "Real families live here, so keep your voice low and your camera away from windows. In Ihwa, signs on the steps ask you to whisper.",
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
      'Is the KPop Demon Hunters stadium real? The opening one is Seoul Olympic Stadium, the Namsan one is not. Visit Naksan, Bukchon and Namsan by subway.',
    teaser: 'Bring gimbap. Do not climb the roofs.',
    icon: 'tiger_face',
    date: '2026-11-05',
    updated: '2026-12-03',
    keywords: ['KPopDemonHunters', 'KPopDemonHuntersLocations', 'SeoulOlympicStadium', 'NaksanPark', 'Bukchon', 'NSeoulTower', 'NationalMuseumOfKorea', 'Gimbap', 'Seoul', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "**KPop Demon Hunters** won two Oscars this year, and the best news for fans is that most of it happens in real Seoul. You can visit nearly all the places for the price of a subway ride.",
      },
      {
        type: 'p',
        text: "I haven't watched the whole film yet. I've only seen the trailer and the music videos, but even from those I could spot places I know well.",
      },
      {
        type: 'p',
        text: "Not all of it is real, though. The stadium Huntrix skydive into at the start, for \"How It's Done\", is the real **Seoul Olympic Stadium** in Jamsil, built for the 1988 Games. The big final concert happens in a stadium under **Namsan Tower**, and that one is made up. The real tower has a cable car, a lot of love padlocks and no stadium.",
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
        text: "Rumi and Jinu's night talk happens on the **Seoul City Wall** at **Naksan Park** (낙산공원). The wall glows yellow after dark and the park never closes, so you can go as late as you like. Readers of a Korean newspaper voted it the film spot they most want to visit.",
      },
      {
        type: 'p',
        text: 'From **Hyehwa Station** (line 4), take exit 2 and walk uphill through the theatre streets for about ten minutes. Fans come for the scene where the two sing "Free", and then just walk along the wall and look at the city lights.',
      },
      {
        type: 'p',
        text: "I used to walk this wall often when I lived in Seoul, with my best friend. The night view is really calm. When my mind was heavy, it always helped.",
      },
      {
        type: 'p',
        text: 'In **Bukchon** (북촌) they sing on the hanok rooftops. Real families live under those roofs, so admire them from the street. Get off at **Anguk Station** (line 3) and walk uphill. The busiest lane, Bukchon-ro 11-gil, is open to visitors only from 10:00 to 17:00. {red:At other times it is residents only}, with a ₩100,000 fine.',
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
      { type: 'h', text: 'Namsan Tower and the stadium', icon: 'cityscape_at_dusk' },
      {
        type: 'p',
        text: 'Namsan Tower is where the Saja Boys sing "Your Idol" and where the final fight happens. Walking up through the park costs nothing. The cable car runs from 10:00 to 23:00 and costs ₩15,000 return for adults. You can also take the Namsan bus 01 from **Chungmuro Station** (lines 3 and 4) exit 2, or **Dongguk University Station** (line 3) exit 6.',
      },
      {
        type: 'p',
        text: 'The observatory at the top has its own ticket, about ₩29,000 for adults. Couples hang padlocks on the fences outside it, and locals say sunset is the best time to go up.',
      },
      {
        type: 'p',
        text: "And Huntrix's stadium in Jamsil? You can't go in this winter. It is {red:closed for remodelling}, and from the 2027 baseball season it becomes the shared home ground of the LG Twins and the Doosan Bears while a new dome is built next door.",
      },
      { type: 'space' },
      { type: 'h', text: 'Snacks and souvenirs', icon: 'convenience_store' },
      {
        type: 'p',
        text: "Rumi eats her [gimbap](https://www.google.com/search?tbm=isch&q=%ED%86%B5%EA%B9%80%EB%B0%A5) (김밥) [whole, uncut](https://www.google.com/search?tbm=isch&q=KPop%20Demon%20Hunters%20Rumi%20gimbap). Korean convenience stores now sell uncut rolls, and CU, the biggest chain, said sales to foreign customers jumped 185% after the film. For how to heat and eat things inside the shop, see [my convenience store post](https://koreatravelpath.com/blog/2026-11-09-2255/).",
      },
      {
        type: 'p',
        text: "Derpy the tiger and Sussie the magpie come from old folk paintings of a [kkachi-horangi](https://www.google.com/search?tbm=isch&q=%EA%B9%8C%EC%B9%98%ED%98%B8%EB%9E%91%EC%9D%B4) (까치호랑이), a tiger with a magpie. The **National Museum of Korea** sells a badge of the pair. In the summer the film came out it sold out in 20 minutes, with people queuing before opening. The museum is free, but the badge is hard to get.",
      },
      {
        type: 'p',
        text: 'From **Ichon Station** (line 4), exit 2, a covered walkway with a moving floor takes you almost to the door. The museum opens at 09:30 and closes at 17:30, or 21:00 on Wednesdays and Saturdays. It is {red:closed on 1 January, Seollal and Chuseok}, and the indoor galleries are {red:closed on Monday 7 December}.',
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
      'When is the next Busan Fireworks Festival? How it works at Gwangalli, seat prices, the subway, and the free Saturday drone show you can see all year.',
    teaser: 'I watched it on a YouTube live, far from the sand.',
    icon: 'fireworks',
    date: '2026-11-04',
    updated: '2026-12-03',
    keywords: ['BusanFireworksFestival', 'BusanFireworks2027', 'Gwangalli', 'GwanganBridge', 'GwangalliDroneShow', 'Chimaek', 'Busan', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: 'I watched the Busan fireworks on a YouTube live in Berlin. A waterfall of fire poured off the Gwangan Bridge, and G-Dragon came out of the speakers. Next time I\'d love to be on the sand.',
      },
      {
        type: 'p',
        text: "This year's festival was on **Saturday 7 November**, and the date of the next one isn't out yet. It is usually on a Saturday in November, so plan for November 2027. Until then, the bridge has a smaller show every Saturday night.",
      },
      {
        type: 'img',
        src: 'busan-fireworks-gwangan-bridge.jpg',
        alt: 'Huge red, orange and white fireworks bursting over a long suspension bridge lit in purple, with the city towers below and the colours reflected in the sea',
        caption: 'The Gwangan Bridge as a stage. The whole bay is the front row.',
        href: 'https://commons.wikimedia.org/wiki/File:The_Busan_International_Fireworks_Festival.jpg',
        credit: { author: 'Busan Metropolitan City', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', text: 'One hour, one bridge', icon: 'fireworks' },
      {
        type: 'p',
        text: '**Gwangalli Beach** (광안리) is a long curve of sand with a 7 km bridge lit in colour across the whole bay. On festival night, from 19:00, the bridge becomes the stage for one hour: a guest show from abroad first, then Busan\'s own, then the finale. This year the guest show came from China, and fire poured off the bridge like a waterfall again.',
      },
      {
        type: 'p',
        text: "More than a million people come, about 1.2 million this year by the city's count. That's as many people as a whole city, on one beach. Igidae and Dongbaek Island are official viewing spots too, with a side view of the bridge.",
      },
      {
        type: 'p',
        text: "Recent festivals were on 9 November, 15 November and 7 November, all Saturdays. The first Saturday of November 2027 is the 6th, but that's my guess, not a date.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Seat or sand?', icon: 'poultry_leg' },
      {
        type: 'p',
        text: "There are paid seats: ₩70,000 for a chair, ₩100,000 for a chair with a table. Entry opens at 15:00, and {red:if you're not in your seat by 18:00 they can turn you away, with no refund}. I think those are for tourists.",
      },
      {
        type: 'p',
        text: 'Locals come in the afternoon with a mat, a box of fried chicken and a can of beer. The combination has its own word, **chimaek** (치맥), chicken plus maekju (맥주), beer, and a beach at sunset is where it tastes best. The sand is free.',
      },
      {
        type: 'p',
        text: 'To order, say **banban juseyo** (반반 주세요), "half and half, please", and you get [banban chicken](https://www.google.com/search?tbm=isch&q=%EB%B0%98%EB%B0%98%EC%B9%98%ED%82%A8) (반반치킨): half plain fried, half in sweet red sauce. {red:Smoking is banned on the sand}, with a ₩50,000 fine.',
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
      { type: 'h', text: 'The drone show every Saturday', icon: 'bridge_at_night' },
      {
        type: 'p',
        text: "The bridge does not go dark for the rest of the year. Every Saturday a swarm of [drones](https://www.google.com/search?tbm=isch&q=%EA%B4%91%EC%95%88%EB%A6%AC%20%EB%93%9C%EB%A1%A0%EC%87%BC) draws pictures over the water, free. From October to February the shows are at **19:00 and 21:00**, from March to September at 20:00 and 22:00, about 12 minutes each. {red:Rain or strong wind can cancel a show}, usually with notice the day before or on the day.",
      },
      {
        type: 'p',
        text: "On New Year's Eve last year, a countdown party on the beach ended at midnight with 2,500 drones over the bay. This year's plan isn't announced yet, but it's worth checking if you're in Busan for the New Year.",
      },
      { type: 'space' },
      { type: 'h', text: 'Getting there and away', icon: 'metro' },
      {
        type: 'p',
        text: "Take Busan subway **line 2**, the same line as Haeundae. Get off at **Gwangan**, exit 3 or 5, or at **Geumnyeonsan**, exit 1 or 3, about seven minutes' walk from the beach.",
      },
      {
        type: 'p',
        text: 'One warning for festival night: afterwards, Gwangan Station is a wall of people. Walk one stop further to Geumnyeonsan and you will be on a train while the others are still queuing. The bridge is closed to cars that evening, and many buses stop running nearby, so the subway is the way home.',
      },
      {
        type: 'route',
        cityId: 'busan',
        pathId: 'villages-and-hotspots',
        text: 'Our Gwangalli evening on a map: the walk under the bridge, the fish market and the Saturday drone show.',
      },
      {
        type: 'p',
        text: "Skip the seat, buy the chicken, and be on the sand before the sun goes down. If you miss the festival, come on a Saturday for the drones.",
      },
    ],
  },
  {
    id: '2026-11-03-1842',
    title: 'Gyeongju in autumn and winter: hanbok by day, a glowing bridge by night',
    description: 'Gyeongju in autumn and winter: rent a hanbok, walk the royal tombs and Hwangnidan-gil, and see Wolji pond lit up, with trains from Seoul.',
    teaser: 'The town works two shifts.',
    icon: 'fallen_leaf',
    date: '2026-11-03',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Gyeongju', 'GyeongjuAutumn', 'GyeongjuWinter', 'Hanbok', 'GyeongjuNightView', 'Woljeonggyo', 'Silla'],
    body: [
      {
        type: 'p',
        text: 'Gyeongju works two shifts. By day, you put on a **hanbok** (한복), stand in front of a grassy hill and make a friend take sixty photos. By night, a whole bridge turns orange.',
      },
      {
        type: 'p',
        text: "Autumn is the famous season, but the lights and the tombs are there all year, so winter works too.",
      },
      {
        type: 'p',
        text: "This was the capital of the **Silla** kingdom for nearly a thousand years. That grassy hill is a king's tomb. Nobody here finds that strange.",
      },
      {
        type: 'p',
        text: "I first came here as a high-school student on a **suhak yeohaeng** (수학여행), a school trip. Most Korean students do. I remember the big bus, our teacher counting us again and again, and how little I cared about kings back then.",
      },
      {
        type: 'img',
        src: 'gyeongju-woljeonggyo-night.jpg',
        alt: 'A long roofed wooden bridge with two pavilions at each end, lit orange and green against a deep blue evening sky and reflected in the water',
        caption: 'Woljeonggyo Bridge at blue hour. Save your phone battery for this one.',
        href: 'https://commons.wikimedia.org/wiki/File:Illuminated_Woljeonggyo_Bridge_at_blue_hour_in_Gyeongju_South_Korea.jpg',
        credit: { author: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
      },
      { type: 'space' },
      { type: 'h', text: 'Day shift: hanbok and tombs', icon: 'camera_with_flash' },
      {
        type: 'p',
        text: "Hanbok rental shops cluster around **Hwangnidan-gil** (황리단길), the café and gift-shop street in old hanok-style buildings, and near the tomb park. You rent by the hour, and one guide says two hours is plenty. Pick a bright colour like pink, so you stand out against the grass, green in autumn and brown in winter.",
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
        text: 'Then wander through **Daereungwon** (대릉원), a park of 23 royal tomb mounds. The park itself is free. One of the tombs, **Cheonmachong** (천마총), is open, so you can actually walk inside a tomb for 3,000 won.',
      },
      {
        type: 'p',
        text: 'Snack as you go: [sibwon-ppang](https://www.google.com/search?tbm=isch&q=%EC%8B%AD%EC%9B%90%EB%B9%B5) (십원빵), the little 10-won bread the street is known for.',
      },
      {
        type: 'p',
        text: 'The old railway station is now an exhibition space, **Gyeongju Culture Center 1918**, with a retro photo corner out front. The new **OAR Museum** has a big glass window that frames the tomb mounds like a painting.',
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Night shift: the lights', icon: 'night_with_stars' },
      {
        type: 'p',
        text: 'After dark, **Woljeonggyo Bridge** and **Wolji pond** light up, and both are open until 22:00 every day of the year. By day you cross the river on stepping stones. At night you walk over the bridge itself, which is the better deal.',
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
        text: "Get to Wolji for sunset. The sky turns pink and purple, then the lights come on one by one and the halls mirror in the water. Many call it the best night view in Gyeongju.",
      },
      {
        type: 'p',
        text: "In winter the sun sets a little after five, so you get the lights early and still have time for dinner. Wear gloves, because your phone stays out the whole time.",
      },
      {
        type: 'p',
        text: 'The old star-watching tower, **Cheomseongdae** (첨성대), also gets a media-art show projected onto it. The city lists three shows a night, at 18:30, 19:30 and 20:30, each about seven minutes long. The schedule runs "until further notice", so check it first.',
      },
      { type: 'space' },
      { type: 'h', text: 'Autumn leaves, and Gyeongju in winter', icon: 'maple_leaf' },
      {
        type: 'p',
        text: "The leaves usually peak in early to mid November. The ginkgo spots go first, and **Bulguksa** (불국사) temple peaks a little later. Look at a fresh photo before you book.",
      },
      {
        type: 'p',
        text: "From late November it is a quiet winter town with thinner crowds. Mornings are cold, so I would start indoors and save the walking for the afternoon light.",
      },
      {
        type: 'table',
        head: ['Place', 'Hours and price'],
        rows: [
          ['Donggung Palace and Wolji Pond', '09:00 to 22:00, last entry 21:30, 3,000 won'],
          ['Woljeonggyo Bridge', '09:00 to 22:00, free'],
          ['Daereungwon', '09:00 to 22:00, free; Cheonmachong 3,000 won'],
          ['National Museum of Gyeongju', '10:00 to 18:00, free'],
          ['OAR Museum', '10:00 to 19:00, {red:closed on Tuesdays}'],
          ['Gyeongju Culture Center 1918', '10:00 to 18:00, {red:closed Mondays, 1 January, Seollal and Chuseok}'],
        ],
      },
      {
        type: 'p',
        text: 'The **National Museum of Gyeongju**, free and warm, is my pick for a grey morning.',
      },
      { type: 'space' },
      { type: 'h', text: 'Getting there from Seoul', icon: 'train' },
      {
        type: 'p',
        text: 'Both trains stop at **Gyeongju Station**, the KTX station outside town. Older guides and some booking sites still call it **Singyeongju** (신경주). Take the KTX from Seoul Station, about two to two and a half hours, or the KTX-Eum from Cheongnyangni Station, about three hours and cheaper, with only a few trains a day.',
      },
      {
        type: 'p',
        text: "From the station, city buses 50, 60, 61 and 70 go into the centre. Get off near **Seorabeol Intersection** (서라벌사거리) and walk about ten minutes to Hwangnidan-gil. By taxi, show the driver **Hwangnidan-gil** (황리단길) written in Korean.",
      },
      {
        type: 'p',
        text: 'Give it two days, one of them for Bulguksa by bus or taxi.',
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
      'Why Koreans order iced americano all winter: what eol-juk-a means, the real reasons, what a cup costs and how to order iced or hot in Korean.',
    teaser: 'Yes, the cup still has ice in it.',
    icon: 'ice_cube',
    date: '2026-11-03',
    updated: '2026-12-03',
    keywords: ['IcedAmericano', 'Eoljuka', 'KoreanCafe', 'KoreanCoffee', 'KoreanSlang', 'KoreaWinter', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "At a Korean bus stop in January, the wind hurts your face. The woman next to you may be wearing a puffer coat down to her ankles, and in her gloved hand there is a clear cup, ice rattling, straw in.",
      },
      {
        type: 'p',
        text: "Yes, it's iced coffee. Koreans drink iced americano all year, and winter doesn't stop them.",
      },
      {
        type: 'p',
        text: 'Welcome to **eol-juk-a** (얼죽아), short for eoreo jugeodo aiseu amerikano (얼어 죽어도 아이스 아메리카노). Iced americano, even if I freeze to death. Koreans say it about themselves, proudly, like the name of a club.',
      },
      {
        type: 'p',
        text: 'The club is big. Starbucks Korea once said that even in January, more than half of the americanos it sold went out iced.',
      },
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
        text: "Inside, you unzip, you unwind the scarf, and the cold cup suddenly makes sense. Outside, your fingers get cold. There is even a coat version, **eol-juk-ko** (얼죽코), a coat even if I freeze to death, for people who skip the puffer to keep the outfit.",
      },
      {
        type: 'p',
        text: "I like iced americano, like every Korean does. But I'm the odd one out here: I only drink it in summer. In winter I want something hot in my hands.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'What a cup costs', icon: 'dollar_banknote' },
      {
        type: 'p',
        text: 'The price depends on the kind of café. At the budget chains, the small takeaway places with big plastic cups, an iced americano costs about ₩2,000. At Starbucks a tall americano is ₩4,700.',
      },
      {
        type: 'p',
        text: 'At some budget chains the iced one costs a couple of hundred won more than the hot one. Look for **ICE** and **HOT** on the menu board or the ordering kiosk. They are often written in English.',
      },
      {
        type: 'p',
        text: "If you drink it in the café, staff will usually give you a glass or a mug. Plastic cups are not allowed for drinks you have inside, so say \"takeout\" if you're leaving.",
      },
      { type: 'space' },
      { type: 'h', text: 'Join the club, or stay warm', icon: 'hot_beverage' },
      {
        type: 'list',
        items: [
          '**a-a** (아아): iced americano. Order it, keep your face calm, and do not shiver. That is the rule.',
          '**tteu-a** (뜨아): hot americano, short for tteugeoun amerikano (뜨거운 아메리카노). No shame in it.',
          '**aiseu amerikano han jan juseyo** (아이스 아메리카노 한 잔 주세요): one iced americano, please.',
          '**teikeuauseuro juseyo** (테이크아웃으로 주세요): to take away, please.',
          '**syat chuga** (샷 추가): an extra shot, if you want it stronger. **yeonhage** (연하게) asks for it lighter, with more water.',
          'English works too. Just say "hot americano" clearly.',
        ],
      },
      {
        type: 'p',
        text: "Hot or iced in December, order whichever you like. Many Koreans, as you can see, are team ice. If you're packing for the cold and wondering how anyone holds an iced cup outside, see [what to wear in Seoul in December](https://koreatravelpath.com/blog/2026-11-11-1728/). For a cheap warm snack late at night, see [Korean convenience store food](https://koreatravelpath.com/blog/2026-11-09-2255/).",
      },
    ],
  },
  {
    id: '2026-11-02-1940',
    title: 'The chocolate stick Koreans use to say "I like you"',
    description:
      'Pepero Day is 11 November: why Koreans give chocolate sticks, how it became a day to confess to a crush, what to buy, and the next one on 11 Nov 2027.',
    teaser: 'The date is four sticks in a row.',
    icon: 'chocolate_bar',
    date: '2026-11-02',
    updated: '2026-12-03',
    keywords: ['PeperoDay', 'Pepero', 'November11', 'KoreanDating', 'WhiteDay', 'BlackDay', 'KoreanCulture', 'KoreaTravel'],
    body: [
      {
        type: 'p',
        text: "Pepero Day is 11 November. Try explaining it to someone who has never heard of it. On that day, Koreans give each other biscuit sticks dipped in chocolate: **Pepero** (빼빼로). Why that day? Write the date in numbers. 11/11. It looks like four sticks standing in a row. That's the whole reason.",
      },
      {
        type: 'p',
        text: "I like that it's that simple. The next one is on Thursday, 11 November 2027, a normal school and work day, so expect boxes going round classrooms and offices.",
      },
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
        text: "Pepero Day works like a second Valentine's Day. Couples swap boxes, and friends and co-workers get one too. But the real drama is the **gobaek** (고백), the confession. [Many young Koreans use 11 November](https://www.koreanclass101.com/lesson/mustknow-korean-holiday-words-10-pepero-day) to tell a crush how they feel.",
      },
      {
        type: 'p',
        text: "I shared Pepero with colleagues and friends too, not only with someone I loved. One year I opened a big box at my desk and passed sticks down the row, and by lunch the box was empty.",
      },
      {
        type: 'p',
        text: "A box of sticks is the cheapest gift in the shop, and I think that's the nice part. You don't need a big gesture. If the answer is no, you only gave away a snack.",
      },
      {
        type: 'p',
        text: 'If you want to say it in Korean, keep it short. These are the words that go with the box:',
      },
      {
        type: 'table',
        head: ['Korean', 'Meaning'],
        rows: [
          ['joahae (좋아해)', 'I like you'],
          ['sagwillae (사귈래)?', 'will you go out with me?'],
          ['gomawo (고마워)', 'thanks (to a friend or a colleague you know well)'],
        ],
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', text: 'Nobody planned it', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Nobody announced the day. It is said to have started with [teenage girls](https://www.koreatimes.co.kr/southkorea/society/20241107/how-pepero-day-got-started-in-korea) swapping Pepero and wishing each other to be \"slim like Pepero\".",
      },
      {
        type: 'p',
        text: "The same date is also [Farmers' Day](https://tilnote.io/pages/67315eafa2655b428d1b632c), and the agriculture ministry would like you to eat [garaetteok](https://www.google.com/search?tbm=isch&q=%EA%B0%80%EB%9E%98%EB%96%A1) (가래떡) instead, the long white rice cake.",
      },
      { type: 'space' },
      { type: 'h', text: 'What to buy, and where', icon: 'convenience_store' },
      {
        type: 'p',
        text: 'In the first days of November, convenience stores fill up with Pepero and gift sets. A classic box costs about ₩2,000, and you can buy one any day of the year. In the Pepero Day rush of 2026, the convenience stores\' best seller was the almond one, then the classic chocolate.',
      },
      {
        type: 'p',
        text: "The big sellers now are gift sets with a small toy inside, such as a keyring or a mini blanket with a cartoon character, for about ₩12,500 to ₩19,900. At one chain most of them sold out. [The 2026 limited boxes](https://news.mtn.co.kr/news-detail/2026101411291266453) had Stray Kids, Hello Kitty and Cinnamoroll, and the cartoon dog Ganadi.",
      },
      {
        type: 'p',
        text: "If you are in Korea in early November, buy one and give it to someone you like, or to a friend. If you are here in another month, a plain box from any convenience store still makes a cheap little thank-you.",
      },
      { type: 'space' },
      { type: 'h', text: 'The other days for couples', icon: 'calendar' },
      {
        type: 'p',
        text: 'Korea has more of these. On **Valentine\'s Day**, 14 February, women usually give chocolate. On **White Day**, 14 March, men answer with sweets.',
      },
      {
        type: 'p',
        text: 'Then on **Black Day**, 14 April, single people who got nothing on either day meet up and eat [jjajangmyeon](https://www.google.com/search?tbm=isch&q=%EC%A7%9C%EC%9E%A5%EB%A9%B4) (짜장면), noodles in black bean sauce. Some treat it as a joke, and some as a day to enjoy being single.',
      },
      {
        type: 'p',
        text: 'Winter has its own romantic customs. See [what the first snow means in Korea](https://koreatravelpath.com/blog/2026-11-17-1720/) and [why Christmas in Korea is a couples\' holiday](https://koreatravelpath.com/blog/2026-11-26-1750/).',
      },
    ],
  },
  {
    id: '2026-11-01-2013',
    title: 'Why tourists queue outside a Korean drugstore at 9 am',
    description: 'Why people queue outside Olive Young before it opens: the free skin tests, the passport rule at the till and the sale months.',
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
        text: 'The big sale, olyeong-seil (올영세일), comes four times a year: March, June, September and December. This December\'s is listed for 30 November to 6 December. A smaller monthly sale, olyeong-dei (올영데이), runs on the 25th to the 27th. Dates move, so check the app.',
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
        text: "Don't buy a bowl of sweets. Nobody is coming to your door. Halloween here is spelled **haelleowin** (핼러윈) in the newspapers and **hallowin** (할로윈) on most shop signs, and it is mostly a party for grown-ups, not a doorbell holiday for kids.",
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
        text: 'There is even a word for it: **nabryang teukjip** (납량특집), a "cool-down special". The idea is that a good fright makes the humid air feel thinner.',
      },
      {
        type: 'p',
        text: "And the ghosts themselves are not mischievous. The classic is the **cheonyeo gwisin** (처녀귀신), a young woman who died unmarried, in a white hanbok with long black hair. You know she is near when the temperature and the wind suddenly change.",
      },
      {
        type: 'p',
        text: "Folktales treat these ghosts as resentful, staying behind because of an injustice or unfinished business. They don't want candy.",
      },
      {
        type: 'p',
        text: 'The **gumiho** (구미호), a nine-tailed fox, and the **dokkaebi** (도깨비), a fairy-tale goblin, are regulars in the same stories.',
      },
      { type: 'h', text: 'What to wear', icon: 'performing_arts' },
      {
        type: 'p',
        text: 'Korean ghosts make good costumes, and they are easy to explain at a party. The [jeoseung-saja](https://www.google.com/search?tbm=isch&q=%EC%A0%80%EC%8A%B9%EC%82%AC%EC%9E%90) (저승사자), the underworld messenger, is the closest thing to a grim reaper: an all-black suit and a hat, or a black coat and a traditional [gat](https://www.google.com/search?tbm=isch&q=%EA%B0%93) (갓) for the full effect.',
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
    id: '2026-10-30-0845',
    title: 'Nami Island country: passport, money and flag explained',
    description: 'Nami Island calls itself a republic: buy the entry visa, see its flag and currency, find General Nami’s cenotaph and plan the ferry from Seoul.',
    teaser: 'It has its own flag, its own money, and a passport you can actually buy.',
    icon: 'passport_control',
    date: '2026-10-30',
    updated: '2026-12-22',
    keywords: ['KoreaTravel', 'NamiIsland', 'Naminara', 'Gapyeong', 'Micronation', 'WinterSonata', 'KoreaHistory'],
    body: [
      {
        type: 'p',
        text: "**Nami Island** (남이섬, Namiseom) is at its prettiest right about now, a half-moon of maples and metasequoia an hour east of Seoul. Since 2006 it has also called itself a country. Not a real one, but it has kept up the act ever since.",
      },
      {
        type: 'p',
        text: "I went with my ex-girlfriend in autumn for the maple leaves. There are even animals you can feed.",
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
        text: "On 1 March 2006, the company that runs the island, **Namisum Inc.**, declared its \"cultural independence\" and renamed itself the **naminara gonghwaguk** (나미나라공화국), the Naminara Republic. \"Nara\" (나라) just means \"country\" in Korean, so the name is literally \"Nami's Country\". The reason, as the story goes, was simple marketing. The tourist wave from the Korean drama **Winter Sonata** (겨울연가, gyeoul yeonga), filmed here in 2002, was expected to fade within a few years, so the company looked for something nobody else had. It chose a country.",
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
      { type: 'h', text: 'How to try the country theme', icon: 'passport_control' },
      {
        type: 'p',
        text: 'Take the ferry across to Nami Island and keep the ferry ticket: it doubles as the island’s entry visa. You do not need a passport or Korean currency for the role-play.',
      },
      {
        type: 'list',
        items: [
          'Look for the Naminara flag beside the South Korean flag at the pier.',
          'Ask whether an official Nami souvenir passport is available at the information desk; stock can change.',
          'Exchange won for souvenir Nami currency only if you want the experience. It has no value outside the island.',
          'Return to the pier before the last ferry, especially on a winter or rainy day.',
        ],
      },
    ],
  },
  {
    id: '2026-10-30-0542',
    title: 'Korean restaurant stickers: blue, red and Michelin',
    description:
      'Learn what blue ribbon, red ribbon, Michelin, nopo and 100-year shop stickers mean in Korea, and how to use them to choose a restaurant.',
    teaser: 'Not every sticker on the door means the same thing.',
    icon: 'ribbon',
    date: '2026-10-30',
    updated: '2026-12-22',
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
        caption: 'Two stickers side by side. Left: beullu ribon seobei 2025 surok (블루리본서베이 2025 수록), "listed in the 2025 edition". Right: 코카-koka-kolla-wa eoullineun matjip (콜라와 어울리는 맛집), "a restaurant that goes with Coca-Cola".',
      },
      {
        type: 'table',
        head: ['Sticker', 'Who gives it', 'What it tells you'],
        rows: [
          ['Blue Ribbon', 'Blue Ribbon Survey', 'A private restaurant guide included it'],
          ['Red Ribbon', 'A campaign with Coca-Cola', 'The restaurant joined a promotion'],
          ['Baengnyeon gage', 'Korean government', 'The shop has operated for 30 years or more'],
          ['Michelin star', 'Michelin inspectors', 'An inspector rated the restaurant in a guide'],
          ['No sticker', 'Nobody', 'No award or guide record, not necessarily a bad restaurant'],
        ],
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
        alt: 'The logo of the baengnyeon gage (백년가게) programme',
        caption: 'Logo: baengnyeon gage (백년가게), Ministry of SMEs and Startups, shown only to identify it.',
      },
      {
        type: 'p',
        text: '**baengnyeon gage** (백년가게, "hundred-year shop") is the odd one out, because it is the only one run by the state. The Ministry of SMEs and Startups (중소벤처기업부, jungsobencheo-gieopbu) has been designating them since 2018.',
      },
      {
        type: 'p',
        text: 'The name promises more than it asks. A shop needs **30 years** in the same line of business, and it has to pass a paper review, a site visit and a committee. The "hundred years" is a hope for how long it will last. The version for makers, **baengnyeon sogongin** (백년소공인), asks for 15 years.',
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
          '**baengnyeon gage** (백년가게): the ministry, since 2018. Thirty years or more and well run, nothing on taste.',
          '**nopo** (노포): nobody gives it. It just means an old shop, with no test at all.',
          '**Michelin**: anonymous inspectors. Stars, and Bib Gourmand for good value.',
        ],
      },
      { type: 'h', text: 'Which one to trust', icon: 'thinking_face' },
      {
        type: 'p',
        text: "Hungry, in a street you do not know? Read them together. A blue ribbon on a shop that is also a baengnyeon gage (백년가게) is the strongest sign you will get at street level: many diners liked it, and it has lasted. A red sticker on its own doesn't tell you much.",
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
    description: 'The Seoul city tour bus runs a zombie outbreak downtown at Halloween: vaccine kits, an emergency broadcast and actors in fake blood climbing aboard.',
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
        text: "You check in at the Gwanghwamun ticket office by six, swap your booking for a wristband and a **baeksin kiteu (백신키트)**, a \"vaccine kit\". The bus leaves at 18:40 or 19:00 and does not stop for 90 minutes. Nobody gets off.",
      },
      {
        type: 'p',
        text: 'Somewhere past Myeong-dong the audio guide cuts out and an emergency broadcast comes on: **gamyeom sokbo (감염 속보)**, "infection breaking news". From then on, at the stops where a normal tour would let you off, the doors open and the zombies get on.',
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
    description: 'Autumn leaves are a national event in Korea. When the colour peaks, where to see it in Seoul and how to avoid the crowd.',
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
        text: "A map of the country, a date on every mountain, updated when the weather changes. People plan weekends around it. There's even a word for it, **danpung-nori (단풍놀이)**, literally \"playing in the red leaves\".",
      },
      {
        type: 'img',
        src: 'naejangsan-autumn.jpg',
        alt: 'A painted wooden pavilion at Naejangsan with maple branches turning orange and red in front of it',
        caption: 'Naejangsan (내장산), the mountain Koreans name first when you say danpung (단풍).',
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
        text: "The engine behind this is the **sanakhoe (산악회)**, the hiking club. Every office, church, apartment block and online café seems to have one. The club charters a coach, leaves Seoul before sunrise on Saturday, drives four hours to the mountain of the week, climbs it, and drives back in time for dinner.",
      },
      {
        type: 'p',
        text: "Then there is the outfit. A Korean hiking club at the trailhead looks like a summit expedition: matching shell jackets, two poles each, a hat with a neck flap, a backpack with a hip belt. The trail is mostly wooden stairs. But it gets dark and cold fast at five o'clock in November, so I think the jacket makes sense.",
      },
      {
        type: 'p',
        text: "At the top, people queue for a photo with the summit stone. Thirty people in line at Gwanaksan (관악산) on a weekday morning is normal. Then out come the kimbap, the cup noodle and often a bottle of **makgeolli (막걸리)**, the milky rice wine.",
      },
      {
        type: 'p',
        text: "The famous mountains now limit visitors. Naejangsan lets only **790 people a day** onto its best section, from 19 October to 17 November, and Seoraksan's prettiest valley needs a reservation until the end of November. Without one, a ranger will turn you back.",
      },
      { type: 'emoji', name: 'fallen_leaf' },
      { type: 'h', text: 'The yellow version', icon: 'camera' },
      {
        type: 'p',
        text: "For me, Seoul's best autumn colour is the yellow of the **eunhaengnamu (은행나무)**, the ginkgo. It lines the old streets of the city centre and goes gold about a week before the maples.",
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
          '**Deoksugung doldam-gil (덕수궁 돌담길)**, the lane along the palace wall: the gold tunnel in the photo above, two minutes from City Hall station, flat, free. Best around 10 November.',
          '**Samcheong-dong (삼청동)** and the lane along Gyeongbokgung (경복궁)\'s east wall: cafés on one side, palace wall on the other, late October to early November.',
          '**Bukhansan Dulle-gil (북한산 둘레길)**, the trail round the foot of the big mountain: all the colour of the national park, none of the stairs, and it holds a few days longer than the summit.',
          '**Namsan (남산)**: the lazy one. A paved loop, a cable car, and the leaves stay until mid November.',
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
        text: 'At 11 pm in **Hongdae (홍대)** the street is still filling up. People are arriving, not leaving. In **Sinchon (신촌)** every second sign is lit, and the restaurants are not wiping tables, they are seating.',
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
          '[pyeonuijeom](https://www.google.com/search?tbm=isch&q=%ED%8E%B8%EC%9D%98%EC%A0%90%20%EC%95%BC%EA%B0%84) (편의점), convenience stores: about 55,000 nationwide at the last industry count, roughly one for every 950 people, the densest in the world. Most never lock the door.',
          '**yasik (야식)**, food after 10 pm: a word, not an exception. Delivery apps now run until 5 am, and Coupang Eats reportedly went 24 hours in Seoul and the big cities this year.',
          '[olppaemi beoseu](https://www.google.com/search?tbm=isch&q=%EC%98%AC%EB%B9%BC%EB%AF%B8%EB%B2%84%EC%8A%A4) (올빼미버스), the Owl Bus: 14 night routes for after the last train, which in Seoul leaves around midnight.',
          '**i-cha (2차)** and **sam-cha (3차)**, the second and third round: dinner is only the start, then a bar, then karaoke or a [pojangmacha](https://www.google.com/search?tbm=isch&q=%ED%8F%AC%EC%9E%A5%EB%A7%88%EC%B0%A8) (포장마차), a tent bar on the pavement.',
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
        text: "The soup is **haejangguk (해장국)**, and whole restaurants exist for the morning after. Both timetables feel normal to the people who live them.",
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
        text: "Korea stays awake at midnight because the city is built for late nights. Europe goes to bed because its laws protect the quiet. I like that in Seoul you can still eat [chimaek](https://www.google.com/search?tbm=isch&q=%EC%B9%98%EB%A7%A5) (치맥), fried chicken with beer, at 2 am.",
      },
      {
        type: 'route',
        cityId: 'seoul',
        pathId: 'hongdae-hot-places',
        text: 'Walk the Red Road busking street in Hongdae with our map. Best after 7 pm.',
      },
      {
        type: 'p',
        text: 'One practical note. Last trains in Seoul moved half an hour earlier in 2025 on Lines 1 to 8, so check the time in Naver Map before the **i-cha (2차)**, or keep taxi money aside.',
      },
    ],
  },
  {
    id: 'bugaksan-opens-after-58-years',
    title: '58 years later, the mountain behind the Blue House is open',
    description: 'The last locked trail on Bugaksan, behind Cheong Wa Dae, opened on 17 October 2026 after 58 years and nine months. What opened, and where it goes.',
    teaser: 'It is open round the clock.',
    icon: 'mountain',
    date: '2026-10-27',
    updated: '2026-12-03',
    keywords: ['KoreaTravel', 'Seoul', 'Bugaksan', 'Bukaksan', 'BlueHouse', 'CheongWaDae', 'KoreaTrends', 'Hiking'],
    body: [
      {
        type: 'p',
        text: 'On 17 October the last locked trail on **Bugaksan (북악산)** opened. The mountain stands right behind **Cheong Wa Dae (청와대)**, the Blue House, Korea\'s presidential compound. For almost six decades, most of it was off limits to ordinary walkers.',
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
        text: 'On 21 January 1968, 31 North Korean commandos tried to reach the Blue House. The raid is known as the **Kim Sin-jo (김신조)** incident, after one of the men. Afterwards the hills behind the compound were closed for security.',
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
        caption: 'A bench on Bugaksan\'s south trail, opened in photo from March 2022 (2022). The new south-west section is a different stretch.',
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
        text: "The door is **Kakao T (카카오 T)**. It runs on a Kakao account and a Korean phone number, and guides say paying works best with a Korean card. Most tourists have none of the three.",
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
        text: "Within a month it had a nickname, an honorary city job, a pile of trademark filings and over a million visitors. Its name is **bukang-i (부캉이)**.",
      },
      { type: 'space' },
      { type: 'h', icon: 'shark', text: 'Who is bukang-i (부캉이)?' },
      {
        type: 'p',
        text: 'The name is a pun on a place. The park sits at Busan\'s North Port, **Bukhang (북항)**. Say bukhang-i (북항이), "the one from Bukhang", quickly and it comes out as bukang-i (부캉이).',
      },
      {
        type: 'p',
        text: "According to Kyunghyang Weekly, the park's operator coined it and used it in its social posts. The same article looked at an online claim that the name was a plot to make North Korea sound friendly, a play on Bukhan (북한), and found no evidence for it.",
      },
      { type: 'ad', slot: 'inArticle' },
      { type: 'space' },
      { type: 'h', icon: 'thinking_face', text: 'A guess, then a correction' },
      {
        type: 'img',
        src: 'dusky-shark-noaa.jpg',
        alt: 'A small grey-brown shark held across the deck of a boat by a researcher in an orange life vest and white glove',
        caption: 'A young dusky shark held by a NOAA researcher. bukang-i (부캉이) is about 3 m long, far bigger than this one.',
        href: 'https://commons.wikimedia.org/wiki/File:Carcharhinus_obscurus_noaa.jpg',
        credit: { author: 'NOAA', license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/' },
      },
      {
        type: 'p',
        text: 'At first it was called a **mutae-sangeo (무태상어)**, a sandbar shark. On 6 October the National Institute of Fisheries Science corrected that: a female **heuk-sangeo (흑상어)**, a dusky shark, about 3 m long.',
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
        text: 'That will be out of date soon. For the current position, try the fan-made site [bukang-seu (부캉스)](https://boocance.vercel.app/), which maps sightings sent in by visitors. It is not an official tracker. Busan City\'s live broadcast from 29 September is [still on YouTube](https://youtu.be/61LTo2BjNyE).',
      },
      {
        type: 'p',
        text: "I hope bukang-i (부캉이) stays in the open sea, where nobody is watching. The crowds were fun for a while, but it's a wild shark that lost its way.",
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
        text: 'The old kind is called hanjeungmak (한증막). It is a dome of stone, heated by burning pine wood inside it.',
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
        text: 'Reports say the first record of the **hanjeungso (한증소)**, the early kiln sauna, is in the Annals of Sejong in the 15th century. It was medicine, supported by the state and run by Buddhist monks, and men and women got separate buildings from 1429.',
      },
      {
        type: 'p',
        text: "So sweating as a cure is not a new wellness trend. The state was already running it about 600 years ago.",
      },
      { type: 'space' },
      { type: 'h', icon: 'sparkles', text: 'Then came the jjimjilbang' },
      {
        type: 'p',
        text: 'Today the kiln lives inside the **jjimjilbang (찜질방)**, the Korean bathhouse that boomed in the 1990s. The hanjeungmak was folded into it, and the hot version is called a bulgama (불가마), the fire kiln.',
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
        text: 'The wildest version is the **sutgama (숯가마)**, the charcoal kiln. Makers fire a clay kiln for days to turn wood into charcoal, and the leftover heat becomes a sauna.',
      },
      {
        type: 'p',
        text: 'A 2012 newspaper report described the inside of such a kiln at 150 to 300 °C. Its advice for beginners: 30 seconds in, 30 seconds out, then a little longer each round. About 30 minutes of heat in total, spread over two hours.',
      },
      {
        type: 'p',
        text: "There's one on my map. Supsok Hanbang-raendeu (숲속한방랜드), or Forest Herbal Land, sits in the woods near Sinchon, with its own charcoal kilns. Write-ups from 2025 describe low, middle and high kilns and advise beginners to start in the middle.",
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
        text: 'The best part was outside. Next to the kilns there was a charcoal brazier, and I ate a **gungogu-ma (군고구마)**, a sweet potato roasted on it.',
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
        text: 'The classic snack-bar order is [maekbanseok gyeran](https://www.google.com/search?tbm=isch&q=%EB%A7%A5%EB%B0%98%EC%84%9D+%EA%B3%84%EB%9E%80) (맥반석 계란), eggs baked until the shells turn brown, with a cold cup of [sikhye](https://www.google.com/search?tbm=isch&q=%EC%8B%9D%ED%98%9C) (식혜), a sweet rice punch.',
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
    updated: '2026-12-22',
    keywords: ['KoreaTravel', 'Hanok', 'Bukchon', 'Ikseondong', 'Insadong', 'Seoul'],
    body: [
      {
        type: 'p',
        text: 'Ask five people for a hanok neighbourhood in Seoul and you will get five answers. The traditional house, hanok, shows up in more than one place, and each place has a different mood.',
      },
      {
        type: 'table',
        head: ['You want', 'Go to', 'Good to know'],
        rows: [
          ['The famous tiled-roof photo', 'Bukchon', 'People live there; keep quiet and respect restricted lane hours'],
          ['Cafés and small restaurants', 'Ikseon-dong', 'Best after lunch or at night; weekends are crowded'],
          ['Tea houses, crafts and gifts', 'Insadong', 'It is a busy shopping street, not just a hanok village'],
          ['To step inside furnished houses', 'Namsangol', 'Free, calm and easiest for a first visit'],
        ],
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
        text: 'Bukchon (북촌, "the north village") is the one on every postcard. Tiled roofs step down a hill between two palaces. It is beautiful, and it is also where people actually live.',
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
        text: "Ikseon-dong (익선동) is a block of small hanok from the 1920s. The same developer, Jeong Se-gwon (정세권), is credited with Bukchon's hanok as well.",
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
        text: 'Insadong (인사동) is a street of galleries, tea houses and craft shops. Honestly, it is not mostly hanok houses. But it feels old Seoul, and it is the easiest place to buy a gift.',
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
        text: "The [Namsangol Hanok Village](https://www.google.com/search?tbm=isch&q=%EB%82%A8%EC%82%B0%EA%B3%A8%ED%95%9C%EC%98%A5%EB%A7%88%EC%9D%84) (남산골한옥마을) is a garden with five old hanok. They were moved here from around Seoul, and the village opened in 1998. Nobody lives here, and entry is free.",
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
    description: 'Pansori is old Korean storytelling in song, and the crowd is meant to shout. Why young people love it now and where to see it live.',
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
        text: 'That is **pansori** (판소리), and the yelling is part of the deal. When the singer nails a line, you shout **eolssu!** (얼쑤!), which means roughly "yes, go on!". The shouts have a name, **chuimsae** (추임새).',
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
        text: 'The singer is the [sorikkun](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EC%86%8C%EB%A6%AC%EA%BE%BC) (소리꾼) and the drummer is the [gosu](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EA%B3%A0%EC%88%98) (고수). The drummer is no sidekick. He shouts back too.',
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
        text: 'A band called [Leenalchi](https://www.google.com/search?tbm=isch&q=%EC%9D%B4%EB%82%A0%EC%B9%98%20%EB%B0%B4%EB%93%9C) (이날치) took a scene from the epic [Sugungga](https://www.google.com/search?tbm=isch&q=%ED%8C%90%EC%86%8C%EB%A6%AC%20%EC%88%98%EA%B6%81%EA%B0%80) (수궁가), the one about a tiger, and put a dance beat under it. The song is [beom naeryeoonda](https://youtu.be/SmTRaSg2fTQ) (범 내려온다), "the tiger comes down". The link is the stage video with a dance company that took off.',
      },
      {
        type: 'p',
        text: 'Suddenly everyone was quoting it. There was even a meme, **il-il beom** (1일 1범), "one tiger a day", like a daily vitamin.',
      },
      {
        type: 'p',
        text: "Reports say the tourism board videos using it were watched hundreds of millions of times across platforms. That's a lot for a song about a tiger, from a very old epic.",
      },
      { type: 'space' },
      { type: 'h', icon: 'microphone', text: 'Song So-hee, the plot twist' },
      {
        type: 'p',
        text: 'One small detail first. [Song So-hee](https://www.google.com/search?tbm=isch&q=%EC%86%A1%EC%86%8C%ED%9D%AC) (송소희) is a folk singer, **Gyeonggi minyo** (경기민요), not a pansori singer. They are two kinds of traditional Korean singing, like cousins.',
      },
      {
        type: 'p',
        text: 'She was the child star everyone called **gugak-sonyeo** (국악소녀), "the traditional music girl". She grew up. Reports say she now plays big festival stages and writes rock songs that keep her folk voice.',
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
          '[Hamba Kahle](https://youtu.be/YENUe7tTa9k) (함바칼레): the title song of her EP Re:5, which she performed at a big indoor festival this year.',
          '[seolhwa](https://youtu.be/2Cvdk4DzjI0) (설화): her fresh take on the folk song Miryang Arirang, from 2019.',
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
          '**The memes made it safe.** Someone called it **Joseon-ui hipseuteo** (조선의 힙스터), the "Joseon hipster". Once it is a joke, it is allowed to be cool.',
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
          'The [Gungnip Gugagwon](https://www.google.com/search?tbm=isch&q=%EA%B5%AD%EB%A6%BD%EA%B5%AD%EC%95%85%EC%9B%90) (국립국악원, National Gugak Center) in Seoul puts on traditional shows. A news report says foreigners were about a third of the audience at its Saturday shows in July, so you will not be the only one.',
          'One travel guide says state-run theatres close online booking at 6 pm the day before. We could not confirm it, so check the official site.',
          'Bring your **eolssu** (얼쑤). If the show invites you to shout, shout.',
        ],
      },
      { type: 'space' },
      {
        type: 'p',
        text: "Start with the tiger song, then go hear the drum live.",
      },
      {
        type: 'p',
        text: "If you hummed **beom naeryeoonda** (범 내려온다) while reading this, tell me on the Contact page.",
      },
    ],
  },
  {
    id: 'palace-dates-and-museum-shops',
    title: 'The hottest date spot in Seoul is 600 years old',
    description: 'Young Koreans are swapping trendy cafés for palaces and museums: palace staycations, cute museum goods and a royal tea room you win by lottery.',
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
        text: "More and more Koreans in their 20s and 30s pick the palace. The word going around is [gungkangseu](https://www.google.com/search?tbm=isch&q=%EA%B6%81%EC%BA%89%EC%8A%A4) (궁캉스): palace (궁) plus vacance (바캉스, as in holiday).",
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
          '**Quiet.** After a month of queueing for beoteo-tteok (버터떡), a palace courtyard feels like a deep breath.',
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
      { type: 'h', icon: 'teddy_bear', text: 'myut-jeu (뮷즈): souvenirs with a story' },
      {
        type: 'p',
        text: '[myut-jeu](https://www.google.com/search?tbm=isch&q=%EB%AE%B7%EC%A6%88) (뮷즈) is the National Museum of Korea\'s goods line, a mash-up of museum and goods: things shaped like the museum\'s treasures.',
      },
      {
        type: 'img',
        src: 'pensive-bodhisattva.jpg',
        alt: 'The gilt-bronze Pensive Bodhisattva, a slim seated figure with one leg crossed and a hand raised to the cheek',
        caption: 'A banga-sayusang (반가사유상, the Pensive Bodhisattva) from the museum, the kind of treasure the miniatures copy.',
        href: 'https://commons.wikimedia.org/wiki/File:Pensive_Bodhisattva_01.jpg',
        credit: { author: 'National Museum of Korea (국립중앙박물관)', license: 'KOGL Type 1', licenseUrl: 'https://www.kogl.or.kr/info/licenseType1.do' },
      },
      {
        type: 'p',
        text: 'The star is a tiny [banga-sayusang](https://www.google.com/search?tbm=isch&q=%EB%B0%98%EA%B0%80%EC%82%AC%EC%9C%A0%EC%83%81%20%EB%AF%B8%EB%8B%88%EC%96%B4%EC%B2%98) (반가사유상) figure. More than 60,000 have sold in total, and it kept selling out after **BTS\'s RM** was reported to own one.',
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
        text: 'The hardest ticket might be [Gyeongbokgung Saenggwabang](https://www.google.com/search?tbm=isch&q=%EA%B2%BD%EB%B3%B5%EA%B6%81%20%EC%83%9D%EA%B3%BC%EB%B0%A9) (경복궁 생과방), a seasonal royal tea room where you eat the kind of sweets served at court.',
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
          'Check the saenggwabang (생과방) dates on Ticketlink before you fly, and enter the lottery early.',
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
    description: 'Copying books by hand, decorating diaries, writing real letters: the analog hobbies Korea cannot stop talking about, and how to try them on a trip.',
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
        text: "This is [pilsa](https://www.google.com/search?tbm=isch&q=%ED%95%84%EC%82%AC) (필사), which simply means \"copying by hand\".",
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
        text: "It's a little funny that people then photograph their notebooks for Instagram. There's even a hashtag, #pilsa-stagram (필사스타그램). I still like it.",
      },
      { type: 'space' },
      { type: 'h', icon: 'ribbon', text: 'dakku (다꾸) and sinkku (신꾸): decorate everything' },
      {
        type: 'p',
        text: '[dakku](https://www.google.com/search?tbm=isch&q=%EB%8B%A4%EA%BE%B8) (다꾸) is short for daieori kkumigi (다이어리 꾸미기), decorating your diary. Stickers, washi tape, tiny clippings, a page that ends up looking like a collage.',
      },
      {
        type: 'p',
        text: 'Then the habit escaped the notebook. Korean news calls it [byeol-dakku](https://www.google.com/search?tbm=isch&q=%EB%B3%84%EB%8B%A4%EA%BE%B8) (별다꾸), "decorating everything": phones, tumblers, bags, and shoes.',
      },
      {
        type: 'p',
        text: "Shoes even have their own word, [sinkku](https://www.google.com/search?tbm=isch&q=%EC%8B%A0%EA%BE%B8) (신꾸), from sinbal kkumigi (신발 꾸미기). Earlier this year jelly shoes brought it back in a big way, with charms and pins in every hole. One fashion app reported jelly-shoe sales up more than forty times over a year, and Dongdaemun market became the place to decorate them on the spot.",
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
        text: "This is my favourite part. The [sonpyeonji](https://www.google.com/search?tbm=isch&q=%EC%86%90%ED%8E%B8%EC%A7%80) (손편지), the handwritten letter, is having a quiet comeback.",
      },
      {
        type: 'p',
        text: 'Korea has "slow mailboxes", [neurin ucheton](https://www.google.com/search?tbm=isch&q=%EB%8A%90%EB%A6%B0%20%EC%9A%B0%EC%B2%B4%ED%86%B5) (느린 우체통). You write a letter to yourself or someone you love, and it arrives up to a year later. A Seoul news report from January says the experience at the letter museum in Dobong (편지문학관, pyeonji-munhakgwan) is popular.',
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
          { icon: 'cookie', text: '[dujjonku](https://www.google.com/search?tbm=isch&q=%EB%91%90%EC%AB%80%EC%BF%A0) (두쫀쿠), the Dubai chewy cookie that started the run.' },
          { icon: 'butter', text: '[beoteo-tteok](https://www.google.com/search?tbm=isch&q=%EC%83%81%ED%95%98%EC%9D%B4%20%EB%B2%84%ED%84%B0%EB%96%A1) (버터떡), the "Shanghai butter rice cake": chewy inside, crisp at the edges.' },
          { icon: 'baguette_bread', text: '[choco baguette](https://www.google.com/search?tbm=isch&q=%EC%B4%88%EC%BD%94%EB%B0%94%EA%B2%8C%ED%8A%B8) (초코바게트), a baguette with a deep, dark chocolate flavour.' },
          { icon: 'mango', text: '**Yangzhi Ganlu** (양쯔깐루), the Hong Kong style mango dessert with sago.' },
        ],
      },
      {
        type: 'img',
        src: 'mango-pomelo-sago.jpg',
        alt: 'A square bowl of mango pomelo sago: yellow mango pieces, pomelo and tiny sago pearls in a creamy mango base',
        caption: 'Mango pomelo sago, the Hong Kong dessert behind Yangzhi Ganlu (양쯔깐루).',
        href: 'https://commons.wikimedia.org/wiki/File:MangoPomeloSago_1.jpg',
        credit: { author: 'Thomas.Lu', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
      },
      {
        type: 'p',
        text: 'Notice something? Every one of them is easy to photograph and easy to queue for. I do not think that is an accident.',
      },
      {
        type: 'p',
        text: "And the cycle is fast. Yakgwa, tanghulu, Dubai chocolate, dujjonku (두쫀쿠), now butter rice cake: a dessert craze in Korea can be over in a few months. Earlier this year, the hottest ones in Seongsu had weekend waits of several hours. By the time you read this, the line may have moved on to something else.",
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
          '[Yeonmujang-gil](https://www.google.com/search?tbm=isch&q=%EC%84%B1%EC%88%98%20%EC%97%B0%EB%AC%B4%EC%9E%A5%EA%B8%B8) (연무장길) in Seongsu. The main street of the old warehouse district, lined with pop-up spaces, bakeries and brunch spots. Weekends are the busiest, and some pop-ups hand out queue tickets or want a reservation on the day.',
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

/**
 * Posts that share the most specific hashtags with this one (a tag on few posts counts more than #KoreaTravel),
 * closest in date on a tie. Leaves out the post itself and its newer/older neighbours, which the post already links.
 * Shown under a post instead of the whole archive: the full list repeated on every post made 3/4 of each blog page
 * the same text (AdSense "low value content", 2026-12-13).
 */
export function relatedPosts(id: string, count = 5) {
  const post = findPost(id)
  if (!post) return []
  const { newer, older } = neighbours(id)
  const skip = new Set([id, newer?.id, older?.id])
  const uses = new Map<string, number>()
  for (const p of posts) for (const k of p.keywords) uses.set(k.toLowerCase(), (uses.get(k.toLowerCase()) ?? 0) + 1)
  const mine = new Set(post.keywords.map((k) => k.toLowerCase()))
  const day = (d: string) => Date.parse(d) / 86400000
  return posts
    .filter((p) => !skip.has(p.id))
    .map((p) => ({
      p,
      score: p.keywords.reduce((s, k) => (mine.has(k.toLowerCase()) ? s + 1 / (uses.get(k.toLowerCase()) ?? 1) : s), 0),
      gap: Math.abs(day(p.date) - day(post.date)),
    }))
    .sort((a, b) => b.score - a.score || a.gap - b.gap)
    .slice(0, count)
    .map((r) => r.p)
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
