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

from math import ceil
stats={s:0 for s in ['perfect_graphs','perfect_vertices','perfect_edges','perfect_rank_pairs','clone_stocks','clone_vertices','clone_edges','clone_rank_pairs','anchored_rank_formula_checks']}
extra_stats={s:0 for s in ['natural_runs','joins','local_rank_checks','join_increment_checks','unbalanced_graphs','hall_deficient_balanced','disconnected_graphs','preset_y_order_checks']}
rng=Random(826924)
def positive_min(P):
 c=[slope(P,i,j) for i,j in combinations(range(len(P)),2) if P[i][1]<P[j][1]]
 return min(c) if c else Fraction(1)
def place_right(L,R):
 # all positive cross slopes strictly below all child positive slopes
 threshold=min(positive_min(L),positive_min(R));spread=max(y for x,y in L+R)-min(y for x,y in L+R)
 gap=ceil(Fraction(spread,1)/threshold)+1
 shift=L[-1][0]+gap-R[0][0]
 Q=L+[(x+shift,y) for x,y in R]
 assert all(slope(Q,i,j)<threshold for i in range(len(L)) for j in range(len(L),len(Q)) if Q[i][1]<Q[j][1])
 return Q
def place_color(Y,cap):
 n=len(Y);X=[0]
 for i in range(1,n):
  # strictly decreasing slopes for A, strictly increasing for B
  factor=2**(i if cap else n-i)
  X.append(X[-1]+(Y[i]-Y[i-1])*factor)
 P=list(zip(X,Y))
 assert all(orient(P[a],P[b],P[c])<0 if cap else orient(P[a],P[b],P[c])>0 for a,b,c in combinations(range(n),3))
 return P
def localcheck(P,O):
 I=list(range(len(P)));A=[i for i,v in enumerate(O) if v[0]=='A'];B=[i for i,v in enumerate(O) if v[0]=='B']
 X,Y=pos_ranks(P,I);XA,YA=pos_ranks(P,A);XB,YB=pos_ranks(P,B);XA.update(XB);YA.update(YB)
 assert X==XA and Y==YA
 for Cc in [A,B]:
  assert sum(Fraction(1,2**(X[i]+Y[i])) for i in Cc)==1
 extra_stats['local_rank_checks']+=len(P)
 return X,Y
def anchor_preserve_y(old):
 assert all(isinstance(x,int) and isinstance(y,int) for x,y in old)
 span=old[-1][0]-old[0][0];H=max(y for x,y in old)+1
 R=10*(H-min(y for x,y in old)+1)*(span+1)+1
 P=[(old[0][0]-R,H)]+old+[(old[-1][0]+R,H)]
 ay=max(abs(y) for x,y in P);den=100*(1+ay)**4+1
 P=[(x*den+y*y,y) for x,y in P]
 N=len(P);assert gp(P)
 assert [y for x,y in P[1:-1]]==[y for x,y in old]
 delta=min(abs(slope(P,i,j)) for i,j in combinations(range(1,N-1),2))
 assert delta>0
 for i in range(1,N-1):
  assert -delta<slope(P,0,i)<0<slope(P,i,N-1)<delta and orient(P[0],P[-1],P[i])<0
 return P
