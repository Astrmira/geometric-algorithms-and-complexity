from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import lcm
import random,json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a):
 a=[list(r) for r in a];n=len(a);prev=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if a[i][k]),None)
  if i is None:return 0
  if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=a[i][j]*p-a[i][k]*a[k][j]
    assert v%prev==0
    a[i][j]=v//prev
  for i in range(k+1,n):a[i][k]=0
  prev=p
 return sg*a[-1][-1]
def normal(A):
 return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))

from math import isqrt
def P(t):return (t,t*t,t*t*t)
def V(t):return (F(1),2*t,3*t*t)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def conv(a,b):
 out=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):out[i+j]+=x*y
 return out
def poly_pair(a,b):
 S=a+b;return conv(conv([a*a,-2*a,F(1)],[b*b,-2*b,F(1)]),[1+3*S*S-2*a*b,2*S,F(1)])
def evpoly(c,t):
 z=F(0)
 for a in c[::-1]:z=z*t+a
 return z
def powerparams(a,b):
 f=poly_pair(a,b);assert f[6]==f[4]==1 and f[5]==0
 # power |X|² + L·X + C
 L=(f[1],f[2]-1,f[3]);return L,f[0]
def grad(u,v):
 L,_=powerparams(u,v)
 return add(mul(2,P(u)),L)
def kap(u,v):
 S=u+v
 return 2*(u-v)**2*(u*u+2*S*u+1+3*S*S-2*u*v)
def residual(x,H,I,q):
 a,b,c=I;w=(x[q]-x[a])/(x[c]-x[a])
 return H[q]-(1-w)*H[a]-w*H[c]
def ordinary_edges(x,H):
 E=[]
 for a,c in combinations(range(len(x)),2):
  if all(residual(x,H,(a,a,c),q)>0 for q in range(len(x)) if q not in [a,c]):E.append((a,c))
 return E
def irow(row):
 d=lcm(*(x.denominator for x in row));return tuple(int(x*d) for x in row)
def sites(banks,e):
 rows=[];tags=[]
 for u,B in banks.items():
  for z,W in B.items():
   point=add(add(P(u),mul(e*z,V(u))),mul(e*e,W))
   row=(F(1),)+point+(dot(point,point),);rows.append(irow(row));tags.append((u,z))
 return rows,{x:j for j,x in enumerate(tags)}
def check_predicted(banks,pred,e):
 rows,lookup=sites(banks,e)
 for f in pred:
  ids=[lookup[a] for a in f];n=normal([rows[j] for j in ids])
  if n[4]<0:n=mul(-1,n)
  if not n[4]:return None
  vals=[dot(n,row) for row in rows]
  if any(vals[j]!=0 for j in ids) or any(v<=0 for j,v in enumerate(vals) if j not in ids):return None
 return len(rows),len(rows)*len(pred)
# Literal direct macro tangency/strict empty sphere witnesses.
for U in [[F(-3),F(-1),F(0),F(1,2),F(2)], [F(0),F(1,100),F(2,100),F(5,100),F(100)], [F(-5,4),F(-3,4),F(-1,2),F(-1,4)]]:
 for a,b in combinations(U,2):
  L,c=powerparams(a,b);g=grad(a,b);h=grad(b,a)
  assert evpoly(poly_pair(a,b),a)==evpoly(poly_pair(a,b),b)==0
  assert dot(g,V(a))==dot(h,V(b))==0
  for x in U:
   assert (evpoly(poly_pair(a,b),x)==0 if x in (a,b) else evpoly(poly_pair(a,b),x)>0)
   C['macro_strict_power_checks']+=1
  C['macro_pair_empty_tangent_spheres']+=1
# Ordinary reciprocal strict edge products on actual rational site banks.
for U in [[F(-3,2),F(-1,3),F(2)], [F(-2),F(0),F(1,3),F(3,2)]]:
 B={};pred=[]
 for i,u in enumerate(U):
  B[u]={F(j):(F(0),F(((j*j+2*i*j)%11)-5,3),F(((j*j*j+3*i)%13)-6,5)) for j in range(6)}
 for u,v in combinations(U,2):
  gu=grad(u,v);gv=grad(v,u);x=list(B[u]);z=list(B[v])
  H=[dot(V(u),V(u))*a*a+dot(gu,B[u][a]) for a in x]
  J=[dot(V(v),V(v))*a*a+dot(gv,B[v][a]) for a in z]
  E=ordinary_edges(x,H);F0=ordinary_edges(z,J)
  for a,b in E:
   if b>a+1:C['nonadjacent_source_pair_witnesses']+=1
  for a,b in F0:
   if b>a+1:C['nonadjacent_source_pair_witnesses']+=1
  for a,b in E:
   for c,d in F0:pred.append([(u,x[a]),(u,x[b]),(v,z[c]),(v,z[d])])
 assert pred
 for p in [12,16,20,24,32,40]:
  r=check_predicted(B,pred,F(1,2**p))
  if r:
   C['ordinary_physical_site_stocks']+=1;C['ordinary_actual_sites']+=r[0];C['ordinary_2plus2_actual_facets']+=len(pred);C['ordinary_exact_support_checks']+=r[1];break
 else:raise AssertionError('ordinary')
