import sys,json,math,itertools,collections,gzip,base64,hashlib
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);A=[list(map(int,r))for r in A];prev=1;sg=1
 for i in range(n-1):
  h=next((h for h in range(i,n)if A[h][i]),None)
  if h is None:return 0
  if h!=i:A[i],A[h]=A[h],A[i];sg=-sg
  z=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    q=A[j][k]*z-A[j][i]*A[i][k];assert q%prev==0;A[j][k]=q//prev
   A[j][i]=0
  prev=z
 return sg*A[-1][-1]
def sg(x):return (x>0)-(x<0)
def spheres(P,J):
 # Independent cofactor construction, rather than discovery Cramer's center.
 R=[[dot(P[j],P[j]),*P[j],1]for j in J];v=[(-1)**a*det([r[:a]+r[a+1:]for r in R])for a in range(5)];assert v[0]
 g=math.gcd(*map(abs,v))*sg(v[0]);v=[x//g for x in v];assert v[0]>0 and all(dot(v,r)==0 for r in R)
 return v

import numpy as np
from scipy.optimize import linprog
from scipy.spatial import HalfspaceIntersection
T=10**14
def primitive(v):
 g=math.gcd(*map(abs,v));return tuple(x//g for x in v)if g else None
def rays(R):
 assert any(det([list(R[j])for j in J])for J in C(range(len(R)),5))
 out=set()
 for J in C(range(len(R)),4):
  A=[R[j]for j in J];v=primitive([(-1)**i*det([list(r[:i]+r[i+1:])for r in A])for i in range(5)])
  if v is None:continue
  for u in (v,tuple(-x for x in v)):
   if all(dot(r,u)>=0 for r in R):out.add(u)
 assert out
 return sorted(out)
def run(root,D,M):
 P0=json.load(open(Path(root)/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/T;n=len(P);J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)};S=[spheres(P0,J)for J in J4];D=set(D)
 X=[[T*T,*[T*x for x in p],dot(p,p)]for p in P0]
 A4=np.array([P[list(J)]for J in J4]);c=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0]
 r2=((c-A4[:,0])**2).sum(1);bs=(c*c).sum(1)-r2;pv=((P[:,None,:]-c[None,:,:])**2).sum(2)-r2[None,:]
 def exactrow(j,w):
  if j==-1:return (1,0,0,0,0)
  h=S[j];p=P0[w];v=dot(h,[dot(p,p),*p,1]);sgn=sg(v)*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)
  return primitive([sgn*h[4],*[sgn*k*T for k in h[1:4]],sgn*h[0]*T*T])
 def cone(V,w):
  W=[a for a in range(n)if a not in V];js=[I4[J]for J in C(W,4)];sgn=np.array([np.sign(pv[w,j])*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)for j in js])
  a=sgn[:,None]*np.column_stack((-2*c[js],np.ones(len(js))));b=sgn*bs[js];norm=np.linalg.norm(a,axis=1);a/=norm[:,None];b/=norm
  lp=linprog([0,0,0,0,-1],A_ub=np.column_stack((-a,np.ones(len(js)))),b_ub=b,bounds=[(None,None)]*4+[(None,1.)],method='highs');assert lp.success and lp.x[4]>0
  r=np.vstack((np.column_stack((b,a)),[1,0,0,0,0]));r/=np.linalg.norm(r,axis=1)[:,None]
  L=r.sum(0);O=np.r_[1,lp.x[:4]];O=O/(L@O);_,_,v=np.linalg.svd(L[None,:]);N=v[1:].T
  A=r@N;B=r@O;assert min(B)>0
  hs=HalfspaceIntersection(np.column_stack((-A,-B)),np.zeros(4))
  pool=sorted(set([-1,*[js[j]if j<len(js)else -1 for j in np.unique(np.concatenate(hs.dual_facets))]]))
  ray=rays([exactrow(j,w)for j in pool]);arr=np.array([[x/max(map(abs,v))for x in v]for v in ray])
  return pool,ray,arr

 results=[];remain=[]
 for V in M:
  W=[j for j in range(n)if j not in V];Q={w:cone(V,w)for w in V};print('BANK',V,[(w,len(Q[w][0]),len(Q[w][1]))for w in V],flush=True)
  K=[]
  for J in C(W,3):
   A=[X[j]for j in J];M0=[[0]*5 for _ in range(5)]
   for i,j in C(range(5),2):
    e=[0]*5;f=[0]*5;e[i]=1;f[j]=1;M0[i][j]=det(A+[e,f]);M0[j][i]=-M0[i][j]
   z=max(abs(x)for r in M0 for x in r);assert z;Mf=np.asarray([[x/z for x in r]for r in M0]);K.append((J,M0,Mf,z))
  ans=None
  for u,v in C(V,2):
   pu,ru,Fu=Q[u];pv0,rv,Fv=Q[v];GG=[];Ginfo=[]
   for J,K0,Kf,z in K:
    old=sg(dot([dot(X[u],r)for r in zip(*K0)],X[v]));assert old
    desired=old*(-1 if I5[tuple(sorted((*J,u,v)))]in D else 1)
    GG.append((desired*(Fu@Kf@Fv.T)).ravel());Ginfo.append((J,K0,z,desired))
   G=np.column_stack(GG);ns=len(Ginfo)
   lp=linprog(np.r_[np.zeros(ns),1.],A_ub=np.column_stack((G,-np.ones(len(G)))),b_ub=np.zeros(len(G)),A_eq=[np.r_[np.ones(ns),0.]],b_eq=[1.],bounds=[(0,None)]*ns+[(None,None)],method='highs')
   assert lp.success
   if lp.x[-1]>1e-9:continue
   I=np.flatnonzero(lp.x[:-1]>1e-10)
   for den in [10**8,10**12,10**16]:
    weights=[F(int(round(lp.x[i]*den)),den*Ginfo[i][2])for i in I]
    if not any(weights):continue
    Ksum=[[sum(w*Ginfo[i][3]*Ginfo[i][1][a][b]for i,w in zip(I,weights))for b in range(5)]for a in range(5)]
    good=True;nneg=nzero=0
    for a in ru:
     z=[dot(a,row)for row in zip(*Ksum)]
     for b in rv:
      y=dot(z,b)
      if y>0:good=False;break
      if y==0:nzero+=1
      else:nneg+=1
     if not good:break
    if good:
     ans=[V,u,v,pu,pv0,[[list(Ginfo[i][0]),[w.numerator,w.denominator]]for i,w in zip(I,weights)if w>0],len(ru),len(rv),nneg,nzero,float(lp.x[-1])]
     print('COMBO',V,u,v,len(I),lp.x[-1],nneg,nzero,flush=True);break
   if ans:break
  if ans:results.append(ans)
  else:remain.append(V);print('REMAIN',V,flush=True)
 raw=json.dumps(dict(certificates=results,remaining=remain),sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='',flush=True)
if __name__=='__main__':run(sys.argv[1],json.loads(sys.argv[2]),json.loads(sys.argv[3]))
