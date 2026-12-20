// Hand-written content for the Lahore and Islamabad service pages (keyed by URL slug).
// General horticulture guidance plus local cost drivers. No figures: costs depend on scope and area.
export const LOCAL_PAGES = {
  'lawn-grass-installation-lahore': {
    desc: 'Lawn grass in Lahore: soil and drainage preparation, spring or monsoon-end laying, summer watering. Grass choice and cost depend on area and soil work.',
    lead: 'Lahore ki garmi me lawn tabhi ghana rehta hai jab neeche ki mitti, dhalwaan aur paani ka schedule sahi ho.',
    facts: [['Laying window', 'Late February to April, or August to early October'], ['Full-sun choice', 'American Bermuda; Fine Dhaka for a softer front lawn'], ['Main risk', 'Buried rubble and water standing after monsoon rain']],
    sections: [
      { h: 'Soil and drainage before the grass', p: ['Naye ghar ke plot me upar ki satah aksar bharti aur malbe ki hoti hai. Roots wahan ruk jati hain aur ghaas peeli patches me marti hai. Rubble ko nikaal kar achi bhal mitti aur achi tarah gali hui compost ki layer dali jati hai.', 'Level the surface with a gentle fall away from the house walls. Where clay below holds water, loosen it first; a new top layer alone will not drain.'] },
      { h: 'Watering through the Lahore year', list: ['First two weeks after laying: keep the top soil moist, with light watering once or twice a day', 'May and June: water deeply early in the morning, about every one to two days, and check the soil before adding more', 'Monsoon: switch off the schedule after good rain', 'Winter: water sparingly; dormant grass needs very little'] }
    ],
    checkTitle: 'Before We Lay', check: ['Count hours of direct sun on the lawn', 'Check where rainwater currently collects', 'Fix sprinkler pipe routes before turf goes down', 'Decide who will mow in summer'],
    faqs: [
      { q: 'Kya June ya July me Lahore me ghaas lag sakti hai?', a: 'Lag sakti hai, lekin June ki loo me naye turf ko din me bar bar paani chahiye. Monsoon shuru hone par kaam asaan hota hai, bashart-e-ke drainage theek ho.' },
      { q: 'Why does my lawn turn yellow in patches after the monsoon?', a: 'The usual causes are waterlogging, fungus in humid weather, or rubble just below the surface. Digging a small test hole in a yellow patch and a healthy one normally shows the difference.' },
      { q: 'Does winter smog affect the lawn?', a: 'Smog cuts sunlight and leaves dust on the blades, so growth slows. Water less, avoid heavy feeding and let the lawn recover in spring.' }
    ]
  },
  'lawn-grass-installation-islamabad': {
    desc: 'Lawn grass in Islamabad: clay and stony soil preparation, slope drainage, spring laying and winter dormancy care. Project discussion.',
    lead: 'Islamabad me lawn ko barish ka bahao aur sardi ka kora, dono jhelne parte hain.',
    facts: [['Laying window', 'March to April; monsoon-end also works if roots have time before frost'], ['Cold behaviour', 'Warm-season grasses turn brown in winter and green up in spring'], ['Main risk', 'Slopes washing out and water trapped over clay']],
    sections: [
      { h: 'Clay, stones and slopes', p: ['Potohar ki mitti kahin chikni aur kahin pathreeli hoti hai. Pathar chun kar nikaalna, sakht tah ko todna aur phir bhal mitti, compost aur thori ret mila kar bistar banana zaroori hai.', 'On a sloped plot, a lawn needs terracing or a shallow swale at the foot of the slope. Freshly laid turf on a bare slope can slide or wash away in one heavy shower.'] },
      { h: 'Choosing grass for cold and shade', list: ['Bermuda: open, sunny lawns; browns after frost but regrows in spring', 'Zoysia (Korean): denser and a little more shade tolerant; also dormant in winter and slow to fill gaps', 'North-side strips and ground under pines or large trees: ground cover or gravel is often better than turf'] }
    ],
    checkTitle: 'Winter Readiness', check: ['Stop high-nitrogen feeding before the cold', 'Raise the mowing height in late autumn', 'Keep leaves raked off so the turf can dry', 'Avoid walking on frosted grass'],
    faqs: [
      { q: 'Sardi me lawn bhoora ho jaye to kya mar gaya?', a: 'Zaroori nahi. Warm-season ghaas kora parne par so jati hai aur March ke aas paas dobara hari hoti hai. Agar spring me bhi kuch hisse na jagein to unhe patch karna parta hai.' },
      { q: 'Can a lawn be laid in November or December?', a: 'It is better to wait. Turf laid just before frost roots very slowly and may lift or rot. Use winter for levelling, drainage and pipework, then lay in spring.' },
      { q: 'How do you stop rain washing soil off a slope?', a: 'By breaking the slope into level steps with stone edging or retaining walls, leading water into a planned drain, and covering bare soil quickly with turf, ground cover or mulch.' }
    ]
  },
  'villa-farmhouse-landscaping-lahore': {
    desc: 'Villa and farmhouse landscaping in Lahore: kanal lawns, west-side shade, privacy hedges and water planning. Cost depends on scope and area.',
    lead: 'Kanal ghar se Bedian belt ke farmhouse tak: shaam ki dhoop, privacy aur paani ko pehle plan karein.',
    facts: [['Cost drivers', 'Lawn area, palms, hardscape, water and lighting scope'], ['Palms', 'Date palms, installed to suit size and access'], ['Plan first for', 'West sun, boundary privacy and summer water demand']],
    sections: [
      { h: 'Layout for a Lahore summer', p: ['Seating ko aisi jagah rakhein jahan dopahar ke baad saya ho. West boundary par ghane darakht ya pergola shaam ko lawn istemal ke qabil banate hain.', 'Keep broad paving out of the hottest corner or break it with planting; large sunlit hard surfaces radiate heat towards the house well into the evening.'] },
      { h: 'Phasing a farmhouse', list: ['Phase 1: levels, boring and tank position, drains and pipe sleeves', 'Phase 2: windbreak and boundary trees, which need the most time to grow', 'Phase 3: lawns and beds in a spring or post-monsoon window', 'Phase 4: water features, lighting and seating'] }
    ],
    checkTitle: 'Tell Us at the Visit', check: ['Daily family use versus occasional events', 'Vehicle access for soil and large plants', 'Water source and hours of electricity for the pump', 'Who will look after the garden'],
    faqs: [
      { q: '1 kanal ghar me lawn kitna rakhna chahiye?', a: 'Iska ek jawab nahi. Bachon aur mehmanon ke liye khula hissa chahiye to lawn bara rakhein; paani aur mali ka kharcha kam karna ho to beds, paving aur darakht barhayein.' },
      { q: 'Which boundary planting gives privacy?', a: 'Clipped ficus hedging is a common choice for a dense screen, but its roots are vigorous, so keep it away from foundations, drains and water tanks. Bougainvillea on a frame is a lighter option for sunny walls.' },
      { q: 'Should farmhouse trees go in before the lawn?', a: 'Yes. Digging tree pits and moving heavy rootballs across a finished lawn damages it, so trees and buried services come first.' },
      { q: 'What should I share before the free site visit?', a: 'Share the plot or lawn size with a rough sketch or photos, the water source and whether it has been tested, the power supply, the areas you want first, and how the garden will be used. Send these on WhatsApp or call +92 309 4720705 to book a Free Site Visit.' }
    ]
  },
  'villa-farmhouse-landscaping-islamabad': {
    desc: 'Villa and farmhouse landscaping in Islamabad: terraced slopes, retaining walls, drainage and frost-hardy planting from the sectors to Chak Shahzad.',
    lead: 'Slope and drainage checks decide a farmhouse plot design before any lawn or planting goes in. We walk the plot with levels, mark where water enters and leaves, and fix the drainage route first, then terraces, walls and planting follow.',
    facts: [['First job', 'Levels and a route for monsoon water'], ['Structure planting', 'Conifers, silver oak and other frost-tolerant trees, with space to mature'], ['Cost drivers', 'Retaining walls, earthwork, access and plant size']],
    sections: [
      { h: 'Working with a slope', p: ['Har dhalwaan ko flat karna mehnga hota hai aur mitti ka bahao barhata hai. Do ya teen terraces, pathar ki retaining wall aur steps se istemal ke qabil hisse ban jate hain.', 'Retaining walls need weep holes and drainage fill behind them. Without that, water pressure builds up in the rains and pushes the wall.'] },
      { h: 'Slope and drainage checks on a farmhouse plot', p: ['On the Free Site Visit we check the levels across the plot, the direction of rain runoff and any low corners where water collects. Filled ground, old drains and boundary walls are noted, because they change where water can safely go.', 'The drainage route is drawn first: outlets, a fall to the lowest corner and pipe or gravel runs under the paths. Terraces, retaining walls and planting are placed after that, so monsoon water does not undo the work.'] },
      { h: 'A garden that still looks good in January', list: ['Evergreen framework so beds are not bare in winter', 'Winter-flowering annuals near the entrance', 'Tender tropical plants only in sheltered spots or movable pots', 'Stone textures and lighting that do not depend on leaf cover'] }
    ],
    checkTitle: 'Site Visit Questions', check: ['Where does water enter and leave the plot?', 'Is there filled ground that may still settle?', 'Which views should stay open?', 'Do housing authority rules limit boundary work?'],
    faqs: [
      { q: 'Farmhouse plot par dhalaao aur paani ka nikas kaise check hota hai?', a: 'Site visit par pehle zameen ka dhalaao dekha jata hai, phir barish ka paani kis raste se aata aur kahan jama hota hai, ye note kiya jata hai. Is ke baad hi raste, nalian aur terraces ka naqsha banta hai, taake paani ghar ya lawn ke neeche jama na ho.' },
      { q: 'How do you check slope and drainage on a farmhouse plot?', a: 'We walk the plot with levels, note where water enters and where it collects, and draw the outlet route before any lawn, bed or tree is planned. Filled ground is checked for settling so walls and paths are not built on soft soil.' },
      { q: 'Can a farmhouse plot be planted before drainage is fixed?', a: 'It is better to fix the main drainage route first. Planting placed before that can be washed out or waterlogged in the monsoon, so drains and outlets come before beds and trees.' },
      { q: 'Kya Chak Shahzad jaise bare plot par saara kaam ek saath zaroori hai?', a: 'Nahi. Pehle drainage, raaste aur darakht, phir lawn aur beds, aur aakhir me lighting aur seating. Is tarah kharcha phases me hota hai aur kaam dobara nahi todna parta.' },
      { q: 'When is the best season to plant a farmhouse garden in Islamabad?', a: 'Spring is the main planting season for most new planting in Islamabad, so plants have the warm months to root before the summer heat and monsoon rains. Lawn and beds are planted after the drainage work is finished, so new planting is not washed out.' },
      { q: 'Are palms a good idea in Islamabad?', a: 'Some, such as date palms, cope with cool winters better than tender tropical palms. Cold pockets matter, so choose the species after seeing the site rather than copying a Karachi or Lahore planting list.' },
      { q: 'What should be settled before the house boundary is finished?', a: 'Drain outlets, pipe and cable sleeves under paving, the water point, and access wide enough to bring soil and trees in.' }
    ]
  },
  'rooftop-terrace-gardens-lahore': {
    desc: 'Rooftop gardens in Lahore: slab check, waterproofing, heat-tolerant plants, shade and drip irrigation. Cost depends on roof load, waterproofing and planters.',
    lead: 'Rooftop plants in Lahore need shade, deep planters and a timed drip line in May and June, because the slab heats up faster than the ground. Water early in the morning and again after sunset, and check the soil with a finger before each watering.',
    facts: [['Cost drivers', 'Roof load, waterproofing needs, planters and finishes; cost depends on scope'], ['Hardest months', 'May and June heat, then monsoon downpours'], ['Sunny-roof plants', 'Bougainvillea, portulaca, succulents, lemongrass']],
    sections: [
      { h: 'Heat on the slab', p: ['Seedhi dhoop me chhote gamle jaldi sookhte aur jarein garam hoti hain. Gehre, halke rang ke planters aur mulch behtar rehte hain.', 'A pergola or shade cloth over seating, fixed without puncturing the membrane, extends the hours you can use the roof. Check that artificial turf is not left as the only surface where children walk at midday; it gets very hot.'] },
      { h: 'Summer heat and watering on a Lahore roof', p: ['Planters on the slab lose water faster than beds in the ground, so the top few centimetres can dry out within hours in May and June. Mulch, light-coloured pots and shade cloth slow this down.', 'Water in the early morning and again after sunset, not at midday when the soil and pot walls are hottest. A drip line on a timer with a pressure regulator keeps each pot at a steady level and avoids the wash-out that hand watering causes.'] },
      { h: 'Monsoon on the roof', list: ['Roof drains kept clear and reachable under decking', 'Planters raised so water can flow beneath', 'Filter fabric so soil does not wash into outlets', 'Light furniture secured before storms'] }
    ],
    checkTitle: 'Roof Inspection', check: ['Existing damp marks on the ceiling below', 'Slope towards drain outlets', 'Where water and power are available', 'Position of the overhead tank and solar panels'],
    faqs: [
      { q: 'Does a rooftop garden need a structural check first?', a: 'Yes. The slab load and the waterproofing are checked before planters go on the roof. The waterproofing is flood-tested, a drainage layer and root barrier are added, and lightweight soil is used in raised planters. A Free Site Visit starts with the roof inspection.' },
      { q: 'How do you water rooftop plants in Lahore summer?', a: 'Water early in the morning and again after sunset, and check the top layer of soil before each watering. In peak heat, larger planters on a drip line are steadier than small pots watered by hand.' },
      { q: 'Chhat par garmi mein paudon ko kitni baar paani dein?', a: 'Chhoti gamlon ko garmi mein roz ya din mein do baar paani chahiye ho sakta hai. Bari planters aur timer wali drip line behtar hai, lekin mitti ko ungli se check karke hi paani dein, kyunki zyada paani bhi jadon ko nuqsan deta hai.' },
      { q: 'Do rooftop plants need shade in June?', a: 'Most rooftop plants, especially those in small pots, benefit from shade during the hottest afternoon hours. A pergola, shade cloth or planters placed by a wall give partial shade without blocking the roof drains.' },
      { q: 'Solar panels wali chhat par garden ban sakta hai?', a: 'Aksar haan. Panels ke neeche ya paas shade wale pots rakhe ja sakte hain, lekin safai ka raasta, wiring aur drains khule rehne chahiye aur paani ka spray panels par na jaye.' },
      { q: 'Can I grow vegetables on a Lahore roof?', a: 'Yes, in deep containers with good drainage. The cool season from about October to March is the easier time; summer crops need shade and frequent watering.' },
      { q: 'How often do rooftop pots need water in June?', a: 'Small pots may need it daily or twice daily. Larger planters and drip lines on a timer keep moisture far steadier.' }
    ]
  },
  'rooftop-terrace-gardens-islamabad': {
    desc: 'Rooftop and terrace gardens in Islamabad: waterproofing, rain drainage, wind-stable planters and frost-tolerant plants. Project discussion.',
    lead: 'Islamabad ki chhat par tez barish, hawa aur sardi teeno ka hisab rakhna parta hai.',
    facts: [['Cost drivers', 'Roof load, waterproofing needs, planters and finishes; cost depends on scope'], ['Watch for', 'Blocked outlets in heavy rain and frost on exposed pots'], ['Hardy picks', 'Rosemary, dwarf conifers, ornamental grasses, winter pansies']],
    sections: [
      { h: 'Rain, wind and anchoring', p: ['Barish me sab se pehle drain band hote hain. Planters ko outlets se door rakhein aur har outlet tak haath pohanchna chahiye.', 'Tall pots, screens and umbrellas can topple in gusty weather. Use wide, weighted containers and check that any structure is fixed to a suitable part of the building.'] },
      { h: 'Protecting plants from frost', list: ['Move tender plants next to a wall or under cover', 'Water in the morning in winter, not late evening', 'Keep pots off standing water', 'Expect summer flowers to be replaced with winter annuals'] }
    ],
    checkTitle: 'Before Waterproofing', check: ['Cracks around parapets and drain pipes', 'Load the slab can safely carry', 'North-side shade that stays damp', 'Access for carrying soil and planters upstairs'],
    faqs: [
      { q: 'Can a rooftop garden be built on any roof?', a: 'No. The slab load, waterproofing and roof drainage are checked at the free site visit first, and a structural engineer should confirm heavy features.' },
      { q: 'Kya sardi me chhat ke paudon ko paani dena band kar dein?', a: 'Band nahi, kam karein. Mitti check kar ke subah paani dein. Geeli aur thandi mitti me jarein gal sakti hain.' },
      { q: 'Is wooden decking suitable for an open terrace?', a: 'It can be, if treated and laid on supports that let water drain and air move underneath. It needs periodic sealing; composite boards or outdoor tiles need less.' },
      { q: 'Which plants handle a windy top floor?', a: 'Low, flexible or small-leaved plants such as rosemary and ornamental grasses usually cope better than broad-leaved tropicals.' }
    ]
  },
  'vertical-gardens-lahore': {
    desc: 'Vertical gardens in Lahore: green walls matched to sun direction, drip timers for summer and dust cleaning in smog season. Cost depends on scope and area.',
    lead: 'Lahore me vertical garden tab kamyab hoti hai jab deewar ka rukh, drip system aur drainage ek saath plan kiye jayein. Frame se nikalne wala paani tray me jama ho to neeche ki deewar sookhi rehti hai.',
    facts: [['Easiest wall', 'East-facing, or bright shade'], ['Hardest wall', 'West-facing masonry in May and June'], ['Cost drivers', 'Wall area, system and plants; cost depends on scope']],
    sections: [
      { h: 'Read the wall first', p: ['West deewar dopahar ke baad garmi jama karti hai. Wahan sirf sakht-jaan paude, hawa ke liye gap aur zyada baar chalne wala drip kaam karta hai.', 'Damp or peeling plaster should be repaired before a frame goes up. A green wall hides a seepage problem; it does not cure it.'] },
      { h: 'Dust and smog care', list: ['Rinse foliage gently in the dry, dusty months', 'Flush drip emitters so salts and grit do not block them', 'Trim before upper plants shade the lower rows', 'Keep spare plants for replacements after peak summer'] }
    ],
    checkTitle: 'Plan the Services', check: ['A tap or tank within reach', 'Power for the timer and pump', 'Where extra water will drain', 'Safe access to prune the top rows'],
    faqs: [
      { q: 'Lahore me vertical garden ki cost kaise tay hoti hai?', a: 'Cost dewar ke area, drip aur paani ke system aur chune gaye paudon par depend karti hai, is liye koi standard figure nahi hota. Free Site Visit par deewar ki paimaish, paani aur bijli ke points dekh kar us deewar ka scope diya jata hai.' },
      { q: 'Load-shedding me drip timer ka kya hoga?', a: 'Battery timer ya overhead tank se gravity supply istemal ho sakti hai. Pump wala system ho to bijli wapas aane par timer ki setting check karein.' },
      { q: 'Green wall ka paani kaise nikalein?', a: 'Frame ke neeche tray ya gutter lagayein jo bahar nikalne wale paani ko pakde, aur uska outlet khula rakhein. Monsoon se pehle outlet aur tray saaf karein taake paani deewar par na phaile.' },
      { q: 'Can a green wall go on a shared boundary wall?', a: 'Get the neighbour\'s agreement first. Use a free-standing or well-spaced frame with a tray so no water or fixing affects their side.' },
      { q: 'How often should a living wall be serviced?', a: 'Check watering weekly in summer. Trimming, feeding and replacements are usually needed about once or twice a month.' }
    ]
  },
  'vertical-gardens-islamabad': {
    desc: 'Vertical gardens in Islamabad for balconies, offices and boundary walls: winter-hardy plants, rain-aware drip settings and indoor options.',
    lead: 'Islamabad me green wall ka plant mix sardi ko dekh kar banta hai, sirf garmi ko nahi.',
    facts: [['Outdoor risk', 'Frost on exposed walls, since shallow pockets chill quickly'], ['Indoor picks', 'Pothos, philodendron, peace lily in good light'], ['Irrigation', 'Seasonal timer settings, paused during rainy spells']],
    sections: [
      { h: 'Outdoor walls through winter', p: ['Deewar ki chhoti pockets me mitti kam hoti hai, is liye jarein zameen ke muqable me jaldi thandi hoti hain. South ya east rukh aur paas ki chhat ka saya kora kam karta hai.', 'Build the permanent pattern from hardy foliage and treat a few colour pockets as seasonal, changing them in autumn and spring.'] },
      { h: 'Indoor walls for offices and homes', list: ['Check real light levels; a bright lobby to the eye may be dim for plants', 'Add grow lights where there is no window', 'Keep leaves away from heater and AC outlets', 'Use a closed tray and pump so floors stay dry'] }
    ],
    checkTitle: 'Autumn Adjustments', check: ['Cut back watering as nights cool', 'Swap tender plants before the first frost', 'Clear fallen leaves from trays and drains', 'Reduce feeding until spring'],
    faqs: [
      { q: 'Kya north deewar par vertical garden chal sakta hai?', a: 'Chal sakta hai agar shade aur thand bardasht karne wale paude chunein. Phool kam aayenge, is liye design patton ke rang aur texture par rakhein.' },
      { q: 'Will monsoon rain overwater the wall?', a: 'An exposed wall can stay saturated. Pockets need drainage holes, and the timer should be paused or fitted with a rain sensor.' },
      { q: 'Are artificial walls an option for a cold, shaded corner?', a: 'Yes. Where light and frost make live planting struggle, an artificial or mixed wall avoids repeated replacement. Choose UV-stable material outdoors.' }
    ]
  },
  'irrigation-sprinkler-systems-lahore': {
    desc: 'Sprinkler and drip irrigation in Lahore: pressure check, lawn and bed zones, summer and monsoon timer settings. Cost depends on lawn area, zones and pump.',
    lead: 'Lahore ki garmi me paani subah dein, aur monsoon me system ko rokna na bhoolein.',
    facts: [['Cost drivers', 'Lawn area, zones, pump and pipe run'], ['Best run time', 'Early morning'], ['Check first', 'Pump pressure, tank size and hours of electricity']],
    sections: [
      { h: 'Designing around the water supply', p: ['WASA line ya boring, dono me pressure ghar ghar mukhtalif hota hai. Zones ki tadaad flow dekh kar tay hoti hai, warna door wale sprinkler tak paani kamzor pohanchta hai.', 'Where the pump draws from a tank shared with the house, size the watering cycle so the family does not run short on a summer morning.'] },
      { h: 'Season settings', list: ['Spring: deep watering a few times a week', 'May and June: increase frequency, early morning; add a short evening cycle only for new planting', 'Monsoon: rain sensor or manual pause', 'Smog-season and winter: long gaps; water only when the soil is dry'] }
    ],
    checkTitle: 'Monthly System Check', check: ['Run each zone and watch it', 'Clean clogged nozzles and the filter', 'Raise heads buried by top-dressing', 'Fix spray that hits walls or the road'],
    faqs: [
      { q: 'Lagay hue lawn me sprinkler system dal sakta hai?', a: 'Haan, lekin trench ke liye ghaas ki patti utha kar dobara lagani parti hai. Is liye naye lawn se pehle pipe dalna sasta aur saaf rehta hai.' },
      { q: 'How long should each zone run?', a: 'Place a few flat containers on the lawn, run the zone and measure how fast they fill. Then set the time to wet the root zone without runoff; clay soil may need two shorter cycles.' },
      { q: 'Does hard or gritty water block drip lines?', a: 'It can. A filter at the start of the drip zone and periodic flushing of line ends keep emitters working.' }
    ]
  },
  'irrigation-sprinkler-systems-islamabad': {
    desc: 'Irrigation in Islamabad: zones for sloped plots, drip to limit runoff, rain pauses and winter drain-down. Cost depends on zones, slope and pipe run.',
    lead: 'Dhalwaan wale plot par ek hi timer setting se upar sookha aur neeche keechar ho jata hai.',
    facts: [['Cost drivers', 'Zones, slope, pump and pipe run'], ['Zone by', 'Slope level, sun and plant type'], ['Seasonal need', 'Rain pauses in monsoon, very little water in mid-winter']],
    sections: [
      { h: 'Irrigating slopes and terraces', p: ['Upar aur neeche ke terrace ko alag zone dein. Valve band hone ke baad neeche wale head se paani tapakta rehta ho to check-valve wale heads lagaye jate hain.', 'Use cycle and soak on clay: two or three short runs with a break let water sink in instead of running down the slope.'] },
      { h: 'Cold-weather care', list: ['Switch to a manual or occasional schedule when growth stops', 'Drain exposed pipes and fittings before hard frost', 'Protect above-ground valves and the pump', 'In spring, flush lines before restarting'] }
    ],
    checkTitle: 'Water Source Questions', check: ['Municipal line, borehole or tanker?', 'Yield and pressure in the dry pre-monsoon weeks', 'Can roof rainwater be stored?', 'Where is the filter easy to reach?'],
    faqs: [
      { q: 'Barsaat me automatic system band karna parta hai?', a: 'Rain sensor laga ho to woh khud rok deta hai; warna controller ko pause karein. Geeli mitti par mazeed paani fungus aur jar galne ka sabab banta hai.' },
      { q: 'Is drip enough for young pines and conifers?', a: 'Yes, while they establish. Place emitters around the rootball rather than against the trunk, move them outward as the tree grows, and keep the soil from staying soggy.' },
      { q: 'What if boring yield is low in May and June?', a: 'Water lawn zones on alternate runs, store water in a tank, give priority to young trees and convert beds to drip with mulch.' }
    ]
  },
  'garden-maintenance-lahore': {
    desc: 'Garden maintenance in Lahore: a season-by-season calendar for mowing, feeding, pruning, monsoon fungus and smog dust. Monthly plans after a site visit.',
    lead: 'Lahore ke garden ko har mausam me alag kaam chahiye. Yeh hai saal bhar ka andaza.',
    facts: [['Busiest period', 'Spring growth and the monsoon'], ['Summer priority', 'Water and mulch, not hard pruning'], ['Plan cost', 'By garden size and visit frequency']],
    sections: [
      { h: 'Lahore maintenance calendar', list: ['February to April: scarify, top-dress, begin feeding, prune after frost risk passes', 'May and June: deep early watering, higher mowing, mulch beds, watch for mites and mealybug', 'July to September: frequent mowing, clear drains, check fungus, remove weeds before they seed', 'October and November: overdue pruning, sow winter annuals, reduce water as it cools', 'December and January: rinse smog dust off leaves, little water, service tools and irrigation'] },
      { h: 'What to check between visits', p: ['Patto ka peela hona, mitti me paani khara rehna aur keeron ke chipchipe nishan jaldi batayein. Photo WhatsApp karne se agli visit par sahi samaan saath aa sakta hai.'] }
    ],
    checkTitle: 'First Visit Review', check: ['Bare or compacted lawn areas', 'Hedges that have thinned at the base', 'Leaking or blocked irrigation points', 'Plants sited in the wrong light'],
    faqs: [
      { q: 'Who waters the garden after handover?', a: 'Watering and mowing follow the routine agreed at handover. It says who does the watering, how often and when the first mowing is due. A maintenance plan can take this over after a free site visit.' },
      { q: 'June me paude murjha jayein to kya zyada paani dein?', a: 'Pehle mitti check karein. Dopahar me patte dhalak sakte hain jabke mitti geeli ho. Sookhi ho to subah gehra paani dein aur mulch bichayein.' },
      { q: 'When should bougainvillea and hedges be pruned?', a: 'Trim hedges lightly and often in the growing season. Give bougainvillea a firmer cut after a flowering flush, and avoid heavy cutting in peak heat.' },
      { q: 'How often should a gardener visit a home lawn?', a: 'Weekly visits suit most lawns from spring to the end of the monsoon; fortnightly can be enough in winter.' },
      { q: 'Can you maintain a garden you did not design?', a: 'Yes. We start with a site review that records the lawn, beds, hedges, irrigation and trees as they are, then agree a routine for mowing, watering, feeding and pruning before handover. The routine says who does each task and how often, so the garden is cared for from the first visit.' }
    ]
  },
  'garden-maintenance-islamabad': {
    desc: 'Garden maintenance in Islamabad: frost protection, monsoon drainage and weed control, spring pruning and lawn recovery. Monthly plans after a site visit.',
    lead: 'Islamabad me garden maintenance ka kaam mausam ke hisab se badalta hai: monsoon me drains aur weeds, aur sardi me kora aur patton ki safai. Har mausam ka kaam likha hua ho to bagh saal bhar behtar rehta hai.',
    facts: [['Winter job', 'Frost cover and leaf clearing'], ['Monsoon job', 'Drains, weeds and erosion'], ['Plan cost', 'By garden size and visit frequency']],
    sections: [
      { h: 'Islamabad maintenance calendar', list: ['March and April: remove winter damage, scarify as grass greens up, feed and plant', 'May and June: deep watering, mulch, check young trees during dry hot spells', 'July to September: mow often, clear drains, repair washed soil, weed regularly', 'October and November: rake fallen leaves, sow winter annuals, last light trim', 'December to February: protect tender plants, water sparingly in the morning, stay off frosted turf'] },
      { h: 'Frost damage: wait before cutting', p: ['Kora lage patte bhoore dikhte hain, lekin unhe foran na kaatein. Woh andar ki shaakh ko kuch hifazat dete hain. Sardi guzarne par jo hissa sookha nikle usay kaatein.'] }
    ],
    checkTitle: 'Before the Rains', check: ['Gutters and drain inlets clear', 'Weak branches away from roofs and wires', 'Mulch held back from drain grates', 'Slope planting with no bare soil'],
    faqs: [
      { q: 'Pine ke neeche ghaas kyun nahi ugti?', a: 'Saya, gire hue needles aur darakht ki jarein paani aur roshni kam kar dete hain. Wahan mulch, gravel ya shade wale ground cover behtar hain.' },
      { q: 'Should the lawn be fed in winter?', a: 'No heavy feeding while warm-season grass is dormant; it cannot use it well. Resume when green growth returns in spring.' },
      { q: 'Islamabad me sardi me bagh ki kya dekhbhaal karein?', a: 'Sardi me tender paudon ko kore se bachayein, paani subah ke waqt kam dein aur jami hui ghaas par na chalein. Kora lage patte foran na kaatein; sardi guzarne ke baad sookhe hisse kaatein.' },
      { q: 'Do you offer a monthly maintenance plan in Islamabad?', a: 'Yes. Maintenance is agreed as a monthly plan after a Free Site Visit, with the tasks and visit frequency set by the size of the garden and the season. The plan lists the work for each month, so the owner knows what to expect before the rains and the winter.' },
      { q: 'Can you maintain a garden that has been left for months?', a: 'Yes. It is usually cleared in stages: safety and drainage first, then weeds and overgrowth, then lawn repair in a suitable season.' }
    ]
  }
};
