from fractions import Fraction as F
from itertools import combinations,product
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def rot(v):return -v[1],v[0]
def sc(k,v):return k*v[0],k*v[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def bil(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def serve(Q,a,b,P):
    c=sub(b,a);z=rot(c);den=dot(c,c)
    cc,cz,zz=bil(Q,c,c),bil(Q,c,z),bil(Q,z,z)
    lo=[];hi=[]
    for w in P:
        if w in (a,b):continue
        d=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(d,c),dot(d,z);assert Y
        D=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return not lo or not hi or max(hi)<min(lo)
banks=0;shapes=0;first=0;second=0;cross=0;pairs=0
for den in (70,100,160):
    P=[circle(F(i,den)) for i in range(-6,7)]
    R=[sc(F(101,100),rot(x)) for x in P]
    # Bulk guarded nonadjacent pairs have sums of circle angles inside
    # horizontal doubled-axis positive-real sector vs its reflection.
    E=list((i,j) for i,j in combinations(range(1,len(P)-1),2) if j-i>=2)
    pairs+=2*len(E)
    def mul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
    assert all(mul(a,b)[0]>0 for a,b in product(P,repeat=2))
    U=[rot(x) for x in P]
    assert all(mul(a,b)[0]<0 for a,b in product(U,repeat=2))
    for t in [F(i,18) for i in range(-12,13)]:
        a=F(1);b=t
        for iso in (F(1,100000),F(1,7),F(5)):
            Q=(a*a+iso,a*b,b*b+iso)
            for rotQ in (Q,(Q[2],-Q[1],Q[0])):
                n1=sum(serve(rotQ,P[i],P[j],P) for i,j in E)
                n2=sum(serve(rotQ,R[i],R[j],R) for i,j in E)
                assert not(n1 and n2)
                first+=n1;second+=n2;cross+=int(bool(n1 and n2));shapes+=1
    banks+=1
print("MATCH",banks,pairs,shapes,first,second,cross)
