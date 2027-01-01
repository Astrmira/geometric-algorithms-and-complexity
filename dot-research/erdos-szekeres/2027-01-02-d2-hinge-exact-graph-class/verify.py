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

def graph_stock(L,R,l):
 m=len(L);n=m+l
 assert m and l and list(L)==sorted(L) and list(R)==sorted(R)
 assert all(0<=L[i]<=R[i]<l for i in range(m))
 assert set(range(l))=={j for i in range(m) for j in range(L[i],R[i]+1)}
 original=[];final=[]
 for j in range(l):
  original += [('A',i) for i in range(m) if L[i]==j]
  original.append(('B',j))
  final.append(('B',j))
  final += [('A',i) for i in range(m) if R[i]==j]
 assert len(original)==len(final)==n
 idx={v:i+1 for i,v in enumerate(original)}
 expected={(idx['A',i],idx['B',j]) for i in range(m) for j in range(L[i],R[i]+1)}
 assert all(i<j for i,j in expected)
 old=[(i+1,final.index(v)+1) for i,v in enumerate(original)]
 H=n+2;Roff=10*(n+2)**2
 P=[(-Roff,H)]+old+[(n+Roff,H)]
 span=P[-1][0]-P[0][0];den=100*(1+span)**4+1
 P=[(x,y*den+x*x) for x,y in P]
 assert gp(P)
 negative={(i,j) for i,j in combinations(range(1,n+1),2) if P[i][1]>P[j][1]}
 assert negative==expected
 all_slopes=[slope(P,i,j) for i,j in combinations(range(1,n+1),2)]
 delta=min(abs(x) for x in all_slopes)
 assert delta>0
 for i in range(1,n+1):
  assert -delta<slope(P,0,i)<0<slope(P,i,n+1)<delta
  assert orient(P[0],P[n+1],P[i])<0
 # M exceeds total stock count.
 M=n+3;E=[M]*(n+2);F=E[:];E[-1]=2;F[0]=2
 t=[e+f-2 for e,f in zip(E,F)]
 G,X,Y,S=hinge(P,E,F)
 assert G==expected
 assert all(X[i]+Y[i]==1 for i in range(1,n+1))
 assert X[0]+Y[0]>=2 and X[-1]+Y[-1]>=2
 A=[i for i in range(1,n+1) if original[i-1][0]=='A']
 B=[i for i in range(1,n+1) if original[i-1][0]=='B']
 assert all((X[i],Y[i])==(0,1) for i in A) and all((X[i],Y[i])==(1,0) for i in B)
 rank_exact=n<=24
 if rank_exact:
  U,C=ranks_dp(P);N=len(P)
  assert max(C[0])<=2 and max(U[i][-1] for i in range(N))<=2
  assert C[0][-1]==1 and U[0][-1]<=2
  assert all(E[i]>=max(U[j][i] for j in range(N)) and F[i]>=max(C[i]) for i in range(N))
  assert all(F[i]+E[j]>=2+U[i][j]+C[i][j]-1 for i,j in combinations(range(N),2))
  stats['actual_rank_pairs']+=N*(N-1)//2
 # Independent literal full witness for all edges, since M>N.
 full={(i,j) for i,j in combinations(range(1,n+1),2)
       if orient(P[0],P[i],P[j])<0 and orient(P[i],P[j],P[-1])>0}
 assert full==G
 stats['graphs']+=1;stats['old_vertices']+=n;stats['stock_points']+=n+2
 stats['edges']+=len(G);stats['rank_dp_stocks']+=rank_exact
 stats['component_count']+=len(components(A,B,G))
 return dict(m=m,l=l,edges=len(G),points=len(P),components=len(components(A,B,G)),rank_dp=rank_exact)
stats={x:0 for x in ['graphs','old_vertices','stock_points','edges','rank_dp_stocks','actual_rank_pairs','component_count']}
dense=[graph_stock([0]*a,[b-1]*a,b) for a,b in [(1,1),(2,5),(5,5),(7,11),(15,20)]]
matching=[graph_stock(list(range(a)),list(range(a)),a) for a in (2,4,8,12,20)]
rng=Random(73653);count=0;largest=None
while count<250:
 m=rng.randrange(1,15);l=rng.randrange(1,15)
 L=sorted(rng.randrange(l) for _ in range(m));R=sorted(rng.randrange(l) for _ in range(m))
 L[0]=0;R[-1]=l-1;R=[max(a,b) for a,b in zip(L,R)]
 if any(L[i+1]>R[i]+1 for i in range(m-1)):continue
 r=graph_stock(L,R,l);count+=1
 if largest is None or r['edges']>largest['edges']:largest=r
print(json.dumps(dict(stats=stats,dense=dense,matching=matching,random_largest=largest),indent=2,sort_keys=True))
