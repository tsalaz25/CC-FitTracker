# CC_Notes1.1 — FitTracker App Schema

Goes with: `CC_Schema1.1.png`
Builds on: `CC_Schema1.0.png` and the "1.0 Notes" in `Claude.md`

## Big idea
1. **Screens only save what the user actually does.** EAT saves food, the workout screens save sets, and TRACK saves body weight.
2. **Anything calculated is never typed in.** "Today's Plan" and the daily stats are worked out by the app from saved data, so they're correct even if the user never opens TARGETS or TRACK.
3. **Save the raw records and calculate totals from them.** Store every set of every exercise. Volume, PRs and progression can all be calculated from those sets later.

---

## What changed from 1.0

| # | 1.0 | 1.1 | Why |
|---|-----|-----|-----|
| 1 | TRACK sends daily stats to storage | TRACK only **reads**. A Daily Summary update runs every time food, a set or a weight is saved | If the user never opens TRACK, no stats would be saved for that day |
| 2 | TARGETS sends "the plan for the day" to storage | TARGETS saves **Plan Rules**. The app calculates **Today's Plan** from those rules and the date | TARGETS only runs when it's opened, so it can't send a plan for every day |
| 3 | TRAIN sends volume + time | ACTIVE WORKOUT saves **every set** (and distance, pace and rounds for cardio) | Needed for "last time's sets", PRs and progressive overload |
| 4 | Home only navigates | Home also **reads** Today's Plan and Daily Summaries | The Home cards show the macro rings, today's workout and weekly stats |
| 5 | Body weight is never entered | TRACK has a **"log today's weight"** button | The 7-day average weight needs data |
| 6 | The app holds the API keys | **Your Server** holds the keys and forwards searches | Anyone can pull a key out of an installed app |
| 7 | Only TARGETS talks to the Exercise DB | MAKE WORKOUT **and** ACTIVE WORKOUT search exercises | So you can swap or add an exercise in the middle of a workout |
| 8 | Custom foods have no home | **My Foods** stores custom foods plus foods you've already searched | EAT searches it first and keeps working offline |
| 9 | Not covered | **Active Workout** is saved after every set | The workout survives the app closing; the rest timer keeps running in the background |
| 10 | Not covered | **Cloud Sync (later)** box | The account and website need it, so decide on it before building storage |

---

## Screens

| Screen | Job | Reads | Writes | Internet |
|---|---|---|---|---|
| **HOME** | Cards + navigation; the Home button on every screen returns here | Today's Plan, Daily Summaries | — | — |
| **EAT** | Add food, see today's log, see vitamins and minerals as bar graphs | Today's Plan (macro targets), Food Log, My Foods | Food Log, My Foods | Food search |
| **TRAIN** | Show today's planned workout; start it or a different one | Today's Plan, Workout Templates | — | — |
| **ACTIVE WORKOUT** *(layout pending)* | Log sets as you go, rest timer, show last time's sets | Workout Sessions (last sets) | Active Workout → Workout Sessions when finished | Exercise search |
| **TRACK** | Weekly stats, 35-day history, graphs, PRs | Daily Summaries, Workout Sessions, Food Log, Body Weight | Body Weight | — |
| **TARGETS** | Split cycle and macro targets (the same every day, or set per day) | Plan Rules | Plan Rules | — |
| **MAKE WORKOUT** *(layout pending)* | Build up to 8 workouts | Workout Templates | Workout Templates | Exercise search |
| **SETTINGS** | Theme and account (blank screen for now) | — | — | — |

---

## Local storage (what gets saved)

| Table | Fields | Written by |
|---|---|---|
| **Food Log** | date, meal, food, amount, calories, protein, carbs, fat (+ vitamins/minerals if the API has them) | EAT |
| **My Foods** | custom foods + foods you've already searched | EAT |
| **Plan Rules** | split cycle (ordered list of workouts / rest days), cycle start date, macro mode (static or per day), macro targets | TARGETS |
| **Workout Templates** | up to 8: name, type (lifting / cardio / Hyrox / interval), exercises, target sets/reps or distance/time | MAKE WORKOUT |
| **Active Workout** | the workout in progress, saved after every set | ACTIVE WORKOUT |
| **Workout Sessions** | date, template, type, start/end time; **each set**: exercise, reps, weight. Cardio: distance, time, pace, rounds | ACTIVE WORKOUT (when finished) |
| **Body Weight Log** | date, weight | TRACK |
| **Daily Summaries** | one row per day: calories, protein, carbs, fat, workout done (y/n + name), volume, weight | Daily Summary update |

**Keep all your history.** 35 days is only how much the TRACK screen shows. PRs and long-term progress need everything.

---

## Calculated (never typed in)

**Today's Plan** = Plan Rules + Workout Templates + today's date (+ the skipped-day rule)
- Works out which split day it is today → today's workout + today's macro targets
- Used by Home, EAT and TRAIN

**Daily Summary update**
- Runs whenever a food, a finished workout or a weight is saved
- Recalculates that day's row in Daily Summaries
- Used by Home and TRACK; this is the "compact form" from 1.0

---

## OPEN DECISIONS (Tomas to decide)

1. ✅ **DECIDED 2026-12-17: follows the calendar** (`domain/todaysPlan.ts`). **Skipped days on a cycle split.** On Push-Pull-Legs-Rest, if Monday is skipped, is Tuesday Pull (follows the calendar) or still Push (follows completed workouts)? This also decides which macro targets EAT shows that day.
2. ✅ **DECIDED 2026-12-17: follows the plan**; a different workout doesn't move the cycle or the day's macros (follows from 1). **Doing a different workout.** If "Start Other Workout" is used, do the cycle and that day's macros follow the planned workout or the one actually done?
3. **Where body weight is logged.** TRACK is used in this schema. A quick-log button on the Home card is another option.
4. **Cardio / Hyrox / interval.** Which fields does each type need (distance, pace, rounds, heart rate)? Settle this before designing ACTIVE WORKOUT.
5. **Local only vs cloud sync.** The account and website need sync. Decide before building storage.
6. **Which food and exercise APIs to use.** This decides what the server forwards and whether vitamins and minerals are available.
7. ✅ **DECIDED 2026-12-17: 4 a.m. cutoff on the phone's local clock** (`domain/dates.ts`). **What counts as "today".** If food is logged after midnight, does it count for the day before? Also decide how time zones are handled.

---

## Still to do
- Layouts for ACTIVE WORKOUT and MAKE WORKOUT
- The Personal Records section on TRACK
- A Settings screen (later)
