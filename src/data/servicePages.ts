// Service page copy, condensed from the live buzzyelectric.com pages (Dec 2026).

export type ServicePage = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  headline: string;
  lede: string;
  video: string;
  poster: string;
  introTitle: string;
  intro: string[];
  pointsTitle: string;
  points: { title: string; text: string }[];
  listTitle: string;
  list: string[];
  steps: { title: string; text: string }[];
  note: string;
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'generac-generators',
    title: 'Generac standby generators',
    metaTitle: 'Generac Generators in Palm Bay & Brevard | Buzzy Electric',
    description:
      'Home standby generators for Palm Bay and Brevard County. We size, permit and install Generac, Kohler and Briggs & Stratton generators for homes and businesses.',
    headline: 'Home standby generators for Brevard County.',
    lede: 'Automatic backup power for hurricanes, summer storms and everyday outages. We size, permit and install Generac, Kohler and Briggs & Stratton generators for homes and businesses.',
    video: '/buzzy/generator-story.mp4',
    poster: '/buzzy/generator-poster.jpg',
    introTitle: 'Why a standby generator matters on the Space Coast',
    intro: [
      'Brevard prepares for hurricane season every year, June 1 through November 30, and summer afternoons bring frequent storms. In Florida heat, losing air conditioning, refrigeration or a well pump is more than an inconvenience.',
      'A standby generator sits outside like a central A/C unit. When utility power drops, an automatic transfer switch moves the house to the generator, typically within seconds. When the grid returns, it switches back and shuts down, ready for the next outage, whether you are home or away.',
    ],
    pointsTitle: 'What a Generac home standby system is designed to do',
    points: [
      { title: 'Automatic start and transfer', text: 'Backup power comes on by itself when the utility fails, then switches back when the grid returns.' },
      { title: 'Natural gas or propane', text: 'Runs on your gas service or a propane tank, so you aren’t filling gas cans during a storm.' },
      { title: 'Sized to your home', text: 'Residential air-cooled models typically run about 10 kW to 26 kW. The right size comes from a load calculation.' },
      { title: 'Remote monitoring', text: 'Many models connect to Generac’s Mobile Link app for status, runtime and maintenance reminders.' },
      { title: 'Quiet operation', text: 'Generac describes many models as similar in sound to a central air conditioner.' },
      { title: 'Manufacturer’s warranty', text: 'Generac currently advertises a 5-year limited warranty on many home standby models.' },
    ],
    listTitle: 'Essential circuits or whole home?',
    list: [
      'Essential circuits: a smaller generator covers refrigeration, some lights and outlets, communications and maybe one A/C zone.',
      'Whole home: a larger generator with a service-rated transfer switch can run more, or all, of the house up to its capacity.',
      'Homes with two air handlers, a well pump, a pool or an EV charger need a careful load review first.',
    ],
    steps: [
      { title: 'Site visit', text: 'We look at your electrical service, the space and your fuel options.' },
      { title: 'Sizing and load calculation', text: 'We review the circuits and equipment you want backed up, including A/C.' },
      { title: 'Permits and fuel coordination', text: 'We handle permits and inspections and coordinate gas or propane work.' },
      { title: 'Installation', text: 'Pad, generator, transfer switch, connections and any related panel work.' },
      { title: 'Startup and walkthrough', text: 'We test the transfer and show you the controls, exercise cycle and upkeep.' },
    ],
    note: 'We install Generac, Kohler and Briggs & Stratton generators. If you already have a unit in mind, we’ll talk through the electrical, fuel and permit work to install it correctly.',
    faqs: [
      { q: 'How much does a home standby generator cost?', a: 'It depends on the generator size, essential or whole-home coverage, the transfer switch, fuel and piping, any panel upgrade, and permits. We price your house after a site visit and load review.' },
      { q: 'What size generator do I need?', a: 'Size is based on what you want to run at the same time, including the starting demand of air conditioners. Square footage alone isn’t enough, so we do a load calculation.' },
      { q: 'How long does installation take?', a: 'A straightforward residential install may take a day or a few days once work starts, after permits and any gas or propane work. We give you a timeline with your quote.' },
      { q: 'Can a standby generator run my air conditioner?', a: 'Yes, if it’s sized for the A/C’s starting and running load along with everything else. Many Brevard homes are designed to keep at least one zone on.' },
      { q: 'Natural gas or propane?', a: 'Both are common in Brevard. Natural gas uses your utility service. Propane uses a dedicated tank sized for the run time you want. We help you choose.' },
    ],
  },
  {
    slug: 'panel-upgrades',
    title: 'Panel and service upgrades',
    metaTitle: 'Electrical Panel Upgrades, Brevard | Buzzy Electric',
    description:
      'Electrical panel replacement and service upgrades in Palm Bay and Brevard County, with every circuit labeled and the work permitted and inspected.',
    headline: 'Electrical panel upgrades in Palm Bay and Brevard.',
    lede: 'An older or crowded panel can limit what your home can safely run. We replace panels and upgrade service capacity, with every circuit labeled and the work permitted and inspected.',
    video: '/buzzy/panel-story.mp4',
    poster: '/buzzy/panel-poster.jpg',
    introTitle: 'Signs it may be time to upgrade',
    intro: [
      'There’s no room for new breakers, breakers trip often, or lights flicker when big appliances start. You see rust, moisture or burn marks, or hear buzzing at the panel.',
      'Federal Pacific and Zinsco panels have known reliability concerns, and adding a big load like an EV charger or generator often needs more capacity. The right size comes from a load calculation, not a guess.',
    ],
    pointsTitle: 'What we do',
    points: [
      { title: 'Panel replacement', text: 'Out with the old panel, in with a new one, every circuit reconnected and labeled.' },
      { title: 'Service upgrades', text: 'More capacity for today’s loads, such as 100 amps to 200 amps.' },
      { title: 'Subpanels', text: 'Added circuits for garages, additions and workshops.' },
      { title: 'Federal Pacific and Zinsco', text: 'Replacement of panels with well-documented breaker concerns.' },
      { title: 'Room for what’s next', text: 'Breaker space for an EV charger, a generator or a larger air conditioner.' },
      { title: 'Code protection', text: 'AFCI and GFCI protection where code requires it.' },
    ],
    listTitle: 'Why Buzzy Electric',
    list: [
      `Licensed and insured, License #EC13015547`,
      'We pull the permits and meet the inspectors',
      'We coordinate the power disconnect with your utility',
      'Plain-English explanations before we start',
    ],
    steps: [
      { title: 'Review your panel and loads', text: 'We look at the panel, the service size and what you want to add.' },
      { title: 'Plan and quote', text: 'We recommend a size and explain the scope in plain language.' },
      { title: 'Permit and utility coordination', text: 'We pull the permit and schedule the power disconnect.' },
      { title: 'Replace and label', text: 'We install the new panel, reconnect the circuits and label each one.' },
      { title: 'Inspection and walkthrough', text: 'We meet the inspector, restore power and show you the new panel.' },
    ],
    note: 'Sometimes the meter socket or service entrance also has to be updated. We tell you if yours does.',
    faqs: [
      { q: 'Do I need a 200-amp panel?', a: 'Not every home does. It depends on your loads, like air conditioning, electric cooking and any EV charger or generator. We run a load calculation to recommend a size.' },
      { q: 'How long will the power be off?', a: 'Plan for the power to be off for part of the day while the panel is replaced. We tell you the expected window when we schedule.' },
      { q: 'Do I need a permit?', a: 'Yes. Panel replacement and service upgrades are permitted work. We pull the permit and schedule the inspection.' },
      { q: 'What’s wrong with Federal Pacific and Zinsco panels?', a: 'Both have well-documented concerns about breakers that may not trip when they should. We recommend replacing them, and can show you what yours is.' },
      { q: 'Can I add an EV charger to my current panel?', a: 'Sometimes. It depends on how much capacity is left. We check first and tell you if an upgrade or load management is needed.' },
    ],
  },
];

// Service list index (in src/data/site.ts) that each page belongs to.
export const serviceSlugByIndex: Record<number, string> = { 0: 'generac-generators', 1: 'panel-upgrades' };
