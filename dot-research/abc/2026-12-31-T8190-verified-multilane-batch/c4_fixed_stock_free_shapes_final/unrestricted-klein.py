"""Fixed physical planar stock, free pair of SPD shapes. Exact projective Klein-disk solver, Python stdlib. Sibling fixed-stock-reciprocal-threshold.py."""
from fractions import Fraction as F
from itertools import combinations,product
import math,json,sys,hashlib,importlib.util,pathlib
if not __debug__:raise RuntimeError('use normal Python mode')
def bind():
 p=pathlib.Path(__file__).with_name('fixed-stock-reciprocal-threshold.py')
 assert hashlib.sha256(p.read_bytes()).hexdigest()=='e07f062e92413089f1061ca65085ddac64fede8261e4079de275a2180f483d93'
 sp=importlib.util.spec_from_file_location('fixed_stock',p);mod=importlib.util.module_from_spec(sp);sp.loader.exec_module(mod);return mod
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def norm(p):return dot(p,p)
def add(p,q,s=1):return tuple(a+s*b for a,b in zip(p,q))
def scale(p,s):return tuple(s*a for a in p)
def lineat(l,p):return l[0]+dot(l[1:],p)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def clip(V,l):
 U=[]
 def push(a):
  if not U or U[-1]!=a:U.append(a)
 for p,q in zip(V,V[1:]+V[:1]):
  a,b=lineat(l,p),lineat(l,q)
  if a>=0:push(p)
  if a*b<0:push(add(p,add(q,p,-1),a/(a-b)))
 if len(U)>1 and U[0]==U[-1]:U.pop()
 if len(U)<=2 or not sum(det(a,b) for a,b in zip(U,U[1:]+U[:1])):return []
 return U
def dist_origin(V):
 z=(F(0),F(0))
 if all(det(add(b,a,-1),add(z,a,-1))>=0 for a,b in zip(V,V[1:]+V[:1])):return F(0),z
 v=[(norm(p),p)for p in V]
 for a,b in zip(V,V[1:]+V[:1]):
  d=add(b,a,-1)
  if not norm(d):continue
  t=-dot(a,d)/norm(d)
  if 0<t<1:
   p=add(a,d,t);v.append((norm(p),p))
 return min(v)
def strict_stock_point(l,V):
 d,near=dist_origin(V)
 if d>=1:return None
 bary=tuple(sum(p[i] for p in V)/len(V) for i in range(2));t=F(1)
 while True:
  p=add(near,add(bary,near,-1),t)
  if norm(p)<1 and all(lineat(s,p)>0 for s in l):return p
  t/=2
def stockcells(T):
 # Clipping a square is exact. Discard a full-dimensional sign cell iff the closest
 # point of its square polygon to 0 has squared norm >=1. Extra box edges lie outside the disk.
 V=[tuple(map(F,p))for p in [(-1,-1),(1,-1),(1,1),(-1,1)]]
 cells=[((),V)]
 for e,f,a,b,c in T:
  l=(a,b,c);new=[]
  for signs,W in cells:
   for s in (1,-1):
    Z=clip(W,scale(l,s))
    if Z and dist_origin(Z)[0]<1:new.append((signs+(s,),Z))
  cells=new
 return dict(cells)
def good(T,S):
 M={}
 for (e,f,*_),s in zip(T,S):
  if M.get(e,s)!=s or M.get(f,-s)!=-s:return False
  M[e]=s;M[f]=-s
 return True
def affine_meet(l,m):
 d=det(l[1:],m[1:])
 return ((l[2]*m[0]-l[0]*m[2])/d,(l[0]*m[1]-l[1]*m[0])/d) if d else None
def mink(x,y):return x[0]*y[0]-dot(x[1:],y[1:])
def normal(l):return l[0],-l[1],-l[2]
def ortho(x,y):return add(x,y,-mink(x,y)/mink(y,y))
def flat(x):return (x[1]/x[0],x[2]/x[0]) if x[0] and mink(x,x)>0 else None
def cosh2(p,q):
 assert norm(p)<1 and norm(q)<1
 return (1-dot(p,q))**2/((1-norm(p))*(1-norm(q)))
