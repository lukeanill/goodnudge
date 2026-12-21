-- Content QA fixes (December 2026). Safe to run once in Neon > SQL Editor; nothing else changes.
-- Each update only applies if the field still has its old text, so running it twice does nothing.
-- db/schema.sql and db/examples.sql already contain the same fixes.

begin;

-- #14 TfL and #35 Alton Towers: "riders" wording (fixed in the files earlier)
update examples set description = 'Caps daily and weekly pay-as-you-go fares, so passengers just tap in and out instead of choosing a ticket.' where principle_id = 14 and site = 'Transport for London';
update examples set description = 'Takes photos of guests during a ride and offers them to collect as they leave it.' where principle_id = 35 and site = 'Alton Towers';

-- #1 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A fake price is misleading and degrades trust.' where id = 1 and dark_pattern_reason = 'A fake price is misleading, and degrades trust.';

-- #2 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A fake option steers shoppers and feels sneaky once noticed.' where id = 2 and dark_pattern_reason = 'A fake option steers shoppers, and feels sneaky once noticed.';

-- #8 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Hidden fees deceive shoppers and destroy trust.' where id = 8 and dark_pattern_reason = 'Hidden fees deceive shoppers, and destroy trust.';

-- #10 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Shoppers get charged without meaning to and feel tricked.' where id = 10 and dark_pattern_reason = 'Shoppers get charged without meaning to, and feel tricked.';

-- #11 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Selective facts mislead shoppers and erode trust when found out.' where id = 11 and dark_pattern_reason = 'Selective facts mislead shoppers, and erode trust when found out.';

-- #13 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Burying options costs shoppers money and feels unfair.' where id = 13 and dark_pattern_reason = 'Burying options costs shoppers money, and feels unfair.';

-- #14 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Deliberate friction traps shoppers and breeds resentment.' where id = 14 and dark_pattern_reason = 'Deliberate friction traps shoppers, and breeds resentment.';

-- #15 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A biased badge misleads shoppers and damages credibility.' where id = 15 and dark_pattern_reason = 'A biased badge misleads shoppers, and damages credibility.';

-- #16 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Fear of loss rushes shoppers and can feel pushy.' where id = 16 and dark_pattern_reason = 'Fear of loss rushes shoppers, and can feel pushy.';

-- #18 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Moving the goalposts exploits effort already spent and breaks trust.' where id = 18 and dark_pattern_reason = 'Moving the goalposts exploits effort already spent, and breaks trust.';

-- #19 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Hidden conditions mislead shoppers and damage trust.' where id = 19 and dark_pattern_reason = 'Hidden conditions mislead shoppers, and damage trust.';

-- #20 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Selling fake peace of mind wastes money and erodes trust.' where id = 20 and dark_pattern_reason = 'Selling fake peace of mind wastes money, and erodes trust.';

-- #21 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Fake numbers deceive shoppers and destroy credibility.' where id = 21 and dark_pattern_reason = 'Fake numbers deceive shoppers, and destroy credibility.';

-- #22 reason: drop comma before "and"
update principles set dark_pattern_reason = 'An unbacked claim misleads shoppers and damages credibility.' where id = 22 and dark_pattern_reason = 'An unbacked claim misleads shoppers, and damages credibility.';

-- #23 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Disguised ads deceive shoppers and destroy trust.' where id = 23 and dark_pattern_reason = 'Disguised ads deceive shoppers, and destroy trust.';

-- #24 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Turning a gift into pressure feels pushy and annoys shoppers.' where id = 24 and dark_pattern_reason = 'Turning a gift into pressure feels pushy, and annoys shoppers.';

-- #26 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Fake scarcity deceives shoppers and destroys trust.' where id = 26 and dark_pattern_reason = 'Fake scarcity deceives shoppers, and destroys trust.';

-- #27 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A fake deadline deceives shoppers and breaks trust.' where id = 27 and dark_pattern_reason = 'A fake deadline deceives shoppers, and breaks trust.';

