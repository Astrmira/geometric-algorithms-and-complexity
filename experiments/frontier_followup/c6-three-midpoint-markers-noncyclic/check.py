from fractions import Fraction as F
from itertools import combinations
def X(t):return (t,t*t,t**3)
def norm(x):return sum(a*a for a in x)
def R(r,x):return norm(x)-r[0]-sum(a*b for a,b in zip(r[1:],x))
def make(a):
    # directly reduce f modulo the root polynomial
    P=[1]
    for t in a:
        P=[u-t*v for u,v in zip([0]+P,P+[0])]
    M=max(map(abs,a))
    assert M<=F(1,512) and abs(P[2])>=M*M/64
    x=[0,0,1,0,1,0,1]
    for i in (2,1,0):
        d=x[i+4]
        for j in range(5):x[i+j]-=d*P[j]
    assert x[4:]==[0,0,0]
    assert R(x[:4],(0,1,0))*P[2]>0
    return x[:4]
def run(p):
    T=[F(1,32**(p+1-i)) for i in range(p)]
    D={1:T[0]/32,-1:-T[0]/32}
    A=[t if i%2==0 else -t/2 for i,t in enumerate(T)]
    B=[-t/2 if i%2==0 else t for i,t in enumerate(T)]
    Z=(0,1,0)
    # points are keyed by (column x, twice the field label)
    points={(0,2*i%p):X(a) for i,a in enumerate(A)}
    points.update({(2,-2*i%p):X(b) for i,b in enumerate(B)})
    points.update({(1,k%p):X(d) for k,d in D.items()})
    points[1,0]=Z
    assert len(set(points.values()))==2*p+3
    residual=[]
    for c in range(p):
        for j in range(p):
            i=c;l=(-c-2*j)%p
            a=A[i];b=B[l]
            k=(i-l+p//2)%p-p//2
            if k==0:
                t=T[i]
                r,s=[make([a,b,2*t,-v*t/10]) for v in (1,3)]
                u=R(r,Z);v=R(s,Z)
                assert u>0>v
                r=[(u*y-v*x)/(u-v) for x,y in zip(r,s)]
            elif abs(k)==1:
                if abs(i-l)==1:r=make([a,b,D[k],D[k]])
                else:r=make([a,b,D[k],a if i>l else b])
            else:r=make([a,a,b,b])
            center=tuple(z/2 for z in r[1:])
            rad=r[0]+norm(center)
            assert rad>0
            for (x,y),pt in points.items():
                v=norm([a-b for a,b in zip(pt,center)])-rad
                hit=2*(c+j*x)%p==y
                assert v==0 if hit else v>0
                residual.append((v,hit))
    delta=min(v for v,h in residual if not h)/2
    assert all((v<delta)==h for v,h in residual)
    assert 3*p>2*p+3
    print('p',p,'spheres',p*p,'physical tests',len(residual),'hits',sum(h for v,h in residual))
for p in (5,7,11,13,17,19,23):run(p)