def cellpair(T,S):
 # All constraint lines shared, opposite ownership. Every affine finite vertex of
 # a polygon is a rational intersection of two lines. If at infinity, any common point
 # must be on EVERY line; check a common intersection including ideal endpoint.
 L=[scale(row[2:],s)for row,s in zip(T,S)]
 def ok(p,sg=1):return p is not None and norm(p)<1 and all(sg*lineat(l,p)>=0 for l in L)
 X=set()
 for l,h in combinations(L,2):
  p=affine_meet(l,h)
  if p is not None:X.add(p)
 if not X:
  # Parallel line system: if all coincide, the open opposite sides approach the same geodesic.
  l=L[0]
  p=scale(l[1:],-l[0]/norm(l[1:]))
  if not any(lineat(h,p) for h in L):return (F(1),p,p,'common-line')
 for p in X:
  if norm(p)<=1 and not any(lineat(l,p) for l in L):
   return (F(1),p,p,'common-ideal' if norm(p)==1 else 'common-vertex')
 A=[p for p in X if ok(p)];B=[p for p in X if ok(p,-1)]
 cand=[]
 def put(p,q,label):
  if ok(p) and ok(q,-1):cand.append((cosh2(p,q),p,q,label))
 for p,q in product(A,B):put(p,q,'vertices')
 ns=list(map(normal,L))
 for p in A:
  for n in ns:put(p,flat(ortho((1,*p),n)),'vertex/edge')
 for q in B:
  for n in ns:put(flat(ortho((1,*q),n)),q,'edge/vertex')
 for n,m in combinations(ns,2):
  if mink(n,m)**2<=mink(n,n)*mink(m,m):continue
  p=flat(ortho(m,n));q=flat(ortho(n,m));put(p,q,'edges');put(q,p,'edges')
 assert cand, (T,S)
 return min(cand)
def optimum(P,lib):
 T=lib.coeff_stock(P)
 if not T:return {'r':F(1),'reason':'no-crossings','classes':1,'pairs':1,'attained':True}
 assert all(a*a<b*b+c*c for _,_,a,b,c in T)
 if next(graphcolors(T),None) is None:return {'r':None,'reason':'odd-crossing-cycle','classes':None,'pairs':0}
 V=stockcells(T);cand=[]
 for S in V:
  R=tuple(-s for s in S)
  if S[0]!=1 or R not in V or not good(T,S):continue
  cc=cellpair(T,S);L=[scale(row[2:],s)for row,s in zip(T,S)]
  p=strict_stock_point(L,V[S]);q=strict_stock_point([scale(l,-1)for l in L],V[R]);assert p and q
  for e in combinations(range(len(P)),2):
   assert any(lib.edge_owned(P,(1+u,v,1-u),e)for u,v in [p,q])
  cand.append((cc,S,p,q))
 if not cand:return {'r':None,'reason':'no-consistent-opposite-cell-pair','classes':len(V),'pairs':0}
 (r,p,q,why),S,a,b=min(cand)
 return {'r':r,'reason':why,'p':p,'q':q,'signs':S,'classes':len(V),'pairs':len(cand),'attained':False,'strict_pair':(a,b)}
def sq(t):return math.isqrt(t.numerator)**2==t.numerator and math.isqrt(t.denominator)**2==t.denominator
def deg(r):
 if r==1:return 1
 return 4 if not any(sq(x) for x in [r,r-1,r*(r-1)]) else (1 if sq(r) and sq(r-1) else 2)
def nonneg(v,U):
 if len(U)==1:
  u=U[0];j=0 if u[0] else 1;w=v[j]/u[j]
  return (w,) if w>=0 and scale(u,w)==v else None
 a,b=U;d=det(a,b)
 if not d:return None
 w=(det(v,b)/d,det(a,v)/d)
 return w if min(w)>=0 else None
def nullpositive(V):
 if len(V)==2:
  a,b=V
  if det(a,b):return None
  j=0 if a[0] else 1;c=-a[j]/b[j]
  return (F(1),c)if c>0 else None
 a,b,c=V;w=det(b,c),det(c,a),det(a,b)
 if max(w)<0:w=tuple(-x for x in w)
 return w if min(w)>0 else None
def cert_reject(L):
 K=range(len(L));rej=[]
 def verify(ids,wt):
  h=tuple(sum(w*L[j][i] for j,w in zip(ids,wt))for i in range(3))
  if h[0]<=0 and h[0]**2>=norm(h[1:]):return (ids,tuple(w/sum(wt)for w in wt),h)
 for k in (2,3):
  for ids in combinations(K,k):
   W=nullpositive([L[j][1:]for j in ids])
   if W:
    d=verify(ids,W)
    if d:return d
 for i,j in combinations(K,2):
  p=affine_meet(L[i],L[j]);ids=i,j
  if p is None or norm(p)<1:continue
  W=nonneg(p,[L[i][1:],L[j][1:]])
  if W:
   d=verify(ids,W)
   if d:return d
 return None
