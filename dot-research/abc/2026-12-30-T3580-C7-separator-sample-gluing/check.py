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
def realize(regs,local=None):
 # regs list: head, interior regions, tail; separator is label -1
 k=len(regs)-1;H=F(0);T=F(k+1)
 macro=[H]+[F(2*j+1,2) for j in range(1,k)]+[T]
 if local is None:local=[None]*len(regs)
 occurrences=collections.defaultdict(list)
 for j,reg in enumerate(regs):
  for i,c in enumerate(reg):occurrences[c].append((j,i))
 shared={c for c,li in occurrences.items() if len({j for j,i in li})>1}
 exclusive=set(occurrences)-shared
 for c in shared:
  li=occurrences[c];assert len(li)==2
  a,b=li[0][0],li[1][0];assert a==0 or b==k
  assert a!=b
 W=[c for j,w in enumerate(regs) for c in w+([-1] if j<k else [])]
 assert ds(W)
 S=[];localbank=[]
 for j,w in enumerate(regs):
  if local[j] is None:
   lo,hi=(F(-2),F(-1)) if j==0 else (F(1),F(2)) if j==k else (F(-1),F(1))
   t=[lo+(hi-lo)*F(i+1,len(w)+1) for i in range(len(w))]
   L={}
   for c in set(w)-shared:
    ts=[t[i] for jj,i in occurrences[c]]
    assert len(ts)<=2
    L[c]=local_quartic(ts[0],ts[-1])
  else:
   t,L=local[j];assert len(t)==len(w)
   assert set(L)==set(w)-shared and all(a<b for a,b in zip(t,t[1:]))
  if j==0:assert all(-2<=s<=-1 for s in t)
  elif j==k:assert all(1<=s<=2 for s in t)
  else:assert all(-1<=s<=1 for s in t)
  for i,c in enumerate(w):
   if c in L:
    assert all(val(L[c],t[i])<val(p,t[i]) for d,p in L.items() if c!=d)
  S.append(t);localbank.append(L)
 base={};go=collections.defaultdict(list)
 for c in shared:
  (a,ia),(b,ib)=occurrences[c];G=macro[a];J=macro[b]
  if a==0 and b==k:
   P=scale(mul([-H,F(1)],[T,F(-1)]),1/(T-H))
  elif a==0:
   P=scale(mul([-H,F(1)],mul([-J,F(1)],[-J,F(1)])),1/(H-J)**2)
  else:
   P=scale(mul([T,F(-1)],mul([-G,F(1)],[-G,F(1)])),1/(T-G)**2)
  base[c]=P
  for j in [a,b]:
   slope=1 if j==0 else -1 if j==k else 0
   d=[v*i for i,v in enumerate(P) if i]
   assert val(P,macro[j])==0 and val(d,macro[j])==slope
   go[j].append((c,curvature(P,macro[j])))
 Q=[];MG=[];PB=[]
 for j,G in enumerate(macro):
  arr=[q for c,q in go[j]]
  if j in [0,k]:q=min(arr)-1 if arr else F(0)
  else:
   assert all(v>0 for v in arr)
   q=min(arr)/2 if arr else F(1)
  Q.append(q);MG.append(4*abs(q)+2)
  if j==0:P=[F(0),F(1),q,1+q*q]
  elif j==k:P=[F(0),F(-1),q,-1-q*q]
  else:P=[F(0),F(0),q]
  PB.append(compose(P,-G,F(1)))
  for c in set(regs[j])-shared:base[c]=PB[-1]
 # choose tiny rational local cubic prefactor by exact off-site limiting positivity
 sites=macro+[F(j) for j in range(1,k+1)]
 kap=F(1)
 for c in exclusive:
  j=occurrences[c][0][0];G=macro[j];p=localbank[j][c]
  cub=p[3] if len(p)>3 else 0
  for t in sites:
   if t==G:continue
   v=val(base[c],t);assert v>0
   e=abs(cub*(t-G)**3)
   if e:kap=min(kap,v/(4*e))
 kap/=2
 for c in shared:
  allowed={macro[j] for j,i in occurrences[c]}
  for t in sites:
   if t not in allowed:assert val(base[c],t)>0
 # local leading singleton margins
 correction={}
 for c in shared:
  data=[]
  for j,i in occurrences[c]:
   G=macro[j];s=S[j][i];gamma=curvature(base[c],G)-Q[j]
   assert gamma>0
   gap=min([gamma*(s-v)**2 for z,v in enumerate(S[j]) if z!=i] or [F(2)])
   tau=min(F(1),gap/2);assert tau>0 and all(gamma*(s-v)**2>tau for z,v in enumerate(S[j]) if z!=i)
   data.append((G,-MG[j]+gamma*s*s-tau,-2*gamma*s))
  correction[c]=data
 delta=F(1,16);attempts=0
 while True:
  P={-1:[F(0)]}
  for c in shared:
   (a,v0,d0),(b,v1,d1)=correction[c]
   P[c]=add(base[c],hermite(a,b,delta**2*v0,delta*d0,delta**2*v1,delta*d1))
  for c in exclusive:
   j=occurrences[c][0][0];G=macro[j]
   L=compose(localbank[j][c],-G/delta,1/delta)
   P[c]=add(add(base[c],[-MG[j]*delta**2]),scale(L,kap*delta**3))
  tests=[]
  for j,w in enumerate(regs):
   tests += [(macro[j]+delta*s,c) for s,c in zip(S[j],w)]
   if j<k:tests.append((F(j+1),-1))
  assert all(a[0]<b[0] for a,b in zip(tests,tests[1:]))
  ok=True;min_gap=None;checks=0
  for t,c in tests:
   v=val(P[c],t)
   for d,p in P.items():
    if d==c:continue
    g=val(p,t)-v
    if g<=0:ok=False;break
    min_gap=g if min_gap is None else min(min_gap,g);checks+=1
   if not ok:break
  if ok:break
  attempts+=1;delta/=2
  assert attempts<300
 bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for p in P.values() for v in p)
 return dict(N=len(P),separator_occurrences=k,shared=len(shared),exclusive=len(exclusive),samples=len(tests),strict_signs=checks,halvings=attempts,coeff_bits=bits),P,tests
