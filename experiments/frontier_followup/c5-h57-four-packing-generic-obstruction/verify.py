from collections import Counter
from itertools import combinations
from pathlib import Path
import json

base=Path(__file__).resolve().parent
n=16
rows=[tuple(map(int,l.split()[1:])) for l in (base/'CHECK.txt').read_text().splitlines() if l.startswith('SURVIVOR ')]
out={tuple(map(int,l.split()[2].split(','))):int(l.split()[-1]) for l in (base/'CHECK.txt').read_text().splitlines() if l.startswith('triple ')}
allowed={(i,j,k) for i in range(2,8) for j in range(2,i+1) for k in range(2,j+1) if 19<=i+j+k<=21}
assert out.keys()==allowed and sum(out.values())==len(rows)==5
perms=json.loads((base/'ISO.json').read_text())
assert len(perms)==len(rows)
for H,p in zip(rows,perms):
 assert len(H)==16 and all(0<=x<2**16 and not (x>>i&1) for i,x in enumerate(H))
 assert sorted(p)==list(range(n))
 for i,j in combinations(range(n),2):
  assert (H[i]>>j&1)==(H[j]>>i&1)==(rows[0][p[i]]>>p[j]&1)
print('all five labeled surviving charts are exactly isomorphic')
G={(i,j) for i,j in combinations(range(n),2) if not (rows[0][i]>>j&1)}
assert len(G)==63
T=[q for q in combinations(range(n),4) if set(combinations(q,2))<=G]
assert len(T)==35
rej=Counter()
for j in range(-1,len(T)):
 cells=[t for i,t in enumerate(T) if i!=j]
 face=Counter(f for t in cells for f in combinations(t,3))
 if any(m>2 for m in face.values()):
  rej['more than two tetrahedra on a face']+=1;continue
 bd={s for s,c in face.items() if c==1}
 if len(set().union(*(set(s) for s in bd)))!=50-len(cells):
  rej['wrong boundary vertex count']+=1;continue
 EC=Counter(e for f in bd for e in combinations(f,2))
 if any(c!=2 for c in EC.values()):
  rej['boundary edge incidence']+=1;continue
 for v in range(n):
  if not any(v in f for f in bd):continue
  L=[tuple(w for w in f if w!=v) for f in bd if v in f]
  dd=Counter(w for e in L for w in e)
  reached={L[0][0]}
  while True:
   new=reached.union(*(set(e) for e in L if reached.intersection(e)))
   if new==reached:break
   reached=new
  if reached!=dd.keys() or set(dd.values())!={2}:
   rej['boundary vertex link is not one cycle']+=1;break
 else:
  raise AssertionError('triangulation candidate survived')
assert sum(rej.values())==36
print('all 36 tetrahedron sets rejected:',json.dumps(rej,sort_keys=True))
