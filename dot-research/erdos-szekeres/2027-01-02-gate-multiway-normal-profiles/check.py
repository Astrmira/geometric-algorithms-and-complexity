from itertools import combinations
from random import Random
from fractions import Fraction as F
from functools import cmp_to_key,lru_cache
from pathlib import Path
import hashlib,json
P=Path(__file__).resolve().parent
H=[(13,8),(-2,17),(-17,6),(-13,-9),(3,-16),(16,-5)]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def sg(a,b,c):
 z=cross(sub(b,a),sub(c,a));assert z;return(z>0)-(z<0)
def ext(D):
 D=list(dict.fromkeys(D))
 if not D:return ()
 if len(D)==1:return tuple(D)
 # normalize repeated positive directions; compare actual rays by cross products.
 A=[]
 for a in D:
  if not any(cross(a,b)==0 and a[0]*b[0]+a[1]*b[1]>0 for b in A):A.append(a)
 if len(A)==1:return tuple(A)
 for a in A:
  for b in A:
   if cross(a,b)>0 and all(cross(a,z)>=0 and cross(z,b)>=0 for z in A):return a,b
 return None
assert all(sg(H[i],H[(i+1)%6],(0,0))==1 for i in range(6))
assert all(cross(a,b)for a,b in combinations(H,2))
class Tree:
 def __init__(self,c=None,kids=None,i=None):self.c=c;self.kids=kids or [];self.i=i
 def leaves(self):return [self.i]if self.i is not None else sum([x.leaves()for x in self.kids],[])
def rays(C):return [sub(b,a)for a,b in combinations(C,2)]
def gen(rng,n,forced=False):
 j=0;used=H.copy();quot=[]
 def build(n):
  nonlocal j
  if n==1:T=Tree(i=j);j+=1;return T
  q=min(n,rng.choice([2,3,4,5]))
  if forced and not quot:q=min(n,4)
  while True:
   C=[(rng.randrange(-30,31),rng.randrange(-30,31))for _ in range(q)]
   if len(set(C))!=q or len({a[0]for a in C})!=q:continue
   if any(cross(sub(b,a),sub(c,a))==0 for a,b,c in combinations(C,3)):continue
   D=rays(C)
   if any(not cross(a,b)for a in D for b in used):continue
   if forced and not quot and len(hull(C))==q:continue
   used.extend(D);quot.append(C);break
  cuts=sorted(rng.sample(range(1,n),q-1));sizes=[b-a for a,b in zip([0]+cuts,cuts+[n])]
  return Tree(C,[build(s)for s in sizes])
 return build(n),quot
def hull(Q):
 A=sorted(Q)
 if len(A)<=1:return A
 def chain(A):
  B=[]
  for x in A:
   while len(B)>=2 and cross(sub(B[-1],B[-2]),sub(x,B[-2]))<=0:B.pop()
   B.append(x)
  return B
 return chain(A)[:-1]+chain(A[::-1])[:-1]
def physical(T):
 A=[]
 def walk(v,d,X):
  if v.i is not None:A.append((v.i,X));return
  for c,k in zip(v.c,v.kids):walk(k,d+1,X+[c])
 walk(T,0,[]);h=max(len(x)for i,x in A);C=max(abs(z)for _,Q in A for x in Q for z in x)+max(abs(z)for p in H for z in p);B=64*C*C+1
 Q=[tuple(sum(B**(h-j-1)*c[k]for j,c in enumerate(X))for k in range(2))for _,X in sorted(A)]
 R=100*(C+max(abs(z)for x in Q for z in x))**2
 return [(x*R,y*R)for x,y in H]+Q
def d(T,a,b):
 J=[i for i,t in enumerate(T.kids)if a in t.leaves()][0];K=[i for i,t in enumerate(T.kids)if b in t.leaves()][0]
 return d(T.kids[J],a,b)if J==K else sub(T.c[K],T.c[J])
