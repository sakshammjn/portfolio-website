There's a debugging skill nobody teaches because it sounds insulting: read the error message. All of it. Slowly.

I've lost more hours than I'll admit skimming a stack trace, deciding what I *thought* was wrong, and fixing that instead. The error was right there the whole time, spelling out the answer in plain language while I argued with it.

## The pattern

It usually goes like this. Something breaks, you feel a flash of certainty — "oh, it's the database connection" — and you're off: changing config, restarting things, googling symptoms. Twenty minutes later you scroll back up and the very first line says:

```
NullReferenceException: 'user' was null at Checkout.cs:42
```

Not the database. Line 42. A null user. The message knew. You just didn't look.

## A slower loop that's actually faster

Now I make myself do a boring little checklist before touching anything:

- Read the **last** line — the actual exception — and the first line of *my* code in the trace.
- Say what it claims out loud: "it says user is null on line 42."
- Only *then* form a theory.

It feels slower. It isn't. The fast-feeling loop — guess, change, rerun — is exactly how you lose an afternoon to a typo.

> Most bugs aren't mysteries. They're messages you skipped.

Modern errors are trying so hard to help: stack traces, line numbers, suggested fixes, sometimes a link to the exact answer. Treating them as noise to scroll past is like ignoring a map because you're sure you know the way.

So the unglamorous move — the one that separates a calm debugger from a frantic one — is to slow down for ten seconds and actually read. The computer already told you what's wrong. Believe it.
