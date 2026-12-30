# Independent Gram physical witness checks on a reconstructed companion stock.
from itertools import combinations
from fractions import Fraction
from random import Random
from math import comb, factorial
from pathlib import Path
# Use only the frozen integer determinant and elementary stock helpers, not its test driver.
ns={};exec((Path(__file__).with_name('replay.py')).read_text().split('\nfor d,n in [(2,4)')[0],ns)
det=ns['det'];sub=ns['sub'];dot=ns['dot'];affdet=ns['affdet'];verify_core=ns['verify_core']

def stock(d,n):
    rng=Random(20261230+d*100+n)
    core=[tuple(rng.randrange(1,10**7) for _ in range(d)) for _ in range(n)]
    F,_=verify_core(core);M=max(abs(a-b) for p in core for q in core for a,b in zip(p,q));C=2*(d+1)**3
    delta=Fraction(1,2*d*factorial(d)*M**(d-1)*C);H=10**5;L=4*d*(d+1)*H;S=delta.denominator*L
    P=[tuple(x*S for x in p) for p in core];count=comb(n,d+1)
    gnom=[tuple(int(j==k) for j in range(d)) for k in range(d)]+[(-1,)*d]
    for p in core:
        for g in gnom:
            while True:
                off=tuple(rng.randrange(-H,H+1) for _ in range(d));assert 4*(d+1)**2*dot(off,off)<L*L
                G=tuple(gj*L+oj for gj,oj in zip(g,off));q=tuple(x*S+gj for x,gj in zip(p,G))
                if all(affdet(old+(q,)) for old in combinations(P,d)):break
            count+=comb(len(P),d);P.append(q)
    assert count==comb(len(P),d+1)
    return P,S,F,count

def adjugate(H):
    m=len(H)
    if m==1:return [[1]]
    return [[(-1)**(i+j)*det([[H[r][c] for c in range(m) if c!=i] for r in range(m) if r!=j]) for j in range(m)] for i in range(m)]

def verify(P,S,k):
    N=len(P);d=len(P[0]);cnt=outcnt=incnt=0;max_tau_bits=0
    for ii in combinations(range(N),k):
        T=[P[i] for i in ii];summ=tuple(sum(p[j] for p in T) for j in range(d))
        W=[sub(p,T[0]) for p in T[1:]];H=[[dot(u,v) for v in W] for u in W];D0=det(H);assert D0>0
        J=adjugate(H);m=k-1
        assert all(sum(H[i][a]*J[a][j] for a in range(m))==(D0 if i==j else 0) for i in range(m) for j in range(m))
        V0=max(dot(v,v) for v in (tuple(k*x-y for x,y in zip(p,summ)) for p in T));assert V0>0
        inc=[];outs=[]
        iis=set(ii)
        for h,p in enumerate(P):
            v=tuple(k*x-y for x,y in zip(p,summ));V=dot(v,v);t=[dot(w,v) for w in W];j=sum(t[a]*J[a][b]*t[b] for a in range(m) for b in range(m));num=D0*V-j
            if h in iis:assert num==0;inc.append((V,j,num))
            else:assert num>0;outs.append((V,j,num))
        tau=min(Fraction(1,2),Fraction(min(x[2] for x in outs),4*D0*V0));A,B=tau.numerator,tau.denominator;assert 0<2*A<=B
        assert all(B*D0*V-(B-A)*j<2*A*D0*V0 for V,j,_ in inc)
        assert all(B*D0*V-(B-A)*j>2*A*D0*V0 for V,j,_ in outs)
        cnt+=1;outcnt+=len(outs);incnt+=len(inc);max_tau_bits=max(max_tau_bits,B.bit_length())
    assert cnt==comb(N,k) and outcnt==cnt*(N-k) and incnt==cnt*k
    print(f'd={d} k={k} stock={N} traces={cnt} member_tests={incnt} outsider_tests={outcnt} max_tau_denominator_bits={max_tau_bits} PASS',flush=True)

for d,n,kk in [(3,4,[3]),(4,5,[3,4])]:
    P,S,F,count=stock(d,n);print(f'reconstructed d={d} ncore={n} forests={F} affine={count}',flush=True)
    for k in kk:verify(P,S,k)
