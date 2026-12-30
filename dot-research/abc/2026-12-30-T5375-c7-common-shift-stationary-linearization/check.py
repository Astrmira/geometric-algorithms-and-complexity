from fractions import Fraction as Q
from math import comb
import json
def add(p,q):
    n=max(len(p),len(q))
    return [(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(n)]
def scale(p,c):return [c*x for x in p]
def sub(p,q):return add(p,scale(q,-1))
def mul(p,q):
    z=[Q(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):z[i+j]+=a*b
    return z
def ev(p,x):
    z=Q(0)
    for a in p[::-1]:z=z*x+a
    return z
def der(p):return [i*p[i] for i in range(1,len(p))]
def shift(p,h):
    return [sum(p[k]*comb(k,j)*h**(k-j) for k in range(j,len(p))) for j in range(len(p))]
def factors(*roots): 
    p=[Q(1)]
    for a in roots:p=mul(p,[-a,Q(1)])
    return p
def bern(p,a,b):
    P=[x*(b-a)**j for j,x in enumerate(shift(p,a))]
    P=P+[Q(0)]*(4-len(P))
    return [sum(P[j]*Q(comb(i,j),comb(3,j)) for j in range(i+1)) for i in range(4)]
def verify(name,r,c,marks,h):
    N=len(r);r=[p+[Q(0)]*(4-len(p)) for p in r]
    g=[add(der(p),[v]) for p,v in zip(r,c)]
    P=[sub(p,scale(u,h/2)) for p,u in zip(r,g)]
    R=[add(p,scale(u,h/2)) for p,u in zip(r,g)]
    delta=[h*v+h**3*p[3]/2 for p,v in zip(r,c)]
    assert all(add(shift(p,h),[d])==z for p,d,z in zip(P,delta,R))
    tests=outs=ders=eq=0
    for a,b,i,L,U in marks:
        assert 0<h<b-a
        for x,j in ((a,L),(b,U)):
            assert ev(r[i],x)==ev(r[j],x)
            assert ev(g[i],x)==ev(g[j],x)
            eq+=2
        for bank in (P,R):
            for k in range(N):
                if k==i:continue
                B=bern(sub(bank[k],bank[i]),a,b)
                assert min(B)>=0 and max(B)>0,(name,a,b,i,k,B)
                tests+=4
            for x,j,sign in ((a,L,1),(b,U,-1)):
                assert ev(bank[j],x)==ev(bank[i],x)
                assert sign*ev(der(sub(bank[j],bank[i])),x)>0
                ders+=1
                for k in range(N):
                    if k not in (i,j):assert ev(bank[k],x)>ev(bank[i],x);outs+=1
    for x,y in zip(marks,marks[1:]):assert x[1]+h<y[0]
    print(json.dumps(dict(stock=name,labels=N,marks=len(marks),shift=str(h),stationary_equations=eq,
                          exact_coeff_identities=4*N,bernstein_coefficients=tests,
                          actual_endpoint_outsiders=outs,actual_switch_derivatives=ders),sort_keys=True))
e=Q(1,100)
r=[[Q(0)],scale(factors(-1,Q(-11,10),Q(3,5)),-1)]
r.append(sub(r[1],factors(1,Q(-3,5),Q(11,10))))
assert r[2]==[0,Q(8,25),0,-2]
c=[Q(0),Q(-4,25),Q(-8,25)];marks=[]
for x,L,i in ((Q(-1),1,0),(Q(0),2,0),(Q(1),2,1)):
    k=len(r);r.append(add(r[i],factors(x+e,x+2*e)));c.append(c[i]+e)
    marks.append((x,x+e,i,L,k))
verify("triangle-guards",r,c,marks,Q(1,1000000))
for N in (4,6,10,18,34,66):
    step=Q(1,20*N);x=[j*step for j in range(N)]
    r=[[Q(0)]]
    for j in range(1,N):r.append(sub(r[-1],factors(x[j],x[j]+2,x[j]+4)))
    c=[Q(8*j) for j in range(N)]
    marks=[]
    for t in (0,4):
        for j in range(1,N-1,2):
            marks.append((x[j]+t,x[j+1]+t,j,j-1,j+1))
    verify("outer-chain-"+str(N),r,c,marks,step/10000)
