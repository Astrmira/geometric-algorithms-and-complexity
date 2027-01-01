from fractions import Fraction as F
from math import factorial
import json
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return(-a[1],-a[0])
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 z=[x*y for x in a for y in b];return min(z),max(z)
def div(a,b):
 assert b[0]*b[1]>0
 return mul(a,(1/b[1],1/b[0]))
def K(x):x=F(x);return (x,x)
def total(xs):
 s=K(0)
 for x in xs:s=add(s,x)
 return s
def atan(x,m=10):
 s=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(m))
 e=(-1)**m*x**(2*m+1)/(2*m+1)
 return min(s,s+e),max(s,s+e)
pi=sub(mul(K(16),atan(F(1,5))),mul(K(4),atan(F(1,239))))
def cos_point(x,m=15):
 s=sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(m));err=x**(2*m)/factorial(2*m)
 return s-err,s+err
def cast(a,n=10**30):
 return (F(a[0].numerator*n//a[0].denominator,n),F(-((-a[1].numerator*n)//a[1].denominator),n))
def cos(q):
 # angle range in [0,pi); use cosine monotonicity and endpoint Taylor error
 x=mul(pi,K(q));lo=cos_point(x[1])[0];hi=cos_point(x[0])[1]
 return cast((lo,hi))

import sys,itertools as it
from math import isqrt
# Recompute higher precision (still independent exact endpoint arithmetic).
pi=sub(mul(K(16),atan(F(1,5),45)),mul(K(4),atan(F(1,239),45)))
def trig_point(x,sine,m=45):
 z=sum((-1)**j*x**(2*j+int(sine))/factorial(2*j+int(sine)) for j in range(m))
 e=abs(x)**(2*m+int(sine))/factorial(2*m+int(sine))
 return z-e,z+e
def trig(q,sine=False):
 x=mul(pi,K(q));mid=(x[0]+x[1])/2;rad=(x[1]-x[0])/2;lo,hi=trig_point(mid,sine)
 return cast((lo-rad,hi+rad),10**48)
N=7;k=2;u=1;v=3
Q=[trig(F(2*min(j,N-j),N)) for j in range(N)];Q[0]=K(1)
R=[trig(F(2*(j if j<=N//2 else j-N),N),True) for j in range(N)];R[0]=K(0)
a=F(48,73);b=F(55,73)
def ip(j):return add(mul(K(a*a),Q[j%N]),mul(K(b*b),Q[k*j%N]))
L=[mul(K(2),sub(K(1),ip(i))) for i in (u-v,v,u)]
w=[mul(L[i],sub(add(L[(i+1)%3],L[(i+2)%3]),L[i])) for i in range(3)]
al=[div(x,total(w)) for x in w]
A,B,C0=L;area16=sub(mul(K(2),add(add(mul(A,B),mul(B,C0)),mul(C0,A))),total(mul(q,q) for q in L))
rho2=sub(K(1),div(mul(mul(A,B),C0),area16))
D=10**48
def floor_sqrt(x):
 return isqrt((x.numerator*D*D)//x.denominator)
rho=(F(floor_sqrt(rho2[0]),D),F(floor_sqrt(rho2[1])+1,D))
C=[(mul(K(a),Q[j]),mul(K(a),R[j]),mul(K(b),Q[k*j%N]),mul(K(b),R[k*j%N])) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(total(mul(w,C[j][k]) for j,w in zip(t,al)) for k in range(4)) for t in T]
pole=[F(j,353) for j in (68,320,124,-47)]


import sys,itertools as it
def rn(x):return cast(x,10**48)
def ad(x,y):return rn(add(x,y))
def su(x,y):return rn(sub(x,y))
def mu(x,y):return rn(mul(x,y))
def di(x,y):return rn(div(x,y))
def vt(x,y):return rn(total(mu(a,b) for a,b in zip(x,y)))
def vs(x,y):return tuple(su(a,b) for a,b in zip(x,y))
def va(x,y):return tuple(ad(a,b) for a,b in zip(x,y))
def sm(t,x):return tuple(mu(t,a) for a in x)
def cr(x,y):return tuple(su(mu(x[(i+1)%3],y[(i+2)%3]),mu(x[(i+2)%3],y[(i+1)%3])) for i in range(3))
w=vs(P[0],(K(0),K(0),K(0),rho))
H=lambda x:vs(x,sm(di(mu(K(2),vt(w,x)),vt(w,w)),w))
CC=[H(x) for x in C];PP=[H(x) for x in P]
Y=[sm(di(K(1),su(rho,x[3])),x[:3]) for x in PP[1:]]
assert all(vt(y,y)[1]<25 for y in Y)
W=cr(CC[0][:3],CC[1][:3]);assert vt(W,W)[0]>F(16,25)
zbar=sm(K(F(1,3)),va(va(Y[6],Y[10]),Y[12]))
zbase=va(zbar,(K(F(1,1000)),K(F(2,1000)),K(F(3,1000))))
assert vt(zbase,zbase)[1]<4
for i in (0,1,3):assert su(rho,vt(CC[i][:3],zbase))[0]>0
for i in (2,4,5,6):assert su(rho,CC[i][3])[0]>F(1,4)
shift=sm(K(100),W);X=Y+[va(y,shift) for y in Y];pole=vs(zbase,shift)
# In finite chart every shared-plane nonincident label lies in its strict exterior.
Ss=set()
for i in (0,1,3):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 f=tuple(ids+[j+13 for j in ids]+[26]);Ss.add(f)
 for j,x in enumerate(X):
  if j not in f:assert su(rho,vt(CC[i][:3],x))[0]>0
 assert su(rho,vt(CC[i][:3],pole))[0]>0
for start,sh in [(0,(K(0),)*3),(13,shift)]:
 for i in (2,4,5,6):
  ids=[j-1+start for j,t in enumerate(T) if j and i in t];Ss.add(tuple(ids))
  g=su(CC[i][3],rho);bb=sm(di(K(-1),g),CC[i][:3]);r2=di(su(K(1),rho2),mu(g,g));cen=va(bb,sh)
  for j,x in enumerate(X):
   if j not in ids:
    d=vs(x,cen);assert su(vt(d,d),r2)[0]>0
  d=vs(pole,cen);assert su(vt(d,d),r2)[0]>0
def sphere(x):
 d=vt(x,x);return sm(di(K(1),ad(K(1),d)),(*sm(K(2),x),su(d,K(1))))

N0=(K(0),K(0),K(0),K(1))
B=[sphere(x) for x in X]+[N0]
spec=[]
for i in range(7):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 if i in (0,1,3):
  spec.append(((*CC[i][:3],rho),rho,ids+[j+13 for j in ids]+[26],0,i))
 else:
  g=su(CC[i][3],rho);bb=sm(di(K(-1),g),CC[i][:3]);r2=di(su(K(1),rho2),mu(g,g))
  for block,st,sh in [(0,0,(K(0),)*3),(1,13,shift)]:
   cen=va(bb,sh);d=su(vt(cen,cen),r2);spec.append(((*sm(K(2),cen),su(d,K(1))),ad(d,K(1)),[j+st for j in ids],block,i))
port=7;ww=vs(B[port],N0);H2=lambda x:vs(x,sm(di(mu(K(2),vt(ww,x)),vt(ww,ww)),ww))
CC2=[H2(x) for x in CC]
Z={};oldids=[j for j in range(27) if j!=port]
mp={j:k for k,j in enumerate(oldids)};mp[port]=39
map0=lambda j:26 if not j else j-1
for j in oldids:
 u=H2(B[j]);Z[j]=sm(di(K(1),su(K(1),u[3])),u[:3]);assert vt(Z[j],Z[j])[1]<25
axis=cr(CC2[2][:3],CC2[4][:3]);assert vt(axis,axis)[0]>F(1,25)
shift2=sm(K(100),axis)
zbar=sm(K(F(1,3)),va(va(Z[map0(1)],Z[map0(2)]),Z[map0(4)]))
zbase=va(zbar,(K(F(1,1000)),K(F(2,1000)),K(F(3,1000))))
assert vt(zbase,zbase)[1]<9
for i in (2,4,5):assert su(rho,vt(CC2[i][:3],zbase))[0]>0
pole2=vs(zbase,shift2)
newids=[j for j in range(14) if j!=8]
mp3={j:k+26 for k,j in enumerate(newids)};mp3[8]=39
B=[sphere(Z[j]) for j in oldids]+[sphere(va(Z[map0(j)],shift2)) for j in newids]+[N0,sphere(pole2)]
Ss=set();contact=0;outside_checks=0
def verify(n,d,f):
 global contact,outside_checks
 for j,p in enumerate(B):
  v=su(d,vt(n,p))
  if j in f:
   assert v[0]<=0<=v[1];contact+=1
  else:
   assert v[0]>0;outside_checks+=1
 Ss.add(tuple(sorted(f)))
for n,d,L0,block,i in spec:
 n2=H2(n);f=[mp[j] for j in L0]
 if port in L0:
  assert block==0 and i in (2,4,5)
  f.extend(mp3[j] for j in newids if i in T[j])
 else:
  g=su(n2[3],d);assert g[1]<0
  r2=di(su(vt(n2,n2),mu(d,d)),mu(g,g));bb=sm(di(K(-1),g),n2[:3]);assert r2[0]>0 and r2[1]<16 and vt(bb,bb)[1]<16
 verify(n2,d,f)
for i in (0,1,3,6):
 n2=CC2[i];g=su(n2[3],rho);assert g[1]<0
 r2=di(su(K(1),rho2),mu(g,g));bb=sm(di(K(-1),g),n2[:3]);assert r2[0]>0 and r2[1]<16 and vt(bb,bb)[1]<16
 cen=va(bb,shift2);d=su(vt(cen,cen),r2)
 verify((*sm(K(2),cen),su(d,K(1))),ad(d,K(1)),[mp3[j] for j in newids if i in T[j]])
assert contact==120 and len(Ss)==15
M=10**36;eps=F(1,10**30)
def disc(v):
 out=[]
 for x,y in v:
  q=(x+y)*M/2;z=q.numerator//q.denominator
  assert x>=F(z,M)-eps and y<=F(z,M)+eps
  out.append(z)
 return tuple(out)
BI=[disc(b) for b in B];threshold=int(432*eps*M**4)
def dif(x,y):return tuple(a-b for a,b in zip(x,y))
def dotI(a,b):return sum(x*y for x,y in zip(a,b))
def d3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def ort(rows):return tuple((-1)**j*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))
inp=json.loads(sys.stdin.read());tet=[tuple(f) for f in inp["tetra"]];non=[tuple(f) for f in inp["selected"]]
assert len(tet)==94 and set(non)==Ss
F0=tet+non;ad={};cnt=[0,0,0];mins=[None,None,None]
for f in F0:
 typ=int(len(f)>4);n=ort([dif(BI[j],BI[f[0]]) for j in f[1:4]])
 values=[dotI(n,dif(BI[j],BI[f[0]])) for j in range(len(B)) if j not in f]
 assert min(values)>threshold or max(values)<-threshold
 cnt[typ]+=len(values);v=min(map(abs,values));mins[typ]=v if mins[typ] is None else min(v,mins[typ])
 if len(f)==4:rr=list(it.combinations(f,3))
 else:
  outside=next(j for j in range(len(B)) if j not in f);rr=[]
  # Ridge orientation uses a fixed OUTSIDE VERTEX, not a computed 4D facet normal.
  for t in it.combinations(f,3):
   a,b,c=t;n=ort([dif(BI[b],BI[a]),dif(BI[c],BI[a]),dif(BI[outside],BI[a])])
   w=[dotI(n,dif(BI[j],BI[a])) for j in f if j not in t]
   assert all(abs(x)>threshold for x in w)
   v=min(map(abs,w));mins[2]=v if mins[2] is None else min(v,mins[2]);cnt[2]+=len(w)
   if min(w)>0 or max(w)<0:rr.append(t)
  assert len(rr)==2*len(f)-4
 for t in rr:ad.setdefault(t,[]).append(f)
assert all(len(v)==2 for v in ad.values())
parent={f:f for f in F0}
def find(f):
 while f!=parent[f]:f=parent[f]
 return f
for a,b in ad.values():parent[find(a)]=find(b)
assert len({find(f) for f in F0})==1
edges={e for t in ad for e in it.combinations(t,2)}
print(json.dumps({"f_vector":[len(B),len(edges),len(ad),len(F0)],"tetra":len(tet),"six":sum(len(x)==6 for x in non),"eleven":sum(len(x)==11 for x in non),"pole_facets":sum(40 in f for f in tet),"sign_counts":cnt,"min_det_lowers":[str(F(x-threshold,M**4)) for x in mins],"coordinate_error":str(eps),"det_error":str(F(threshold,M**4)),"dual_connected":True,"cross_ball_pole_strict":True,"selected_contact_checks":contact,"selected_outside_checks":outside_checks},sort_keys=True))
