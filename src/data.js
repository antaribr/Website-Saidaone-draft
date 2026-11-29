// All site content lives here: edit text, leaders and photos without touching the components.

// Weekly meeting, every Saturday (24-hour clock for the countdown, plus how it is written on the site).
export const MEETING = { day: 6, from: 15, to: 17, start: '3:00 PM', end: '5:00 PM', place: 'Saida, National Evangelical School area' };
export const MEETING_TIME = `${MEETING.start} – ${MEETING.end}`;

// Set to a form endpoint (Formspree, Google Apps Script, Netlify…) to receive join requests.
export const FORM_ENDPOINT = '';

// leaders: [short title, name, role, photo slug (public/img/leader-<slug>.webp), original file name in the photo folder]
export const TEAMS = [
  {
    id: 'beavers', name: 'Beavers', kind: 'unit', age: [4, 6], color: '#da6bff', ink: '#fff',
    leaders: [['UL', 'Majed Bernaoui', 'Unit Leader', 'majed-bernaoui', 'majed.png'], ['AUL', 'Abed Mbadder', 'Assistant Unit Leader', 'abed-mbadder', 'abed mbadder.png']],
    blurb: 'Our youngest scouts learn through play.',
    desc: 'The youngest members of Saida 1. Beavers learn through play: songs, stories, crafts and short outdoor games that teach them to share, take turns and make friends.',
    does: [['music', 'Songs and stories', 'Every meeting starts and ends in a circle with songs the whole colony knows by heart.'], ['leaf', 'Nature walks', 'Short walks to spot plants, birds and the changing seasons around Saida.'], ['hands', 'Crafts and teamwork', 'Building, colouring and making things together, with a little help from the leaders.'], ['star', 'First promise', 'Each Beaver works toward the day they make their first promise in front of their family.']],
  },
  {
    id: 'cubs', name: 'Cubs', kind: 'unit', age: [7, 11], color: '#fef84d', ink: '#13201a',
    leaders: [['UL', 'Hala Azzam', 'Unit Leader', 'hala-azzam', 'Hala_.png'], ['AUL', 'Yara Hasan', 'Assistant Unit Leader', 'yara-hasan', 'yara.png'], ['AUL', 'Amir Ghassani', 'Assistant Unit Leader', 'amir-ghassani', 'IMG_5077.png'], ['AUL', 'Ahmad Abou Zeid', 'Assistant Unit Leader', 'ahmad-abou-zeid', 'ahmad abo zeid.png'], ['AUL', 'Ahmad Wehbe', 'Assistant Unit Leader', 'ahmad-wehbe', 'wehbe .png']],
    blurb: 'A pack that learns by doing its best.',
    desc: 'Cubs explore the world as a pack. Through games, badges and their first camps, they learn to do their best, help others and look after the outdoors.',
    does: [['users', 'Pack life', 'Cubs work in small groups called sixes, each with its own leader chosen from the Cubs.'], ['star', 'Badges', 'From first aid to cooking, every badge is a skill they can show off at home.'], ['tent', 'First camps', 'Short camps and overnights where Cubs sleep away from home for the first time.'], ['heart', 'A good turn every day', 'Small acts of help at home, at school and around the neighbourhood.']],
  },
  {
    id: 'boy-scouts', name: 'Boy Scouts', kind: 'unit', age: [11, 15], color: '#26a44f', ink: '#fff',
    leaders: [['UL', 'Raed Bsat', 'Unit Leader', 'raed-bsat', 'ana.png'], ['AUL', 'Wassim Zein', 'Assistant Unit Leader', 'wassim-zein', 'wassim.png'], ['AUL', 'Jad Issa', 'Assistant Unit Leader', 'jad-issa', 'jad.png']],
    blurb: 'Patrols, camps and real responsibility.',
    desc: 'The Boy Scouts of Saida 1 are an energetic group of young people who develop leadership, resilience and teamwork through outdoor adventures and hands-on experiences. They learn essential life skills, build confidence and take on challenges that encourage independence and responsibility.',
    does: [['users', 'Patrol system', 'Scouts run their own patrols, with patrol leaders who plan and lead activities.'], ['tent', 'Camping and pioneering', 'Building camp gadgets, cooking on fire and spending nights under the open sky.'], ['compass', 'Navigation', 'Maps, compass and trail signs, tested on hikes in the hills above Saida.'], ['hands', 'Service', 'Projects that give back to the city, from clean-ups to helping at community events.']],
    reason: ['Amen Azzam', 'Adam Kaderi', 'Alaa Batakji', 'Kareem Jomaa'],
  },
  {
    id: 'girl-scouts', name: 'Girl Scouts', kind: 'unit', age: [11, 15], color: '#26a44f', ink: '#fff',
    leaders: [['UL', 'Lana Hijazi', 'Unit Leader', 'lana-hijazi', 'lana hijazi.png'], ['AUL', 'Joelle Wazni', 'Assistant Unit Leader', 'joelle-wazni', 'joelle.png'], ['AUL', 'Salma Merhi', 'Assistant Unit Leader', 'salma-merhi', 'salma.png']],
    blurb: 'Confidence, creativity and service.',
    desc: 'The Girl Scouts of Saida 1 are a dynamic group of young leaders who grow through teamwork, creativity and community service. In a supportive and empowering environment, they build confidence, develop practical skills and take part in meaningful activities that strengthen their sense of responsibility and leadership.',
    does: [['users', 'Patrol system', 'Girls lead their own patrols and take turns running meetings and games.'], ['tent', 'Camps and hikes', 'Seasonal camps where they cook, build and solve challenges as a team.'], ['star', 'Creative projects', 'Performances, campfire nights and projects they plan from start to finish.'], ['hands', 'Community service', 'Initiatives that support families and causes across Saida.']],
  },
  {
    id: 'pioneers', name: 'Pioneers', kind: 'unit', age: [16, 18], color: '#b91111', ink: '#fff',
    leaders: [['UL', 'Lynn Hijazi', 'Unit Leader', 'lynn-hijazi', 'lynnhijazi.png'], ['AUL', 'Ghida Makki', 'Assistant Unit Leader', 'ghida-makki', 'ghida.png']],
    blurb: 'Adventure, projects and leadership.',
    desc: 'The Pioneers of Saida 1 focus on adventure, teamwork, service and learning practical skills. They take part in camps, challenges and activities that build confidence, leadership and responsibility, and work on awards and projects with some guidance from leaders while helping shape their own programme.',
    does: [['mountain', 'Expeditions', 'Longer hikes and camps that need real planning, budgeting and teamwork.'], ['star', 'Awards and projects', 'Personal challenges and group projects that count toward their progression.'], ['flag', 'Leading others', 'Pioneers help run activities for younger units and learn to lead by example.'], ['hands', 'Service', 'Projects they choose themselves to make a difference in Saida.']],
  },
  {
    id: 'rovers', name: 'Rovers', kind: 'unit', age: [16, 18], color: '#b91111', ink: '#fff',
    leaders: [['UL', 'Ahmad Kayello', 'Unit Leader', 'ahmad-kayello', 'ahmad kayello.png'], ['AUL', 'Habib Sayyad', 'Assistant Unit Leader', 'habib-sayyad', 'habib.png'], ['AUL', 'Ahmad Antar', 'Assistant Unit Leader', 'ahmad-antar', 'ahmad antar.png']],
    blurb: 'Shaping their own programme.',
    desc: 'The Rovers of Saida 1 help shape their own programme with support from leaders. They focus on adventure, service, leadership and practical skills like camping, survival and cooking, and take part in camps, expeditions and other challenges, often working with younger units and taking on real responsibility.',
    does: [['mountain', 'Expeditions', 'Multi-day treks and camps planned and led by the Rovers themselves.'], ['flame', 'Survival and cooking', 'Fire, shelter and full meals cooked outdoors for the whole crew.'], ['users', 'Mentoring', 'Supporting younger units as instructors and future leaders.'], ['hands', 'Community service', 'Taking the lead on service projects across the city.']],
  },
  {
    id: 'group-leaders', name: 'Group Leaders', kind: 'team', color: '#e47534', ink: '#fff',
    leaders: [['GL', 'Haneen Hijazi', 'Group Leader', 'haneen-hijazi', 'haneen.png'], ['AGL', 'Ibrahim Antar', 'Assistant Group Leader', 'ibrahim-antar', 'ibrahim antar.png']],
    blurb: 'Guiding every unit as one group.',
    desc: 'The Group Leaders of Saida 1 are dedicated mentors who guide and support all units, ensuring a strong and unified scouting experience. Through their leadership, experience and commitment, they foster a culture of responsibility, teamwork and growth, empowering scouts of all ages to reach their full potential.',
    does: [['flag', 'One group', 'Monthly group openings that bring every unit together under one flag.'], ['users', 'Leader support', 'Training, coaching and backing for every unit team.'], ['compass', 'Direction', "Setting the year's programme, camps and goals with the unit leaders."], ['heart', 'Family link', 'The first point of contact for parents and the association.']],
  },
  {
    id: 'administration', name: 'Administration', kind: 'team', color: '#9a9a9a', ink: '#fff',
    leaders: [['AL', 'Raseel Habash', 'Administration Leader', 'raseel-habash', 'raseel.png'], ['AAL', 'Saad Bitar', 'Assistant Administration Leader', 'saad-bitar', 'saadon.png'], ['AAL', 'Mohammad Aswad', 'Assistant Administration Leader', 'mohammad-aswad', 'mohammad aswad.png']],
    blurb: 'The team behind every meeting.',
    desc: 'The administration team keeps Saida 1 running behind the scenes: registrations, equipment, finances and the logistics that make every meeting and camp possible.',
    does: [['cal', 'Registrations', "Welcoming new families and keeping every scout's record up to date."], ['tent', 'Equipment', 'Tents, ropes, kitchens and everything else a camp needs.'], ['star', 'Finances', 'Budgets and fundraising that keep scouting affordable.'], ['flag', 'Logistics', 'Transport, permissions and planning for trips and events.']],
  },
];
export const LEADER_COUNT = TEAMS.reduce((n, t) => n + t.leaders.length, 0);
export const BY_ID = Object.fromEntries(TEAMS.map((t) => [t.id, t]));
export const UNITS = TEAMS.filter((t) => t.kind === 'unit');
export const TEAM_ORDER = ['group-leaders', 'beavers', 'cubs', 'boy-scouts', 'girl-scouts', 'pioneers', 'rovers', 'administration'];
export const ageText = (t) => (t.age ? `Ages ${t.age[0]} – ${t.age[1]}` : t.id === 'group-leaders' ? 'Group leadership' : 'Behind the scenes');
export const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');

