# Snippy CLI

A lightweight command-line tool for developers to quickly save, retrieve, and manage code snippets. Never lose a useful code snippet again!

## Features

- 💾 **Save snippets** with a simple command
- 📝 **Retrieve snippets** instantly from your terminal
- 📚 **List all snippets** with previews
- 🗑️ **Delete snippets** you no longer need
- 🔒 **Local storage** - your snippets stay on your machine
- ⚡ **Zero dependencies** - pure Node.js

## Installation

### Using npm (once published)
```bash
npm install -g snippy-cli
```

### From source
```bash
git clone https://github.com/yourusername/snippy-cli.git
cd snippy-cli
npm install -g .
```

## Usage

### List all snippets
```bash
snippy list
```

### Save a new snippet
```bash
snippy save my-function
# Then paste your code (Ctrl+D to save)
```

### Retrieve a snippet
```bash
snippy get my-function
```

### Delete a snippet
```bash
snippy delete my-function
```

### Show help
```bash
snippy help
```

## Example Workflow

```bash
# Save a useful React hook
$ snippy save useLocalStorage
# Paste your code, then press Ctrl+D

# Later, retrieve it
$ snippy get useLocalStorage

# See what snippets you have
$ snippy list

# Remove it when you don't need it anymore
$ snippy delete useLocalStorage
```

## How It Works

Snippets are stored in a simple JSON file (`~/.snippy_data.json`) on your machine. Each snippet includes:
- The code content
- Creation date
- Language (for future enhancements)

## Requirements

- Node.js 14.0.0 or higher

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

MIT

## Author

Your Name (@yourusername)

---

**Made for developers, by developers** 🚀
