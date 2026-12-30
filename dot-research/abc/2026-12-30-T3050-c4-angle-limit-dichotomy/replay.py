from fractions import Fraction as Q
from itertools import product
from math import gcd,isqrt

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def nearest(x):return (x+Q(1,2)).__floor__()
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def sqrtfloor(x):S=10**8;return Q(isqrt((x*S*S).__floor__()),S)

# Actual one-angle omission stocks and real row witnesses.
rows=0;true_strips=0;omitted_miss=0;near_missing_finite=0
for b in [Q(1),Q(2,3),Q(3,2)]:
    s=Q(3,2)*b
    for k in [3,7,20,100,1000]:
        t=k*b;e=(s,Q(0));f=(Q(0),t);D=s*t
        for m,l in product(range(-10,11),repeat=2):
            if gcd(abs(m),abs(l))!=1 or l==0:continue
            v=vect(e,f,m,l);v2=n2(v);assert D*D<4*b*b*v2 and v2>=t*t
            if abs(m)+abs(l)<=4:
                rr,ss=next((r,s) for r,s in product(range(-12,13),repeat=2) if m*s-l*r==1)
                w=vect(e,f,rr,ss);assert cross(v,w)==D
                for c in [(Q(1,3),Q(2,5)),(s/2,t/2),(3*s/7,4*t/9)]:
                    j=nearest(Q(cross(v,c),D));pp=mul(j,w)
                    assert cross(v,sub(pp,c))**2 < b*b*v2
                    assert Q(pp[0],s).denominator==Q(pp[1],t).denominator==1
                    true_strips+=1
            rows+=1
        # Deleted horizontal direction: true midpoint between horizontal rows.
        c=(Q(0),t/2);assert t/2>b;omitted_miss+=1
        # Even arbitrarily near horizontal rational direction, finite ellipse has vertical support below midpoint.
        a=10*b;u=unit(Q(1,100*k));h2=a*a*u[1]*u[1]+b*b*u[0]*u[0]
        assert u[1]!=0 and h2 < (t/2)**2;near_missing_finite+=1
# Explicit non-dense-palette bound, actual chord centers and row points with rational-conservative s,t.
angles={unit(Q(i,j)) for i in range(-14,15) for j in [1,3,7,13]}; angles|={(Q(1),Q(0)),(Q(0),Q(1))}
configs=0;endpoint_checks=0;actual_hits=0;chords=0
for a,b in [(Q(1),Q(1)),(Q(3),Q(1)),(Q(10),Q(1)),(Q(20),Q(3,2)),(Q(100),Q(1))]:
 for sinb in [Q(1,5),Q(1,3),Q(1,2),Q(3,5),Q(4,5),Q(1)]:
    q=sinb*sinb+(b*b/(a*a))*(1-sinb*sinb)
    s2=4*b*b/(1+q); t2=4*a*a*q/(1+q)
    for h2 in [a*a,a*a*q]:
        assert a*a*b*b/h2*(1-t2/(4*h2))==s2/4;endpoint_checks+=1
    # Rational values strictly inside the exact ideal spacing bounds.
    s=sqrtfloor(s2)*Q(999,1000);t=sqrtfloor(t2)*Q(999,1000)
    assert s>0 and t>0 and s*s<s2 and t*t<t2
    for u in angles:
        if abs(u[1])<sinb:continue
        c0,s0=u;h2=a*a*s0*s0+b*b*c0*c0
        assert a*a*q<=h2<=a*a
        A=c0*c0/(a*a)+s0*s0/(b*b); C=s0*s0/(a*a)+c0*c0/(b*b); B=c0*s0*(1/(a*a)-1/(b*b))
        assert A==h2/(a*a*b*b) and A*C-B*B==1/(a*a*b*b)
        assert a*a*b*b/h2*(1-t*t/(4*h2))>s*s/4;chords+=1
        for cc in [(Q(0),Q(0)),(s/3,t/7),(s/2,t/2),(Q(9)*s/10,Q(8)*t/9),(-s/3,2*t/3)]:
            j=nearest(cc[1]/t);dy=j*t-cc[1]
            xstar=cc[0]-B*dy/A
            i=nearest(xstar/s);p=(i*s,j*t);dx=p[0]-cc[0]
            assert abs(p[0]-xstar)<=s/2
            power=A*dx*dx+2*B*dx*dy+C*dy*dy
            assert power==A*(dx+B*dy/A)**2+dy*dy/h2 and power<1
            actual_hits+=1
    configs+=1
print('actual omitted-direction period gap controls',rows,'real strip point witnesses',true_strips,'omitted open/closed misses',omitted_miss,'near-missing finite ellipse misses',near_missing_finite)
print('real finite gap-palette lattice configurations',configs,'exact chord endpoints',endpoint_checks,'actual row chord inequalities',chords,'strict genuine ellipse powers',actual_hits,'ALL PASS')
