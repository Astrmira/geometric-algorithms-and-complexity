#!/usr/bin/env python3
"""Exact rational separator-gluing realization for cubic weak words."""
from fractions import Fraction as F
import random,json,hashlib,collections
def add(a,b):
 n=max(len(a),len(b));return [(a[j] if j<len(a) else 0)+(b[j] if j<len(b) else 0) for j in range(n)]
def mul(a,b):
 c=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def scale(a,s):return [x*s for x in a]
def compose(a,r,s):
 q=[F(0)]
 for c in reversed(a):q=add(mul(q,[r,s]),[c])
 while len(q)>1 and q[-1]==0:q.pop()
 return q
def val(p,t):
 y=F(0)
 for c in reversed(p):y=y*t+c
 return y
def hermite(a,b,v0,d0,v1,d1):
 L=b-a
 q=[v0,L*d0,3*v1-3*v0-2*L*d0-L*d1,2*v0-2*v1+L*d0+L*d1]
 return compose(q,-a/L,1/L)
def curvature(p,g):
 return (p[2] if len(p)>2 else 0)+(3*p[3]*g if len(p)>3 else 0)
def local_quartic(a,b):
 p=mul(mul([-a,F(1)],[-a,F(1)]),mul([-b,F(1)],[-b,F(1)]));p[4]-=1
 assert p[4]==0
 return p[:4]
def ds(w,n=3):
 if any(a==b for a,b in zip(w,w[1:])):return False
 A=sorted(set(w))
 for i,a in enumerate(A):
  for b in A[:i]:
   last=None;r=0
   for c in w:
    if c in (a,b) and c!=last:last=c;r+=1
   if r>n+1:return False
 return True

# Independent extension builder; actual local anchor transformation below.
def anchorside(c,j,regions):
 other=[z for z in regions[c] if z!=j]
 assert len(other)==1
 return -1 if other[0]<j else 1
