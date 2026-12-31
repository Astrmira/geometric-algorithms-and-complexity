import sympy as s,itertools,json,math
from fractions import Fraction as F
L=s.Matrix([[2,1],[3,4],[-1,5]])
N=s.Matrix([[0,0],[1,0],[0,2]])
def join(m,z):return s.Matrix(list(m)+list(z))
def V(t,L=L):return s.eye(2).col_join(L+t*N)
def S(t,w,L=L):return s.Matrix.hstack(V(t,L),w)
def nr(t,w,z,L=L):
    A=S(t,w,L);return s.Matrix.hstack(A,z).rank()==A.rank()
def inter(ts,w,L=L):
    H=[]
    for t in ts:
        A=S(t,w,L)
        assert A.rank()==3
        H.extend([[x for x in q] for q in A.T.nullspace()])
    return s.Matrix(H).nullspace()
def independent(p,q):return s.Matrix.hstack(p,q).rank()==2
m0=s.Matrix([1,2]);v=N*m0
good=join(s.zeros(2,1),v);wg=join(m0,L*m0)
bad=join(s.zeros(2,1),s.Matrix([1,2,3]))
nbad_out=join(m0,L*m0+s.Matrix([1,0,0]))
uu=s.Matrix([0,2,1]);nbad_in=join(m0,L*m0+uu)
mm=s.Matrix([2,s.Rational(1,2)]);assert N*mm==uu
two=join(mm,L*mm+uu)
ngood=join(m0,L*m0+3*v)
purev=join(s.zeros(2,1),v)
ts=list(range(-5,6))
assert independent(good,wg) and all(nr(t,good,wg) for t in ts)
assert [t for t in ts if nr(t,nbad_in,two)]==[0,1] and independent(nbad_in,two)
assert S(3,ngood).rank()==2
assert independent(ngood,purev) and all(nr(t,ngood,purev) for t in ts if t!=3)
cases=[('pure-compatible',good,2,None),('pure-outside',bad,1,1),
       ('nonpure-outside',nbad_out,1,1),('nonpure-in-W0-independent',nbad_in,1,2),
       ('nonpure-compatible',ngood,2,None)]
for name,w,d,cap in cases:
    T=[t for t in ts if S(t,w).rank()==3]
    basis=inter(T,w);assert len(basis)==d
    checks=0;maxhit=0
    if cap is not None:
        # Each generated candidate lies in at least one translated span, not a trivial random absent vector.
        for t in T:
            for a,b,c in itertools.product([-1,0,1],repeat=3):
                z=S(t,w)*s.Matrix([a,b,c])
                if not independent(w,z):continue
                hits=sum(nr(j,w,z) for j in T)
                assert hits<=cap;checks+=1;maxhit=max(maxhit,hits)
    print(json.dumps(dict(case=name,nondegenerate_layers=len(T),common_intersection_dim=d,candidate_checks=checks,max_layer_hits=maxhit),sort_keys=True))
nc=0
for d in [-3,0,2,s.Rational(3,5)]:
    for t in ts:
        LL=L+d*N
        assert nr(t,good,wg,LL)
        if S(t,wg,LL).rank()==3:assert nr(t,wg,purev,LL)
        nc+=2
print(json.dumps(dict(translated_family_compatibility_checks=nc,two_layer_sharp_selector=True),sort_keys=True))
for M,p,q in [(10,2,3),(20,-2,3),(24,1,-7),(30,3,0)]:
    a={q*i-p*j for i in range(M) for j in range(M)}
    assert len(a)<=(abs(p)+abs(q))*(M-1)+1
    print(json.dumps(dict(M=M,suffixes=M*M,parallel_fibers=len(a),bound=(abs(p)+abs(q))*(M-1)+1),sort_keys=True))
# Rational third point determines the projective map over Q.
K=s.Matrix([[2,3],[5,8]])
qs=[s.Rational(-2),s.Rational(1,3),s.Rational(7,5)]
E=[]
for q in qs:
    z=K*s.Matrix([1,q]);E.append([z[1],q*z[1],-z[0],-q*z[0]])
A=s.Matrix(E);assert A.rank()==3
w=A.nullspace()[0];D=s.Matrix([[w[0],w[1]],[w[2],w[3]]])
assert D.det()!=0
assert all(s.det(s.Matrix.hstack(D*s.Matrix([1,q]),K*s.Matrix([1,q])))==0 for q in qs+[0])
assert s.det(s.Matrix.hstack(D[:,1],K[:,1]))==0
print(json.dumps(dict(projective_rank=A.rank(),projective_map=[str(v) for v in w]),sort_keys=True))