// photo name (in public/img), title, tag, filter group, focal point
export const PHOTOS = [
  ['jiba-w-siba', 'Jiba w Siba 2024', 'Group event', 'events'],
  ['rally-2025', 'Rally 2025', 'Association event', 'events'],
  ['campfire', 'Campfire night', 'Camp', 'camps', '50% 68%'],
  ['group-camp', 'Group camp', 'Camp', 'camps'],
  ['friendships', 'Lifelong friendships', 'Group life', 'life'],
  ['opening-2', 'Monthly group opening', 'Group event', 'life'],
  ['heart-for-saida', 'Heart for Saida', 'Our city', 'saida'],
  ['opening-1', 'Monthly group opening', 'Group event', 'life'],
  ['legacy', 'Saida 1, all together', 'Group life', 'life'],
].map(([f, t, tag, c, pos = '50% 50%']) => ({ f, t, tag, c, pos }));

export const HERO_SLIDES = [
  ['opening-2', 'Monthly group opening', 'Every unit, one formation', '50% 45%'],
  ['group-camp', 'Group camp', 'Camps through the seasons', '50% 50%'],
  ['campfire', 'Campfire night', 'Songs, stories and fire', '50% 68%'],
  ['friendships', 'Lifelong friendships', 'Patrols that become family', '50% 40%'],
  ['opening-1', 'Monthly group opening', 'The whole group under one flag', '50% 50%'],
];

export const HISTORY = [
  ['1935', 'LSA foundation', 'The official birth of the Lebanese Scout Association, bringing structured non-formal education to Lebanese youth.'],
  ['1961', 'Saida 1 begins', 'Expansion into the South. Saida 1 starts its journey as a cornerstone of local youth engagement.'],
  ['1974', 'National Jamboree', 'A historic gathering demonstrating the power of unity and the scout spirit across all Lebanese regions.'],
  ['2024', 'Jiba w Siba', 'Every unit together for one of the biggest group events of the year.', 'jiba-w-siba'],
  ['2025', 'Rally 2025', 'Saida 1 joins scouts from across the association at the 2025 rally.', 'rally-2025'],
  ['Today', 'Modern legacy', 'Saida 1 continues to lead with digital integration, environmental activism and global exchange.', 'opening-1'],
];
