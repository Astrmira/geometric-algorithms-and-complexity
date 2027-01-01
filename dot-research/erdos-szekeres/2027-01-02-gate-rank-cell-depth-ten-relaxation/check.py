from fractions import Fraction as F
from itertools import combinations,groupby
from bisect import bisect_left
from pathlib import Path
from geometry import physical,comb,verify,types,orient,cross
import json,hashlib,sys
P=Path(__file__).resolve().parent
# Ten ancestor-depth indices; actual chronological angle order of their
# pair buckets, continuing child (0=L,1=R), gate index, required cell (r,y).
W=[(9,0,0,(1,3)),(8,1,0,(1,4)),(6,0,0,(2,3)),(7,0,0,(2,4)),(5,0,1,(3,4)),(3,1,2,(2,5)),(4,1,2,(3,5)),(2,0,3,(4,5)),(0,1,4,(3,6)),(1,1,4,(4,6))]
G=[(0,3),(0,4),(1,4),(1,5),(2,5)];N=10
h=next(h for m,b,h in types()if(m,b)==(2,10))
def construction():
 V=[F(i+1,20)for i in range(6)];A={};B={}
 for g in range(5):
  U=[x for x in W if x[2]==g]
  for j,(i,s,g,k)in enumerate(U):A[i]=V[g]+(V[g+1]-V[g])*F(j+1,len(U)+1);B[i]=s
 U=V.copy();path=[]
 for i in range(N):
  p=bisect_left(U,A[i]);assert 0<p<len(U);U.insert(p,A[i]);path.append((p,B[i]))
 T=comb(path);X,_=physical(T,h)
 order=[N]
 for i in reversed(range(N)):
  if B[i]==0:order=order+[i]
  else:order=[i]+order
 assert len(order)==N+1 and len(X)==17
 return X,path,order

def sg(a,b,c):return orient(a,b,c)
def hull(Q):
 Q=sorted(Q)
 if len(Q)<=1:return Q
 def chain(Q):
  R=[]
  for x in Q:
   while len(R)>=2 and sg(R[-2],R[-1],x)<0:R.pop()
   R.append(x)
  return R
 return chain(Q)[:-1]+chain(Q[::-1])[:-1]

def checked():
 X,path,order=construction();Y={j:X[i+6]for i,j in enumerate(order)};V=verify(X)
 assert V['convexity']>=7
 # Every pair of inner leaves is a true actual opposite-gate event. Sort exact
 # angles (all forward lines have positive x in this realization).
 E=[]
 for i,j in combinations(range(N+1),2):
  p,q=Y[i],Y[j];u,v=(i,j)if p[0]<q[0]else(j,i);p,q=Y[u],Y[v]
  assert q[0]>p[0];m=[k for k in range(6)if sg(p,q,X[k])<0];assert m==list(range(m[0],m[-1]+1)) and 0 not in m and 3 in m
  a,b=m[0]-1,m[-1];assert 2<=b-a<=4;E.append((F(q[1]-p[1],q[0]-p[0]),u,v,a,b,min(i,j)))
 E.sort();S=[(i,tuple(g))for i,g in groupby(E,key=lambda e:e[-1])];assert [i for i,_ in S]==[i for i,s,g,c in W]
 U=[0]*(N+1);V0=[3]*(N+1);cells=[];events=0
 for ((i,Z),(j,t,g,cell))in zip(S,W):
  assert i==j and len(Z)==N-i
  for _,u,v,a,b,z in Z:
   assert (a,b)==G[g] and z==i
   assert (u==i) if t==1 else(v==i)
   U[u]=max(U[u],a);U[v]=max(U[v],a);V0[u]=max(V0[u],b);V0[v]=max(V0[v],b)
   U[v]=max(U[v],U[u]+1);V0[u]=max(V0[u],V0[v]+1)
   assert a<=U[u]<U[v]<b<=V0[v]<V0[u]<6+a;events+=1
  if t==1:r=U[i]+1;y=max(V0[i+1:]);assert all(U[k]>=r for k in range(i+1,N+1)) and V0[i]>y
  else:r=max(U[i+1:])+1;y=V0[i];assert U[i]>=r and all(V0[k]>y for k in range(i+1,N+1))
  assert (r,y)==cell;cells.append([i,t,g,r,y])
 assert len({(r,y)for i,t,g,r,y in cells})==10
 assert all(sum(a[-2:])<=sum(b[-2:])for a,b in zip(cells,cells[1:]))
 for k,(r,y)in enumerate((r,y)for r in range(1,5)for y in range(3,7)if 1<=y-r<=3):assert (r,y)in {(a[-2],a[-1])for a in cells}
 # Explicit forbidden convex-seven actual subset certifies the exact boundary.
 Q=next(A for A in combinations(range(len(X)),7)if len(hull([X[j]for j in A]))==7)
 return {'outer_rays':list(h),'path':path,'leaf_depth_labels':order,'actual_coordinates_hex':[[hex(x),hex(y)]for x,y in X],'chronological_cells':cells,'exact_events':events,'physical':V,'convex_seven':Q}
if __name__=='__main__':
 D=checked();s=json.dumps(D,indent=2)+'\n'
 if '--make'in sys.argv:(P/'actual-depth10.json').write_text(s)
 else:assert json.loads(s)==json.loads((P/'actual-depth10.json').read_text())
 print('MATCH actual depth10 rank-only stock',D['physical'],D['exact_events'],D['convex_seven'],flush=True)
