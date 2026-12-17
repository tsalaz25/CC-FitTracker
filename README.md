# FitTracker

One app for **WHAT YOU EAT** and **HOW YOU TRAIN**. FitTracker combines meal and macro tracking with workout logging and adds a progress tracker that ties the two together. One app for all gym goes needs. 

> **Status:** Early Development. The schema and code structure are in place; the app is being built now.

---

## Goals

- **Track Food and Training in one place.** You shouldn't need two apps to see whether your eating supports your training.
- **Plan Once, then just open the app.** Set your split and your macro targets ahead of time, and each day's workout and targets are ready for you.
- **See your Progress.** Weekly calories, progressive overload, body weight and personal records, all shown as graphs.

## What the app does

The home screen has five cards:

| Card | What it does |
|---|---|
| **EAT** | Rings on the card show today's Calories, Protein, Carbs and Fat. Open it to add food, see what you've eaten today, make custom foods, and see vitamins and minerals as bar graphs. |
| **TRAIN** | Shows the workout planned for today. Start it, or start any other saved workout. Logs every type of training: weightlifting, cardio and running, Hyrox and intervals. While you train you get a rest timer and the sets, reps and weight from last time. |
| **TRACK** | Workouts done this week, average calories this week, and average weight over the last 7 days. Open it for a 35-day history: tap any day to see the food you logged and the workout you did. Personal records live here too. |
| **TARGETS** | Set your daily macro targets, plan your split, and build up to 8 workouts. Splits can be a cycle (for example Push-Pull-Legs-Rest) or fixed days of the week. Macros can be the same every day, or set per split day for carb cycling. |
| **SETTINGS** | Theme and account (coming later). |

A Home button at the top of every screen takes you back to the home screen.

---

## Schema (version 1.1)

![FitTracker schema 1.1](schema/CC_Schema1.1.png)

Full notes: **[schema/CC_Notes1.1.md](schema/CC_Notes1.1.md)**. They cover every screen, every saved table, what changed from the first sketch ([1.0](schema/CC_Schema1.0.png)), and the open design decisions.

The three rules behind the design:

1. **Screens only save what the user actually does.** EAT saves food, the workout screens save sets, and TRACK saves body weight.
2. **Anything calculated is never typed in.** *Today's Plan* (today's workout and macro targets) is worked out from your plan rules and the date. *Daily Summaries* are recalculated every time food, a workout or a weight is saved.
3. **Save the raw records and calculate totals from them.** Every set of every exercise is stored, so volume, PRs and progression can be calculated later.

All data lives on the phone. A small server sits between the app and the food and exercise databases so the API keys never ship inside the app.

---

## Tech stack

| Part | Choice |
|---|---|
| Language | TypeScript everywhere |
| App | React Native + Expo, with Expo Router for navigation |
| Storage on the phone | SQLite (`expo-sqlite`) + Drizzle ORM |
| In-memory state | Zustand |
| Charts | Victory Native |
| Tests | Jest |
| Server (API proxy) | Hono on Cloudflare Workers |
| Repo layout | npm workspaces: `mobile/`, `server/`, `shared/` |

The folder layout and the reasons for each choice are in [STRUCTURE.md](STRUCTURE.md).

---

## Screenshots

*Coming once the app runs.*