-- #28 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Locking deals behind a fee feels exclusionary and pushes spending.' where id = 28 and dark_pattern_reason = 'Locking deals behind a fee feels exclusionary, and pushes spending.';

-- #29 reason: drop comma before "and"
update principles set dark_pattern_reason = 'It pushes shoppers to overspend and feels manipulative.' where id = 29 and dark_pattern_reason = 'It pushes shoppers to overspend, and feels manipulative.';

-- #30 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Hidden expiry rules frustrate shoppers and erode loyalty.' where id = 30 and dark_pattern_reason = 'Hidden expiry rules frustrate shoppers, and erode loyalty.';

-- #32 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A quick reward hides a long-term cost and can lead to debt.' where id = 32 and dark_pattern_reason = 'A quick reward hides a long-term cost, and can lead to debt.';

-- #33 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Pressuring for personal data feels intrusive and erodes trust.' where id = 33 and dark_pattern_reason = 'Pressuring for personal data feels intrusive, and erodes trust.';

-- #34 reason: drop comma before "and"
update principles set dark_pattern_reason = 'A surprise fee exploits the effort shoppers put in and feels unfair.' where id = 34 and dark_pattern_reason = 'A surprise fee exploits the effort shoppers put in, and feels unfair.';

-- #36 reason: drop comma before "and"
update principles set dark_pattern_reason = 'It quietly steers shoppers and can hide better options.' where id = 36 and dark_pattern_reason = 'It quietly steers shoppers, and can hide better options.';

-- #38 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Fake results mislead shoppers and lead to disappointment.' where id = 38 and dark_pattern_reason = 'Fake results mislead shoppers, and lead to disappointment.';

-- #39 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Constant tracking feels creepy and erodes trust.' where id = 39 and dark_pattern_reason = 'Constant tracking feels creepy, and erodes trust.';

-- #41 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Vague claims exploit beliefs and spread misinformation.' where id = 41 and dark_pattern_reason = 'Vague claims exploit beliefs, and spread misinformation.';

-- #42 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Missing info stops informed choices and erodes trust.' where id = 42 and dark_pattern_reason = 'Missing info stops informed choices, and erodes trust.';

-- #43 reason: drop comma before "and"
update principles set dark_pattern_reason = 'Faking effort is misleading and feels cheap when noticed.' where id = 43 and dark_pattern_reason = 'Faking effort is misleading, and feels cheap when noticed.';

-- #5 usual phrase is buyer's remorse
update principles set dark_pattern_reason = 'It softens spending, which can lead to buyer''s remorse.' where id = 5 and dark_pattern_reason = 'It softens spending, which can lead to buyer''s regret.';

-- #6 reason now matches the example (nothing is hidden)
update principles set dark_pattern_reason = 'Splitting the price makes it feel smaller, which can push shoppers into debt.' where id = 6 and dark_pattern_reason = 'Hiding the real cost encourages debt, and causes regret later.';

-- #6 Payment Decoupling is a technique, not another name
update principles set aka = '{}' where id = 6;

-- #9 Hick's Law is a related law, not a synonym
update principles set aka = array['Paradox of Choice']::text[] where id = 9;

-- #11 make the dark example about framing
update principles set dark_pattern_example = 'The store says ''97% saw fewer breakouts'' instead of ''29 of 30 testers'', hiding how small the trial was.' where id = 11 and dark_pattern_example = 'The store says ''97% saw fewer breakouts'' but hides that only 30 people were tested.';

-- #16 healthy example differed only by timing
update principles set healthy_example = 'The store reminds shoppers about their $5 credit in plain terms, with no countdown or ''Don''t lose it!'' alarm.' where id = 16 and healthy_example = 'The store reminds shoppers about their $5 credit a week before it expires.';

-- #25 Title Case like the other names
update principles set aka = array['Foot-in-the-Door']::text[] where id = 25;

