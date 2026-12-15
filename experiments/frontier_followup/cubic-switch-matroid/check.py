"""Finite controls, standard library. No numerical root approximations."""
from fractions import Fraction as F
from itertools import combinations, groupby, product
from math import isqrt

def plus(f,g):
    return tuple(a+b for a,b in zip(f,g))

def scale(f,c):
    return tuple(a*c for a in f)

def val(f,t):
    a,b,c,d=f
    return a+t*(b+t*(c+t*d))

def roots(*xs):
    f=(F(1),F(0),F(0),F(0))
    for x in xs:
        f=plus((0,*f[:3]),scale(f,-x))
    return f

def ratio(n,d):
    return F(n)/F(d)

def big_pair(p,u,v,t,l,r):
    # (x-t) times the secant through -p/(x-t) at u,v
    # plus K(x-t)(x-u)(x-v), chosen positive inside l,r at l,r.
    g,h=ratio(-val(p,u),u-t),ratio(-val(p,v),v-t)
    b=ratio(h-g,v-u)
    sec=(g-b*u,b,0,0)
    K=1+max(F(0),*(ratio(-val(sec,x),(x-u)*(x-v)) for x in [l,r]))
    return plus(plus((0,*sec[:3]),scale(sec,-t)),scale(roots(t,u,v),K))

def balance(p,q,t):
    k=ratio(-val(p,t),val(q,t))
    assert k>0
    return p,scale(q,k)

def example(word,ts):
    # p=B-A, q=C-B
    s=(None,*ts)
    def h(i,j):
        return ratio(s[i]+s[j],2)
    def r(*ii):
        return roots(*(s[i] for i in ii))
    if word=='ABABC':
        return r(1,2,3),plus(r(4,4,4),r(4))
    if word=='ABABCBC':
        return r(1,2,3),r(4,5,6)
    if word=='ABCBABC':
        return r(1,4,5),r(2,3,6)
    if word=='ABACBC':
        # Ensure F/(x-t3)>0 between t2 and t4.
        e=min(s[3]-s[2],s[4]-s[3])/2
        while True:
            p,q=balance(roots(s[1],s[2],s[3]+e),
                        roots(s[3]-e,s[4],s[5]),s[3])
            _,b,c,d=plus(p,q)
            # Minimize (p+q)/(x-s[3]) on the relevant closed interval.
            y=c+d*s[3]
            t=max(s[2],min(s[4],ratio(-y,2*d)))
            if d*t*t+y*t+(b+y*s[3])>0:return p,q
            e/=2
    if word=='ABCABC':
        return balance(roots(s[1],h(2,3),s[4]),roots(s[2],h(3,4),s[5]),s[3])
    if word=='ABCBAC':
        return balance(roots(s[1],s[4],s[5]+1),roots(s[2],s[3],h(4,5)),s[5])
    if word=='ABCBCAC':
        q=r(2,3,4)
        return big_pair(q,s[5],s[6],s[1],s[4],s[6]+1),q
    if word=='ABACABC':
        p=r(1,2,5)
        return p,big_pair(p,s[3],s[4],s[6],s[2],s[5])
    assert word=='ABACACBC'
    f=r(3,4,5)
    den=r(1,2)
    a,b=(ratio(val(f,s[i]),val(den,s[i])) for i in (6,7))
    slope=ratio(b-a,s[7]-s[6])
    p=scale(roots(s[1],s[2],s[6]-a/slope),slope)
    return p,plus(f,scale(p,-1))

def trim(p):
    while p and not p[-1]:p.pop()
    return p

def sturm(p):
    seq=[trim(list(p)),trim([i*c for i,c in enumerate(p) if i])]
    assert seq[0] and seq[1]
    while True:
        rem=seq[-2][:]
        g=seq[-1]
        while len(rem)>=len(g):
            q=ratio(rem[-1],g[-1])
            for j,c in enumerate(reversed(g),1):
                rem[-j]-=q*c
            trim(rem)
        if not rem:return seq
        seq.append([-z for z in rem])

def sign_at(p,t,direction):
    # One-sided signs, including the two infinite endpoints.
    if t is None:
        return (p[-1]*(-direction)**(len(p)-1))>0
    while True:
        r=0
        for z in reversed(p):r=r*t+z
        if r:return r>0
        p=[i*z*direction for i,z in enumerate(p) if i]

def changes(seq,t,direction):
    return len(list(groupby(sign_at(p,t,direction) for p in seq)))-1

