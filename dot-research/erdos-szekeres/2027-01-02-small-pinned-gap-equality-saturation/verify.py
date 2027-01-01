#!/usr/bin/env python3
"""Exact equality insertion saturation replay: cells, paths, chain pockets."""
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
from collections import Counter
import json
rng=Random(723901)
def orient(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def slope(a,b):return (b[1]-a[1])/(b[0]-a[0])
def chain_ok(P,J,cup):
 return all((orient(P[a],P[b],P[c])>0 if cup else orient(P[a],P[b],P[c])<0)for a,b,c in zip(J,J[1:],J[2:]))
def all_old(P):
 n=len(P);chains={};U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for cup,R in ((True,U),(False,C)):
  for k in range(1,n+1):
   for J in combinations(range(n),k):
    if chain_ok(P,J,cup):
     key=(cup,J[0],J[-1])
     if R[J[0]][J[-1]]<k-1:chains[key]=[];R[J[0]][J[-1]]=k-1
     if R[J[0]][J[-1]]==k-1:chains.setdefault(key,[]).append(J)
 u=[max(U[i][j]for i in range(j+1))for j in range(n)]
 v=[max(row)for row in C]
 terms={}
 for i in range(n):
  terms['u',i]=[J for h in range(i+1)if U[h][i]==u[i]for J in chains[True,h,i]]
  terms['v',i]=[J for j in range(i,n)if C[i][j]==v[i]for J in chains[False,i,j]]
  for j in range(i+1,n):
   terms['U',i,j]=chains[True,i,j];terms['C',i,j]=chains[False,i,j]
 return U,C,u,v,terms
def scan(P):
 n=len(P);E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(n),2))
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));u=[max(U[i][j]for i in range(j+1))for j in range(n)];v=[max(row)for row in C]
 return U,C,u,v
def L(R,J):
 return 0 if not J else R[2][J[0]]+R[3][J[-1]]+sum(R[0][i][j]+R[1][i][j]-1 for i,j in zip(J,J[1:]))
def paths(n):return [J for k in range(n+1)for J in combinations(range(n),k)]
def cut_gaps(P,t):
 D=lambda Q,tt:max(L(all_old(Q),J)-sum(tt[i]for i in J)for J in paths(len(Q)))
 d=D(P,t)
 return [d-D(P[:k],t[:k])-D(P[k:],t[k:])for k in range(1,len(P))]
def pockets(P,term,Js):
 # (cup, a,b,left_support,right_support, free_side) where segment endpoints a,b, or free side -1/+1.
 cup=term[0]in ('u','U');out=[]
 for J in Js:
  for h,(a,b)in enumerate(zip(J,J[1:])):
   out.append((cup,a,b,J[h-1]if h else None,J[h+2]if h+2<len(J)else None,0))
  if term[0]=='u':out.append((cup,J[0],J[0],None,J[1]if len(J)>1 else None,-1))
  if term[0]=='v':out.append((cup,J[-1],J[-1],J[-2]if len(J)>1 else None,None,1))
 return out
def contains(P,p,pocket):
 cup,a,b,q,r,side=pocket;sg=1 if cup else -1
 if side==0:
  if not(P[a][0]<p[0]<P[b][0]):return False
  if sg*orient(P[a],p,P[b])<=0:return False
  if q is not None and sg*orient(P[q],P[a],p)<=0:return False
  if r is not None and sg*orient(p,P[b],P[r])<=0:return False
  return True
 if side<0:return p[0]<P[a][0]and(r is None or sg*orient(p,P[a],P[r])>0)
 return p[0]>P[a][0]and(q is None or sg*orient(P[q],P[a],p)>0)
def compress(P,polys):
 by={}
 for Z in polys:
  cup,a,b,q,r,side=Z;sg=1 if cup else -1
  by.setdefault((cup,a,b,side),[]).append(Z)
 out=[]
 for (cup,a,b,side),group in by.items():
  sg=1 if cup else -1
  # For oriented cup (reflect caps), min previous slope and max next slope.
  qs=[z[3]for z in group];rs=[z[4]for z in group]
  q=None if None in qs else min(qs,key=lambda q:sg*slope(P[q],P[a]))
  r=None if None in rs else max(rs,key=lambda r:sg*slope(P[b],P[r]))
  out.append((cup,a,b,q,r,side))
  # Independent optimal prefix/suffix combination indeed occurs as an explicit candidate.
  assert any(z[3]==q and z[4]==r for z in group)
 return out
