from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from collections import Counter
import json
def det(a,b,p):return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
def mix(p,q,t):return tuple(a+t*(b-a) for a,b in zip(p,q))
def clip(C,a,b):
 D=[]
 for p,q in zip(C,C[1:]+C[:1]):
  x,y=det(a,b,p),det(a,b,q)
  if x>=0:D.append(p)
  if x*y<0:D.append(mix(p,q,x/(x-y)))
 out=[]
 for p in D:
  if not out or out[-1]!=p:out.append(p)
 if len(out)>1 and out[0]==out[-1]:out.pop()
 return out
def area(C):return sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(C,C[1:]+C[:1]))
def center(C):return tuple(sum(p[i] for p in C)/len(C) for i in (0,1))
def cells(P):
 n=len(P);C=P[:]
 for i in range(n):C=clip(C,P[i-1],P[(i+1)%n])
 assert len(C)>=3 and area(C)>0
 L=[C]
 for i,j in combinations(range(n),2):
  Z=[]
  for c in L:
   for x,y in [(i,j),(j,i)]:
    d=clip(c,P[x],P[y])
    if len(d)>=3 and area(d)>0:Z.append(d)
  L=Z
 return [center(c) for c in L]
def cap(P,p,i,j):return int(det(P[i],P[j],p)<0)
def cap_target(n,l):return max(0,min(l-2,n-4))

from pathlib import Path
def check(D):
 r=D['r'];d=F(D['delta']);eps=F(1,10000);n=r+4
 V=[(F(0),F(0)),(F(2),F(1)),(4-2*d,F(2)),(-4+2*d,F(2)),(F(-2),F(1))]
 P=[(eps*t,eps*eps*t*t) for t in range(r)]+V[1:]
 assert all(det(*T)>0 for T in combinations(P,3))
 E=list(combinations(range(n),2));X=cells(P)
 Y=[tuple(cap(P,p,i,j) for i,j in E) for p in X]
 assert len(set(Y))==len(Y) and len(X)==D['cells']
 assert all(det(P[i],P[j],p)!=0 for p in X for i,j in E)
 T=[cap_target(n,j-i) for i,j in E]+[n-4]
 A=[list(z)+[1] for z in Y]
 obj=[];hist=Counter();Lhist=Counter();badL=0;max_extra=F(0)
 eta=d/(2-d)
 for p in X:
  H=[sum(cap(P,p,t,r+j) for t in range(r)) for j in range(4)]
  assert 0<=H[0]<=H[1]<=H[2]<=H[3]<=r and H[1]<=r-1 and H[2]>=1
  assert all(cap(P,p,t,r+j)==int(t<H[j]) for t in range(r) for j in range(4))
  G=(H[1]-H[0])+(H[3]-H[2]);M=H[2]-H[1]
  bl=int(H[1]==0);br=int(H[2]==r);inn=cap(P,p,0,r-1)
  S=int(bl and br and not inn)
  obj.append(S)
  if inn:assert G+M<=1
  if bl or br:assert G+M<=r and M>=1
  if bl and br:assert not inn and G==0 and S
  if not bl and not br:
   max_extra=max(max_extra,F(G)-2-eta*(M+1))
  L=2-G-inn+(r-3)*(bl+br)
  if L<2*(r-2)*S:badL+=1
  if eta*(r-1)<2:assert L>=2*(r-2)*S
  hist[f'{inn},{bl},{br},{G},{M}']+=1
  Lhist[L]+=1
 assert sum(obj)==D['coarse_cells']
 w=[F(0)]*len(X);lam=[F(0)]*len(T)
 for j,v in D['primal']:w[j]=F(v)
 for j,v in D['dual']:lam[j]=F(v)
 assert all(v>=0 for v in w)
 assert all(sum(w[j]*A[j][i] for j in range(len(X)))==T[i] for i in range(len(T)))
 assert all(sum(lam[i]*z[i] for i in range(len(T)))>=o for z,o in zip(A,obj))
 av=sum(x*y for x,y in zip(w,obj));dv=sum(x*y for x,y in zip(lam,T))
 assert av==dv==F(D['alpha'])
 if eta*(r-1)<2:assert av==F(r-1,2*(r-2))
 assert sum(w for w in w if w)>0
 actual=[(p,wj) for p,wj in zip(X,w) if wj]
 ct=0
 for i,j,k in combinations(range(n),3):
  e=sum((b-a)%n in (1,n-1) for a,b in [(i,j),(j,k),(i,k)])
  z=sum((wj for p,wj in actual if min(det(P[i],P[j],p),det(P[j],P[k],p),det(P[k],P[i],p))>0),F(0))
  assert z==2-e;ct+=len(actual)
 return {'r':r,'delta':str(d),'cells':len(X),'alpha':str(av),'primal_terms':len(actual),'dual_terms':sum(v!=0 for v in lam),'dual_cell_checks':len(X),'strict_cell_signs':len(X)*len(E),'physical_triangle_memberships':ct,'pointwise_formula_violations':badL,'max_good_excess_over_relaxed_bound':str(max_extra),'L_hist':dict(sorted(Lhist.items()))}
D=json.loads(Path(__file__).with_name('certificate.json').read_text())
print(json.dumps([check(d) for d in D],sort_keys=True))