def randstock(rng,k,n):
 regs=[[] for _ in range(k+1)]
 c=0
 # Each interior gap nonempty, one exclusive local label
 for j in range(1,k):regs[j].append(c);c+=1
 while c<n-1:
  if rng.randrange(2)==0:
   j=rng.randrange(k+1);regs[j]+= [c]*rng.randint(1,2)
  else:
   if k==1:a,b=0,1
   else:
    typ=rng.randrange(3)
    a,b=(0,rng.randrange(1,k)) if typ==0 else (rng.randrange(1,k),k) if typ==1 else (0,k)
   regs[a].append(c);regs[b].append(c)
  c+=1
 for j,w in enumerate(regs):
  rng.shuffle(w)
  regs[j]=[x for i,x in enumerate(w) if i==0 or x!=w[i-1]]
 return regs
def starstock(k,m):
 # Each region contains an arbitrary-repeat local star separator.
 # Shared singleton positions inserted before/after selected local samples.
 regs=[];local=[];c=0
 head_tail=[]
 for j in range(k+1):
  w=[];L={};times=[]
  lo,hi=(F(-19,10),F(-11,10)) if j==0 else (F(11,10),F(19,10)) if j==k else (F(-4,5),F(4,5))
  a=c;c+=1;L[a]=[F(0)]
  step=(hi-lo)/(2*m+2);r=step/3
  for b in range(m):
   center=lo+(2*b+2)*step
   w+=[a,c];times += [center-step,center]
   L[c]=[center*center-r*r,-2*center,F(1)];c+=1
  w.append(a);times.append(hi-step/2)
  regs.append(w);local.append([times,L])
 # connect each interior to alternating head/tail, and some head-tail singletons
 for j in range(1,k):
  a,b=(0,j) if j%2 else (j,k)
  for x in [a,b]:
   w=regs[x];times=local[x][0]
   w.insert(1,c);times.insert(1,(times[0]+times[1])/2)
  c+=1
 for _ in range(3):
  for x in [0,k]:
   regs[x].insert(1,c);ts=local[x][0];ts.insert(1,(ts[0]+ts[1])/2)
  c+=1
 return regs,local
if __name__=='__main__':
 rng=random.Random(7162026);H=hashlib.sha256();tot=collections.Counter();mxh=mxb=0
 bank=0
 for k,n,reps in [(1,8,8),(2,10,10),(3,14,10),(5,20,10),(8,30,8),(12,48,6),(20,80,4),(30,120,3)]:
  for q in range(reps):
   regs=randstock(rng,k,n);d,P,T=realize(regs)
   s=json.dumps(d);H.update(s.encode());bank+=1
   for f in ['samples','strict_signs','shared','exclusive']:tot[f]+=d[f]
   mxh=max(mxh,d['halvings']);mxb=max(mxb,d['coeff_bits'])
  print(json.dumps(dict(k=k,n=n,reps=reps,last=d)))
 for k,m in [(2,3),(4,4),(8,5)]:
  regs,L=starstock(k,m);d,P,T=realize(regs,L);s=json.dumps(d);H.update(s.encode());bank+=1
  for f in ['samples','strict_signs','shared','exclusive']:tot[f]+=d[f]
  mxh=max(mxh,d['halvings']);mxb=max(mxb,d['coeff_bits']);print(json.dumps(dict(star_k=k,star_m=m,**d)))
 print(json.dumps(dict(banks=bank,**tot,max_halvings=mxh,max_coeff_bits=mxb,sha256=H.hexdigest())))
