// Debug script for Chandigarh University Feedback Portal
const fs = require('fs');
const path = require('path');

// Debug configuration
const debugConfig = {
  port: 3000,
  host: '0.0.0.0',
  debug: true,
  verbose: true
};

// Debug utilities
class Debugger {
  constructor() {
    this.logs = [];
    this.errors = [];
    this.warnings = [];
  }

  log(message, data = null) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: 'LOG',
      message,
      data
    };
    this.logs.push(logEntry);
    console.log(`[DEBUG] ${message}`, data || '');
  }

  error(message, error = null) {
    const errorEntry = {
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      message,
      error: error?.stack || error
    };
    this.errors.push(errorEntry);
    console.error(`[ERROR] ${message}`, error || '');
  }

  warn(message, data = null) {
    const warningEntry = {
      timestamp: new Date().toISOString(),
      level: 'WARN',
      message,
      data
    };
    this.warnings.push(warningEntry);
    console.warn(`[WARN] ${message}`, data || '');
  }

  // Check file existence
  checkFiles() {
    const requiredFiles = ['index.html', 'styles.css', 'script.js'];
    const missingFiles = [];

    requiredFiles.forEach(file => {
      if (!fs.existsSync(file)) {
        missingFiles.push(file);
      }
    });

    if (missingFiles.length > 0) {
      this.error(`Missing required files: ${missingFiles.join(', ')}`);
      return false;
    }

    this.log('All required files found');
    return true;
  }

  // Validate HTML structure
  validateHTML() {
    try {
      const htmlContent = fs.readFileSync('index.html', 'utf8');

      // Basic HTML validation
      const hasDoctype = htmlContent.includes('<!DOCTYPE html>');
      const hasHtmlTag = htmlContent.includes('<html');
      const hasHeadTag = htmlContent.includes('<head>');
      const hasBodyTag = htmlContent.includes('<body>');
      const hasTitle = htmlContent.includes('<title>');

      if (!hasDoctype) this.warn('Missing DOCTYPE declaration');
      if (!hasHtmlTag) this.error('Missing <html> tag');
      if (!hasHeadTag) this.error('Missing <head> tag');
      if (!hasBodyTag) this.error('Missing <body> tag');
      if (!hasTitle) this.warn('Missing <title> tag');

      this.log('HTML validation completed');
      return hasDoctype && hasHtmlTag && hasHeadTag && hasBodyTag;
    } catch (error) {
      this.error('Error reading HTML file', error);
      return false;
    }
  }

  // Validate CSS
  validateCSS() {
    try {
      const cssContent = fs.readFileSync('styles.css', 'utf8');

      // Basic CSS validation
      const hasSelectors = cssContent.includes('{') && cssContent.includes('}');
      const hasProperties = cssContent.includes(':');
      const hasSemicolons = cssContent.includes(';');

      if (!hasSelectors) this.error('CSS file appears to be empty or invalid');
      if (!hasProperties) this.warn('CSS file may not contain valid properties');
      if (!hasSemicolons) this.warn('CSS file may have syntax issues');

      this.log('CSS validation completed');
      return hasSelectors;
    } catch (error) {
      this.error('Error reading CSS file', error);
      return false;
    }
  }

  // Validate JavaScript
  validateJS() {
    try {
      const jsContent = fs.readFileSync('script.js', 'utf8');

      // Basic JS validation
      const hasFunctions = jsContent.includes('function') || jsContent.includes('=>');
      const hasEventListeners = jsContent.includes('addEventListener');
      const hasConsoleLog = jsContent.includes('console.log');

      if (!hasFunctions) this.warn('JavaScript file may not contain functions');
      if (!hasEventListeners) this.warn('JavaScript file may not have event listeners');
      if (hasConsoleLog) this.log('Debug console.log statements found');

      this.log('JavaScript validation completed');
      return hasFunctions;
    } catch (error) {
      this.error('Error reading JavaScript file', error);
      return false;
    }
  }

  // Performance check
  checkPerformance() {
    const startTime = Date.now();

    // Simulate performance check
    setTimeout(() => {
      const endTime = Date.now();
      const duration = endTime - startTime;

      if (duration > 1000) {
        this.warn(`Performance check took ${duration}ms (slow)`);
      } else {
        this.log(`Performance check completed in ${duration}ms`);
      }
    }, 100);
  }

  // Generate debug report
  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      files: {
        html: this.validateHTML(),
        css: this.validateCSS(),
        js: this.validateJS()
      },
      logs: this.logs.length,
      errors: this.errors.length,
      warnings: this.warnings.length,
      summary: {
        total: this.logs.length + this.errors.length + this.warnings.length,
        success: this.errors.length === 0
      }
    };

    console.log('\n=== DEBUG REPORT ===');
    console.log(JSON.stringify(report, null, 2));
    console.log('===================\n');

    return report;
  }

  // Start debugging session
  start() {
    this.log('Starting debug session for Chandigarh University Feedback Portal');

    // Check files
    if (!this.checkFiles()) {
      this.error('Debug session failed - missing required files');
      return false;
    }

    // Validate files
    this.validateHTML();
    this.validateCSS();
    this.validateJS();

    // Performance check
    this.checkPerformance();

    // Generate report
    const report = this.generateReport();

    this.log('Debug session completed');
    return report.summary.success;
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Debugger;
}

// Run debugger if this file is executed directly
if (require.main === module) {
  const debugInstance = new Debugger();
  debugInstance.start();
}

console.log('Debug script loaded successfully!');
console.log('Use: node debug.js to run debugging session');
console.log('Use: npm run debug to start with Node.js inspector'); 