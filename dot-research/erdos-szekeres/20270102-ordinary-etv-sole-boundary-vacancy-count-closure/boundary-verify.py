import json
from itertools import combinations, combinations_with_replacement
from collections import defaultdict,Counter
from random import Random
from fractions import Fraction
from math import comb

def cells(T):return {(u,v) for v,h in enumerate(T,1) for u in range(1,h+1)}
def tr(T,w):return tuple(sum(h>=u for h in T) for u in range(1,w+1))
def W(E,p):return (p,)+tuple(x+1 for x in E[:-1])
def path(E,p):
 F=W(E,p)
 return [F[:j]+E[j:] for j in range(len(E)+1)]
def Udiff(A,B):
 return [(u,v) for v,(x,y) in enumerate(zip(A,B),1) for u in range(y+1,x+1)]
def uv(A,B):return {u for u,v in Udiff(A,B)}
def interval(a,b):return set(range(a,b+1))
def checkturn(path):
 for A,B in zip(path,path[1:]):assert Udiff(A,B)
 for A,B,C in zip(path,path[1:],path[2:]):assert max(uv(A,B))<=min(uv(B,C))

def same(E,F,v,p):
 if E[v-1]>F[v-1]:E,F=F,E
 R,S=path(E,p),path(F,p);q=len(E);s=E[v-1];t=F[v-1]
 B,BB,C,CC=R[v+1],S[v+1],R[v-1],S[v-1]
 assert R[v]==S[v]
 assert uv(BB,B)==interval(s+2,t+1) and uv(CC,C)==interval(s+1,t)
 low=interval(E[v]+1,s+1);high=interval(t+1,W(E,p)[v-1])
 assert uv(B,CC)==low|high
 pe=list(reversed(R[v+1:]))+[CC]+list(reversed(R[:v]))
 pf=list(reversed(S[v+1:]))+[B]+list(reversed(S[:v]))
 # Only the crossing edge is restricted by observed branch.
 def bran(P,e,f,allowed):
  ranks=[uv(a,b) if (a,b)!=(e,f) else allowed for a,b in zip(P,P[1:])]
  assert len(P)==q+1 and all(ranks)
  assert all(max(a)<=min(b) for a,b in zip(ranks,ranks[1:]))
 bran(pe,B,CC,low);bran(pf,B,CC,high)
 return (B,CC),low,pe,pf

def diff(E,F,j,k,p):
 R,S=path(E,p),path(F,p);A=R[j];q=len(E)
 assert A==S[k] and j<k
 e,f=E[j-1],F[k-1]
 B,b,C,c=R[j+1],S[k+1],R[j-1],S[k-1]
 I=interval(A[j]+1,e+1);K=interval(e+1,A[j-1])
 J=interval(A[k]+1,f+1);L=interval(f+1,A[k-1])
 assert uv(B,b)==I and uv(b,B)==J and uv(C,c)==L and uv(c,C)==K
 assert uv(b,C)==K|J and uv(B,c)==I|L
 assert not I&L and not K&J
 def make(R,j,z):return list(reversed(R[j+1:]))+[z]+list(reversed(R[:j]))
 def ck(P,e1,e2,r):
  ranks=[uv(a,b) if (a,b)!=(e1,e2) else r for a,b in zip(P,P[1:])]
  assert len(P)==q+1 and all(ranks)
  assert all(max(a)<=min(b) for a,b in zip(ranks,ranks[1:]))
 # order B<b, C<c, then b→C high(K) yields E, low(J) yields F
 P1,P2=make(R,j,b),make(S,k,C)
 ck(P1,b,C,K);ck(P2,b,C,J)
 # order b<B, c<C, then B→c low(L) yields F, high(I) yields E
 P3,P4=make(S,k,B),make(R,j,c)
 ck(P3,B,c,L);ck(P4,B,c,I)
 return (B,b,C,c),(K,J,L,I),(P1,P2,P3,P4)
def rook(E,F,p):
 assert all(x<=y for x,y in zip(E,F))
 R=path(E,p);A=W(E,p);q=len(E)
 P=[A[:j]+F[j:] for j in reversed(range(q+1))]
 G=tr(E,p);H=tr(F,p);T=W(G,q)
 assert T==tr(A,p)
 Q=[tr(T[:j]+H[j:],q) for j in reversed(range(p+1))]
 checkturn(P);checkturn([tr(x,p) for x in Q])
 assert P[0]==Q[0]==A and P[-1]==Q[-1]==F
 if len(cells(F)-cells(E))==1:
  u,v=next(iter(cells(F)-cells(E)))
  assert P==[R[j] if j>=v else path(F,p)[j] for j in reversed(range(q+1))]
  assert Q==[tr(path(G,q)[j] if j>=u else path(H,q)[j],q) for j in reversed(range(p+1))]
 return P,Q
