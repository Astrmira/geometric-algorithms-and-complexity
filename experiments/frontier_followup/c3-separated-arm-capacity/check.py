from fractions import Fraction as F
from random import Random
from math import floor
rng=Random(20261214)
D=F(1,16);e=(D/100)**2; sigma=e/100
m=8
s=[F(1,16)*(j+1)for j in range(m)]
x=[F(10)**(-12*j)for j in range(m)]
def v(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
centers=list(map(v,s))
samples=[[(a*F(p,4),v(t+F(j,10**10)))for p in range(4,9)for j in range(-2,3)]for a,t in zip(x,s)]
assert 2*F(1,10**12)<sigma
tests=[]
Z=F(1)
for j in range(m):tests.extend([(x[j]*k,U,t,W)for k in (F(-3),F(1,2),F(1),F(4))
                           for U,t,W in ((x[j]**2,s[j],x[j]**2),(F(0),0,F(0)),(1,s[j],F(-1)))])
for j in range(180):
 k=rng.randrange(m)
 tests.append((rng.randint(-100,100)*x[k]/20,F(10)**-rng.randrange(0,150),
               F(rng.randrange(-16,16),16),F(rng.randrange(-20,20),8)*F(10)**-rng.randrange(0,150)))
best=[0,0,0,0]
count=0
for u,U,t,K in tests:
 if K>u*u+(U/2)**2: continue
 tel=v(t); W=abs(K)+U
 exc=[];full=[];actual=0
 for j,a in enumerate(x):
  f=lambda z:z*z-2*u*z
  g=lambda b:K-U*dot(tel,b)
  vals=[f(z)+g(b)for z,b in samples[j]]
  if any(z<0 for z in vals)and any(z>=0 for z in vals):actual+=1
  badg=(W>0 and abs(g(centers[j]))<=e*W)
  small=2*a<=abs(u)/2 and u!=0
  large=a>=4*abs(u)
  fm,fx=sorted((abs(f(a)),abs(f(2*a))))
  horiz=(not small and not large)or (W>0 and fm<=W and fx>=e*W/2)
  if badg or horiz:exc.append(j)
  elif all(z<0 for z in vals):full.append(j)
  else:assert all(z>=0 for z in vals)
 assert len(exc)<=5
 assert actual<=len(exc)
 runs=sum(q==0 or full[q-1]+1!=v for q,v in enumerate(full))
 assert runs<=11
 best=[max(a,b)for a,b in zip(best,(len(exc),actual,runs,len(full)))]
 count+=1
print('physical balls',count,'row/ball tests',count*m*25)
print('max exception bands, truly partial arms, complete-run count, complete arms:',*best)