def cert_lower(L,p,q):
 X=(1,*p);Y=(1,*q);rows=[]
 for U,p1,q1 in [(L,X,Y),([scale(l,-1) for l in L],Y,X)]:
  b=ortho(q1,p1);tar=(b[0],-b[1],-b[2]);ids=[j for j,l in enumerate(U) if not lineat(l,p1[1:])]
  assert ids
  found=False
  for k in (1,2):
   for I in combinations(ids,k):
    w=nonneg(tar[1:],[U[j][1:]for j in I])
    if w and sum(U[j][0]*a for a,j in zip(w,I))==tar[0]:
     rows.append((I,w));found=True;break
   if found:break
  assert found,(tar,ids,p1,q1)
 return rows
def graphcolors(T):
 adj={}
 for e,f,*_ in T:adj.setdefault(e,set()).add(f);adj.setdefault(f,set()).add(e)
 col={}; comp={}
 nc=0
 for v in adj:
  if v in col:continue
  col[v]=1;Q=[v];comp[v]=nc
  while Q:
   u=Q.pop()
   for w in adj[u]:
    if w not in col:col[w]=-col[u];comp[w]=nc;Q.append(w)
    elif col[w]==col[u]:return
  nc+=1
 for st in product((1,-1),repeat=max(0,nc-1)):
  X=(1,)+st
  yield tuple(col[e]*X[comp[e]]for e,_,*t in T)
def verify_all_pairs(P,m):
 T=m.coeff_stock(P);ans=optimum(P,m)
 if not T:assert ans['r']==1;return ans,{}
 d={};lower=[]
 for S in graphcolors(T):
  L=[scale(row[2:],s)for row,s in zip(T,S)]
  rejected=False
  for sg in [1,-1]:
   cert=cert_reject([scale(l,sg)for l in L])
   if cert:
    d[S]=('reject',sg,cert);rejected=True;break
  if rejected:continue
  r,p,q,typ=cellpair(T,S)
  if r>1:local=cert_lower(L,p,q)
  else:local=[]
  lower.append(r);d[S]=('lower',r,typ,local)
 assert min(lower,default=None)==ans['r'] and len(lower)==ans['pairs']
 return ans,d
def padd(p,q,k=1):
 r=p.copy()
 for m,v in q.items():
  r[m]=r.get(m,0)+k*v
  if not r[m]:del r[m]
 return r
def pmul(p,q):
 r={}
 for a,v in p.items():
  for b,w in q.items():
   m=tuple(sorted(a+b));r[m]=r.get(m,0)+v*w
 return {m:c for m,c in r.items()if c}
def pscale(p,s):return {m:s*v for m,v in p.items()if s}
def pbound(p,ep):
 lo=hi=0
 for m,v in p.items():
  a=v*ep**len(m)
  if not m:lo+=a;hi+=a
  elif all(m.count(i)%2==0 for i in set(m)):lo+=min(0,a);hi+=max(0,a)
  else:lo-=abs(a);hi+=abs(a)
 return lo,hi
def Porient(a,b,c):
 return padd(pmul(padd(b[0],a[0],-1),padd(c[1],a[1],-1)),pmul(padd(b[1],a[1],-1),padd(c[0],a[0],-1)),-1)
def PT(p):return [({():x,(2*i,):F(1)},{():y,(2*i+1,):F(1)})for i,(x,y)in enumerate(p)]
def Pcoeff(Q):
 ds=[pscale(Porient(*(Q[:k]+Q[k+1:])),(-1,1)[k%2])for k in range(4)];out=[{}for _ in range(3)]
 for d,(x,y)in zip(ds,Q):
  X,Y,XY=pmul(x,x),pmul(y,y),pmul(x,y)
  for j,h in enumerate([padd(X,Y),padd(X,Y,-1),pscale(XY,2)]):out[j]=padd(out[j],pmul(d,h))
 return out
def PRcert(P,m,ids,w,sn,eps):
 B=PT(P)
 for I in combinations(range(len(P)),3):
  a,b=pbound(Porient(*(B[i]for i in I)),eps)
  if a*b<=0:return None
 forms=m.local_forms(P);C=[{}for j in range(3)]
 for j,wt in zip(ids,w):
  v=Pcoeff([B[i]for i in forms[j][0]])
  for h in range(3):C[h]=padd(C[h],v[h],wt*sn[j])
 a,b,c=[pbound(v,eps)for v in C]
 return (a,b,c)if a[1]<0 and a[1]**2>max(x*x for x in b)+max(x*x for x in c)else None
