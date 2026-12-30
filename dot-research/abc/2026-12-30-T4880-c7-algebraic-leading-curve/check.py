import sympy as sp
from fractions import Fraction as F
import json,collections
t,x,E,X,Y=sp.symbols('t x E X Y')
def pick_relation(R,subs,vars):
    fac=sp.factor_list(sp.Poly(R,*vars,domain=sp.QQ))[1]
    found=[]
    for f,m in fac:
        z=f.as_expr()
        if sp.cancel(z.subs(subs,simultaneous=True))==0:found.append(f.monic())
    assert len(found)==1,(R,found)
    return found[0]
def plane(A,B,C):
    H=B+C
    R=sp.resultant(A-x,H-E,t)
    P=pick_relation(R,{x:A,E:H},(x,E))
    bad=sp.expand(sp.Poly(P,E).LC()*sp.resultant(P.as_expr(),sp.diff(P.as_expr(),E),E))
    assert bad!=0
    return P,bad
def curve(A,B,C,t0):
    a=A.subs(t,t0);b=B.subs(t,t0);c=C.subs(t,t0)
    u=A-a;v=B-b;w=C-c
    G=sp.cancel(sp.Rational(2,3)*v*v/(u*u)-2*w/u)
    R=sp.resultant(u-X,3*X*X*Y-2*v*v+6*X*w,t)
    F=pick_relation(R,{X:u,Y:G},(X,Y))
    D=max(sp.Poly(A,t).degree(),sp.Poly(B,t).degree(),sp.Poly(C,t).degree())
    assert F.total_degree()<=5*D
    reflected=F==sp.Poly(F.as_expr().subs(X,-X),X,Y,domain=sp.QQ).monic()
    if not F.as_expr().has(X):assert reflected
    for k in (2,-2,3,-3):
        same=F==sp.Poly(F.as_expr().subs(X,k*X),X,Y,domain=sp.QQ).monic()
        if same:assert not F.as_expr().has(X)
    return F,reflected,G
def main():
    # Last pair are explicit B,C reconstructions from (A,E).
    fam=[('sqrt_and_cube',t*t,t,t**3,E/(1+x),x*E/(1+x)),
         ('same_B_other_C',t*t,t*t,t**3,x,E-x),
         ('double_cover',t*t,t**4,t**6,x*x,x**3),
         ('node',t*t,t*(t*t-1),t*t,E-x,x),
         ('cubic_A',t**3+t,t*t,t,((x+E)/(E+2))**2,(x+E)/(E+2)),
         ('special_even',t*t,t**4,sp.Rational(4,9)*t**6-2*t*t,x*x,sp.Rational(4,9)*x**3-2*x),
         ('odd_owner',t,t*t,sp.Rational(2,5)*t**3,x*x,sp.Rational(2,5)*x**3)]
    stats=collections.Counter();out=[]
    for name,A,B,C,brec,crec in fam:
        H=B+C
        assert sp.cancel(brec.subs({x:A,E:H},simultaneous=True)-B)==0
        assert sp.cancel(crec.subs({x:A,E:H},simultaneous=True)-C)==0
        P,bad=plane(A,B,C)
        D=max(sp.Poly(A,t).degree(),sp.Poly(B,t).degree(),sp.Poly(C,t).degree())
        assert P.total_degree()<=2*D and sp.Poly(bad,x).degree()<=8*D*D+2*D
        DA=lambda q:sp.cancel(sp.diff(q,t)/sp.diff(A,t))
        g1=sp.cancel(sp.Rational(2,3)*DA(B)*DA(DA(B))-DA(DA(C)))
        g3=sp.cancel(-DA(DA(B))*DA(DA(DA(B)))/18)
        one=[]
        for t0 in map(sp.Rational,(-3,-2,-1,0,1,2,3)):
            a=A.subs(t,t0)
            badA=bad.subs(x,a)==0 or sp.diff(A,t).subs(t,t0)==0
            # All our A=t^2 or t^3+t or t; critical values checked also
            # at the non-owner roots by resultant.
            crit=sp.resultant(A-x,sp.diff(A,t),t)
            badA=badA or crit.subs(x,a)==0
            F,ref,G=curve(A,B,C,t0)
            if not badA and ref:
                assert g1.subs(t,t0)==0
                if g1==0:assert g3.subs(t,t0)==0
            if name=='node' and t0 in (1,-1):assert badA
            if name in ('sqrt_and_cube','same_B_other_C','double_cover','node','special_even') and not badA:
                # At t'=-t0, finite norm germ iff all coefficient coordinates
                # agree, provided A' != 0. Direct exact pole check.
                tt=-t0;num,den=sp.fraction(sp.cancel(G))
                pole=den.subs(t,tt)==0
                same=B.subs(t,tt)==B.subs(t,t0) and C.subs(t,tt)==C.subs(t,t0)
                assert pole== (not same)
                stats['other_preimage_pole_checks']+=1
            one.append(dict(t=str(t0),A=str(a),bad=bool(badA),norm_degree=int(F.total_degree()),reflection=bool(ref),norm_polynomial=str(F.as_expr())))
            stats['owner_norm_images']+=1;stats['good_owners']+=int(not badA);stats['reflection_images']+=int(ref)
        out.append(dict(name=name,plane=str(P.as_expr()),bad_A_polynomial=str(bad),first_odd=str(g1),third_when_first_identity=str(g3) if g1==0 else None,owners=one))
    print(json.dumps(dict(summary=dict(stats),families=out),separators=(',',':')),flush=True)
if __name__=='__main__':main()
