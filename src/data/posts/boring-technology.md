Every project starts with the same temptation: reach for the shiny new thing. A framework that shipped last week, a database with a manifesto, a language feature three people understand. It feels like progress. Often it's just risk wearing a nice hat.

I've come around to the opposite instinct — reach for boring technology first.

## What "boring" actually means

Boring doesn't mean bad. It means *proven*. Postgres, a plain REST API, a job queue that's existed for a decade — these are boring the way a bridge is boring. You don't want a bridge with surprising opinions.

The value is simple: someone has already hit the bug you're about to hit, written it up, and answered it on a forum at 2am. Boring technology comes with years of other people's pain already paid off.

> The best code is the code you never had to debug, because someone else already did.

## Where to spend your novelty budget

You only get so much novelty per project. Spend it where it matters:

- Spend it on the problem that's actually unique to your product.
- Save it on the stuff every app needs — auth, storage, deploys.
- Never spend it on three new things at once. When something breaks, you won't know which bet failed.

New tools are worth trying — I spin them up on weekends constantly. But there's a difference between playing with a tool and betting a deadline on it. Play on Saturday; ship on Monday with something that already works.

The unglamorous truth is that the interesting problems usually aren't in the framework. They're in the domain — the messy, specific thing your software is actually *for*. Boring tools get out of the way so you can spend your attention there.

Choose boring. Be interesting with what you build on top.
