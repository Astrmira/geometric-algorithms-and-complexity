from itertools import combinations
from fractions import Fraction as F
from random import Random
import json
P6=[(2,13),(0,11),(6,4),(20,18),(13,2),(12,0)]
P10=[(100,501),(-1,398),(298,96),(902,701),(601,-4),(729,-503),(814,-463),(710,-208),(188,-434),(549,-76)]
U6=[(0,1),(2,5),(3,4),(4,5),(0,4),(1,2)]
D6=[(0,1),(2,5),(3,4),(4,5),(0,2),(0,3),(1,2),(2,4)]
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def circ(a,b,c,d):
 u=[(p[0]-d[0],p[1]-d[1],d2(p,d)) for p in (a,b,c)]
 (a,b,c),(d,e,f),(g,h,i)=u
 return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
def generic(P):
 ds=sorted(d2(a,b)for a,b in combinations(P,2))
 s=min(b-a for a,b in zip(ds,ds[1:]))
 t=min(abs(cross(*q))for q in combinations(P,3))
 u=min(abs(circ(*q))for q in combinations(P,4))
 return s,t,u
def rows(P):
 n=len(P);D=[[d2(a,b)for b in P]for a in P]
 return [frozenset((min(s,u),max(s,u))for u in range(n)if D[u][t]<D[s][t])for s in range(n)for t in range(n)if s!=t]
def reduce_rows(P):
 rr=rows(P);M=set(e for r in rr if len(r)==1 for e in r);S=set(r for r in rr if not r&M)
 R=sorted([r for r in S if not any(q<r for q in S)],key=lambda r:(len(r),tuple(sorted(r))))
 return M,R
def interval(P,i,j):
 a,b=P[i],P[j];v=(b[0]-a[0],b[1]-a[1]);w=(-v[1],v[0])
 low=[];high=[]
 for k,z in enumerate(P):
  if k in(i,j):continue
  h=(z[0]-a[0],z[1]-a[1]);A=sum(h[t]*(h[t]-v[t])for t in(0,1));B=2*sum(w[t]*h[t]for t in(0,1))
  if B==0:
   if A<=0:return False,['parallel',k]
  elif B>0:high.append((F(A,B),k))
  else:low.append((F(A,B),k))
 lo=max(low)if low else None;hi=min(high)if high else None
 if lo and hi and lo[0]>=hi[0]:return False,[str(lo[0]),lo[1],str(hi[0]),hi[1]]
 l=(lo[0]+hi[0])/2 if lo and hi else lo[0]+1 if lo else hi[0]-1 if hi else F(0)
 c=tuple(F(a[t]+b[t],2)+l*w[t]for t in(0,1))
 assert d2(c,a)==d2(c,b)and all(d2(c,z)>d2(c,a)for k,z in enumerate(P)if k not in(i,j))
 return True,c
def exhaustive(R,allowed,k):
 cand=sorted(set.union(set(),*(set(r)for r in R))&allowed);masks=[sum(1<<j for j,r in enumerate(R)if e in r)for e in cand]
 goal=(1<<len(R))-1;cnt=[]
 for j in range(k+1):
  num=0;found=[]
  for V in combinations(range(len(cand)),j):
   num+=1;s=0
   for v in V:s|=masks[v]
   if s==goal:found.append([cand[v]for v in V])
  cnt.append(num)
  if found:return cand,cnt,found
 return cand,cnt,[]
def plane(P,es):
 for (a,b),(c,d)in combinations(es,2):
  if len({a,b,c,d})<4:continue
  if cross(P[a],P[b],P[c])*cross(P[a],P[b],P[d])<0 and cross(P[c],P[d],P[a])*cross(P[c],P[d],P[b])<0:return False
 return True
