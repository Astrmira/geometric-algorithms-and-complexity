from itertools import permutations
import json,hashlib
from pathlib import Path
raw=Path('bank.json').read_bytes();assert hashlib.sha256(raw).hexdigest()=='6992bca105b727428694e96db235e33eb4bbd64d087a7db13310ec56828afc10';bank=json.loads(raw)
pairmap={(8,9):1,(9,10):2,(8,10):3}
def mapped(st,m):
 return tuple(tuple(sorted(tuple(sorted(m[v]for v in q))for q in st[k]))for k in ('F','Q','H','N'))
def key(st):
 return tuple(tuple(sorted(tuple(q)for q in st[k]))for k in ('F','Q','H','N'))
keys={key(st):i for i,st in enumerate(bank)}
assert len(keys)==len(bank)==28
orbs=[];todo=set(range(28))
while todo:
 i=min(todo);R=set()
 for p in permutations((8,9,10)):
  for z in permutations((4,5,6)):
   m={v:v for v in range(16)};m.update(zip((8,9,10),p));m.update(zip((4,5,6),z))
   for xy,u in pairmap.items():m[u]=pairmap[tuple(sorted(m[x]for x in xy))]
   k=mapped(bank[i],m)
   if k in keys:R.add(keys[k])
 assert i in R;orbs.append(sorted(R));todo-=R
assert orbs==[[0,3,22],[1,9,27],[2,4,11,13,15,21],[5,7,14,19,23,25],[6,8,16,20,24,26],[10,12,17],[18]]
print('EXACT_PATH_ORBITS',orbs,flush=True)
