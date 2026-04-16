import sys
from collections import deque

PATH = sys.argv[1] if len(sys.argv) > 1 else 'assets/js/script.js'

pairs = {'(': ')', '{': '}', '[': ']'}
openers = set(pairs.keys())
closers = set(pairs.values())

stack = deque()
line_no = 0
errors = []

in_single = False
in_double = False
in_back = False

with open(PATH, 'r', encoding='utf-8') as f:
    for line in f:
        line_no += 1
        i = 0
        while i < len(line):
            ch = line[i]
            if ch == "'" and not in_double and not in_back:
                in_single = not in_single
            elif ch == '"' and not in_single and not in_back:
                in_double = not in_double
            elif ch == '`' and not in_single and not in_double:
                in_back = not in_back
            elif not (in_single or in_double or in_back):
                if ch in openers:
                    stack.append((ch, line_no))
                elif ch in closers:
                    if not stack:
                        errors.append(f"Unmatched closer '{ch}' at line {line_no}")
                    else:
                        op, ln = stack.pop()
                        if pairs[op] != ch:
                            errors.append(f"Mismatched {op} (line {ln}) closed by {ch} (line {line_no})")
            # handle escape
            if ch == '\\' and (in_single or in_double or in_back):
                i += 1
            i += 1

if stack:
    for op, ln in stack:
        errors.append(f"Unclosed opener '{op}' at line {ln}")

if errors:
    print('FOUND ERRORS:')
    for e in errors:
        print(' -', e)
    sys.exit(2)
else:
    print('No bracket/quote balance issues detected in', PATH)
    sys.exit(0)
