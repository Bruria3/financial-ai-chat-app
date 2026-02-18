# Yedidia Reznik Financial Solutions — Product

## The idea: **Your financial calendar — what to do when**

The chat is the entry point. The user enters **their details** (goals, situation, what they have, what they want). We have a **body of practices** (financial and investment best practices — you’ll provide these later). From that we build something no one else gives them: **a very clear, personalized calendar** — what to do now, what to do next, and **when to talk to Yedidia** (and about what).

So it’s not just Q&A. It’s: **your details + your history + our practices → your roadmap.** One place where they see: *do this now, do this in 2 weeks, talk to Yedidia before this milestone, review this in 6 months*, etc.

---

## How it works (vision)

1. **User talks to the chat**  
   They share details: goals (e.g. wedding fund, retirement), timeline, what they have saved, risk comfort, family situation, etc. Over time we have **their history** (what they said, what they did, where they are).

2. **We have the practices**  
   You provide **many practices** in financial and investment planning — when to do what, in what order, what to prepare before talking to an advisor, when to review, when to rebalance, tax timing, etc. These are the “rules” we use to build the calendar.

3. **We generate their calendar**  
   From **user details + user history + practices**, the system produces a **clear, time-based plan** for that person:
   - **What to do now** — the next 1–3 concrete steps.
   - **What to do when** — over the next weeks/months (e.g. “in 2 weeks do X”, “before the end of the quarter do Y”).
   - **When to talk to Yedidia** — specific moments (e.g. “schedule a call with Yedidia before you open the account”, “review with Yedidia after you have 6 months of statements”).
   - Optional: **why** (tied to the practices) so it doesn’t feel random.

4. **Calendar is visible and updateable**  
   They see it in the app (list or calendar view). As they do things or add more details in the chat, we **update** the calendar so it always reflects: what’s done, what’s next, when to talk to Yedidia.

5. **Email the plan**  
   The user can **enter their email** (in the app or in the chat). We send them an **email with their plan** — the same calendar: what to do now, what to do when, when to talk to Yedidia. So they have it in their inbox and can share or print it easily.

---

## What we need from you later

- **Many practices** in financial and investment planning: what to do when, in what order, when to involve an advisor (Yedidia), when to review, etc.  
  We’ll feed these into the system so the generated calendar is based on your real-world process, not generic advice.

---

## What we build (high level)

| Piece | What it does |
|-------|----------------|
| **Chat** | User enters and updates details; we capture history. (Already in place.) |
| **Practices (later)** | Your list of practices; we store and use them to drive the calendar logic. |
| **Calendar engine** | Takes user profile + history + practices → produces “what to do when” and “when to talk to Yedidia.” |
| **Calendar UI** | Shows the user their plan: now, next, and when to talk to Yedidia (and about what). |
| **Email the plan** | User can enter their email; we send them the plan by email (same content as the calendar) so they have it in their inbox. |
| **Updates** | As they chat or mark things done, the calendar refreshes so it stays current. |

---

## Summary

- **Chat** = where they enter details and we keep their history.  
- **Your practices** = the “what to do when” rules (you’ll provide later).  
- **Output** = a **very clear calendar** for that user: what to do now, what to do when, and **when to talk to Yedidia** (and why at that time).  
- **Breaking** = one place that turns “my situation + best practices” into a simple, personalized timeline instead of scattered advice.

When you’re ready, we’ll add the practices and then design the calendar engine and UI step by step.
