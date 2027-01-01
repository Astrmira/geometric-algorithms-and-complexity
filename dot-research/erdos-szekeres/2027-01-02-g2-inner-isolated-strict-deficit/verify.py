#!/usr/bin/env python3
"""Exact replay of single-discordant insertion saturation via four projective slice chains."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(230127)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len(set(x for x,y in P))==len(P)and all(ori(*q)for q in combinations(P,3))
def slope(a,b):return(b[1]-a[1])/(b[0]-a[0])
def rank(P):
 E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(len(P)),2));n=len(P)
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));return [[a+b for a,b in zip(x,y)]for x,y in zip(U,C)]
def phys(rs):return sorted([(F(r,r+s),F(1,r+s))for r,s in rs])
def fullrank(P):
 H=rank([(F(0),F(0))]+P+[(F(1),F(0))])
 n=len(P);alpha=[H[0][i+1]-2 for i in range(n)];beta=[H[i+1][-1]-2 for i in range(n)]
 return H,alpha,beta
def scans(P):
 A=[(y/x,(1-x)/x)for x,y in P];B=[(y/(1-x),x/(1-x))for x,y in P];n=len(P)
 def comp(i,j):return(A[i][0]-A[j][0])*(B[i][0]-B[j][0])>0
 def scan(phase):
  X=[0]*n;Y=[0]*n;W=['']*n;S=B if phase==1 else A
  E=[]
  for i,j in combinations(range(n),2):
   if S[i][0]>S[j][0]:i,j=j,i
   m=slope(S[i],S[j])
   if m>0:E.append((m,i,j))
  for m,i,j in sorted(E,reverse=True):
   if phase==1:
    d=max(0,Y[j]+1-Y[i]);Y[i]+=d;W[i]+='0'*d
    if comp(i,j):
     d=max(0,X[i]+1-X[j]);X[j]+=d;W[j]+='1'*d
   else:
    d=max(0,X[j]+1-X[i]);X[i]+=d;W[i]+='1'*d
    if comp(i,j):
     d=max(0,Y[i]+1-Y[j]);Y[j]+=d;W[j]+='0'*d
  return X,Y,W
 X1,Y1,W1=scan(1);X2,Y2,W2=scan(2)
 return A,B,comp,X1,Y1,W1,X2,Y2,W2
def chain(A,B,cup):
 if cup:
  return [A]+[B[:p]+'0'+B[p+1:]for p in range(1,len(B))if B[p]=='1']+[B]
 return [A]+[A[:p]+'1'+A[p+1:]for p in range(len(A)-1,0,-1)if A[p]=='0']+[B]
def project(V,map_,first=None):
 J=[]
 for h,z in enumerate(V):
  i=first if h==0 and first is not None else map_(z)
  if not J or J[-1]!=i:J.append(i)
 return J
def strict(P,J,cup,sign=None):
 assert all(P[i][0]<P[j][0]for i,j in zip(J,J[1:]))
 S=[slope(P[i],P[j])for i,j in zip(J,J[1:])]
 assert all((x<y if cup else x>y)for x,y in zip(S,S[1:]))
 if sign is not None:assert all(sign*x>0 for x in S)
def G(H,t):
 n=len(t);E=[0]*(n+1)
 for j in range(1,n+1):E[j]=max([H[0][j]-1]+[E[i]-t[i-1]+H[i][j]-1 for i in range(1,j)])
 return max(H[0][-1]-2,max(E[i]-t[i-1]+H[i][-1]-2 for i in range(1,n+1)))
def rs(x):return (x[0]/x[1],(1-x[0])/x[1])
def m(a,b):
 ra,sa=rs(a);rb,sb=rs(b)
 return ra<rb and sa>sb
def kind(a,b):
 ra,sa=rs(a);rb,sb=rs(b)
 if ra<rb and sa<sb:return 'R'
 if ra>rb and sa>sb:return 'L'
 assert ra<rb and sa>sb
 return 'M'
def leg(P,u,mode):
 # modes: d outgoing R cup; c outgoing L cap; e incoming L cup; f incoming R cap.
 P=sorted(P);inc=mode in 'ef';cup=mode in 'de';typ={'d':'R','c':'L','e':'L','f':'R'}[mode]
 E=sorted((slope(a,b),a,b)for a,b in combinations(P,2)if kind(a,b)==typ)
 if cup==inc:E.reverse()
 D={u:[u]}
 for z,a,b in E:
  i,j=(b,a) if inc else (a,b)
  if i in D:
   L=([j]+D[i])if inc else(D[i]+[j])
   if len(L)>len(D.get(j,[])):D[j]=L
 V=max(D.values(),key=lambda v:(len(v),v))
 assert (V[-1]==u if inc else V[0]==u)
 chaincheck(V,cup)
 return V
def chaincheck(V,cup):
 assert all(a[0]<b[0]for a,b in zip(V,V[1:]))
 Z=[slope(a,b)for a,b in zip(V,V[1:])]
 assert all((a<b if cup else a>b)for a,b in zip(Z,Z[1:]))
def local(groups):
 return {u:{typ:leg(Q,u,typ)for typ in 'dcef'}for Q in groups for u in Q}

from math import comb
def C(a,b):return 0 if a<0 or b<0 else comb(a+b,a)
stats=Counter()
def check(P):
 P=sorted(P);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 H,A,B=fullrank(P)
 if H[0][-1]!=4:return
 ME=[(u,v)for u,v in combinations(P,2)if m(u,v)]
 S={u for u,v in ME};T={v for u,v in ME};I=set(P)-S-T
 if not I or not S or S&T:return
 SI=sorted(S|I);TI=sorted(T|I)
 _,aS,bS=fullrank(SI);_,aT,bT=fullrank(TI)
 aS=dict(zip(SI,aS));bS=dict(zip(SI,bS));aT=dict(zip(TI,aT));bT=dict(zip(TI,bT))
 inner=all(rs(p)[0]>rs(q)[0]and rs(p)[1]>rs(q)[1]for p in I for q in S|T)
 preserve=all(leg(SI,u,'c')[-1]in S for u in S)and all(leg(TI,v,'f')[0]in T for v in T)
 if inner:assert preserve
 if not preserve or not inner:return
 p=min(I,key=lambda u:rs(u)[0]);assert all(rs(p)[0]<=rs(q)[0]and rs(p)[1]<=rs(q)[1]for q in I)
 straddle=any(u[0]<p[0]<v[0]for u,v in ME)
 hp=A[P.index(p)]+B[P.index(p)]
 assert min(aS[p]+bS[p],aT[p]+bT[p])<=hp-1
 if straddle:assert max(aS[p]+bS[p],aT[p]+bT[p])<=hp-1
 stats['straddle_stocks']+=int(straddle)
 stats['stocks']+=1;stats['inner_stocks'if inner else 'other_preserved_stocks']+=1;stats['max_isolates']=max(stats['max_isolates'],len(I));stats['isolated_labels']+=len(I)
 assert all(A[P.index(u)]>=aS[u]and B[P.index(u)]>=bS[u]+1 for u in S)
 assert all(A[P.index(v)]>=aT[v]+1 and B[P.index(v)]>=bT[v]for v in T)
 assert all(A[P.index(p)]>=max(aS[p],aT[p])and B[P.index(p)]>=max(bS[p],bT[p])for p in I)
 for z in range(4):
  aa=[a+rng.randrange(3)for a in A]
  bb=[max([B[i],2-aa[i]]+[H[i+1][j+1]-aa[j]for j in range(i+1,n)])for i in range(n)]
  t=[a+b-1 for a,b in zip(aa,bb)]
  assert G(H,t)<=2
  mass=sum(F(1,1<<q)for q in t);wp=F(1,1<<t[P.index(p)])
  assert mass<=2-(wp if straddle else wp/2)
  stats['strict_deficit_controls']+=1
  na=dict(zip(P,aa));nb=dict(zip(P,bb))
  I0=[p for p in I if nb[p]==bS[p]and na[p]==aT[p]]
  stats['fee_tables']+=1;stats['no_spare_occurrences']+=len(I0);stats['all_spare_tables']+=int(not I0)
  for th in [F(1,9),F(1,3),F(1,2),F(2,3),F(8,9)]:
   assert sum(th**a*(1-th)**b for a,b in zip(aa,bb))<=1
   stats['biased_controls']+=1
  for i in range(max(aa)+4):
   for j in range(max(bb)+4):
    D=C(i,j)-sum(C(i-a,j-b)for a,b in zip(aa,bb))
    loss=sum(na[p]==i and nb[p]==j for p in I0)
    assert D>=-loss
    stats['coefficient_controls']+=1
    stats['negative_actual_coefficients']+=int(D<0)
for n in range(4,11):
 for k in range(800):
  check(phys(zip(rng.sample(range(1,100),n),rng.sample(range(1,100),n))))
# Constructed complete or arbitrary height-two cores with a jointly increasing inner tail.
for z in range(500):
 n=rng.randrange(3,9)
 core=phys(zip(rng.sample(range(1,80),n),rng.sample(range(1,80),n)))
 k=rng.randrange(1,6)
 inner=phys(zip(sorted(rng.sample(range(100,300),k)),sorted(rng.sample(range(100,300),k))))
 check(core+inner)
# Explicit no-spare diagnostic, separately high feasible other budgets.
P=phys([(20,46),(65,90),(70,91),(62,63),(44,5)])
H,A,B=fullrank(P);p=2
AA=[x+10 for x in A];BB=[x+10 for x in B];AA[p]=A[p];BB[p]=B[p]
assert G(H,[a+b-1 for a,b in zip(AA,BB)])<=2
_,aS,bS=fullrank(P[:4]);_,aT,bT=fullrank(P[1:])
assert AA[p]==aT[p-1]==1 and BB[p]==bS[p]==1
stats['explicit_no_spare']=1
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
