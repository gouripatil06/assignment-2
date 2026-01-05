# Assignment 2: To-Do List Application

## Description
A fully functional To-Do List application built with HTML, CSS, and JavaScript. This project demonstrates DOM manipulation, local storage handling, and event handling capabilities.

## Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styling with animations and responsive design
- **JavaScript (Vanilla)**: DOM manipulation, local storage, and event handling
- **Local Storage API**: Persistent data storage

## Features
- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Edit existing tasks
- ✅ Delete individual tasks
- ✅ Filter tasks (All, Active, Completed)
- ✅ Clear completed tasks
- ✅ Clear all tasks
- ✅ Task count display
- ✅ Persistent storage using Local Storage
- ✅ Responsive design for all devices
- ✅ Smooth animations and transitions
- ✅ Modern dark theme matching portfolio design

## File Structure
```
assignment-2/
├── index.html      # Main HTML file
├── styles.css      # Custom CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Run
1. Open `index.html` in a web browser
2. No build process or server required
3. All functionality works offline
4. Tasks are automatically saved to browser's local storage

## Usage
1. **Add Task**: Type a task in the input field and click "Add Task" or press Enter
2. **Complete Task**: Click the checkbox next to a task to mark it as complete
3. **Edit Task**: Click the edit button (✏️) to modify a task
4. **Delete Task**: Click the delete button (🗑️) to remove a task
5. **Filter Tasks**: Use the filter buttons (All, Active, Completed) to view specific tasks
6. **Clear Completed**: Remove all completed tasks at once
7. **Clear All**: Remove all tasks (with confirmation)

## Technical Implementation

### DOM Manipulation
- Dynamic creation and removal of task elements
- Real-time updates to the task list
- Event delegation for efficient event handling
- Dynamic class toggling for visual states

### Local Storage
- Tasks are automatically saved to `localStorage` after every operation
- Data persists across browser sessions
- JSON serialization for complex data structures
- Error handling for storage operations

### Event Handling
- Click events for buttons and checkboxes
- Keyboard events (Enter key for adding tasks)
- Change events for checkboxes
- Confirmation dialogs for destructive actions

## Challenges & Solutions

### Challenge 1: Local Storage Handling
- **Problem**: Ensuring data persists correctly and handling edge cases
- **Solution**: Implemented try-catch blocks, JSON parsing validation, and fallback to empty array

### Challenge 2: DOM Manipulation Performance
- **Problem**: Efficiently updating the DOM without performance issues
- **Solution**: Used efficient DOM methods, minimized reflows, and implemented smooth animations

### Challenge 3: State Management
- **Problem**: Keeping UI in sync with data state
- **Solution**: Centralized state management with a single source of truth and reactive rendering

### Challenge 4: User Experience
- **Problem**: Providing clear feedback for user actions
- **Solution**: Implemented notification system, confirmation dialogs, and visual feedback

## Reflection
This project improved my understanding of:
- **DOM Manipulation**: Creating, updating, and removing elements dynamically
- **Local Storage API**: Persisting data in the browser
- **Event Handling**: Managing user interactions effectively
- **State Management**: Maintaining application state
- **User Experience**: Creating intuitive and responsive interfaces
- **Error Handling**: Gracefully handling edge cases and errors

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Structure
Tasks are stored as objects with the following structure:
```javascript
{
    id: "unique-timestamp-id",
    text: "Task description",
    completed: false,
    createdAt: "ISO date string"
}
```

## Security Considerations
- HTML escaping to prevent XSS attacks
- Input validation and sanitization
- Confirmation dialogs for destructive actions

## Future Enhancements
- Task categories/tags
- Due dates and reminders
- Task priorities
- Drag and drop reordering
- Export/import functionality
- Dark/light theme toggle
- Task search functionality

## Credits
- Design inspiration from modern portfolio themes
- Google Fonts (Space Grotesk): https://fonts.google.com/

