# Debugging Setup for Chandigarh University Feedback Portal

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Run Debug Session
```bash
npm run debug
```

## 🔧 Available Debug Commands

### Development Commands
- `npm start` - Start live server on port 3000
- `npm run dev` - Development mode with hot reload
- `npm run debug` - Run Node.js debugger with inspector

### Code Quality Commands
- `npm run lint` - Run all linters (HTML, CSS, JS)
- `npm run lint:html` - Validate HTML structure
- `npm run lint:css` - Check CSS syntax and style
- `npm run lint:js` - Validate JavaScript code
- `npm run format` - Format all code files

## 🛠️ Debugging Tools Installed

### 1. **ESLint** - JavaScript Debugging
- Syntax error detection
- Code style enforcement
- Best practices validation
- Unused variable detection

### 2. **Stylelint** - CSS Debugging
- CSS syntax validation
- Style consistency checks
- Property validation
- Vendor prefix warnings

### 3. **HTMLHint** - HTML Debugging
- HTML structure validation
- Tag validation
- Attribute checking
- Accessibility warnings

### 4. **Prettier** - Code Formatting
- Automatic code formatting
- Consistent indentation
- Quote standardization
- Semicolon management

### 5. **Live Server** - Development Server
- Hot reload functionality
- Auto-refresh on file changes
- Local development server
- Browser synchronization

### 6. **Custom Debug Script** - Project Validation
- File existence checks
- Basic validation
- Performance monitoring
- Debug reports

## 🎯 VS Code Debugging

### Debug Configurations
1. **Launch Chrome** - Debug in Chrome browser
2. **Launch Firefox** - Debug in Firefox browser
3. **Debug Node.js** - Debug custom debug script
4. **Attach to Chrome** - Attach to running Chrome instance
5. **Debug with Live Server** - Combined debugging

### How to Use VS Code Debugger
1. Set breakpoints in your code
2. Press F5 or go to Run and Debug
3. Select your debug configuration
4. Start debugging session

### Debugging Tips
- Use `console.log()` for quick debugging
- Set breakpoints in browser DevTools
- Use VS Code's debug console
- Check the Problems panel for linting errors

## 🔍 Browser Debugging

### Chrome DevTools
1. Open DevTools (F12)
2. Go to Sources tab
3. Set breakpoints in your JavaScript
4. Use Console for debugging
5. Check Network tab for requests

### Firefox Developer Tools
1. Open Developer Tools (F12)
2. Use Debugger tab
3. Set breakpoints in JavaScript
4. Use Console for logging
5. Check Network monitor

## 📊 Debug Reports

### Running Debug Script
```bash
node debug.js
```

### What the Debug Script Checks
- ✅ File existence validation
- ✅ HTML structure validation
- ✅ CSS syntax validation
- ✅ JavaScript functionality
- ✅ Performance metrics
- ✅ Error reporting

### Sample Debug Output
```
[DEBUG] Starting debug session for Chandigarh University Feedback Portal
[DEBUG] All required files found
[DEBUG] HTML validation completed
[DEBUG] CSS validation completed
[DEBUG] JavaScript validation completed
[DEBUG] Performance check completed in 45ms
[DEBUG] Debug session completed

=== DEBUG REPORT ===
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "files": {
    "html": true,
    "css": true,
    "js": true
  },
  "logs": 6,
  "errors": 0,
  "warnings": 0,
  "summary": {
    "total": 6,
    "success": true
  }
}
===================
```

## 🐛 Common Debugging Scenarios

### 1. Form Not Submitting
- Check browser console for errors
- Verify form validation
- Check event listeners
- Validate required fields

### 2. Styling Issues
- Use browser inspector
- Check CSS specificity
- Verify media queries
- Test responsive design

### 3. JavaScript Errors
- Check console for errors
- Set breakpoints in code
- Use debugger statement
- Validate function calls

### 4. Performance Issues
- Use browser performance tools
- Check network requests
- Monitor memory usage
- Analyze loading times

## 📝 Debugging Best Practices

### 1. Use Console Logging
```javascript
console.log('Debug info:', data);
console.error('Error occurred:', error);
console.warn('Warning message');
console.table(arrayData);
```

### 2. Set Breakpoints
- Click line numbers in VS Code
- Use `debugger;` statement
- Set conditional breakpoints
- Use logpoints for logging

### 3. Check Network
- Monitor API calls
- Check file loading
- Verify CDN resources
- Analyze request timing

### 4. Validate Code
- Run linters regularly
- Check for syntax errors
- Validate HTML structure
- Test cross-browser compatibility

## 🔧 Troubleshooting

### Common Issues
1. **Port already in use** - Change port in package.json
2. **Linting errors** - Run `npm run format` to fix
3. **Browser cache** - Hard refresh (Ctrl+F5)
4. **File not found** - Check file paths and names

### Getting Help
1. Check browser console for errors
2. Run debug script for validation
3. Use VS Code Problems panel
4. Check network tab for failed requests

## 📚 Additional Resources

- [Chrome DevTools Documentation](https://developers.google.com/web/tools/chrome-devtools)
- [Firefox Developer Tools](https://developer.mozilla.org/en-US/docs/Tools)
- [VS Code Debugging](https://code.visualstudio.com/docs/editor/debugging)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Stylelint Rules](https://stylelint.io/user-guide/rules/)

---

**Happy Debugging! 🐛✨** 