import sympy as S
import json

x,y=S.symbols('x y',real=True);I=S.I
def pair(q):
    q=S.expand(q)
    return [S.re(q),S.im(q)]
def degvec(z,d):return [S.expand(z).coeff(x,t) for t in range(d+1)]
rows=[]
for s in range(1,6):
    d=3*s+2;D=(1+x*x)**s
    ks=list(range(s%2,s+1,2));n=len(ks)
    w=[]
    if n==1:weights=[S.Integer(1)]
    else:
        t=S.Rational(1,2*n);norm=(n-1)*t*t
        weights=[2*t/(1+norm)]*(n-1)+[(1-norm)/(1+norm)]
    for k,wg in zip(ks,weights):
        w.extend([wg*p for p in pair((1+I*x)**k*(1+x*x)**((s-k)//2)) if p!=0])
    assert len(w)==s+1 and S.expand(sum(v*v for v in w)-D)==0
    assert S.Matrix([degvec(v,s) for v in w]).rank()==s+1
    h=[p for j in range(1,s+1) for p in pair((1+I*x)**(2*j)*(1+x*x)**(s-j))]
    assert S.expand(sum(v*v for v in h)-s*D*D)==0
    polygons=[D]+h
    assert S.Matrix([degvec(v,2*s) for v in polygons]).rank()==2*s+1
    q=d+4; tau=S.Rational(1,q**3)
    p=sum((j+2)*x**j for j in range(s+1))
    slope=S.Matrix([degvec(v,s) for v in w]).T.inv()*S.Matrix(degvec(p,s))
    level=S.Matrix([degvec(v,2*s) for v in polygons]).T.inv()*S.Matrix(degvec(p*p-tau*tau*x,2*s))
    center=[-a/2 for a in level[1:]]+list(slope)
    constant=level[0]-s
    R2=sum(c*c for c in center)-constant
    assert R2>0
    Z=[]
    for z in range(1,q+1):
        X=z*z; Di=D.subs(x,X)
        Hi=[v.subs(x,X)/Di for v in h]
        Y0=p.subs(x,X)+tau*z
        for shift in [-2,-1,0,1,2]:
            Y=Y0+shift;P=Hi+[Y*v.subs(x,X)/Di for v in w]
            score=sum((a-b)**2 for a,b in zip(P,center))-R2
            expected=((Y-p.subs(x,X))**2-tau*tau*X)/Di
            assert score==expected and (score==0 if shift==0 else score>0)
            if shift==0 and z<=d: Z.append([1,*P])
    assert S.Matrix(Z).rank()==d
    b=2*s+1;Dnew=(d-1)*(S.Rational(d,s)-1)+s+1
    Enew=2*(d-1)*(S.Rational(d,s)-1)
    assert 1+s+1+b==d+1
    rows.append(dict(s=s,d=d,contact_rank=d,b=b,checks=q*5,D_rat=str(Dnew),E_rat=str(Enew)))
assert rows[2]['D_rat']=='92/3'
print(json.dumps(rows,sort_keys=True))
