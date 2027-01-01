#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import combinations
from math import comb
from random import Random
import json

def orient(p,q,r):
    return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
def gp(P):
    return all(orient(*z) for z in combinations(P,3))
def slope(P,i,j):
    return Q(P[j][1]-P[i][1],P[j][0]-P[i][0])
def ranks(P):
    n=len(P); U=[[0]*n for _ in P]; C=[[0]*n for _ in P]
    for mask in range(1,1<<n):
        I=[i for i in range(n) if mask>>i&1]
        O=[orient(P[a],P[b],P[c]) for a,b,c in zip(I,I[1:],I[2:])]
        if all(o>0 for o in O): U[I[0]][I[-1]]=max(U[I[0]][I[-1]],len(I)-1)
        if all(o<0 for o in O): C[I[0]][I[-1]]=max(C[I[0]][I[-1]],len(I)-1)
    u=[max(U[i][j] for i in range(n)) for j in range(n)]
    v=[max(C[i]) for i in range(n)]
    return U,C,u,v
def table(P,t):
    U,C,u,v=ranks(P); E=[]
    for j in range(len(P)):
        E.append(max([u[j]]+[E[i]+U[i][j]+C[i][j]-1-t[i] for i in range(j)]))
    D=max([0]+[e+b-z for e,b,z in zip(E,v,t)])
    F=[D+z-e for e,z in zip(E,t)]
    return D,E,F
def legal(P,t,D,E,F):
    U,C,u,v=ranks(P); n=len(P)
    assert D>=0
    assert all(e>=a and f>=b and e+f==D+z for e,f,z,a,b in zip(E,F,t,u,v))
    assert all(F[i]+E[j]>=D+U[i][j]+C[i][j]-1 for i in range(n) for j in range(i+1,n))
def scan(P,E,F):
    n=len(P); X=E[:];Y=F[:];states={};desc=[[] for _ in P]
    es=sorted(combinations(range(n),2),key=lambda ij:(-slope(P,*ij),ij))
    for i,j in es:
        a=min(X[i],X[j]-1); b=min(Y[j],Y[i]-1)
        desc[i]+=[(1,0)]*(X[i]-a);desc[j]+=[(0,1)]*(Y[j]-b)
        X[i]=a;Y[j]=b
        assert min(X[i],Y[j])>=0
        assert X[i]<X[j] and Y[i]>Y[j]
        states[i,j]=(X[i],X[j],Y[i],Y[j])
    paths=[]
    for i in range(n):
        steps=[(1,0)]*X[i]+[(0,1)]*Y[i]+list(reversed(desc[i]))
        pos=(0,0);edges=set()
        for a,b in steps:
            nxt=(pos[0]+a,pos[1]+b);edges.add((pos,nxt));pos=nxt
        assert pos==(E[i],F[i])
        paths.append(edges)
    return states,paths
def sweep_rows(P,states,M):
    n=len(P); prev=set(); exchange={};orders=[]
    for k in range(M+1):
        reach=[0]*n
        for (u,v),(_,_,Y_u,Y_v) in states.items():
            if Y_u<=k:
                for a in range(u,v):
                    if orient(P[u],P[v],P[a])>=0: reach[a]|=1<<v
        for a in reversed(range(n)):
            for b in range(a+1,n):
                if reach[a]>>b&1:reach[a]|=reach[b]
        rev={(a,b) for a,b in combinations(range(n),2) if reach[a]>>b&1}
        assert prev<=rev;assert k or not rev
        for a,b in rev-prev:
            assert states[a,b][3]<k<=states[a,b][2]
            exchange[a,b]=k
        # number of predecessors in the chosen relation
        key=[sum((j<i and (j,i) not in rev) or (j>i and (i,j) in rev)
                 for j in range(n) if i!=j) for i in range(n)]
        assert sorted(key)==list(range(n))
        order=sorted(range(n),key=lambda a:key[a])
        assert all((key[a]>key[b])==((a,b) in rev) for a,b in combinations(range(n),2))
        orders.append(key);prev=rev
    assert len(prev)==n*(n-1)//2
    return exchange,orders
