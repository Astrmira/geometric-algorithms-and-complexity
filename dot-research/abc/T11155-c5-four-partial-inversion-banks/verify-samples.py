
import json,sys
from itertools import combinations as C
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'seed.json'))
P=D['P'];n=len(P);ALL=(1<<n)-1
configs=[{"center":["0","0","0"],"R":"1000000000"},{"center":["0","0","0"],"R":"3000000000"},{"center":["0","0","0"],"R":"5000000000"},{"center":["1000000000","1000000000","1000000000"],"R":"4000000000"}];masks=[0,65535,1,16,32768,21845,43690,255,65280,3855,61680,11967,50173]
def mask(J):return sum(1<<i for i in J)
def det(M):
 M=[list(r)for r in M];n=len(M);s=1;d=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return 0
  if i!=j:M[i],M[j]=M[j],M[i];s=-s
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    z=M[j][k]*a-M[j][i]*M[i][k];assert z%d==0;M[j][k]=z//d
  d=a
 return s*M[-1][-1]
J4=list(C(range(n),4));J5=list(C(range(n),5))
def run(c,R,m):
 c=tuple(map(int,c));R=int(R);Q=[tuple(x-y for x,y in zip(p,c))for p in P];L=[sum(x*x for x in p)for p in Q]
 # Actual inverted Euclidean points. Clear each positive denominator
 # directly; these rows do not use the spherical height formula.
 G=[(L[i],*(R*R*x for x in q))if m>>i&1 else (1,*q)for i,q in enumerate(Q)]
 W=[(d*d,*(d*x for x in p),sum(x*x for x in p))for d,*p in G]
 d4={J:det([G[i]for i in J])for J in J4};d5={J:det([W[i]for i in J])for J in J5}
 assert all(d4.values())and all(d5.values())
 ordinary=set();signed=set()
 for J in J4:
  b=0
  for i in range(n):
   if i in J:continue
   K=tuple(sorted(J+(i,)));v=d5[K]*(-1 if sum(j>i for j in J)%2 else 1)*d4[J]
   if v<0:b|=1<<i
  for t,B in [(ordinary,b),(signed,b),(signed,ALL^b^mask(J))]:
   k=3-B.bit_count()
   if 0<=k<=4:t.update(B|mask(S)for S in C(J,k))
 def holes(T):return sum(not any(mask(S)in T for S in C(J,3))for J in J5)
 return [m,len(ordinary),holes(ordinary),len(signed),holes(signed)]
res=[]
for config in configs:
 r=[run(config['center'],config['R'],m)for m in masks];print('CONFIG',config['center'],config['R'],r,flush=True);res.append(r)
print('RAW',json.dumps(res,separators=(',',':')))
