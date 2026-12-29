Habit Tracker
=============

A single-page app to create daily habits, mark them complete, follow streaks and earn milestones.

Features
========
Register, log in and log out. Each user sees only their own habits.
Add, edit and delete habits, with a name and colour (delete asks for confirmation).
Mark a habit done for today, or undo it. A new day starts as not done.
Current and longest streak for each habit.
Progress circle for today's completion.
Three milestones: first habit, 7-day streak, 50 completions.
Framer Motion animations and a responsive layout.
Data is kept in LocalStorage.

    npm install
    npm run dev

Open the localhost address it prints.

Note: Data is saved in LocalStorage under `habit-tracker-v1`.

How to use
==========
Create an account
username:user
password:user@123
then login
Enter a habit, select a colour and click Add habit.
Click Mark as done when you complete it. Click again to undo.
Use Edit or Delete to manage a habit.

Project Structure
=================

src/
  main.jsx               app entry, Redux Provider
  index.css              Tailwind and shared styles
  dates.js               date and streak calculations
  components/
    Auth.jsx             register and login
    Dashboard.jsx        main page, progress, milestones
    HabitForm.jsx        add and edit form
    HabitCard.jsx        one habit
  store/
    index.js             store setup and LocalStorage
    authSlice.js         users and current login
    habitsSlice.js       habits and longest streak
    trackingSlice.js     completed dates
    achievementsSlice.js earned milestones

How it works
============

Data flow: a click dispatches a Redux action, the slice updates the state, the screen re-renders and the state is saved.

Stored data (key habit-tracker-v1):

Current streak: consecutive completed days up to today. If today isn't done yet, it counts up to yesterday.

Longest streak: the longest run of consecutive completed dates. Undoing a tick recalculates it.

Daily reset: nothing is deleted. A new date is simply not in the completed list.



