import sys,json,itertools,math,time,collections
from fractions import Fraction as F
from pathlib import Path
import numpy as np
from scipy.optimize import linprog,minimize
from scipy.spatial import HalfspaceIntersection
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot
P0=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/1e14;n=len(P)
J4=list(C(range(n),4));J5=list(C(range(n),5));A4=np.array([P[list(J)]for J in J4])
cent=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0];rad2=((cent-A4[:,0])**2).sum(1);con=(cent*cent).sum(1)-rad2
power=((P[:,None,:]-cent[None,:,:])**2).sum(2)-rad2[None,:]
I4={J:i for i,J in enumerate(J4)}
def gcdv(v):
 g=math.gcd(*map(abs,v));return tuple(x//g for x in v)
def imp(J):
 H=[[dot(p,p),*p,1]for p in [P0[j]for j in J]]
 V=[(-1)**i*det([r[:i]+r[i+1:]for r in H])for i in range(5)];assert V[0];V=[x if V[0]>0 else -x for x in V];return gcdv(V)
S=[imp(J)for J in J4]
def powi(j,w):
 s=S[j];p=P0[w];return s[0]*dot(p,p)+dot(s[1:4],p)+s[4]
def restr(i,j,w):
 s,t=S[i],S[j];g=1 if powi(j,w)>0 else -1
 return gcdv([g*(s[0]*t[k]-t[0]*s[k])for k in range(1,5)])
def linear(M,b):
 H=[list(map(F,r))+[F(q)]for r,q in zip(M,b)];m=len(H);r=len(H[0])-1;row=0;piv=[]
 for j in range(r):
  h=next((h for h in range(row,m)if H[h][j]),None)
  if h is None:continue
  H[row],H[h]=H[h],H[row];z=H[row][j];H[row]=[x/z for x in H[row]]
  for k in range(m):
   if k!=row and H[k][j]:
    z=H[k][j];H[k]=[u-z*v for u,v in zip(H[k],H[row])]
  piv.append(j);row+=1
  if row==m:break
 if len(piv)!=r or any(all(x==0 for x in h[:-1]) and h[-1] for h in H):return None
 x=[F(0)]*r
 for i,j in enumerate(piv):x[j]=H[i][-1]
 assert all(dot(row,x)==v for row,v in zip(M,b))
 return x
def fracrow(a):return [[x.numerator,x.denominator]for x in a]
def cert_open_fail(pool,L):
 for k in range(2,min(4,len(pool))+1):
  for J in C(pool,k):
   q=linear([*[list(row)for row in zip(*(L[j][:3]for j in J))],[1]*k],[0,0,0,1])
   if q and min(q)>=0 and dot(q,[L[j][3]for j in J])<=0:return [list(J),fracrow(q)]
 return None
def cert_outside(pool,L,c,r2):
 # Projection onto intersection of <=3 active supporting halfspaces.
 for k in range(1,min(3,len(pool))+1):
  for J in C(pool,k):
   A=[L[j][:3]for j in J];B=[dot(a,c)+L[j][3]for a,j in zip(A,J)]
   G=[[dot(a,b)for b in A]for a in A];la=linear(G,[-x for x in B])
   if la and min(la)>=0:
    v=[dot(la,row)for row in zip(*A)]
    if dot(v,v)>r2:return [list(J),fracrow(la)]
 return None
def cert_inside(pool,L,c,r2):
 pool=sorted(set(pool));A=[L[j][:3]for j in pool]
 # Exact positive conic representations of ± coordinate directions.
 rec=[]
 for ax in range(3):
  for sg in [-1,1]:
   v=[0]*3;v[ax]=sg;got=None
   for k in range(1,min(3,len(pool))+1):
    for J in C(pool,k):
     q=linear(list(zip(*(L[j][:3]for j in J))),v)
     if q and min(q)>=0:got=[list(J),fracrow(q)];break
    if got:break
   if not got:return None
   rec.append(got)
 vmax=F(0);nv=0
 for J in C(pool,3):
  x=linear([L[j][:3]for j in J],[-L[j][3]for j in J])
  if x is None or any(dot(L[j][:3],x)+L[j][3]<0 for j in pool):continue
  v=[p-y for p,y in zip(x,c)];dd=dot(v,v)
  if dd>=r2:return None
  vmax=max(vmax,dd);nv+=1
 if not nv:return None
 return [pool,rec,nv]
def cert_positive(i,w,L,x):
 # Rational parametrization from any fixed contact, direction rounded only to propose candidate.
 a=P0[J4[i][0]];s=S[i]
 for k in [10,12,14,16,18,20]:
  v=[int(round((h-u/1e14)*10**k))for h,u in zip(x,a)]
  if not any(v):continue
  d=s[0]*dot(v,v);q=-(2*s[0]*dot(a,v)+dot(s[1:4],v));num=[u*d+y*q for u,y in zip(a,v)]
  g=math.gcd(d,*num);d//=g;num=[x//g for x in num]
  assert s[0]*dot(num,num)+dot(s[1:4],num)*d+s[4]*d*d==0
  if all(dot(row[:3],num)+row[3]*d>0 for row in L.values()):return [num,d]
 return None
stock=json.loads(sys.argv[2]) if sys.argv[2].startswith('{')else json.load(open(sys.argv[2]))[0];Bvalid=[x[0]for x in stock['changes']]
hist=collections.Counter();discover=collections.Counter();res=[];st=time.time()
for bn,b in enumerate(Bvalid):
 B=J5[b]
 for w in B:
  i=I4[tuple(j for j in B if j!=w)];rr=math.sqrt(rad2[i]);cf=cent[i];s=S[i];c=[F(-q,2*s[0])for q in s[1:4]];r2=dot(c,c)-F(s[4],s[0])
  js=np.array([j for j,J in enumerate(J4)if w not in J and j!=i]);L={int(j):restr(i,int(j),w)for j in js}
  sg=np.sign(power[w,js]);assert np.all(sg)
  aa=2*(cf-cent[js])*rr;bb=2*((cf-cent[js])*cf).sum(1)+con[js]-con[i]
  aa*=sg[:,None];bb*=sg;norm=np.linalg.norm(aa,axis=1);assert np.all(norm>0);aa/=norm[:,None];bb/=norm
  # Primary LP for strict-open polyhedron.
  lp=linprog([0,0,0,-1],A_ub=np.column_stack((-aa,np.ones(len(aa)))),b_ub=bb,bounds=[(None,None)]*3+[(None,1.)],method='highs',options=({'dual_feasibility_tolerance':1e-10,'primal_feasibility_tolerance':1e-10} if (b,w)==(491,5)else {}))
  assert lp.success
  x=lp.x[:3];t=lp.x[3];ans=None;tag=None
  if t<=(1e-12 if (b,w)==(491,5) else 1e-8):
   K=[int(js[j])for j in np.flatnonzero(-lp.ineqlin.marginals>1e-10)]
   ans=cert_open_fail(K,L);tag='no-open'
   if not ans:
    K=[int(js[j])for j in np.argsort(abs(aa@x+bb-t))[:14]]
    ans=cert_open_fail(K,L)
  else:
   rho=np.linalg.norm(x);lo=hi=x
   if rho>=1-1e-7:
    q=minimize(lambda z:z@z,x,jac=lambda z:2*z,constraints={'type':'ineq','fun':lambda z:aa@z+bb,'jac':lambda z:aa},method='SLSQP',options={'ftol':1e-10,'maxiter':100})
    lo=.99999*q.x+.00001*x
   if np.linalg.norm(lo)>=1-1e-7:
    tag='outside';K=[int(js[j])for j in np.argsort(abs(aa@q.x+bb))[:12]];ans=cert_outside(K,L,c,r2)
   else:
    hs=None
    if rho<=1+1e-7:
     hi=None
     for v in np.vstack((np.eye(3),-np.eye(3),np.array([(a,b,c)for a in [-1,1]for b in [-1,1]for c in [-1,1]]))):
      u=linprog(-v,A_ub=-aa,b_ub=bb,bounds=[(-5,5)]*3,method='highs',options=({'dual_feasibility_tolerance':1e-10,'primal_feasibility_tolerance':1e-10} if (b,w)==(491,5)else {}))
      if u.success:
       h=.99999*u.x+.00001*x
       if np.linalg.norm(h)>1+1e-7:hi=h;break
     if hi is None:
      try:
       hs=HalfspaceIntersection(np.column_stack((-aa,-bb)),x)
       ix=np.argmax(np.linalg.norm(hs.intersections,axis=1));hi=.99999*hs.intersections[ix]+.00001*x
      except Exception:pass
    if hi is None or np.linalg.norm(hi)<=1+1e-7:
     tag='inside';ans=cert_inside([int(js[j])for j in hs.dual_vertices],L,c,r2)if hs is not None else None
    else:
     v=hi-lo;xx=lo+(-lo@v+math.sqrt((lo@v)**2+v@v*(1-lo@lo)))/(v@v)*v
     tag='wall';ans=cert_positive(i,w,L,(cf+rr*xx).tolist())
  discover[tag]+=1
  if ans is None:print('UNCERT',b,w,tag,flush=True);res.append([b,w,'unknown',tag])
  else:hist[tag]+=1;res.append([b,w,tag,ans])
 if bn%20==19:print('STEP',bn+1,dict(hist),'proposed',dict(discover),'secs',time.time()-st,flush=True)
print('HIST',dict(hist),'PROPOSED',dict(discover),flush=True)
raw=json.dumps(res,separators=(',',':'))+'\n';import gzip,base64,hashlib
b64=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),'GZSIZE',len(b64),flush=True)
for rr in sys.stdin:
 rr=rr.strip()
 if rr=='END':break
 p=int(rr.split()[1]);print('GZCHUNK',p,b64[45000*p:45000*(p+1)],flush=True)
