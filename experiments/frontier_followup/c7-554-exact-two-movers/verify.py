"""Replay direct integer inequalities. No LP or classification assumptions."""
import json,sys
from pathlib import Path
from hashlib import sha256
from itertools import product
d=json.load(open('sites.json'));D=int(d['D'])
P=[[10000*int(v)+(D*[800,1200,200][k] if j==30 else D*[1438,651,71][k] if j==33 else 0)for k,v in enumerate(p)]for j,p in enumerate(d['vertices'])]
assert len(P)==len(set(map(tuple,P)))==135
fast=Path(sys.argv[1]).read_bytes()
assert sha256(fast).hexdigest()=='042c8f2ab0a75a63322ed5846db0c89b2873901dea99cf0b4c09f4b94e6d9bfe'
r=json.loads(fast.decode().splitlines()[-1])
old={tuple(x['targets'])for x in r['positives']}
for i,j in product(range(27),repeat=2):
 a,b,c=i//9,i//3%3,i%3
 x,y,z=j//9,j//3%3,j%3
 if b==y and a!=x and c!=z:old.add((i,54+9*x+3*b+c,108+j))
 if b!=y and a==x and c!=z:old.add((i,27+i,108+j))
 if b!=y and c==z and a!=x:old.add((i,81+j,108+j))
assert len(old)==550
extra={(30,57,84),(30,57,112),(30,57,113),(33,60,87),(33,60,115),(33,60,116)}
assert extra<={tuple(x['targets']) for x in r['negative']}
seen=set()
for T,w in map(json.loads,open('POS.jsonl')):
 x,y,z,n=map(int,w);assert n>0
 d2=[(a*n-x)**2+(b*n-y)**2+(c*n-z)**2 for a,b,c in P]
 lo=max(d2[i]for i in T);hi=min(v for i,v in enumerate(d2)if i not in T)
 assert all((2*v<lo+hi if i in T else 2*v>lo+hi)for i,v in enumerate(d2))
 assert tuple(T)not in seen
 seen.add(tuple(T))
assert len(seen)==554 and seen==old-{(3,30,57),(6,33,60)}|extra
print(len(seen),len(seen)*len(P),'strict signs')
