from collections import defaultdict
import sys
def sig(h,i):
 neigh=[j for j in range(16) if h[i]>>j&1]
 return (len(neigh),tuple(sorted((h[j].bit_count(),(h[i]&h[j]).bit_count()) for j in neigh)))
def compare(h,s,g,t):
 p={}
 order=sorted(range(16),key=lambda i:s.count(s[i]))
 def dfs(k):
  if k==16:return True
  i=order[k]
  for j in range(16):
   if t[j]!=s[i] or j in p.values():continue
   if any((h[i]>>a&1)!=(g[j]>>b&1) for a,b in p.items()):continue
   p[i]=j
   if dfs(k+1):return True
   del p[i]
  return False
 return dfs(0)
b=defaultdict(list)
for l in sys.stdin:
 if l.startswith("SURVIVOR "):
  h=list(map(int,l.split()[1:]));s=[sig(h,i) for i in range(16)]
  group=b[tuple(sorted(s))]
  if not any(compare(h,s,g,t) for g,t in group):
   group.append((h,s));print("SURVIVOR",*h)
