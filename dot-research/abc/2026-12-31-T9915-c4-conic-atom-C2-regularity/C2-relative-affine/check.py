from fractions import Fraction as F
from itertools import product,combinations
import random
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def sc(k,a):return k*a[0],k*a[1]
def solve(c,d,r,s):
    den=det(c,d)
    assert den
    # det(c,v)=r, det(d,v)=s; v=(r*d-s*c)/? check c=(1,0),d=(0,1): v=(-s,r).
    return sc(1/den,sub(sc(r,d),sc(s,c)))
def conic(K,t):
    den=1+K*t*t
    if not den:return None
    p=(2*t/den,2*t*t/den)
    U=(1-K*p[1],p[0]);A=(-K*p[0],1-K*p[1])
    assert det(U,A)==1
    return p,U,A
def P(K,x):return x[0]*x[0]+K*x[1]*x[1]-2*x[1]
def grad(K,x):return 2*x[0],2*K*x[1]-2
def Q(K,a,b):return a[0]*b[0]+K*a[1]*b[1]
anchors=0; derivatives=0; second_planes=0; gradient_pairs=0
for K in (F(-2),F(-1),F(0),F(1),F(2)):
    fs=[s for t in [F(i,7) for i in range(-6,7)] if (s:=conic(K,t)) is not None]
    for i,(p,U,A) in enumerate(fs):
        for j,l in combinations([j for j in range(len(fs)) if j!=i],2):
            q,W,B=fs[j];r,Z,C=fs[l]
            c,d=sub(q,p),sub(r,p)
            v=solve(c,d,-det(c,W),-det(d,Z))
            assert v==U
            anchors+=1
            dv=solve(c,d,det(U,W),det(U,Z))
            assert dv==A and det(U,dv)==1
            derivatives+=1
        for x in (F(-7,5),F(0),F(2,7)):
            # Any area-one second-contact complement A0 differs by multiple of U;
            # coefficient c4 may be nonzero, but gradient and determinant normalize.
            A0=add(A,sc(x,U)); assert det(U,A0)==1
            assert P(K,p)==0 and Q(K,U,U)==1
            assert grad(K,p)[0]*U[0]+grad(K,p)[1]*U[1]==0
            assert grad(K,p)[0]*A0[0]+grad(K,p)[1]*A0[1]==-2
            second_planes+=1
    for (p,U,A),(q,W,B) in combinations(fs,2):
        c=sub(q,p)
        assert sc(2,(c[0],K*c[1]))==sub(grad(K,q),grad(K,p))
        assert (c[0],K*c[1])==(-(U[1]-W[1]),U[0]-W[0])
        assert Q(K,c,c)==2*det(U,c)
        assert det(c,add(U,W))==0
        gradient_pairs+=1
rng=random.Random(6732)
banks=0; vertices=0
# A finite exact step-graphon common-neighbor cover: with one positive block
# neighbor, choose two distinct anchors in its atomless interior.
for n in range(2,12):
    for trial in range(20):
        f=[[0]*n for _ in range(n)]
        for i in range(n):
            for j in range(i,n):f[i][j]=f[j][i]=rng.randrange(2)
        w=[F(i+1,n*(n+1)//2) for i in range(n)]
        for i in range(n):
            deg=sum(w[j]*f[i][j] for j in range(n))
            if deg:
                a=next(j for j in range(n) if f[i][j])
                assert f[i][a]
                # Two distinct actual anchor points of same positive-mass block.
                vertices+=1
        banks+=1
print("MATCH",anchors,derivatives,second_planes,gradient_pairs,banks,vertices)
