import sympy as sp
import json,collections
a,b,X,Y=sp.symbols('a b X Y')
f=b*b-a**3+a-1
def red(expr):
    num,den=sp.fraction(sp.cancel(expr))
    return sp.Poly(num,b,domain=sp.QQ.frac_field(a)).rem(sp.Poly(f,b,domain=sp.QQ.frac_field(a))).as_expr()==0
def pick(R,G,owner):
    aa,bb=owner
    fac=sp.factor_list(sp.Poly(R,X,Y,domain=sp.QQ))[1];F=[]
    for p,m in fac:
        q=p.as_expr().subs({X:a-aa,Y:G},simultaneous=True)
        if red(q):F.append(p.monic())
    assert len(F)==1
    return F[0]
def main():
    out=[];total=collections.Counter()
    for kind in ('B_multivalued','C_multivalued'):
        B=b if kind=='B_multivalued' else a
        C=a*b if kind=='B_multivalued' else b
        E=B+C
        e=sp.symbols('E')
        Fr=sp.resultant(f,e-E,b)
        bad=sp.resultant(Fr,sp.diff(Fr,e),e)*sp.Poly(Fr,e).LC()
        D=lambda z:sp.cancel(sp.diff(z,a)+sp.diff(z,b)*(3*a*a-1)/(2*b))
        g1=sp.cancel(sp.Rational(2,3)*D(B)*D(D(B))-D(D(C)))
        good=[]
        for aa,bb in [(0,1),(1,1),(3,5),(-1,1),(0,-1),(1,-1),(3,-5)]:
            assert f.subs({a:aa,b:bb})==0
            bi=B.subs({a:aa,b:bb});ci=C.subs({a:aa,b:bb})
            Z=a-aa
            G=sp.cancel(sp.Rational(2,3)*(B-bi)**2/Z**2-2*(C-ci)/Z)
            R=sp.resultant(f.subs(a,X+aa),(3*X**2*Y-2*(B-bi)**2+6*X*(C-ci)).subs(a,X+aa),b)
            H=pick(R,G,(aa,bb));assert H.total_degree()<=18
            reflected=H==sp.Poly(H.as_expr().subs(X,-X),X,Y,domain=sp.QQ).monic()
            g=g1.subs({a:aa,b:bb})
            isbad=bad.subs(a,aa)==0
            if not isbad and reflected:assert g==0
            if not isbad and g!=0:assert not reflected
            # Other preimage of the same A, exact leading norm pole:
            # if B differs, X² times G has nonzero other-branch value;
            # otherwise X times G has nonzero other-branch value.
            bo=B.subs({a:aa,b:-bb});co=C.subs({a:aa,b:-bb})
            if bo!=bi:
                lim=sp.cancel(Z**2*G).subs({a:aa,b:-bb})
                assert lim==sp.Rational(2,3)*(bo-bi)**2!=0;pole=2
            else:
                assert co!=ci
                lim=sp.cancel(Z*G).subs({a:aa,b:-bb})
                assert lim==-2*(co-ci)!=0;pole=1
            total['owner_norm_images']+=1;total['pole_checks']+=1
            total['good_projection_owners']+=int(not isbad)
            good.append(dict(A=aa,branch_b=bb,projection_bad=bool(isbad),first_odd=str(g),norm_degree=int(H.total_degree()),reflection=bool(reflected),other_branch_pole=pole,other_branch_leading=str(lim),norm_polynomial=str(H.as_expr())))
        out.append(dict(kind=kind,primitive_plane=str(Fr),projection_bad_poly=str(bad),owners=good))
    print(json.dumps(dict(summary=dict(total),families=out),separators=(',',':')),flush=True)
if __name__=='__main__':main()
