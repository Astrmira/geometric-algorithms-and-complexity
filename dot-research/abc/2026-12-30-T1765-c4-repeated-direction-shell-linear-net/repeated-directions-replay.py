from fractions import Fraction as F
from itertools import combinations
import random
rng=random.Random(931)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(a,z):return tuple(z*x for x in a)
def uvec(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def mask_net(V,r,k):
 B=max(1,r//4);N=set()
 for a in range(0,len(V),B):
    I=range(a,min(a+B,len(V)));D={}
    for j in I:D.setdefault(V[j],j)
    K=sorted(D);N.update(D[x] for x in set(K[:k+1]+K[-k-1:]))
 return sum(1<<j for j in N)
ct=heavy=0
for _ in range(35):
 n=13;V=[rng.randrange(6) for i in range(n)];values=sorted(set(V));ban=[set()] + [set(z) for k in (1,2) for z in combinations(values,k)]
 for r in range(2,n+1):
    N=mask_net(V,r,2)
    for a in range(n):
       for b in range(a,n):
          I=((1<<(b-a+1))-1)<<a
          for x in values:
             for E in ban:
                for sg in (-1,1):
                   H=I&sum((sg*v>=sg*x and v not in E)<<j for j,v in enumerate(V))
                   ct+=1
                   if H.bit_count()>=r:assert H&N;heavy+=1
print('ordered repeated-value excluded-color trace controls',ct,'heavy',heavy)
def arcs(order,H):
 b=[bool((H>>i)&1) for i in order]
 return 1 if all(b) else sum(b[i] and not b[i-1] for i in range(len(b)))
s=F(1,10**6);lam=s*s;physical=inside=excluded=arc=0
for stock in range(10):
 T=rng.sample(range(1,100),7);U=[uvec(F(t,120)) for t in T]
 D=[];classes=[];levels=[];orders=[]
 for j in range(1,7):
    pairs=rng.sample([(c,sg) for c in range(len(U)) for sg in (-1,1)],rng.randrange(6,13));start=len(D)
    D += [mul(U[c],sg) for c,sg in pairs];classes += [c for c,sg in pairs];levels += [j]*len(pairs)
    orders.append(sorted(range(start,len(D)),key=lambda i:(pairs[i-start][1]<0,T[classes[i]])))
 rho=[lam**j for j in levels];n=len(D)
 for it in range(100):
    eps=F(1,10**rng.choice([0,5,20,80]));u=uvec(F(rng.randrange(-99,100),100));v=(-u[1],u[0])
    q=[dot(u,w)**2+eps*dot(v,w)**2 for w in D]
    # Deliberately include g nearly orthogonal to one repeated class often.
    w=rng.choice(U);g=(-w[1],w[0]) if it%3==0 else (F(rng.randrange(-10,11)),F(rng.randrange(-10,11)))
    if not any(g):g=(F(1),F(0))
    a=rng.randrange(1,7);b=rng.randrange(a,7)
    B=mul(g,lam**a*F(rng.randrange(1,31),4));C=lam**a*lam**b*F(rng.randrange(8),100)
    if dot(B,B)/4<=C:C=F(0)
    power=[C+rho[i]*dot(B,D[i])+rho[i]**2*q[i] for i in range(n)]
    H=sum((p<0)<<i for i,p in enumerate(power));physical+=1
    for order in orders:assert arcs(order,H)<=2;arc+=1
    E={min(range(len(U)),key=lambda c:abs(dot(u,U[c]))),min(range(len(U)),key=lambda c:abs(dot(g,U[c])))}
    good=[i for i in range(n) if classes[i] not in E and (H>>i)&1]
    if not good:continue
    A=min(levels[i] for i in good);Z=max(levels[i] for i in good)
    for i in range(n):
       if A<levels[i]<Z:
          if classes[i] not in E:
             assert bool(H>>i&1)==(dot(g,D[i])<0);inside+=1
          else:excluded+=1
print('actual repeated-direction ellipse powers',physical,'exact interior nonexceptional signs',inside,'excluded interior labels',excluded,'circular arc checks',arc)
