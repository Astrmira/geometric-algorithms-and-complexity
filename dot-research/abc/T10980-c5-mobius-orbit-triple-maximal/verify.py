
import sys,json
from itertools import combinations as C
from math import gcd
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'seed.json'))
P=[tuple(map(int,v)) for v in D['P']];n=len(P);A=(1<<n)-1
def mask(J):return sum(1<<j for j in J)
def labels(m):return [j for j in range(n) if m>>j&1]
def det(M):
 M=[list(r)for r in M];n=len(M);d=1;s=1
 for i in range(n-1):
  j=next((j for j in range(i,n) if M[j][i]),None)
  if j is None:return 0
  if j!=i:M[i],M[j]=M[j],M[i];s=-s
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=M[j][k]*a-M[j][i]*M[i][k];assert v%d==0;M[j][k]=v//d
  d=a
 return s*M[-1][-1]
Q=[sum(x*x for x in p)for p in P]
J4=list(C(range(n),4));J5=list(C(range(n),5))
d4={J:det([(1,*P[i])for i in J])for J in J4}
d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*Q[i]for k,i in enumerate(J))for J in J5}
assert all(d4.values()) and all(d5.values())
pos=set();neg=set();raycount=0;inc=0
for J in J4:
 base=0
 for i in range(n):
  if i in J:continue
  K=tuple(sorted(J+(i,)));sgn=d5[K]*(-1 if sum(j>i for j in J)%2 else 1)*d4[J]
  if sgn<0:base|=1<<i
 for s,B in [(1,base),(-1,A^base^mask(J))]:
  k=3-B.bit_count()
  if 0<=k<=4:
   V=[B|mask(S)for S in C(J,k)];inc+=len(V)
   (pos if s==1 else neg).update(V)
 if base.bit_count()<=3 or (A^base^mask(J)).bit_count()<=3:raycount+=1
holes=[mask(J)for J in J5 if not any(mask(S)in pos for S in C(J,3))]
allholes=[mask(J)for J in J5 if not any(mask(S)in pos|neg for S in C(J,3))]
assert len(pos)==207 and len(holes)==13 and set(holes)==set(D['safe']) and holes==allholes and neg<=pos
U={mask(T)for S in holes for T in C(labels(S),3)}
W={}
# Radon certificate for every triple in every hole, independent of sphere
# enumeration formula. Cofactors of the homogeneous rank-five lift.
for J in C(range(n),6):
 c=[(-1)**i*d5[J[:i]+J[i+1:]] for i in range(6)];g=gcd(*c);c=[v//g for v in c]
 p=mask(i for i,v in zip(J,c)if v>0);m=mask(J)^p
 assert sum(c)==0 and all(sum(v*P[i][j]for i,v in zip(J,c))==0 for j in range(3)) and sum(v*Q[i]for i,v in zip(J,c))==0
 for t in U-W.keys():
  if p&t==p and not m&t:W[t]=[J,c]
  elif m&t==m and not p&t:W[t]=[J,[-v for v in c]]
 if len(W)==len(U):break
assert len(W)==len(U)
for t,(J,c)in W.items():
 assert all((v>0)==bool(t>>i&1) for i,v in zip(J,c))
print('GP',len(d4),len(d5),'ORDINARY',len(pos),'EXTERIOR',len(neg),'SIGNED_UNION',len(pos|neg),'SPHERES',raycount,'SUPPORT_INCIDENCES',inc,flush=True)
print('INVARIANT_HOLES',len(holes),'DISTINCT_TRIPLE_CERTIFICATES',len(W),flush=True)
print('CERT',json.dumps(dict(holes=sorted(holes),ordinary=sorted(pos),exterior=sorted(neg),certificates={str(t):[list(J),list(map(str,c))]for t,(J,c)in sorted(W.items())}),separators=(',',':')))
