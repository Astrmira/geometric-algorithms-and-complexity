"""Small exhaustive checks for the two realizations, without floating point."""
from fractions import Fraction as Q
from math import isqrt,lcm
def word(x,b):
    return 0 if not x else b*word(x//2,b)+x%2
def direction(t,d):
    x,y=Q(1),Q(0)
    for j in range(1,d+1):
        if t>>(d-j)&1:
            u=8**j
            a,b=Q(u*u-1,u*u+1),Q(2*u,u*u+1)
            x,y=x*a-y*b,x*b+y*a
    return x,y
def norm(v): return sum(x*x for x in v)
def scaled(v,l):
    r=[x*l for x in v]
    assert all(x.denominator==1 for x in r)
    return tuple(map(int,r))
def nearest(a,t,D):
    # nearest integer to a - t/sqrt(D), tie away from zero in the quotient
    q=isqrt(t*t//D)
    q+=4*t*t>=D*(2*q+1)**2
    return a-(q if t>=0 else -q)
def run(d):
    N=2**d; D=8**d; B=4096*D**2; R=D*B**d
    k=(d+3)//4+1
    directions=[direction(t,d) for t in range(N)]
    labels=[]; raw3=[];raw4=[]
    for i in range(d+1):
        theta=Q(B**i,16); h=Q(1,8**i); L=Q(64)**(2*i-d)
        for u in range(0,N,2**(i+1)):
            for w in range(0,N,2**(d-i+1)):
                labels.append((i,u,w))
                A,V=word(u,8),word(w,8)
                raw3.append(((word(u,B)+theta*(1-h*h/4))/R,
                             *(theta**2*x/(2*R*R) for x in directions[w])))
                raw4.append((Q(-2*A,2**(40*d)),L,-2*L*V/2**(40*d),
                            (A*A+L*V*V-Q(64**i,4))/2**(40*d)))
    assert len(set(raw3))==len(set(raw4))==len(labels)==N*(d+3)//4
    for (i,_,_),x in zip(labels,raw4):
        assert Q(64)**(4*i-2*d)<=norm(x)<=4*Q(64)**(4*i-2*d)
    S=2**(200*d)
    pts4=[scaled(x,2**(100*d)) for x in raw4]
    common=lcm(*[x.denominator for p in raw3 for x in p])
    queries=0
    for s in range(N):
        for t in range(N):
            levels=[i for i,u,w in labels if s>>i==u>>i and t>>(d-i)==w>>(d-i)]
            if len(levels)<k: continue
            queries+=1
            j=levels[-k]; X,Y=word(s,8),word(t,8)
            e=Q(B**(2*j),16**3*64**j*R)
            c3=(Q(word(s,B),R),*((R+e)*x/R for x in directions[t]))
            L=lcm(common,*(x.denominator for x in c3))
            center=scaled(c3,L)
            v=(X*2**(40*d),Y**2,Y*2**(40*d),2**(40*d))
            b=-X**2-Q(64**j,8)
            n2=norm(v)
            c4=[nearest(round(2**(100*d)*b*z/n2),S*z,n2) for z in v]
            for (i,u,w),p,q in zip(labels,raw3,pts4):
                hit=i>=j and s>>i==u>>i and t>>(d-i)==w>>(d-i)
                assert hit==(norm(a-z for a,z in zip(scaled(p,L),center))<L*L)
                assert hit==(norm(a-z for a,z in zip(q,c4))<S*S)
                if hit:
                    dist=norm((p[0]-c3[0],*p[1:]))
                    assert Q(B**i,32*R)**2<=dist<=Q(B**i,8*R)**2
    print('d n k queries paired tests:',d,len(labels),k,queries,len(labels)*queries)
for d in range(2,6):
    run(d)