# Exact polynomial interval arithmetic for the quartic event realization.
def ivmul(a,b):
 z=[x*y for x in a for y in b];return(min(z),max(z))
def ivadd(a,b):return(a[0]+b[0],a[1]+b[1])
def iveval(c,I):
 z=(F(0),F(0))
 for a in c[::-1]:z=ivadd(ivmul(z,I),(a,a))
 return z
def root_br(a,b,c,pw=320):
 d=(a+c)*b+a*c
 z=isqrt((d.numerator<<(2*pw))//d.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw);s=2+a+b+c
 return [(s-hi,s-lo),(s+lo,s+hi)]
for k in [5,6,7]:
 x=[F(16**i,16**(k-1)) for i in range(k)]
 beta=[-2*z*z*(2+z) for z in x];gam=[z*z*(2+z)**2 for z in x]
 want=[]
 for i in range(k-2):
  for j in range(i+2,k):
   I=(i,i+1,j)
   for r in root_br(*(x[q] for q in I)):want.append((I,r))
 want.sort(key=lambda q:q[1][0])
 gap=min(b[1][0]-a[1][1] for a,b in zip(want,want[1:]))
 assert gap>0
 for s in range(20,121,8):
  delta=F(1,2**s)
  # normalized heights in v, choose target macro b=-delta*v
  H=[[g,b,z*z-delta*delta*g,2*delta*delta*b,3*delta*delta*z*z-3*delta**4*g]for z,b,g in zip(x,beta,gam)]
  # verify exact formula at a finite point
  for z,b,g,co in zip(x,beta,gam,H):
   test=F(3,2);a=-delta*test;B=(F(0),z*z-delta*delta*g,delta*b/2)
   assert evpoly(co,test)==(z*z+dot(grad(F(0),a),B))/delta**2
  eventbr=[];ok=True
  for I,r in want:
   a,b,c=I
   Q=[residual(x,[co[j] for co in H],I,b) for j in range(5)]
   l=r[0]-gap/10;h=r[1]+gap/10
   f0=evpoly(Q,l);f1=evpoly(Q,h)
   if f0*f1>=0:ok=False;break
   # dyadic bisection of rational bracketing interval; exact sign.
   for _ in range(400):
    mid=(l+h)/2;fm=evpoly(Q,mid)
    if not fm:l=mid;h=mid;break
    if fm*f0>0:l=mid;f0=fm
    else:h=mid
   D=[j*Q[j] for j in range(1,len(Q))];d=iveval(D,(l,h))
   if not (d[0]>0 or d[1]<0):ok=False;break
   for q in range(k):
    if q in I:continue
    J=[residual(x,[co[j] for co in H],I,q) for j in range(5)]
    if iveval(J,(l,h))[0]<=0:ok=False;break
   if not ok:break
   eventbr.append((I,(l,h)))
  if ok and len(eventbr)==len(want) and all(a[1][1]<b[1][0] for a,b in zip(eventbr,eventbr[1:])):break
 else:raise AssertionError('strict quartic roots')
 assert len(eventbr)==(k-1)*(k-2)
 C['sharp_direct_moment_bank_events']+=len(eventbr)
 C['exact_simple_root_brackets']+=len(eventbr)
 C['exact_quartic_outsider_intervals']+=len(eventbr)*(k-3)
 C['max_normal_curve_scale_exponent']=max(C['max_normal_curve_scale_exponent'],s)
 # Build actual local source data and a target bank for each event.
 Bu={z:(F(0),z*z-delta*delta*g,delta*b/2) for z,b,g in zip(x,beta,gam)}
 banks={F(0):Bu};pred=[]
 for I,(l,h) in eventbr:
  a,j,c=[x[z] for z in I];v=-delta*(l+h)/2
  gu=grad(F(0),v);gv=grad(v,F(0))
  X=Bu[j][1]-(Bu[a][1]*(c-j)+Bu[c][1]*(j-a))/(c-a)
  Y=Bu[j][2]-(Bu[a][2]*(c-j)+Bu[c][2]*(j-a))/(c-a)
  ru=X*(12*v**3+4*v)+Y*(-6*v*v-2)
  rv=X*(12*v**3+2*v)+Y*(-12*v*v-2)
  assert rv
  height=lambda z:z*z+dot(gu,Bu[z])
  su=(height(c)-height(a))/(c-a)
  ss=-kap(v,F(0))*su*ru/(kap(F(0),v)*rv)
  Bv={}
  for z in map(F,[1,2,3]):
   h=(z-2)**2+ss*z
   B3=z**3
   B2=(h-dot(V(v),V(v))*z*z-gv[2]*B3)/gv[1]
   Bv[z]=(F(0),B2,B3)
  assert v not in banks
  banks[v]=Bv;pred.append([(F(0),a),(F(0),j),(F(0),c),(v,F(2))])
 for p in [100,120,140,160,180,200,240,280,320]:
  r=check_predicted(banks,pred,F(1,2**p))
  if r:
   C['event_physical_stocks']+=1;C['event_actual_sites']+=r[0];C['event_actual_3plus1_facets']+=len(pred);C['event_actual_support_checks']+=r[1];C['max_physical_exponent']=max(C['max_physical_exponent'],p);break
 else:raise AssertionError('physical events')
 print(k,len(pred),s,p,flush=True)
print(json.dumps(dict(C),sort_keys=True))
