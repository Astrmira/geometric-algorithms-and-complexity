from fractions import Fraction as F
from itertools import product,combinations
from functools import lru_cache
def pt(x,y):return F(x),F(y)
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def norm(a):return dot(a,a)
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def mul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
# The actual diamond polar of a square: support h=max(|cos|,|sin|), radial=1/h.
# H=.9, eta=.1; actual deep representatives near four diagonals and actual strict barriers along axes.
V=[pt(1,0),pt(0,1),pt(-1,0),pt(0,-1)]
def support(V,u):return max(dot(v,u) for v in V)
deep=[pt(F(3,5),F(4,5)),pt(F(-4,5),F(3,5)),pt(F(-3,5),F(-4,5)),pt(F(4,5),F(-3,5))]
H=F(9,10);eta=F(1,10);checks=0
for i,u in enumerate(deep):
 assert norm(u)==1 and support(V,u)<=(1-eta)*H
 b=V[i+1 if i<3 else 0];assert support(V,b)>H and b in V
 for q in [u,deep[(i+1)%4]]:
  assert support(V,q)>=support(V,b)*dot(b,q) and dot(b,q)<1-eta;checks+=1
# Additional genuine polar polygon with rational unit vertices, arbitrary irregular angular spacing.
VP=[unit(F(i,11)) for i in range(-9,10)]
VP += [(-v[0],-v[1]) for v in VP];VP=list(set(VP));H=F(999,1000);eta=F(1,10000)
deepstock=[u for u in [unit(F(i,101)) for i in range(-100,101)] if support(VP,u)<=(1-eta)*H]
for b in VP:
 assert support(VP,b)==1
 for u in deepstock:assert support(VP,u)>=dot(b,u) and dot(b,u)<1-eta;checks+=1
print('genuine convex polar support/deep controls',checks,'irregular polygon vertices',len(VP),'actual deep angles',len(deepstock),'PASS',flush=True)
# Actual Euler words and chord-bump code (same physical model, new positive shrink margin).
def word(d):
 mask=(1<<(d-1))-1;A=[[1,0] for _ in range(mask+1)];st=[(0,None)];out=[]
 while st:
  v,b=st[-1]
  if A[v]:
   q=A[v].pop();st.append(((2*v+q)&mask,q))
  else:
   _,b=st.pop()
   if b is not None:out.append(b)
 C=list(reversed(out));i=next(i for i in range(2**d) if all(C[(i+j)%len(C)]==0 for j in range(d)));C=C[i:]+C[:i];W=C+C[:d-1]
 assert len({tuple(W[i:i+d]) for i in range(2**d)})==2**d
 return W
physical=0;disjoint=0
for d in range(2,6):
 g=4;W=word(d);eta=F(1,10**12);width=F(24,10**6);assert width*width==576*eta
 # Actual step angle ≈ 0.00008, strictly between 3w and 4w.
 T=unit(F(1,25000));assert norm(T)==1 and norm(sub(T,pt(1,0)))>(2*width)**2
 @lru_cache(None)
 def pw(k):
  if k<0:
   a,b=pw(-k);return a,-b
  if not k:return pt(1,0)
  if k%2==0:v=pw(k//2);return mul(v,v)
  return mul(pw(k-1),T)
 pos=[i for i,b in enumerate(W) if b]
 for i,j in combinations(pos,2):assert norm(sub(pw(i),pw(j)))>(2*width)**2;disjoint+=1
 # Actual bump evaluations at all possible relative directions, cached.
 @lru_cache(None)
 def rho(k):
  u=pw(k);values=[]
  for i in pos:
   q=1-norm(sub(u,pw(i)))/(width*width)
   if q>0:values.append(q*q*q)
  assert len(values)<=1
  return 1-2*eta+4*eta*sum(values)
 P=[200*j+i for j in range(g) for i in range(d)]
 for j,s in product(range(g),range(2**d)):
  t=200*j-s
  for i,p in enumerate(P):
   v=rho(p-t);wanted=bool(W[s+i%d]) if i//d==j else False
   assert ((1-eta)*v>1 and v>1) if wanted else (v<1)
   physical+=1
 print('actual robust chord-bump word',d,'positive samples',len(pos),'eta',eta,'inner margin',(1-eta)*(1+2*eta)-1,flush=True)
print('ROBUST geometric coded strict comparisons',physical,'actual support disjoint checks',disjoint,'PASS',flush=True)
# True thin ellipse fallback: stock unit directions at rational angles, physical data radius 1-2eta.
thin=0
for N in (3,10,30):
 eta=F(1,100);r=1-2*eta;P=[unit(F(i,10*N)) for i in range(N)]
 minsin=min(abs(u[0]*v[1]-u[1]*v[0]) for u,v in combinations(P,2));assert minsin>0
 b=r*minsin/2;assert b>0
 for u in P:
  for v in P:
   p=r*r*dot(u,v)**2+r*r*(u[0]*v[1]-u[1]*v[0])**2/(b*b)
   if u==v:assert p<(1-eta)**2
   else:assert p>1
   thin+=1
 print('true thin ellipse fallback stock',N,'b',b,'all inner singleton/outer exclusion PASS',flush=True)
print('thin actual ellipse powers',thin,'PASS')
