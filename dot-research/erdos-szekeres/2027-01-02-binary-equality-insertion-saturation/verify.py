#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(661204)
def a(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def slope(a,b):return (b[1]-a[1])/(b[0]-a[0])
def ranks(P):
 n=len(P);E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(n),2))
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));return U,C,[max(U[i][j]for i in range(j+1))for j in range(n)],[max(row)for row in C]
def solve(R,I,t):
 U,C,u,v=R;E=[];D=0;n=len(I)
 for k,j in enumerate(I):
  E.append(max([u[j]]+[E[h]-t[h]+U[i][j]+C[i][j]-1 for h,i in enumerate(I[:k])]))
  D=max(D,E[k]-t[k]+v[j])
 reach=[0]*n
 for h in range(n-1,-1,-1):
  i=I[h]
  for k in range(h+1,n):
   j=I[k]
   sig=E[k]-E[h]+t[h]-U[i][j]-C[i][j]+1
   assert sig>=0
   if sig==0:reach[h]|=1<<k|reach[k]
 return D,reach,E
def L(R,J):
 U,C,u,v=R
 return 0 if not J else u[J[0]]+v[J[-1]]+sum(U[i][j]+C[i][j]-1 for i,j in zip(J,J[1:]))
def cells(P):
 if len(P)==1:return [(P[0][0]-1,P[0][1]),(P[0][0]+1,P[0][1])]
 lines=sorted(set((slope(a,b),a[1]-slope(a,b)*a[0])for a,b in combinations(P,2)));xs=set(a[0]for a in P)
 for (m,c),(o,d)in combinations(lines,2):
  if m!=o:xs.add((d-c)/(m-o))
 xs=sorted(xs);xv=[xs[0]-1]+[(x+y)/2 for x,y in zip(xs,xs[1:])]+[xs[-1]+1];seen=set();out=[]
 for x in xv:
  ys=sorted(set(m*x+c for m,c in lines))
  for y in [ys[0]-1]+[(a+b)/2 for a,b in zip(ys,ys[1:])]+[ys[-1]+1]:
   sig=tuple(x>a[0]for a in P)+tuple(y>m*x+c for m,c in lines)
   if sig not in seen:seen.add(sig);out.append((x,y))
 return out
def case(P,t,full,stats):
 n=len(P);R=ranks(P);D,reach,E=solve(R,list(range(n)),t);k=sum(t);S=F(2*n-k,2);eq=S==D+1
 if eq:
  assert k%2==0 and D==n-1-k//2
  for i,x in enumerate(t):
   if x:
    tt=t[:];tt[i]=0;dd,_,_=solve(R,list(range(n)),tt);assert dd==D+1
  if k==2:
   aa,bb=[i for i in range(n)if t[i]]
   for h in (aa,bb):
    J=[i for i in range(n)if i!=h];assert L(R,J)-sum(t[i]for i in J)==D
 samples=cells(P)if full else []
 while not full and len(samples)<10:
  p=(F(rng.randrange(-n,2*n*7),7),F(rng.randrange(-200,201),11))
  if all(p[0]!=q[0]for q in P)and all(a(q,r,p)for q,r in combinations(P,2)):samples.append(p)
 for p in samples:
  Q=sorted(P+[p]);I=[Q.index(q)for q in P];rp=ranks(Q);dp,rp_,ep=solve(rp,I,t);assert D<=dp<=D+1
  if eq:assert dp==D+1;stats['eq_cells']+=1
  if dp==D:stats['unraised_non_eq']+=1
  pos=[i for i,x in enumerate(t)if x]
  for i,j in combinations(pos,2):
   if rp_[i]>>j&1:continue
   tt=t[:];tt[i]=tt[j]=0
   dnew,_,_=solve(rp,I,tt)
   assert dnew<=dp+1
   stats['incomparable_deprice_pairs']+=1
  if eq and k==0:stats['all_zero_cells']+=1
  if eq and k==2:
   aa,bb=pos
   def gap(h):return (P[h-1][0]if h else None,P[h+1][0]if h+1<n else None)
   def inside(h):
    lo,hi=gap(h);return (lo is None or lo<p[0])and(hi is None or p[0]<hi)
   for h in pos:
    J=[I[i]for i in range(n)if i!=h]
    if not inside(h):assert L(rp,J)-1==D+1;stats['base_outside_omission_region']+=1
   if inside(aa)and inside(bb):
    assert bb==aa+1 and P[aa][0]<p[0]<P[bb][0]
    stats['base_overlap_cells']+=1
    zero=[I[i]for i in range(n)if not t[i]]
    j1=[I[i]for i in range(n)if i!=aa];j2=[I[i]for i in range(n)if i!=bb]
    if L(rp,j1)-1==D and L(rp,j2)-1==D:
     assert L(rp,zero)==D+1;stats['base_zero_only_rescue']+=1
 stats['banks']+=1;stats['eq_banks']+=int(eq);stats['cells']+=len(samples);stats['m_eq_'+str(k//2)]+=int(eq)
stats=Counter()
for n in range(1,9):
 count=0;base=0
 for z in range(120):
  while 1:
   P=[(F(i),F(rng.randrange(-30,31)))for i in range(n)]
   if all(a(*J)for J in combinations(P,3)):break
  R=ranks(P);I=list(range(n))
  T=[[0]*n]if z==0 else []
  if n>=2:
   i,j=rng.sample(I,2);T.append([int(h in (i,j))for h in I])
  T.extend([[rng.randrange(2)for _ in P]for _ in range(20)])
  for t in T:
   d,_,_=solve(R,I,t)
   if F(2*n-sum(t),2)==d+1 and (count<8 or sum(t)==2 and base<3):
    case(P,t,n<=6,stats);count+=1;base+=int(sum(t)==2)
   if count>=8 and (n<2 or base>=3):break
  if count>=8 and (n<2 or base>=3):break
 for z in range(15):
  while 1:
   P=[(F(i),F(rng.randrange(-40,41)))for i in range(n)]
   if all(a(*J)for J in combinations(P,3)):break
  case(P,[rng.randrange(2)for _ in P],False,stats)
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
