# Number Puzzle

This program finds the longest sequence of digit fragments by joining fragments whose last two digits match the first two digits of the next fragment. Each fragment can be used at most once in a sequence.

## Run

Node.js >= 6 is required. No additional packages are needed.

```bash
node puzzle.js source.txt
```

To use a different file, specify its name in the command. For example, to read `file.txt`, run:

```bash
node puzzle.js file.txt
```

If no file is specified, the program uses `source.txt`.

