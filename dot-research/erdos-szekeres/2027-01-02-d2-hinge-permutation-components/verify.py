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
rng=Random(724832)
stats={s:0 for s in ['stocks','hinge_nonempty','hinge_vertices','hinge_edges','strong_order_checks','cover_checks','component_checks','large_controls','large_points','large_edges','large_components','literal_rank_pair_checks']}
def small(P,t,E,F):
 D=2; legal(P,t,D,E,F)
 G,X,Y,S=hinge(P,E,F)
 assert G==full_edges(P,E,F)
 A=[i for i in range(len(P)) if (X[i],Y[i])==(0,1)]
 B=[i for i in range(len(P)) if (X[i],Y[i])==(1,0)]
 assert set(A)=={a for a,b in G};assert set(B)=={b for a,b in G}
 stats['stocks']+=1;stats['hinge_vertices']+=len(A)+len(B);stats['hinge_edges']+=len(G)
 if not G:return
 stats['hinge_nonempty']+=1
 R,Cs,ro,co=sweeps(P,S,E,F)
 assert all((ro[1][i]>ro[1][j])==((i,j) in G) for i,j in combinations(sorted(A+B),2))
 assert all((co[1][i]>co[1][j])==((i,j) in G) for i,j in combinations(sorted(A+B),2))
 ls=[];rs=[]
 for a in A:
  nb=[j for j,b in enumerate(B) if (a,b) in G]
  L=sum(b<a for b in B);Rr=sum(ro[1][b]<ro[1][a] for b in B)-1
  assert nb==list(range(L,Rr+1));ls.append(L);rs.append(Rr)
 assert ls==sorted(ls) and rs==sorted(rs)
 for a,a1 in combinations(A,2):
  for b,b1 in combinations(B,2):
   if (a,b1) in G and (a1,b) in G:
    assert (a,b) in G and (a1,b1) in G
   stats['strong_order_checks']+=1
 I=sorted(A+B)
 for comp in components(A,B,G):
  assert comp==[i for i in I if min(comp)<=i<=max(comp)]
  J=sorted(A+B,key=lambda i:ro[1][i])
  assert set(comp)==set(J[min(J.index(i) for i in comp):max(J.index(i) for i in comp)+1])
  stats['component_checks']+=1
 for z in range(4):
  if z==0: c={i:2**(max(t)-t[i]) for i in I}
  elif z==1:
   N=max(t);AA=rng.randrange(N+3)
   c={i:C(N-t[i],AA-E[i]) for i in I}
  else:c={i:rng.randrange(6) for i in I}
  opt=min(sum(c[i] for k,i in enumerate(I) if mask>>k&1)
   for mask in range(1<<len(I)) if all(mask>>I.index(a)&1 or mask>>I.index(b)&1 for a,b in G))
  assert opt==greedy(A,B,G,c)
  stats['cover_checks']+=1
for z in range(3500):
 n=rng.randrange(4,9)
 while True:
  P=list(enumerate(rng.sample(range(-10000,10000),n)))
  if gp(P):break
 t=[rng.randrange(5) for _ in P];D,E,F=table(P,t)
 if D>2:continue
 a=rng.randrange(3-D);E=[e+a for e in E];F=[2+v-e for v,e in zip(t,E)]
 small(P,t,E,F)
# A direct two-component genuine witness with small integers.
P=[(-1,-20),(0,0),(1,-2),(2,-6),(3,-1),(10,1000),(11,998),(12,994),(13,999),(14,1019)]
E=[2]*5+[4]*4+[3];F=[3]+[4]*4+[2]*5;t=[e+f-2 for e,f in zip(E,F)]
assert gp(P);small(P,t,E,F)
G,_,_,_=hinge(P,E,F);assert G=={(2,3),(6,7)}
small_two=dict(P=P,E=E,F=F,t=t,G=sorted(G))
def block(L,R):
 T=(L+4)*(201+L)+1
 P=[(-d,-100*d-d*(d+1)//2) for d in reversed(range(1,L+1))]
 P += [(0,0),(1,-2),(2,-6),(3,-1)]
 P += [(3+d,-1+T*d+d*(d+1)//2) for d in range(1,R+1)]
 return P
def multi(b):
 Ps=[block(2*(b-1-i),2*i) for i in range(b)]
 B=1+max(abs(z) for P in Ps for p in P for z in p);K=4*B+1;A=16*B*(K+1)
 P=[];ids=[];E=[];F=[];W=[]
 for i,Q in enumerate(Ps):
  off=len(P);L=2*(b-1-i);R=2*i
  P.extend((x+i*A,y+i*K*A) for x,y in Q);ids.extend([i]*len(Q))
  E.extend([R+2]*len(Q));F.extend([L+2]*len(Q))
  W.append((off,off+L+1,off+L+2,off+len(Q)-1,L,R))
 span=P[-1][0]-P[0][0];den=2*span**3+1
 P=[(x,y*den+x*x) for x,y in P] # vertically scaled rational perturbation
 assert gp(P)
 inter=[];intra=[]
 for i,j in combinations(range(len(P)),2):
  (intra if ids[i]==ids[j] else inter).append(slope(P,i,j))
 assert not inter or max(intra)<min(inter)
 for h,p,q,j,L,R in W:
  h0=h+L;j0=q+1
  assert orient(P[h0],P[q],P[p])>0 and orient(P[q],P[j0],P[p])>0 and orient(P[j0],P[h0],P[p])>0
  cap=list(range(h,q+1));cup=list(range(p,j+1))
  assert len(cap)-1==F[h] and len(cup)-1==E[j]
  assert all(orient(P[a],P[b],P[c])<0 for a,b,c in zip(cap,cap[1:],cap[2:]))
  assert all(orient(P[a],P[b],P[c])>0 for a,b,c in zip(cup,cup[1:],cup[2:]))
  left=list(range(h,h0));base=list(range(h0,j0+1));right=list(range(j0+1,j+1))
  if left:assert min(slope(P,a,c) for a in left for c in base)>max(slope(P,a,c) for a,c in combinations(base,2))
  if right:assert min(slope(P,a,c) for a in left+base for c in right)>max(slope(P,a,c) for a,c in combinations(left+base,2))
 G,X,Y,_=hinge(P,E,F)
 assert all(ids[a]==ids[b] for a,b in G)
 assert all((p,q) in G for h,p,q,j,L,R in W)
 A=[i for i in range(len(P)) if (X[i],Y[i])==(0,1)];B=[i for i in range(len(P)) if (X[i],Y[i])==(1,0)]
 comps=components(A,B,G);assert len(comps)>=b
 if b<=4:
  U,C=ranks_dp(P);n=len(P)
  assert all(E[i]>=max(U[j][i] for j in range(n)) and F[i]>=max(C[i]) for i in range(n))
  assert all(F[i]+E[j]>=U[i][j]+C[i][j]+1 for i,j in combinations(range(n),2))
  stats['literal_rank_pair_checks']+=n*(n-1)//2
 stats['large_controls']+=1;stats['large_points']+=len(P);stats['large_edges']+=len(G);stats['large_components']+=len(comps)
 return dict(blocks=b,points=len(P),edges=len(G),components=len(comps),fee=2*b,
             exact_rank_dp=b<=4)
large=[multi(b) for b in range(1,9)]
print(json.dumps(dict(stats=stats,small_two=small_two,multiblocks=large),indent=2,sort_keys=True))
