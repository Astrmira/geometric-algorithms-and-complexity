"""Exact common-R catalogue, independent signed-circuit comparison, literal ball witnesses."""
import itertools as it,json,math
from fractions import Fraction as F
from core import catalogue,dot,row,mask
from circuits import verify
C=it.combinations
# Include one actual physical lower witness for both cases at r=1, r=2, r=3, r=4.
# The extra actual axis controls and all three r=7 relaxed zero-hole examples are retained.
S=[([[9,26,56,86,91,95]],0),([[3,5,7,9,14]],1),
 ([[20,23,38,54],[13,15,60,67]],0),([[29,71],[35,41,52,99]],1),
 ([[39],[14,37,72,79],[17,26,37,83]],0),([[5,18],[24,45,61],[40,50,60]],1),
 ([[45,53],[18,29,49],[29,84,97],[12,44,100]],0),([[33],[16,20],[51,68,90],[61,77,90]],1),
 ([[41,47],[23,92],[66,74],[24,69],[67,94],[7,66],[5,30,83,94]],0),
 ([[14,77],[50,75],[27,80],[6,68],[53,66],[8,45,56],[38,92,97]],0),
 ([[41,52],[24,35],[15,81],[13,80],[53,72],[1,79],[56,66,98]],1)]
# For r>4, use seven distinct rational unit rays. The abstract R-interval model is still only necessary.
def unit(u,v):
 k=F(1)+u*u+v*v
 return [2*u/k,2*v/k,(1-u*u-v*v)/k]
def stock(A,ap):
 R=len(A)
 if R<=3:V=[[F(i==j)for j in range(3)]for i in range(R)]
 elif R==4:V=[[F(x)for x in v]for v in ((1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1))]
 else:V=[unit(F(u,5),F(v,5))for u,v in ((0,0),(3,1),(1,4),(-2,3),(-4,-1),(1,-3),(4,-2))]
 K=dot(V[0],V[0]);assert all(dot(v,v)==K for v in V)
 P=[[a*x for x in v]for v,L in zip(V,A)for a in L]
 if ap:P.append([F(0)]*3)
 assert len(set(map(tuple,P)))==len(P)
 return P,V,K
def intervals(A,ap,Q):
 # Exact scalar feasibility for independent slopes in full ambient score.
 Q=set(Q);n=sum(map(len,A));lo=None;hi=None
 if ap:
  if n in Q:hi=0
  else:lo=0
 p=0;J=[]
 for a in A:
  I=[j for j in range(len(a))if p+j in Q];p+=len(a);J.append(I)
  if not I:continue
  i,j=I[0],I[-1]
  if len(I)!=j-i+1:return None
  if i:
   b=a[i-1]*a[j];lo=b if lo is None else max(lo,b)
  if j+1<len(a):
   b=a[i]*a[j+1];hi=b if hi is None else min(hi,b)
 if lo is not None and hi is not None and lo>=hi:return None
 return J,lo,hi
def witness(A,ap,Q,J,lo,hi,V,K):
 # All actual 1..4 ray stocks use equal-norm independent directions or positive simplex directions.
 n=sum(map(len,A));O=ap and n in Q
 if O:
  # All selected intervals are prefixes, so no finite lower product bound.
  assert lo is None and hi==0
  R=-F(min(min(a)**2 for a in A),2)
 else:
  l=max(0,0 if lo is None else lo);assert hi is None or l<hi
  R=F(l+(hi if hi is not None else l+2),2)
 assert all(lo is None or lo<R for _ in (0,))and(hi is None or R<hi)
 s=[]
 for a,I in zip(A,J):
  g=[F(t)+R/t for t in a];assert min(g)>0
  lower=max((g[j]for j in I),default=None)
  upper=min((g[j]for j in range(len(a))if j not in I),default=None)
  assert lower is None or upper is None or lower<upper
  if lower is None:s.append(upper/2)
  elif upper is None:s.append(lower+1)
  else:s.append((lower+upper)/2)
 if len(A)==4:
  j=next(j for j,I in enumerate(J)if not I);s[j]-=sum(s);assert sum(s)==0
  c=[F(3,8)*sum(s[i]*V[i][j]for i in range(4))for j in range(3)]
 else:c=[s[j]/2 if j<len(s)else F(0)for j in range(3)]
 assert [2*dot(c,v)/K for v in V]==s
 r2=dot(c,c)-K*R;assert r2>0
 return c,r2,R
def safe(T,n):
 return [I for I in C(range(n),5)if all(mask(J)not in T for J in C(I,3))]
def main():
 out=[]
 for A,ap in S:
  P,V,K=stock(A,ap);n=len(P);r=len(A);TT={};checks=0
  for Q in C(range(n),3):
   I=intervals(A,ap,Q)
   if I is not None:TT[mask(Q)]=(Q,I)
  E,W=[],[];Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
  G,cir=verify(Y,lastplus=False);G=set(G)
  if r<=4:
   assert G==set(TT)
   for t,(Q,(J,lo,hi))in TT.items():
    c,r2,R=witness(A,ap,Q,J,lo,hi,V,K)
    for i,p in enumerate(P):
     assert (r2-dot([x-y for x,y in zip(c,p)],[x-y for x,y in zip(c,p)]))*(1 if t>>i&1 else -1)>0;checks+=1
    W.append(dict(triple=t,center=list(map(str,c)),radius2=str(r2),R=str(R)))
   assert not safe(G,n)
  else:
   G0,raw,W=catalogue(P);assert G==G0 and G<=set(TT) and not safe(TT,n)
   checks=len(G)*n
   assert safe(G,n)
  O=dict(radii=A,apex=ap,dimension=3,rays=r,P=[[str(x)for x in p]for p in P],V=[[str(x)for x in v]for v in V],strict_triples=len(G),relaxed_triples=len(TT),safe_fives=len(safe(G,n)),relaxed_safe_fives=len(safe(TT,n)),gordan_circuits=cir,physical_distance_checks=checks,actual_triple_masks=sorted(G),relaxed_triple_masks=sorted(TT),actual_balls=W)
  out.append(O)
  print('CONTROL',r,ap,n,len(G),len(TT),O['safe_fives'],cir,checks,flush=True)
 with open('controls.replay.json','w') as f:json.dump(out,f,indent=2,sort_keys=True)
if __name__=='__main__':main()
