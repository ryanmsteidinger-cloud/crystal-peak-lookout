export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Visible FAQ copy. FAQPage JSON-LD is generated from these same strings,
 * so edit the answer here and the structured data stays in step.
 * Do not add review counts, nightly rates, alarm claims, or a street address.
 */
export const faq: FaqItem[] = [
  {
    id: '4wd',
    question: 'Do I need a 4WD vehicle?',
    answer:
      'Yes. The last quarter mile is steep, rocky, and has a sharp turn at the start. Most cars can manage the 4.5 miles of gravel forest road before that, but the driveway itself needs four-wheel drive, usually in four-wheel-low, taken slowly. If you do not have a 4WD or AWD vehicle with good clearance, park at the bottom of the driveway and walk the last quarter mile up. In winter, snow can close the driveway, so you may need to park at the closest spot you can safely reach and hike in from there. The climb is steep and feels harder with a cooler and water jugs, so pack light, use a backpack, and plan on a couple of trips. For winter arrivals, we keep snowshoes and a small sled at the bottom of the driveway, so you can strap on the snowshoes and pull your gear up. A caretaker ride is available for $100 each way; request it when you book.',
  },
  {
    id: 'sleeps',
    question: 'How many people can stay?',
    answer:
      'Two guests, on one bed, in a 14-by-14-foot cab. The previous listing described the bed as a queen; the mattress size is being confirmed and is not final on this site. It is a stay for two, not a group.',
  },
  {
    id: 'bathroom',
    question: 'Is there a bathroom?',
    answer:
      'There is a private log outhouse about 50 feet down the path from the tower. It is a sit-down dry-flush toilet. Each flush seals waste into a bag cartridge, so there is no water, no sawdust and no smell. There is no indoor plumbing. In summer a cold outdoor bucket shower sits by the sauna.',
  },
  {
    id: 'water',
    question: 'Is there running water?',
    answer:
      'No drinking water comes from a tap. In summer a gravity-fed line supplies untreated water for dishes and the sauna bucket shower. It is not for drinking, and it may be dry or frozen outside summer, so bring all the drinking and cooking water you need, about a gallon per person per day.',
  },
  {
    id: 'power',
    question: 'Is there electricity or Wi-Fi?',
    answer:
      'There is no Wi-Fi and there are no outlets. A small solar system powers the lights and phone charging when the weather cooperates, so bring a battery pack. Cell service varies by provider and is usually limited to about one bar, and you will lose signal on the drive in.',
  },
  {
    id: 'heat',
    question: 'How do you heat the cabin and cook?',
    answer:
      'A glass-front wood stove heats the cab, and firewood is supplied. Never leave the fire unattended. Cooking is a propane burner, a cooler, and ice you bring yourself. The nearest store is the Fernwood Mercantile, which closes early.',
  },
  {
    id: 'sauna',
    question: 'How does the sauna work?',
    answer:
      'It is a separate wood-fired cedar sauna in the trees below the tower, and it takes about 45 to 90 minutes to heat. Firewood is provided. If you are not confident starting a fire, bring a firestarter log. Cool off with the outdoor bucket shower in summer, or with snow in winter. Shoes, food, and pets stay outside, and you use the silicone gloves on the door.',
  },
  {
    id: 'winter',
    question: 'Is it open in winter?',
    answer:
      'The lookout can be booked in winter, and access depends on the snow. Snow can start as early as October and last into June. Plan on a snow vehicle or on foot for the last stretch. A caretaker ride is available for $100 each way; request it when you book.',
  },
  {
    id: 'when',
    question: 'When is the best time to visit?',
    answer:
      'Summer is huckleberries and long evenings. September and October bring fall color and clear nights. Winter is snow, wood smoke, and quiet. Spring conditions vary with the snowpack and are the least predictable part of the year.',
  },
  {
    id: 'pets',
    question: 'Can I bring my dog or cat?',
    answer:
      "Yes. Pets are welcome at the lookout, up to two dogs or cats per stay. A separate pet fee is added to your booking, and we provide one dog bed. Please keep pets leashed or under voice control around the property, pick up after them, and don't leave them alone in the tower. The lookout sits about 25 feet up two flights of steep stairs, so many dogs need a hand on the climb, especially on the second flight. Please let us know about your pets when you book.",
  },
  {
    id: 'times',
    question: 'What is the check-in and check-out time?',
    answer:
      'Check-in and check-out times are not set yet. Arrival instructions, including how the lock works, are sent only after you book. They are not published on this website.',
  },
  {
    id: 'cancellation',
    question: "What's the cancellation policy?",
    answer:
      'The cancellation policy will be the one set in the booking system, and it is not published here until that choice is final. Read it on the booking page before you pay. There is no policy to quote yet.',
  },
  {
    id: 'safety',
    question: 'Is it safe? What about fire and wildlife?',
    answer:
      'The property has a fire extinguisher and a first aid kit. Keep the wood stove attended, and carry a headlamp for the path to the outhouse. If you light a fire, drown every ember and stir until the hissing stops, because if it is too hot to touch it is too hot to leave. Fire restrictions can apply in summer, so check them before you travel. Moose, deer, and possibly bears live nearby; watch them from a distance. Hunting is not allowed on the property, though the surrounding woods see hunting in autumn.',
  },
  {
    id: 'historic',
    question: 'Is it really a historic fire lookout?',
    answer:
      'Yes. The cab is a real Washington Department of Natural Resources fire lookout, built in 1959 on Stranger Mountain near Chewelah, Washington, and moved to this Idaho ridge in 1983. It is not a replica. The original Stranger Mountain site is on the historic lookout registers. This relocated cab is not.',
  },
  {
    id: 'addons',
    question: 'Can I take a ride on the side-by-side or buy a stargazing kit?',
    answer:
      'A caretaker ride can be requested when you book. A stargazing kit and other add-ons are not offered yet. Those are described on the booking page as placeholders and cannot be purchased.',
  },
  {
    id: 'airbnb',
    question: 'Can I book on Airbnb instead?',
    answer:
      'A new Airbnb listing is planned, on a new host account, and the link will be added here once that listing exists. Booking direct on this site is what this page is built for. Any perk for booking direct is still to be decided. Guest reviews from stays at the lookout are on the reviews page. This site does not publish a rating or a review count.',
  },
];

/** Questions repeated on The Lookout, with FAQPage schema for that page only. */
export const lookoutFaqIds = ['4wd', 'bathroom', 'pets', 'water', 'power', 'winter', 'historic'] as const;

export function faqByIds(ids: readonly string[]): FaqItem[] {
  return ids.map((id) => {
    const item = faq.find((entry) => entry.id === id);
    if (!item) throw new Error(`Missing FAQ ${id}`);
    return item;
  });
}