def archive_controls(lib,rc):
 import random,collections
 def asP(p):return [tuple(map(F,q))for q in p]
 def check(P,repeat=False):
  ans,D=verify_all_pairs(P,lib);r=ans['r']
  if r is not None and 'strict_pair' in ans:
   a,b=ans['strict_pair'];p,q=ans['p'],ans['q'];t=F(1,2)
   while True:
    u=v=t
    if norm(p)==1:
     assert p==q
     u=t/(1-dot(p,a));v=t/(1-dot(q,b))
     if max(u,v)>=1:t/=2;continue
    aa=add(p,add(a,p,-1),u);bb=add(q,add(b,q,-1),v)
    x=cosh2(aa,bb)
    if x<r+F(1,10**4):break
    t/=2
   assert x>=r and norm(aa)<1 and norm(bb)<1
   for e in combinations(range(len(P)),2):
    assert any(lib.edge_owned(P,(1+a,b,1-a),e) for a,b in (aa,bb))
  if repeat:
   for c in ((1,2,3,5,7,-3),(0,-4,3,2,-4,5)):
    a,b,e,d,h,k=c;P1=[(a*x+b*y+h,e*x+d*y+k) for x,y in P];assert verify_all_pairs(P1,lib)[0]['r']==r
  return ans,D
 cases=rc['degree_examples'];R4=[]
 for a in cases:
  P=asP(a['points']);w,z=check(P,True);r=w['r'];assert r==F(a['r']) and deg(r)==4;R4.append(r)
  print('FREE EXACT',len(P),'r=',r,'degree',deg(r),w['reason'],'consistent cell pairs',w['pairs'])
 a=rc['noncoaxial_only'];P=asP(a['points']);w,z=check(P,True);assert w['r']==F(a['r'])
 y=lib.radial_sweep(P);assert y['rho2']==lib.independent_poly(P)==F(a['reciprocal_rho2'])>1
 print('AXES ESSENTIAL','free r',w['r'],'reciprocal radius squared',y['rho2'],'all commuting pairs impossible; ten original edges strict')
 for p in rc['native_cubes']:
  P=asP(p['p']);v,cs=check(P);assert v['r'] is None and len(cs)==1
  s=tuple(p['signs']);assert s in cs or tuple(-i for i in s)in cs
  L=lib.local_forms(P);i=p['qids'];ww=list(map(F,p['weights']));ep=F(p['eps'])
  assert sum(ww)==1 and min(ww)>0 and [L[j][0]for j in i]==p['quads']
  z=PRcert(P,lib,i,ww,s,ep);assert z and [list(map(str,x))for x in z]==p['inequality_interval']
  print('FREE CUBE eps',ep,'all 56 orientations; consistent Euclidean sign cells',v['classes'],'positive pairs',v['pairs'],'two weighted signed quads',i,ww)
 rng=random.Random(3124);stats=collections.Counter();warm=direct=0
 for n in [4,5,6,7,8]:
  for j in range(16):
   P=[]
   while len(P)<n:
    p=(F(rng.randint(-10,10)),F(rng.randint(-10,10)))
    if p not in P and all(lib.orient(a,b,p) for a,b in combinations(P,2)):P.append(p)
   a,z=check(P,j==0);k=a['reason'];stats[k]+=1;warm+=sum(1 for z0 in z.values()if z0[0]=='lower');direct+=len(list(combinations(P,2))) if 'strict_pair' in a else 0
 print('FREE CONTROLS',sum(stats.values()),dict(sorted(stats.items())),'feasible colorings',warm,'exact near-optimum native edge controls',direct,'plus affine invariance on 5 random and 4 named stocks under 2 nonsingular maps')
 # Independent Hilbert boundary control: two distinct rational geodesics through the
 # same ideal endpoint (1,0), no finite common point. Align approach rates exactly.
 T=[((0,1),(2,3),F(-1),F(1),F(1)),((0,2),(1,3),F(-1),F(1),F(2))]
 S=(1,1);r,p,q,w=cellpair(T,S);assert w=='common-ideal' and r==1
 A=(F(7,8),F(1,4));B=(F(0),F(0));k=F(1,2**15)
 X=add(p,add(A,p,-1),k/(1-dot(p,A)));Y=add(p,add(B,p,-1),k/(1-dot(p,B)))
 assert all(lineat(l[2:],X)>0>lineat(l[2:],Y)for l in T)and r<cosh2(X,Y)<r+F(1,1000)
 print('Cusp control: shared ideal point only, finite near-optimum rational points.')
if __name__=='__main__':
 lib=bind();rc=json.loads(pathlib.Path(sys.argv[1]).read_text());archive_controls(lib,rc)