def core_realize(regs,local,cores):
 k=len(regs)-1;H=F(0);T=F(k+1)
 macro=[H]+[F(2*j+1,2) for j in range(1,k)]+[T]
 occ=collections.defaultdict(list)
 for j,reg in enumerate(regs):
  for i,c in enumerate(reg):occ[c].append((j,i))
 region={c:sorted({j for j,i in li}) for c,li in occ.items()}
 shared={c for c,r in region.items() if len(r)>1};exclusive=set(occ)-shared
 for c in shared:assert len(region[c])==2 and (region[c][0]==0 or region[c][1]==k)
 W=[c for j,w in enumerate(regs) for c in w+([-1] if j<k else [])];assert ds(W)
 S=[];localbank=[];relative={}
 for j,w in enumerate(regs):
  co=cores.get(j)
  if co is not None:assert co in shared and co in w
  for c in shared&set(w):
   if c!=co:assert w.count(c)==1
  if local[j] is None:
   assert co is None
   lo,hi=(F(-2),F(-1)) if j==0 else (F(1),F(2)) if j==k else (F(-1),F(1))
   t=[lo+(hi-lo)*F(i+1,len(w)+1) for i in range(len(w))]
   L={}
   for c in set(w)-shared:
    ts=[t[i] for jj,i in occ[c]];assert len(ts)<=2
    L[c]=local_quartic(ts[0],ts[-1])
  else:t,L=local[j]
  assert len(t)==len(w) and all(a<b for a,b in zip(t,t[1:]))
  assert set(L)==(set(w)-shared)|({co} if co is not None else set())
  if j==0:assert all(-2<=s<=-1 for s in t)
  elif j==k:assert all(1<=s<=2 for s in t)
  else:assert all(-1<=s<=1 for s in t)
  for i,c in enumerate(w):
   if c in L:assert all(val(L[c],t[i])<val(p,t[i]) for d,p in L.items() if c!=d)
  for c in set(w)-shared:
   p=L[c] if co is None else add(L[c],scale(L[co],-1))
   if co is not None:assert len(p)==4 and p[3]*anchorside(co,j,region)>0
   relative[c]=p
  S.append(t);localbank.append(L)
 base={};go=collections.defaultdict(list)
 for c in shared:
  a,b=region[c];G=macro[a];J=macro[b]
  if a==0 and b==k:P=scale(mul([-H,F(1)],[T,F(-1)]),1/(T-H))
  elif a==0:P=scale(mul([-H,F(1)],mul([-J,F(1)],[-J,F(1)])),1/(H-J)**2)
  else:P=scale(mul([T,F(-1)],mul([-G,F(1)],[-G,F(1)])),1/(T-G)**2)
  base[c]=P
  for j in [a,b]:go[j].append((c,curvature(P,macro[j])))
 Q=[];MG=[];PB=[];curv_controls=0
 for j,G in enumerate(macro):
  arr=[q for c,q in go[j]];co=cores.get(j)
  if co is not None:
   q=curvature(base[co],G)
   assert all(v>q for c,v in go[j] if c!=co);curv_controls+=len(arr)-1
  elif j in [0,k]:q=min(arr)-1 if arr else F(0)
  else:
   assert all(v>0 for v in arr);q=min(arr)/2 if arr else F(1)
  if j not in [0,k]:assert q>0
  Q.append(q);MG.append(4*abs(q)+2)
  if co is not None:P=base[co]
  elif j==0:P=compose([F(0),F(1),q,1+q*q],-G,F(1))
  elif j==k:P=compose([F(0),F(-1),q,-1-q*q],-G,F(1))
  else:P=compose([F(0),F(0),q],-G,F(1))
  PB.append(P)
  for c in set(regs[j])-shared:base[c]=P
 sites=macro+[F(j) for j in range(1,k+1)];kap=F(1);escape=0
 for c in exclusive:
  j=region[c][0];G=macro[j];p=relative[c];cub=p[3] if len(p)>3 else 0
  for t in sites:
   if t==G:continue
   v=val(base[c],t);e=cub*(t-G)**3
   if v==0:
    assert j in cores and t==macro[[r for r in region[cores[j]] if r!=j][0]] and e>0;escape+=1
   else:
    assert v>0
    if e:kap=min(kap,v/(4*abs(e)))
 kap/=2
 correction={}
 for c in shared:
  data=[]
  for j in region[c]:
   G=macro[j];co=cores.get(j)
   if c==co:data.append((G,-MG[j],F(0)))
   else:
    [i]=[i for jj,i in occ[c] if jj==j];s=S[j][i];gamma=curvature(base[c],G)-Q[j];assert gamma>0
    gap=min([gamma*(s-v)**2 for z,v in enumerate(S[j]) if z!=i] or [F(2)])
    tau=min(F(1),gap/2);data.append((G,-MG[j]+gamma*s*s-tau,-2*gamma*s))
  correction[c]=data
 delta=F(1,16);attempts=0
 while True:
  P={-1:[F(0)]}
  for c in shared:
   (a,v0,d0),(b,v1,d1)=correction[c];P[c]=add(base[c],hermite(a,b,delta**2*v0,delta*d0,delta**2*v1,delta*d1))
  for c in exclusive:
   j=region[c][0];G=macro[j];co=cores.get(j)
   L=compose(relative[c],-G/delta,1/delta)
   B=P[co] if co is not None else add(base[c],[-MG[j]*delta**2])
   P[c]=add(B,scale(L,kap*delta**3))
  tests=[]
  for j,w in enumerate(regs):
   tests += [(macro[j]+delta*s,c) for s,c in zip(S[j],w)]
   if j<k:tests.append((F(j+1),-1))
  assert all(a[0]<b[0] for a,b in zip(tests,tests[1:]))
  ok=True;checks=0
  for t,c in tests:
   v=val(P[c],t)
   for d,p in P.items():
    if d!=c:
     if val(p,t)<=v:ok=False;break
     checks+=1
   if not ok:break
  if ok:break
  attempts+=1;delta/=2;assert attempts<300
 bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for p in P.values() for v in p)
 return dict(N=len(P),separator_occurrences=k,core_regions=len(cores),shared=len(shared),samples=len(tests),strict_signs=checks,escape_signs=escape,curvature_controls=curv_controls,halvings=attempts,coeff_bits=bits)