def normal(T,live,W):
 @lru_cache(None)
 def M(t,C):
  if C is None:return 0
  if t.i is not None:return W[t.i+6]if t.i in live else 0
  z=0
  for k in range(1,len(t.kids)+1):
   for J in combinations(range(len(t.kids)),k):
    V=[]
    for i in J:
     X=ext(tuple(C)+tuple(sub(t.c[j],t.c[i])for j in J if j!=i));v=M(t.kids[i],X)
     if not v:break
     V.append(v)
    if len(V)==len(J):z=max(z,sum(V))
  return z
 z=sum(W[:6])
 for k in range(7):
  for E in combinations(range(6),k):
   C=ext([H[i]for i in E]);z=max(z,sum(W[i]for i in E)+M(T,C))
 return z,M.cache_info().currsize
def direct(P,W):
 n=len(P);z=0;A=sorted(range(n),key=lambda i:P[i][0]);assert len({P[i][0]for i in A})==n
 T={(i,j,k):sg(P[A[i]],P[A[j]],P[A[k]])for i,j,k in combinations(range(n),3)}
 # weighted cup-cap: each chain counts all vertices except common start;
 # add common start once and common end subtract once after combining.
 for a in range(n):
  z=max(z,W[A[a]]);U=[[0]*n for _ in range(n)];V=[[0]*n for _ in range(n)]
  for j in range(a+1,n):
   U[a][j]=V[a][j]=W[A[j]]
   for i in range(a+1,j):
    U[i][j]=max((U[h][i]+W[A[j]]for h in range(a,i)if U[h][i]and T[h,i,j]>0),default=0)
    V[i][j]=max((V[h][i]+W[A[j]]for h in range(a,i)if V[h][i]and T[h,i,j]<0),default=0)
   z=max(z,W[A[a]]+max(U[i][j]for i in range(a,j))+max(V[i][j]for i in range(a,j))-W[A[j]])
 return z
def exhaustive(P,W):
 z=0
 for k in range(1,len(P)+1):
  for J in combinations(range(len(P)),k):
   a=sum(W[i]for i in J)
   if a<=z:continue
   if len(hull([P[i]for i in J]))==k:z=a
 return z
def verify(T,Q,P):
 n=len(P)-6;count=0
 for i,j,k in combinations(range(len(P)),3):
  z=sg(P[i],P[j],P[k]);count+=1
  if i>=6:
   a,b=d(T,i-6,j-6),d(T,j-6,k-6);q=cross(a,b)
   # If both pairs are from the same two quotient children, the first and
   # last ordered-by-label leaves can be in same child only if no contiguous
   # child order; labels are assigned by preorder, so that impossible.
   assert q and z==((q>0)-(q<0))
  elif j>=6:
   q=cross(d(T,j-6,k-6),H[i]);assert q and z==((q>0)-(q<0))
  elif k>=6:assert z==sg(H[i],H[j],(0,0))
 for h in range(6):
  for i in range(len(P)):
   if i not in(h,(h+1)%6):assert sg(P[h],P[(h+1)%6],P[i])>0
 return count
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text());
 for k,v in M['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
 rng=Random(701771);tot={'stocks':0,'quotients':0,'nonconvex_quotients':0,'max_arity':0,'all_triples':0,'weighted_exhaustive_checks':0,'weighted_dp_checks':0,'normal_contexts':0}
 for n in [5,6,7,8,9,10,11,12,15,20,25,32]*2:
  T,Q=gen(rng,n,forced=True);X=physical(T);tot['all_triples']+=verify(T,Q,X);tot['stocks']+=1;tot['quotients']+=len(Q);tot['nonconvex_quotients']+=sum(len(hull(q))<len(q)for q in Q);tot['max_arity']=max(tot['max_arity'],max(map(len,Q)))
  for k in range(4):
   live=set(rng.sample(range(n),rng.randrange(1,n+1)));W=[rng.randrange(1,8)for i in range(n+6)];J=list(range(6))+[6+i for i in sorted(live)];U=[X[j]for j in J];V=[W[j]for j in J]
   a,c=normal(T,live,W);b=direct(U,V);assert a==b,(n,k,a,b);tot['weighted_dp_checks']+=1;tot['normal_contexts']+=c
   if len(J)<=14:assert a==exhaustive(U,V);tot['weighted_exhaustive_checks']+=1
  print('stock',n,'MATCH',flush=True)
 print(json.dumps(tot,sort_keys=True));print('MATCH actual weighted multiway normal-cone profiles')
