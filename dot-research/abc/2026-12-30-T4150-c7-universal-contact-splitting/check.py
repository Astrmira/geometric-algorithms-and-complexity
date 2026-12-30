import sympy as s
import json, itertools, math
from fractions import Fraction as F
x=s.symbols('x')
def operator(q,H,e,d):
 return s.Poly(sum(H.nth(d-k)*e**k*s.Rational(math.factorial(d-k),math.factorial(d))*s.diff(q.as_expr(),x,k) for k in range(d+1)),x,domain=s.QQ)
def allroots(Q):
 out=[]
 for a,b in itertools.combinations(range(len(Q)),2):
  p=Q[a]-Q[b];assert not p.is_zero
  for (l,r),m in p.intervals(eps=s.Rational(1,10**45)):out.append((l,r,a,b,m))
 out.sort()
 assert all(a[1]<b[0] for a,b in zip(out,out[1:]))
 return out
def word(Q,roots):
 t=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1];W=[]
 for u in t:
  v=[q.eval(u) for q in Q];j=max(range(len(v)),key=v.__getitem__);assert all(v[j]>w for k,w in enumerate(v) if k!=j)
  if not W or W[-1]!=j:W.append(j)
 return ''.join(chr(65+j) for j in W)
B=[s.Poly(v,x,domain=s.QQ) for v in [0,x**3,(8*x*x+11*x-10)/9]]
events=[(-2,0,2,1),(0,0,1,3),(1,1,2,2)]
for u,a,b,m in events:
 diff=B[a]-B[b];assert diff.eval(u)==0
 assert all(s.diff(diff.as_expr(),x,k).subs(x,u)==0 for k in range(m))
 assert s.diff(diff.as_expr(),x,m).subs(x,u)!=0
 assert all(B[a].eval(u)>q.eval(u) for j,q in enumerate(B) if j not in [a,b])
R0=allroots(B);assert word(B,R0)=='CAB'
H=s.Poly(x**3-x,x)
for e in [s.Rational(1,10),s.Rational(1,20),s.Rational(1,100),s.Rational(1,1024)]:
 Q=[operator(q,H,e,3) for q in B];R=allroots(Q);assert all(v[-1]==1 for v in R)
 w=word(Q,R);assert w=='CABABCB'
 windows=[]
 for u,a,b,m in events:
  A=u-2*e;Z=u+2*e;rr=[z for z in R if {z[2],z[3]}=={a,b} and A<z[0] and z[1]<Z]
  assert len(rr)==m
  assert all(z[0]>A and z[1]<Z for z in rr)
  t=[A]+[(p[1]+q[0])/2 for p,q in zip(rr,rr[1:])]+[Z]
  winners=[]
  for z in t:
   vals=[p.eval(z) for p in Q]
   k=max(range(len(vals)),key=vals.__getitem__);assert k in (a,b) and all(vals[k]>v for i,v in enumerate(vals) if i!=k)
   winners.append(chr(65+k))
  assert all(c!=d for c,d in zip(winners,winners[1:]))
  windows.append(dict(tau=u,m=m,roots=len(rr),winners=''.join(winners)))
 print(json.dumps(dict(epsilon=str(e),whole_word=w,pair_roots=len(R),cells=len(R)+1,windows=windows)))
count=0;probes=0;e=s.Rational(1,2**20);tau=s.Rational(2,7)
for d in range(2,9):
 H=s.Poly(s.prod(x-j for j in range(-(d//2),-(d//2)+d)),x)
 for m in range(1,d+1):
  q=s.Poly((x-tau)**m*(1 if d==m else 2+x-tau),x)
  p=operator(q,H,e,d)
  A=tau-(d+2)*e;Z=tau+(d+2)*e
  rr=[(l,r,mu) for (l,r),mu in p.intervals(eps=e/s.Integer(10)**30) if A<l and r<Z]
  assert len(rr)==m and all(mu==1 for l,r,mu in rr)
  # Independently test the sign pattern against the derivative of H.
  Q=H.diff((d-m)) if False else s.Poly(s.diff(H.as_expr(),x,d-m),x)
  roots=Q.intervals(eps=s.Rational(1,10**22));assert len(roots)==m and all(mu==1 for _,mu in roots)
  t=[-d-2]+[(a[0][1]+b[0][0])/2 for a,b in zip(roots,roots[1:])]+[d+2]
  for z in t:
   assert s.sign(p.eval(tau+e*z))==s.sign(Q.eval(z))
   probes+=1
  count+=1
print(json.dumps(dict(mixed_orders=count,local_probe_signs=probes,degrees=[2,8],epsilon=str(e))))