-- #34 Effort Justification is a different effect
update principles set aka = '{}' where id = 34;

-- #35 old reason contradicted peak-end
update principles set dark_pattern_reason = 'A nice ending distracts from the hassle shoppers hit later, when they try to return something.' where id = 35 and dark_pattern_reason = 'A nice ending masks a poor experience that shoppers remember later.';

-- #37 make the dark example about visual stand-out
update principles set dark_pattern_example = 'The store makes its $40 premium plan the only bright, highlighted card, though most shoppers need the cheaper one.' where id = 37 and dark_pattern_example = 'The store labels its $40 premium plan ''Most popular'' when it isn''t.';

-- #37 reason to match the new dark example
update principles set dark_pattern_reason = 'Making the pricier plan stand out steers shoppers to overspend.' where id = 37 and dark_pattern_reason = 'A false label misleads shoppers, and damages trust.';

-- #3 Shell: "$4.19 9/10" was confusing
update examples set description = 'Posts US fuel prices that end in nine-tenths of a cent, so a sign showing $4.19 really means almost $4.20.' where principle_id = 3 and position = 1 and description = 'Posts US fuel prices ending in nine-tenths of a cent, such as $4.19 9/10.';

-- #4 Disney+ bundle: awkward wording
update examples set description = 'Sells Disney+, Hulu and HBO Max together and shows how much that saves compared with paying for each one.' where principle_id = 4 and position = 1 and description = 'Sells Disney+, Hulu and HBO Max as a bundle, priced beside the saving versus buying each one separately.';

-- #5 Tesco: too many nouns in a row
update examples set description = 'Saves Christmas Savers members'' Clubcard vouchers all year, then sends them in November for Christmas shopping.' where principle_id = 5 and position = 1 and description = 'Holds Christmas Savers members'' loyalty vouchers all year, then sends them in November for the Christmas shop.';

-- #6 Klarna: add a subject
update examples set description = 'Lets shoppers split a purchase into four interest-free payments.' where principle_id = 6 and position = 2 and description = 'Splits a purchase into four interest-free payments.';

-- #9 Medicare: the 39 figure was from KFF, not the link, and is already dated
update examples set description = 'Lets people on Medicare compare dozens of Medicare Advantage plans.' where principle_id = 9 and position = 1 and description = 'Shows each US beneficiary dozens of Medicare Advantage plans to compare, about 39 on average in 2026.';

-- #10 NHS: describe the default, not an explainer
update examples set description = 'Treats adults in England as organ donors under an opt-out law, unless they record a decision not to donate.' where principle_id = 10 and position = 2 and description = 'Explains England''s opt-out law: adults are treated as organ donors unless they record a decision not to donate.';

-- #12 Direct Line: easier to read
update examples set description = 'Offers three levels of car cover (Silver, Gold and Platinum), from basic cover to every extra.' where principle_id = 12 and position = 1 and description = 'Offers three levels of car cover, Silver, Gold and Platinum, from simple cover to all extras.';

-- #12 Direct Line: old link redirects
update examples set url = 'https://www.directline.com/car-cover' where principle_id = 12 and position = 1 and url = 'https://www.directline.com/car-cover/essentials';

-- #15 Skyscanner: old link redirects
update examples set url = 'https://skyscannerpartnersupport.zendesk.com/hc/en-us/articles/360002917673-How-does-Skyscanner-determine-the-best-itinerary-order' where principle_id = 15 and position = 2 and url = 'https://skyscannerpartnersupport.zendesk.com/hc/en-us/articles/360002917673-How-are-itineraries-organized-';

-- #16 Hilton: match the source
update examples set description = 'Lets Honors points expire after 24 months with no earning or redeeming.' where principle_id = 16 and position = 2 and description = 'Cancels loyalty points after 24 months without any earning or redeeming activity.';