def small(P,u,d):
 n=len(P);E=set(combinations(range(n),2));g=generic(P);assert min(g)>0
 M,R=reduce_rows(P);dej={e:interval(P,*e)for e in sorted(E)};DE={e for e in dej if dej[e][0]};assert M<=DE
 U=exhaustive(R,E,u-len(M));Z=exhaustive(R,DE,d-len(M));assert U[2]and Z[2]and len(U[1])==u-len(M)+1 and len(Z[1])==d-len(M)+1
 pl=[z for z in U[2]if plane(P,list(M)+z)];assert pl
 # D allowed minima and actual full row verification independent of reduction
 for z in U[2]+Z[2]:assert all(r&(M|set(z))for r in rows(P))
 return dict(P=P,generic_minima=g,M=sorted(M),R=[sorted(r)for r in R],D_edges=sorted(DE),U_counts=U[1],D_counts=Z[1],U_opts=U[2],D_opts=Z[2],U_plane=pl,nonD_intervals={''.join(map(str,e)):v[1]for e,v in dej.items()if not v[0]},actual_D_circles={''.join(map(str,e)):[str(x)for x in v[1]]for e,v in dej.items()if v[0]})
S6=small(P6,6,8);S10=small(P10,11,14)
assert S6['U_opts']==[[(0,4),(1,2)]] and S6['D_opts']==[[(0,2),(0,3),(1,2),(2,4)]]
# All six actual edge lengths are finite; directions for external navigation.
for E in (U6,D6):
 for i,p in enumerate(P6):
  N=[b if a==i else a for a,b in E if i in(a,b)]
  assert i==1 or any(P6[j][0]<p[0]for j in N)
  assert i==3 or any(P6[j][0]>p[0]for j in N)
for edge in D6:
 b,c=interval(P6,*edge);assert b
 assert all(abs(z)<32 for z in c) and d2(c,P6[edge[0]])<50**2
def family(m,gp):
 P=[(1000*i+x,y)for i in range(m)for x,y in P6]
 if gp:
  rng=Random(65731+m);raw=P
  for _ in range(100):
   # Tiny exact rational perturbation in continuously open margins.
   P=[(F(x)+F(rng.randrange(-1000,1001),10**8*m),F(y)+F(rng.randrange(-1000,1001),10**8*m))for x,y in raw]
   if min(generic(P))>0:break
  else:raise AssertionError('no generic sample')
 n=len(P);U=[];D=[]
 for k in range(m):
  L=P[6*k:6*k+6]
  M,R=reduce_rows(L)
  assert sorted(M)==S6['M']and [sorted(r)for r in R]==S6['R']
  for i,j in combinations(range(6),2):
   b,c=interval(L,i,j);assert b==((i,j)in S6['D_edges'])
   if (i,j)in D6:
    assert b and all(d2(c,z)>d2(c,L[i])for t,z in enumerate(P)if t not in(6*k+i,6*k+j))
  U.extend((6*k+i,6*k+j)for i,j in U6);D.extend((6*k+i,6*k+j)for i,j in D6)
  if k<m-1:
   e=(6*k+3,6*(k+1)+1);U.append(e);D.append(e)
   a,b=(P[j]for j in e)
   for t,z in enumerate(P):
    if t not in e:assert sum((z[j]-a[j])*(z[j]-b[j])for j in(0,1))>0
  for s,t in combinations(range(6*k,6*(k+1)),2):
   assert all(d2(P[t],P[j])>d2(P[s],P[t]) and d2(P[s],P[j])>d2(P[s],P[t])for j in range(n)if j//6!=k)
 rr=rows(P)
 assert all(r&set(U)for r in rr)and all(r&set(D)for r in rr)
 assert len(U)==7*m-1 and len(D)==9*m-1
 for es in (U,D):
  assert plane(P,es)
  # non-crossing is not sufficient under collinearity: actual third-site segment containment.
  for a,b in es:
   for c in range(n):
    if c not in(a,b)and cross(P[a],P[b],P[c])==0:
     assert sum((P[c][j]-P[a][j])*(P[c][j]-P[b][j])for j in(0,1))>0
 return dict(m=m,generic=gp,n=n,U=len(U),D=len(D),navigation_rows=2*n*(n-1),local_circle_exclusions=m*8*(n-2),plane_pair_checks=sum(len(es)*(len(es)-1)//2 for es in(U,D)))
banks=[family(m,False)for m in(1,2,3,5,10)]+[family(m,True)for m in(2,3,5)]
print(json.dumps(dict(six=S6,ten=S10,family=banks),indent=2))