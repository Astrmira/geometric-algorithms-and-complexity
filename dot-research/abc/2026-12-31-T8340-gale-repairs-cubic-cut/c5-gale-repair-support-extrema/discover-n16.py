import sys,itertools,collections,math,random,json,hashlib,time
from fractions import Fraction as F
C=itertools.combinations
def mask(xs):return sum(1<<i for i in xs)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def clear(row):
 q=math.lcm(*(F(x).denominator for x in row));return [int(F(x)*q)for x in row]
def det(A):
 a=[list(x)for x in A];n=len(a);s=1;old=1
 if n==0:return 1
 for k in range(n-1):
  r=next((i for i in range(k,n)if a[i][k]),None)
  if r is None:return 0
  if r!=k:a[r],a[k]=a[k],a[r];s=-s
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    z=p*a[i][j]-a[i][k]*a[k][j];q,r0=divmod(z,old);assert r0==0;a[i][j]=q
   a[i][k]=0
  old=p
 return s*a[-1][-1]
def dsign(A):
 return det([clear(row)for row in A])
def mean(P):return [sum(x)/len(P)for x in zip(*P)]
def fac(Q):
 t=len(Q[0]);n=len(Q);rows=[clear([1,*q])for q in Q];J=list(C(range(n),t+1));D={I:det([rows[i]for i in I])for I in J};assert all(D.values())
 def sg(I):
  return (D[tuple(sorted(I))]>0)^bool(sum(I[a]>I[b]for a in range(len(I))for b in range(a+1,len(I)))%2)
 return [J for J in C(range(n),t)if len({sg(J+(i,))for i in range(n)if i not in J})==1]
def stacked(t,N,rng):
 Q=[[F(0)]*t]+[[F(int(i==j))for i in range(t)]for j in range(t)]
 while len(Q)<N:
  old=fac(Q);R=old[0];b=mean([Q[i]for i in R]);c=mean(Q);good=False
  for power in range(2,15):
   eps=F(1,10**power)
   for trial in range(20):
    x=[b[i]+eps*(b[i]-c[i])+eps*eps*F(rng.randint(-10,10),10)for i in range(t)]
    if not all(dsign([[1,*Q[j]]for j in J]+[[1,*x]])for J in C(range(len(Q)),t)):continue
    visible=[]
    for J in old:
     A0=[[1,*Q[j]]for j in J];ref=next(j for j in range(len(Q))if j not in J)
     if dsign(A0+[[1,*Q[ref]]])*dsign(A0+[[1,*x]])<0:visible.append(J)
    if visible==[R]:
     Q.append(x);good=True;break
   if good:break
  assert good
  assert len(fac(Q))==len(old)+t-1
 return Q
def solve(A,b):
 n=len(A);X=[list(map(F,u))+[F(v)]for u,v in zip(A,b)]
 for j in range(n):
  k=next(i for i in range(j,n)if X[i][j]);X[j],X[k]=X[k],X[j];p=X[j][j];X[j]=[x/p for x in X[j]]
  for i in range(n):
   if i==j:continue
   p=X[i][j]
   if p:X[i]=[a-p*b for a,b in zip(X[i],X[j])]
 return [x[-1]for x in X]
def sphere(p):
 q=dot(p,p);return [2*x/(1+q)for x in p]+[(q-1)/(q+1)]
def projective_rows(P):return [clear([1,*p,dot(p,p)])for p in P]
def physical_rows(P):return [clear([1,*p])for p in P]
def strict_ball_witness(P,T):
 d=len(P[0])+1;n=len(P);Y=[clear([*p,1,dot(p,p)])for p in P]+[[0]*d+[1]];ALL=(1<<(n+1))-1
 W=[0]*(d+1);cover=0;checks=0
 for J in C(range(n+1),d):
  A0=[Y[j]for j in J];w=[(-1)**k*det([[a[j]for j in range(d+1)if j!=k]for a in A0])for k in range(d+1)]
  if not any(w):continue
  h=[dot(w,y)for y in Y];checks+=len(h);a=mask(i for i,x in enumerate(h)if x>0);b=mask(i for i,x in enumerate(h)if x<0)
  for x,y,s in [(a,b,1),(b,a,-1)]:
   if x&~T or y&T or ((x|y)|cover)==cover:continue
   W=[a+s*b for a,b in zip(W,w)];cover|=x|y
  if cover==ALL:
   assert W[-1]<0
   c=[F(x,-2*W[-1])for x in W[:-2]];r2=dot(c,c)+F(W[-2],-W[-1]);assert r2>0 and all((r2-dot([x-y for x,y in zip(p,c)],[x-y for x,y in zip(p,c)]))*(1 if T>>i&1 else -1)>0 for i,p in enumerate(P))
   return dict(center=list(map(str,c)),radius2=str(r2),ray_scores=checks)
 return None
def chart(Y,pole):
 d=len(pole);v=[-F(int(i==d-1))+q for i,q in enumerate(pole)];assert dot(v,v)>0;P=[]
 for y in Y:
  z=[a-2*dot(y,v)*b/dot(v,v)for a,b in zip(y,v)]
  if z[-1]==1:return None
  P.append([x/(1-z[-1])for x in z[:-1]])
 return P
