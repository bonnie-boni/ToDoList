# TaskFlow - Responsive To-Do List Web App

A beautiful, responsive to-do list application built with vanilla HTML, CSS, and JavaScript. Features a modern dark theme with colorful task cards inspired by contemporary web design.

## 🌟 Features

### ✅ Core Functionality
- **Add Tasks**: Create new tasks with a simple form interface
- **Mark as Done**: Move tasks from "Not Done" to "Done" with a single click
- **Delete Tasks**: Remove tasks from either list
- **Slider Navigation**: Toggle between "Not Done" and "Done" pages
- **Colored Task Cards**: Each task gets a randomly assigned color from a curated palette

### 🎨 Design
- **Dark Theme**: Modern dark UI with purple/blue accents
- **Color Palette**: Extracted from the provided screenshot (purple, blue, teal, orange, pink, green)
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Card-based UI**: Clean, modern card design with hover effects
- **Gradient Accents**: Beautiful gradient backgrounds and effects

### 🛠 Technical Features
- **Vanilla JavaScript**: No frameworks or external dependencies
- **Local Storage**: Persistent data storage in the browser
- **API Integration**: Ready for backend API integration with simulated endpoints
- **Environment Configuration**: Uses .env file for API endpoints
- **Keyboard Shortcuts**: Ctrl+Enter to add tasks, Alt+Tab to switch pages
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful error handling with user feedback

## 📁 File Structure

```
/
├── index.html          # Main HTML file with embedded styles and scripts
├── styles.css          # Separate CSS file
├── script.js           # Separate JavaScript file
├── .env               # Environment configuration
└── README.md          # This file
```

## 🚀 Getting Started

### Quick Start (Single File)
1. Open `index.html` in any modern web browser
2. Start adding tasks immediately!

### Development Setup (Separate Files)
1. Clone or download the project files
2. Create the following file structure:
   ```
   todo-app/
   ├── index.html
   ├── styles.css
   ├── script.js
   ├── .env
   └── README.md
   ```
3. Update `index.html` to link external files:
   ```html
   <link rel="stylesheet" href="styles.css">
   <script src="script.js"></script>
   ```
4. Serve the files using a local server (recommended for development)

### Environment Configuration
Update the `.env` file with your actual API endpoints:
```bash
ADD_TASK_API=https://your-api.com/tasks
MARK_DONE_API=https://your-api.com/tasks/{id}/complete
FETCH_TASKS_API=https://your-api.com/tasks
DELETE_TASK_API=https://your-api.com/tasks/{id}
API_KEY=your_actual_api_key
```

## 🎯 Usage

### Adding Tasks
1. Type your task in the input field
2. Click "Add Task" or press Ctrl+Enter
3. Task appears in the "Not Done" section with a random color

### Managing Tasks
- **Complete Task**: Click the "✓ Done" button to move to completed tasks
- **Delete Task**: Click the "🗑 Delete" button to remove permanently
- **Switch Views**: Use the toggle switch or Alt+Tab to switch between pages

### Keyboard Shortcuts
- `Ctrl/Cmd + Enter`: Add task (when input is focused)
- `Alt + Tab`: Switch between Not Done and Done pages

## 🎨 Color Palette

The app uses a carefully selected color palette extracted from the provided screenshot:

- **Primary Background**: `#1a1b23` (Dark navy)
- **Secondary Background**: `#2a2d3a` (Dark gray)
- **Accent Purple**: `#8b5cf6` (Violet)
- **Accent Blue**: `#3b82f6` (Blue)
- **Accent Teal**: `#06b6d4` (Cyan)
- **Accent Orange**: `#f97316` (Orange)
- **Accent Pink**: `#ec4899` (Pink)
- **Accent Green**: `#10b981` (Emerald)

## 📱 Responsive Breakpoints

- **Desktop**: `> 768px` - Full grid layout with multiple columns
- **Tablet**: `≤ 768px` - Adjusted spacing and single column on smaller screens
- **Mobile**: `≤ 480px` - Optimized for mobile interaction with compact design

## 🔧 Customization

### Changing Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
    --accent-purple: #your-color;
    --accent-blue: #your-color;
    /* ... */
}
```

### Adding New Task Colors
Update the colors array in `script.js`:
```javascript
const colors = ['purple', 'blue', 'teal', 'orange', 'pink', 'green', 'your-new-color'];
```

Then add corresponding CSS classes in `styles.css`.

### API Integration
Replace the simulated API calls in `script.js` with actual fetch requests:
```javascript
async function addTaskToAPI(taskData) {
    const response = await fetch(ENV.ADD_TASK_API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${ENV.API_KEY}`
        },
        body: JSON.stringify(taskData)
    });
    return response.json();
}
```

## 🛡 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on multiple devices
5. Submit a pull request

## ✨ Future Enhancements

- [ ] Drag and drop task reordering
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Search and filter functionality
- [ ] Dark/light theme toggle
- [ ] Export tasks to different formats
- [ ] Task collaboration features
- [ ] Progressive Web App (PWA) support

## 📞 Support

For questions or issues, please open an issue on the repository or contact the development team.

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**