def alltypes(p,q):
 return [tuple(reversed(x)) for x in combinations_with_replacement(range(p),q-1)] 
def interiors(p,q):return [x+(0,) for x in alltypes(p,q)]
def addable(E,p):
 return [(E[i]+1,i+1) for i in range(len(E)-1) if E[i]<p-1 and (i==0 or E[i-1]>E[i])]
def cases(p,q):
 I=interiors(p,q);D=defaultdict(list)
 for E in I:
  for j in range(1,q):D[path(E,p)[j]].append((j,E))
 for v in D.values():
  for (j,E),(k,F) in combinations(v,2):
   if j==k:yield 'same',(E,F,j,p)
   elif j<k:yield 'diff',(E,F,j,k,p)
   else:yield 'diff',(F,E,k,j,p)
 for E in I:
  C=addable(E,p)
  for m in range(1,len(C)+1):
   for sub in combinations(C,m):
    F=list(E)
    for u,v in sub:F[v-1]+=1
    yield 'rook',(E,tuple(F),p)
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def rank(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=c=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k]);assert o
    if o>0:u=max(u,U[j][k]+1)
    else:c=max(c,C[j][k]+1)
   U[i][j]=u;C[i][j]=c
 p=max(map(max,U));q=max(map(max,C));D=[]
 for i in range(n):
  d=[0]*q
  for j in range(i+1,n):
   for k in range(C[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return p,q,D,U,C
def join(L,R,high):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 K=[Fraction(b[1]-a[1],b[0]-a[0]) for Z in (L,R) for a,b in combinations(Z,2)]
 bound=(max(K) if high else min(K)) if K else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  Sq=[Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T]
  if bound is None or (min(Sq)>bound if high else max(Sq)<bound):return L+T
  if high:M*=2
  else:D*=2
rng=Random(129203)
def full(p,q):
 if not p or not q:return [(0,0)]
 if rng.randrange(2):return join(full(p-1,q),full(p,q-1),1)
 return join(full(p,q-1),full(p-1,q),0)

def interior(T,p):return T[0]<p and T[-1]==0
def outer(T,p):return T[0]==p and T[-1]>0
def row(T,p):return T[0]==p and T[-1]==0
def chain(A,B,start,stop):
 X=[A]
 for i in range(start,stop-1,-1):
  T=list(X[-1]);assert T[i-1]>B[i-1]
  T[i-1]=B[i-1];X.append(tuple(T))
 assert X[-1]==B
 return X
def paths(E,F,j,k,p):
 R,S=path(E,p),path(F,p);A=R[j];q=len(A)
 assert A==S[k]
 e,f=E[j-1],F[k-1]
 b,C=S[k+1],R[j-1]
 low=interval(A[k]+1,f+1);high=interval(e+1,A[j-1])
 assert uv(b,C)==low|high and not low&high
 X=chain(C,S[j-1],k,j)
 Y=chain(R[k+1],b,k+1,j+1)
 assert len(X)==len(Y)==k-j+2
 for i,a,d in zip(range(k,j-1,-1),X,X[1:]):
  expect=interval(f+1,A[k-1]) if i==k else interval(A[j],e) if i==j else interval(A[i],A[i-1])
  assert uv(a,d)==expect
 for i,a,d in zip(range(k+1,j,-1),Y,Y[1:]):
  expect=interval(f+2,A[k-1]+1) if i==k+1 else interval(A[j]+1,e+1) if i==j+1 else interval(A[i-1]+1,A[i-2]+1)
  assert uv(a,d)==expect
 assert all(all(x<=y for x,y in zip(t,C)) for t in X) and A not in X
 assert all(all(x>=y for x,y in zip(t,b)) for t in Y) and A not in Y
 assert all(row(t,p) for t in X) if j>=2 else all(interior(t,p) for t in X)
 assert all(row(t,p) for t in Y) if k<=q-2 else all(outer(t,p) for t in Y)
 for T in X+Y:assert all(x>=y for x,y in zip(T,T[1:]))
 P0=list(reversed(S[k+1:]))+X+list(reversed(S[:j-1]))
 P1=list(reversed(R[k+1:]))+Y[1:]+list(reversed(R[:j]))
 for P0x,branch in [(P0,low),(P1,high)]:
  ranks=[branch if (u,v)==(b,C) else uv(u,v) for u,v in zip(P0x,P0x[1:])]
  assert len(P0x)==q+1 and len(set(P0x))==q+1 and all(ranks)
  assert all(max(u)<=min(v) for u,v in zip(ranks,ranks[1:]))
  assert A not in P0x
 return (b,C),low,P0,P1

def unit_chain(E,F,j,k):
 R=[E]
 for i in range(k,j-1,-1):
  while R[-1][i-1]>F[i-1]:
   t=list(R[-1]);t[i-1]-=1;R.append(tuple(t))
 assert R[-1]==F
 return R
def top_lift(E,F,j,k,p):
 q=len(E);assert j==1
 R,S=path(E,p),path(F,p);A=R[j]
 G=list(E);G[k-1]-=1;G=tuple(G)
 V=list(F);V[k-1]=A[k-1]-1;V=tuple(V)
 C0=path(V,p)[k-1]
 assert all(x>=y for x,y in zip(C0,S[k-1]))
 X=path(G,p)
 K=chain(X[k+1],C0,k+1,j+1)
 P=list(reversed(X[k+1:]))+K[1:]+[E]
 assert len(P)==q+1 and len(set(P))==q+1 and A not in P
 assert all(row(t,p) for t in P[1:-1])
 checkturn(P)
 assert len(cells(E)-cells(G))==1
 CP=rook(G,E,p)[1]
 return G,C0,P,CP
def bottom_lift(E,F,j,k,p):
 q=len(E);assert k==q-1
 R,S=path(E,p),path(F,p);A=R[j]
 G=list(F);G[j-1]+=1;G=tuple(G)
 V=list(E);V[j-1]=A[j];V=tuple(V)
 B0=path(V,p)[j+1]
 assert all(x<=y for x,y in zip(B0,R[j+1]))
 X=path(G,p)
 K=chain(B0,X[j-1],k,j)
 P=[W(F,p)]+K+list(reversed(X[:j-1]))
 assert len(P)==q+1 and len(set(P))==q+1 and A not in P
 assert all(row(t,p) for t in P[1:-1])
 checkturn(P)
 assert len(cells(G)-cells(F))==1
 CP=rook(F,G,p)[1]
 return G,B0,P,CP
stats=Counter()
for p in range(2,8):
 for q in range(2,8):
  for tag,args in cases(p,q):
   if tag!='diff':continue
   E,F,j,k,p0=args
   if j!=1 and k!=q-1:continue
   R,S=path(E,p),path(F,p);A=R[j]
   T=unit_chain(E,F,j,k);assert all(A not in path(t,p) for t in T[1:-1])
   for H,G in zip(T[1:-2],T[2:-1]):
    P0,P1=rook(G,H,p)
    assert A not in P0 and all(row(t,p) for t in P0[1:-1])
    stats['intermediate_adjacent_hybrids']+=1
   if j==1:
    g,b,P0,P1=top_lift(*args);assert g==T[1]
    stats['symbolic_top_lifts']+=1
   if k==q-1:
    g,b,P0,P1=bottom_lift(*args);assert g==T[-2]
    stats['symbolic_bottom_lifts']+=1
   stats['symbolic_chain_vertices']+=len(T)
def real(P,p,q):
 pp,qq,D,U,C=rank(P);M={t:i for i,t in enumerate(D)};assert (pp,qq)==(p,q)
 def ck(R,S):
  X=[M[t] for t in R];Y=[M[t] for t in S]
  assert all(i<j for i,j in zip(X,X[1:])) and all(i<j for i,j in zip(Y,Y[1:]))
  assert all(orient(P[i],P[j],P[k])<0 for i,j,k in zip(X,X[1:],X[2:]))
  assert all(orient(P[i],P[j],P[k])>0 for i,j,k in zip(Y,Y[1:],Y[2:]))
  assert len(set(X)|set(Y))==p+q
 for tag,args in cases(p,q):
  if tag!='diff':continue
  E,F,j,k,p0=args
  if j==1:
   g,b,R,S=top_lift(*args)
   if M[b]<M[E]:ck(R,S);stats['actual_top_lifts']+=1
  if k==q-1:
   g,b,R,S=bottom_lift(*args)
   if M[W(F,p)]<M[b]:ck(R,S);stats['actual_bottom_lifts']+=1
 stats['physical_banks']+=1;stats['physical_labels']+=len(P)
for p,q in [(2,3),(3,3),(2,4),(3,4),(4,3),(3,5),(4,4),(4,5)]:
 for _ in range(8):real(full(p,q),p,q)
# Sharp geometric one-row-hole count example.
P=[(0,0),(1,-2),(2,-3),(3,-10)]
p,q,D,U,C=rank(P)
assert (p,q)==(2,2) and set(D)=={(2,2),(1,1),(1,0),(0,0)}
assert [orient(*T)>0 for T in combinations(P,3)]==[True,False,False,False]
stats['sharp_count_n']=len(P)
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
