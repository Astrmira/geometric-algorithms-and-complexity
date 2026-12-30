
from fractions import Fraction as F
from math import lcm
from itertools import product
import sympy as sy
T=sy.symbols('t')
Q=sy.Poly(T*T+1,T,domain=sy.QQ)
def sf(z):return F(int(z.p),int(z.q))
def ev(P,t):return sf(P.eval(sy.Rational(t.numerator,t.denominator)))
def pol(z):return sy.Poly(z,T,domain=sy.QQ)
def sgn(x):return (x>0)-(x<0)
def power_interval(x,r,B=72):
    assert x>=0 and r>=0
    if r.denominator==1:
        return (x**r.numerator,)*2
    m,n=r.numerator,r.denominator
    N=x.numerator**m << (B*n)
    D=x.denominator**m
    # integer nth root of the scaled rational, with a proved bracket.
    hi=1<<max(1,(N.bit_length()-D.bit_length()+n)//n+2)
    while hi**n*D<=N:hi*=2
    lo=0
    while hi-lo>1:
        mid=(lo+hi)//2
        if mid**n*D<=N:lo=mid
        else:hi=mid
    assert lo**n*D<=N<hi**n*D
    return F(lo,1<<B),F(lo if lo**n*D==N else hi,1<<B)
def mul_interval(c,xy):
    a,b=xy
    return (c*a,c*b) if c>=0 else (c*b,c*a)
def score_sign(A,B,p,q):
    x,y=power_interval(A,p),power_interval(B,q)
    lo=x[0]+y[0]-1;hi=x[1]+y[1]-1
    if hi<0:return -1
    if lo>0:return 1
    assert lo==hi==0,(A,B,p,q,lo,hi)
    return 0
def runs(seq):
    return 0 if not any(seq) else max(1,sum(b and not a for a,b in zip(seq[-1:]+seq[:-1],seq)))
def symroot_count(P):
    # exact Sturm count; zero polynomial separately
    return None if not P else int(P.count_roots(-sy.oo,sy.oo))
def make(a,b,cx,cy,s,sh=F(0)):
    # rational unit rotation; optional shear of affine coordinates
    C=(1-s*s)/(1+s*s);S=2*s/(1+s*s)
    U0,U1,U2=C/a,S/a,(-C*cx-S*cy)/a
    V0,V1,V2=-S/b,C/b,(S*cx-C*cy)/b
    V0+=sh*U0;V1+=sh*U1;V2+=sh*U2
    P=pol(U0*(1-T*T)+2*U1*T+U2*(1+T*T))
    R=pol(V0*(1-T*T)+2*V1*T+V2*(1+T*T))
    return (P,R,(U0,U1,U2,V0,V1,V2))
banks=[
 (F(1),F(1),F(0),F(0),F(0)),
 (F(9,10),F(9,10),F(0),F(0),F(0)),
 (F(6,5),F(6,5),F(0),F(0),F(0)),
 (F(1),F(1),F(0),F(0),F(2,5)),
 (F(32),F(1,50),F(1,3),F(-2,9),F(2,3)),
 (F(9,10),F(1,25),F(2,5),F(1,8),F(2,7)),
 (F(4,5),F(3,5),F(-1,5),F(1,3),F(0)),
 (F(3,2),F(4,5),F(1,8),F(-1,7),F(1,9)),
 (F(2,5),F(1,9),F(19,20),F(0),F(-1,3)),
 (F(12,5),F(1,5),F(-1),F(1,9),F(3,7)),
 (F(5,4),F(7,8),F(1,7),F(-1,11),F(1,4),F(1,3)),
 (F(9,8),F(3,4),F(-1,6),F(1,13),F(-3,5),F(-2,9)),
]
exponents=[(F(x),F(x)) for x in [1,F(5,4), F(3,2),2,3,4,8,64]]
exponents += [(F(3,2),F(7,4)),(F(2),F(5,3)),(F(3),F(4)),(F(1),F(64))]
grid=sorted(set([F(i,13) for i in range(-65,66)]+[F(i,64) for i in range(-12,13)]+[F(-16),F(16),F(-64),F(64)]))
param_cases=coordinate=incidence=derivatives=opposites=Hchecks=Sturm=identities=ties=0
max_open=max_closed=0
for bi,bank in enumerate(banks):
    P,R,coef=make(*bank)
    DP=P.diff()*Q-P*Q.diff();DR=R.diff()*Q-R*Q.diff()
    assert all(v and v.degree()<=2 for v in [P,R,DP,DR])
    for p,q in exponents:
        param_cases+=1
        # Construct exact numerator of log derivative. Avoid division by
        # symbolic expressions so degree/root checks remain independent.
        den=P*R*DP*DR
        N= (p-1)*P.diff()*R*DP*DR -(q-1)*R.diff()*P*DP*DR + DP.diff()*P*R*DR-DR.diff()*P*R*DP
        if p!=q:
            N=N*Q+(q-p)*Q.diff()*den;den*=Q
        deg=7 if p==q else 9
        assert not N or N.degree()<=deg
        if N:
            assert symroot_count(N)<=deg;Sturm+=1
        else:identities+=1
        signs=[]
        for t in grid+[None]:
            U0,U1,U2,V0,V1,V2=coef
            if t is None:
                u,v=-1,0
                ax=U0*u+U2;by=V0*u+V2
            else:
                u,v=(1-t*t)/(1+t*t),2*t/(1+t*t)
                ax=U0*u+U1*v+U2;by=V0*u+V1*v+V2
                assert ax==ev(P,t)/(1+t*t) and by==ev(R,t)/(1+t*t)
                coordinate+=2
            A,B=abs(ax),abs(by)
            sign=score_sign(A,B,p,q);signs.append(sign);incidence+=1;ties+=(sign==0)
            if t is None:continue
            vals=[ev(v,t) for v in (P,R,DP,DR)]
            if not all(vals):continue
            pv,rv,dp,dr=vals
            dA=sgn(pv)*dp/(1+t*t)**2; dB=sgn(rv)*dr/(1+t*t)**2
            # direct independently certified derivative interval
            z=mul_interval(p*dA,power_interval(A,p-1))
            w=mul_interval(q*dB,power_interval(B,q-1))
            lo=z[0]+w[0];hi=z[1]+w[1]
            if dA*dB>0:pred=sgn(dA)
            else:
                M=lcm(p.denominator,q.denominator)
                compare=sgn((p/q)**M*A**int(M*(p-1))-(-dB/dA)**M*B**int(M*(q-1)))
                pred=sgn(dA)*compare;opposites+=1
            if pred<0:assert hi<0
            elif pred>0:assert lo>0
            else:
                # The algebraic equality proves exact zero; interval
                # arithmetic must enclose it, even if roots irrational.
                assert lo<=0<=hi
            derivatives+=1
            exact=(p-1)*ev(P.diff(),t)/pv-(q-1)*ev(R.diff(),t)/rv+ev(DP.diff(),t)/dp-ev(DR.diff(),t)/dr+(q-p)*ev(Q.diff(),t)/(1+t*t)
            assert ev(N,t)/ev(den,t)==exact;Hchecks+=1
        r0,r1=runs([s<0 for s in signs]),runs([s<=0 for s in signs])
        assert max(r0,r1)<= (43 if p==q else 45)
        max_open=max(max_open,r0);max_closed=max(max_closed,r1)
        if bi==0 and p==q==2:
            assert r0==0 and r1==1 and all(s==0 for s in signs)
        if bi==0 and p==q==1:
            assert r0==0 and r1==4 and sum(s==0 for s in signs)==4
        if bi==1 and p==q==4:assert r0==r1==4
        if bi==2 and p==q==1:assert r0==r1==4
print("actual affine bodies",len(banks),"exponent pairs",param_cases,"coordinate identities",coordinate)
print("exact rational/algebraic scores",incidence,"boundary ties",ties,"max strict/closed runs",max_open,max_closed)
print("certified derivative signs",derivatives,"opposite-sign log comparisons",opposites,"exact H identities",Hchecks)
print("Sturm global H root counts",Sturm,"identically zero H",identities)
# Infinity rectangle: axis equality remains four isolated excluded directions.
xy=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in grid]+[(-1,0)]
assert runs([max(abs(x),abs(y))<=1 for x,y in xy])==1
assert runs([max(abs(x),abs(y))<1 for x,y in xy])==4
# Uniform cyclic interval hitting on arbitrary bit traces (not a claim
# that all such traces physically occur). Exhaustive n<=13, all k.
controls=0
for n in range(1,14):
  for bits in product((False,True),repeat=n):
    J=runs(list(bits))
    if not J:continue
    k=sum(bits)
    L=(k+J-1)//J
    H=set(range(0,n,L))
    assert len(H)<=(J*n+k-1)//k
    assert any(bits[i] for i in H)
    controls+=1
print("cyclic interval exact hitting controls",controls)
print("PASS explicit all-real-power circle component cap")
