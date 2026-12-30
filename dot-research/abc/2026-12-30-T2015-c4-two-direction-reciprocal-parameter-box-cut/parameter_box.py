"""Exact aligned two-direction reciprocal SPD parameter box."""
from fractions import Fraction as F
from itertools import combinations
from math import tan,pi,floor,ceil
import sys
sys.path.insert(0,'/tmp/c4-slope-cone-final')
from slope_cone import angle_bounds
class Empty(Exception):pass

def I(a,b=None):
    a=F(a);b=a if b is None else F(b)
    if a>b:raise Empty()
    return a,b
def add(a,b):return a[0]+b[0],a[1]+b[1]
def neg(a):return -a[1],-a[0]
def sub(a,b):return add(a,neg(b))
def mul(a,b):z=[x*y for x in a for y in b];return min(z),max(z)
def sq(a):return (F(0) if a[0]<=0<=a[1] else min(a[0]**2,a[1]**2),max(a[0]**2,a[1]**2))
def div(a,b):
    assert not b[0]<=0<=b[1]
    return mul(a,(1/b[1],1/b[0]))
def cap(*a):return I(max(x[0] for x in a),min(x[1] for x in a))

def impossible(RL,RH,boxes,rounds=4):
    RL,RH=F(RL),F(RH);assert 1<=RL<RH and len(boxes)==2 and all(len(z)==3 for z in boxes)
    X=[[I(*t) for t in z] for z in boxes];m0,p0,q0=X[0];m1,p1,q1=X[1]
    dm=sub(m1,m0)
    if dm[0]<=0<=dm[1]:return False
    # Coefficients c,a are positive and bounded by eigenvalues.
    T=I(RL+1/RL,RH+1/RH);D=I(1/RH,RH);s=(RH-1/RH)/2;B0=I(-s,s)
    try:
        C=cap(D,div(sub(p1,p0),dm));A=cap(D,div(sub(q1,q0),dm));B=B0
        for _ in range(rounds):
            A=cap(A,sub(T,C));C=cap(C,sub(T,A))
            B=cap(B,sub(p0,mul(C,m0)),sub(p1,mul(C,m1)),sub(mul(A,m0),q0),sub(mul(A,m1),q1))
            for m,p,q in X:
                if not m[0]<=0<=m[1]:
                    C=cap(C,div(sub(p,B),m));A=cap(A,div(add(q,B),m))
            # determinant exactly one and positive diagonal intervals.
            S=add(I(1),sq(B))
            A=cap(A,div(S,C));C=cap(C,div(S,A))
            if not sub(mul(A,C),sq(B))[0]<=1<=sub(mul(A,C),sq(B))[1]:return True
        return False
    except Empty:return True

def thresholds(RL,RH,boxes,grid=10**6):
    assert impossible(RL,RH,boxes)
    out=[]
    for h,z in enumerate(boxes):
        for f,(l,u) in enumerate(z):
            l,u=F(l),F(u);L=F(ceil(angle_bounds(l)[1]*grid),grid);U=F(floor(angle_bounds(u)[0]*grid),grid)
            assert 0<=L<=U<=1
            out.append((h,f,L,U))
    return out

def choose(aa,vertical,RL,RH,margins=(.025,.0125,.00625,.003125,.0015,.0005),grid=10**5):
    # aa[f][e] angles, exactly three frames.
    assert len(aa)==3
    N=len(aa[0]);valid=[i for i in range(N) if i!=vertical and all(.02<aa[f][i]<.98 for f in range(3))]
    ss={i:[tan(pi*(aa[f][i]-.5)) for f in range(3)] for i in valid}
    cand=[];ta,tb=float(F(RL)+1/F(RL)),float(F(RH)+1/F(RH))
    for i,j in combinations(valid,2):
        m,p,q=ss[i];M,P,Q=ss[j];d=M-m
        if abs(d)<.1:continue
        c=(P-p)/d;a=(Q-q)/d;b1=p-c*m;b2=a*m-q
        res=abs(a*c-b1*b1-1)+abs(b1-b2)+max(0,ta-a-c,a+c-tb,-a,-c)
        # Scaled for numerical conditioning; large slopes alone shouldn't dominate.
        score=res/(1+abs(m)+abs(M)+abs(p)+abs(P)+abs(q)+abs(Q))
        cand.append((score,i,j))
    best=None
    for _,i,j in sorted(cand,reverse=True)[:8]:
        for h in margins:
            B=[];ok=True
            for e in (i,j):
                z=[]
                for f in range(3):
                    a=aa[f][e]
                    if not 0<a-h<a+h<1:ok=False;break
                    l=F(floor(tan(pi*(a-h-.5))*grid),grid);u=F(ceil(tan(pi*(a+h-.5))*grid),grid)
                    z.append((str(l),str(u)))
                if not ok:break
                B.append(z)
            if not ok:continue
            if not impossible(RL,RH,B):continue
            try:T=thresholds(RL,RH,B)
            except AssertionError:continue
            gap=min(min(aa[f][(i,j)[k]]-float(l),float(u)-aa[f][(i,j)[k]]) for k,f,l,u in T)
            score=gap/12**.65
            if score>1e-8 and (best is None or score>best[0]):best=(score,i,j,B,T)
            break
    return best
