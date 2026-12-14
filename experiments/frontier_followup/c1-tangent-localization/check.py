"""Exact generic finite controls; no floating-point approximations."""
from fractions import Fraction as F
from itertools import combinations
def mul(x,y):
    a,b=x;c,d=y
    return a*c-b*d,a*d+b*c
def det(x,y):
    return x[0]*y[1]-x[1]*y[0]
tri=triples=gaps=0
for d in range(2,10):
    for K in (1,1000):
        D=K*8**d;b=4096*D**2
        # T_0 has been canceled from all positions in the transverse plane.
        Z=[(1,0)]
        for i in range(1,d+1):
            h=K*8**i
            if i>1:
                z=(F(h*h//64-1,h*h//64+1),F(h//4,h*h//64+1))
                Z=[v for p in Z for v in (p,mul(p,z))]
            if i<d:
                continue
            E=Z[-1]
            for j in range(1,d):
                for v in Z[::2**(d-j)][1:-1]:
                    a=det(v,E)*b**(2*j)/E[1];c=v[1]*b**(2*j)/E[1]
                    assert a>1 and c>0 and a+c<b**(2*d)
                    tri+=1
        X=[sum((u>>j&1)*b**j for j in range(d)) for u in range(0,2**min(d,7),4)]
        for x,y,z in combinations(X,3):
            p,q=y-x,z-y
            assert max(p,q)*2>=b*min(p,q)
            for p,q in [(p,q),(q,p)]:
                for a in [0,b**d]:
                    u,v=p*(2*a+p),q*(2*a+2*p+q)
                    assert max(u,v)>16*D**2*min(u,v)
                    triples+=1
        cols=[]
        for i in range(1,d):
            for u in range(0,2**d,2**(i+1)):
                x=sum((u>>j&1)*b**j for j in range(d))+F(b**i,16)*(1-F(1,4*(K*8**i)**2))
                cols.append((x,F(b**(2*i),512*D*b**d)))
        cols.sort()
        for (x,r),(y,s) in zip(cols,cols[1:]):
            assert y-x>r+s
            gaps+=1
print('strict interior transverse projections',tri)
print('squared gap controls',triples)
print('axial separation controls',gaps)
