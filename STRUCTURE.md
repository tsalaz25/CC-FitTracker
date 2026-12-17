# CC 1.1 — FitTracker code structure

This follows `schema/CC_Schema1.1.png` and `CC_Notes1.1.md`.
Every file starts out blank except for a header saying its **JOB**, what it **READS**, and what it **WRITES**.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript** everywhere | One language for the app, the server and the shared types. The compiler catches mismatched data shapes between layers. |
| App framework | **React Native + Expo** | One codebase for iOS and Android. Expo handles builds, the simulator, OTA updates, notifications (rest timer) and SQLite, so you don't need native Xcode/Gradle work to start. |
| Navigation | **Expo Router** | File-based routes: `app/eat/add-food.tsx` *is* the `/eat/add-food` screen, so the folder tree is the screen map. |
| Local database | **SQLite** (`expo-sqlite`) + **Drizzle ORM** | Real relational tables with transactions and indexes. The data is relational (sessions → sets, history queries by date range), which a key-value store would make painful. Drizzle gives typed queries and generated migrations. |
| UI state | **Zustand** | Small, hook-based store for state that lives in memory, such as the active workout. Saved data lives in SQLite, not here. |
| Charts | **Victory Native** (on Skia) | Fast native charts for the TRACK screen. |
| Tests | **Jest** | Unit tests for the pure `domain/` logic. |
| Server | **Hono** on **Cloudflare Workers** | A tiny TypeScript API proxy that keeps the food/exercise API keys secret. Free tier, no servers to manage. |
| Repo | **npm workspaces** monorepo: `mobile/`, `server/`, `shared/` | The app and the server import the same `shared/api.ts` types. |

## Layers (who may talk to who)

```
app/ (screens)  ─┬─▶ hooks/ ──▶ domain/ (pure logic)
                 ├─▶ components/ (UI only, props in, events out)
                 ├─▶ state/ (Zustand, in-memory)
                 ├─▶ services/ ──▶ server ──▶ food / exercise APIs
                 └─▶ repositories/ ──▶ db/ (SQLite)
```

Rules:
1. **Only `repositories/` touches the database.** Screens never write SQL.
2. **`domain/` is pure:** no React, no database, no network. You pass data in and get data out, which makes it easy to unit-test. The one exception is `dailySummary.ts`, because it *is* the "runs on every save" step.
3. **`components/` only render what they're given (props)** and report user actions back up. They don't load data themselves.
4. **Every save of food, a workout or a weight calls `dailySummary.recompute(date)`** (CC_Notes1.1, change #1).
5. **No API keys in `mobile/`.** Anything under `EXPO_PUBLIC_` ships inside the app.

## Tree

```
CC-FitTracker/
├── STRUCTURE.md                  ← this file
├── shared/
│   └── api.ts                    types shared by app + server
├── server/                       API proxy (holds the keys)
│   └── src/
│       ├── index.ts
│       ├── env.ts
│       ├── routes/       foods.ts · exercises.ts
│       ├── providers/    foodProvider.ts · exerciseProvider.ts
│       └── middleware/   rateLimit.ts
└── mobile/                       Expo app
    ├── app/                      SCREENS (Expo Router: file = route)
    │   ├── _layout.tsx           root: DB + theme + navigation
    │   ├── index.tsx             HOME
    │   ├── eat/          index · add-food · custom-food
    │   ├── train/        index · active (ACTIVE WORKOUT)
    │   ├── track/        index · [date] (day detail)
    │   ├── targets/      index · workout/[id] (MAKE WORKOUT)
    │   └── settings/     index
    └── src/
        ├── components/   shared UI + eat/ train/ track/ targets/
        ├── db/           client · schema · migrations/
        ├── repositories/ one file per storage table (8 tables)
        ├── domain/       todaysPlan · dailySummary · volume · personalRecords · weekStats · dates · types · __tests__/
        ├── services/     apiClient · foodSearch · exerciseSearch · restTimer
        ├── state/        activeWorkoutStore · settingsStore
        ├── hooks/        useTodaysPlan · useWeekStats · useLiveQuery
        ├── theme/        tokens
        └── config/       env
```

## Mapping to CC_Schema1.1

| Schema box | Code |
|---|---|
| Screens (APP INTERFACE) | `mobile/app/*` |
| LOCAL STORAGE tables | `mobile/src/db/schema.ts` + `mobile/src/repositories/*` |
| TODAY'S PLAN | `mobile/src/domain/todaysPlan.ts` (+ `hooks/useTodaysPlan.ts`) |
| DAILY SUMMARY UPDATE | `mobile/src/domain/dailySummary.ts` |
| YOUR SERVER | `server/` |
| FOOD / EXERCISE DATABASE API | `server/src/providers/*` |
| CLOUD SYNC (later) | not in 1.1 |

## Next step (1.2)
Run the Expo and Hono setup tools to create the config files (`package.json`, `tsconfig.json`, `app.json`, `drizzle.config.ts`, `wrangler.toml`), install the dependencies, then fill in `db/schema.ts` and `domain/todaysPlan.ts` first. Everything else depends on those two.
