#!/usr/bin/env python3
"""Exact hyperbolic metric-chamber distance for fixed rational planar stocks."""
from fractions import Fraction as Q
from itertools import combinations as C, product
from math import gcd,lcm,sqrt
from collections import defaultdict

PSETS={
"g655":[(-660298,1000000),(-646311,179515),(-630327,-705714),(752273,-492709),(1000000,-506148),(-685693,-830480),(-1000000,-1000000),(-789605,-480783)],
"g78":[(-768891338,141621210),(-767928208,117786725),(-745941583,-373616807),(985133738,-157133944),(1000000000,-157766244),(-801250485,-433200485),(-1000000000,-507121753),(-854529414,-272282275)],
"g40":[(-170304,1000000),(-416316,258625),(-187207,210288),(866298,302844),(-249894,-98570),(-537296,77978),(-153982,-1000000),(-974954,275781)],
"K6":[(-12,16),(-16,-12),(20,0),(-6,8),(-8,-6),(10,0)],
"quad":[(0,0),(3,0),(2,4),(0,2)],
"pentagon":[(0,0),(3,-1),(4,2),(2,4),(-1,2)]
}
def dot(a,b):return a[0]*b[0]-a[1]*b[1]-a[2]*b[2]
def plus(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,c):return tuple(x*c for x in a)
def cross3(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def J(a):return a[0],-a[1],-a[2]
def primitive(a,positive_time=False):
 a=tuple(map(Q,a));D=lcm(*(v.denominator for v in a));a=tuple(int(v*D) for v in a)
 g=gcd(*a)
 if g:a=tuple(x//g for x in a)
 if positive_time and a[0]<0:a=scale(a,-1)
 return a
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def dif(a,b):return (a[0]-b[0],a[1]-b[1])
def inventory(P):
 E=list(C(range(len(P)),2));rows=[];adj=defaultdict(list)
 def orient(a,b,c):return cr(dif(P[b],P[a]),dif(P[c],P[a]))
 assert all(orient(*t) for t in C(range(len(P)),3))
 def ld(a,b,c,d,fun):
  pa,pb,pc,pd=[P[v] for v in (a,b,c,d)]
  ab,ac,ad=dif(pb,pa),dif(pc,pa),dif(pd,pa)
  return cr(ac,ad)*(fun(pb)-fun(pa))-cr(ab,ad)*(fun(pc)-fun(pa))+cr(ab,ac)*(fun(pd)-fun(pa))
 for e,f in C(E,2):
  a,b=e;c,d=f
  if len(set(e+f))<4 or orient(a,b,c)*orient(a,b,d)>=0 or orient(c,d,a)*orient(c,d,b)>=0:continue
  sg=1 if orient(a,b,c)>0 else -1
  Ax=sg*ld(a,b,c,d,lambda p:p[0]**2)
  By=sg*ld(a,b,c,d,lambda p:2*p[0]*p[1])
  Cz=sg*ld(a,b,c,d,lambda p:p[1]**2)
  n=primitive((Ax+Cz,Cz-Ax,-By))
  assert dot(n,n)<0
  rows.append((e,f,n));adj[e].append(f);adj[f].append(e)
 col={};comp={};k=0
 for e in adj:
  if e in col:continue
  col[e]=0;comp[e]=k;todo=[e]
  while todo:
   u=todo.pop()
   for v in adj[u]:
    if v in col:
     if col[v]==col[u]:return None
    else:col[v]=1-col[u];comp[v]=k;todo.append(v)
  k+=1
 return rows,col,comp,k
def chamber_normals(inv,flip):
 rows,col,comp,k=inv
 return [scale(n,1 if col[e]^flip[comp[e]]==0 else -1) for e,f,n in rows]
def crossline(l,m):
 a,b,c=l;u,v,w=m;d=b*w-v*c
 if not d:return None
 return Q(c*u-a*w,d),Q(a*v-b*u,d)
def eval_line(l,p):return l[0]+l[1]*p[0]+l[2]*p[1]
def squared(p):return sum(x*x for x in p)
def strict_klein(N,sg):
 L=[scale(J(n),sg) for n in N]+[(1,1,0),(1,-1,0),(1,0,1),(1,0,-1)]
 def allowed(p):return all(eval_line(l,p)>=0 for l in L)
 V=set()
 for l,m in C(L,2):
  p=crossline(l,m)
  if p is not None and allowed(p):V.add(p)
 V=sorted(V)
 if len(V)<3 or not any(cr(dif(b,V[0]),dif(c,V[0])) for b,c in C(V[1:],2)):return None
 center=tuple(sum(p[i] for p in V)/len(V) for i in range(2))
 assert all(eval_line(l,center)>0 for l in L)
 cand=list(V)
 if allowed((0,0)):cand.append((Q(0),Q(0)))
 for a,b,c in L:
  if b*b+c*c:
   p=(Q(-a*b,b*b+c*c),Q(-a*c,b*b+c*c))
   if allowed(p):cand.append(p)
 p=min(cand,key=squared)
 if squared(p)>=1:return None
 t=Q(1,2)
 while squared(v:=tuple(p[i]+t*(center[i]-p[i]) for i in range(2)))>=1:t/=2
 assert all(eval_line(l,v)>0 for l in L)
 return v
def common_contact(N):
 if not N:return True
 L=[J(n) for n in N]
 l=L[0]
 for m in L[1:]:
  if p:=crossline(l,m):
   return squared(p)<=1 and all(eval_line(a,p)==0 for a in L)
 # All slope normals parallel; either same line or inconsistent parallel lines.
 return all(cross3(l,m)==(0,0,0) for m in L)
def inside(v,N,sg):
 return v[0]>0 and dot(v,v)>0 and all(sg*dot(v,n)>=0 for n in N)
def cosh2(a,b):
 assert dot(a,b)>0
 return Q(dot(a,b)**2,dot(a,a)*dot(b,b))
def raw_projection(p,n):
 return primitive(plus(scale(p,-dot(n,n)),scale(n,dot(p,n))),True)
def metric(v):
 t,x,y=v
 assert t+x>0
 return Q(y,t+x),Q(t-x,t+x)
def chamber_distance(N):
 lp,hp=strict_klein(N,1),strict_klein(N,-1)
 if lp is None or hp is None:return None
 if common_contact(N):return Q(1),'touch',(),None,None
 vertices={1:{},-1:{}}
 for i,j in C(range(len(N)),2):
  x=primitive(cross3(J(N[i]),J(N[j])),True)
  for sg in [1,-1]:
   if inside(x,N,sg):vertices[sg].setdefault(x,(i,j))
 cand=[]
 def add(a,b,t,ids):
  assert inside(a,N,1) and inside(b,N,-1)
  cand.append((cosh2(a,b),t,ids,a,b))
 for a,ia in vertices[1].items():
  for b,ib in vertices[-1].items():add(a,b,'vv',(ia,ib))
 for sg in [1,-1]:
  for a,ia in vertices[sg].items():
   for j,n in enumerate(N):
    q=raw_projection(a,n)
    if inside(q,N,-sg):
     add(a,q,'ve',(ia,j)) if sg==1 else add(q,a,'ev',(j,ia))
 for i,n in enumerate(N):
  for j,m in enumerate(N):
   if dot(n,m)**2<=dot(n,n)*dot(m,m):continue
   a=raw_projection(m,n);b=raw_projection(n,m)
   if inside(a,N,1) and inside(b,N,-1):add(a,b,'ee',(i,j))
 assert cand
 return min(cand,key=lambda q:q[0])
def solve(P):
 inv=inventory(P)
 if inv is None:return None
 rows,col,comp,k=inv
 if not rows:return Q(1),'no crossings',(),None,None
 results=[]
 for bits in product([0,1],repeat=k-1):
  flip=(0,)+bits;N=chamber_normals(inv,flip)
  opt=chamber_distance(N)
  if opt is not None:results.append(opt+(N,rows))
 return min(results,key=lambda q:q[0]) if results else None

def direct_edges(P,U,Cv):
 G=set();det=Cv-U*U;assert det>0
 def q(p):return p[0]*p[0]+2*U*p[0]*p[1]+Cv*p[1]*p[1]
 for e in C(range(len(P)),2):
  i,j=e;p=P[i];r=P[j];dx,dy=dif(r,p)
  delta=q(r)-q(p)
  a,b=(Q(delta,dx),Q(0)) if dx else (Q(0),Q(delta,dy))
  lo=hi=None
  for k,v in enumerate(P):
   if k in e:continue
   x,y=dif(v,p);coef=dx*y-dy*x;assert coef
   rem=q(v)-q(p)-a*x-b*y
   lim=rem/coef
   if coef>0:hi=min(hi,lim) if hi is not None else lim
   else:lo=max(lo,lim) if lo is not None else lim
  if lo is not None and hi is not None and lo>=hi:continue
  ss=(lo+hi)/2 if lo is not None and hi is not None else (lo+1 if lo is not None else hi-1 if hi is not None else 0)
  aa=a-dy*ss;bb=b+dx*ss
  center=((Cv*aa-U*bb)/(2*det),(bb-U*aa)/(2*det))
  Qd=[q(dif(v,center)) for v in P]
  assert Qd[i]==Qd[j]>0
  R=Qd[i]+min(Qd[k]-Qd[i] for k in range(len(P)) if k not in e)/2
  assert tuple(k for k in range(len(P)) if Qd[k]<R)==e
  G.add(e)
 return G

from random import Random
from itertools import combinations
def determinant_control(P):
 E=list(C(range(len(P)),2));count=0
 def orient(a,b,c):return cr(dif(P[b],P[a]),dif(P[c],P[a]))
 def ld(a,b,c,d,fun):
  pa,pb,pc,pd=[P[v] for v in (a,b,c,d)];ab,ac,ad=dif(pb,pa),dif(pc,pa),dif(pd,pa)
  return cr(ac,ad)*(fun(pb)-fun(pa))-cr(ab,ad)*(fun(pc)-fun(pa))+cr(ab,ac)*(fun(pd)-fun(pa))
 for e,f in C(E,2):
  a,b=e;c,d=f
  if len(set(e+f))<4 or orient(a,b,c)*orient(a,b,d)>=0 or orient(c,d,a)*orient(c,d,b)>=0:continue
  X=ld(a,b,c,d,lambda p:p[0]**2);Y=ld(a,b,c,d,lambda p:2*p[0]*p[1]);Z=ld(a,b,c,d,lambda p:p[1]**2)
  prod=abs(orient(a,b,c)*orient(a,b,d)*orient(c,d,a)*orient(c,d,b))
  assert 4*X*Z-Y*Y==-4*prod
  count+=1
 return count
def normalized_stock(P):
 t=max(C(range(len(P)),3),key=lambda t:abs(cr(dif(P[t[1]],P[t[0]]),dif(P[t[2]],P[t[0]]))))
 a,b,c=[P[i] for i in t];ab,ac=dif(b,a),dif(c,a);D=cr(ab,ac)
 out=[]
 for q in P:
  v=dif(q,a);x,y=Q(cr(v,ac),D),Q(cr(ab,v),D)
  assert abs(x)<=1 and abs(y)<=1 and abs(1-x-y)<=1
  out.append((x,y))
 assert [out[i] for i in t]==[(0,0),(1,0),(0,1)]
 return out,t
def flat(ids):
 for v in ids:
  if isinstance(v,(tuple,list)):yield from flat(v)
  else:yield v
if __name__=="__main__":
 rng=Random(20261229)
 for name in ("g655","g78","g40"):
  P=PSETS[name];h,feature,ids,a,b,N,rows=solve(P)
  n=determinant_control(P)
  pnorm,t=normalized_stock(P);hn=solve(pnorm)[0]
  assert hn==h and determinant_control(pnorm)==n
  act=sorted(set(flat(ids)));assert len(act)<=4
  sub=chamber_distance([N[i] for i in act]);assert sub[0]==h
  pairmax=max([Q(1)]+[Q(dot(u,v)**2,dot(u,u)*dot(v,v)) for u,v in C(N,2)])
  assert pairmax<=h
  near=min(200,mathcomb:=len(N)*(len(N)-1)//2)
  for _ in range(near):
   k=rng.randint(1,4)
   I=rng.sample(range(len(N)),k);res=chamber_distance([N[i] for i in I])
   assert res is not None and res[0]<=h
  print(name,'determinant controls',n,'max area triangle',t,'active walls',act,'exact subset equality','random subsets',near,'max pair g',sqrt(float(pairmax))+sqrt(float(pairmax-1)),flush=True)
 # Exhaustive 4-wall subsets on best stock; smaller sets are contained in some 4-set.
 P=PSETS['g40'];h,feature,ids,a,b,N,rows=solve(P)
 mx=Q(1);count=0
 for I in C(range(len(N)),4):
  res=chamber_distance([N[i] for i in I]);assert res is not None
  assert res[0]<=h
  mx=max(mx,res[0]);count+=1
 assert mx==h
 print('g40 exhaustive four-wall subproblems',count,'exact max equals full chamber',flush=True)
