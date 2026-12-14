import sys
allrows=sys.stdin.readlines()
assert len(allrows)==125
low=[s for s in allrows if min(int(n).bit_count()for n in s.split())<=3]
assert len(low)==16
sys.stdout.writelines(low)
