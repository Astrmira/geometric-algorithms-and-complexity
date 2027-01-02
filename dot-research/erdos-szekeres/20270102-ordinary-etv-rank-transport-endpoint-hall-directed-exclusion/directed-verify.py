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

def checkpath(P,I,cap):
 assert all(x<y for x,y in zip(I,I[1:]))
 assert all((orient(P[a],P[b],P[c])<0 if cap else orient(P[a],P[b],P[c])>0) for a,b,c in zip(I,I[1:],I[2:]))
def colhybrid(E,F,p,q):
 A=tr(W(E,p),p);B=tr(F,p)
 return [tr(A[:j]+B[j:],q) for j in reversed(range(p+1))]
def audit(P,p,q,holes=(),nonconv=False):
 D,U,C=rankpad(P,p,q);M={t:i for i,t in enumerate(D)};assert len(M)==len(P)
 b=q-2;R=[i for i,d in enumerate(D) if d[0]==p and d[-1]==0 and d not in holes]
 if not R:return
 Q=[P[i] for i in R];Rmap={D[i]:j for j,i in enumerate(R)}
 O,J,uo,co,I,ui,ci=localmaps(Q,p,b)
 F=[tuple(reversed(r)) for r in combinations_with_replacement(range(p+1),b)]
 if all(t==D[i][1:-1] for i,t in zip(R,O)) and O==J:stats['identity_pools']+=1
 # record actual full cap paths with first and last witness ranks (not necessarily same chosen path)
 A={};B={}
 for path0 in combinations(range(len(R)),b+1):
  if any(orient(Q[i],Q[j],Q[k])>0 for i,j,k in zip(path0,path0[1:],path0[2:])):continue
  s,t=path0[0],path0[-1]
  x=uo[s][path0[1]];y=ui[t][path0[-2]]
  assert co[s][path0[1]]==b and ci[t][path0[-2]]==b
  if (s,t) not in A or A[s,t][0]<x:A[s,t]=(x,path0)
  if (s,t) not in B or B[s,t][0]<y:B[s,t]=(y,path0)
 S=[i for i,d in enumerate(O) if d[-1]>0];T=[i for i,d in enumerate(I) if d[-1]>0]
 G={u:{s:set(T) for s in S if O[s][-1]>=u} for u in range(1,p+1)}
 H={r:{t:set(S) for t in T if I[t][-1]>=r} for r in range(1,p+1)}
 forbidden=set()
 for E in interiors(p,q):
  if W(E,p) not in M:continue
  s0=(p,)+tuple(x+1 for x in E[:b])+(0,)
  if s0 not in Rmap:continue
  s=Rmap[s0]
  for F0 in interiors(p,q):
   if F0 not in M or not all(0<=z-x<=1 for x,z in zip(E,F0)):continue
   t0=(p,)+F0[1:-1]+(0,)
   if t0 not in Rmap:continue
   t=Rmap[t0];Cup=colhybrid(E,F0,p,q)
   if not all(c in M for c in Cup):continue
   CP=[M[c] for c in Cup];checkpath(P,CP,False)
   stats['actual_column_hybrids']+=1
   if sum(F0)-sum(E)>1:stats['long_strip_hybrids']+=1
   if F0[0]==p-1:
    for u in range(E[-2]+1,p+1):
     if s not in G[u] or t not in T:continue
     G[u][s].discard(t);stats['forbidden_out_slots']+=1
     if (s,t) in A and A[s,t][0]>=u:
      Pth=[M[W(E,p)]]+[R[i] for i in A[s,t][1]]+[M[F0]]
      checkpath(P,Pth,True);assert len(set(Pth)|set(CP))==p+q
      stats['actual_out_lifts']+=1
      assert not nonconv
   if E[-2]==0:
    for r in range(p-F0[0],p+1):
     if t not in H[r] or s not in S:continue
     H[r][t].discard(s);stats['forbidden_in_slots']+=1
     if (s,t) in B and B[s,t][0]>=r:
      Pth=[M[W(E,p)]]+[R[i] for i in B[s,t][1]]+[M[F0]]
      checkpath(P,Pth,True);assert len(set(Pth)|set(CP))==p+q
      stats['actual_in_lifts']+=1
      assert not nonconv
 if nonconv:
  for u,G0 in G.items():
   h=sum(t[-1]<u and t not in O for t in F)
   assert match(G0)>=len(G0)-h
   stats['necessary_out_matching_checks']+=1
  for r,H0 in H.items():
   h=sum(t[-1]<r and t not in I for t in F)
   assert match(H0)>=len(H0)-h
   stats['necessary_in_matching_checks']+=1
  stats['no_convex_stocks']+=1
 stats['stocks']+=1;stats['pool_labels']+=len(R)
rng=Random(39827)
stats=Counter()
for p,q in [(3,3),(3,4),(4,3),(4,4),(3,5)]:
 for z in range(4):
  P=full(p,q);D,*_=rankpad(P,p,q)
  R=[d for d in D if d[0]==p and d[-1]==0]
  audit(P,p,q)
  if R:
   for A in rng.sample(R,min(4,len(R))):audit(P,p,q,(A,))
def macro(p,q):
 P=[full(p-2+i,q-i) for i in range(3)]
 P=[[(x-min(xx for xx,yy in Q),y-min(yy for xx,yy in Q)) for x,y in Q] for Q in P]
 B=max(max(abs(x),abs(y)) for Q in P for x,y in Q)+1
 X=100*B;Y=X*100*B
 return [(x+i*X,y+i*(i+1)*Y) for i,Q in enumerate(P) for x,y in Q]
for p,q in [(3,3),(3,4),(4,3),(4,4)]:
 P=macro(p,q);pp,qq,*_=rank(P);assert (pp,qq)==(p,q)
 A,B=fixed(P);assert max(A[i][j]+B[i][j] for i,j in combinations(range(len(P)),2))<p+q
 audit(P,p,q,nonconv=True)
# Independent real geometric stock, not merely a formal census.
P=[(-76449,913),(80541,4449),(169563,34283),(198457,38621),(216004,38730),(235360,39246),(254566,38753),(45054684,47707502),(45444992,47709068),(45445062,47711593),(45446611,47711590),(45486394,47712356),(45507914,47712602),(45510256,47712522),(45534542,47712562),(45675413,47745460),(90896876,99963656)]
A,B=fixed(P);assert max(A[i][j]+B[i][j] for i,j in combinations(range(len(P)),2))==7
audit(P,4,4,nonconv=True)
for z in range(350):
 n=rng.randrange(6,14);P=list(zip(range(n),rng.sample(range(100000),n)))
 if any(not orient(*T) for T in combinations(P,3)):continue
 p,q,*_=rank(P)
 if min(p,q)<3:continue
 A,B=fixed(P);H=max(A[i][j]+B[i][j] for i,j in combinations(range(n),2))
 if H<p+q:audit(P,p,q,nonconv=True)
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
