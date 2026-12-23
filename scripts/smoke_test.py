#!/usr/bin/env python3

import subprocess
import sys

# Run npm install to ensure all dependencies are installed
subprocess.run(['npm', 'install'], check=True)

# Run build, lint, and test commands
commands = [
    ['npm', 'run', 'build'],
    ['npm', 'run', 'lint'],
    ['npm', 'run', 'test']
]

for cmd in commands:
    result = subprocess.run(cmd)
    if result.returncode != 0:
        sys.exit(result.returncode)
