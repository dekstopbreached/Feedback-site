# ESLint Troubleshooting Guide

## 🚨 "Code Language or Not Defined" Error

This error typically occurs when ESLint cannot properly parse or understand your JavaScript code. Here are the most common causes and solutions:

### 1. **PowerShell Execution Policy Issue**

**Problem**: PowerShell blocks npm/npx execution
```
npx : File C:\Program Files\nodejs\npx.ps1 cannot be loaded because running scripts is disabled on this system.
```

**Solution**: Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 2. **ESLint Configuration Issues**

**Problem**: ESLint can't find proper configuration
**Solution**: Check your `.eslintrc.json` file:

```json
{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": [
    "eslint:recommended"
  ],
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "script"
  },
  "globals": {
    "document": "readonly",
    "window": "readonly",
    "console": "readonly"
  }
}
```

### 3. **Missing Dependencies**

**Problem**: ESLint or its plugins not installed
**Solution**: Install dependencies manually:

```bash
# If npm install fails due to PowerShell policy:
# 1. Open Command Prompt (not PowerShell)
# 2. Navigate to your project folder
# 3. Run:
npm install eslint --save-dev
npm install eslint-config-prettier --save-dev
npm install prettier --save-dev
```

### 4. **File Type Recognition**

**Problem**: VS Code doesn't recognize file types
**Solution**: Add to `.vscode/settings.json`:

```json
{
  "files.associations": {
    "*.js": "javascript",
    "*.html": "html",
    "*.css": "css"
  },
  "eslint.validate": ["javascript"],
  "eslint.workingDirectories": ["."]
}
```

### 5. **Common ESLint Errors and Fixes**

#### Error: "Parsing error: Unexpected token"
**Cause**: ESLint can't parse modern JavaScript syntax
**Fix**: Update parser options:

```json
{
  "parserOptions": {
    "ecmaVersion": 2021,
    "sourceType": "script"
  }
}
```

#### Error: "Variable is not defined"
**Cause**: ESLint doesn't know about browser globals
**Fix**: Add browser environment:

```json
{
  "env": {
    "browser": true,
    "es2021": true
  }
}
```

#### Error: "Function is not defined"
**Cause**: ESLint doesn't recognize built-in functions
**Fix**: Add globals:

```json
{
  "globals": {
    "console": "readonly",
    "document": "readonly",
    "window": "readonly",
    "setTimeout": "readonly",
    "setInterval": "readonly"
  }
}
```

### 6. **Alternative Solutions**

#### Option A: Use Command Prompt Instead of PowerShell
```cmd
# Open Command Prompt and run:
cd C:\Users\Ayush\chandigarh-university-feedback
npm install
npx eslint script.js
```

#### Option B: Use VS Code ESLint Extension
1. Install "ESLint" extension in VS Code
2. Open your JavaScript file
3. Check the Problems panel for ESLint errors

#### Option C: Manual ESLint Installation
```bash
# In Command Prompt:
npm install -g eslint
eslint script.js
```

### 7. **Quick Fix Commands**

#### Fix PowerShell Execution Policy:
```powershell
# Run as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Reinstall Dependencies:
```bash
# In Command Prompt
rmdir /s node_modules
del package-lock.json
npm install
```

#### Test ESLint:
```bash
# In Command Prompt
npx eslint script.js --no-eslintrc --config .eslintrc.json
```

### 8. **VS Code Integration**

Add to `.vscode/settings.json`:
```json
{
  "eslint.enable": true,
  "eslint.validate": ["javascript"],
  "eslint.workingDirectories": ["."],
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### 9. **Debug ESLint Configuration**

Create `debug-eslint.js`:
```javascript
// Test ESLint configuration
const testVar = 'test';

function testFunc() {
  console.log('ESLint test');
  return testVar;
}

testFunc();
```

Run: `npx eslint debug-eslint.js`

### 10. **Common Issues Summary**

| Error | Cause | Solution |
|-------|-------|----------|
| "Cannot find module" | Missing dependencies | `npm install` |
| "Parsing error" | Wrong parser config | Update `.eslintrc.json` |
| "Variable not defined" | Missing globals | Add to `globals` section |
| "Execution policy" | PowerShell restriction | Use Command Prompt or fix policy |
| "Language not defined" | File type not recognized | Check VS Code settings |

### 11. **Emergency Fix**

If nothing works, create a minimal `.eslintrc.json`:
```json
{
  "env": {
    "browser": true,
    "es2021": true
  },
  "extends": "eslint:recommended",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "script"
  },
  "rules": {}
}
```

### 12. **Testing Your Setup**

Run these commands in order:
```bash
# 1. Check Node.js
node --version

# 2. Check npm
npm --version

# 3. Install dependencies
npm install

# 4. Test ESLint
npx eslint script.js

# 5. Test with debug script
node debug.js
```

---

**If you're still having issues:**
1. Try using Command Prompt instead of PowerShell
2. Check if Node.js is properly installed
3. Verify all files are in the correct location
4. Use VS Code's built-in ESLint extension 