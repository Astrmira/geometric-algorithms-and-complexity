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
rng=Random(850170)
stats=Counter()
def audit_window(P,E,a,b):
 O,J,U,C,I,UI,CI=localmaps(P,a,b)
 for e,o,j in zip(E,O,J):
  assert all(x<=y<=z for x,y,z in zip(o,e,j))
 s0,k0=chains(E,O,False);s1,k1=chains(E,J,True)
 assert k0<=comb(a+b,a)-len(E) and k1<=comb(a+b,a)-len(E)
 stats['out_shifts']+=s0;stats['in_shifts']+=s1
 stats['out_chains']+=k0;stats['in_chains']+=k1
 for i,j in combinations(range(len(P)),2):
  assert (U[i][j],C[i][j]) in Udiff(O[i],O[j])
  assert (a+1-UI[j][i],b+1-CI[j][i]) in Udiff(J[i],J[j])
  stats['local_edge_rank_checks']+=2
 if O==J:
  for i in range(len(P)):
   out=[(Fraction(P[j][1]-P[i][1],P[j][0]-P[i][0]),U[i][j],C[i][j]) for j in range(i+1,len(P))]
   inc=[(Fraction(P[i][1]-P[j][1],P[i][0]-P[j][0]),UI[i][j],CI[i][j]) for j in range(i)]
   for u in range(1,a+1):
    for c in range(1,b+1):
     LL=[s for s,r,z in out if r>=u];RR=[s for s,r,z in out if z>=c]
     assert (u<=O[i][c-1])==bool(LL and RR and max(LL)>=min(RR))
     stats['saturated_interval_cells']+=1
   t=sorted(set(s for s,r,z in out+inc))
   ts=[t[0]-1]+[(x+y)/2 for x,y in zip(t,t[1:])]+[t[-1]+1] if t else [Fraction(0)]
   for s in ts:
    uo=max([r for t0,r,z in out if t0>s]+[0]);co=max([z for t0,r,z in out if t0<s]+[0])
    ui=max([r for t0,r,z in inc if t0<s]+[0]);ci=max([z for t0,r,z in inc if t0>s]+[0])
    assert uo+ui<=a and co+ci<=b and (uo+ui==a or co+ci==b)
    stats['saturated_slopes']+=1
  stats['saturated_windows']+=1
 stats['windows']+=1;stats['window_labels']+=len(E)
 return O,J

for P0,Q0 in [(2,2),(3,3),(2,4),(4,2),(3,4),(4,3),(4,4)]:
 for trial in range(4):
  P=full(P0,Q0);pp,qq,D,U,C=rank(P);assert (pp,qq)==(P0,Q0)
  M={d:i for i,d in enumerate(D)}
  for h in range(P0):
   for v in range(Q0):
    a,b=rng.randrange(1,P0-h+1),rng.randrange(1,Q0-v+1)
    F=[tuple(reversed(x)) for x in combinations_with_replacement(range(a+1),b)]
    L=[(h+a,)*v+tuple(h+x for x in e)+(0,)*(Q0-v-b) for e in F]
    # Any local ideal remains a global ideal with a common outside shape.
    I=[M[t] for t in L]
    keep=list(range(len(I)))
    for trial2 in range(3):
     holes=0 if trial2==0 else (1 if trial2==1 else min(3,len(keep)-1))
     J0=sorted(set(keep)-set(rng.sample(keep,holes)),key=lambda i:I[i])
     Q=[P[I[i]] for i in J0];E=[F[i] for i in J0]
     audit_window(Q,E,a,b)

def checkactual(P,M,T,cap):
 I=[M[t] for t in T];assert all(i<j for i,j in zip(I,I[1:]))
 assert all((orient(P[i],P[j],P[k])<0 if cap else orient(P[i],P[j],P[k])>0) for i,j,k in zip(I,I[1:],I[2:]))
 return I
for p,q in [(2,5),(3,5),(2,6),(3,6),(4,5),(3,7)]:
 for trial in range(3):
  P=full(p,q);pp,qq,D,U,C=rank(P);M={t:i for i,t in enumerate(D)};assert (pp,qq)==(p,q)
  pool=[i for i,t in enumerate(D) if t[0]==p and t[-1]==0]
  AP=defaultdict(list)
  for E in interiors(p,q):
   S=path(E,p)
   for j in range(2,q-1):AP[S[j]].append((E,j))
  for A,LL in AP.items():
   assert M[A] in pool
   I=[i for i in pool if i!=M[A]]
   Q=[P[i] for i in I];F=[D[i][1:-1] for i in I]
   O,J=audit_window(Q,F,p,q-2)
   eo={D[i]:(p,)+o+(0,) for i,o in zip(I,O)}
   ei={D[i]:(p,)+j+(0,) for i,j in zip(I,J)}
   outT=next((t for t,o in eo.items() if o==A),None)
   inT=next((t for t,j in ei.items() if j==A),None)
   for E,j in LL:
    S=path(E,p);B,Cc=S[j+1],S[j-1]
    for T,which in [(outT,'out'),(inT,'in')]:
     if T is None:continue
     if which=='out' and (j<3 or eo[B]!=B):continue
     if which=='in' and (j>q-3 or ei[Cc]!=Cc):continue
     R=list(reversed(S[j+1:]))+[T]+list(reversed(S[:j]))
     V=[tr(t,q) for t in reversed(path(tr(E,p),q))]
     II=checkactual(P,M,R,True);JJ=checkactual(P,M,V,False)
     assert A not in R and len(set(II)|set(JJ))==p+q and len(R)==q+1 and len(V)==p+1
     stats['actual_substitute_'+which]+=1
   stats['boundary_holes']+=1
  stats['physical_banks']+=1
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
