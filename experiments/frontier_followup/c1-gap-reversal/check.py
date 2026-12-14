from itertools import product
from fractions import Fraction as F
from collections import defaultdict

def words(rad):
    return list(product(*(range(r) for r in rad)))

def trace(a,t):
    return [t[:i]+(j,)+a[i+1:] for i,(x,y) in enumerate(zip(a,t)) for j in range(x+1,y+1)]

def reverse_check(H,d):
    W=words([H]*d)
    n=len(W)
    traces={(a,t):set(trace(a,t)) for a in W for t in W}
    assert all(len(traces[a,t])==len(trace(a,t)) for a in W for t in W)
    cases=0
    for state in product(range(3),repeat=n):
        S={w for w,c in zip(W,state) if c==2}
        U={w for w,c in zip(W,state) if c==1}
        if not U: continue
        # 0=absent, 1=surviving and unmarked, 2=surviving and marked
        paths={w:w for w in U}
        gain=0
        for i in range(d):
            lines=defaultdict(list)
            for w in sorted(U|S): lines[w[:i]+w[i+1:]].append(w)
            perm={}
            for line in lines.values():
                g=[]
                for w in line+[None]:
                    if w is None or w in S:
                        perm.update(zip(g,reversed(g)))
                        gain+=len(g)**2//4
                        g=[]
                    else: g.append(w)
            paths={w:perm[p] for w,p in paths.items()}
            assert set(paths.values())==U
        T=[traces[w,p] for w,p in paths.items()]
        assert all(t.isdisjoint(S) for t in T)
        assert sum(len(t&U) for t in T)==gain
        assert 4*gain*(len(S)+n//H)>=d*len(U)*(len(U)-len(S)-n//H)
        k=1+max(len(t&U) for t in T)
        assert len(S)*(2*d+4*(k-1))>=d*len(U|S)-(d+4*(k-1))*(n//H)
        cases+=1
    for k in range(1,d*(H-1)+1):
        m=(k+d-1)//d
        S=min(({w for w in W if sum(w)%m==j} for j in range(m)),key=len)
        assert len(S)*m<=n
        assert all(len(t)<k or not S.isdisjoint(t) for t in traces.values())
    return cases

def geometric(rad):
    W=words(rad)
    def V(y): return ((1-y*y)/(1+y*y),2*y/(1+y*y))
    def coord(w):
        G,B,T=1,1,F(0)
        for m,j in zip(rad,w):
            z=3**j*B
            G+=z
            T+=F(1,256**(3*z))
            B*=16*3**(m-1)
        return F(1,256**(4*G)),V(T)
    p={w:coord(w) for w in W}
    for a,t in product(W,repeat=2):
        u=p[a][0]/16
        A=2*u/(1+u*u)
        rho=u*A
        c=(A,*(rho*v for v in p[t][1]))
        T=trace(a,t)
        for w,(x,Vw) in p.items():
            D=sum((z-y)**2 for z,y in zip(c,(x,*Vw)))
            assert D!=1 and (D<1)==(w in T)
    return len(W)**3

def calendar():
    tests=0
    for inv in [1,2,4,8,16]:
        R=64*inv
        for L in (R*R*128, R*R*4095, R*R*4096, R*R*4097, 10**9):
            bad=0
            for A in range(R,2*R):
                D=A
                while D*2<=L+A: D*=2
                assert D-A<=L<2*D-A
                bad+=32*inv*(L+A-D)<L
            assert 4*bad*inv<=R
            tests+=R
    for D in range(3,7):
        S=2**D
        for m in (2,4,8):
            for a,h in product(range(S),range(1,2*S,2)):
                groups=set()
                for v in range(1,S+1):
                    groups.add((a+(v-1)*h)%S//m)
                    assert len(groups)*m<=v*h+2*m
                    tests+=1
    return tests

if __name__=='__main__':
    print('restrictions_and_marks',sum(reverse_check(H,d) for H,d in [(2,3),(3,2),(9,1)]))
    print('exact_unit_ball_signs',geometric((2,3))+geometric((3,2)))
    print('calendar_and_wraps',calendar())
