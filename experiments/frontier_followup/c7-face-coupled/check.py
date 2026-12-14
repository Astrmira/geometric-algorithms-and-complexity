from prior import *
from fractions import Fraction as F
from functools import lru_cache
X,Y,Z=set(range(54)),set(range(54,81)),set(range(81,135))
Eset=set(E)
inc={v:set()for v in range(135)}
for a,b in E:
 inc[a].add(b);inc[b].add(a)
S=Counter()
for y in sorted(Y):
 A,B=inc[y]&X,inc[y]&Z
 assert len(A)==len(B)==4
 for x,z in product(A,B):
  if (x,z) in Eset:
   assert R[ei[x,z]]==2
   assert [t for t in T if x in t and z in t]==[(x,y,z)]
   S['unique-quadrangle-payments']+=1
assert len({(x,z) for y in Y for x,z in product(inc[y]&X,inc[y]&Z)if(x,z)in Eset})==S['unique-quadrangle-payments']
assert max(len(inc[y]&Z)for y in Y)==4 and max(len(inc[z]&Y)for z in Z)==3
assert max(len(inc[y]&X)for y in Y)==4 and max(len(inc[x]&Y)for x in X)==3
for k,_,es in hard_blocks():
 if k==1:continue
 Opp=Y&(Z if k==0 else X) # not used in type checks
 family=Z if k==2 else X
 ee=[(a,b)for a,b in es if (a in Y and b in family) or (b in Y and a in family)]
 assert len(ee)==9 and len(es)-len(ee)==3
 for v in {i for e in es for i in e}:
  degree=sum(v in e for e in ee)
  assert degree=={0:2,1:1,2:3,3:1,4:2}[v//27]
  S['outer-block-degree-checks']+=1
print(dict(S))
# Exact rank maxima by the three layer occupancies of one 9-vertex block.
k,_,ee=next(hard_blocks())
vs=sorted({i for e in ee for i in e})
def rank(A):
 if not A:return 0
 comps=[{i}for i in A];edges=0
 for a,b in ee:
  if a not in A or b not in A:continue
  edges+=1
  u=next(b0 for b0 in comps if a in b0);v=next(b0 for b0 in comps if b in b0)
  if u!=v:comps.remove(u);comps.remove(v);comps.append(u|v)
 return edges-len(A)+len(comps)
Rk={}
for mask in range(512):
 A={vs[i]for i in range(9)if mask>>i&1};key=tuple(sum(v//27==j for v in A)for j in range(3))
 r=rank(A);assert 9*r<=4*len(A)
 Rk[key]=max(r,Rk.get(key,0))
assert all(Rk[a,b,c]==Rk[c,b,a]for a,b,c in Rk)
rk0={k:v for k,v in Rk.items()if v>0}
@lru_cache(None)
def best(a,b,c,B=9):
 if a+b+c==0 or B==0:return 0
 return max([0,*[v+best(a-i,b-j,c-k,B-1)for(i,j,k),v in rk0.items()if i<=a and j<=b and k<=c]])
def adversary(e,m,c):
 return max(4*best(u,v,c)+2*best(v,c,m-v)+4*best(c,m-v,e-u)
            for u in range(e+1)for v in range(m+1))
def old(e,m,c):
 return 2054+16*e+20*min(e,m)-22*c+6*min(4*c,2*e,e*c,e+1 if c==2 else 10000)+6*min(2*c,m)+adversary(e,m,c)
def bound(K):
 return max(((old(e,m,c)-F(2,3)*(144-2*e-m-6*c))/4,e,m,c)
            for k in range(K+1)for e in range(k+1)for m in range(k-e+1)for c in [k-e-m])
for k in range(17):
 print(k,*bound(k))
for K in range(13):
 vmax=max(old(e,m,k-e-m)for k in range(K+1)for e in range(k+1)for m in range(k-e+1))
 assert vmax-2200<2*(F(4*(135-K),3)-4)
 assert bound(K)[0]<550