def setup(L,R,l,yvalues):
 m=len(L);n=m+l;assert len(yvalues)==n and all(a<b for a,b in zip(yvalues,yvalues[1:]))
 O=[];O2=[]
 for j in range(l):
  O += [('A',i) for i in range(m) if L[i]==j];O.append(('B',j))
  O2.append(('B',j));O2 += [('A',i) for i in range(m) if R[i]==j]
 idx={v:i+1 for i,v in enumerate(O)}
 G={(idx['A',i],idx['B',j]) for i in range(m) for j in range(L[i],R[i]+1)}
 assert all(i<j for i,j in G)
 Y={v:yvalues[k] for k,v in enumerate(O2)}
 cs=sorted(set(L));cs.append(l);pieces=[];names=[]
 for aa,bb in zip(cs,cs[1:]):
  AA=[('A',i) for i in range(m) if L[i]==aa];BB=[('B',j) for j in range(aa,bb)]
  assert AA and BB
  assert all(R[i]>=aa for _,i in AA);assert R[AA[-1][1]]>=bb-1
  A=place_color([Y[v] for v in AA],True);B=place_color([Y[v] for v in BB],False)
  P=place_right(A,B);V=AA+BB
  X,Yp=localcheck(P,V)
  for k in range(len(AA)):
   assert X[k]==int(k>0) and Yp[k]==len(AA)-k-1
  for k in range(len(BB)):
   h=len(AA)+k;assert X[h]==k and Yp[h]==int(k+1<len(BB))
  pieces.append(P);names.append(V);extra_stats['natural_runs']+=1
 # Join all natural runs by a balanced binary recursion, retaining the same fixed y values.
 def join(a,b):
  if b==a+1:return pieces[a],names[a]
  mid=(a+b)//2;L,Ln=join(a,mid);R,Rn=join(mid,b);O=Ln+Rn
  Xl,Yl=pos_ranks(L,list(range(len(L))));Xr,Yr=pos_ranks(R,list(range(len(R))))
  P=place_right(L,R);X,Y=localcheck(P,O)
  for i in range(len(L)):assert X[i]==Xl[i] and Y[i]==Yl[i]+1
  for j in range(len(R)):i=len(L)+j;assert X[i]==Xr[j]+1 and Y[i]==Yr[j]
  extra_stats['joins']+=1;extra_stats['join_increment_checks']+=len(P)
  return P,O
 old,names2=join(0,len(pieces));assert names2==O
 assert [p[1] for p in old]==[Y[v] for v in O];extra_stats['preset_y_order_checks']+=len(old)
 assert {(i+1,j+1) for i,j in combinations(range(n),2) if old[i][1]>old[j][1]}==G
 P=anchor_preserve_y(old);E,F,t=check(P,O,G,n<=28,'perfect')
 extra_stats['unbalanced_graphs']+=m!=l
 extra_stats['hall_deficient_balanced']+=(m==l and any(not L[i]<=i<=R[i] for i in range(m)))
 Cc=components([idx['A',i] for i in range(m)],[idx['B',j] for j in range(l)],G)
 extra_stats['disconnected_graphs']+=len(Cc)>1
 return dict(m=m,l=l,edges=len(G),runs=len(pieces),components=len(Cc),max_fee=max(t),rank_dp=n<=28)
failedcases=[([0,2,3,5,5,5,5],[2,3,4,5,5,5,5],6),([0,1,2,3,3,3,5],[2,4,5,5,5,6,6],7),([0,0,1,2,4,5,5],[0,3,3,4,4,5,6],7),([0,2,2,2,2,4,4],[1,2,2,4,4,5,6],7),([0,0,2,2,3,4,5],[0,1,2,3,3,4,5],6),([0,0,0,1,2,2,5],[0,0,1,1,3,5,5],6),([0,1,2,2,3,5],[3,3,4,4,4,5],6),([0,2,5],[1,4,5],6),([0,0,1,2,2,2,3],[0,1,1,2,2,2,3],4),([0,1,2,2,2,3,4],[0,1,3,3,3,4,4],5)]
tests=[]
for L,R,l in failedcases:
 tests.append(setup(L,R,l,sorted(rng.sample(range(-10000,10000),len(L)+l))))
dense=[setup([0]*m,[l-1]*m,l,list(range(m+l))) for m,l in [(1,1),(2,9),(15,2),(20,25)]]
matching=[setup(list(range(m)),list(range(m)),m,list(range(2*m))) for m in (4,12,25)]
count=0;largest=None
while count<240:
 m=rng.randrange(1,15);l=rng.randrange(1,15)
 L=sorted(rng.randrange(l) for _ in range(m));R=sorted(rng.randrange(l) for _ in range(m))
 L[0]=0;R[-1]=l-1;R=[max(a,b) for a,b in zip(L,R)]
 if any(L[i+1]>R[i]+1 for i in range(m-1)):continue
 Y=[rng.randrange(-1000,1001)]
 for i in range(m+l-1):Y.append(Y[-1]+rng.randrange(1,1001)*2**rng.randrange(7))
 z=setup(L,R,l,Y);count+=1
 if largest is None or z['edges']>largest['edges']:largest=z
report=dict(stats=dict(graphs=stats['perfect_graphs'],old_vertices=stats['perfect_vertices'],edges=stats['perfect_edges'],true_rank_pairs=stats['perfect_rank_pairs'],anchored_rank_formula_checks=stats['anchored_rank_formula_checks'],**extra_stats),
 previously_random_misses=tests,dense=dense,matching=matching,largest_random=largest)
print(json.dumps(report,indent=2,sort_keys=True))