def insert(B,row,mod=None):
    v=list(row)
    for j in range(len(v)):
        if not v[j]:continue
        if j not in B:
            z=pow(v[j],-1,mod) if mod else ratio(1,v[j])
            B[j]=tuple((x*z)%mod if mod else x*z for x in v)
            return 1
        c=v[j]
        for k in range(j,len(v)):
            v[k]=v[k]-c*B[j][k]
            if mod:v[k]%=mod
    return 0

def row(i,j,t,n):
    return [(int(i==k)-int(j==k))*t**l for k in range(1,n) for l in range(4)]

def witness(w,t):
    p,q=example(w,t)
    f=dict(A=(0,0,0,0),B=p,C=plus(p,q))
    B={}
    for a,b,x in zip(w,w[1:],t):
        assert val(f[a],x)==val(f[b],x)>val(f[next(iter(set(f)-{a,b}))],x)
        r=plus(f[b],scale(f[a],-1))
        assert r[1]+2*r[2]*x+3*r[3]*x*x>0
        assert insert(B,row(ord(a)-65,ord(b)-65,x,3))
    for a,u,v in zip(w,[None]+t,t+[None]):
        for b in set(f)-{a}:
            seq=sturm(plus(f[a],scale(f[b],-1)))
            assert sign_at(seq[0],u,1)
            assert changes(seq,u,1)==changes(seq,v,-1)

def words():
    many=set()
    tot=0
    for n in range(3,11):
        for mid in product('ABC',repeat=n-2):
            w='A'+''.join(mid)+'C'
            if 'B' not in w or any(a==b for a,b in zip(w,w[1:])):continue
            if any(len(list(groupby(c for c in w if c!=i)))>4 for i in 'ABC'):continue
            tot+=1
            if w.count('B')>=2:
                many.add(min(w,w[::-1].translate(str.maketrans('ABC','CBA'))))
    print('Distinct-tail words on exactly three letters, tails A and C:',tot)
    print('Repeated B, up to reversal and tail exchange:',*sorted(many))
    assert len(many)==9
    count=0
    for w in sorted(many):
        for gaps in product([1,7,64],repeat=len(w)-2):
            ts=[F(-5)]
            for gap in gaps:ts.append(ts[-1]+gap)
            witness(w,ts)
            count+=1
    print('Exact Sturm, switch simplicity, and full Jacobian rank:',count,'schedules')

def field():
    p=scale(roots(-1,0,1),34)
    q=scale(roots(-3,2,4),-170)
    r=scale(roots(-10,3,6),375)
    f=[(0,0,0,0),p,plus(p,q),plus(plus(p,q),r)]
    d,c,b,a=f[3]
    assert (a,b,c,d)==(239,885,-25334,63420)
    disc=int(b*b*c*c-4*a*c**3-4*b**3*d-27*a*a*d*d+18*a*b*c*d)
    assert disc>0 and isqrt(disc)**2<disc and a%11 and all(val(f[3],x)%11 for x in range(11))
    print('Missing cubic: irreducible mod 11, positive nonsquare discriminant',disc)
    basis=[(0,1,i) for i in [-1,0,1]]+[(1,2,i) for i in [-3,2,4]]+[(2,3,i) for i in [-10,3,6]]+[(0,2,5),(1,3,7)]
    B={}
    for i,j,t in basis:
        assert val(f[i],t)==val(f[j],t) and insert(B,row(i,j,t,4))
    print('Rational basis rank:',len(B),'; six conjugate labelled completions')
    prime=33555383
    assert all(prime%d for d in range(2,isqrt(prime)+1))
    all_edges=basis+[(0,2,-10701968),(0,2,2313121),(1,3,-10647352),(1,3,7829),(0,3,9990375),(0,3,6932536),(0,3,2452160)]
    assert len(set(t%prime for _,_,t in all_edges))==18
    for i,j,t in all_edges:
        assert (val(f[i],t)-val(f[j],t))%prime==0
    # On four vertices, at most 3 edges per pair is automatic.
    # Thus only the four triples (bound 7) and whole graph (11) need testing.
    labels=[15-(1<<v) for v in range(4)]
    rows=[tuple(x%prime for x in row(i,j,t,4)) for i,j,t in all_edges]
    mask=[(1<<i)+(1<<j) for i,j,_ in all_edges]
    n=0
    def dfs(B,start,counts):
        nonlocal n
        n+=1
        for k in range(start,len(rows)):
            updated=[cnt+int((mask[k]&l)==mask[k]) for l,cnt in zip(labels,counts)]
            sparse=(max(updated)<=7 and len(B)<11)
            C=B.copy()
            assert insert(C,rows[k],prime)==sparse
            if sparse:dfs(C,k+1,updated)
    dfs({},0,[0]*4)
    print('Split field',prime,'; independent subsets including empty:',n,'; every one-edge extension checked')

if __name__=='__main__':
    words()
    field()

