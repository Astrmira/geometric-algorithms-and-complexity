
#!/usr/bin/env python3
from itertools import combinations,product
from fractions import Fraction as F
from pathlib import Path
import json
def det4(rows):
 a,b,c=[[p[k]-rows[0][k] for k in range(3)] for p in rows[1:]]
 return -(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
def check(cert):
 raw=[list(map(int,l.split())) for l in cert.splitlines()];P=raw[1:22]
 Q={q:det4([P[k] for k in q]) for q in combinations(range(21),4)}
 assert all(Q.values())
 T=[(i,7+j,14+4*(i+j)%7) for i,j in product(range(7),repeat=2)]
 good={i*7+j for i,j,*rest in raw[22:]}
 conflicts=[];pairs=circuits=0
 for i,j in combinations(range(49),2):
  if set(T[i])&set(T[j]):continue
  pairs+=1;W=tuple(sorted(T[i]+T[j]));ww=[]
  for C in combinations(W,5):
   circuits+=1
   s=[(-1)**k*Q[C[:k]+C[k+1:]] for k in range(5)]
   a=next(z for z,k in enumerate(C) if k in T[i])
   if s[a]<0:s=[-x for x in s]
   if all((x>0)==(k in T[i]) for k,x in zip(C,s)):
    M=sum(x for x in s if x>0)
    pos=[(k,F(x,M)) for k,x in zip(C,s) if x>0]
    neg=[(k,F(-x,M)) for k,x in zip(C,s) if x<0]
    assert sum(w for k,w in pos)==sum(w for k,w in neg)==1
    X=[sum(P[k][z]*w for k,w in pos) for z in range(3)]
    assert X==[sum(P[k][z]*w for k,w in neg) for z in range(3)]
    ww.append(dict(positive=[(k,str(w)) for k,w in pos],negative=[(k,str(w)) for k,w in neg],intersection=[str(x) for x in X]))
  if ww:conflicts.append(dict(rows=[list(divmod(i,7)),list(divmod(j,7))],witnesses=ww));assert not (i in good and j in good)
 return dict(affine_minors=len(Q),disjoint_pairs=pairs,checked_five_circuits=circuits,conflicts=conflicts)
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 out=check((root/"cert.txt").read_text())
 assert len(out["conflicts"])==1
 assert out["conflicts"][0]["rows"]==[[0,4],[3,6]]
 print(json.dumps(out,indent=2,sort_keys=True))
