"""Exact rational checks of extreme-ray compression, cell facet candidate bounds,
and all bounded internal two-point direction sets. No floating geometry."""
from pathlib import Path
from itertools import combinations,product
from fractions import Fraction as F
from math import lcm
import sys, hashlib, json
p=Path(__file__).resolve().parent
sys.path.insert(0,str(p.parent/'es-fixed-two-line-final-cc'))
from two import *
BANKS=[[(0,0),(6,0)],[(0,0),(6,0),(1,5)],[(0,0),(7,0),(7,5),(1,6)],[(0,0),(8,0),(7,5),(1,7),(3,2)],[(0,0),(8,0),(9,5),(4,8),(-2,4)]]
BOX=[(-100,-100),(100,-100),(100,100),(-100,100)]
def cutcells(X,B):
 C=[((),[tuple(map(F,q)) for q in B])]
 for a,b in combinations(X,2):
  D=[]
  for s,W in C:
   for w in (-1,1):
    G=clip(W,scale(line(a,b),w))
    if G:D.append((s+(w,),G))
  C=D
 return C
def extrema(V):
 R=rayorder(V);assert len(R)==len(V)
 W={ray(v):i for i,v in enumerate(V)};Q=[]
 for a,b in zip(R,R[1:]+R[:1]):
  if cross(a,b)<0:Q.append((W[b],W[a]))
 assert len(Q)<=1
 return Q[0] if Q else None
def adjacent(V):
 W={ray(v):i for i,v in enumerate(V)}
 W.update({ray(scale(v,-1)):i for i,v in enumerate(V)})
 assert len(W)==2*len(V)
 R=rayorder(W)
 return set(tuple(sorted((W[a],W[b])))for a,b in zip(R,R[1:]+R[:1]))
def samepoly(A,B):
 return set(A)==set(B)
def allmask_directions(X,A,B,R1,R2):
 n=len(X);D=lcm(*(v.denominator for p in X+A+B for v in p));Z=[tuple(int(D*v)for v in p)for p in X+A+B];Y=Z[:n];C1=Z[n:n+len(A)];C2=Z[n+len(A):]
 dirs=list(AX)
 for a,b in combinations(sorted(set(Z)),2):
  v=perp(sub(a,b));dirs.extend((v,scale(v,-1)))
 dirs=rayorder(dirs);M={};order=None
 if R1!=R2:
  k=next(i for i,(a,b)in enumerate(zip(R1,R2))if a!=b);a,b=list(combinations(range(n),2))[k];order=scale(sub(Y[a],Y[b]),R2[k])
 for r,s in zip(dirs,dirs[1:]+dirs[:1]):
  for a in (r,add(r,s)):
   j=len(M);W=set();M[j]=W
   if order is not None and dot(a,order)<=0:continue
   T=[dot(a,x)for x in Y];O=sorted(range(n),key=T.__getitem__);U=[dot(a,x)for x in C1];V=[dot(a,x)for x in C2];l=max(min(U),min(V));h=min(max(U),max(V))
   if l>=h:continue
   for i in range(1,n):
    if max(l,T[O[i-1]])<min(h,T[O[i]]):W.add(sum(1<<j for j in O[i:]))
 M0={}
 for a,L in M.items():
  for q in L:M0.setdefault(q,set()).add(a)
 K=len(M)
 for q,L in M0.items():
  c=sum(i in L and (i-1)%K not in L for i in range(K))or(1 if L else 0)
  assert c==1
 return len(M0),K
def run():
 R=[]
 for B in BANKS:
  X=[tuple(map(F,q))for q in B];n=len(X);C=cutcells(X,BOX);H=all_cells(X)if n>=3 else []
  Hrows={a for a,_ in H};L=list(combinations(range(n),2));M=dict(zip(L,[line(X[i],X[j])for i,j in L]))
  z={'n':n,'cells_box':len(C),'interior_cells':len(H),'exterior_cells':sum(s not in Hrows for s,_ in C),'points':0,'mask_rows':0,'feasible_mask_rows':0,'interior_direction_masks':0,'direction_sweep_samples':0,'cone_sector_tests':0,'old_facets':0,'max_facets':0}
  for s,W in C:
   c=mean(W);samples=[c]+[mean([c,v])for v in W];base=[sub(c,x)for x in X];adj=adjacent(base);assert len(adj)<=n
   actual=[]
   for a,b in zip(W,W[1:]+W[:1]):
    ls=[uv for uv,l in M.items()if ev(l,a)==ev(l,b)==0];assert len(ls)<=1
    if ls:actual.extend(ls);assert ls[0]in adj
   z['old_facets']+=len(actual);z['max_facets']=max(z['max_facets'],len(actual))
   poly=[tuple(map(F,q))for q in BOX]
   for uv,w in zip(L,s):
    if uv in adj:poly=clip(poly,scale(M[uv],w))
   assert samepoly(poly,W)
   expect={}
   for x in samples:
    z['points']+=1;V=[sub(x,q)for q in X]
    assert all(cross(a,b)!=0 for a,b in combinations(V,2));assert adjacent(V)==adj
    assert all(sgn(det(X[i],X[j],x))==w for (i,j),w in zip(L,s))
    dirs=rayorder([*AX,*V,*[scale(v,-1)for v in V]])
    DS=[r for rs in zip(dirs,dirs[1:]+dirs[:1])for r in (rs[0],add(*rs))]
    for mask in product((-1,1),repeat=n):
     z['mask_rows']+=1;VV=[scale(v,w)for v,w in zip(V,mask)];e=extrema(VV)
     if x==c:expect[mask]=e
     else:assert expect[mask]==e
     # Cross-product inequalities agree with exact full-bank truth on all
     # boundary rays and open sectors; the latter are complete.
     true=[]
     for d in DS:
      t=all(cross(v,d)>0 for v in VV);z['cone_sector_tests']+=1
      if e is None:assert not t
      else:assert t==(cross(VV[e[0]],d)>0 and cross(VV[e[1]],d)>0)
      true.append(t)
     assert any(true)==(e is not None)
     if e is not None:
      z['feasible_mask_rows']+=1;a,b=[VV[j] for j in e]
      assert cross(a,b)>0 and all(cross(a,v)>=0 and cross(v,b)>=0 for v in VV)
  for a,A in H:
   for b,B in H:
    cnt,k=allmask_directions(X,A,B,a,b);z['interior_direction_masks']+=cnt;z['direction_sweep_samples']+=k
  R.append(z);print('MATCH',z,flush=True)
 return R
if __name__=='__main__':
 R=run();S=json.dumps(R,indent=2)+'\n'
 if (p/'results.json').exists():assert (p/'results.json').read_text()==S
 else:(p/'results.json').write_text(S)
 print('MATCH all compression and direction controls')
