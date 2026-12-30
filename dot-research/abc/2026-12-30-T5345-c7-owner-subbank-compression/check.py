from fractions import Fraction as Q
import json

def add(a,b):
    return [x+y for x,y in zip(a+[Q(0)]*(max(len(a),len(b))-len(a)),b+[Q(0)]*(max(len(a),len(b))-len(b)))]
def scale(a,b): return [x*b for x in a]
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
def sub(a,b): return add(a,scale(b,-1))
def val(a,t):
    r=Q(0)
    for x in reversed(a): r=r*t+x
    return r
def der(a): return [i*a[i] for i in range(1,len(a))]
def cubic(a): return mul(mul(a,a),a)
F1=sub(mul([Q(1),Q(1)],[Q(1),Q(1)]),scale(cubic([Q(1),Q(1)]),Q(3,4)))
F2=add(mul([Q(-1),Q(1)],[Q(-1),Q(1)]),scale(cubic([Q(-1),Q(1)]),Q(3,4)))
assert sub(F1,F2)==[0,Q(-1,2),0,Q(-3,2)]

def hermite(a,b):
    L=b-a; u=[-a/L,1/L]; u2=mul(u,u); u3=mul(u2,u)
    h00=add(add(scale(u3,2),scale(u2,-3)),[Q(1)])
    h10=add(add(u3,scale(u2,-2)),u)
    h01=add(scale(u3,-2),scale(u2,3))
    h11=sub(u3,u2)
    return add(add(scale(h00,val(F1,a)),scale(h10,L*val(der(F1),a))),
               add(scale(h01,val(F2,b)),scale(h11,L*val(der(F2),b))))
def factor_double(p,t):
    A=p[3]; B=p[2]+2*t*A
    assert mul(mul([-t,Q(1)],[-t,Q(1)]),[B,A])==p
    return A,B

for n in (1,2,3,8,16,32,64):
    step=Q(1,10000*(n+1)); radius=step/4
    rows=[]; margin=[]; factors=0
    for j in range(1,n+1):
        a=-1+j*step; b=1+j*step; g=hermite(a,b)
        p=sub(g,F1); q=sub(g,F2)
        A,B=factor_double(p,a); C,D=factor_double(q,b)
        assert A>0 and -B/A>0 and C<0 and -D/C<0
        factors+=2
        for t,f in ((a,p),(b,q)):
            for x in (t-radius,t+radius,Q(0)):
                m=-val(f,x); assert m>0; margin.append(m)
        rows.append((a,b,g))
    delta=min(margin)/2; bank=[F1,F2]+[add(g,[delta]) for a,b,g in rows]
    samples=[]
    for i in (0,1):
        win=[row[i] for row in rows]
        samples.append((win[0]-2*radius,i))
        for j,c in enumerate(win):
            samples.append((c,j+2))
            samples.append((c+2*radius,i))
    comparisons=0
    for t,i in samples:
        vals=[val(p,t) for p in bank]
        for j,v in enumerate(vals):
            if i!=j:
                assert vals[i]>v
                comparisons+=1
    print(json.dumps(dict(donors=n,owner_only=2,full_owner_runs=2+2*n,double_factors=factors,
                          endpoint_origin_margins=len(margin),strict_samples=len(samples),
                          strict_comparisons=comparisons,delta=str(delta)),sort_keys=True))