def cells(P):
 lines=sorted(set((slope(a,b),a[1]-slope(a,b)*a[0])for a,b in combinations(P,2)))
 xs=set(a[0]for a in P)
 for (m,c),(o,d)in combinations(lines,2):
  if m!=o:xs.add((d-c)/(m-o))
 xs=sorted(xs);samples=[xs[0]-1]+[(x+y)/2 for x,y in zip(xs,xs[1:])]+[xs[-1]+1]
 seen=set()
 for x in samples:
  ys=sorted(set(m*x+c for m,c in lines))
  for y in [ys[0]-1]+[(a+b)/2 for a,b in zip(ys,ys[1:])]+[ys[-1]+1]:
   sig=tuple(x>a[0]for a in P)+tuple(y>m*x+c for m,c in lines)
   if sig not in seen:seen.add(sig);yield x,y
def control(P,t,full,stats):
 R=all_old(P);U,C,u,v,T=R;n=len(P);Jall=paths(n);net=[L(R,J)-sum(t[i]for i in J)for J in Jall];D=max(net)
 S=sum(F(1,1<<a)for a in t);eq=S==D+1
 tight=[J for J,val in zip(Jall,net)if val==D]
 A=[max(L(R,J)-v[i]-sum(t[h]for h in J if h!=i)for J in Jall if J and J[-1]==i)for i in range(n)]
 B=[max(L(R,J)-u[i]-sum(t[h]for h in J if h!=i)for J in Jall if J and J[0]==i)for i in range(n)]
 terms=set()
 for J in tight:
  if J:
   terms.add(('u',J[0]));terms.add(('v',J[-1]))
   for i,j in zip(J,J[1:]):terms.add(('U',i,j));terms.add(('C',i,j))
 terms2={('u',i)for i in range(n)if u[i]+B[i]-t[i]==D}|{('v',i)for i in range(n)if A[i]+v[i]-t[i]==D}
 for i,j in combinations(range(n),2):
  if A[i]-t[i]+U[i][j]+C[i][j]-1+B[j]-t[j]==D:terms2.update([('U',i,j),('C',i,j)])
 assert terms==terms2
 Polys=[z for term in terms for z in pockets(P,term,T[term])]
 Small=[z for term in terms for z in compress(P,pockets(P,term,T[term]))]
 stats['explicit_pockets']+=len(Polys);stats['compressed_pockets']+=len(Small)
 if n==1:
  Cels=[(P[0][0]-1,P[0][1]),(P[0][0]+1,P[0][1])]
 elif full:Cels=list(cells(P))
 else:
  Cels=[]
  while len(Cels)<15:
   p=(F(rng.randrange(-10*n,20*n),11),F(rng.randrange(-200,201),7))
   if all(p[0]!=a[0]for a in P)and all(orient(a,b,p)for a,b in combinations(P,2)):Cels.append(p)
 for p in Cels:
  Q=sorted(P+[p]);pos=Q.index(p);I=[Q.index(a)for a in P];rr=scan(Q)
  vals=[L(rr,tuple(I[i]for i in J))-sum(t[i]for i in J)for J in Jall]
  assert all(0<=x-y<=1 for x,y in zip(vals,net))
  d=max(vals);assert D<=d<=D+1
  b=any(contains(P,p,z)for z in Polys);bs=any(contains(P,p,z)for z in Small)
  assert b==bs==(d==D+1)
  assert b==any(x>y and y==D for x,y in zip(vals,net))
  allnew=paths(len(Q));M=max(L(rr,J)-sum(t[I.index(i)]for i in J if i!=pos)for J in allnew if pos in J)
  c=max(0,M-d)
  assert max(d,M-c)==d
  if c:assert max(d,M-(c-1))==d+1
  stats['insertion_cells']+=1;stats['path_increment_checks']+=len(vals);stats['rank_pocket_tests']+=1
  stats['equality_cells']+=int(eq);stats['unraised']+=int(d==D);stats['positive_insert_price']+=int(c>0)
  if eq:assert d==D+1
 stats['banks']+=1;stats['equality_banks']+=int(eq);stats['D_'+str(D)]+=1
 return {'D':D,'mass':str(S),'cells':len(Cels),'tight_paths':len(tight),'pockets':len(Polys),'compressed':len(Small)}
def make(Y):return [(F(i),F(y))for i,y in enumerate(Y)]
# Boundary and multigap controls. Rank scan and explicit path enumeration above.
def D_paid(R,I,t):
 U,C,u,v=R;E=[];D=0
 for k,j in enumerate(I):
  E.append(max([u[j]]+[E[h]-t[h]+U[i][j]+C[i][j]-1 for h,i in enumerate(I[:k])]))
  D=max(D,E[k]-t[k]+v[j])
 return D
