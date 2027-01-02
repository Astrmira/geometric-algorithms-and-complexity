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

def rankpad(P,a,b):
 if len(P)<=1:return [(0,)*b for _ in P],[[0]*len(P) for _ in P],[[0]*len(P) for _ in P]
 pp,qq,D,U,C=rank(P);assert pp<=a and qq<=b
 return [d+(0,)*(b-qq) for d in D],U,C
def localmaps(P,a,b):
 D,U,C=rankpad(P,a,b)
 I,R,S=rankpad([(-x,y) for x,y in reversed(P)],a,b)
 I=list(reversed(I));J=[tuple(a-h for h in reversed(t)) for t in I]
 return D,J,U,C,I,[row[::-1] for row in R[::-1]],[row[::-1] for row in S[::-1]]
def chains(E,F,up):
 assert len(set(E))==len(set(F))==len(E)
 M=dict(zip(E,F));pre={v:u for u,v in M.items()}
 starts=[x for x in E if x not in pre]
 seen=set();ends=[]
 for x in starts:
  while x in M:
   assert x not in seen;seen.add(x)
   y=M[x]
   assert y!=x
   assert all(t<=s if not up else t>=s for t,s in zip(y,x))
   x=y
  ends.append(x)
 assert all(M[x]==x or x in seen for x in M)
 assert len(set(ends))==len(ends) and not set(ends)&set(E)
 return len(seen),len(ends)

from itertools import combinations
from math import comb
def fixed(P):
 n=len(P);M=[[0]*n for _ in P];N=[[0]*n for _ in P]
 for s in range(n-1):
  A=[[0]*n for _ in P];B=[[0]*n for _ in P]
  for j in range(s+1,n):
   A[s][j]=B[s][j]=1
   for i in range(s+1,j):
    for k in range(s,i):
     d=orient(P[k],P[i],P[j]);assert d
     if d>0 and A[k][i]:A[i][j]=max(A[i][j],A[k][i]+1)
     if d<0 and B[k][i]:B[i][j]=max(B[i][j],B[k][i]+1)
   M[s][j]=max(A[i][j] for i in range(s,j));N[s][j]=max(B[i][j] for i in range(s,j))
 return M,N
def match(G):
 M={}
 def dfs(i,seen):
  for t in G[i]:
   if t in seen:continue
   seen.add(t)
   if t not in M or dfs(M[t],seen):M[t]=i;return True
  return False
 return sum(dfs(i,set()) for i in G)
rng=Random(88399);stats=Counter()
def audit(P,p,q):
 D,U,C=rankpad(P,p,q);M,N=fixed(P);n=len(P)
 F=[tuple(reversed(t)) for t in combinations_with_replacement(range(p+1),q)]
 H=set(F)-set(D)
 def graph(test,edges,kind):
  S={i for i,d in enumerate(D) if test(d)};h=sum(not test(t) for t in H)
  G={i:[j for j in range(i+1,n) if edges(i,j)] for i in S}
  assert all(G.values())
  deficit=len(S)-match(G);assert deficit<=h
  stats['graphs_'+kind]+=1;stats['matched_'+kind]+=len(S)-deficit
  stats['deficit_'+kind]+=deficit
  if deficit>0:stats['positive_deficit_'+kind]+=1
  if deficit==h and h>0:stats['nonzero_tight_bound_'+kind]+=1
  # independent subset test and actual rank recomputation, including all overlapping left/right labels
  Xs=[]
  if len(S)<=5:
   for k in range(1,len(S)+1):Xs+=list(combinations(sorted(S),k))
  elif S:
   Xs=[rng.sample(sorted(S),rng.randrange(1,len(S)+1)) for _ in range(10)]
  for X0 in Xs:
   X=set(X0);T={j for i in X for j in G[i]}
   assert len(X)<=len(T)+h
   K=[i for i in range(n) if i not in T];Q=[P[i] for i in K]
   O,_,_=rankpad(Q,p,q);E=[D[i] for i in K]
   assert all(not test(o) for i,o in zip(K,O) if i in X)
   chain,k=chains(E,O,False)
   R={e:o for e,o in zip(E,O)}
   used=[]
   for i in X-T:
    t=D[i];assert test(t) and not test(R[t])
    while t in R:
     assert R[t]!=t;t=R[t]
    assert not test(t);used.append(t)
   assert len(used)==len(set(used))
   assert len(X-T)<=h+len(T-S)
   if len(X)==len(T)+h:
    assert T&S<=X
    assert {t for t in H if not test(t)}<=set(used)
    stats['tight_subsets']+=1
   stats['actual_deletion_subsets']+=1
  stats['graphs']+=1
 for z in range(1,p+1):graph(lambda d,z=z:d[0]>=z,lambda i,j,z=z:M[i][j]>=z,'cup')
 for z in range(1,q+1):graph(lambda d,z=z:sum(r>0 for r in d)>=z,lambda i,j,z=z:N[i][j]>=z,'cap')
 for u in range(1,p+1):
  for c in range(1,q+1):
   graph(lambda d,u=u,c=c:d[c-1]>=u,lambda i,j,u=u,c=c:U[i][j]>=u and C[i][j]>=c,'cell')
 stats['stocks']+=1;stats['labels']+=n
