from random import Random
from itertools import combinations, combinations_with_replacement
from fractions import Fraction
from functools import lru_cache
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=v=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k])
    if not o:return None
    if o>0:u=max(u,U[j][k]+1)
    else:v=max(v,V[j][k]+1)
   U[i][j]=u;V[i][j]=v
 D=[]
 for i in range(n):
  d=[0]*b
  for j in range(i+1,n):
   for k in range(V[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return D,U,V
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    for k in range(s,i):
     o=orient(P[k],P[i],P[j])
     if not o:return None
     if o>0 and a[k][i]:a[i][j]=max(a[i][j],a[k][i]+1)
     if o<0 and b[k][i]:b[i][j]=max(b[i][j],b[k][i]+1)
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M))
def lowjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2) if b[1]>a[1]]
 bound=min(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or max(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)<bound:return L+T
  D*=2
@lru_cache(None)
def full(p,q):
 if not p or not q:return [(0,0)]
 return lowjoin(full(p,q-1),full(p-1,q))

from math import comb
def highjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2)]
 bound=max(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or min(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)>bound:return L+T
  M*=2

from itertools import product
rng=Random(236699)
def rf(a,b):
 if not a or not b:return [(0,0)]
 return highjoin(rf(a-1,b),rf(a,b-1)) if rng.randrange(2) else lowjoin(rf(a,b-1),rf(a-1,b))
def word(D,p):
 t=0;s=''
 for r in reversed(D):s+='H'*(r-t)+'V';t=r
 return s+'H'*(p-t)
def words(p,q):
 return [''.join('H' if i in I else 'V' for i in range(p+q)) for I in combinations(range(p+q),p)]
def deck(W,d):
 return {''.join(c for j,c in enumerate(W) if j not in J) for J in combinations(range(len(W)),d)}

from math import ceil
stats={'trees':0,'tree_points':0,'decoded_labels':0,'high_splits':0,'low_splits':0,'terminal_full_words':0,'terminal_one_deleted':0,'terminal_singletons':0,'edge_identities':0,'grade_checks':0,'mixed_trees':0}
def tree(n):
 if n==1:return {'P':[(0,0)],'U':0,'V':0,'H':1,'kind':None}
 l=rng.randrange(1,n);L=tree(l);R=tree(n-l);high=rng.randrange(2)
 P=highjoin(L['P'],R['P']) if high else lowjoin(L['P'],R['P'])
 if high:
  U=max(L['U']+1,R['U']);V=max(L['V'],R['V']+1);H=max(L['H'],R['H'],2+L['U']+R['V'])
 else:
  U=max(L['U'],R['U']+1);V=max(L['V']+1,R['V']);H=max(L['H'],R['H'],2+L['V']+R['U'])
 # Keep the exact translated right substock's x/y positions; internal geometry unaffected.
 return {'P':P,'U':U,'V':V,'H':H,'kind':high,'L':L,'R':R}
def decode(T,p,q,k):
 P=T['P'];d=p+q-k+2
 assert p>=T['U'] and q>=T['V'] and max(p,q)<=k-2 and d>=0 and T['H']<k
 D,U,V=out(P,p,q);W=[word(e,p) for e in D]
 if d==0:
  outw=W;assert len(set(outw))==len(P);stats['terminal_full_words']+=len(P)
 elif d==1:
  outw=[w[1:] for w in W];assert len(set(outw))==len(P);stats['terminal_one_deleted']+=len(P)
 elif len(P)==1:
  outw=[W[0][:k-2]];stats['terminal_singletons']+=1
 else:
  L,R=T['L'],T['R'];nL=len(L['P'])
  if T['kind']:
   h=max(L['U'],k-2-q)
   assert h<=min(k-3-R['V'],p-1)
   left=decode(L,h,q,k);right=decode(R,p,k-3-h,k)
   dl,ul,vl=out(L['P'],h,q)
   dr,ur,vr=out(R['P'],p,k-3-h)
   for i in range(nL):
    assert tuple(max(z-1,0) for z in D[i])==dl[i]
   for i in range(len(R['P'])):assert D[nL+i]==dr[i]+(0,)*(q-(k-3-h))
   for i,j in combinations(range(nL),2):assert U[i][j]==ul[i][j]+1 and V[i][j]==vl[i][j];stats['edge_identities']+=1
   assert all(w.count('H')<=h for w in left) and all(w.count('H')>=h+1 for w in right)
   stats['high_splits']+=1
  else:
   h=max(L['V'],k-2-p)
   assert h<=min(k-3-R['U'],q-1)
   left=decode(L,p,h,k);right=decode(R,k-3-h,q,k)
   dl,ul,vl=out(L['P'],p,h)
   dr,ur,vr=out(R['P'],k-3-h,q)
   for i in range(nL):
    assert D[i][1:]==dl[i]+(0,)*(q-1-h)
   for i in range(len(R['P'])):assert D[nL+i]==dr[i]
   for i,j in combinations(range(nL),2):assert U[i][j]==ul[i][j] and V[i][j]==vl[i][j]+1;stats['edge_identities']+=1
   assert all(w.count('V')<=h for w in left) and all(w.count('V')>=h+1 for w in right)
   stats['low_splits']+=1
  outw=left+right;stats['grade_checks']+=len(outw)
 for w,v in zip(W,outw):
  assert len(v)==k-2 and k-2-q<=v.count('H')<=p
  it=iter(w);assert all(any(y==x for y in it) for x in v)
 assert len(set(outw))==len(P)
 return outw
def kinds(T):
 if T['kind'] is None:return set()
 return {T['kind']}|kinds(T['L'])|kinds(T['R'])
for trial in range(650):
 n=rng.randrange(2,34);T=tree(n);P=T['P']
 R=rank(P);H=max(R[0][i][j]+R[1][i][j] for i,j in combinations(range(n),2))
 assert (maxr(R[0]),maxr(R[1]),H)==(T['U'],T['V'],T['H'])
 k=H+1
 p=rng.randrange(T['U'],k-1);q=rng.randrange(T['V'],k-1)
 if p+q<k-2:p,q=k-2,k-2
 W=decode(T,p,q,k)
 stats['trees']+=1;stats['tree_points']+=n;stats['decoded_labels']+=len(W);stats['mixed_trees']+=int(len(kinds(T))==2)
print(json.dumps(stats,sort_keys=True,separators=(',',':')))
