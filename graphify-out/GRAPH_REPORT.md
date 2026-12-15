# Graph Report - CC-FitTracker  (2026-12-15)

## Corpus Check
- Corpus is ~632 words - fits in a single context window. You may not need a graph.

## Summary
- 87 nodes · 132 edges · 7 communities
- Extraction: 73% EXTRACTED · 25% INFERRED · 2% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.83)
- Token cost: 236,078 input · 0 output

## Community Hubs (Navigation)
- EAT Screen & Nutrition
- TARGETS Screen & Workout Split
- Home Hub & Navigation
- TRAIN & Training Program
- Home Interface Spec
- Planning: Splits & Macros
- Product Vision & Competitors

## God Nodes (most connected - your core abstractions)
1. `Homescreen Layout` - 14 edges
2. `TARGETS Layout (screen mockup)` - 12 edges
3. `TRAIN Layout (screen mockup)` - 12 edges
4. `EAT Screen Layout (wireframe)` - 10 edges
5. `Fit-Tracker App` - 8 edges
6. `Home Interface` - 8 edges
7. `TRACK Screen Layout Mockup` - 8 edges
8. `TRAIN Tab` - 7 edges
9. `Current Workouts Grid` - 7 edges
10. `TRACK Tab` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Home Interface` --references--> `Homescreen Layout`  [EXTRACTED]
  Claude.md → Images/Homescreen Layout.png
- `EAT Tab` --references--> `EAT Screen Layout (wireframe)`  [EXTRACTED]
  Claude.md → Images/EAT Layout.png
- `TRAIN Tab` --references--> `TRAIN Layout (screen mockup)`  [EXTRACTED]
  Claude.md → Images/TRAIN Layout.png
- `TRACK Tab` --references--> `TRACK Screen Layout Mockup`  [EXTRACTED]
  Claude.md → Images/TRACK Layout.png
- `TARGETS Tab` --references--> `TARGETS Layout (screen mockup)`  [EXTRACTED]
  Claude.md → Images/TARGETS Layout.png

## Hyperedges (group relationships)
- **Home Interface Five Sections** — claude_home_interface, claude_eat_tab, claude_train_tab, claude_track_tab, claude_targets_tab, claude_settings_tab [EXTRACTED 1.00]
- **Split-Cycle Driven Workout and Macro Planning** — claude_split_cycle, claude_carb_cycling, claude_daily_macro_targets, claude_train_tab, claude_planned_workouts [EXTRACTED 1.00]
- **Screen Layout Reference Images** — claude_app_appearance, images_homescreen_layout, images_eat_layout, images_train_layout, images_track_layout, images_targets_layout [EXTRACTED 1.00]
- **Food logging flow: add food -> log list -> calorie/macro summary** — images_eat_layout_add_food_button, images_eat_layout_food_log_list, images_eat_layout_calorie_rings, images_eat_layout_macro_detail_view [INFERRED 0.85]
- **Homescreen hub navigation to main sections** — images_homescreen_layout_eat_card, images_homescreen_layout_train_card, images_homescreen_layout_track_card, images_homescreen_layout_targets_card, images_homescreen_layout_settings_card [EXTRACTED 1.00]
- **Weekly target setting (EAT + TRAIN with static/cycle mode)** — images_targets_layout_weekly_eat_targets, images_targets_layout_weekly_train_targets, images_targets_layout_static_cycle_toggle [EXTRACTED 1.00]
- **Current 4-day workout split** — images_targets_layout_current_workouts, images_targets_layout_workout_chest, images_targets_layout_workout_legs, images_targets_layout_workout_back, images_targets_layout_workout_arms [EXTRACTED 1.00]
- **Eat/Train history dashboard with progress graphs** — images_track_layout_eat_history, images_track_layout_progress_graph, images_track_layout_train_history, images_track_layout_volume_graph [EXTRACTED 1.00]
- **Training block -> weekly cards -> lift targets** — images_track_layout_current_training_block, images_track_layout_week_card, images_track_layout_primary_lift_targets [EXTRACTED 1.00]
- **Start workout and record into recent history** — images_train_layout_start_planned_workout, images_train_layout_start_other_workout, images_train_layout_recent_workouts, images_train_layout_workout_entry [INFERRED 0.75]

## Communities (7 total, 0 thin omitted)

### Community 0 - "EAT Screen & Nutrition"
Cohesion: 0.15
Nodes (16): EAT Screen Layout (wireframe), Add Food Button, FitTracker Logo, Calorie Rings, Food Item Row (Cal, pro, carb, fat), List of All Food Eaten, Header Bar (FitTracker logo, EAT title, Home button), Home Button (+8 more)

### Community 1 - "TARGETS Screen & Workout Split"
Cohesion: 0.16
Nodes (15): Target Icon (PNG), TARGETS Card, TARGETS Layout (screen mockup), Current Workouts Grid, Quick View of Weekly EAT Targets, Header Bar (Logo, Title, Home Button), Home Button, Static / Cycle Toggle (+7 more)

### Community 2 - "Home Hub & Navigation"
Cohesion: 0.16
Nodes (14): App Appearance / Generic Layouts, Homescreen Layout, Stacked Card Hub Navigation Pattern, FitTracker Logo, Generic Graph Icon (PNG), Header Bar (FitTracker Logo + Home Button), Home Button, SETTINGS Card (+6 more)

### Community 3 - "TRAIN & Training Program"
Cohesion: 0.16
Nodes (14): TRAIN Card, Weight Icon (PNG), Current Training Block Panel, Main Targets for Primary Lift / Goal, Train History Card, Graph of Volume (Training), Program Week Card (Week 1-3), TRAIN Layout (screen mockup) (+6 more)

### Community 4 - "Home Interface Spec"
Cohesion: 0.21
Nodes (10): 35-Day History, Apple Fitness App, EAT Tab, Home Interface, Macro Rings (Cals, Protein, Carbs, Fat), Personal Records Section (planned), Progression Tracker, SETTINGS Tab (+2 more)

### Community 5 - "Planning: Splits & Macros"
Cohesion: 0.28
Nodes (7): Active Workout Tracking Screen (layout pending), Daily Macro Targets, Make Workout Screen (layout pending), Planned Workouts (up to 8), TARGETS Tab, TRAIN Tab, Training Types (Weightlifting, Cardio/Marathon, Hyrox, Interval)

### Community 6 - "Product Vision & Competitors"
Cohesion: 0.43
Nodes (7): Cronometer, Fit-Tracker App, Fit-Tracker Website, HEVY, Meal/Macro Tracking, MyFitnessPal, Workout/Training Tracking

## Ambiguous Edges - Review These
- `Calorie Rings` → `TARGETS Layout (screen mockup)`  [AMBIGUOUS]
  Images/Homescreen Layout.png · relation: shares_data_with
- `TARGETS Layout (screen mockup)` → `Start Planned Workout Button`  [AMBIGUOUS]
  Images/TRAIN Layout.png · relation: conceptually_related_to

## Knowledge Gaps
- **26 isolated node(s):** `Fit-Tracker Website`, `Apple Fitness App`, `Training Types (Weightlifting, Cardio/Marathon, Hyrox, Interval)`, `Active Workout Tracking Screen (layout pending)`, `Make Workout Screen (layout pending)` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 27 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Homescreen Layout` connect `Home Hub & Navigation` to `EAT Screen & Nutrition`, `TARGETS Screen & Workout Split`, `TRAIN & Training Program`, `Home Interface Spec`?**
  _High betweenness centrality (0.356) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Homescreen Layout` (e.g. with `Home Button` and `Stacked Card Hub Navigation Pattern`) actually correct?**
  _`Homescreen Layout` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Fit-Tracker Website`, `Apple Fitness App`, `Training Types (Weightlifting, Cardio/Marathon, Hyrox, Interval)` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `TRAIN Layout (screen mockup)` connect `TRAIN & Training Program` to `TARGETS Screen & Workout Split`, `Home Hub & Navigation`, `Planning: Splits & Macros`?**
  _High betweenness centrality (0.259) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `TARGETS Layout (screen mockup)` (e.g. with `Calorie Rings` and `TARGETS Card`) actually correct?**
  _`TARGETS Layout (screen mockup)` has 3 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Calorie Rings` and `TARGETS Layout (screen mockup)`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._
- **What is the exact relationship between `TARGETS Layout (screen mockup)` and `Start Planned Workout Button`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._