def checkcross(P,p,q):
 for b,sign in [(q,-1),(p,1)]:
  W=[t for t in combinations(range(len(P)),b+1) if all(sign*orient(P[i],P[j],P[k])>0 for i,j,k in zip(t,t[1:],t[2:]))]
  if len(W)>200:W=rng.sample(W,200)
  for _ in range(min(300,len(W)*len(W))):
   if len(W)<2:break
   S,T=rng.sample(W,2)
   for i,(a,b0) in enumerate(zip(S,S[1:])):
    for j,(c,d) in enumerate(zip(T,T[1:])):
     if len({a,b0,c,d})<4:continue
     if orient(P[a],P[b0],P[c])*orient(P[a],P[b0],P[d])>=0:continue
     if orient(P[c],P[d],P[a])*orient(P[c],P[d],P[b0])>=0:continue
     # proper crossing, select prefix whose slope can precede opposite suffix
     s=Fraction(P[b0][1]-P[a][1],P[b0][0]-P[a][0]);t=Fraction(P[d][1]-P[c][1],P[d][0]-P[c][0])
     assert s!=t
     if sign*(t-s)>0:R=S[:i+1]+T[j+1:];ii,jj=i,j
     else:R=T[:j+1]+S[i+1:];ii,jj=j,i
     assert all(x<y for x,y in zip(R,R[1:]))
     assert all(sign*orient(P[x],P[y],P[z])>0 for x,y,z in zip(R,R[1:],R[2:]))
     assert len(R)==b+ii-jj+1 and ii<=jj
     stats['proper_crossings']+=1
     if ii==jj:stats['equal_layer_swaps']+=1
for p,q in [(2,2),(2,3),(3,2),(3,3)]:
 for trial in range(4):
  P=full(p,q);assert (p,q)==rank(P)[:2]
  for i in range(7):
   K=sorted(rng.sample(range(len(P)),max(2,len(P)-rng.randrange(0,min(6,len(P)-1)))))
   Q=[P[k] for k in K];audit(Q,p,q)
  checkcross(P,p,q)
for z in range(120):
 n=rng.randrange(3,10);P=list(zip(range(n),rng.sample(range(100000),n)))
 if any(not orient(*T) for T in combinations(P,3)):continue
 p,q,*_=rank(P);audit(P,p,q);checkcross(P,p,q)
for P in [[(0,0),(1,1),(2,15),(3,14),(4,-28),(5,1),(6,26),(7,11),(8,0)],[(0,-32138868),(7,-31081303),(8,0),(329,3012),(335,-469689),(337,18920338),(339,19220348),(340,0),(887,51044368)]]:
 audit(P,2,3);checkcross(P,2,3)
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
