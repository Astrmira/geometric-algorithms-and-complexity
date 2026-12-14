import sympy as S
import json

x=S.symbols('x',real=True);I=S.I
def pair(q):
    q=S.expand(q)
    return [S.re(q),S.im(q)]
def degvec(q,d): return [S.expand(q).coeff(x,t) for t in range(d+1)]
def common(s):
    D=(1+x*x)**s
    ks=list(range(s%2,s+1,2));n=len(ks)
    if n==1:weights=[S.Integer(1)]
    else:
        t=S.Rational(1,2*n);norm=(n-1)*t*t
        weights=[2*t/(1+norm)]*(n-1)+[(1-norm)/(1+norm)]
    w=[wg*z for k,wg in zip(ks,weights) for z in pair((1+I*x)**k*(1+x*x)**((s-k)//2)) if z!=0]
    H=[z for j in range(1,s+1) for z in pair((1+I*x)**(2*j)*(1+x*x)**(s-j))]
    assert S.expand(sum(z*z for z in w)-D)==0
    assert S.expand(sum(z*z for z in H)-s*D*D)==0
    return D,w,H
def panel(c,s):
    d=(c+2)*s+c+1;D,w,H=common(s);k=s+1;tau=S.Rational(1,8)
    u=[x**(j*k) for j in range(1,c)];F=1+sum(z*z for z in u)
    nu=[2-F]+[2*z for z in u]
    assert S.expand(sum(z*z for z in nu)-F*F)==0
    degrees=list(range(c*k))+list(range(S.degree(F,x),S.degree(F,x)+2*s+1))
    assert len(set(degrees))==d
    if c==2: assert sorted(degrees)==list(range(d))
    polys=[sum((i+j+2)*x**i for i in range(s+1)) for j in range(c)]
    IW=S.Matrix([degvec(v,s) for v in w]).T.inv()
    IH=S.Matrix([degvec(v,2*s) for v in [D]+H]).T.inv()
    level=IH*S.Matrix(degvec(sum(z*z for z in polys)-tau*tau,2*s))
    center=[-v/2 for v in level[1:]]
    for p in polys:center.extend(IW*S.Matrix(degvec(p,s)))
    R2=sum(a*a for a in center)-(level[0]-s)
    assert R2>0
    C=[]
    for x0 in range(11,11+d):
        den=D.subs(x,x0);ff=F.subs(x,x0)
        tauz=[tau*v.subs(x,x0)/ff for v in nu]
        yy=[v.subs(x,x0) for v in polys]
        for shift in ([0]*c,[0]*(c-1)+[1],[(-1)**j*(j+1) for j in range(c)]):
            Y=[a+b+z for a,b,z in zip(yy,tauz,shift)]
            P=[z.subs(x,x0)/den for z in H]+[a*v.subs(x,x0)/den for a in Y for v in w]
            score=sum((a-b)**2 for a,b in zip(P,center))-R2
            assert score==(sum((a-b)**2 for a,b in zip(Y,yy))-tau*tau)/den
            if not any(shift):assert score==0;C.append([1,*P])
            else:assert score>0
    assert S.Matrix(C).rank()==d
    num=s*s+(d-1)
    Dnew=(d-1)*(S.Rational(d,s)-1)+S.Rational(c*(s+1),2)
    return dict(c=c,s=s,d=d,rank=d,checks=3*d,D_multi=str(Dnew))
print(json.dumps([panel(c,s) for c,s in [(2,1),(2,2),(2,3),(3,1),(3,2),(4,1)]],sort_keys=True))
