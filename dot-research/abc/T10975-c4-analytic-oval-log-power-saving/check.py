from fractions import Fraction as F
from itertools import permutations
import random
# First-order two-coordinate exact automatic differentiation.
class J:
    def __init__(self,x,dx=0,dy=0):
        self.x=F(x);self.dx=F(dx);self.dy=F(dy)
    @staticmethod
    def asj(x):return x if isinstance(x,J) else J(x)
    def __add__(self,b):
        b=J.asj(b);return J(self.x+b.x,self.dx+b.dx,self.dy+b.dy)
    __radd__=__add__
    def __neg__(self):return J(-self.x,-self.dx,-self.dy)
    def __sub__(self,b):return self+-J.asj(b)
    def __rsub__(self,b):return J.asj(b)+-self
    def __mul__(self,b):
        b=J.asj(b);return J(self.x*b.x,self.dx*b.x+self.x*b.dx,self.dy*b.x+self.x*b.dy)
    __rmul__=__mul__
    def __truediv__(self,b):
        b=J.asj(b);return J(self.x/b.x,(self.dx*b.x-self.x*b.dx)/(b.x*b.x),(self.dy*b.x-self.x*b.dy)/(b.x*b.x))
    def __rtruediv__(self,b):return J.asj(b)/self
    def __pow__(self,k):
        if k==0:return J(1)
        assert k>0
        return self*(self**(k-1))
def gamma(t,eps):
    C=(1-t*t)/(1+t*t);S=2*t/(1+t*t)
    return (2*C,S+eps*S**3)
def tangent(t,eps):
    # derivative in rational half-angle coordinate; scale irrelevant to s
    Cprime=-4*t/(1+t*t)**2
    Sprime=2*(1-t*t)/(1+t*t)**2
    S=2*t/(1+t*t)
    return (2*Cprime,Sprime*(1+3*eps*S*S))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return (-a[1],a[0])
def det3(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def traceip(a,b):return a[0]*b[0]+2*a[1]*b[1]+a[2]*b[2]
def Mdet(a):return a[0]*a[2]-a[1]*a[1]
# L in coordinates xx,xy,yy with unnormalized rational chords.
def coeff(p,q,eps):
    g=gamma(p,eps);gg=gamma(q,eps)
    d=(gg[0]-g[0],gg[1]-g[1]);n=rot(d)
    tp=tangent(p,eps);tq=tangent(q,eps)
    ss=dot(tp,d)/dot(tp,n)+dot(tq,d)/dot(tq,n)
    l=dot(d,d)
    L=((ss*d[0]*d[0]+2*d[0]*n[0])/l,(ss*d[0]*d[1]+d[0]*n[1]+n[0]*d[1])/l,(ss*d[1]*d[1]+2*d[1]*n[1])/l)
    return L,ss,d,n
xs=[F(i,7) for i in range(-8,9)]
diag=0;ranks=0;ellipse=0;selection=0
for eps in [F(0),F(1,20),F(1,10)]:
    for p in xs:
        # The principal residues of the two ratios in signed local chord
        # coordinate d=p'-p are opposite. T=gamma', U=gamma''.
        jj=tangent(J(p,1),eps)
        T=tuple(a.x for a in jj);U=tuple(a.dx for a in jj)
        h1=dot(T,rot(U))/2
        h2=h1+dot(U,rot(T))
        assert h1 and h2==-h1
        assert dot(T,T)/h1+dot(T,T)/h2==0
        diag+=1
    for p in xs:
        for q in xs:
            if p==q:continue
            A,S,d,n=coeff(J(p,1,0),J(q,0,1),eps)
            L=tuple(a.x for a in A);Lp=tuple(a.dx for a in A);Lq=tuple(a.dy for a in A)
            D=det3(L,Lp,Lq)
            assert Mdet(L)==-1
            # The derivative in arclength differs from this parameter by
            # nonzero speed factors; the rank zero/nonzero test is unchanged.
            if not eps:
                assert D==0
                ellipse+=1
                continue
            if not D:continue
            ranks+=1
            dd=tuple(x.x for x in d);nn=tuple(x.x for x in n)
            s=S.x;l=dot(dd,dd)
            Qbase=(nn[0]*nn[0]/l,nn[0]*nn[1]/l,nn[1]*nn[1]/l)
            V=((dd[0]**2-nn[0]**2-s*dd[0]*nn[0])/l,
               (dd[0]*dd[1]-nn[0]*nn[1]-s*(dd[0]*nn[1]+nn[0]*dd[1])/2)/l,
               (dd[1]**2-nn[1]**2-s*dd[1]*nn[1])/l)
            assert Qbase[0]+Qbase[2]==1 and V[0]+V[2]==0
            assert traceip(Qbase,L)==0 and traceip(V,L)==0
            # Exact projected determinant numerator for all affine line choices.
            # Cross product trick: in 3D coordinate vectors, q1,q2 are
            # orthogonal in the trace inner product, not standard dot; direct
            # determinant of the restricted linear forms is enough.
            num=traceip(V,Lp)*traceip(Qbase,Lq)-traceip(V,Lq)*traceip(Qbase,Lp)
            assert num!=0
            zeta=min(F(1,10),abs(D))
            a=zeta*zeta/(100*(1+s*s))
            hits=0
            for j in range(5,16):
                t=a*(1+F(j,20))
                QQ=tuple(x+t*y for x,y in zip(Qbase,V))
                assert traceip(QQ,L)==0 and QQ[0]+QQ[2]==1 and Mdet(QQ)>=a/2
                FP=traceip(QQ,Lp);FQ=traceip(QQ,Lq)
                if FP and FQ:
                    assert traceip(V,Lp)*FQ-traceip(V,Lq)*FP==num
                    hits+=1
                selection+=1
            assert hits>=9
# Exact exponent ledger in M: n~M^(5/6), h=M^-1.
n=F(5,6);h=F(-1)
assert 2*n+h==F(2,3)
assert 6*n+4*h==1
assert 7*n+5*h==F(5,6)
assert 3*(n+h)==F(-1,2)
# Components of factorial edge configuration; classify repeated two-vertex
# singleton components against shared-edge restriction and overlapping
# distinct edges.  All exact finite controls (not asymptotic simulation).
rng=random.Random(19278)
cl=0;rep=0;big=0;dis=0
for _ in range(120):
    G=tuple((a,b+4) for a in range(4) for b in range(4) if rng.randrange(3)==0)
    H=tuple((a,b+4) for a in range(4) for b in range(4) if rng.randrange(3)==0)
    if len(G)<2 or len(H)<2:continue
    for g in permutations(G,2):
        for hh in permutations(H,2):
            edges=g+hh;vs=set(v for e in edges for v in e)
            groups=[]
            while vs:
                x=vs.pop();s={x}
                while True:
                    old=len(s)
                    for u,v in edges:
                        if u in s or v in s:s.update((u,v))
                    if len(s)==old:break
                vs-=s;groups.append(s)
            C=len(groups);V=sum(map(len,groups))
            assert V>=2*C
            if any(len(s)>=3 for s in groups):
                assert F(C)-F(V,2)<=-F(1,2)
                big+=1
            elif len(set(edges))<4:
                assert set(g)&set(hh) and set(G)&set(H)
                rep+=1
            else:
                assert len(groups)==4 and V==8
                dis+=1
            cl+=1
print("MATCH",diag,ranks,ellipse,selection,cl,rep,big,dis)
