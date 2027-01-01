from math import prod
P=4099
def trim(f):
    f=[x%P for x in f]
    while len(f)>1 and f[-1]==0:f.pop()
    return f
def add(f,g):
    a=[0]*max(len(f),len(g))
    for i,x in enumerate(f):a[i]+=x
    for i,x in enumerate(g):a[i]+=x
    return trim(a)
def scale(f,s):return trim([(x*s)%P for x in f])
def mul(f,g):
    a=[0]*(len(f)+len(g)-1)
    for i,x in enumerate(f):
      for j,y in enumerate(g):a[i+j]+=x*y
    return trim(a)
def divrem(f,g):
    f=trim(f[:]);g=trim(g);q=[0]*max(1,len(f)-len(g)+1)
    assert g!=[0];iv=pow(g[-1],-1,P)
    while f!=[0] and len(f)>=len(g):
      d=len(f)-len(g);a=f[-1]*iv%P;q[d]=a
      for i,x in enumerate(g):f[i+d]=(f[i+d]-a*x)%P
      f=trim(f)
    return trim(q),f
def monic(f):
    f=trim(f)
    return scale(f,pow(f[-1],-1,P)) if f!=[0] else f
def gcd(f,g):
    while g!=[0]:f,g=g,divrem(f,g)[1]
    return monic(f)
def sqfree(f):
    if len(f)<=1:return f
    d=trim([i*x for i,x in enumerate(f) if i])
    g=gcd(f,d)
    return monic(divrem(f,g)[0])
def res(f,g):
    f=trim(f);g=trim(g)
    if f==[0] or g==[0]:return 0
    m,n=len(f)-1,len(g)-1
    if n==0:return pow(g[0],m,P)
    r=divrem(f,g)[1]
    if r==[0]:return 0
    return ((-1 if m*n%2 else 1)*pow(g[-1],m-len(r)+1,P)*res(g,r))%P
def interp(vals):
    # Newton forward differences at 0..D
    F=[0];base=[1];vals=vals[:]
    for i in range(len(vals)):
      F=add(F,scale(base,vals[0]))
      if len(vals)==1:break
      vals=[(b-a)%P for a,b in zip(vals,vals[1:])]
      base=scale(mul(base,[-i,1]),pow(i+1,-1,P))
    return trim(F)
roots=[x for x in range(1,P) if pow(x,3,P)==1]
assert len(roots)==3
def Bstep(f):
    f=monic(f);assert f[0]
    n=len(f)-1
    a=trim([x*(-1)**i for i,x in enumerate(f)])
    for z in roots:
        b=trim([f[n-i]*pow(z,n-i,P) for i in range(n+1)])
        a=mul(a,b)
    return sqfree(a)
def PC(q,C,Cbar):
    return trim([-4*q,-4-C*q,0,(4*q+Cbar)*q**3,4*q**3])
def Cstep(f,C,Cbar):
    f=monic(f);deg=4*(len(f)-1);assert deg<P
    # monic f means resultant eval valid even q=0 lowers degree of PC.
    F=interp([res(f,PC(q,C,Cbar)) for q in range(deg+1)])
    # independent interpolation check on unused values
    def ev(z):
      a=0
      for x in F[::-1]:a=(a*z+x)%P
      return a
    for q in range(deg+1,min(P,deg+11)):assert ev(q)==res(f,PC(q,C,Cbar))
    return sqfree(F)

from itertools import product,permutations
from functools import lru_cache
from math import isqrt
assert all(P%d for d in range(2,isqrt(P)+1)) and P%3==1
shapes=[(0,0),(1,0),(2,3)]
p1=2
@lru_cache(None)
def reach(w):
    if not w:return tuple([-p1%P,1])
    f=list(reach(w[:-1]));c,cb=shapes[w[-1]]
    return tuple(Bstep(f) if (c,cb)==(0,0) else Cstep(f,c,cb))
def canon(w):
    k=max(w)+1
    bank=[]
    for perm in permutations(range(k)):
      s=tuple(perm[i] for i in w)
      for r in [s,s[::-1]]:
        bank.extend(r[i:]+r[:i] for i in range(len(r)))
    return min(bank)
W=[]
for n in [6,8,10]:
 for k in range(2,n//3+1):
  for w in product(range(k),repeat=n):
    if any(w.count(j)<3 for j in range(k)) or any(w[i]==w[(i+1)%n] for i in range(n)):continue
    if w==canon(w):W.append(w)
print("WORDS",len(W),["".join(map(str,w)) for w in W],flush=True)
good=[]
for w in W:
    n=len(w);f=reach(w[:n//2]);g=reach(w[n//2:][::-1])
    d=gcd(list(f),list(g));print("TEST","".join(map(str,w)),len(f)-1,len(g)-1,d,flush=True)
    if d==[1]:good.append(w)
print("MATCH",P,len(W),len(good),reach.cache_info(),flush=True)
