from fractions import Fraction as F
import json, pathlib
D=json.loads(pathlib.Path(__file__).with_name("skew23-witness.json").read_text())
a=list(map(F,D["offset"])); T=[list(map(F,x))for x in D["sites"]]
P=[]
for g in range(3):
 for x in T[g]:
  p=[F(0)]*3;p[g]=x
  if g==1:p[2]=a[0]
  if g==2:p[0]=a[1];p[1]=a[2]
  P.append(p)
assert len(set(map(tuple,P)))==21 and all(x!=0 for x in a)
triples=set(); checks=0;sl=None
for row in D["rows"]:
 t=row["triple"];assert (t[0]+t[1]-2*t[2])%7==0
 assert tuple(t)not in triples;triples.add(tuple(t))
 c=list(map(F,row["center"]));R=F(row["radius2"]);assert R>0
 mi=None
 for g in range(3):
  for i in range(7):
   d=R-sum((x-y)**2 for x,y in zip(P[g*7+i],c));d=d if t[g]==i else -d
   assert d>0;checks+=1;mi=d if mi is None else min(mi,d);sl=d if sl is None else min(sl,d)
 assert mi==F(row["min_slack"])
assert len(triples)==23 and checks==483 and sl==F(D["min_slack"])
print(json.dumps(dict(triples=len(triples),signed_checks=checks,min_slack=str(sl)),separators=(",",":")))
