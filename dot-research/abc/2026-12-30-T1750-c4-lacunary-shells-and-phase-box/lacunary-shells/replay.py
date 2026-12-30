from fractions import Fraction as F
import random,math
rng=random.Random(418)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def mul(a,z):return tuple(z*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def uvec(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def hemi(D):
 reps={}
 for i,v in enumerate(D):
    u=(-v[1],v[0])
    for a in (-1,1):
       g=mul(u,a)
       for b in (-1,1):
          h=mul(v,b)
          step=min([F(1)]+[abs(dot(g,w))/(2*abs(dot(h,w))) for j,w in enumerate(D) if j!=i and dot(h,w)])
          z=add(g,mul(h,step));assert all(dot(z,w) for w in D)
          mask=sum((dot(z,w)<0)<<j for j,w in enumerate(D));reps[mask]=z
 return reps
def components(order,H):
 b=[bool((H>>i)&1) for i in order]
 if all(b):return 1
 return sum(b[i] and not b[i-1] for i in range(len(b)))
s=F(1,10**7);lam=s*s
tests=diagexact=rotapprox=interior=bound=two=exdiff=0
for stock in range(12):
 sizes=[3+stock%4,8,4,6+stock%3,5];n=sum(sizes)
 T=rng.sample(range(1,100),n);signs=[rng.choice([-1,1]) for _ in T]
 D=[mul(uvec(F(t,120)),sg) for t,sg in zip(T,signs)]
 assert all(dot(v,v)==1 and all(v) for v in D)
 assert all(det(D[i],D[j]) for i in range(n) for j in range(i+1,n))
 lev=[];orders=[];off=0
 for j,q in enumerate(sizes,1):
    L=list(range(off,off+q));off+=q;lev += [j]*q
    orders.append(sorted(L,key=lambda i:(signs[i]<0,T[i])))
 rho=[lam**j for j in lev];S=hemi(D)
 for it in range(100):
    eps=F(1,10**rng.choice([0,4,20,70]))
    h=uvec(F(rng.randrange(-70,71),100))
    w=(-h[1],h[0])
    a=rng.randrange(1,len(sizes)+1);b=rng.randrange(a,len(sizes)+1)
    g=rng.choice(list(S.values()));B=mul(g,lam**a*F(rng.randrange(1,40),5));C=lam**b*lam**a*F(rng.randrange(0,8),100)
    # If necessary lower C to guarantee positive ellipse radius under both Q shapes.
    if dot(B,B)/4<=C:C=F(0)
    for typ in (0,1):
       u=(F(1),F(0)) if typ==0 else h;v=(-u[1],u[0])
       q=[dot(u,w0)**2+eps*dot(v,w0)**2 for w0 in D]
       p=[C+rho[i]*dot(B,D[i])+rho[i]*rho[i]*q[i] for i in range(n)]
       H=sum((v<0)<<i for i,v in enumerate(p));tests+=1
       for order in orders:
          c=components(order,H);assert c<=2;bound+=1;two+=c==2
       E=0 if typ==0 else 1<<min(range(n),key=lambda i:abs(dot(u,D[i])))
       H0=H&~E
       if not H0:continue
       A=min(lev[i] for i in range(n) if H0>>i&1);Z=max(lev[i] for i in range(n) if H0>>i&1)
       I=sum((A<lev[i]<Z)<<i for i in range(n));J=I&~E
       if not I:continue
       target=H&J;assert any((mask&J)==target for mask in S)
       best=min(((mask&I)^(H&I)).bit_count() for mask in S)
       assert best<=int(bool(E));interior+=1
       if typ==0:diagexact+=1
       else:rotapprox+=1;exdiff+=bool(best)
print('actual positive ellipse powers',tests,'shell arc controls',bound,'two-block shell cases',two,'nonempty interiors',interior,'fixed-axis exact',diagexact,'rotated <=1',rotapprox,'actual discrepancy cases',exdiff)
