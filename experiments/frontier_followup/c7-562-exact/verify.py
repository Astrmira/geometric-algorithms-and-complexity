"""Replay direct integer inequalities. No LP or classification assumptions."""
import json,sys
from pathlib import Path
from hashlib import sha256
from itertools import product
d=json.load(open('sites.json'));D=int(d['D'])
P=[[10000*int(v)+(D*[800,1200,200][k] if j==30 else D*[1438,651,71][k] if j==33 else 0)for k,v in enumerate(p)]for j,p in enumerate(d['vertices'])]
P=[[q*100000 for q in p]for p in P]
for i,d in [[55, [30600000, -125000000, -1800000]], [82, [0, 40, 0]],[3, [820502433, 3877922, 310201]], [30, [-172361351, 3146538, -1006811]], [57, [-269522009, 3244007, 1013638]], [6, [633429488, 8422019, 596891]], [33, [-191042376, 6190624, -1561096]], [60, [-251339231, 3366306, 238885]], [37, [175900000, 28700000, 1700000]], [64, [-69700000, 2200000, 100000]], [10, [-529393389, 44356635, 2063865]], [37, [-342478968, -3496825, -323264]], [64, [120088766, 16455765, 943724]]]:P[i]=[q+D*v for q,v in zip(P[i],d)]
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
extra={(10, 55, 82), (19, 55, 82), (28, 55, 82)}|{(37,64,91),(37,64,117),(37,64,119),(30,57,84),(30,57,112),(30,57,113),(33,60,87),(33,60,115),(33,60,116)}
assert extra<={tuple(x['targets']) for x in r['negative']}
seen=set()
for T,w in map(json.loads,open('POS.jsonl')):
 x,y,z,n=map(int,w);assert n>0
 d2=[(a*n-x)**2+(b*n-y)**2+(c*n-z)**2 for a,b,c in P]
 lo=max(d2[i]for i in T);hi=min(v for i,v in enumerate(d2)if i not in T)
 assert all((2*v<lo+hi if i in T else 2*v>lo+hi)for i,v in enumerate(d2))
 assert tuple(T)not in seen
 seen.add(tuple(T))
assert len(seen)==562 and seen==old-set()|extra
print(len(seen),len(seen)*len(P),'strict signs')
