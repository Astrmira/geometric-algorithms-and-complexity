from fractions import Fraction as F
from itertools import product
from functools import lru_cache
from math import isqrt
def pt(x,y):return F(x),F(y)
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def norm2(a):return dot(a,a)
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def powers(w):
 @lru_cache(None)
 def p(t):
  if t<0:x,y=p(-t);return x,-y
  if not t:return pt(1,0)
  if t%2==0:u=p(t//2);return cmul(u,u)
  return cmul(p(t-1),w)
 return p
def floor(x):return x.numerator//x.denominator
totalinterp=0;shortn=0;longn=0;exceptions=0;charge=0;patterns=0;scopebanks=0
def audit(rows,d,eta,p,stepbound,hval,threshold):
 global totalinterp,shortn,longn,exceptions,charge,patterns,scopebanks
 T=len(rows)
 assert T>=2 and all(rows[i][0]<rows[i+1][0] for i in range(T-1))
 assert len({mask for _,mask in rows})==T
 # All sampled relative intervals shorter than pi; then cos determines spans <=pi/2 exactly.
 beta=(rows[-1][0]-rows[0][0])*stepbound;assert beta<F(3)
 assigned=[]
 for i in range(T-1):
  z=rows[i][1]^rows[i+1][1];assert z
  assigned.append((z&-z).bit_length()-1)
 runs={}
 for j in range(d):
  S=[bool(mask>>j&1) for _,mask in rows] # positive deep states
  spans=F(0);i=0;special=0
  while i<T:
   if S[i]:i+=1;continue
   k=i
   while k+1<T and not S[k+1]:k+=1
   # maximal high run i..k.
   left=i-1;right=k+1
   if left>=0 and right<T:
    L=rows[right][0]-rows[left][0];spans+=L*stepbound
    v=p(L);small=v[0]>=0
    if not small:longn+=1
    else:shortn+=1
    for idx,high in [(left,i),(k,k)]:
     if not small:runs[(j,idx)]=None;special+=1;continue
     u=rows[high][0]-rows[left][0];vv=rows[right][0]-rows[high][0]
     a,b,c=rows[left][0],rows[right][0],rows[high][0]
     ha,hb,hc=hval(j,a),hval(j,b),hval(j,c);t=threshold(j)
     assert ha<=(1-eta)*t and hb<=(1-eta)*t and hc>=t
     # actual positive sine interpolation of the support at the high sample
     bound=(p(vv)[1]*ha+p(u)[1]*hb)/v[1];assert hc<=bound
     G=rows[idx+1][0]-rows[idx][0]
     Q=p(G);ratio=Q[0]+v[1]*Q[1]/(1+v[0])
     assert ratio>=1/(1-eta)
     assert (L*stepbound)*(G*stepbound)>=eta
     totalinterp+=1;runs[(j,idx)]=(L*stepbound,G*stepbound)
   else:
    if left>=0:runs[(j,left)]=None;special+=1
    if right<T:runs[(j,k)]=None;special+=1
   i=k+1
  assert spans<=beta and special<=10
 K=0;E=F(0);sumg=F(0);sumL=F(0);bad=0
 for i,j in enumerate(assigned):
  assert (j,i) in runs
  z=runs[j,i]
  if z is not None:
   L,g=z;assert L*g>=eta
   K+=1;E+=1/g;sumg+=g;sumL+=L
  else:bad+=1
 assert bad<=10*d and sumL<=2*d*beta and E<=sumL/eta and sumg<=beta
 assert K*K<=E*sumg<=2*d*beta*beta/eta and T-1==K+bad
 patterns+=T;exceptions+=bad;charge+=K;scopebanks+=1
 print('actual robust mask bank d',d,'distinct masks',T,'assigned short transitions',K,'exceptions',bad,'span charges PASS',flush=True)
# Genuine convex polar polygons, exact unit rotations, arbitrary fixed data radii/angle directions.
w=unit(F(1,50));p=powers(w);step=w[1]/w[0]
for bank,dd in enumerate((4,6,8,10)):
 VP=[pt(1,0),pt(0,1),pt(-1,0),pt(0,-1)] if bank%2==0 else [pt(2,0),pt(0,1),pt(-2,0),pt(0,-1)]
 angles=[(11+7*bank)*j for j in range(dd)]
 thresholds=[(F(4,5)+F(i%3,10))*(1 if bank%2==0 else F(3,2)) for i in range(dd)]
 eta=F(1,40+20*bank)
 def hval(j,t):return max(dot(v,p(angles[j]-t)) for v in VP)
 rows=[];seen=set()
 for t in range(0,70):
  vals=[hval(j,t) for j in range(dd)];B=[];ok=True
  for j,h in enumerate(vals):
   th=thresholds[j]
   if h<=(1-eta)*th:B.append(True)
   elif h>th:B.append(False)
   else:ok=False;break
  if ok:
   mask=sum(1<<j for j,x in enumerate(B) if x)
   if mask not in seen:rows.append((t,mask));seen.add(mask)
 if len(rows)>=2:audit(rows,dd,eta,p,step,hval,lambda j:thresholds[j])
# Real near-circle coded bodies: radial chord bumps as preceding robust construction, one cluster all masks.
def db(d):
 mask=(1<<(d-1))-1;A=[[1,0] for _ in range(mask+1)];st=[(0,None)];out=[]
 while st:
  v,b=st[-1]
  if A[v]:
   q=A[v].pop();st.append(((2*v+q)&mask,q))
  else:
   _,b=st.pop()
   if b is not None:out.append(b)
 W=list(reversed(out));i=next(i for i in range(len(W)) if all(W[(i+j)%len(W)]==0 for j in range(d)));W=W[i:]+W[:i];return W+W[:d-1]
eta=F(1,10**10);width=F(24,100000);w=unit(F(1,2500));step=w[1]/w[0];p=powers(w)
assert norm2(sub(w,pt(1,0)))>(2*width)**2
for d in range(2,6):
 W=db(d);pos=[i for i,v in enumerate(W) if v]
 @lru_cache(None)
 def rho(t):
  q=p(t);s=F(0)
  for i in pos:
   z=1-norm2(sub(q,p(i)))/(width*width)
   if z>0:s+=z**3
  return 1-2*eta+4*eta*s
 # query θ=-s, actual data angle j; sort physically increasing.
 rows=[]
 for s in reversed(range(1<<d)):
  mask=sum(1<<j for j in range(d) if W[s+j]);rows.append((-s,mask))
  for j in range(d):assert (rho(s+j)*(1-eta)>1 if W[s+j] else rho(s+j)<1)
 assert len({mask for _,mask in rows})==1<<d
 audit(rows,d,eta,p,step,lambda j,t:1/rho(j-t),lambda j:F(1))
print('ROBUST classification geometry banks',scopebanks,'distinct actual masks',patterns,'short runs',shortn,'long runs',longn,'exact sine-interpolation checks',totalinterp,'Cauchy charged transitions',charge,'exceptions',exceptions,'PASS')
for eta in (F(1,100),F(1,10**4),F(1,10**8),F(1,10**16)):
 beta=F(22,7);d=1
 while (1<<d)<=1+10*d or ((1<<d)-1-10*d)**2*eta<=2*d*beta*beta:d+=1
 print('fixed beta<=pi conservative robust VC upper eta',eta,'bound',d-1)
