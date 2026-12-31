#!/usr/bin/env python3
"""Physical full trigonometric hierarchical selector cover; exact arithmetic."""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd,lcm
from random import Random
import json
def det(A):
 n=len(A);M=[list(a) for a in A];den=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if M[i][k]),None)
  if i is None:return 0
  if i!=k:M[i],M[k]=M[k],M[i];sg=-sg
  p=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=M[i][j]*p-M[i][k]*M[k][j];assert v%den==0
    M[i][j]=v//den
   M[i][k]=0
  den=p
 return sg*M[-1][-1]
def ints(r):
 r=list(map(Q,r));D=lcm(*(x.denominator for x in r));a=[int(D*x) for x in r];g=gcd(*a)
 return [x//g for x in a]
def cof(A):
 n=len(A)+1
 return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(n))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,c):return tuple(c*x for x in a)
def r(u):return((1-u*u)/(1+u*u),2*u/(1+u*u))
def frame(u):
 c,s=r(u);C=c*c-s*s;S=2*c*s
 def R(v):
  x,y,z,w=v;return(c*x-s*y,s*x+c*y,C*z-S*w,S*z+C*w)
 return R
EC=(1,0,-1,0);ES=(0,2,0,-1);VP=(0,1,0,2);P0=(1,0,1,0)
def phys(u,b,y,z,e):
 R=frame(u);p=R(P0)
 w=R(add(mul(VP,e*b),mul(add(mul(EC,Q(3,4)*b*b+y),mul(ES,z)),e*e)))
 assert dot(p,w)==0
 d=dot(w,w)/8
 return mul(add(mul(p,1-d),w),1/(1+d))
def facets(P):
 A=[ints([1,*p]) for p in P];F={};outs=0
 for I in combinations(range(len(P)),4):
  n=cof([A[i] for i in I]);assert any(n)
  S=[dot(n,a) for a in A];assert all(S[i]==0 for i in I)
  if not all(S[i]!=0 for i in range(len(A)) if i not in I):return None,outs
  outs+=len(A)-4
  if min(S)==0:F[I]=n
  if max(S)==0:F[I]=mul(n,-1)
 return F,outs
def cyclic_dist(a,b,m):return min(abs(a-b),m-abs(a-b))
def quadrant(p):
 c,s=p
 if c>=0 and s>=0:return 0
 if c<=0 and s>=0:return 1
 if c<=0 and s<=0:return 2
 return 3
def pow2(a):return Q(2)**a
def scale(d2):
 s=0
 while pow2(2*s)>d2:s-=1
 while pow2(2*(s+1))<=d2:s+=1
 return s
def masses(D,I,i,s):
 return sum(D[i][j]<=pow2(2*(s-2)) for j in I),sum(D[i][j]<=pow2(2*(s+2)) for j in I)
def significant(D,I,i,s):
 a,b=masses(D,I,i,s);return b>=2*a
def metric_ctrl(D):
 I=list(range(len(D)));m=len(I);checks=0;bands=0
 for i,j in combinations(I,2):
  s=scale(D[i][j]);a=significant(D,I,i,s);b=significant(D,I,j,s)
  assert a or b;checks+=1
 for i in I:
  L={scale(D[i][j]) for j in I if j!=i}
  E=[s for s in L if significant(D,I,i,s)]
  assert len(E)<=4*(m.bit_length()-1);bands+=len(E)
 return checks,bands
def H(b,y,z,t):return b*b+(1-5*t*t)*y/2-5*t*z
def weakedges(L):
 X=list(sorted(L));G=set()
 for a,b in combinations(X,2):
  if all([(L[j]-L[a])*(b-a)>=(L[b]-L[a])*(j-a) for j in X if j not in (a,b)]):G.add((a,b))
 return G
