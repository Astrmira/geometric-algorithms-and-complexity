import itertools as it, random, json, math, functools
from fractions import Fraction as F
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
def sg(x):return (x>0)-(x<0)
def det2(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def orient(a,b,c):return det2(sub(b,a),sub(c,a))
def det3(M):
 a,b,c=M
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def det4(P,I,H=None):
 a,b,c,d=I
 H=H if H is not None else [dot(p,p) for p in P]
 return det3([(*sub(P[i],P[a]),H[i]-H[a]) for i in (b,c,d)])
def circle(a,b,c):
 u=sub(b,a);v=sub(c,a);B=dot(b,b)-dot(a,a);C=dot(c,c)-dot(a,a);D=det2(u,v)
 if not D:return None
 bx=(B*v[1]-C*u[1])/D;by=(u[0]*C-v[0]*B)/D
 return bx,by,dot(a,a)-bx*a[0]-by*a[1]
def power(p,Q):return dot(p,p)-Q[0]*p[0]-Q[1]*p[1]-Q[2]
def inv(P,t):
 return [tuple(x/dot(sub(p,t),sub(p,t)) for x in sub(p,t)) for p in P]
def rank(A,n):return DomainMatrix.from_Matrix(Matrix(A)).rank() if A else 0
def cellorder(P,Q,Z):
 O=(Q[0]/2,Q[1]/2)
 def cmp(i,j):
  a=sub(P[i],O);b=sub(P[j],O)
  side=lambda z: int(z[1]<0 or (z[1]==0 and z[0]<0))
  return side(a)-side(b) or -sg(det2(a,b))
 return tuple(sorted(Z,key=functools.cmp_to_key(cmp)))
def add(M,i,j,v):M[2*i+j]+=v
def angle_row(P,a,v,b):
 r=sub(P[a],P[v]);s=sub(P[b],P[v]);eps=sg(det2(r,s))
 rr=dot(r,r);ss=dot(s,s);row=[F(0)]*(2*len(P))
 for lab,vec,k in ((a,r,-F(eps,1)/rr),(b,s,F(eps,1)/ss)):
  q=(-vec[1]*k,vec[0]*k)
  for j in range(2):add(row,lab,j,q[j]);add(row,v,j,-q[j])
 return row
def parse(P,seed):
 n=len(P); C3=list(it.combinations(range(n),3)); C4=list(it.combinations(range(n),4))
 C={}
 for I in C3:
  Q=circle(*(P[i] for i in I))
  if Q is None:continue
  w=[power(p,Q) for p in P]
  if min(w)>=0:C[tuple(i for i,x in enumerate(w) if x==0)]=Q
 Fs=sorted((Z,Q) for Z,Q in C.items() if len(Z)>=4)
 T=[];G=set();J=set()
 L=[];baseline=[];targets=[];Hbank=[]
 rng=random.Random(seed)
 for Z,Q in sorted(C.items()):
  Z=cellorder(P,Q,Z);k=len(Z)
  G.update(tuple(sorted((Z[i],Z[(i+1)%k]))) for i in range(k))
  J.update(tuple(sorted((Z[0],Z[j]))) for j in range(2,k-1))
  T.extend((Z[0],Z[j],Z[j+1]) for j in range(1,k-1))
  if k<4:continue
  a,b,c=Z[:3];u=sub(P[b],P[a]);v=sub(P[c],P[a]);D=det2(u,v)
  # choose cell heights generic on EVERY four-subset
  while True:
   h=[0]*n
   for i in Z:h[i]=rng.randrange(-40,41)
   if all(det4(P,I,h) for I in it.combinations(Z,4)):break
  ar=[]
  for d in Z[3:]:
   w=sub(P[d],P[a]);s=det2(w,v)/D;t=det2(u,w)/D
   combo=[(a,-(1-s-t)),(b,-s),(c,-t),(d,F(1))]
   row=[F(0)]*(2*n)
   for i,w0 in combo:
    for j in range(2):row[2*i+j]=w0*(2*P[i][j]-Q[j])
   L.append(row);targets.append(sum(w0*h[i] for i,w0 in combo));ar.append(d)
  Hbank.append({"cell":list(Z),"Q":list(map(str,Q)),"h":[h[i] for i in Z]})
 E={}
 for a,b,c in T:
  for i,v,j in [(a,b,c),(b,c,a),(c,a,b)]:
   e=tuple(sorted((i,j)))
   row=angle_row(P,i,v,j)
   if e in E:E[e]=[x+y for x,y in zip(E[e],row)]
   else:E[e]=row
 assert set(E)==G|J and not(G&J)
 boundary=set()
 counts={}
 for tri in T:
  for e in it.combinations(tri,2):
   e=tuple(sorted(e));counts[e]=counts.get(e,0)+1
 for e,k in counts.items():
  assert k in (1,2)
  if k==1:boundary.update(e)
 B=sorted(boundary);h=len(B)
 assert len(E)==3*n-3-h
 assert all(sum(row[j] for row in E.values())==0 for j in range(2*n))
 for v in set(range(n))-boundary:
  assert all(sum(row[j] for e,row in E.items() if v in e)==0 for j in range(2*n))
 assert rank(list(E.values()),2*n)==2*n-4
 assert rank([E[e] for e in J],2*n)==len(J)
 assert rank(L,2*n)==len(J)
 if L:
  v,params=Matrix(L).gauss_jordan_solve(Matrix(targets))
  v=v.subs({x:0 for x in params});U=[(F(v[2*i]),F(v[2*i+1])) for i in range(n)]
 else:U=[(F(0),F(0))]*n
 assert all(sum(row[2*i+j]*U[i][j] for i in range(n) for j in range(2))==t for row,t in zip(L,targets))
 local={}
 for b in Hbank:
  hh=[0]*n
  for i,x in zip(b["cell"],b["h"]):hh[i]=x
  for I in it.combinations(sorted(b["cell"]),4):local[I]=sg(det4(P,I,hh))
 baseline={I:sg(det4(P,I)) for I in C4}
 assert all(baseline[I]==0 for I in local)
 orig3={I:sg(orient(*(P[i] for i in I))) for I in C3}
 # physical small-t stock; control all pre-existing lift signs as well as target chambers
 t=F(1,2)
 for step in range(400):
  PP=[tuple(p[j]+t*u[j] for j in range(2)) for p,u in zip(P,U)]
  if all(sg(orient(*(PP[i] for i in I)))==z for I,z in orig3.items() if z) and all(sg(det4(PP,I))==z for I,z in baseline.items() if z) and all(sg(det4(PP,I))==z for I,z in local.items()):break
  t/=2
 else:raise AssertionError("no physical chamber")
 # A second smaller generic perturbation preserving all already specified signs.
 W=[(F(rng.randrange(-100,101)),F(rng.randrange(-100,101))) for i in range(n)]
 t2=t*t
 for k in range(400):
  PG=[tuple(p[j]+t2*w[j] for j in range(2)) for p,w in zip(PP,W)]
  if all(orient(*(PG[i] for i in I))!=0 for I in C3) and all(sg(orient(*(PG[i] for i in I)))==z for I,z in orig3.items() if z) and all(det4(PG,I) for I in C4) and all(sg(det4(PG,I))==z for I,z in baseline.items() if z) and all(sg(det4(PG,I))==z for I,z in local.items()):break
  t2/=2
 else:raise AssertionError("no generic extra perturbation")
 return {"P":[list(map(str,p)) for p in P],"U":[list(map(str,u)) for u in U],"t":str(t),"generic_P":[list(map(str,p)) for p in PG],"generic_step":str(t2),"generic_W":[list(map(str,p)) for p in W],"cells":Hbank,"triangles":T,"counts":{"n":n,"h":h,"delaunay_cells":len(C),"nonsimplicial":len(Fs),"diagonals":len(J),"full_angle_rank":2*n-4,"local_rank":len(J),"original_nonzero_lifts":sum(bool(z) for z in baseline.values()),"local_signs":len(local),"affine_signs":len(C3),"affine_nonzero":sum(bool(x) for x in orig3.values()),"original_collinear":sum(x==0 for x in orig3.values()),"halves":step}}
def rawgrid(m,n):return [(F(i),F(j)) for i in range(m) for j in range(n)]
def stock(tag):
 if tag<4:
  m,n=[(3,2),(3,3),(4,4),(5,3)][tag]
  return rawgrid(m,n)
 if tag==4:
  # 9 points on one actual rational circle, generic points well outside.
  t=[F(i,3) for i in range(-4,5)]
  P=[((1-x*x)/(1+x*x),2*x/(1+x*x)) for x in t]
  P.extend([(F(4),F(3)),(F(-5),F(7,2)),(F(3),F(-5))])
  return inv(P,(F(193,7),F(251,11)))
 if tag==5:
  # square + rational circular octagon; with an adjoining square
  P=rawgrid(4,3)
  P.extend([(F(4),F(0)),(F(4),F(1)),(F(4),F(2))])
  return inv(P,(F(-197,7),F(151,11)))
if __name__=="__main__":
 import sys
 tag=int(sys.argv[1]);r=parse(stock(tag),720+tag);print(json.dumps(r,sort_keys=True,separators=(",",":")))
