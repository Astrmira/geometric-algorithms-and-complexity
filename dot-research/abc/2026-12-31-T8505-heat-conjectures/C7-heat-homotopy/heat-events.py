
import mpmath as mp,json,itertools,sys
from functools import reduce
mp.mp.dps=115
DAT=json.load(open(sys.argv[1] if len(sys.argv)>1 else "data.json"))
C=[[int(v) for v in row] for row in DAT["bank"]["coeff"]]
scale=int(DAT["bank"]["D"]);n=len(C)
C_mp=[[mp.mpf(v)/scale for v in row] for row in C]
def diff(a,b):return [x-y for x,y in zip(a,b)]
def trim(p):
 while len(p)>1 and p[-1]==0:p.pop()
 return p
def der2(p):return [2*p[2],6*p[3]]
def mul(a,b):
 q=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):q[i+j]+=x*y
 return q
def sub(a,b):
 return trim([ (a[i] if i<len(a) else 0)-(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))])
def val(q,t):return (((mp.mpf(q[3])*t+q[2])*t+q[1])*t+q[0])/scale
def d2(q,t):return mp.mpf(2*q[2]+6*q[3]*t)/scale
def cbrt(x):return mp.sign(x)*abs(x)**(mp.mpf(1)/3)
def roots(p):
 p=trim(p[:]);m=len(p)-1
 if m==0:return []
 if m==1:return [-mp.mpf(p[0])/p[1]]
 if m==2:
  c,b,a=p;disc=b*b-4*a*c
  if disc<0:return []
  if disc==0:return [-mp.mpf(b)/(2*a)]
  z=-mp.mpf(b)/2-mp.sqrt(disc)/2*(1 if b>=0 else -1)
  return [z/a,mp.mpf(c)/z]
 c,b1,b2,a=p
 pn=3*a*b1-b2*b2; rn=2*b2**3-9*a*b2*b1+27*a*a*c
 D=-(4*pn**3+rn*rn);pp=mp.mpf(pn)/(3*a*a);qq=mp.mpf(rn)/(27*a**3);sh=mp.mpf(b2)/(3*a)
 if D>0:
  k=mp.sqrt(-pp/3);u=mp.mpf(-qq)/(2*k**3);u=max(-1,min(1,u));ang=mp.acos(u)/3
  return [2*k*mp.cos(ang-2*mp.pi*j/3)-sh for j in range(3)]
 if D==0:
  u=cbrt(-qq/2);return [2*u-sh,-u-sh] if u!=0 else [-sh]
 delta=(qq/2)**2+(pp/3)**3
 u=cbrt(-qq/2+(-1 if qq>=0 else 1)*mp.sqrt(delta))
 v=-pp/(3*u) if u else mp.mpf(0)
 return [u+v-sh]
def pval(a,t,h):return val(C[a],t)+h*d2(C[a],t)
def slope(a,t,h):
 p=C_mp[a];return p[1]+2*p[2]*t+3*p[3]*t*t+6*p[3]*h
events=[];skipped=[]
def top(ids,t,h,kind):
 vals=[pval(a,t,h) for a in range(n)]
 sz=max(1,max(abs(x) for x in vals))
 tol=sz*mp.mpf('1e-75');mx=max(vals)
 if any(abs(vals[a]-mx)>tol for a in ids):return
 actual=[a for a in range(n) if abs(vals[a]-mx)<tol]
 if len(actual)!=len(ids):
  events.append((h,0,t,actual,'multi'));return
 if kind=='p':events.append((h,-2,t,list(ids),kind));return
 ll=sorted(ids,key=lambda a:slope(a,t,h));a,b,c=ll
 A,B,Cc=[slope(i,t,h) for i in ll]
 if min(B-A,Cc-B)<mp.mpf('1e-65'):
  events.append((h,0,t,list(ids),'slope'));return
 ha,hb,hc=[d2(C[i],t) for i in ll]
 delta=(hb-ha)-(B-A)/(Cc-A)*(hc-ha)
 if abs(delta)<mp.mpf('1e-65'):
  events.append((h,0,t,list(ids),'tangent'));return
 events.append((h,1 if delta>0 else -1,t,ll,'triple'))
for i,j in itertools.combinations(range(n),2):
 q=diff(C[i],C[j]);d,c,b,a=q
 if a:
  p=mp.mpf(3*a*c-b*b)/(3*a*a);r=mp.mpf(2*b**3-9*a*b*c+27*a*a*d)/(27*a**3)
  h=(-p-3*cbrt(r*r/4))/6
  # q^h double root at depressed u=(r/2)^(1/3)
  t=cbrt(r/2)-mp.mpf(b)/(3*a)
 elif b:
  h=mp.mpf(c*c-4*b*d)/(8*b*b);t=-mp.mpf(c)/(2*b)
 else:continue
 top([i,j],t,h,'p')
for i,j,k in itertools.combinations(range(n),3):
 q=diff(C[i],C[j]);r=diff(C[i],C[k]);H=sub(mul(q,der2(r)),mul(r,der2(q)))
 assert len(H)<=4
 if H==[0]: skipped.append((i,j,k,'zero'));continue
 for t in roots(H):
  a,b=d2(q,t),d2(r,t)
  if max(abs(a),abs(b))<mp.mpf('1e-90'):skipped.append((i,j,k,'den'));continue
  h=-val(q,t)/a if abs(a)>abs(b) else -val(r,t)/b
  res=max(abs(val(q,t)+h*a),abs(val(r,t)+h*b))
  if res>mp.mpf('1e-70')*max(1,abs(h),abs(t)**3):skipped.append((i,j,k,'res'));continue
  top([i,j,k],t,h,'t')
events.sort(key=lambda e:e[0]);recv=[{'h':mp.nstr(h,60),'delta':d,'t':mp.nstr(t,35),'labels':''.join(chr(65+x) for x in ids),'kind':k} for h,d,t,ids,k in events]
print(json.dumps({'events':recv,'skipped':skipped}))