def gen(d,n,r,mode,seed):
 rng=random.Random(seed);t=n-d-2;m=n-2;N=m-r
 assert t>=1 and N>=t+1
 if mode=='upper':Q=[[F((i+1)**j)for j in range(1,t+1)]for i in range(N)]
 else:Q=stacked(t,N,rng)
 FQ=fac(Q);k=d-r
 if mode=='lower':assert len(FQ)==k*(t-1)+2
 else:
  h=t//2;ub=math.comb(h+k,k)*2 if t%2 else math.comb(h+k,k)+math.comb(h+k-1,k)
  assert len(FQ)==ub
 extra=[];weights=[]
 for i in range(r):
  for trial in range(100):
   W=[rng.randint(1,100)for _ in range(N)];s=sum(W);x=[sum(w*p[j]for w,p in zip(W,Q))/s for j in range(t)]
   if all(dsign([[1,*q]for q in J]+[[1,*x]])for J in C(Q+extra,t)):
    extra.append(x);weights.append(W);break
  else:raise AssertionError('interior GP')
 B=[[F(1),*q]for q in Q+extra];A0=[[B[j][i]for j in range(t+1)]for i in range(t+1)];Z=[]
 for j in range(t+1,m):
  a=solve(A0,[-x for x in B[j]])+[F(int(i==j))for i in range(t+1,m)]
  assert all(sum(a[k]*B[k][l]for k in range(m))==0 for l in range(t+1));Z.append(a)
 assert len(Z)==d-1
 prim=[]
 for i in range(m):
  z=clear([a[i]for a in Z]);g=math.gcd(*z);assert g;prim.append([x//g for x in z])
 assert all(det([prim[i]for i in J])for J in C(range(m),d-1))
 U=[F(0)]*(d-1)+[F(1)];V0=[F(0)]*(d-1)+[F(-1)]
 for trial in range(12):
  pa=[[x*F(rng.randint(1000,9999),10000*max(map(abs,z)))for x in z]for z in prim]
  # CORRECTION: common multiplier within each vector, not per-coordinate.
  pa=[]
  radial=[]
  for z in prim:
   c=F(rng.randint(1000,9999),10000*max(map(abs,z)));radial.append(c);pa.append([c*x for x in z])
  Y=[sphere(p)for p in pa]+[U,V0];Y0=[clear([1,*x])for x in Y]
  if all(det([Y0[i]for i in J])for J in C(range(n),d+1)):break
 else:raise AssertionError('sphere GP')
 T0=[mask((m,m+1,j))for j in range(N,m)];good=None
 for power in [10,20,30,40,60,80,120,160,240,320]:
  # rational proper pole near the first original Gale vertex, a nonrepair label
  delta=F(1,2**power);pole=sphere([x+delta*(i+1)for i,x in enumerate(pa[0])]);P=chart(Y,pole)
  if P is None:continue
  rows=physical_rows(P)
  if not all(det([rows[i]for i in J])for J in C(range(n),d)):continue
  W=[strict_ball_witness(P,T)for T in T0]
  if all(x is not None for x in W):good=(power,pole,P,W);break
 assert good is not None,(d,n,r,mode)
 power,pole,P,W=good
 lift=projective_rows(P);D={J:det([lift[i]for i in J])for J in C(range(n),d+1)};assert all(D.values())
 sup=[]
 for J0 in C(range(m),d):
  J=tuple((*J0,m,m+1));co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(d+2)];side=mask(a for a,b in zip(J,co)if b>0)
  if side==mask((m,m+1))or side==mask(J0):sup.append(list(J0))
 S0={mask(j)for j in sup};S1={(1<<m)-1-mask(f)for f in FQ};assert S0==S1
 R0=set.intersection(*(set(x)for x in sup));assert R0==set(range(N,m))
 print('BANK',d,n,r,mode,'facets',len(FQ),'pole_precision',power,'coordmaxdigits',max(len(str(x))for p in P for x in p),'witnesses',len(W),flush=True)
 return dict(d=d,n=n,r=r,mode=mode,t=t,dual_vertices=[[str(x)for x in q]for q in Q],interior_weights=weights,dual_interiors=[[str(x)for x in q]for q in extra],dual_facets=[list(x)for x in FQ],gale_Z=[[str(x)for x in z]for z in Z],primitive=prim,radial=list(map(str,radial)),pole=list(map(str,pole)),P=[[str(x)for x in q]for q in P],support_masks=sorted(S0),repair_labels=sorted(R0),ordinary_witnesses=W,pole_precision=power)
cases=[]
for r in range(4):
 for mode in ('lower','upper'):cases.append((4,16,r,mode))
for d in (2,3,4,5,6):
 cases.append((d,d+3,d-1,'lower'))
 for r in sorted({0,1,d-1}):
  for mode in ('lower','upper'):cases.append((d,d+5,r,mode))
if len(sys.argv)>1:cases=cases[:int(sys.argv[1])]
R0=[]
for i,(d,n,r,mode)in enumerate(cases):
 R0.append(gen(d,n,r,mode,82940+i));print('DONE_BANK',i,flush=True)
raw=json.dumps(R0,sort_keys=True,separators=(',',':'))+'\n';g=__import__('base64').b64encode(__import__('gzip').compress(raw.encode(),mtime=0)).decode();print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),'GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
for rr in sys.stdin:
 rr=rr.strip()
 if rr=='END':break
 j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