def sweeps(P,S,E,F):
    R,ro=sweep_rows(P,S,max(F));n=len(P)
    PP=[(-x,-y) for x,y in reversed(P)];SS={}
    for (i,j),(Xi,Xj,Yi,Yj) in S.items():
        SS[n-1-j,n-1-i]=(Yj,Yi,Xj,Xi)
    RR,co=sweep_rows(PP,SS,max(E))
    Cs={(i,j):RR[n-1-j,n-1-i]-1 for i,j in combinations(range(n),2)}
    CO=[[n-1-rr[n-1-i] for i in range(n)] for rr in co]
    for (i,j),(Xi,Xj,Yi,Yj) in S.items():
        assert Xi<=Cs[i,j]<Xj
    return R,Cs,ro,CO
def min_keep(intervals,M):
    ints=sorted((b,a) for a,b in intervals if b<M);keep=set();w=[]
    for b,a in ints:
        if not any(a<=k<=b for k in keep):
            keep.add(b);w.append((a,b))
    assert all(b<c for (a,b),(c,d) in zip(w,w[1:]))
    assert all(any(a<=k<=b for k in keep) for b,a in ints)
    # Literal independent hitting optimum, on the small banks.
    assert len(keep)==min(mask.bit_count() for mask in range(1<<M)
          if all(any(mask>>k&1 for k in range(a,b+1)) for b,a in ints))
    return keep
def erasure(P,t,D,E,F,S,I,A,B):
    L=len(A)+len(B);assert L<=D
    ph=lambda z,C:z-sum(a<z for a in C)
    for i,j in combinations(I,2):
        Xi,Xj,Yi,Yj=S[i,j]
        assert ph(Xi,A)<ph(Xj,A) and ph(Yi,B)>ph(Yj,B)
    QP=[P[i] for i in I];Qt=[t[i] for i in I]
    EE=[E[i]-len(A) for i in I];FF=[F[i]-len(B) for i in I]
    legal(QP,Qt,D-L,EE,FF)
    assert table(QP,Qt)[0]<=D-L
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def allocation(D,t,E,F):
    # Finite all-depth graded constraints determine whether literal allocation succeeds.
    feasible=all(sum(C(T-z,A-e) for z,e in zip(t,E) if z<=T)
                 <=sum(C(T,A-j) for j in range(D+1))
                 for T in range(max(t)+1) for A in range(T+D+1))
    used=[];ok=True
    for i in sorted(range(len(t)),key=lambda i:(t[i],E[i])):
        found=False
        for j in range(D+1):
            if not 0<=E[i]-j<=t[i]:continue
            for v in range(1<<t[i]):
                if v.bit_count()!=E[i]-j:continue
                w=tuple((v>>a)&1 for a in range(t[i]))
                if any(j==k and w[:len(z)]==z for k,z in used):continue
                used.append((j,w));found=True;break
            if found:break
        if not found:ok=False;break
    assert ok==feasible
    return ok

def full_edges(P,E,F):
 cups=set(); caps=set(); n=len(P)
 for mask in range(1,1<<n):
  I=[i for i in range(n) if mask>>i&1]
  if len(I)<2:continue
  O=[orient(P[a],P[b],P[c]) for a,b,c in zip(I,I[1:],I[2:])]
  if len(I)-1==E[I[-1]] and all(o>0 for o in O):cups.add(tuple(I[:2]))
  if len(I)-1==F[I[0]] and all(o<0 for o in O):caps.add(tuple(I[-2:]))
 return cups&caps
def hinge(P,E,F):
 X=E[:];Y=F[:];G=set();S={}
 for i,j in sorted(combinations(range(len(P)),2),key=lambda z:-slope(P,*z)):
  X[i]=min(X[i],X[j]-1);Y[j]=min(Y[j],Y[i]-1)
  S[i,j]=(X[i],X[j],Y[i],Y[j])
  assert X[i]>=0 and Y[j]>=0
  if (X[i],Y[i],X[j],Y[j])==(0,1,1,0):G.add((i,j))
 return G,X,Y,S
def components(A,B,G,restrict=None):
 V=set(A+B); groups=[]
 while V:
  Q=[V.pop()];cur=Q[:]
  while Q:
   u=Q.pop()
   adj={b if a==u else a for a,b in G if a==u or b==u}
   new=adj&V;V-=new;Q.extend(new);cur.extend(new)
  groups.append(sorted(cur))
 return groups