def cover_partition(F,I):
 G=set();count=0
 def rec(F,I):
  if len(I)<=1:
   assert not F
   return
  m=len(I)//2;L=set(I[:m]);R=set(I[m:]);a=[];b=[];X=set();Y=set()
  for T in F:
   A=tuple(x for x in T if x in L);B=tuple(x for x in T if x in R)
   if not B:a.append(T)
   elif not A:b.append(T)
   elif len(A)>=len(B):assert len(A)>=2;X.add(A[:2])
   else:assert len(B)>=2;Y.add(B[:2])
  for E in (X,Y):
   for p,q in combinations(E,2):
    i,j=p;k,l=q
    assert not (i<k<j<l or k<i<l<j)
   G.update(E)
  rec(a,I[:m]);rec(b,I[m:])
 rec(F,I)
 assert all(any(e in G for e in combinations(T,2)) for T in F)
 return G
# Fixed seeds, explicitly heterogeneous stock choices. Each Q uses the
# prescribed separated exponential template, not an arbitrary height bank.
banks=[
 ([Q(0),Q(1,20),Q(1,10),Q(3,20),Q(1,5),Q(3,10),Q(2,5)],
  [2,3,2,4,2,3,2],
  [[1,1],[1,-1,1],[-1,-1],[1,1,1,-1],[1,-1],[-1,-1,1],[1,1]],
  [Q(1),Q(-2),Q(3,2),Q(1,3),Q(4),Q(-2,3),Q(5)],256),
 ([Q(-2),Q(-1,2),Q(0),Q(1,3),Q(2)],
  [2,3,6,3,2], [[1,-1],[1,-1,-1],[1]*6,[1,1,1],[-1,-1]],
  [Q(1),Q(2),Q(-3),Q(1,2),Q(6)],512),
 ([Q(-1,4),Q(1,8),Q(3,8)], [5,5,3], [[1]*5,[-1]*5,[1,-1,1]],
  [Q(5),Q(-3,2),Q(7)],512),
 ([Q(0),Q(1,20),Q(1,10),Q(3,20),Q(1,5),Q(3,10),Q(2,5)],
  [2]*7,[[1,1] for _ in range(7)],[Q(1),Q(-2),Q(3,2),Q(1,3),Q(4),Q(-2,3),Q(5)],128),
]
for bank,(U,ks,sgn,Sc,exp) in enumerate(banks):
 m=len(U);N=sum(ks);labels=[];Y=[];Z=[];QB=[];P=[]
 for i,k in enumerate(ks):
  M=k+2+i;A=16*k*k
  q={b:sgn[i][b-1]*M**(12*(k-b)) for b in range(1,k+1)}
  y={b:-2*Sc[i]**2/(5*q[b]*q[b]) for b in q}
  z={b:A*Sc[i]/(5*q[b]) for b in q}
  for b in q:labels.append((i,b))
  Y.append(y);Z.append(z);QB.append(q)
 Id={p:n for n,p in enumerate(labels)}
 for ex in (exp,2*exp,3*exp):
  e=pow2(-ex)
  P=[phys(U[i],b,Y[i][b],Z[i][b],e) for i,b in labels]
  assert len(set(P))==N and all(dot(p,p)==2 for p in P)
  F,outs=facets(P)
  if F is not None:break
 else:raise RuntimeError('structural GP failure')
 # Check exact same-sign cyclic3 projection and cyclic4 local score-stock.
 signclasses={};projection_det=local_det=0
 for i,k in enumerate(ks):
  for s in (-1,1):
   L=[b for b in QB[i] if (QB[i][b]>0)==(s>0)]
   if not L:continue
   for sizes in (4,5):
    vals=[]
    for T in combinations(L,sizes):
     if sizes==4:
      A=[ints([1,b,Q(3,4)*b*b+Y[i][b],Z[i][b]]) for b in T];projection_det+=1
     else:A=[ints([1,b,b*b,Y[i][b],Z[i][b]]) for b in T];local_det+=1
     vals.append(det(A))
    assert not vals or min(vals)>0 or max(vals)<0
   signclasses[i,s]=L
 # Choose full macro square coloring, then heaviest one quarter/color
 colors=[]
 for i in range(m):
  used={colors[j] for j in range(i) if cyclic_dist(i,j,m)<=2};colors.append(next(c for c in range(5) if c not in used))
 assert all(colors[i]!=colors[j] for i,j in combinations(range(m),2) if cyclic_dist(i,j,m)<=2)
 Qs=[quadrant(r(u)) for u in U]
 q=max(range(4),key=lambda q:sum(ks[i] for i in range(m) if Qs[i]==q))
 C=max(range(5),key=lambda c:sum(ks[i] for i in range(m) if Qs[i]==q and colors[i]==c))
 I=[i for i in range(m) if Qs[i]==q and colors[i]==C]
 KEEP={i:max((L for (j,s),L in signclasses.items() if j==i),key=len) for i in I}
 assert sum(map(len,KEEP.values()))*40>=N
 D=[[dot(sub(r(u),r(v)),sub(r(u),r(v))) for v in U] for u in U]
 mc,ms=metric_ctrl(D)
 significant_counts={i:len({scale(D[i][j]) for j in I if j!=i and significant(D,I,i,scale(D[i][j]))}) for i in I}
 assert all(v<=4*(len(I).bit_length()-1) for v in significant_counts.values())
 # All weak local H pair inventories, exact chamber inequality checks
 W={};bands={};tvals={};pair_tests=band_checks=0
 for i,j in combinations(range(m),2):
  t=(1+U[i]*U[j])/(U[j]-U[i])
  for a,c,S in [(i,j,t),(j,i,-t)]:
   L={b:H(b,Y[a][b],Z[a][b],S) for b in QB[a]}
   W[a,c]=weakedges(L);pair_tests+=len(L)*(len(L)-1)//2*(len(L)-2)
   if Qs[a]==Qs[c]:
    assert abs(S)>=1
    s=scale(D[a][c]);bands.setdefault((a,s),set()).update(W[a,c])
    tvals.setdefault((a,s),[]).append(abs(Sc[a]*S))
 for (i,s),G in bands.items():
  lo=min(tvals[i,s]);hi=max(tvals[i,s]);assert hi<=3*lo
  A=16*ks[i]**2
  early=[b for b in QB[i] if hi/abs(QB[i][b])<=Q(1,16*A)]
  late=[b for b in QB[i] if lo/abs(QB[i][b])>=16*A*ks[i]]
  trans=set(QB[i])-set(early)-set(late);assert len(trans)<=1
  allowable=trans|({min(late)} if late else set())
  assert all(b==a+1 or b in allowable for a,b in G)
  assert len(G)<=3*(ks[i]-1);band_checks+=len(G)
 # classify every actual facet and cover all kept ones
 G={i:set() for i in I};pure={i:{-1:[],1:[]} for i in I}
 for i,L in KEEP.items():
  if len(L)<=4:G[i].update(combinations(L,2))
  else:G[i].update(tuple(sorted(x)) for x in zip(L,L[1:]+L[:1]))
 counts={'4_macro':0,'3_macro':0,'22':0,'31':0,'single':0,'actual_triple_sign_checked':0,'kept_22':0,'kept_31':0,'kept_pure':0,'same_quarter_22_mass_charges':0}
 covered_candidates=[]
 for T in F:
  Pairs={}
  for n in T:
   i,b=labels[n];Pairs.setdefault(i,[]).append(b)
  r0=len(Pairs)
  if r0==4:
   counts['4_macro']+=1
   assert any(cyclic_dist(i,j,m)==1 for i,j in combinations(Pairs,2))
  elif r0==3:
   counts['3_macro']+=1
   a,b=[i for i,L in Pairs.items() if len(L)==1]
   assert cyclic_dist(a,b,m)<=2
  elif r0==2:
   i,j=Pairs
   if len(Pairs[i])==2:
    counts['22']+=1
    assert tuple(Pairs[i]) in W[i,j] and tuple(Pairs[j]) in W[j,i]
    if Qs[i]==Qs[j]:
     J=[a for a in range(m) if Qs[a]==Qs[i]];s=scale(D[i][j])
     assert significant(D,J,i,s) or significant(D,J,j,s)
     assert tuple(Pairs[i]) in bands[i,s] and tuple(Pairs[j]) in bands[j,s]
     counts['same_quarter_22_mass_charges']+=1
   else:
    counts['31']+=1
    h=max(Pairs,key=lambda h:len(Pairs[h]));B=Pairs[h]
    ss={(QB[h][b]>0) for b in B}
    if len(ss)==1:
     L=signclasses[h,1 if ss.pop() else -1]
     if len(L)>4:
      E=set(tuple(sorted(p)) for p in zip(L,L[1:]+L[:1]))
      assert any(p in E for p in combinations(B,2))
     counts['actual_triple_sign_checked']+=1
  else:counts['single']+=1
  if not all(i in KEEP and all(b in KEEP[i] for b in B) for i,B in Pairs.items()):continue
  covered_candidates.append(Pairs)
  if r0==2:
   i,j=Pairs
   if len(Pairs[i])==2:
    counts['kept_22']+=1;s=scale(D[i][j])
    for a,b in [(i,j),(j,i)]:
     if significant(D,I,a,s):G[a].add(tuple(Pairs[a]))
   else:counts['kept_31']+=1
  elif r0==1:
   counts['kept_pure']+=1;i=next(iter(Pairs));L=KEEP[i]
   if len(L)<=4:continue
   # Actual local scalar-lift side inferred directly from exact chart coordinates.
   def row(b):
    y=Y[i][b];z=Z[i][b];u=Q(3,4)*b*b+y
    h=5*e*e*b*b+e**4*(2*u*u+5*z*z)
    return ints([1,b,u,z,h])
   n=cof([row(b) for b in Pairs[i]])
   ss=[dot(n,row(j)) for j in L if j not in Pairs[i]]
   assert all(ss) and (max(ss)<0 or min(ss)>0) and n[-1]!=0
   sign=(1 if n[-1]>0 else -1)*(1 if min(ss)>0 else -1)
   pure[i][sign].append(tuple(Pairs[i]))
  else:raise RuntimeError('macro color failed')
 pure_edges=0
 for i in I:
  for s,F0 in pure[i].items():
   E=cover_partition(F0,KEEP[i]);assert len(E)<=2*len(KEEP[i])*((len(KEEP[i])-1).bit_length())
   G[i].update(E);pure_edges+=len(E)
 for Pairs in covered_candidates:
  assert any(any(p in G[i] for p in combinations(B,2)) for i,B in Pairs.items())
 independent=[]
 for i,L in KEEP.items():
  U0=set(L);E=G[i]
  while U0:
   a=min(U0,key=lambda a:sum(a in p and all(x in U0 for x in p) for p in E))
   independent.append(Id[i,a]);U0.remove(a)
   U0-={x for p in E if a in p for x in p}
 I0=set(independent)
 if bank==3:assert counts['kept_22']>0
 assert all(not set(T)<=I0 for T in F)
 print(json.dumps(dict(bank=bank,vertices=N,macros=m,actual_facets=len(F),outsider_signs=outs,eps_exp=ex,projection_determinants=projection_det,local4_determinants=local_det,
   mass_pair_checks=mc,significant_macro_bands=ms,local_weak_height_checks=pair_tests,band_edge_checks=band_checks,
   retained_macros=len(I),retained_labels=sum(map(len,KEEP.values())),actual_kept_facets=len(covered_candidates),pure_cover_edges=pure_edges,
   graph_edges=sum(map(len,G.values())),explicit_independent=len(I0),**counts),sort_keys=True),flush=True)
# Metric mass doubling without any Euclidean-dimensional premise:
rng=Random(325)
for m in (8,16,32,64):
 x=[(1<<j)+rng.randrange(max(1,1<<j)) for j in range(m)]
 line=[[(a-b)**2 for b in x] for a in x]
 # generic shortest-path metric: use squared distances to maintain same scale routine
 d=[[0 if i==j else None for j in range(m)] for i in range(m)]
 for i,j in combinations(range(m),2):d[i][j]=d[j][i]=rng.randint(1,1000)
 for k in range(m):
  for i in range(m):
   for j in range(m):d[i][j]=min(d[i][j],d[i][k]+d[k][j])
 for typ,D0 in [('line',line),('path',[[a*a for a in row] for row in d])]:
  a,b=metric_ctrl(D0)
  print(json.dumps({'metric':typ,'vertices':m,'pair_scale_checks':a,'significant_scale_occurrences':b},sort_keys=True),flush=True)
