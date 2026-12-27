// "This week in Korea": the weekly events page (/this-week/), the card on the home page and the
// calendar button on each city card. Updated by hand every week, see .claude/skills/thisweek/SKILL.md.
// Text uses RichText markup (**highlight**, {red:...}, [label](https://...)); no years, no restaurants.

export type WeekEvent = {
  id: string // lowercase-hyphen, unique on the page
  ends: string // YYYY-MM-DD, the last day a visitor can still go (inclusive). After it the card disappears by itself.
  title: string
  city: string // pill on the card: Seoul, Busan, Jeju, ...
  cityId?: string // city card on the home page that shows this event (id in travel.ts); none = only on /this-week/
  when: string // day and time, e.g. "Sat 7 Nov · 19:00 to 20:00"
  where: string // venue, one short line
  price: string // "Free", "₩30,000", ...
  text: string // one or two short sentences: what the event is
  todo: string[] // "What you do": 2 to 4 short, concrete things a visitor does there, from sourced facts only
  tip?: string // 🚇 getting there: stations (bold) only, no car advice
  href?: { label: string; url: string } // one official link, https only
  routes?: { cityId: string; pathId: string; text: string }[] // walking route pages on this site
  posts?: { id: string; text: string }[] // blog posts on this site about the same topic (id in blog.ts)
  photoQuery?: string // Google Images search words for the "See photos" link, in Korean (finds the real event); default title + city
}

export type Week = {
  range: string // "Nov 3rd(Tue) ~ 8th(Sun)"; across a month end "Nov 30th(Mon) ~ Dec 6th(Sun)"
  ends: string // YYYY-MM-DD, the week's Sunday. After it the heading goes and its still-running events move to "All through".
  events: WeekEvent[]
}

export type ThisWeek = {
  updated: string // YYYY-MM-DD, the day the page was last refreshed (shown as Updated, and the sitemap lastmod)
  headline?: string // optional: id of the event the home-page card names while it is still on. Normally omitted: the first event still running is named.
  weeks: Week[] // this week first, then next week
  ongoing: WeekEvent[] // runs through both weeks
  comingUp: { when: string; ends: string; text: string; cityId?: string }[] // dated heads-ups just after the period; no cityId = nationwide, shown for every city; `ends` = last day to show it
}

