-- Good Nudge "In the wild" examples: up to 3 real, well-known sites per principle.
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
  primary key (principle_id, position)
);

-- Anyone can read (the site only reads).

insert into examples (principle_id, position, site, description, url) values
  (7, 1, 'Amazon', 'Gives non-Prime shoppers free delivery once an order reaches a $35 minimum of eligible items.', 'https://www.amazon.com'),
  (7, 2, 'Spotify', 'Offers new Premium subscribers a $0 trial period before the monthly charge starts.', 'https://www.spotify.com/us/premium/'),
  (7, 3, 'Ulta Beauty', 'Gives a free item or set of items when an order reaches a set spend or includes a named brand.', 'https://www.ulta.com'),
  (8, 1, 'Ticketmaster', 'Charges mandatory fees on top of face value; US prices have included them upfront since May 2025.', 'https://www.ticketmaster.com'),
  (8, 2, 'DoorDash', 'Splits an order''s cost into subtotal, delivery fee, service fee and other fees shown before checkout.', 'https://www.doordash.com'),
  (8, 3, 'Airbnb', 'Adds host cleaning and Airbnb service fees to the nightly rate; totals shown by default since April 2025.', 'https://www.airbnb.com'),
  (5, 1, 'Starbucks', 'Customers load money onto a Starbucks card or app balance that is kept for spending at Starbucks only.', 'https://www.starbucks.com/'),
  (5, 2, 'Monzo', 'Monzo lets customers split money into named Pots inside their account, set aside from the spendable balance.', 'https://monzo.com/'),
  (5, 3, 'Chase Ultimate Rewards', 'Chase card spending earns points held in a separate balance, redeemable for cash, travel or gift cards.', 'https://www.chase.com/personal/credit-cards/ultimate-rewards'),
  (6, 1, 'Klarna', 'Klarna splits a purchase into four interest-free instalments, with the first taken when the order ships.', 'https://www.klarna.com/us/pay-in-4/'),
  (6, 2, 'Fortnite (Epic Games)', 'Fortnite prices items in V-Bucks, a virtual currency bought with real money, and deducts them from a balance.', 'https://www.fortnite.com/'),
  (6, 3, 'Amazon', 'Amazon''s 1-Click lets signed-in customers buy with one click using a stored card and address.', 'https://www.amazon.com/'),
  (3, 1, 'IKEA', 'Prices most of its low-cost home goods just under a whole dollar, such as $0.99, $12.99 and $39.99.', 'https://www.ikea.com/us/en/'),
  (3, 2, 'Netflix', 'Lists its subscription plans at $8.99, $19.99 and $26.99 a month, each just below a whole-dollar figure.', 'https://www.netflix.com/'),
  (3, 3, 'Shell', 'Fuel stations in the US typically post gasoline prices ending in nine-tenths of a cent, e.g. $4.19 9/10.', 'https://www.shell.us/'),
  (4, 1, 'Amazon', 'Shows a struck-through list or ''was'' price next to the current price so the sale price reads as a saving.', 'https://www.amazon.com/'),
  (4, 2, 'Disney+', 'Sells a three-service bundle priced beside a stated saving versus buying each service separately.', 'https://www.hulu.com/disney-hulu-hbomax-bundle'),
  (1, 1, 'Amazon', 'Shows a higher List Price (MSRP) or typical "was" price next to the current price and states the saving.', 'https://www.amazon.com'),
  (1, 2, 'Uber', 'Offers preset tip amounts after a ride, and the first amounts shown affect how much riders tip.', 'https://www.uber.com'),
  (2, 1, 'Plusnet', 'Lists a broadband package identical to a faster one except for slower guaranteed speeds.', 'https://www.plus.net/broadband/');
