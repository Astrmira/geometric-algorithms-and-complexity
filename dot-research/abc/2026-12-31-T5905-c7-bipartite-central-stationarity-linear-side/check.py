import sympy as s,itertools,json,math
from fractions import Fraction as F
t,r,A,B,V,D,R,c,a=s.symbols('t r A B V D R c a',real=True)
y=t-r
H=A*y**3+B*y**2+V*y+D
expr=s.expand(y*(s.diff(H,t)+R)-3*H)
assert s.expand(expr-(-B*y*y+(R-2*V)*y-3*D))==0
# Differential elimination and its exact coefficient normal relation.
Q,G,Qx,Gx,dt,dp,dg=s.symbols('Q G Qx Gx dt dp dg')
assert s.expand(Qx*(dg+Gx*dt)-Gx*(dp+Qx*dt)-(Qx*dg-Gx*dp))==0
q=a*y**3+c*y/2
assert s.expand(s.diff(q,t)+c-3*(a*y*y+c/2))==0
print(json.dumps(dict(plane_elimination=s.factor(expr).__str__(),normal_elimination=True),sort_keys=True))

def grid(n,m,tau):
    P=[(F(i),F(b,3),-F(i)**3) for i in range(n) for b in range(-m,m+1)]
    Q=[(F(j),F(b,5),-F(j)**3) for j in range(n+1,2*n+2) for b in range(-m,m+1)]
    def make(a,b,v):return (F(1)-a*tau**3+b*tau*tau-v*tau,3*a*tau*tau-2*b*tau+v,-3*a*tau+b,a,F(5)-v)
    P=[make(*p) for p in P];Q=[make(*p) for p in Q]
    pairs=0
    for p,q in itertools.product(P,Q):
        d=tuple(a-b for a,b in zip(p,q))
        z=d[3];bb=d[2]+3*z*tau;vv=d[1]+2*d[2]*tau+3*z*tau*tau
        assert z!=0 and z*vv<0 and d[4]==-vv
        assert d[:4]==(-z*tau**3+bb*tau*tau-vv*tau,3*z*tau*tau-2*bb*tau+vv,-3*z*tau+bb,z)
        assert bb*bb-4*z*vv>0
        assert sum(d[k]*tau**k for k in range(4))==0
        assert sum(k*d[k]*tau**(k-1) for k in range(1,4))+d[4]==0
        pairs+=1
    return dict(P=len(P),Q=len(Q),cross_pairs=pairs,tau=str(tau))
for n,m,tau in [(2,1,F(0)),(4,2,F(2,3)),(6,3,F(-5,7)),(9,4,F(5))]:
    print(json.dumps(grid(n,m,tau),sort_keys=True))
# Concrete arbitrary one-sided envelope preservation under common cubic addition.
x=s.symbols('x')
p=s.expand((x-1)*(x-2)*(x-3));q=s.expand((x-4)*(x-5)*(x-6))
base=[s.Poly(0,x),s.Poly(-p,x),s.Poly(-p-q,x)]
samples=[F(0),F(3,2),F(5,2),F(7,2),F(9,2),F(11,2),F(7)]
word='ABABCBC'
for i,z in enumerate(samples):
    vals=[b.eval(z) for b in base];w=ord(word[i])-65
    assert vals.count(vals[w])==1 and vals[w]==min(vals)
unit=s.Poly(x*(x-1)*(x+1),x); eps=F(1,4)
brackets=[(F(r)-eps,F(r)+eps) for r in [-1,0,1]]
K=1
for b in base:
    for l,r in brackets:
        for z in [l,r]:
            K=max(K,math.floor(abs(F(b.eval(z))/F(unit.eval(z))))+1)
aug=[b+K*unit for b in base]
minmargin=None;isolation=[]
for b in aug:
    assert b.nth(3)>0
    for l,r in brackets:
        assert b.eval(l)*b.eval(r)<0
    roots=b.intervals(eps=s.Rational(1,10**16))
    assert len(roots)==3 and all(m==1 for _,m in roots)
    for (l,r),((a,c),m) in zip(brackets,roots):
        assert l<=F(a)<=F(c)<=r
    # The exact algebraic rate is -b'(root_index_1), not an approximate number.
    alpha=s.CRootOf(b.as_expr(),1)
    rate=-b.diff().eval(alpha)
    assert b.diff().eval(alpha)+rate==0
    isolation.append(dict(middle_interval=[str(roots[1][0][0]),str(roots[1][0][1])],rate_definition=str(rate)))
for i,z in enumerate(samples):
    vals=[b.eval(z) for b in aug];w=ord(word[i])-65
    assert vals.count(vals[w])==1 and vals[w]==min(vals)
    v=min(vals[j]-vals[w] for j in range(3) if j!=w)
    minmargin=v if minmargin is None else min(minmargin,v)
print(json.dumps(dict(one_sided_base_labels=3,other_labels=1,word=word,K=K,exact_middle_rate_definitions=isolation,strict_sample_margin=str(minmargin)),sort_keys=True))
