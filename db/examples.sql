-- Good Nudge "In the wild" examples: up to 2 real, well-known sites per principle, no company used twice.
-- Safe to run on its own in Neon > SQL Editor: it only touches the `examples` table, never `principles`.
-- Running it again replaces every example with the rows in this file.
-- (No foreign key to `principles` on purpose: db/schema.sql drops and recreates that table, which a foreign key would block.)

drop table if exists examples;
create table examples (
  principle_id int not null,
  position int not null check (position between 1 and 3),
  site text not null,
  description text not null check (char_length(description) <= 120),
  url text not null check (url like 'https://%'),
  domain text, -- the brand's own domain, used to fetch its logo from Brandfetch
  primary key (principle_id, position)
);

-- Anyone can read (the site only reads).

insert into examples (principle_id, position, site, description, url, domain) values
  (1, 1, 'Uber', 'Shows passengers preset tip amounts after a trip; the amounts shown shift how much they tip the driver.', 'https://www.uber.com', 'uber.com'),
  (1, 2, 'Zillow', 'Shows an automated home value estimate (Zestimate) on home listings.', 'https://www.zillow.com', 'zillow.com'),
  (2, 1, 'AMC Theatres', 'Prices a regular and a large popcorn about a dollar apart.', 'https://www.amctheatres.com', 'amctheatres.com'),
  (2, 2, 'Plusnet', 'Lists a broadband package that matches a faster one in every way except slower guaranteed speeds.', 'https://www.plus.net/broadband/', 'plus.net'),
  (3, 1, 'Shell', 'Posts US fuel prices ending in nine-tenths of a cent, such as $4.19 9/10.', 'https://www.shell.us/', 'shell.com'),
  (4, 1, 'Disney+ bundle', 'Sells Disney+, Hulu and HBO Max as a bundle, priced beside the saving versus buying each one separately.', 'https://www.hulu.com/disney-hulu-hbomax-bundle', 'disneyplus.com'),
  (5, 1, 'Chase Ultimate Rewards', 'Holds points earned on card spending in a separate balance, redeemable for cash, travel or gift cards.', 'https://www.chase.com/personal/credit-cards/ultimate-rewards', 'chase.com'),
  (5, 2, 'Monzo', 'Lets customers split money into named Pots, kept apart from their spending balance.', 'https://monzo.com/', 'monzo.com'),
  (6, 1, 'Fortnite', 'Prices in-game items in V-Bucks, a virtual currency bought with real money.', 'https://www.fortnite.com/', 'fortnite.com'),
  (6, 2, 'Klarna', 'Splits a purchase into four interest-free payments.', 'https://www.klarna.com/us/pay-in-4/', 'klarna.com'),
  (7, 1, 'Spotify', 'Offers new Premium subscribers a free trial before the monthly charge starts.', 'https://www.spotify.com/us/premium/', 'spotify.com'),
  (7, 2, 'Ulta Beauty', 'Gives a free gift when an order reaches a set spend or includes a named brand.', 'https://www.ulta.com', 'ulta.com'),
  (8, 1, 'DoorDash', 'Splits an order''s cost into subtotal, delivery fee, service fee and other fees before checkout.', 'https://www.doordash.com', 'doordash.com'),
  (8, 2, 'Ticketmaster', 'Adds mandatory fees on top of a ticket''s face value; US prices have shown them upfront since May 2025.', 'https://www.ticketmaster.com', 'ticketmaster.com'),
  (9, 1, 'Medicare Plan Finder', 'Shows each US beneficiary dozens of Medicare Advantage plans to compare, about 39 on average in 2026.', 'https://www.medicare.gov/plan-compare/', 'medicare.gov'),
  (10, 1, 'GOV.UK', 'Explains that employers must automatically enrol eligible workers into a pension, with the option to opt out.', 'https://www.gov.uk/workplace-pensions/joining-a-workplace-pension', 'gov.uk'),
  (10, 2, 'NHS Organ Donation', 'Explains England''s opt-out law: adults are treated as organ donors unless they record a decision not to donate.', 'https://www.organdonation.nhs.uk/uk-laws/organ-donation-law-in-england/', 'nhs.uk'),
  (11, 1, 'Squarespace', 'Shows monthly and annual prices and offers ''Pay annually to save up to 36%''.', 'https://www.squarespace.com/pricing', 'squarespace.com'),
  (13, 1, 'Google', 'Shows people in the EEA a screen to choose their search engine when setting up Chrome or Android.', 'https://www.google.com/chrome/choicescreen/', 'google.com'),
  (15, 1, 'Netflix', 'Ranks the most recommended titles first in each row, starting at the left.', 'https://help.netflix.com/en/node/100639', 'netflix.com'),
  (16, 1, 'Duolingo', 'Tracks daily-lesson streaks and offers Streak Freezes so learners don''t lose them.', 'https://blog.duolingo.com/how-duolingo-streak-builds-habit', 'duolingo.com'),
  (17, 1, 'Casper', 'Offers a 100-night mattress trial, with free returns allowed from night 30.', 'https://casper.com/mattresses/', 'casper.com'),
  (18, 1, 'Snapchat', 'Counts consecutive-day Snap Streaks and lets users restore a Streak they''ve lost.', 'https://newsroom.snap.com/keep-the-streak-with-restore', 'snapchat.com'),
  (19, 1, 'Zappos', 'Offers free US returns within 60 days for items in new condition.', 'https://www.zappos.com/returns-policy', 'zappos.com'),
  (20, 1, 'Allstate', 'Offers optional full glass coverage in some states, with no deductible on glass repairs.', 'https://www.allstate.com/resources/car-insurance/no-deductible-car-insurance', 'allstate.com'),
  (21, 1, 'Booking.com', 'Shows review scores from verified guests alongside each property listing.', 'https://www.booking.com/content/about.html', 'booking.com'),
  (21, 2, 'Trustpilot', 'Shows star ratings and review counts from customers on each business''s page.', 'https://www.trustpilot.com/about', 'trustpilot.com'),
  (22, 1, 'Healthline', 'Shows that each health article was reviewed by an expert from its Medical Network, with a review date.', 'https://www.healthline.com/about/process', 'healthline.com'),
  (22, 2, 'Which?', 'Awards Best Buy and Don''t Buy verdicts based on its own independent product tests.', 'https://www.which.co.uk/about-which/research-methods/testing', 'which.co.uk'),
  (23, 1, 'Airbnb', 'Shows hosts'' interests, work and languages on their profiles so guests can find common ground.', 'https://www.airbnb.com/help/article/3411', 'airbnb.com'),
  (24, 1, 'Dropbox', 'Gives free extra storage to both people when a friend signs up through a referral link.', 'https://www.dropbox.com/refer', 'dropbox.com'),
  (24, 2, 'Mailchimp', 'Offers a free plan for small mailing lists, with limits on contacts and monthly sends.', 'https://www.mailchimp.com/pricing/', 'mailchimp.com'),
  (26, 1, 'Amazon Lightning Deals', 'Sells Lightning Deals in limited quantities, with a gauge showing the percentage already claimed.', 'https://www.aboutamazon.com/news/retail/how-to-find-amazon-lightning-deals', 'amazon.com'),
  (27, 1, 'Nike SNKRS', 'Runs each sneaker draw for a set window, with a countdown clock showing the time left.', 'https://www.nike.com/help/a/nike-snkrs-draw', 'nike.com'),
  (28, 1, 'Costco', 'Offers some prices and services only to members, such as member-only fuel prices and travel deals.', 'https://www.costco.com/join-costco.html', 'costco.com'),
  (29, 1, 'Apple Watch', 'Shows progress toward daily Move, Exercise and Stand goals as rings that close when each goal is met.', 'https://www.apple.com/watch/close-your-rings/', 'apple.com'),
  (29, 2, 'Starbucks Rewards', 'Lets members track their progress toward the next reward level in the Starbucks app.', 'https://www.starbucks.com/rewards', 'starbucks.com'),
  (30, 1, 'Chipotle Rewards', 'Gives new members a free reward at sign-up, then counts points toward the next one.', 'https://www.chipotle.com/rewards', 'chipotle.com'),
  (31, 1, 'Genshin Impact', 'Sells ''wishes'' that give random in-game prizes, with set odds for each rarity.', 'https://genshin.hoyoverse.com/en/', 'hoyoverse.com'),
  (32, 1, 'Afterpay', 'Lets shoppers pay 25% at checkout and the rest in three payments every two weeks.', 'https://www.afterpay.com/en-US/how-it-works', 'afterpay.com'),
  (32, 2, 'Target Circle Card', 'Gives 5% off at checkout to shoppers who pay with a Target Circle card.', 'https://www.target.com/circlecard', 'target.com'),
  (33, 1, 'LinkedIn', 'Shows a profile level meter, from Beginner to All-star, that fills as members add sections.', 'https://www.linkedin.com/help/linkedin/answer/391', 'linkedin.com'),
  (33, 2, 'Shopify stores', 'Sends automatic emails after an abandoned checkout, with a link back to finish the order.', 'https://help.shopify.com/en/manual/orders/abandoned-checkouts', 'shopify.com'),
  (34, 1, 'Build-A-Bear Workshop', 'Lets customers build their own bear, choosing the plush, clothes, sounds, scents and accessories.', 'https://www.buildabear.com/bear-builder', 'buildabear.com'),
  (34, 2, 'IKEA', 'Offers online planners where customers design their own wardrobes, kitchens and desks from modules.', 'https://www.ikea.com/us/en/planners/', 'ikea.com'),
  (35, 1, 'TurboTax', 'Ends the tax-filing flow with a completion illustration.', 'https://turbotax.intuit.com/', 'turbotax.com'),
  (37, 1, 'Notion', 'Labels only its Business plan ''Recommended'' on the pricing page.', 'https://www.notion.com/pricing', 'notion.com'),
  (37, 2, 'Slack', 'Labels its Business+ plan ''Best value'' on the pricing page.', 'https://slack.com/pricing', 'slack.com'),
  (38, 1, 'Stripe', 'Cites the aesthetic-usability effect in its design talks and reports a 20% conversion lift from an email redesign.', 'https://stripe.com/sessions/2024/craft-and-beauty-the-business-value-of-form-in-function', 'stripe.com'),
  (41, 1, 'Sephora', 'Marks products with a ''Clean at Sephora'' seal when they are made without ingredients such as parabens.', 'https://sephoramy.zendesk.com/hc/en-us/articles/900006746063-What-are-Clean-at-Sephora-standards', 'sephora.com'),
  (43, 1, 'Domino''s', 'Shows each order moving through stages, from placed to out for delivery.', 'https://www.dominos.com/en/pages/order/', 'dominos.com'),
  (43, 2, 'KAYAK', 'Says it searches hundreds of travel sites at once to compare flights, hotels and cars.', 'https://www.kayak.com/c/help/about/', 'kayak.com');
