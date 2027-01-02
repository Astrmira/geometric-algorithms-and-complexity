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

def capend(P):
 n=len(P);M=[[0]*n for _ in P]
 for s in range(n-1):
  V=[[0]*n for _ in P]
  for j in range(s+1,n):
   V[s][j]=1
   for i in range(s+1,j):
    for k in range(s,i):
     if V[k][i] and orient(P[k],P[i],P[j])<0:V[i][j]=max(V[i][j],V[k][i]+1)
   M[s][j]=max(V[i][j] for i in range(s,j))
 return M
def xmatch(G):
 M={}
 def dfs(i,seen):
  for s in G[i]:
   if s in seen:continue
   seen.add(s)
   if s not in M or dfs(M[s],seen):M[s]=i;return True
  return False
 assert all(dfs(i,set()) for i in G)
 return {t:s for s,t in M.items()}
def actual_path(P,I,cap=True):
 assert all(x<y for x,y in zip(I,I[1:]))
 assert all((orient(P[a],P[b],P[c])<0 if cap else orient(P[a],P[b],P[c])>0) for a,b,c in zip(I,I[1:],I[2:]))
def firstlast(P):
 p,q,D,U,C=rank(P);O,J,uu,cc,I,ui,ci=localmaps(P,p,q)
 if p>=2:
  w=next(i for i,d in enumerate(D) if d[0]<p)
  z=max(i for i,d in enumerate(I) if d[0]<p)
  assert I[w][0]<=1 and D[z][0]<=1
  for a,b in combinations(range(w),2):assert orient(P[a],P[b],P[w])<0;stats['terminal_apex_triples']+=1
  for a,b in combinations(range(z+1,len(P)),2):assert orient(P[z],P[a],P[b])<0;stats['initial_apex_triples']+=1
  if O==J:
   assert D[w]==(p-1,)*q and D[z]==(1,)*q;stats['complementary_strips']+=1
  stats['starter_lemma_checks']+=1
rng=Random(13991);stats=Counter()
for z in range(4000):
 n=rng.randrange(3,16);P=list(zip(range(n),rng.sample(range(100000),n)))
 if all(orient(*T) for T in combinations(P,3)):firstlast(P)
for P in [full(p,q) for p in range(2,5) for q in range(1,5)]+[[(0,0),(1,1),(2,15),(3,14),(4,-28),(5,1),(6,26),(7,11),(8,0)]]:firstlast(P)
def window(P,F,L):
 # P sorted actual local pool, F prescribed local types
 O,J,U,C,I,UI,CI=localmaps(P,2,L)
 assert all(all(a<=b<=c for a,b,c in zip(o,f,j)) for f,o,j in zip(F,O,J))
 M=(1,)*L;S=[(2,)*t+(1,)*(L-t) for t in range(1,L+1)];T=[(1,)*s+(0,)*(L-s) for s in range(L)]
 R={t:i for i,t in enumerate(F)}
 assert {i for i,d in enumerate(O) if d[-1]>0}=={R[x] for x in S}
 assert {i for i,d in enumerate(I) if d[-1]>0}=={R[x] for x in T}
 assert O!=F or J!=F
 z=next((F[i] for i,o in enumerate(O) if o==M),None)
 zz=next((F[i] for i,j in enumerate(J) if j==M),None)
 assert z is None or z in S;assert zz is None or zz in T
 if O==F:assert zz==T[-1];stats['only_in_shift']+=1
 if J==F:assert z==S[0];stats['only_out_shift']+=1
 if z is not None and zz is not None:stats['both_shifts']+=1
 C0=capend(P)
 G={t:[s for s in range(L) if C0[R[S[t-1]]][R[T[s]]]==L] for t in range(1,L+1)}
 W=xmatch(G)
 for t in range(1,L):assert t in G[t]
 path=[L]
 while path[-1]:
  v=W[path[-1]];assert v not in path;path.append(v)
 stats['window_augment_paths']+=1;stats['window_augment_edges']+=len(path)-1
 return z,zz,R,C0,U
for L in range(2,7):
 for z in range(25):
  P=full(2,L);p,q,D,U,C=rank(P);K=[i for i,d in enumerate(D) if d!=(1,)*L]
  window([P[i] for i in K],[D[i] for i in K],L)
def checkparent(P,p,q):
 pp,qq,D,U,C=rank(P);M={t:i for i,t in enumerate(D)};assert (pp,qq)==(p,q)
 for A in [t for t in D if t[0]==p and t[-1]==0]:
  for j in range(1,q-2):
   for k in range(j+2,q):
    L=k-j;c=A[j-1]-1
    if c<1 or any(x!=c for x in A[j:k]) or A[k]!=c-1:continue
    E=tuple(A[i+1]-1 if i<j-1 else c if j-1<=i<k else A[i] for i in range(q))
    F=tuple(A[i+1]-1 if i<j-1 else c-1 if j-1<=i<k else A[i] for i in range(q))
    if E[-1]!=0 or F[-1]!=0 or max(E)>p-1 or max(F)>p-1 or any(a<b for a,b in zip(E,E[1:])) or any(a<b for a,b in zip(F,F[1:])):continue
    PE,PF=path(E,p),path(F,p)
    assert PE[j]==PF[k]==A
    def embed(t):return A[:j]+tuple(c-1+x for x in t)+A[k:]
    T=[tuple(reversed(t)) for t in combinations_with_replacement(range(3),L) if t!=(1,)*L]
    T.sort(key=lambda t:M[embed(t)])
    Q=[P[M[embed(t)]] for t in T]
    z,zz,R,CC,UU=window(Q,T,L)
    BB=PF[k+1];CE=PE[j-1]
    B1=PE[j+1];C1=PF[k-1]
    phase=1 if M[B1]<M[BB] and M[C1]<M[CE] else -1 if M[BB]<M[B1] and M[CE]<M[C1] else 0
    if phase:stats['crossed_parent_windows']+=1
    if z is not None:
     zz0=embed(z)
     if M[BB]<M[zz0]:
      local=[zz0]+[embed((1,)*s+(0,)*(L-s)) for s in reversed(range(L))]
      R0=list(reversed(PF[k+1:]))+local+list(reversed(PF[:j]))
      cp=[tr(t,q) for t in reversed(path(tr(F,p),q))]
      A0=[M[t] for t in R0];B0=[M[t] for t in cp]
      actual_path(P,A0);actual_path(P,B0,False)
      assert len(A0)==q+1 and len(set(A0)|set(B0))==p+q
      stats['out_external_lifts']+=1
     else:stats['out_gate_order_blocks']+=1
    if zz is not None:
     zz0=embed(zz)
     if M[zz0]<M[CE]:
      local=[embed((2,)*t+(1,)*(L-t)) for t in reversed(range(1,L+1))]+[zz0]
      R0=list(reversed(PE[k+1:]))+local+list(reversed(PE[:j]))
      cp=[tr(t,q) for t in reversed(path(tr(E,p),q))]
      A0=[M[t] for t in R0];B0=[M[t] for t in cp]
      actual_path(P,A0);actual_path(P,B0,False)
      assert len(A0)==q+1 and len(set(A0)|set(B0))==p+q
      stats['in_external_lifts']+=1
     else:stats['in_gate_order_blocks']+=1
    stats['parent_windows']+=1
for p,q in [(2,4),(3,4),(3,5),(4,5),(3,6)]:
 for z in range(8):checkparent(full(p,q),p,q)
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
