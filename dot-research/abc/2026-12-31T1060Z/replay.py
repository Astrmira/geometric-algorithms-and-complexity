from itertools import product,combinations
from functools import cmp_to_key,lru_cache
from fractions import Fraction as F
P=[(F(0),F(0)),(F(4),F(0)),(F(0),F(4)),(F(1),F(1))]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def half(v):return v[1]<0 or v[1]==0 and v[0]<0
def cmp(a,b):
 if half(a)!=half(b):return 1 if half(a) else -1
 z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
N=[sorted([j for j in range(4) if j!=i],key=cmp_to_key(lambda a,b:cmp(sub(P[a],P[i]),sub(P[b],P[i])))) for i in range(4)]
def far(i,j):
 ds=[cross(sub(P[j],P[i]),sub(P[l],P[i])) for l in range(4) if l not in (i,j)]
 return -1 if all(x>0 for x in ds) else 1 if all(x<0 for x in ds) else 0
def seqs(k,start,C):
 s=start;out=[]
 for t in C:
    out.append(tuple((s+j)%k for j in range(t+1)));s=(s+t)%k
 assert s==start
 return tuple(out)
def states(i,k):
 if k==1:return [{j:((0,),(0,)) for j in N[i]}]
 counts=[p for p in product(range(k),repeat=3) if sum(p)==k]
 S=[]
 for a,b in product(counts,repeat=2):
  A=seqs(k,0,a)
  for off in range(k):
   B=seqs(k,off,b)
   ok=True
   for r,j in enumerate(N[i]):
    f=far(i,j)
    if f and A[r][0 if f==-1 else -1]!=B[r][0 if f==-1 else -1]:ok=False
   if ok:S.append({j:(A[r],B[r]) for r,j in enumerate(N[i])})
 return S
@lru_cache(None)
def consistent(k,A,B):
 D=[set() for _ in range(k)]
 for L in (A,B):
    assert len(set(L))==len(L)
    for a,b in zip(L,L[1:]):D[a].add(b)
 seen=set()
 for _ in range(k):
    Q=[i for i in range(k) if i not in seen and not any(i in D[j] for j in range(k) if j not in seen)]
    if not Q:return False
    seen.add(Q[0])
 return True
@lru_cache(None)
def paths(A,B):
 out=set()
 def go(i,j,S):
  S=S|{(A[i],B[j])}
  if i+1==len(A) and j+1==len(B):out.add(frozenset(S));return
  if i+1<len(A):go(i+1,j,S)
  if j+1<len(B):go(i,j+1,S)
 go(0,0,set());return out
@lru_cache(None)
def compat(k,l,A,B,farflag):
 A0,A1=A;B0,B1=(tuple(reversed(L)) for L in B)
 if not consistent(k,A0,A1) or not consistent(l,B0,B1):return False
 for X in paths(A0,B0):
  for Y in paths(A1,B1):
    if len(X|Y)==k*l and len(X&Y)==farflag:return True
 return False
for sizes in ((2,2,1,3),(3,2,1,2),(3,2,2,1),(2,1,1,4),(4,1,1,2),(4,2,1,1)):
 S=[states(i,k) for i,k in enumerate(sizes)]
 C={};pc=[]
 for i,j in combinations(range(4),2):
    L=[]
    for a in S[i]:L.append({b for b,z in enumerate(S[j]) if compat(sizes[i],sizes[j],a[j],z[i],int(bool(far(i,j))))})
    C[i,j]=L;pc.append(sum(map(len,L)))
 cnt=0;example=None
 for a in range(len(S[0])):
    for b in C[0,1][a]:
       Cs=C[0,2][a]&C[1,2][b];Ds=C[0,3][a]&C[1,3][b]
       for c in Cs:
          Q=Ds&C[2,3][c];cnt+=len(Q)
          if Q and example is None:example=[S[0][a],S[1][b],S[2][c],S[3][next(iter(Q))]]
 print("sizes",sizes,"states",list(map(len,S)),"pair compat",pc,"solutions",cnt,"example",example,flush=True)
