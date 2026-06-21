# Personal Task Manager

This is my ReactJS task manager project for the ICT104 assignment.

Student Name: Ashan Virantha  
Registration No: PSBUC/DIP/ICT/SL/26/LC/0020

## Project Details

- ReactJS with Vite
- Tailwind CSS for styling
- Functional components
- `useState` and `useEffect` hooks
- JSONPlaceholder API used for starter tasks
- Local storage used to save tasks

## Main Features

- Add a new task
- Select task priority
- Show error when task title is empty
- Mark task as completed or pending
- Delete a task
- Search tasks by title
- Filter tasks by All, Completed and Pending
- Save tasks after page refresh

## How to Run

1. Open the project folder in terminal.
2. Install packages:

```bash
npm install
```

3. Start the project:

```bash
npm run dev
```

4. Open the local URL shown in the terminal.

## Files

- `src/App.jsx` - main app logic
- `src/components/Header.jsx` - header section
- `src/components/Footer.jsx` - footer section
- `src/components/TaskForm.jsx` - add task form
- `src/components/TaskList.jsx` - task list
- `src/components/TaskItem.jsx` - single task item
- `src/components/SearchBar.jsx` - search input
- `src/components/FilterButtons.jsx` - filter buttons

## Note

The API data is loaded from JSONPlaceholder, but the task titles are changed to student task names.
