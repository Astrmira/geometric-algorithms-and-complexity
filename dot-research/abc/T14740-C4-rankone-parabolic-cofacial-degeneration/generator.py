from fractions import Fraction as F
from itertools import combinations
import json,sys
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def gp(P):return len(set(P))==len(P) and all(det(sub(q,p),sub(r,p))!=0 for p,q,r in combinations(P,3))
def qval(Q,x):return sum(x[i]*Q[i][j]*x[j]for i in range(2)for j in range(2))
def pair(P,Q,i,j,strict=True):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 for k,x in enumerate(P):
  if k in (i,j):continue
  X=sub(x,m);y=det(u,X);assert y
  z=(qval(Q,u)-qval(Q,X))/y;(L if y>0 else U).append(z)
 if not L or not U:return True
 return max(L)<min(U)if strict else max(L)<=min(U)
def cells(P,Q):
 Z=set();count=0
 for i,j,k in combinations(range(len(P)),3):
  p,q,r=P[i],P[j],P[k];u=sub(q,p);v=sub(r,p);a=qval(Q,p)-qval(Q,q);b=qval(Q,p)-qval(Q,r);D=det(u,v);assert D
  l=((a*v[1]-u[1]*b)/D,(u[0]*b-a*v[0])/D);c=-qval(Q,p)-sum(x*y for x,y in zip(l,p))
  W=[qval(Q,x)+sum(z*w for z,w in zip(l,x))+c for x in P];count+=len(P)
  if min(W)>=0:Z.add(tuple(i for i,x in enumerate(W)if not x))
 return sorted(Z),count
def check(d):
 P=[tuple(map(F,p))for p in d['points']];n=len(P);assert gp(P)and len(set(x for x,y in P))==n
 Q=[[F(1),F(0)],[F(0),F(0)]];C,tests=cells(P,Q);E={e for c in C for e in combinations(c,2)}
 assert E=={e for e in combinations(range(n),2)if pair(P,Q,*e,False)}and len(E)==n*(n-1)//2
 assert max(map(len,C))==d['largest']
 covers=[]
 for tau in map(F,d.get('taus',[])):
  # Rational tau=s², physical metric off-diagonal ±s, pull back y→s² y.
  s=tau;V=[(x,s*s*y)for x,y in P]
  Qs=[[[F(1),sg*s],[sg*s,F(1)]]for sg in(-1,1)]
  assert all(det(q[0],q[1])>0 for q in Qs)
  EE=[{e for e in combinations(range(n),2)if pair(V,q,*e,True)}for q in Qs]
  assert len(EE[0]|EE[1])==n*(n-1)//2
  covers.append([str(s),len(EE[0]),len(EE[1]),len(EE[0]|EE[1])])
 return {'name':d['name'],'n':n,'cells':[len(c)for c in C],'weak_edges':len(E),'circle_tests':tests,'near_conformal_collinear_covers':covers}

def make(name,P,largest,taus=()):
 return {'name':name,'points':[[str(x)for x in p]for p in P],'largest':largest,'taus':list(taus)}
P=[(F(1,2),F(0)),(F(2),F(0)),(F(-1,3),F(1,3)),(F(-3),F(3)),(F(-1,4),F(-1,4)),(F(-4),F(-4))]
B=[make('rank-one-parabolic-annulus',P,4,['1/10','1/100','1/10000'])]
for n in [5,7,9,13,17]:
 U=[(F(i),F(i*i))for i in range(n-1)]
 # Apex far below visible parabolic chain.
 A=(F(1,113),-F(10000*n*n))
 B.append(make('parabola-apex-'+str(n),U+[A],n-1))
 B.append(make('one-parabola-'+str(n),[(F(i),F(i*i))for i in range(n)],n))
for d in B:
 z=check(d);print('CHECK',json.dumps(z,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
