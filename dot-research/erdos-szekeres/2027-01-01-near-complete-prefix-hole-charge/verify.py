#!/usr/bin/env python3
"""Exact physical verification of heterogeneous-to-uniform path-dual reduction."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
from math import lcm
import json
rng=Random(831125)
def area(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def slope(a,b):
 return Q(b[1]-a[1],b[0]-a[0])
def ranks(P):
 n=len(P);assert all(P[i][0]<P[i+1][0]for i in range(n-1))
 E=sorted((slope(P[i],P[j]),i,j)for i in range(n)for j in range(i+1,n))
 # Equal slopes may occur, but adjacent same slope would violate no-three-collinear.
 assert all(area(P[i],P[j],P[k])for i,j,k in combinations(range(n),3))
 def run(edges):
  R=[[-1]*n for _ in range(n)]
  for i in range(n):R[i][i]=0
  for w,i,j in edges:
   for a in range(i+1):
    if R[a][i]>=0:R[a][j]=max(R[a][j],R[a][i]+1)
  return R
 U=run(E);C=run(reversed(E))
 return U,C,[max(U[i][j]for i in range(j+1))for j in range(n)],[max(C[i][j]for j in range(i,n))for i in range(n)]
def H(R,i,j):
 return R[0][i][j]+R[1][i][j]
def L(R,J):
 return 0 if not J else R[2][J[0]]+R[3][J[-1]]+sum(H(R,i,j)-1 for i,j in zip(J,J[1:]))
def glue(A,B):
 X=max(x for x,y in A)+1-min(x for x,y in B)
 B=[(x+X,y)for x,y in B]
 internal=[slope(p,q)for V in [A,B]for p,q in combinations(V,2)]
 threshold=min(internal,default=Q(0))
 Y=1
 while max(slope(p,(x,y-Y))for p in A for x,y in B)>=threshold:Y*=2
 return A+[(x,y-Y)for x,y in B]
def tree(m):
 k=m.bit_length()-1;split=m-(1<<k)
 def rec(h,start):
  if h==k:
   if start<split:return glue([(0,0)],[(0,0)]),[h+1,h+1]
   return [(0,0)],[h]
  A,a=rec(h+1,start);B,b=rec(h+1,start+(1<<(k-h-1)))
  return glue(A,B),a+b
 P,l=rec(0,0);assert len(P)==m
 R=ranks(P);assert l==[u+v for u,v in zip(R[2],R[3])]
 cost=(k+2)*m-(1<<(k+1));assert sum(l)==cost
 return P,R,cost
def force(P,positive):
 if len(P)<2:return P
 S=[slope(p,q)for p,q in combinations(P,2)]
 k=(1-int(min(S))) if positive else (-1-int(max(S)))
 while (min(S)+k<=0 if positive else max(S)+k>=0):k+=1 if positive else -1
 return [(x,y+k*x)for x,y in P]
def centers(n):
 # Small actual general-position integer stocks, with occasional extreme orientations.
 while True:
  P=[(i,rng.randrange(-100,101))for i in range(n)]
  if all(area(a,b,c)for a,b,c in combinations(P,3)):return P
def material(P,m):
 act=[i for i in range(len(P))if m[i]];Rfull=ranks(P)
 if not act:return 0
 P=[P[i]for i in act];m=[m[i]for i in act];R=ranks(P)
 P=force(P,False)
 C=[];local=[];depth=0;cost=0
 for k in m:
  V,Ri,c=tree(k);C.append(force(V,True));local.append(Ri)
  depth+=k;cost+=c
 labels=[(i,j)for i,k in enumerate(m)for j in range(k)]
 M=1
 while True:
  V=[(P[i][0]*M+C[i][j][0],P[i][1]*M+C[i][j][1])for i,j in labels]
  # Positive integer common scaling corresponds to epsilon=1/M.
  if all(V[i][0]<V[i+1][0]for i in range(len(V)-1))and all(slope(V[a],V[b])<0 for a,b in combinations(range(len(V)),2)if labels[a][0]!=labels[b][0])and all(area(V[a],V[b],V[c])*area(P[labels[a][0]],P[labels[b][0]],P[labels[c][0]])>0 for a,b,c in combinations(range(len(V)),3)if len({labels[a][0],labels[b][0],labels[c][0]})==3):break
  M*=2;assert M<2**200
 RV=ranks(V);pairChecks=0
 for a,(i,j) in enumerate(labels):
  assert RV[2][a]==R[2][i]+local[i][2][j] and RV[3][a]==R[3][i]+local[i][3][j]
  for b in range(a+1,len(V)):
   k,l=labels[b]
   if i==k:
    assert RV[0][a][b]==local[i][0][j][l]and RV[1][a][b]==local[i][1][j][l]
   else:
    assert RV[0][a][b]==R[0][i][k]+local[k][2][l]
    assert RV[1][a][b]==R[1][i][k]+local[i][3][j]
   pairChecks+=1
 def project(J):
  D={}
  for a in J:
   i,j=labels[a];D.setdefault(i,[]).append(j)
  orig=list(D)
  lhs=L(RV,J)
  rhs=L(R,orig)+sum(L(local[i],D[i])for i in D)
  assert lhs==rhs
  originalL=L(Rfull,[act[i]for i in orig]);assert originalL>=L(R,orig)
  return lhs,originalL,orig,sum(L(local[i],D[i])for i in D)
 if len(V)<=14:
  count=0
  for n in range(len(V)+1):
   for J in combinations(range(len(V)),n):project(J);count+=1
 else:
  count=400
  for _ in range(count):project([i for i in range(len(V))if rng.random()<rng.randrange(11)/10])
 return dict(points=V,N=len(V),centers=len(P),originalCenters=len(Rfull[2]),cloneCosts=cost,scale=str(M),pairChecks=pairChecks,sequenceChecks=count,project=project,rank=RV,act=act,m=m)
def flow(R,q):
 # Independent integer min-cost flow with unit vertex capacities.
 n=len(R[2]);s=2*n;t=s+1;G=[[]for _ in range(t+1)]
 def add(i,j,w,c,tag):
  E=[j,w,c,len(G[j]),tag];G[i].append(E);G[j].append([i,-w,0,len(G[i])-1,None])
 add(s,t,0,q,"direct")
 for i in range(n):
  add(s,i,R[2][i],q,"start");add(i,n+i,0,1,"gate");add(n+i,t,R[3][i],q,"end")
  for j in range(i+1,n):add(n+i,j,H(R,i,j)-1,q,"hop")
 total=0
 for _ in range(q):
  D=[None]*len(G);D[s]=0;prev=[None]*len(G)
  for __ in range(len(G)-1):
   changed=False
   for i in range(len(G)):
    if D[i] is None:continue
    for j,e in enumerate(G[i]):
     v,w,c,b,tag=e
     if c and (D[v] is None or D[v]<D[i]+w):
      D[v]=D[i]+w;prev[v]=(i,j);changed=True
   if not changed:break
  j=t;seen=set()
  while j!=s:
   assert j not in seen;seen.add(j);i,k=prev[j];e=G[i][k];e[2]-=1;G[j][e[3]][2]+=1;j=i
  total+=D[t]
 paths=[]
 for _ in range(q):
  i=s;J=[]
  while i!=t:
   for e in G[i]:
    j,w,c,k,tag=e
    if tag and G[j][k][2]>0:
     G[j][k][2]-=1;i=j
     if j<n:J.append(j)
     break
   else:raise AssertionError("flow decomposition")
  paths.append(J)
 assert len({i for J in paths for i in J})==sum(map(len,paths))
 assert total==sum(L(R,J)for J in paths)
 return paths,total
def hnum(m,s):
 if not m:return 0
 k=m.bit_length()-1
 return (s-k-1)*m+(1<<(k+1))
def bank(n,s,m):
 P=centers(n);q=1<<s;assert all(0<=a<=q//2 for a in m)
 B=material(P,m)
 if not B:return dict(n=n,q=q,zero=True,target=-q)
 R=B.pop("rank");project=B.pop("project");act=B.pop("act");positive=B.pop("m")
 uniform=0;projected=0
 # Actual q optimal disjoint paths on this physical expanded stock.
 paths,uniform=flow(R,q)
 assert uniform>=(s+1)*B["N"]-q
 counts=[0]*len(positive);local=0
 for J in paths:
  lv,lp,O,lc=project(J);projected+=lp;local+=lc
  for i in O:counts[i]+=1
 assert all(c<=v for c,v in zip(counts,positive))
 assert local<=B["cloneCosts"] and projected>=uniform-local
 tgt=sum(hnum(v,s)for v in m)-q
 assert (s+1)*B["N"]-B["cloneCosts"]==sum(hnum(v,s)for v in m)
 assert projected>=tgt
 B.update(q=q,m=m,uniform=uniform,projected=projected,target=tgt,localTotal=local,usedCaps=counts)
 return B

def words(P):
 E=sorted((slope(P[i],P[j]),i,j)for i in range(len(P))for j in range(i+1,len(P)))
 U=[0]*len(P);V=U[:];W=[[]for _ in P]
 for z,i,j in E:
  if U[j]<U[i]+1:W[j]+=['H']*(U[i]+1-U[j]);U[j]=U[i]+1
  if V[i]<V[j]+1:W[i]+=['V']*(V[j]+1-V[i]);V[i]=V[j]+1
 return [tuple(w)for w in W],U,V
def transforms(w,p,r=None):
 # Single toggle at p, or move H at r to V at p by swap. Both return
 # explicit increasing-x virtual word chains, in opposite event orders.
 assert w[p]=='V'
 cup=[w];v=list(w);prev=p
 end=len(w)-1 if r is None else r
 if r is not None:assert w[r]=='H'
 for j in range(p+1,end+1):
  if w[j]=='H':
   assert v[prev]=='V' and v[j]=='H';v[prev],v[j]='H','V';prev=j;cup.append(tuple(v))
 if r is None:
  v[prev]='H';cup.append(tuple(v))
 B=tuple(v)
 cap=[w];v=list(w)
 if r is None:
  prev=max(j for j in range(p,len(w))if w[j]=='V');v[prev]='H';cap.append(tuple(v))
 else:prev=r
 for j in range(prev-1,p-1,-1):
  if w[j]=='V':
   assert v[prev]=='H'and v[j]=='V';v[prev],v[j]='V','H';prev=j;cap.append(tuple(v))
 assert tuple(v)==B
 return B,cup,cap
def checkchain(P,X,M,sg):
 # X is virtual path; remove genuinely missing words and adjacent repeated actual leaves.
 J=[];lost=0
 for w in X:
  if w not in M:lost+=1;continue
  j=M[w]
  if not J or J[-1]!=j:J.append(j)
 assert all(a<b for a,b in zip(J,J[1:]))
 assert all(sg*area(P[a],P[b],P[c])>0 for a,b,c in zip(J,J[1:],J[2:]))
 return len(J)-1,lost
def h(x):
 if not x:return Q(0)
 s=0
 while Q(1,1<<s)>x:s+=1
 return min(Q(1,1<<j)+j*x for j in range(max(s-2,0),s+3))
def complete_tree(m):
 # Arbitrary full ordered tree with control on depth, not only balanced.
 def rec(k):
  if k==1:return [(0,0)]
  t=rng.randrange(max(1,k//3),min(k,2*k//3+1))
  return glue(rec(t),rec(k-t))
 return rec(m)
def audit(P,complete,fullmoves=False):
 R=ranks(P);W,u,v=words(P);assert u==R[2]and v==R[3]
 K=max(map(len,W));M={}
 for j,w in enumerate(W):
  for t in product2(K-len(w)):
   leaf=w+t;assert leaf not in M;M[leaf]=j
 N=1<<K;hole=N-len(M);assert (hole==0)==complete
 prefixes={w[:j]for w in W for j in range(len(w))}
 leaves=set(W);holes={p+(b,)for p in prefixes for b in ('V','H')if p+(b,)not in prefixes and p+(b,)not in leaves}
 hcount=lambda p:sum(x!=p[0]for x in p[1:])
 assert sum(1<<(K-len(p))for p in holes)==hole
 hb=sum(Q(hcount(p),1<<len(p))for p in holes)
 hit=0;missingCup=missingCap=0;marg=[0]*len(P);prob=[]
 for l in map(len,W):
  alpha=Q(1,1<<l);cap=min(2*alpha,Q(1,2))
  x=cap*Q(rng.randrange(11),10);prob.append(x)
 # physical endpoint pairing, actual random rational cap mixtures
 score=Q(0);marg=[Q(0)]*len(P);extra=Q(0);missingWords={}
 for tail in product2(K-1):
  a=('V',)+tail;b,cup,cap=transforms(a,0);assert b==('H',)+tail
  A=M.get(a);B=M.get(b)
  pa=prob[A]*Q(1<<len(W[A]),2)if A is not None else Q(0)
  pb=prob[B]*Q(1<<len(W[B]),2)if B is not None else Q(0)
  both=max(Q(0),pa+pb-1)
  if A is not None:marg[A]+=pa
  if B is not None:marg[B]+=pb
  if A is not None and B is not None:
   assert A<B
   uc,lc=checkchain(P,cup,M,1);vc,lv=checkchain(P,cap,M,-1)
   c=R[2][B]+R[3][A]-H(R,A,B)+1
   # Loss count only missing virtual words whose flipped/swapped position
   # is reached by the actual endpoint prefix; counting all missing is a safe upper.
   assert 0<=u[B]-uc<=lc and 0<=v[A]-vc<=lv
   assert 1<=c<=1+lc+lv
   if complete:assert uc==u[B]and vc==v[A]and c==1
   score+=pa*(u[A]+v[A])+pb*(u[B]+v[B])-both*c
   missingCup+=lc;missingCap+=lv;extra+=both*(c-1);hit+=1
   for w in cup[1:-1]+cap[1:-1]:
    if w not in M:missingWords[w]=missingWords.get(w,0)+1
  else:
   if A is not None:score+=pa*(u[A]+v[A])
   if B is not None:score+=pb*(u[B]+v[B])
  da=(h(prob[A])-(u[A]+v[A])*prob[A])*Q(1<<len(W[A]),2)if A is not None else 0
  db=(h(prob[B])-(u[B]+v[B])*prob[B])*Q(1<<len(W[B]),2)if B is not None else 0
  assert da+db+both<=1-Q((A is None)+(B is None),2)
 assert all(z/Q(N//2)==x for z,x in zip(marg,prob))
 assert all(c<=K-1 for c in missingWords.values())and missingCup+missingCap<=hole*(K-1)
 assert all(c<=hcount(next(p for p in holes if w[:len(p)]==p))for w,c in missingWords.items())
 target=sum(h(x)for x in prob)-1
 assert score/Q(N//2)>=target+Q(hole,N)-2*hb
 assert score/Q(N//2)>=target-Q(2*(K-1)*hole,N)
 if complete:assert score/Q(N//2)>=target
 checks=0
 if fullmoves:
  assert complete and len(P)==N # equal-length complete
  for a in M:
   for p in range(K):
    if a[p]!='V':continue
    for r in [None]+[j for j in range(p+1,K)if a[j]=='H']:
     b,cup,cap=transforms(a,p,r);A=M[a];B=M[b];assert A<B
     uc,lc=checkchain(P,cup,M,1);vc,lv=checkchain(P,cap,M,-1);assert not lc and not lv
     c=u[B]+v[A]-H(R,A,B)+1
     if r is None:
      assert uc==1+sum(x=='H'for x in a[p+1:])and vc==1+sum(x=='V'for x in a[p+1:])
      assert c<=p+1
     else:
      assert uc+vc==r-p+1 and c<=K-r+p
     checks+=1
 return dict(n=len(P),K=K,complete=complete,holeWords=hole,pairedActual=hit,missingCup=missingCup,missingCap=missingCap,mergeExtra=str(extra/Q(N//2)),score=str(score/Q(N//2)),target=str(target),allMoves=checks,holePrefixCount=len(holes),holeEntropy=str(hb),improvedLoss=str(2*hb-Q(hole,N)))
from itertools import product as product2base
def product2(k):
 return product2base(('V','H'),repeat=k)
B=[]
for k in range(1,7):
 P,_,_=tree(1<<k);B.append(audit(P,True,True))
for m in[3,5,7,10,13,18,24,31]:
 for _ in range(3):B.append(audit(complete_tree(m),True))
P0=[(0,-38),(1,27),(2,0),(3,-40),(4,-12),(5,-57),(6,-100),(7,49)]
assert all(u+v==3 for u,v in zip(ranks(P0)[2],ranks(P0)[3]))
B.append(audit(P0,True,True))
for _ in range(4):
 B.append(audit(material(P0,[rng.randrange(1,5)for i in P0])["points"],True))
for n in[3,5,7,8,12,16]:
 for _ in range(8):
  P=centers(n);w,u,v=words(P);K=max(map(len,w));complete=sum(1<<(K-len(a))for a in w)==1<<K
  B.append(audit(P,complete))

Pbad=[(0,-21),(1,-3),(2,72),(3,-58),(4,98),(5,77)]
R=ranks(Pbad);W,u,v=words(Pbad);K=max(map(len,W));M={}
for j,w in enumerate(W):
 for t in product2(K-len(w)):M[w+t]=j
A=[M.get(('V',)+w)for w in product2(K-1)];D=[M.get(('H',)+w)for w in product2(K-1)]
def c(a,b):
 if a is None or b is None:return 0
 i,j=sorted([a,b]);return u[j]+v[i]-H(R,i,j)+1
from itertools import permutations
natural=sum(c(a,b)for a,b in zip(A,D));best=min(sum(c(a,D[j])for a,j in zip(A,Q0))for Q0 in permutations(range(len(D))))
assert K==4 and len(M)==12 and natural==9 and best<=8
print(json.dumps(dict(banks=B,badNatural=dict(P=Pbad,words=W,u=u,v=v,left=A,right=D,naturalCost=natural,optRepairedCost=best,q=1<<(K-1))),indent=2,sort_keys=True))
