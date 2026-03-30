#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const SNIPPETS_FILE = path.join(process.env.HOME, '.snippy_data.json');

// Initialize snippets file if it doesn't exist
function initSnippets() {
  if (!fs.existsSync(SNIPPETS_FILE)) {
    fs.writeFileSync(SNIPPETS_FILE, JSON.stringify({}, null, 2));
  }
}

// Load snippets from file
function loadSnippets() {
  try {
    const data = fs.readFileSync(SNIPPETS_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return {};
  }
}

// Save snippets to file
function saveSnippets(snippets) {
  fs.writeFileSync(SNIPPETS_FILE, JSON.stringify(snippets, null, 2));
}

// Save a new snippet
function saveSnippet(name, code) {
  const snippets = loadSnippets();
  snippets[name] = {
    code,
    created: new Date().toISOString(),
    language: 'javascript'
  };
  saveSnippets(snippets);
  console.log(`✅ Snippet "${name}" saved!`);
}

// Get a snippet
function getSnippet(name) {
  const snippets = loadSnippets();
  if (snippets[name]) {
    console.log(`\n📝 Snippet: ${name}`);
    console.log('─'.repeat(40));
    console.log(snippets[name].code);
    console.log('─'.repeat(40) + '\n');
  } else {
    console.log(`❌ Snippet "${name}" not found`);
  }
}

// List all snippets
function listSnippets() {
  const snippets = loadSnippets();
  const keys = Object.keys(snippets);
  
  if (keys.length === 0) {
    console.log('No snippets saved yet. Use: snippy save <name>');
    return;
  }
  
  console.log('\n📚 Your Snippets:');
  console.log('─'.repeat(40));
  keys.forEach((key, i) => {
    const preview = snippets[key].code.substring(0, 50);
    console.log(`${i + 1}. ${key}`);
    console.log(`   ${preview}...`);
  });
  console.log('─'.repeat(40) + '\n');
}

// Delete a snippet
function deleteSnippet(name) {
  const snippets = loadSnippets();
  if (snippets[name]) {
    delete snippets[name];
    saveSnippets(snippets);
    console.log(`🗑️  Snippet "${name}" deleted!`);
  } else {
    console.log(`❌ Snippet "${name}" not found`);
  }
}

// Interactive snippet creation
async function interactiveSave(name) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log(`\nEnter your code snippet for "${name}" (Ctrl+D to save on Mac/Linux, Ctrl+Z then Enter on Windows):\n`);
  
  let code = '';
  const lines = [];

  rl.on('line', (line) => {
    lines.push(line);
  });

  rl.on('close', () => {
    code = lines.join('\n');
    if (code.trim()) {
      saveSnippet(name, code);
    } else {
      console.log('❌ No code entered');
    }
  });
}

// Main CLI handler
function main() {
  initSnippets();
  
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
🔧 Snippy - Code Snippet Manager

Usage:
  snippy list              - List all snippets
  snippy save <name>       - Save a new snippet
  snippy get <name>        - Retrieve a snippet
  snippy delete <name>     - Delete a snippet
  snippy help              - Show this help message

Examples:
  snippy save my-function
  snippy get my-function
  snippy list
    `);
    return;
  }

  const [command, name] = args;

  switch (command) {
    case 'list':
      listSnippets();
      break;
    case 'save':
      if (!name) {
        console.log('❌ Please provide a snippet name');
      } else {
        interactiveSave(name);
      }
      break;
    case 'get':
      if (!name) {
        console.log('❌ Please provide a snippet name');
      } else {
        getSnippet(name);
      }
      break;
    case 'delete':
      if (!name) {
        console.log('❌ Please provide a snippet name');
      } else {
        deleteSnippet(name);
      }
      break;
    case 'help':
      main();
      break;
    default:
      console.log(`❌ Unknown command: ${command}`);
      console.log('Run "snippy help" for usage information');
  }
}

main();
