
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from collections import Counter
import json,sys
def det(M):
    a=[list(row) for row in M]; n=len(a); s=1; q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];s=-s
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                t=a[j][k]*p-a[j][i]*a[i][k]
                assert t%q==0
                a[j][k]=t//q
            a[j][i]=0
        q=p
    return s*a[-1][-1]
def sign(x):return (x>0)-(x<0)

from math import comb
with open(sys.argv[1] if len(sys.argv)>1 else 'physical-controls.json') as f:controls=json.load(f)
with open(sys.argv[2] if len(sys.argv)>2 else 'expected-profiles.json') as f:profiles=json.load(f)['profiles']
I={'controls':controls,'profiles':profiles};R=[]
for stock in I['controls']:
 P=[[F(x) for x in p] for p in stock['P']];n=len(P)
 Y=[]
 for p in P:
  row=[F(1)]+p+[sum(x*x for x in p)]
  den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
 D4={J:sign(det([Y[i][:4] for i in J])) for J in combinations(range(n),4)}
 D5={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),5)}
 assert all(D4.values()) and all(D5.values())
 U=set(combinations(range(n),3))
 for J in combinations(range(n),6):
  A=tuple(j for i,j in enumerate(J) if (-1)**i*D5[J[:i]+J[i+1:]]>0);B=tuple(j for j in J if j not in A)
  if len(A)==3:U.discard(A);U.discard(B)
 T=set();radius_vertices=0
 for J,s in D4.items():
  H=[]
  for x in range(n):
   if x in J:continue
   k=sum(j>x for j in J);sx=s*D5[tuple(sorted(J+(x,)))]*(-1)**k
   if sx<0:H.append(x)
  if len(H)>3:continue
  radius_vertices+=1
  for B in combinations(J,3-len(H)):T.add(tuple(sorted(H+list(B))))
 assert T<=U
 safe=strong=0
 for S in combinations(range(n),5):
  triples=list(combinations(S,3))
  safe+=all(A not in T for A in triples)
  strong+=all(A not in U for A in triples)
 s=stock['s'];P0=I['profiles']
 expected={name:dict(Z['values'])[s] for name,Z in P0.items()}
 vals=dict(unsupported=len(U),ordinary_triple=len(T),ordinary_safe5=safe,strong_safe5=strong)
 assert vals==expected,(n,vals,expected)
 R.append(dict(s=s,n=n,**vals,sphere_vertices=radius_vertices,det4=len(D4),det5=len(D5),five=comb(n,5)))
print(json.dumps(R,sort_keys=True,separators=(',',':')))