-- #17 Casper: "from night 30" read oddly
update examples set description = 'Offers a 100-night mattress trial; after a 30-night adjustment period, customers can return it for free.' where principle_id = 17 and position = 1 and description = 'Offers a 100-night mattress trial, with free returns allowed from night 30.';

-- #17 Tesla: source is from 2024
update examples set description = 'Has given some owners a free 30-day trial of its Full Self-Driving (Supervised) software.' where principle_id = 17 and position = 2 and description = 'Gives some owners a free 30-day trial of its Full Self-Driving (Supervised) software.';

-- #20 Allstate: repair or replace
update examples set description = 'Offers optional full glass coverage in some states, with no deductible to repair or replace glass.' where principle_id = 20 and position = 1 and description = 'Offers optional full glass coverage in some states, with no deductible on glass repairs.';

-- #22 Which?: you don't "award" a Don't Buy
update examples set description = 'Gives products Best Buy or Don''t Buy verdicts based on its own independent tests.' where principle_id = 22 and position = 2 and description = 'Awards Best Buy and Don''t Buy verdicts based on its own independent product tests.';

-- #25 Strava: distance goals don't post to the feed
update examples set description = 'Lets subscribers set weekly, monthly or annual distance goals and track their progress toward them.' where principle_id = 25 and position = 2 and description = 'Lets subscribers set weekly, monthly or yearly distance goals and posts to the feed when they hit one.';

-- #26 Amazon: don't repeat the site name
update examples set description = 'Sells some deals in limited quantities, with a gauge showing the percentage already claimed.' where principle_id = 26 and position = 1 and description = 'Sells Lightning Deals in limited quantities, with a gauge showing the percentage already claimed.';

-- #29 Starbucks: don't repeat the site name
update examples set description = 'Shows members how close they are to their next reward in its app.' where principle_id = 29 and position = 2 and description = 'Lets members track their progress toward the next reward level in the Starbucks app.';

-- #31 Genshin: wishes are bought with in-game currency
update examples set description = 'Lets players spend in-game currency on ''wishes'' that give random characters and items, with published odds.' where principle_id = 31 and position = 1 and description = 'Sells ''wishes'' that give random in-game prizes, with set odds for each rarity.';

-- #33 LinkedIn: old link redirects
update examples set url = 'https://www.linkedin.com/help/linkedin/answer/a594698/' where principle_id = 33 and position = 1 and url = 'https://www.linkedin.com/help/linkedin/answer/391';

-- #38 Stripe: one talk, not talks
update examples set description = 'Cites the aesthetic-usability effect in a design talk and reports a 20% conversion lift from an email redesign.' where principle_id = 38 and position = 1 and description = 'Cites the aesthetic-usability effect in its design talks and reports a 20% conversion lift from an email redesign.';

-- #38 Headspace: US spelling like the rest
update examples set description = 'Uses a warm illustration style and color scheme so its meditation app feels friendly.' where principle_id = 38 and position = 2 and description = 'Uses a warm illustration style and colour scheme so its meditation app feels friendly.';

-- #39 Coca-Cola: "16 years" will date
update examples set description = 'Tours its branded Christmas truck around the UK every winter.' where principle_id = 39 and position = 1 and description = 'Tours its branded Christmas truck around the UK every winter, as it has for 16 years.';

-- #39 Intel: wordy
update examples set description = 'Plays a five-note sound logo, nicknamed the ''bong'', at the end of its ads.' where principle_id = 39 and position = 2 and description = 'Uses a five-note sound logo, known as the ''bong'', which it calls its signature sound.';

-- #40 Cinnabon: "weak hoods" read oddly
update examples set description = 'Places ovens near the front of its shops so the smell of baking drifts out to passers-by.' where principle_id = 40 and position = 1 and description = 'Places ovens near store entrances, with weak hoods, so the smell of baking drifts out.';

-- #40 Singapore Airlines: US spelling like the rest
update examples set description = 'Uses a signature scent, Batik Flora, in its lounges and service centers to evoke a warm welcome.' where principle_id = 40 and position = 2 and description = 'Uses a signature scent, Batik Flora, in lounges and service centres to evoke its warm welcome.';

