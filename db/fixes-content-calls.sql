-- Two content calls from the QA review (December 2026). Run once in Neon > SQL Editor; running it twice does nothing.
-- db/schema.sql already contains the same text.

begin;

-- #9 Choice Overload: the old example only hurt the store; now the overload is used to steer shoppers.
update principles set
  dark_pattern_example = 'The store shows all 140 foundation shades on one page and tags the priciest one ''Best match'', so tired shoppers just pick it.',
  dark_pattern_reason = 'It overwhelms shoppers on purpose, then steers them to the priciest shade.'
where id = 9 and dark_pattern_example = 'The store shows all 140 foundation shades on one huge page.';

-- #3 Charm Pricing: the good nudge now contrasts with .99 pricing.
update principles set healthy_example = 'The store uses round prices, like $20, so shoppers see the real cost at a glance.'
where id = 3 and healthy_example = 'The store uses $19.99 pricing but shows the full total clearly at checkout.';

commit;
