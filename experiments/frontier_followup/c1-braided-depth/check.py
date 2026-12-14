from fractions import Fraction as F
from itertools import product

# Exact repeated charts on reduced columns. Powers shrink faster than
# reachable toy dimensions, so test compositions and the asymptotic budgets
# separately. Each toy tree has two child columns per node.
def affine(b,a):return a[0]+b*a[1]
def coeff(f):return f(0),f(1)-f(0)
def poly(f):
    a,b,c=f(0),f(1),f(-1)
    return a,(b-c)/2,(b+c)/2-a
def Q(x,c):return c[0]+x*(c[1]+x*c[2])
def compose(d):
    if d==0:
        return [(F(0), (F(0),F(0))), (F(1,16),(F(0),F(0)))],[(F(0),(F(-1,32),F(1),F(0)),{0}),(F(0),(F(1,32),F(-1),F(0)),{1})]
    sites,tests=compose(d-1)
    K=1+max(abs(b) for b,_,_ in tests)
    delta=F(1,1024)
    # One synthetic phase, separated quadratic continuations. Two meridians
    # x=A+y/1024 carrying the full child family.
    raw=[]
    more=[]
    for A in [0,1]:
        for y,line in sites:
            f=coeff(lambda b:2*(1+y)-b*(1+y)**2)
            g=coeff(lambda b:affine(2*K*(b+F(3,2)),line))
            raw.append((A+delta*y,f,g,A))
        for t,q,S in tests:
            b=t/(2*K)-F(3,2)
            assert -2<b<-1
            p=poly(lambda x:2*(1+(x-A)/delta)-b*(1+(x-A)/delta)**2)
            c=poly(lambda x:Q((x-A)/delta,q))
            more.append((b,p,c,A,{a+A*len(sites) for a in S}))
    for A in [0,1]:
        more.append((F(1),poly(lambda x:F(1,2)+2*(x-A)**2),(F(0),)*3,None,{a+A*len(sites) for a in range(len(sites))}))
    eps=F(1)
    for b,p,c,A,S in more:
        for i,(x,f,g,B) in enumerate(raw):
            a=affine(b,f)-Q(x,p)
            r=affine(b,g)-Q(x,c)
            if A==B:assert not a and r and (r>0)==(i in S)
            else:
                assert a and (a>0)==(i in S)
                eps=min(eps,abs(a)/(4+4*abs(r)))
    out=[(x,tuple(a+eps*b for a,b in zip(f,g))) for x,f,g,A in raw]
    T=[(b,tuple(i+eps*j for i,j in zip(p,c)),S) for b,p,c,A,S in more]
    for b,p,S in T:
        for i,(x,f) in enumerate(out):
            a=affine(b,f)-Q(x,p)
            assert a and (a>0)==(i in S)
    print('composition depth,sites,tests,predicates',d,len(out),len(T),len(out)*len(T))
    return [(x/32,f) for x,f in out],[(b,(p[0],32*p[1],1024*p[2]),S) for b,p,S in T]
compose(5)

# Direct checks of masked tail recovery for two successive mixed codes.
w=[F(1,16**j) for j in range(1,4)]
for P in [7,11]:
    B=4096/w[-1]**2
    l=B**(-3)
    weights=[1/B,1/B**2]+[l*z for z in w]
    while len(weights)<P:weights.append(weights[-1]/16)
    def val(bits,ww):return sum(a*b for a,b in zip(bits,ww))
    for bits in product([0,1],repeat=P):
        offset=val(bits[:2],weights[:2])+val(bits[2+len(w):],weights[2+len(w):])
        assert (val(bits,weights)-offset)/l==val(bits[2:],w)
    print('mixed tail',P,2**P)
    w=weights

for t in range(2,8):
    L=2**(t+9)
    N=1<<L
    M=1
    J=(64*t-1).bit_length()
    sizes=[]
    charge=0
    for i in range(1,t+1):
        k=1<<(L*(t+1-i)//(t+1))
        p=(N//(M*k)).bit_length()-1-J
        d=p if i==1 else min(p,sizes[-1]//2)
        a=d//8
        assert a>0
        if i>1:assert sizes[-1]-sizes[-1]//8-1>=2*a+d
        sizes.append(d)
        C=1<<(p-d)
        W=M*C*2**d
        assert (W*k)<<J<=N<(W*k)<<(J+1)
        M=W*a//4
        charge+=W*k
    q=N//M
    assert 32*charge<=M*q
    print('budget t,depths',t,sizes)
