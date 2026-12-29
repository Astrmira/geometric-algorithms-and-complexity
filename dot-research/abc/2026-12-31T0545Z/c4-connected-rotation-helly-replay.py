from fractions import Fraction as F
from math import sin,cos,tan,pi,sqrt
from itertools import product
den=10**16
def rat(x): return F(round(x*den),den)
def direction(x):
    t=rat(tan(x/2))
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def add(a,b):return(a[0]+b[0],a[1]+b[1])
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def mul(k,a):return(k*a[0],k*a[1])
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def power(a,b,c,u):
    return a*dot(c,c)+(b-a)*dot(c,u)**2
def run(m,a,b,L):
    full=L==pi
    step=L/(m if full else m-1)
    theta=[i*step for i in range(m)]
    U=[direction(t) for t in theta]
    epsilon=step/100000
    rho0=1/sqrt(float(a)+(float(b)-float(a))*cos(step/2)**2)
    # Increase the radius by a small fixed fraction of the leading deletion slack.
    delta=rho0**2*float(b-a)*sin(step)*epsilon
    rho=rat(rho0*(1+delta/40))
    P=[mul(s*rho,u) for u in U for s in (1,-1)]
    E=list(zip(U,U[1:]))
    if full:E.append((U[-1],mul(-1,U[0])))
    hchecks=0
    for u,v in E:
        bis=add(u,v)
        assert dot(bis,bis)>0
        # At the largest angular gap the closest axis is at its midpoint.
        assert rho*rho*(a+(b-a)*dot(u,bis)**2/dot(bis,bis))>1
        hchecks+=1
    checks=0
    for j in range(m):
        k=j+1 if j+1<m else (0 if full else j-1)
        tk=pi if full and k==0 and j!=0 else theta[k]
        tj=theta[j]
        # Choose angle moving toward deleted site from midpoint.
        t=(tj+tk)/2+(epsilon if tj>tk else -epsilon)
        v=direction(t)
        if not full:assert det(U[0],v)>0 and det(v,U[-1])>0
        for s in (1,-1):
            i=2*j+(0 if s==1 else 1)
            z=mul(-s*rho,U[j]); w=mul(rho,U[k])
            # Solve linear equalization proposal exactly; Q-center term also checked.
            wz=add(mul(a,w),mul((b-a)*dot(v,w),v))
            zz=add(mul(a,z),mul((b-a)*dot(v,z),v))
            h=(power(a,b,z,v)-power(a,b,w,v))/2
            D=det(wz,zz);assert D
            center=(-wz[1]*h/D,wz[0]*h/D)
            # Keep center itself rational, compact encoding.
            center=tuple(rat(float(c)) for c in center)
            for l,p in enumerate(P):
                if l==i:continue
                assert power(a,b,sub(p,center),v)<1,(m,a,b,L,j,s,l)
                checks+=1
    return hchecks,checks
total=[0,0,0]
for m,(a,b),L in product((2,3,4,5,9,16,32),((F(1,4),F(1)),(F(99,100),F(1)),(F(1,1024),F(1))),(pi,.01,.7,2)):
    h,c=run(m,a,b,L)
    total[0]+=1;total[1]+=h;total[2]+=c
print(*total)
