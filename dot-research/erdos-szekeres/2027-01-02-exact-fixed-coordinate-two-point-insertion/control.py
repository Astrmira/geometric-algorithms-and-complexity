from two import *
from pathlib import Path
import json,random,time,hashlib
P=Path(__file__).resolve().parent

def intersection(l,m):
 a,b,c=l;d,e,f=m;w=a*e-b*d
 return (F(b*f-c*e,w),F(c*d-a*f,w)) if w else None

def brute(X,H):
 """Dual arrangement sweep: independent from cell-sector inequalities.
 All old-line intersections; direction breakpoints from all pairs of them.
 Intersect each chosen directed line with the primal arrangement, not test polygons.
 """
 L=[line(a,b)for a,b in combinations(X,2)];V=set(X)
 for l,m in combinations(L,2):
  w=intersection(l,m)
  if w is not None:V.add(w)
 R=list(AX)
 for a,b in combinations(V,2):
  r=perp(sub(a,b));R.extend((r,scale(r,-1)))
 R=rayorder(R);Q=set();tested=0;segments=0
 M=[line(a,b)for a,b in zip(H,H[1:]+H[:1])]
 for r,s in zip(R,R[1:]+R[:1]):
  n=add(r,s);d=(n[1],-n[0]);W=sorted(set(dot(n,v)for v in V));D=dot(n,n)
  for a,b in zip(W,W[1:]):
   t=(a+b)/2;p=scale(n,t/D);sp=tuple(sgn(dot(n,x)-t)for x in X);assert 0 not in sp
   A=[]
   for l in L:
    den=dot(l[:2],d)
    if den:A.append(-ev(l,p)/den)
   A=sorted(set(A));S=[]
   for a,b in zip(A,A[1:]):
    q=add(p,scale(d,(a+b)/2))
    if not all(ev(l,q)>0 for l in M):continue
    sig=tuple(sgn(ev(l,q))for l in L);assert 0 not in sig;S.append(sig);segments+=1
   assert len(S)==len(set(S))
   for i,x in enumerate(S):
    for y in S[i:]:Q.add((x,y,sp))
   tested+=1
 return Q,{'arrangement_vertices':len(V),'direction_sectors':len(R),'line_samples':tested,'inside_segments':segments}

def exhaustive(X):
 X=[tuple(map(F,p))for p in X];H=hull(X);C=all_cells(X);Q,r=brute(X,H);G=set();calls=0
 for sx,A in C:
  for sy,B in C:
   for sp in product((-1,1),repeat=len(X)):
    z=solve_cells(X,A,B,sx,sy,sp);w=fast_cells(X,A,B,sx,sy,sp);assert (z is None)==(w is None);calls+=1
    if z is not None:G.add((sx,sy,sp))
 assert G==Q,(len(G),len(Q),next(iter(G^Q)))
 r.update({'n':len(X),'cells':len(C),'calls':calls,'feasible':len(G),'infeasible':calls-len(G),'patterns_sha256':hashlib.sha256(json.dumps(sorted(G),separators=(',',':')).encode()).hexdigest()});return r

if __name__=='__main__':
 Xs=[[(0,0),(6,0),(1,5)],[(0,0),(7,0),(7,5),(1,6)],[(0,0),(8,0),(7,5),(1,7),(3,2)],[(0,0),(8,0),(9,5),(4,8),(-2,4)]];R=[];t=time.monotonic()
 for X in Xs:
  assert all(det(*t)!=0 for t in combinations(X,3));r=exhaustive(X);R.append(r);print('MATCH',r,'seconds',round(time.monotonic()-t,2),flush=True)
 assert R==json.loads((P/'control-results.json').read_text());print('MATCH all fixed-stock exact controls',flush=True)
