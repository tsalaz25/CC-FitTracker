This file is the running record for Claude Code to reference to help me buld the "Fit-Tracker" app and website. 

APP FUNCTIONALITY
1. This app is going to function like a combination of 'MyFitnessPal' / 'Cronometer' AND 'HEVY'. This app Conbines the 2 related ideas of Meal/macro Tracking and Workout/Trining Tracking. 
2. There will also be a Progression Tracker for the user. Traking things like Weekly Calorie Intake, Progressive Overload Traking, Weight Tracking, ect. 
3. There will be a Home Interface with 5 Sections: Eat, Train, Track, Targets, Setting. The details are below.
    EAT: Have a card on the screen. Click on the Card and the APP opens an interface where you can ADD food for the day, SEE what you have eaten already, See you Goals in more Detail (Vitamins and Minerals) on their on Bart Graphs rather than in the Rings on the Home Screen. The Card on the home screen will have Rings for Total Cals, Protein, Carbs and Fat that will quickly show the user where they are at on the Day. 
    
    TRAIN: This card will display the workout the User planned for this day. Clicking on this tab will allow users begin a workout (Either the one Planned for the Day OR another already planned workout) and track necessary info for all types of trining (Weightlifting, Cardio/Marathon, Hyrox, Interval, ect.) These are seperate and since some people workouts change week to week or they want to do a different workout. When a workout is started there shoud also be a rest timer for the user. 
    
    TRACK: This Card Display Workouts Completed this Week, The Average Calorie Intake this Week, and the Average Weight from the last 7 days. Opeening this card will show the history of the user for the last 35 Days. Click on a Day and the History will show what the user Logged in the EAT tab, The workout the user completed that day. Since this is all Data, we can use Graphs to have a clean interface. 
    
    TARGETS: Targets allows the user Select Daily Macro Targets, Pplan their Workout Split, and Plan the specific Workouts. Some Splits work in cycles, for example a 3 day split would be Uppper-Lower-Rest OR a 4 day split would be Push-Pull-Legs-Rest. Other splits are based on the day of the week (or a 7 Day split). To Account for this we let the user set their Split Cycle. This functionality is for the TRAIN Tab to be able to have the planned workout already ready to go. The other element works in the sam way. Some user will want to carb cycle so we can set specific macro goals for different days. This will be related to the split cycle. So for a specific planned workout the user can set specific goals for that day OR they can have a static target they want to reach everyday. 
    
    SETTINGS: This allows the user to pick theme for now and see their account. For now we dont have this functinality so we can just make the card and have the click take us to a blank screen. 

WEBSITE FUNCTIONALITY
1. Leave blank for now... We will work on this when we finish the app. 

APP Appearance. 
In the project repo, there are Going to be Genic Layouts of how each Screen should be layed-out. We will choose appearances and themes on the finishing touches later. These Image's loactions are below:
-Home Screen: CC-FitTracker/Images/Homescreen Layout
-EAT Screen: CC-FitTracker/Images/EAT Layout
-TRAIN Screen: CC-FitTracker/Images/TRAIN Layout
-TRACK Screen: CC-FitTracker/Images/TRACK layout
-TARGETS Screen: CC-FitTracker/Images/TARGETS Layout

I Still need to make Layouts for the ACTIVE WORKOUT TRACKING screen,  the MAKE WORKOUT screen, and I need to Add a Personal Records section for the TRACK Screen... But the idea is now noted for the layouts. 

APP Schemas
Locations: CC-FitTracker/schema/ (CC_Schema<version>.png + CC_Notes<version>.md). 1.0 = first sketch, 1.1 = current

1.0 Notes
-Home SCREEN: needs to Talk to all other Screens to Access them. Setting not included yet. The Home Button on the top right of every Screen serves the purpose of navigating back to the homescreen reguardless of where you are in the app. 
-EAT SCREEN: Inferface for user to Access nutrition Database For Tracking Food, Creating New Custom Foods, and Tracking Daily Calories. 
    Connections
    1. EAT <> Food Databse: Needs to Talk to a Database to get macros for the food the user is eating. Need to Send Request and Recieve.  
    2. EAT > Local Storage: Needs to Send today current logged food to Storage. Will need to pull today Target Macros from Local Storage.  
-TRAIN SCREEN: Interface for users to Track their workouts as they workout. Keeps track of SetsXReps and Time taken to complete the workout. When a Workout is active this screen will become the Active. When active the user shuld be able to so The last workouts Set-Reps-Weight somwehere on the screen for quick viewing.
    Connections
    1. TRAIN <> Local Storage: Needs to query the Local Storage to find the workouts they have planned. Sends the Volume data and the time back to Stoage.
-TRACK SCREEN: Interface for seeing data and progression. Sends Daily stats to Local Storage in a compact form. Must be a compact form because this is where most of the data movement is. 
    Connections
    1. TRACK <> LOCAL: Query Data for traking and visualizatoin on this screen. 
TARGETS SCREEN: Interface for user to plan Workout, Set Goals and Create up to 8 Workouts. 
    Connections
    1. TARGETS <> Local Storage: Send the Plan for the day to storage for other Screens/interface to use. 
    2. TARGETS <> Exercise Database: Needs to query database for exercises the user wants to perform during their workout. 