def greedy(A,B,G,c):
 c=c.copy();i=j=0;M=0
 L=[min([b for b,x in enumerate(B) if (a,x) in G]+[len(B)]) for a in A]
 R=[max([b for b,x in enumerate(B) if (a,x) in G]+[-1]) for a in A]
 while i<len(A) and j<len(B):
  if not c[A[i]]:i+=1;continue
  if not c[B[j]]:j+=1;continue
  if j<L[i]:j+=1;continue
  if j>R[i]:i+=1;continue
  assert (A[i],B[j]) in G
  x=min(c[A[i]],c[B[j]]);M+=x;c[A[i]]-=x;c[B[j]]-=x
 return M
def ranks_dp(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     o=orient(P[h],P[i],P[j])
     if o>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if o<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C

from fractions import Fraction
from math import lcm
def integerize(P):
 d=lcm(*(z.denominator for p in P for z in map(Fraction,p)))
 return [(int(x*d),int(y*d)) for x,y in P]
def perturb(P):
 span=max(x for x,y in P)-min(x for x,y in P)
 ax=max(abs(x) for x,y in P); den=100*(1+span+ax)**4+1
 return [(x,y*den+x*x) for x,y in P]
def anchor(old):
 old=integerize(old)
 span=old[-1][0]-old[0][0];H=max(y for x,y in old)+1
 R=10*(H-min(y for x,y in old)+1)*(span+1)+1
 P=[(old[0][0]-R,H)]+old+[(old[-1][0]+R,H)]
 P=perturb(P)
 N=len(P);assert gp(P)
 delta=min(abs(slope(P,i,j)) for i,j in combinations(range(1,N-1),2))
 assert all(-delta<slope(P,0,i)<0<slope(P,i,N-1)<delta for i in range(1,N-1))
 assert all(orient(P[0],P[-1],P[i])<0 for i in range(1,N-1))
 return P
def pos_ranks(P,I):
 X={i:0 for i in I};Y=X.copy()
 edges=[(i,j) for i,j in combinations(I,2) if slope(P,i,j)>0]
 for i,j in sorted(edges,key=lambda z:slope(P,*z)):
  X[j]=max(X[j],X[i]+1);Y[i]=max(Y[i],Y[j]+1)
 return X,Y
stats={s:0 for s in ['perfect_graphs','perfect_vertices','perfect_edges','perfect_rank_pairs','clone_stocks','clone_vertices','clone_edges','clone_rank_pairs','anchored_rank_formula_checks']}
def check(P,O,expected,do_dp,kind):
 n=len(O);I=list(range(1,n+1));A=[i for i in I if O[i-1][0]=='A'];B=[i for i in I if O[i-1][0]=='B']
 negative={(i,j) for i,j in combinations(I,2) if P[i][1]>P[j][1]}
 assert negative==expected
 X,Y=pos_ranks(P,I);XA,YA=pos_ranks(P,A);XB,YB=pos_ranks(P,B);XA.update(XB);YA.update(YB)
 assert X==XA and Y==YA
 E=[0]+[1+X[i]+(i in B) for i in I]+[2]
 F=[2]+[1+Y[i]+(i in A) for i in I]+[0];t=[e+f-2 for e,f in zip(E,F)]
 assert sum(Fraction(1,2**z) for z in t)==3
 assert sum(Fraction(1,2**t[i]) for i in A)==Fraction(1,2)
 assert sum(Fraction(1,2**t[i]) for i in B)==Fraction(1,2)
 G,r,s,_=hinge(P,E,F);assert G==expected
 assert all((r[i],s[i])==(0,1) for i in A) and all((r[i],s[i])==(1,0) for i in B)
 if kind=='perfect':
  stats['perfect_graphs']+=1;stats['perfect_vertices']+=n;stats['perfect_edges']+=len(G)
 else:stats['clone_stocks']+=1;stats['clone_vertices']+=n;stats['clone_edges']+=len(G)
 if do_dp:
  U,C=ranks_dp(P);N=len(P)
  assert U[0][-1]+C[0][-1]==3
  assert all(U[0][i]==1+X[i] and C[0][i]==1+(i in B) and U[i][-1]==1+(i in A) and C[i][-1]==1+Y[i] for i in I)
  assert all(E[i]>=max(U[j][i] for j in range(N)) and F[i]>=max(C[i]) for i in range(N))
  assert all(F[i]+E[j]>=1+U[i][j]+C[i][j] for i,j in combinations(range(N),2))
  stats['anchored_rank_formula_checks']+=4*n
  stats[kind+'_rank_pairs']+=N*(N-1)//2
 return E,F,t
def perfect(L,R):
 m=len(L);n=2*m
 assert all(L[i]<=i<=R[i] for i in range(m))
 O=[];O2=[]
 for j in range(m):
  O += [('A',i) for i in range(m) if L[i]==j];O.append(('B',j))
  O2.append(('B',j));O2 += [('A',i) for i in range(m) if R[i]==j]
 idx={v:i+1 for i,v in enumerate(O)}
 expected={(idx['A',i],idx['B',j]) for i in range(m) for j in range(L[i],R[i]+1)}
 assert all(i<j for i,j in expected)
 K=n+2;old=[(i+1,K**(O2.index(v)+1)) for i,v in enumerate(O)]
 P=anchor(old);E,F,t=check(P,O,expected,m<=15,'perfect')
 assert all(t[i]==(k+2 if k<m-1 else m) for i,(v,k) in enumerate(O,1))
 return old,O,expected,t[1:-1]
def clone(old,O,G,t,sizes):
 # Local pure cups, which are complete binary comb codes, with slope greater than every old secant.
 Q=[];labels=[];parents=[]
 old=[(Fraction(x),Fraction(y)) for x,y in old]
 L=max(1,1+max(Fraction(old[j][1]-old[i][1],old[j][0]-old[i][0]) for i,j in combinations(range(len(old)),2)))
 eps=Fraction(1,10)
 while True:
  Q=[];labels=[];parents=[]
  for i,((x,y),m) in enumerate(zip(old,sizes)):
   for a in range(m):
    Q.append((x+eps*a,y+L*eps*a+eps*eps*a*a))
    labels.append((O[i][0],(O[i][1],a)));parents.append(i)
  if not all(Q[i][0]<Q[i+1][0] for i in range(len(Q)-1)):eps/=10;continue
  intra=[];cross=[];ok=True
  for i,j in combinations(range(len(Q)),2):
   s=Fraction(Q[j][1]-Q[i][1],Q[j][0]-Q[i][0])
   if parents[i]==parents[j]:intra.append(s)
   else:
    cross.append(s)
    if (s<0)!=((parents[i]+1,parents[j]+1) in G):ok=False;break
  if not ok or intra and max(cross)>=min(intra):eps/=10;continue
  if all(len(set(parents[k] for k in ij))<3 or
         orient(*(Q[k] for k in ij))*orient(*(old[parents[k]] for k in ij))>0
         for ij in combinations(range(len(Q)),3)):break
  eps/=10
 P=anchor(Q);expected={(i+1,j+1) for i,j in combinations(range(len(Q)),2) if (parents[i]+1,parents[j]+1) in G}
 Ee,Ff,tt=check(P,labels,expected,len(Q)<=34,'clone')
 assert all(tt[i]==t[parent]+(a+1 if a<sizes[parent]-1 else a) for i,(parent,(_,(_,a))) in enumerate(zip(parents,labels),1))
 return dict(vertices=len(Q),edges=len(expected),sizes=sizes)
rng=Random(10283);largest=None;clones=[]
for z in range(180):
 m=rng.randrange(1,11)
 L=sorted(rng.randrange(i+1) for i in range(m));R=sorted(rng.randrange(i,m) for i in range(m))
 assert all(L[i]<=i<=R[i] for i in range(m))
 old,O,G,t=perfect(L,R)
 if z<40:
  sizes=[rng.randrange(1,4) for _ in old];clones.append(clone(old,O,G,t,sizes))
 if largest is None or len(G)>largest['edges']:largest=dict(m=m,edges=len(G),L=L,R=R)
extra=[]
for m in (1,2,4,8,16,25):
 old,O,G,t=perfect(list(range(m)),list(range(m)))
 extra.append(dict(m=m,edges=len(G),vertices=len(O)))
 # Strongly unequal complete bipartite components via matching clones.
 if m<=8:clones.append(clone(old,O,G,t,[1+i%4 for i in range(len(O))]))
old,O,G,t=perfect([0]*12,[11]*12)
extra.append(dict(m=12,edges=len(G),vertices=len(O)))
print(json.dumps(dict(stats=stats,largest_random=largest,explicit=extra,clone_sizes=clones),indent=2,sort_keys=True))
