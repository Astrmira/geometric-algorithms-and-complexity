from itertools import combinations
from math import isqrt
from fractions import Fraction
import json
P=[(15387,14617),(14742,14771),(16343,22507),(9726,31452),(9623,31502),(7412,23833),(10515125,9722324),(-11197133,-9712074)]
U={(0,1),(0,5),(1,2),(1,7),(2,4),(3,4),(3,5),(3,6)}
T={(0,1),(1,2),(1,7),(2,5),(3,4),(3,5),(3,6)}
C={(0,1),(0,2),(1,2),(1,5),(1,7),(2,3),(3,4),(3,5),(3,6),(4,5)}
n=len(P);E=list(combinations(range(n),2));d=lambda e:sum((P[e[0]][j]-P[e[1]][j])**2 for j in range(2))
D={e:d(e) for e in E};S=10**8
lo={e:isqrt(D[e]*S*S) for e in E};hi={e:lo[e]+int(lo[e]**2!=D[e]*S*S) for e in E}
ls=lambda G:sum(lo[e] for e in G);hs=lambda G:sum(hi[e] for e in G)
def dx(a,b):return 0 if a==b else D[tuple(sorted((a,b)))]
def orient(a,b,c):return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])
def cp(e,f):return len(set(e+f))==4 and orient(*e,f[0])*orient(*e,f[1])<0 and orient(*f,e[0])*orient(*f,e[1])<0
assert len(set(D.values()))==len(E) and all(orient(*q) for q in combinations(range(n),3))
M=set()
for s in range(n):
 t=min((v for v in range(n)if v!=s),key=lambda v:dx(s,v));M.add(tuple(sorted((s,t))))
rows=[(s,t,{tuple(sorted((s,v)))for v in range(n)if dx(v,t)<dx(s,t)}) for s in range(n)for t in range(n)if s!=t]
def nav(G):return all(R&G for s,t,R in rows)
def plane(G):return not any(cp(e,f)for e,f in combinations(G,2))
assert nav(U) and nav(C) and not plane(U) and plane(C) and M<=U and M<=C
# MST certified by strict Kruskal.
parts=[{i}for i in range(n)];TT=set()
for a,b in sorted(E,key=D.get):
 if parts[a]is not parts[b]:
  TT.add((a,b));z=parts[a]|parts[b]
  for v in z:parts[v]=z
assert TT==T and len(T-U)==1 and len(U)==n
# Any competitive graph includes M; an unforced edge individually longer than the plane witness's entire added cost can be omitted from both searches.
cut=hs(C-M)
A=[e for e in E if e not in M and lo[e]<=cut]
assert U-M<=set(A) and C-M<=set(A)
assert all(lo[e]>cut for e in E if e not in M and e not in A)
crossM={e for e in A if any(cp(e,f)for f in M)}
stats=dict(subsets=0,navigating=0,navigating_plane=0)
bestU=bestC=None;secondU=secondC=None;argU=argC=None
for mask in range(1<<len(A)):
 H={A[i] for i in range(len(A))if mask>>i&1};G=M|H
 stats['subsets']+=1
 if not nav(G):continue
 stats['navigating']+=1
 l,h=ls(H),hs(H)
 if G==U:
  assert argU is None;argU=(l,h)
 else:
  secondU=l if secondU is None else min(secondU,l)
 if not plane(G):continue
 stats['navigating_plane']+=1
 if G==C:
  assert argC is None;argC=(l,h)
 else:
  secondC=l if secondC is None else min(secondC,l)
assert argU and argC and secondU>argU[1] and secondC>argC[1]
# C−T > 2(U−T) iff C+T−2U > 0.
# Cancel common terms first, with signed sqrt intervals.
def linbound(terms):
 b={e:sum(a for a,G in terms if e in G)for e in E}
 return (sum(a*(lo[e]if a>=0 else hi[e])for e,a in b.items()),sum(a*(hi[e]if a>=0 else lo[e])for e,a in b.items()))
R=linbound([(1,U),(-1,T)]);Q=linbound([(1,C),(-1,T)]);gap=linbound([(1,C),(1,T),(-2,U)])
assert R[0]>0 and gap[0]>0
ratio=[str(Fraction(Q[0],R[1])),str(Fraction(Q[1],R[0]))]
# Show concise residual rows after mandatory edges; include all unrestricted possibilities, and restriction to priced candidates.
RR=[]
for s,t,z in rows:
 if z&M:continue
 RR.append([s,t,sorted(z),sorted(z&set(A)),sorted(z&set(A)-crossM)])
minimum_rows=[]
for s,t,z in rows:
 if z&M:continue
 if not any((other&set(A))<(z&set(A)) for s0,t0,other in rows if not other&M):
  minimum_rows.append([s,t,sorted(z&set(A))])
print(json.dumps(dict(P=P,U=sorted(U),C=sorted(C),T=sorted(T),M=sorted(M),scale=S,d2=[[list(e),D[e]] for e in E],stats=stats,U_added_interval=argU,C_added_interval=argC,next_U_lower=secondU,next_C_lower=secondC,A=A,crossing_M=sorted(crossM),crossing_U=[(e,f)for e,f in combinations(sorted(U),2)if cp(e,f)],residual_U=R,residual_C=Q,gap_C_plus_T_minus_2U=gap,ratio=ratio,ratio_decimal=[float(Fraction(r))for r in ratio],mandatory_residual_rows=RR,minimum_rows=minimum_rows),indent=2,sort_keys=True))