def glue_low(A,B):
 if not A:return B
 dx=A[-1][0]+1-B[0][0];B=[(x+dx,y)for x,y in B]
 S=[slope(a,b)for P in (A,B)for a,b in combinations(P,2)]
 m=min(S,default=F(0));T=1
 while max(slope(a,(x,y-T))for a in A for x,y in B)>=m:T*=2
 return A+[(x,y-T)for x,y in B]
def tree(m):
 if m==1:return [(F(0),F(0))]
 k=rng.randrange(1,m)
 return glue_low(tree(k),tree(m-k))
def gap_budget(R,anchors,I,t):
 U,C,u,v=R;n=len(t);G=[]
 a0=anchors[0];P=[k for k in range(a0)]
 G.append(max([u[I[a0]]]+[u[I[J[0]]]+sum(U[I[i]][I[j]]+C[I[i]][I[j]]-1 for i,j in zip(J,J[1:]+(a0,)))-sum(t[i]for i in J)
                          for ell in range(1,len(P)+1)for J in combinations(P,ell)]))
 for a,b in zip(anchors,anchors[1:]):
  G.append(max(sum(U[I[i]][I[j]]+C[I[i]][I[j]]-1 for i,j in zip((a,)+J,J+(b,)))-1-sum(t[i]for i in J)
               for ell in range(b-a)for J in combinations(range(a+1,b),ell)))
 al=anchors[-1];P=list(range(al+1,n))
 G.append(max([v[I[al]]]+[v[I[J[-1]]]+sum(U[I[i]][I[j]]+C[I[i]][I[j]]-1 for i,j in zip((al,)+J,J))-sum(t[i]for i in J)
                          for ell in range(1,len(P)+1)for J in combinations(P,ell)]))
 return G
stats=Counter()
for n in range(1,11):
 for z in range(25):
  P=tree(n);Q=glue_low(P,[(F(0),F(0))]);R=scan(Q);RR=scan(P);h=[a+b for a,b in zip(RR[2],RR[3])]
  assert R[2][-1]==1 and all(R[0][i][-1]==1 and R[1][i][-1]==RR[3][i]+1 for i in range(n))
  for t0 in [h[:],[rng.randrange(1,5)for _ in P]]:
   t=t0+[0];G=gap_budget(R,[n],list(range(n+1)),t)[0]
   assert (G==1)==all(a>=b for a,b in zip(t0,h))
   if G==1:assert sum(F(1,1<<x)for x in t0)<=1
   stats['boundary_price_banks']+=1
  if n>1:
   t=h+[0];assert min(h)>=1 and sum(F(1,1<<x)for x in t)==2
   assert D_paid(R,list(range(n+1)),t)==1
   stats['boundary_equalities']+=1
for m in [2,3,4,5]:
 for z in range(5):
  P=[];t=[];anchors=[]
  for b in range(m):
   Q=tree(2+rng.randrange(4));RR=scan(Q);h=[a+b for a,b in zip(RR[2],RR[3])]
   Q=glue_low(Q,[(F(0),F(0))]);P=glue_low(P,Q);t+=h+[0];anchors.append(len(t)-1)
  assert all(orient(*Q)for Q in combinations(P,3));R=scan(P);D=D_paid(R,list(range(len(P))),t)
  assert sum(F(1,1<<x)for x in t)==D+1
  G=gap_budget(R,anchors,list(range(len(P))),t)
  assert sum(G)==m and G[:-1]==[1]*m and G[-1]==0 and len(anchors)-1+sum(G)==D
  if len(P)<=11:
   Jall=[J for J in paths(len(P))if set(anchors)<=set(J)]
   assert max(L(R,J)-sum(t[i]for i in J)for J in Jall)==len(anchors)-1+sum(G);stats['anchor_path_enumerations']+=len(Jall)
  if len(P)<=9:Samples=cells(P)
  else:
   Samples=[]
   while len(Samples)<40:
    x=F(rng.randrange(-10,10*len(P)),7);y=F(rng.randrange(-100000,100001),3)
    if all(x!=a[0]for a in P)and all(orient(a,b,(x,y))for a,b in combinations(P,2)):Samples.append((x,y))
  for p in Samples:
   Q=sorted(P+[p]);I=[Q.index(a)for a in P];NR=scan(Q);Dminus=D_paid(NR,I,t)
   NG=gap_budget(NR,anchors,I,t)
   assert Dminus==D+1 and len(anchors)-1+sum(NG)==D+1
   stats['multigap_insertion_cells']+=1
  stats['multigap_stocks']+=1
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