export const thisWeek: ThisWeek = {
  updated: '2026-12-27',
  weeks: [
    {
      range: 'Dec 28th(Mon) ~ Jan 3rd(Sun)',
      ends: '2027-01-03',
      events: [
        {
          id: 'lotte-world-tower-countdown',
          photoQuery: '롯데월드타워 카운트다운 불꽃',
          ends: '2026-12-31',
          title: 'Lotte World Tower New Year fireworks',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Thu 31 Dec · from 23:54, about 16 minutes',
          where: 'Lotte World Tower and Seokchon Lake, Jamsil',
          price: 'Free to watch from outside',
          text: "Korea's tallest building counts down to the New Year and fires **fireworks** from six of its floors, with lasers and light shows on the tower.",
          todo: [
            'A year-end firework show over the east lake of Seokchon Lake, then a 60-second countdown.',
            'At midnight the main show: 28,000 shells from the tower, lasers and a media facade.',
            '{red:The tower complex closes from 22:00} and parts of the east lake are fenced off, so find a spot early.',
            'Or watch the live stream on the Lotte World Mall YouTube channel from 23:00.',
          ],
          tip: '🚇 **Jamsil Station** (lines 2 and 8).',
          routes: [{ cityId: 'seoul', pathId: 'cherry-blossom-walk', text: 'Seokchon Lake walk, right beside the tower' }],
        },
        {
          id: 'gwangalli-new-year-countdown',
          photoQuery: '광안리 카운트다운 드론쇼 새해',
          ends: '2026-12-31',
          title: 'New Year countdown on Gwangalli Beach',
          city: 'Busan',
          cityId: 'busan',
          when: 'Thu 31 Dec · 22:00 to 00:10; drone show at 23:50',
          where: 'Gwangalli Beach',
          price: 'Free',
          text: "Busan's big **New Year's Eve party** on the beach, ending with the drone show counting down to midnight.",
          todo: [
            'Join the stage show and the countdown on the beach from 22:00.',
            'At 23:50 about 3,000 drones and a laser show count down to the New Year, the year of the red sheep: one show only, not the usual two.',
            '{red:The drones are cancelled in rain or strong wind.}',
          ],
          tip: '🚇 **Gwangan Station** (line 2).',
          href: { label: 'Busan city page ↗', url: 'https://www.busan.go.kr/eng/bsevents/1766345' },
          routes: [{ cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Gwangalli night walk and Busan highlights' }],
          posts: [{ id: '2026-11-25-2027', text: "Korea's first sunrise of the year: what it means and where to watch it" }],
        },
        {
          id: 'seoul-new-years-eve',
          photoQuery: '보신각 제야의 종 타종',
          ends: '2026-12-31',
          title: "New Year's Eve: Bosingak bell and Gwanghwamun countdown",
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Thu 31 Dec · Bosingak 23:15 to 00:25; Gwanghwamun from 22:00 or 22:45 (sources differ) to 00:30',
          where: 'Bosingak, Jongno, and the north stage of Gwanghwamun Square',
          price: 'Free',
          text: "Seoul rings in the New Year at the **Bosingak bell**, struck 33 times at midnight, and with a **countdown concert** in Gwanghwamun Square, a short walk apart.",
          todo: [
            'At Bosingak: a pre-show, then 16 people strike the bell 33 times while a red-sheep media facade plays on the pavilion.',
            'At Gwanghwamun: shows before midnight, the countdown, then the band QWER plays the first stage of the year.',
            'The Gwanghwamun Christmas market stays open to 00:30 that night.',
          ],
          tip: '🚇 Trains are planned to skip **Jonggak Station** that night: use **Jongno 3-ga** or **Gwanghwamun Station**.',
          href: { label: 'Seoul festival page (Korean) ↗', url: 'https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=389' },
          routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces, starting at Gwanghwamun' }],
          posts: [{ id: '2026-11-27-1652', text: "Bosingak bell on New Year's Eve in Seoul: when to arrive" }],
        },
        {
          id: 'seoul-light-ddp',
          photoQuery: '서울라이트 DDP 겨울',
          ends: '2026-12-31',
          title: 'Seoul Light DDP',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Until Thu 31 Dec · 18:00 to 22:00; New Year show 23:00 to 01:00',
          where: 'Dongdaemun Design Plaza (DDP)',
          price: 'Free',
          text: 'Media art plays over the curved silver walls of **Dongdaemun Design Plaza**, the winter edition of Seoul Light.',
          todo: [
            'Watch the media art on the curved walls after dark.',
            'On 31 Dec, 23:00 to 01:00: a DJ show, live bands, the countdown and fireworks.',
            'From 1 to 31 Jan a smaller light show follows on the same walls.',
          ],
          tip: '🚇 **Dongdaemun History & Culture Park Station** (lines 2, 4 and 5).',
          href: { label: 'Seoul city page (Korean) ↗', url: 'https://news.seoul.go.kr/culture/archives/535603' },
          routes: [{ cityId: 'seoul', pathId: 'naksan-cheonggyecheon', text: 'Naksan sunset walk, past the Dongdaemun gate' }],
          posts: [{ id: '2026-11-26-1750', text: "Christmas in Korea is a couples' holiday: where Seoul lights up for it" }],
        },
        {
          id: 'seongsan-sunrise-festival',
          photoQuery: '성산일출축제 성산일출봉 해돋이',
          ends: '2027-01-01',
          title: 'Seongsan Sunrise Festival',
          city: 'Jeju',
          cityId: 'jeju',
          when: 'Thu 31 Dec from 13:00 to Fri 1 Jan 09:30',
          where: 'Seongsan Ilchulbong (Sunrise Peak)',
          price: 'Free',
          text: "Jeju's New Year festival at the foot of **Seongsan Ilchulbong**, the crater peak named for the sunrise.",
          todo: [
            'Evening shows on 31 Dec, the countdown from 23:40, then fireworks and a laser show at midnight.',
            'On 1 Jan the peak opens for a dawn climb, 06:10 to 08:10: {red:only 600 people, booked online from Tue 22 Dec, 13:00}.',
            'Without a place, watch the sunrise from Gwangchigi Beach below the peak.',
            'Free rice-cake soup (tteokguk) from 08:00.',
          ],
          tip: '🚌 Buses run to Seongsan from Jeju Bus Terminal.',
          href: { label: 'Festival site (Korean) ↗', url: 'https://www.sunrisefestival.kr/' },
          routes: [{ cityId: 'jeju', pathId: 'jeju-olle-trail-1-udo', text: 'Jeju Olle 1: Seongsan and Udo' }],
          posts: [{ id: '2026-11-25-2027', text: "Korea's first sunrise of the year: what it means and where to watch it" }],
        },
        {
          id: 'gangneung-new-year',
          photoQuery: '주문진 도깨비 불꽃축제 해맞이',
          ends: '2027-01-01',
          title: 'New Year in Gangneung',
          city: 'Gangwon-do',
          cityId: 'gangwon-do',
          when: 'Thu 31 Dec 21:00 to Fri 1 Jan 00:30, then 07:00 to 08:00 for the sunrise',
          where: 'Jumunjin breakwater, Gyeongpo Beach and Jeongdongjin',
          price: 'Free',
          text: 'Gangneung sees in the New Year on three beaches, with **fireworks** at Jumunjin and the first sunrise over the East Sea.',
          todo: [
            'At the Jumunjin "Goblin" breakwater: a drone and light show after the midnight countdown, then about 20 minutes of fireworks.',
            'At Jeongdongjin the giant sandglass is turned at midnight.',
            'Watch the first sunrise of the year at 07:40 from Gyeongpo Beach or Jeongdongjin.',
          ],
          tip: '🚆 KTX to **Gangneung Station**; Jeongdongjin has its own station on the coast line.',
          href: { label: 'Gangneung festival page (Korean) ↗', url: 'https://visitgangneung.net/pub/gnfestival/' },
          routes: [{ cityId: 'gangwon-do', pathId: 'gangneung', text: 'Gangneung highlights: Jumunjin, Gyeongpo and Jeongdongjin' }],
          posts: [{ id: '2026-11-25-2027', text: "Korea's first sunrise of the year: what it means and where to watch it" }],
        },
        {
          id: 'yongdusan-new-year-bell',
          photoQuery: '용두산공원 시민의 종 타종 새해',
          ends: '2026-12-31',
          title: 'New Year bell on Yongdusan, Busan',
          city: 'Busan',
          cityId: 'busan',
          when: 'Thu 31 Dec 20:00 to Fri 1 Jan 00:30',
          where: 'Yongdusan Park, Nampo-dong',
          price: 'Free',
          text: "Busan rings its **citizens' bell** at midnight in the park under Busan Tower, with fireworks over the old town.",
          todo: [
            'A year-end concert and photo zones from 20:00.',
            'From 23:55: the countdown, the bell ringing and fireworks.',
            'Walk down to Gwangbok-ro afterwards for the Christmas tree lights.',
          ],
          tip: '🚇 **Nampo Station** (line 1), then the escalators up to the park.',
          href: { label: 'Organiser page (Korean) ↗', url: 'https://festivalbusan.com/busanbell/' },
          routes: [{ cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Nampo-dong, Yongdusan Park and Busan highlights' }],
        },
        {
          id: 'jeonju-new-years-eve',
          photoQuery: '전주제야축제 노송광장',
          ends: '2026-12-31',
          title: "Jeonju New Year's Eve Festival",
          city: 'Jeonju',
          cityId: 'gyeongju-jeonju',
          when: 'Thu 31 Dec 21:00 to Fri 1 Jan 00:10',
          where: 'Nosong Square, in front of Jeonju City Hall',
          price: 'Free',
          text: 'Jeonju counts down to the New Year with **traditional drumming** and a light show on the City Hall building.',
          todo: [
            'Watch traditional percussion and gugak (Korean music) on the stage.',
            'See the media facade on City Hall, then the countdown and fireworks.',
            'Craft stalls, food trucks and a warming shelter around the square.',
          ],
          href: { label: 'Jeonju city page (Korean) ↗', url: 'https://www.jeonju.go.kr/planweb/board/view.9is?&contentUid=ff8080818990c349018b041a87453954&boardUid=ff8080818b5bc5cf018b6588a3d91e94&page=1&subPath=&type=&dataUid=9be517a8a23544f101a2585b8a6d16a3' },
          routes: [{ cityId: 'gyeongju-jeonju', pathId: 'jeonju', text: 'Jeonju Hanok Village walk' }],
        },
        {
          id: 'gwanghwamun-new-year-play',
          photoQuery: '광화문광장 새해 복놀이 단심줄놀이 한복',
          ends: '2027-01-03',
          title: 'New Year play and hanbok runway, Gwanghwamun',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Sat 2 and Sun 3 Jan · 14:00',
          where: 'Lawn of Gwanghwamun Square',
          price: 'Free to watch',
          text: 'Two New Year afternoons on the square: a **traditional drumming and ribbon dance** for good luck, then a **hanbok fashion show** with ordinary people as the models.',
          todo: [
            'Sat 2 Jan: watch the drummers, then take a coloured ribbon and help wind it round the pole. No sign-up.',
            'Sun 3 Jan: watch visitors and locals walk the runway in their own hanbok. {red:Sign-up for the runway is closed.}',
          ],
          tip: '🚇 **Gwanghwamun Station** (line 5).',
          href: { label: 'Seoul city page (Korean) ↗', url: 'https://mediahub.seoul.go.kr/archives/2020385' },
          routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces, starting at Gwanghwamun' }],
        },
        {
          id: 'hangang-sledding',
          photoQuery: '뚝섬 눈썰매장',
          ends: '2027-02-14',
          title: 'Han River sledding hills',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'From Thu 31 Dec · until 14 Feb; 09:00 to 17:00, Ttukseom to 20:00 on 1 to 3 Jan',
          where: 'Ttukseom and Yeouido Hangang Parks',
          price: '₩6,000 at any age; under 36 months free, but no sledding',
          text: 'Two **snow sledding hills** open by the Han River, the big winter outing for Seoul families.',
          todo: [
            'Ride the 80 m slope at Ttukseom, or the 30 m one for small children; Yeouido has a 90 m slope.',
            '{red:The opening was moved twice, to 31 Dec, because it is too warm to make snow}, and it can move again.',
            '{red:The slopes close for grooming for about an hour around midday.}',
          ],
          tip: '🚇 **Jayang Station** (line 7) for Ttukseom, **Yeouinaru Station** (line 5) for Yeouido.',
          routes: [{ cityId: 'seoul', pathId: 'seoul-with-kids', text: 'Seoul with kids: Ttukseom Hangang Park' }],
        },
        {
          id: 'lotte-christmas-market',
          photoQuery: '롯데타운 크리스마스마켓 잠실',
          ends: '2027-01-03',
          title: 'Lotte Town Christmas Market',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Daily until 3 Jan',
          where: 'World Park lawn by Lotte World Tower, Jamsil',
          price: 'Free with a booking; a paid Fast Pass skips the queue',
          text: 'An outdoor Christmas market dressed as a **19th-century English winter street**, with red brick, arched windows and carols.',
          todo: [
            'See the Christmas trees, the carousel and a 17 m Victorian clock tower.',
            'Browse stalls of English and international Christmas goods; eat fish and chips or rotisserie chicken.',
            'Then walk **Seokchon Lake** next door: a tunnel of lights over the lake path, 17:30 to 22:30, until 28 Feb.',
            'Book first: December tickets are on sale since 20 Nov. With the free ticket you still queue on site; the paid Fast Pass goes straight in.',
          ],
          tip: '🚇 **Jamsil Station** (lines 2 and 8).',
          href: { label: 'Official page (Korean) ↗', url: 'https://www.lotteshopping.com/contents/christmas-market' },
          routes: [{ cityId: 'seoul', pathId: 'cherry-blossom-walk', text: 'Seokchon Lake walk, right beside it' }],
          posts: [
            { id: '2026-11-13-1755', text: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without' },
            { id: '2026-11-07-0709', text: "It's Finally Here!!! Shinsegae Christmas Media Facade 2026" },
          ],
        },
        {
          id: 'curtain-call-garden',
          photoQuery: '세종문화회관 커튼콜 가든 크리스마스',
          ends: '2027-01-03',
          title: 'Curtain Call Garden Christmas market',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Daily until 3 Jan · 11:00 to 21:00',
          where: 'Art Garden at the Sejong Center, Gwanghwamun',
          price: 'Free',
          text: 'A small **Christmas market** in the garden of the Sejong Center, beside Gwanghwamun Square.',
          todo: [
            'Browse about 25 stalls of crafts, knitwear and jewellery.',
            'Warm up with fish bread, hotteok and mulled wine.',
            'Take a photo with the big Santa.',
          ],
          tip: '🚇 **Gwanghwamun Station** (line 5).',
          href: { label: 'Sejong Center page (Korean) ↗', url: 'https://www.sejongpac.or.kr/portal/bbs/B0000057/view.do?nttId=50251&bbsId=B0000057&menuNo=200502' },
          routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces, starting at Gwanghwamun' }],
          posts: [
            { id: '2026-11-13-1755', text: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without' },
            { id: '2026-11-11-0011', text: 'Bungeoppang season: Korean fish bread, from ₩1,000 to Dubai pistachio' },
          ],
        },
        {
          id: 'sac-christmas',
          photoQuery: '예술의전당 크리스마스 소동 트리',
          ends: '2026-12-31',
          title: 'Christmas at the Seoul Arts Center',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Until 31 Dec · lights on until 23:00',
          where: 'Music Plaza and Art Plaza, Seoul Arts Center',
          price: 'Free',
          text: 'Christmas trees and lights fill the plazas of the **Seoul Arts Center**, with a tree hung on the front of the Opera House.',
          todo: [
            'See the Opera House tree and take photos in the gift-box photo spot.',
            "Write a New Year wish for Santa's wish box, 13:00 to 19:00.",
            '{red:Closed on Mon 28 Dec.}',
          ],
          tip: '🚇 **Nambu Bus Terminal Station** (line 3).',
          href: { label: 'Seoul Arts Center page (Korean) ↗', url: 'https://www.sac.or.kr/site/main/board/pressrelease/319678' },
        },
        {
          id: 'the-hyundai-christmas-village',
          photoQuery: '더현대 서울 크리스마스 2026 뉴욕',
          ends: '2026-12-31',
          title: 'The Hyundai Seoul Christmas Village',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Daily until 31 Dec',
          where: 'The Hyundai Seoul, 5th floor, Yeouido',
          price: 'Free, booking needed',
          text: 'A **1980s New York street** built inside the department store: red-brick buildings, yellow taxis, a news stand and a chimney that puffs steam.',
          todo: [
            'Walk the street and the shops inside the red-brick buildings.',
            '{red:Very hard to get in.} The first online booking round is full; without one, join the QR waiting list on floors 2 to 4.',
            'Last year walk-ins waited three to four hours, so go only with time to spare.',
          ],
          tip: '🚇 **Yeouido Station** (lines 5 and 9).',
          posts: [{ id: '2026-11-13-1755', text: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without' }],
        },
        {
          id: 'unjeong-light-garden',
          photoQuery: '운정호수공원 빛정원',
          ends: '2026-12-31',
          title: 'Unjeong Lake Park light garden',
          city: 'Gyeonggi-do',
          cityId: 'gyeonggi-do',
          when: 'Every evening until 31 Dec · from dusk to 22:00',
          where: 'Unjeong Lake Park, Paju',
          price: 'Free',
          text: 'A lake park decorated with lights for the whole festival period.',
          todo: [
            'Walk around the lake after dark, when the light garden is lit with the street lamps.',
            'The fireworks show was on opening night, 31 Oct, so expect lights, not fireworks.',
          ],
        },
      ],
    },
    {
      range: 'Jan 4th(Mon) ~ 10th(Sun)',
      ends: '2027-01-10',
      events: [
        {
          id: 'pyeongchang-trout-festival',
          photoQuery: '평창송어축제 얼음낚시',
          ends: '2027-02-09',
          title: 'Pyeongchang Trout Festival',
          city: 'Gangwon-do',
          cityId: 'gangwon-do',
          when: 'From Fri 8 Jan · until 9 Feb; 09:00 to 17:00, last day to 14:00',
          where: 'Odaecheon stream, Jinbu, Pyeongchang',
          price: 'Paid; ice fishing was ₩25,000 last season',
          text: 'A whole festival on a frozen river: **ice fishing** for trout, sledding, and catching fish with your bare hands.',
          todo: [
            'Fish through your own hole in the ice, or in a small tent out of the wind.',
            'Have your trout sliced raw or grilled at the food village.',
            'Ride the snow sleds and the ice bikes.',
            '{red:The opening was moved from 1 to 8 Jan because the ice was too thin}, and it can move again: check the festival site first.',
          ],
          tip: '🚆 KTX to **Jinbu (Odaesan) Station**, then about ten minutes by taxi.',
          href: { label: 'Festival site ↗', url: 'https://festival700.or.kr/' },
          routes: [{ cityId: 'gangwon-do', pathId: 'winter-trekking', text: 'Gangwon snow walks: the fir forest is near Jinbu too' }],
          posts: [{ id: '2026-12-10-1733', text: 'Ice fishing in Korea: the Pyeongchang Trout Festival in January, by KTX from Seoul' }],
        },
        {
          id: 'gwanghwamun-winter-stage',
          photoQuery: '광화문광장 겨울 버스킹 전통놀이 제기차기',
          ends: '2027-01-10',
          title: 'Winter Stage and old Korean games, Gwanghwamun',
          city: 'Seoul',
          cityId: 'seoul',
          when: 'Games Mon to Fri 14:30 to 16:00, weekend 10:30 to 12:00 · Winter Stage Sat 9 and Sun 10 Jan',
          where: 'Gwanghwamun Square',
          price: 'Free to watch; the games need a sign-up',
          text: 'The last week of the Gwanghwamun winter festival, with **street musicians** at the weekend and **jegichagi**, the Korean shuttlecock-kicking game.',
          todo: [
            'Hear Seoul street musicians at the Winter Stage on 9 and 10 Jan.',
            'Try jegichagi and skipping rope; sign up on the festival site by 9 Jan.',
            '{red:The Christmas market and the light sculptures on the square end on Sun 10 Jan.}',
          ],
          tip: '🚇 **Gwanghwamun Station** (line 5).',
          href: { label: 'Seoul city page (Korean) ↗', url: 'https://mediahub.seoul.go.kr/archives/2020385' },
          routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces, starting at Gwanghwamun' }],
        },
      ],
    },
  ],
  ongoing: [
    {
      id: 'seoul-lantern-festival',
      photoQuery: '서울빛초롱축제 청계천 겨울',
      ends: '2027-01-31',
      title: 'Seoul Lantern Festival',
      city: 'Seoul',
      cityId: 'seoul',
      when: 'Daily · 18:00 to 23:00, until 31 Jan',
      where: 'Cheonggyecheon stream, Cheonggye Plaza to Samil Bridge',
      price: 'Free',
      text: 'The Cheonggyecheon stream fills with **light sculptures**, from paper lanterns to media art, in four zones along the water.',
      todo: [
        'Start at Cheonggye Plaza and walk down the stream to Samil Bridge, through all four light zones.',
        'See lanterns made of Korean paper (hanji, 한지) next to new media-art light pieces.',
        'Then cross to Gwanghwamun Square for its Christmas market and the light show on the palace gate.',
      ],
      tip: '🚇 **Gwanghwamun Station** (line 5) or **City Hall Station** (lines 1 and 2).',
      href: { label: 'Official site ↗', url: 'https://www.stolantern.com/' },
      routes: [{ cityId: 'seoul', pathId: 'naksan-cheonggyecheon', text: 'Naksan sunset walk, ending on the lit Cheonggyecheon' }],
      posts: [{ id: '2026-11-26-1750', text: "Christmas in Korea is a couples' holiday: where Seoul lights up for it" }],
    },
    {
      id: 'gwanghwamun-market',
      photoQuery: '광화문마켓 서울라이트 광화문 겨울',
      ends: '2027-01-10',
      title: 'Gwanghwamun Christmas Market and Seoul Light',
      city: 'Seoul',
      cityId: 'seoul',
      when: 'Every evening until 10 Jan · market 17:30 to 22:00, Fri and Sat to 22:30, Thu 31 Dec to 00:30',
      where: 'Gwanghwamun Square and Sejongno Park',
      price: 'Free',
      text: 'A **Christmas market** fills Gwanghwamun Square, and **Seoul Light** plays media art on Gwanghwamun Gate at the north end of the square.',
      todo: [
        'The light show on the gate runs 17:30 to 21:30, Fri and Sat to 22:00, {red:until 3 Jan only}.',
        'Browse the stalls of handmade crafts, Christmas decorations and winter street food.',
        'Walk to the north end of the square to watch the light show on the palace gate.',
        'The lantern festival starts at Cheonggye Plaza, just past the south end: do both in one evening.',
      ],
      tip: '🚇 **Gwanghwamun Station** (line 5).',
      href: { label: 'Seoul Winter Festa (Korean) ↗', url: 'https://www.winterfestival.co.kr/' },
      routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces, starting at Gwanghwamun' }],
      posts: [
        { id: '2026-11-13-1755', text: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without' },
        { id: '2026-11-26-1750', text: "Christmas in Korea is a couples' holiday: where Seoul lights up for it" },
      ],
    },
    {
      id: 'seoul-plaza-ice-rink',
      photoQuery: '서울광장 스케이트장',
      ends: '2027-02-09',
      title: 'Seoul Plaza ice rink',
      city: 'Seoul',
      cityId: 'seoul',
      when: 'Daily until 9 Feb · 10:00 to 21:30, Fri and Sat to 00:30',
      where: 'Seoul Plaza, in front of City Hall',
      price: '₩1,000 with skates, helmet and knee pads',
      text: 'The square in front of City Hall turns into an outdoor **ice rink**, this year called Seoul On Ice.',
      todo: [
        'Skate under the lights, with City Hall and Deoksugung around you.',
        'Skates, a helmet and knee pads are included in the ₩1,000.',
        'On Thu 31 Dec it stays open until 01:00.',
      ],
      tip: '🚇 **City Hall Station** (lines 1 and 2).',
      href: { label: 'Seoul city page (Korean) ↗', url: 'https://mediahub.seoul.go.kr/archives/2020215' },
      routes: [{ cityId: 'seoul', pathId: 'seoul-palaces', text: 'Royal Palaces: Deoksugung is across the road' }],
      posts: [{ id: '2026-12-11-1729', text: 'Ice skating in Seoul: the Seoul Plaza rink for ₩1,000, open past midnight' }],
    },
    {
      id: 'gwangbok-ro-tree-festival',
      photoQuery: '광복로 겨울빛 트리축제 남포동',
      ends: '2027-01-31',
      title: 'Gwangbok-ro Christmas tree festival',
      city: 'Busan',
      cityId: 'busan',
      when: 'Daily · 17:30 to 22:30, until 31 Jan',
      where: 'Gwangbok-ro shopping street, Nampo-dong',
      price: 'Free; some craft workshops are paid',
      text: 'Nampo-dong\'s shopping street fills with **Christmas trees and lights** for two months.',
      todo: [
        'Walk the lit street from the main tree to the fountain plaza, with its media facade and light sculptures.',
        'Go up to the hillside road (Sanbok-doro, 산복도로) for more lights and night views over the port.',
      ],
      tip: '🚇 **Nampo Station** (line 1).',
      routes: [{ cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Nampo-dong markets and Busan highlights' }],
    },
    {
      id: 'gwangalli-drone-show',
      photoQuery: '광안리 드론쇼',
      ends: '2027-06-30',
      title: 'Gwangalli drone show, every Saturday',
      city: 'Busan',
      cityId: 'busan',
      when: 'Every Sat · 19:00 and 21:00',
      where: 'Gwangalli Beach',
      price: 'Free',
      text: 'About **1,000 drones** draw pictures over the water, about 12 minutes each, twice an evening. {red:Cancelled in rain or strong wind.}',
      todo: [
        'Next Saturday shows: 2 and 9 Jan. Thu 31 Dec: one New Year countdown show at 23:50 (see that card).',
        'Find a spot in the middle of the beach, or at Millak Waterfront Park, before dark.',
        'Millak Waterfront Park is lit every evening until 10 Jan, 18:00 to 23:30.',
        'Check the weather on the day.',
      ],
      tip: '🚇 **Gwangan Station** (line 2).',
      routes: [{ cityId: 'busan', pathId: 'villages-and-hotspots', text: 'Gwangalli night walk and Busan highlights' }],
    },
    {
      id: 'shinsegae-christmas-facade',
      photoQuery: '신세계 본점 미디어파사드 크리스마스',
      ends: '2027-01-31',
      title: 'Shinsegae Christmas media facade',
      city: 'Seoul',
      cityId: 'seoul',
      when: 'Daily · 17:00 to midnight, until 31 Jan',
      where: 'Shinsegae Main Store, Myeongdong',
      price: 'Free',
      text: 'The department store turns its whole outer wall into a Christmas screen, the first big Christmas light show of the season.',
      todo: [
        'Watch the Christmas film on the building: a bear carries wishes on a balloon to finish the tree.',
        'It plays every day from 17:00 to midnight; watch it from the corner by the Bank of Korea.',
        'Make an evening of it: walk Seoullo 7017 from Seoul Station first and arrive as it gets dark.',
      ],
      tip: '🚇 **Hoehyeon Station** (line 4).',
      routes: [{ cityId: 'seoul', pathId: 'seoul-station-myeongdong', text: 'Seoul Station to Myeong-dong walk' }],
      posts: [
        { id: '2026-11-07-0709', text: "It's Finally Here!!! Shinsegae Christmas Media Facade 2026" },
        { id: '2026-11-13-1755', text: 'Seoul Christmas markets 2026: the one with a four-hour queue, and three without' },
      ],
    },
    {
      id: 'haeundae-light-festival',
      photoQuery: '해운대 빛축제 겨울',
      ends: '2027-01-10',
      title: 'Haeundae Light Festival',
      city: 'Busan',
      cityId: 'busan',
      when: 'Daily · 18:00 to 23:00, until 10 Jan',
      where: 'Gunam-ro and Haeundae Beach',
      price: 'Free',
      text: 'The street down to the beach and the sand itself fill with **sea-themed lights**.',
      todo: [
        'Walk through the 30 m light tunnel on Gunam-ro down to the beach.',
        'See the 12 m boat, the whales and the sea-turtle arch on the sand.',
        'Touch the lights that change colour, and leave a wish at the lighthouse.',
      ],
      tip: '🚇 **Haeundae Station** (line 2).',
      href: { label: 'Busan city page ↗', url: 'https://www.busan.go.kr/eng/bsevents/1762645' },
      routes: [{ cityId: 'busan', pathId: 'haeundae-coast', text: 'Haeundae Coastal Path' }],
    },
    {
      id: 'oncheoncheon-light-festival',
      photoQuery: '온천천 빛축제 동래',
      ends: '2027-02-10',
      title: 'Oncheoncheon Light Festival',
      city: 'Busan',
      cityId: 'busan',
      when: 'Daily · 17:00 to 23:00, until 10 Feb',
      where: 'Oncheoncheon stream, Dongnae Station to Suan Elementary School',
      price: 'Free',
      text: 'A 1.1 km stream path lit like the **bottom of the sea**, with whales, octopuses and jellyfish made of light.',
      todo: [
        'Walk the six light zones along the water, from under Dongnae Station.',
        'Pedal the bicycle that powers one of the lights.',
        'Until 31 Dec: fake-snow play and busking by the station, and food trucks at the far end.',
      ],
      tip: '🚇 **Dongnae Station** (line 1), exit 4, then down to the stream.',
      href: { label: 'Dongnae district page (Korean) ↗', url: 'https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000403007000000' },
      routes: [{ cityId: 'busan', pathId: 'cherry-blossom-walk', text: 'Oncheoncheon stream walk, on the Busan cherry blossom map' }],
    },
    {
      id: 'morning-calm-lights',
      photoQuery: '아침고요수목원 오색별빛정원전 겨울',
      ends: '2027-03-14',
      title: 'Garden of Morning Calm lights',
      city: 'Gyeonggi-do',
      cityId: 'gyeonggi-do',
      when: 'Every evening until 14 Mar · open until 21:00, Sat to 23:00',
      where: 'Garden of Morning Calm, Gapyeong',
      price: '₩11,000 at the gate',
      text: 'A mountain garden wraps its trees, hedges and whole hillsides in **coloured lights**, the best-known winter light festival in Korea.',
      todo: [
        'Arrive before dark and walk the garden as the lights come on.',
        'Make it the end of a Gapyeong day: Nami Island in the afternoon, the garden at dusk.',
        '{red:The last bus back leaves the garden at 20:00}, Saturdays too; after that only taxis.',
      ],
      tip: '🚆 **Cheongpyeong Station**, then city bus **30-6** to the last stop.',
      routes: [{ cityId: 'gyeonggi-do', pathId: 'gapyeong', text: 'Gapyeong with Nami Island' }],
      posts: [{ id: '2026-11-20-1713', text: 'Garden of Morning Calm lights: worth the trip from Seoul without a car?' }],
    },
    {
      id: 'sinan-camellia-festival',
      photoQuery: '신안 분재정원 애기동백',
      ends: '2027-02-14',
      title: 'Sinan camellia festival',
      city: 'Sinan',
      cityId: 'towns-and-islands',
      when: 'Until 14 Feb · 09:00 to 17:00, last entry 16:00',
      where: '1004 Island Bonsai Garden, Apae-do',
      price: '₩1,000 during the festival; seniors and children free',
      text: 'A 3 km forest path through **winter camellias** in red bloom, on an island joined to Mokpo by a bridge.',
      todo: [
        'Walk the 3 km camellia path through the garden.',
        'Join the guided camellia walk or the sound-healing session.',
        '{red:Closed on Mondays.}',
      ],
      tip: '🚌 Bus or taxi from Mokpo over the Apae Bridge.',
      routes: [{ cityId: 'towns-and-islands', pathId: 'mokpo-sinan', text: 'Mokpo and the Sinan islands' }],
      posts: [{ id: '2026-11-21-1750', text: "Camellia season on Jeju: Korea's winter flower" }],
    },
    {
      id: 'suncheon-garden-christmas',
      photoQuery: '순천만국가정원 크리스마스 트리',
      ends: '2027-01-24',
      title: 'Christmas in the World Gardens, Suncheon',
      city: 'Suncheon',
      cityId: 'towns-and-islands',
      when: 'Daily until 24 Jan · 09:00 to 20:00, last tickets 19:00',
      where: 'Suncheonman Bay National Garden',
      price: '₩10,000; night ticket ₩5,000, sold 17:00 to 19:00',
      text: "Each country's garden is dressed for **Christmas** in its own style, and a big tree stands in the Lake Garden.",
      todo: [
        'Walk the World Gardens with their Christmas displays.',
        'See the big tree in the Lake Garden.',
        'Come at dusk on the cheaper night ticket; it does not cover the wetland.',
        '{red:Closed on the last Monday of the month: Mon 28 Dec.}',
      ],
      tip: '🚆 KTX to **Suncheon Station**, then a city bus or taxi to the garden.',
      href: { label: 'National Garden site (Korean) ↗', url: 'https://scbay.suncheon.go.kr/garden/' },
      routes: [{ cityId: 'towns-and-islands', pathId: 'suncheon', text: 'Suncheon: the garden, the reed fields and the bay' }],
    },
    {
      id: 'gangneung-christmas-lights',
      photoQuery: '강릉 크리스마스 겨울축제 월화거리',
      ends: '2027-01-09',
      title: 'Gangneung Christmas lights',
      city: 'Gangwon-do',
      cityId: 'gangwon-do',
      when: 'Every evening until 9 Jan',
      where: 'Wolhwa Street, Anmok Beach and Gangneung Station square',
      price: 'Free',
      text: 'Christmas trees and lights across Gangneung, from **Wolhwa Street** in the old town to the coffee street on Anmok Beach.',
      todo: [
        'Walk the lit trees on Wolhwa Street and along the Anmok coffee street by the beach.',
        'Post a Christmas card for free in the love mailbox at Wolhwa Street or Anmok Beach.',
      ],
      tip: '🚆 KTX to **Gangneung Station**; the station square is lit too.',
      routes: [{ cityId: 'gangwon-do', pathId: 'gangneung', text: 'Gangneung highlights: Wolhwa Street and Anmok' }],
    },
  ],
  comingUp: [
    {
      when: 'From Fri 1 Jan · Busan city buses',
      ends: '2027-01-31',
      cityId: 'busan',
      text: '🚌 {red:Busan city buses stop taking cash.} Get a **T-money** card at a convenience store before you ride, or scan the QR code on the bus with a foreign payment app such as **Alipay** or **WeChat Pay**: ₩1,700 a ride, no transfer discount. The subway is not affected: its machines sell single tickets.',
    },
    {
      when: 'Wed 20 to Sun 24 Jan · Gongju',
      ends: '2027-01-24',
      cityId: 'gyeongju-jeonju',
      text: '🌰 The **Gongju roasted chestnut festival**: roast your own chestnuts over big open fires by the river, 11:00 to 20:00. Free to enter.',
    },
  ],
}

// ── Finished events drop out by themselves ──────────────────────────────────────────────
// Every helper takes `today` (YYYY-MM-DD in Seoul). Without it they return the whole file, which is what the
// pre-rendered HTML and the first client render show; pages pass todayInSeoul() once hydrated (useHydrated),
// so the visitor's own date decides what is still on. New events still need the weekly refresh.

/** Today's date in Seoul as YYYY-MM-DD. Call it only after hydration. */
export const todayInSeoul = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })

const stillOn = (ends: string, today?: string) => !today || ends >= today

/** The page as a visitor sees it on `today`: finished events gone, a past week's still-running events moved to
 *  "All through", finished heads-ups gone. */
export function liveWeek(today?: string) {
  const weeks: Week[] = []
  const rolled: WeekEvent[] = []
  for (const w of thisWeek.weeks) {
    const events = w.events.filter((e) => stillOn(e.ends, today))
    if (!events.length) continue
    if (stillOn(w.ends, today)) weeks.push({ ...w, events })
    else rolled.push(...events)
  }
  const ongoing = [...rolled, ...thisWeek.ongoing.filter((e) => stillOn(e.ends, today))]
  const comingUp = thisWeek.comingUp.filter((c) => stillOn(c.ends, today))
  return { weeks, ongoing, comingUp }
}

/** Every event still on, dated weeks first, then ongoing. */
export const allEvents = (today?: string) => {
  const v = liveWeek(today)
  return [...v.weeks.flatMap((w) => w.events), ...v.ongoing]
}

/** The event the home-page card names: the chosen `headline` while it is still on, otherwise the first event still on. */
export const weekHeadline = (today?: string) => {
  const all = allEvents(today)
  return (thisWeek.headline && all.find((e) => e.id === thisWeek.headline)) || all[0]
}

/** Number of events still on, for the count on the home-page card. */
export const weekCount = (today?: string) => allEvents(today).length

/** How many events still on the page belong to one city card on the home page. */
export const eventCount = (cityId: string, today?: string) => allEvents(today).filter((e) => e.cityId === cityId).length

/** City ids that have at least one event still on, in the order the filter chips show them. */
export const eventCityIds = (today?: string) => [...new Set(allEvents(today).map((e) => e.cityId).filter((id): id is string => !!id))]
