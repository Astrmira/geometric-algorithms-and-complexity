from itertools import combinations
from math import isqrt
import json
def ed(a,b):return tuple(sorted((a,b)))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cross(P,e,f):
 if set(e)&set(f):return False
 a,b=[P[i]for i in e];c,d=[P[i]for i in f]
 return ori(a,b,c)*ori(a,b,d)<0 and ori(c,d,a)*ori(c,d,b)<0
def setup(P):
 n=len(P);D=[[d2(a,b)for b in P]for a in P];E=list(combinations(range(n),2));M=set()
 assert len({D[a][b]for a,b in E})==len(E) and all(ori(*z)for z in combinations(P,3))
 for a in range(n):
  j=min((b for b in range(n)if b!=a),key=lambda b:D[a][b]);M.add(ed(a,j))
 rows=[(s,t,{ed(s,v)for v in range(n)if D[v][t]<D[s][t]})for s in range(n)for t in range(n)if s!=t]
 co=[{i}for i in range(n)];T=set()
 for a,b in sorted(E,key=lambda e:D[e[0]][e[1]]):
  if co[a]is co[b]:continue
  T.add((a,b));z=co[a]|co[b]
  for v in z:co[v]=z
 return D,E,M,rows,T
# True rhombus powers/cardinality: all actual possible helper rows (no cost-pruning).
banks=[]
for k in (10,20,100,1000,10000):
 Q=4*k**3;Y=isqrt(3*k**4)*4*k;a=(4*k*k,-Y);b=(-a[0]+4,Y)
 P=[(a[0]+4*k,a[1]-3*k),a,(Q,0),b,(b[0]-4*k,b[1]+3*k+4),(-Q,0),(1000*Q,1000*Q),(-1000*Q,-1000*Q+4)]
 D,E,M,rows,T=setup(P);assert M=={(0,1),(1,2),(1,7),(3,4),(3,5),(3,6)}and T==M|{(2,5)}
 U=M|{(0,5),(2,4)};C=M|{(0,2),(1,5),(2,3),(4,5)}
 assert all(R&U and R&C for s,t,R in rows);assert not any(cross(P,a,b)for a,b in combinations(C,2))
 Rs={(s,t):R for s,t,R in rows}
 selected=[(0,6),(2,6),(4,7),(5,7)]
 R0=[Rs[s,t]for s,t in selected];assert all(not R&M for R in R0)
 assert not R0[1]&R0[3]
 fixed=[{e for e in R if not any(cross(P,e,m)for m in M)}for R in R0]
 assert fixed==[{(0,2),(0,6)},{(2,3),(2,6)},{(4,5),(4,7)},{(1,5),(5,7)}]
 assert sum(map(len,fixed))==len(set().union(*fixed))
 banks.append(dict(k=k,minimum_free_edges=len(U),minimum_plane_edges=len(C),MST_edges=len(T),plane_disjoint_rows=[sorted(z)for z in fixed]))
# Large power exact obstruction; actual plane optimum and free optimum for every even p>=2.
P=[(40,33),(-98,89),(98,3),(59,2),(16,-49),(-33,-87),(-81050,85954),(-6627,55622)]
D,E,M,rows,T=setup(P);U=M|{(0,4),(3,5)};C=M|{(0,4),(3,4),(0,5)};assert T==M|{(3,4)}
assert all(R&U and R&C for s,t,R in rows)and not any(cross(P,a,b)for a,b in combinations(C,2))
Rs={(s,t):R for s,t,R in rows};A=Rs[4,1];B=Rs[5,6];F=Rs[3,4]
assert A=={(0,4),(1,4)}and B=={(0,5),(1,5),(3,5),(5,6),(5,7)}and F=={(3,4),(3,5)} and not (A|B|F)&M
assert not A&B and cross(P,(0,4),(3,5))
assert D[0][4]==7300 and D[3][5]==16385 and D[3][4]==4450 and D[0][5]==19729 and D[1][4]==32040
assert min(B,key=lambda e:D[e[0]][e[1]])==(3,5) and min(B-{(3,5)},key=lambda e:D[e[0]][e[1]])==(0,5)
assert D[1][4]>D[0][5]+D[0][4] and D[3][5]>D[3][4]
# Exact full enumeration for multiple sample even exponents, excluding only provably more expensive single optional edges.
out=[]
for s in (1,2,3,4,5,6,8,10,20,50):
 weight=lambda e:D[e[0]][e[1]]**s
 UC=sum(map(weight,U-M));CC=sum(map(weight,C-M));A0=[e for e in E if e not in M and weight(e)<=CC]
 assert len(A0)<=15
 N=0;NP=0;mu=None;mc=None;au=None;ac=None;nu=nc=0
 for mask in range(1<<len(A0)):
  Q={A0[i]for i in range(len(A0))if mask>>i&1};G=M|Q;c=sum(map(weight,Q))
  if not all(R&G for x,t,R in rows):continue
  N+=1
  if mu is None or c<mu:mu=c;au=G;nu=1
  elif c==mu:nu+=1
  if any(cross(P,a,b)for a,b in combinations(G,2)):continue
  NP+=1
  if mc is None or c<mc:mc=c;ac=G;nc=1
  elif c==mc:nc+=1
 assert (mu,mc,au,ac,nu,nc)==(UC,CC,U,C,1,1)
 q=4450**s
 from fractions import Fraction as F
 rat=F(CC-q,UC-q)
 assert rat==F(7300**s+19729**s,7300**s+16385**s-4450**s)
 out.append(dict(p=2*s,eligible=len(A0),navigating=N,plane=NP,ratio=str(rat),above3=rat>3))
assert out[5]['above3']
print(json.dumps(dict(count_sharp=banks,power_obstruction=out),indent=2,sort_keys=True))