-- Replacement examples for the weak ones the QA found (researched and approved)
-- #2 Decoy Effect: Wendy's
update examples set site = 'Wendy''s', description = 'Prices a medium combo a dollar above a small, while the large costs only 50 cents more than the medium.', url = 'https://www.yahoo.com/lifestyle/articles/clever-way-fast-food-chains-234000067.html', domain = 'wendys.com' where principle_id = 2 and position = 1;

-- #2 Decoy Effect: Plusnet
update examples set site = 'Plusnet', description = 'Lists a Full Fibre 300 package identical to Full Fibre 500 except for slower guaranteed speeds.', url = 'https://www.which.co.uk/policy-and-insight/article/decoy-offers-and-consumer-choice-arLiU9B2jXYW', domain = 'plus.net' where principle_id = 2 and position = 2;

-- #4 Price Relativity: CarGurus
update examples set site = 'CarGurus', description = 'Rates each used-car listing from Great Deal to Overpriced by comparing its price with comparable cars nearby.', url = 'https://www.cargurus.com/about/how-cargurus-works', domain = 'cargurus.com' where principle_id = 4 and position = 2;

-- #18 Sunk Cost Fallacy: Call of Duty
update examples set site = 'Call of Duty', description = 'Sells a premium Battle Pass whose rewards players unlock with XP they earn as they keep playing.', url = 'https://support.activision.com/black-ops-7/articles/black-ops-7-battle-pass', domain = 'callofduty.com' where principle_id = 18 and position = 1;

-- #24 Reciprocity: Wikipedia
update examples set site = 'Wikipedia', description = 'Asks readers to donate if the free encyclopedia has given them $5 worth of knowledge.', url = 'https://donate.wikimedia.org/', domain = 'wikipedia.org' where principle_id = 24 and position = 1;

-- #30 Endowed Progress Effect: Delta Air Lines
update examples set site = 'Delta Air Lines', description = 'Gives some co-brand cardmembers a $2,500 MQD Headstart toward Medallion status each year.', url = 'https://www.americanexpress.com/en-us/credit-cards/credit-intel/mqd-headstart-and-boost/', domain = 'delta.com' where principle_id = 30 and position = 1;

-- #35 Peak-End Rule: KLM
update examples set site = 'KLM', description = 'Gives business class passengers a Delft Blue miniature house filled with genever at the end of each flight.', url = 'https://www.point.me/insights/klm-business-class-what-its-like-and-how-to-fly-for-less/', domain = 'klm.com' where principle_id = 35 and position = 1;

-- #36 Serial Position Effect: California Secretary of State
update examples set site = 'California Secretary of State', description = 'Rotates the order of candidates on statewide ballots so each gets more than one chance at the top.', url = 'https://www.sos.ca.gov/elections/randomized-alphabet', domain = 'sos.ca.gov' where principle_id = 36 and position = 2;

-- #43 Labor Illusion: ChatGPT
update examples set site = 'ChatGPT', description = 'Lets users follow a deep research task''s progress as it runs, then shows an activity history of the work.', url = 'https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt', domain = 'chatgpt.com' where principle_id = 43 and position = 2;

-- #28 Exclusivity: Raya
update examples set site = 'Raya', description = 'Runs as a private membership community that people must apply to join.', url = 'https://rayatheapp.com/', domain = 'rayatheapp.com' where principle_id = 28 and position = 1;

-- #40 Priming: Whole Foods Market
update examples set site = 'Whole Foods Market', description = 'Greets shoppers with fresh flowers as they walk in, a cue that signals the food is fresh too.', url = 'https://wtop.com/business-finance/2022/07/the-surprising-reason-supermarkets-sell-flowers/', domain = 'wholefoodsmarket.com' where principle_id = 40 and position = 2;

commit;