def transform_anchor(P,tests,co,side,lo,hi):
 # First/last strict core sample is auxiliary; send it to opposite infinity.
 u0,c=tests[0] if side<0 else tests[-1];assert c==co
 act=tests[1:] if side<0 else tests[:-1]
 Z=[-1/(t-u0) if side<0 else 1/(u0-t) for t,c in act]
 # both expressions equal -1/(t-u0), positive on right anchor
 assert all(a<b for a,b in zip(Z,Z[1:]))
 PP={}
 for i,p in P.items():
  q=compose(p,u0,F(-1))
  q=q+[F(0)]*(4-len(q));q=q[::-1]
  if side<0:q=scale(q,-1)
  PP[i]=q
 if len(Z)==1:raise ValueError('need 2 samples')
 a,b=Z[0],Z[-1]
 PP={i:compose(p,a-(b-a)*lo/(hi-lo),(b-a)/(hi-lo)) for i,p in PP.items()}
 TS=[lo+(hi-lo)*(z-a)/(b-a) for z in Z]
 for (u,i),t in zip(act,TS):assert all(val(PP[i],t)<val(p,t) for j,p in PP.items() if j!=i)
 return [i for u,i in act],[TS,PP]
def local_core_star(co,side,j,k,m,nextc,paired=False):
 # Build a star of core runs at odd times, one or two exclusive labels per
 # intervening well. For paired gap use a local quartic-support ABAB bank
 # embedded with a broad common negative well and tiny cubic perturbation.
 # Base local core score zero; actual anchor is an extreme strict core sample.
 P={co:[F(0)]};tests=[(F(0),co)]
 for z in range(1,m+1):
  c=nextc;nextc+=1;g=F(3*z);r=F(1,2)
  B=[g*g-r*r,-2*g,F(1)]
  if not paired:
   P[c]=B;tests.append((g,c))
  else:
   d=nextc;nextc+=1;delta=F(1,1000*(m+1));kap=F(1,10**5*(m+1)**4)
   ss=[F(-3,4),F(-1,4),F(1,4),F(3,4)]
   P[c]=add(B,scale(compose(local_quartic(ss[0],ss[2]),-g/delta,1/delta),kap*delta**3))
   P[d]=add(B,scale(compose(local_quartic(ss[1],ss[3]),-g/delta,1/delta),kap*delta**3))
   tests.extend((g+delta*s,x) for s,x in zip(ss,[c,d,c,d]))
  tests.append((g+1,co))
 for t,c in tests:assert all(val(P[c],t)<val(p,t) for d,p in P.items() if d!=c)
 lo,hi=(F(-7,4),F(-5,4)) if j==0 else (F(5,4),F(7,4)) if j==k else (F(-1,2),F(1,2))
 W,L=transform_anchor(P,tests,co,side,lo,hi)
 return W,L,nextc
def stock(k,m,two,paired):
 regs=[[] for _ in range(k+1)];loc=[None]*(k+1);cores={0:0,1:0};c=1
 if two:cores[k-1]=1;cores[k]=1;c=2
 for j,co in cores.items():
  partner=[z for z,b in cores.items() if b==co and z!=j][0];side=1 if partner>j else -1
  # head partner interior right; first-gap core partner head left;
  # last-gap core partner tail right; tail partner interior left.
  regs[j],loc[j],c=local_core_star(co,side,j,k,m,c,paired)
 for j in range(1,k):
  if j in cores:continue
  regs[j]=[c,c+1,c,c+1];c+=2
 def insert(j,c):
  if loc[j] is None:regs[j].insert(1,c)
  else:
   ts=loc[j][0];ts.insert(1,(ts[0]+ts[1])/2);regs[j].insert(1,c)
 # singleton head-tail label qualifies both core curvature minima
 for _ in range(2):
  insert(0,c);insert(k,c);c+=1
 # other interior shared head/tail singletons positioned outside core interior
 for j in range(2,k):
  if j in cores:continue
  insert(0,c);insert(j,c);c+=1
  if two:insert(j,c);insert(k,c);c+=1
 return regs,loc,cores
if __name__=='__main__':
 H=hashlib.sha256();tot=collections.Counter();banks=0
 for k,m in [(2,3),(3,4),(4,5),(6,6),(8,7)]:
  for two in [False,True]:
   if k==2 and two:continue
   for paired in [False,True]:
    d=core_realize(*stock(k,m,two,paired));d.update(k=k,m=m,two=two,paired=paired)
    s=json.dumps(d);H.update(s.encode());print(s);banks+=1
    for f in ['samples','strict_signs','escape_signs','curvature_controls']:tot[f]+=d[f]
 print(json.dumps(dict(banks=banks,**tot,sha256=H.hexdigest())))
