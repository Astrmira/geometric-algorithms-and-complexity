from fractions import Fraction as F
from itertools import product
from random import Random
R=Random(20261231)
def pos(t):return max(F(0),t)
def below(I,J,s):
    a,b=I;c,d=J
    return (pos(s-a-c)**2-pos(s-b-c)**2-pos(s-a-d)**2+pos(s-b-d)**2)/2
def clip(P,s,sgn):
    out=[]
    for a,b in zip(P,P[1:]+P[:1]):
        fa=sgn*(a[0]+a[1]-s);fb=sgn*(b[0]+b[1]-s)
        if fa>=0:out.append(a)
        if (fa<0<fb) or (fb<0<fa):
            t=fa/(fa-fb);out.append((a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])))
    return out
def area(I,J,K):
    a,b=I;c,d=J
    P=[(a,c),(b,c),(b,d),(a,d)]
    P=clip(P,K[0],1);P=clip(P,K[1],-1)
    if not P:return F(0)
    return abs(sum(p[0]*q[1]-p[1]*q[0] for p,q in zip(P,P[1:]+P[:1])))/2
def bank(top,h):
    # disjoint random intervals contained in equal h cells; width>=h/10.
    A=[]
    for j in range(top):
        a=R.randrange(0,7);width=R.randrange(1,11-a)
        A.append(((F(j)+F(a,10))*h,(F(j)+F(a+width,10))*h))
    return A
checks=0;edges=0;codegrees=0;banks=0
for count in (4,7,10,13):
    h=F(1,count);delta=F(1,10);eta=F(1,10)
    for v in range(30):
        A=bank(count,h);B=bank(count,h);C=[K for K in bank(2*count,h) if eta<=K[0]<K[1]<=2-eta]
        AX={};BX={};CX={}
        for i,j,k in product(range(len(A)),range(len(B)),range(len(C))):
            I,J,K=A[i],B[j],C[k]
            a=below(I,J,K[1])-below(I,J,K[0]);assert a==area(I,J,K)>=0
            checks+=1
            if not a:continue
            w=h*h*a/((I[1]-I[0])*(J[1]-J[0])*(K[1]-K[0]))
            AX[i,j]=AX.get((i,j),0)+w
            BX[i,k]=BX.get((i,k),0)+w
            CX[j,k]=CX.get((j,k),0)+w
            edges+=1
        for D in (AX,BX,CX):
            for w in D.values():
                assert 0<w<=h/delta;codegrees+=1
        banks+=1
print("MATCH",banks,checks,edges,codegrees)
