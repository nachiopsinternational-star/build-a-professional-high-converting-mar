#!/usr/bin/env python3

import subprocess
import sys

# Run npm commands
commands = [
    "npm run build",
    "npm run lint",
    "npm test"
]

for command in commands:
    process = subprocess.Popen(command.split(), stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    stdout, stderr = process.communicate()
    
    if process.returncode != 0:
        print(f"Command failed: {command}")
        print(stderr.decode())
        sys.exit(process.returncode)

sys.exit(0)