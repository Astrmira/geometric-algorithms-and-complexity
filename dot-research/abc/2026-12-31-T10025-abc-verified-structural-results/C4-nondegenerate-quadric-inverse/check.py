from fractions import Fraction as F
from itertools import product
import random
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sc(k,a):return tuple(k*x for x in a)
def det(A):
    a=[list(map(F,r)) for r in A];d=F(1)
    for i in range(len(a)):
        k=next((k for k in range(i,len(a)) if a[k][i]),None)
        if k is None:return F(0)
        if k!=i:a[i],a[k]=a[k],a[i];d=-d
        x=a[i][i];d*=x;a[i]=[z/x for z in a[i]]
        for k in range(i+1,len(a)):
            x=a[k][i]
            if x:a[k]=[u-x*v for u,v in zip(a[k],a[i])]
    return d
def stereog(t):
    z=dot(t,t)
    return tuple(2*x/(1+z) for x in t)+((1-z)/(1+z),)
rng=random.Random(79233)
proj=0;jacs=0;support=0
for d in range(2,8):
    for _ in range(60):
        p=stereog(tuple(F(rng.randrange(-5,6),13) for _ in range(d-1)))
        X=p+(F(1),)
        Z=stereog(tuple(F(rng.randrange(-9,10),17) for _ in range(d)))
        assert dot(Z,Z)==1
        ell=p+(F(-1),)
        ez=dot(ell,Z)
        if not ez:continue
        z0=dot(X,Z);Y=sub(X,sc(z0,Z));assert dot(Y,Z)==0
        assert dot(ell,Y)==-z0*ez
        j0=next(i for i in range(d) if p[i])
        Vs=[]
        for j in range(d):
            if j==j0:continue
            v=[F(0)]*d;v[j]=F(1);v[j0]=-p[j]/p[j0]
            assert dot(p,v)==0
            Vs.append(tuple(v)+(F(0),))
        Ps=[sub(v,sc(dot(v,Z),Z)) for v in Vs]
        Gram=[[dot(v,w) for w in Vs] for v in Vs]
        Gy=[[dot(v,w) for w in Ps+[Y]] for v in Ps+[Y]]
        assert det(Gy)==ez*ez*det(Gram)
        jacs+=1
        if dot(Y,Y)<F(1,4):
            assert z0*z0>=F(3,4) and dot(Y,Y)*dot(ell,ell)>=z0*z0*ez*ez
            support+=1
        # S=I-ZZ^T restricted to Z-perp; exact quadratic projection identity.
        assert dot(X,X)-dot(X,Z)**2==dot(Y,Y)
        proj+=1
# Local wrong-signature sphere graph: in bottom tangent frame g(u,b)=
# u1²−u2²+... + beta*b + qnn*b² (constant and tangent linear zero).
# Hessian along u1 has positive Q term and positive beta*f_vv on nearby points.
deriv=0;sig=0
for d in range(3,8):
    for beta in (F(1,5),F(1),F(3,2)):
        for qnn in (F(-1),F(0),F(2)):
            S=[[F(0) for j in range(d+1)] for i in range(d+1)]
            for i in range(d-1):S[i][i]=F(1) if i!=1 else F(-1)
            S[d-1][d-1]=qnn;S[d-1][d]=S[d][d-1]=beta/2
            assert det(S)==beta*beta/4
            sig+=1
            for _ in range(12):
                z=stereog(tuple(F(rng.randrange(-2,3),100) for _ in range(d-1)))
                u=z[:-1];root=z[-1];assert root>F(9,10)
                f=1-root
                f_v=u[0]/root
                f_vv=1/root+u[0]**2/root**3
                # Exact second derivative of g(u,f(u)) in direction u_1.
                val=2+2*qnn*f_v**2+(beta+2*qnn*f)*f_vv
                assert val>0 and val>=beta/2
                deriv+=1
print("MATCH",proj,jacs,support,sig,deriv)
