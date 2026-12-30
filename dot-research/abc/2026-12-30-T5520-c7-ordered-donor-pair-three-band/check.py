from fractions import Fraction as Q
from math import comb
import json
def add(p,q):
    return [(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))]
def scale(p,x):return [a*x for a in p]
def sub(p,q):return add(p,scale(q,-1))
def ev(p,t):
    z=Q(0)
    for a in p[::-1]:z=z*t+a
    return z
def der(p):return [i*p[i] for i in range(1,len(p))]
def bern(p,a,b):
    P=[sum(p[k]*comb(k,j)*a**(k-j) for k in range(j,len(p)))*(b-a)**j for j in range(len(p))]
    P=P+[Q(0)]*(4-len(P))
    return [sum(P[j]*Q(comb(i,j),comb(3,j)) for j in range(i+1)) for i in range(4)]
for n in (1,2,4,8,16,32,64):
    step=Q(1,10*(n+1));r=step/4;h=r/4;l=2*h;beta=Q(1)
    # old A is 0, old B is above it; new B is below A
    P=[[Q(0)],[beta,l]];d=[Q(0),Q(-2)];marks=[]
    for j in range(n):
        x=(j+1)*step
        P.append([x*x-r*r,-2*x,Q(1)])
        d.append(d[1]+beta+l*x+h*h)
        marks.append((x-r,x+r,j+2))
    R=[add(p,[v]) for p,v in zip(P,d)]
    Bchecks=ends=ordered=0
    for a,b,i in marks:
        for bank,u,v,j in ((P,a,b,0),(R,a+h,b+h,1)):
            for k,p in enumerate(bank):
                if k==i:continue
                z=bern(sub(p,bank[i]),u,v)
                assert min(z)>=0 and max(z)>0
                Bchecks+=4
            for t,sgn in ((u,1),(v,-1)):
                assert ev(bank[j],t)==ev(bank[i],t)
                assert sgn*ev(der(sub(bank[j],bank[i])),t)>0
                for k,p in enumerate(bank):
                    if k not in (i,j):
                        assert ev(p,t)>ev(bank[i],t);ends+=1
        s=sub(P[1],P[0])
        assert ev(s,a+h)<d[i]-d[1]<ev(s,b)
        ordered+=2
    for (a,b,i),(A,B,I) in zip(marks,marks[1:]):
        assert b+h<A and d[i]<d[I];ordered+=2
    print(json.dumps(dict(stock="quadratic-guard",owners=n,marks=n,bernstein=Bchecks,endpoint_outsiders=ends,ordered_inequalities=ordered),sort_keys=True))
f=[Q(0),Q(-1),Q(0),Q(1)]
# Work on three fixed compact intervals where f is strictly monotone and
# contains all desired levels. Rational bisection isolates each strict sample.
bands=[(Q(-11,10),Q(-9,10),1),(Q(-1,4),Q(1,4),-1),(Q(9,10),Q(11,10),1)]
def bisect(y,a,b,sgn):
    assert sgn*(ev(f,a)-y)<0<sgn*(ev(f,b)-y)
    for _ in range(100):
        c=(a+b)/2
        z=sgn*(ev(f,c)-y)
        if z==0:return c,c
        if z<0:a=c
        else:b=c
    return a,b
for n in (2,3,8,16,32):
    step=Q(1,100*n);e=step/8;x=[j*step for j in range(1,n+1)]
    P=[add(scale(f,u),[u*u]) for u in x];R=[add(p,[-e*u]) for p,u in zip(P,x)]
    cc=sw=0;orders=[]
    for a,b,sgn in bands:
        D=bern(scale(der(f),sgn),a,b)
        assert min(D)>0
        seq=[]
        for i,u in enumerate(x):
            U,V=bisect(-2*u,a,b,sgn);t=(U+V)/2
            vals=[ev(p,t) for p in P]
            assert all(vals[i]<v for j,v in enumerate(vals) if i!=j)
            cc+=n-1;seq.append((t,i))
        orders.append([i for t,i in sorted(seq)])
        for i in range(n-1):
            level=-x[i]-x[i+1]
            u,v=bisect(level,a,b,sgn);U,V=bisect(level+e,a,b,sgn)
            assert (v<U) if sgn>0 else (V<u)
            for y,bank in ((level,P),(level+e,R)):
                # exact p_i(t) values at f(t)=y; the two adjacent labels tie
                vals=[u*y+u*u-(e*u if bank is R else 0) for u in x]
                assert vals[i]==vals[i+1]
                assert all(vals[i]<v for j,v in enumerate(vals) if j not in (i,i+1))
                cc+=n-2
            sw+=1
    assert orders[0]==orders[2]==orders[1][::-1]
    print(json.dumps(dict(stock="cubic-three-band",owners=n,strict_comparisons=cc,adjacent_transition_direction_brackets=sw,first_order=orders[0],middle_order=orders[1]),sort_keys=True))
