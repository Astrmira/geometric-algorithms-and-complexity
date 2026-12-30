from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from random import Random
from math import gcd,lcm,ceil,comb
from functools import reduce
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
ns={'__file__':str(Path(__file__).with_name('maximal-palette-replay.py'))}
exec(Path(ns['__file__']).read_text().split('\nA=ctrl(3,6,100)')[0],ns)
inverse_bound=ns['inverse_bound']
ns2={'__file__':str(Path(__file__).parent.parent/'c4-quadratic-pair-palette-final'/'higher-subset-replay.py')}
exec(Path(ns2['__file__']).read_text().split('\nfor d,n,kk in ')[0],ns2)
verify=ns2['verify'];det=ns2['det'];forest=ns2['verify_core'].__globals__['isforest']

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return [x-y for x,y in zip(a,b)]
def introws(A):
    out=[]
    for r in A:
        d=lcm(*(F(x).denominator for x in r));out.append([int(x*d) for x in r])
    return out
def affdet(P):
    return det(introws([list(p)+[F(1)] for p in P]))
def stereo(y):
    s=dot(y,y);return tuple([2*u/(1+s) for u in y]+[(s-1)/(s+1)])
def generic_core(d,n,rng):
    E=list(combinations(range(n),2));FF=[e for e in combinations(E,d) if forest(e,n)]
    while True:
        P=[stereo([F(rng.randrange(-40,41),50) for _ in range(d-1)]) for i in range(n)]
        if len(set(P))<n:continue
        if not all(affdet([P[i] for i in T]) for T in combinations(range(n),d+1)):continue
        W={e:sub(P[e[1]],P[e[0]]) for e in E}
        if not all(dot(W[a],W[b]) for a,b in combinations(E,2)):continue
        if not all(det(introws([W[e] for e in T])) for T in FF):continue
        return P,E,FF

def terms(d):
    return [('c',0,0)]+[('l',i,i) for i in range(d)]+[('q',i,j) for i in range(d) for j in range(i,d) if (i,j)!=(d-1,d-1)]
def crit(p,B):
    d=len(p);values=[];G=[[] for _ in range(d)]
    for tag,i,j in B:
        values.append(F(1) if tag=='c' else p[i] if tag=='l' else p[i]*p[j])
        w=[F(0)]*d
        if tag=='l':w[i]=F(1)
        if tag=='q':w[i]+=p[j];w[j]+=p[i]
        a=dot(w,p);t=[x-a*y for x,y in zip(w,p)]
        assert dot(t,p)==0
        for h in range(d):G[h].append(t[h])
    return [values]+G

prime=1000000007
def modrank(A,n):
    a=[[(F(x).numerator*pow(F(x).denominator,-1,prime))%prime for x in r] for r in A];i=0
    for j in range(n):
        h=next((h for h in range(i,len(a)) if a[h][j]),None)
        if h is None:continue
        a[i],a[h]=a[h],a[i];q=pow(a[i][j],-1,prime);a[i]=[(v*q)%prime for v in a[i]]
        for h in range(i+1,len(a)):
            if a[h][j]:
                q=a[h][j];a[h]=[(x-q*y)%prime for x,y in zip(a[h],a[i])]
        i+=1
        if i==len(a):break
    return i
def joint(d,D,T,A,pi):
    J=[]
    for f,e in enumerate(T):
        J.extend([F(0)]*(f*D)+r+[F(0)]*((d-f-1)*D) for r in A[e])
    for f in range(1,d):
        J.extend([-x for x in r]+[F(0)]*((f-1)*D)+r+[F(0)]*((d-f-1)*D) for r in pi)
    return J
def bound(A,n):
    den=lcm(*(F(x).denominator for row in A for x in row));M=[[int(x*den) for x in row] for row in A]
    return inverse_bound(M,den,n)

def guards(P,eps,rng):
    d=len(P[0]);A=list(P);n=len(P)
    nominal=[[F(int(i==j)) for i in range(d-1)] for j in range(d-1)]+[[-F(1)]*(d-1)]
    for p in P:
        v=sub([F(int(j==d-1)) for j in range(d)],p);vv=dot(v,v)
        H=[[F(int(i==j))-(2*v[i]*v[j]/vv if vv else 0) for j in range(d)] for i in range(d)]
        assert [H[i][-1] for i in range(d)]==list(p)
        for g in nominal:
            while True:
                off=[F(rng.randrange(-5,6),50*d) for i in range(d-1)]
                assert dot(off,off)<=F(1,4*d*d)
                h=[x+y for x,y in zip(g,off)];u=[dot(H[i][:-1],h) for i in range(d)];assert dot(u,p)==0
                s=dot(u,u);q=tuple(((1-eps*eps*s)*x+2*eps*y)/(1+eps*eps*s) for x,y in zip(p,u));assert dot(q,q)==1
                if q not in A and all(affdet(list(T)+[q]) for T in combinations(A,d)):break
            A.append(q)
    assert len(A)==(d+1)*n
    return A

def run(d,n,quant,ks):
    rng=Random(20261230+100*d+n);P,E,FF=generic_core(d,n,rng);D=d*(d+3)//2;B=terms(d);assert len(B)==D
    pi=[[F(int(i==j)) for i in range(D)] for j in range(d+1,D)]
    V=[crit(p,B) for p in P];A={e:V[e[0]]+V[e[1]] for e in E}
    K1=F(1);K2=F(1)
    for e in E:
        M=A[e]+pi;assert modrank(M,D)==D
        if quant:K1=max(K1,bound(M,D))
    for T in FF:
        J=joint(d,D,T,A,pi);assert modrank(J,d*D)==d*D
        if quant:K2=max(K2,bound(J,d*D))
    print(f'd={d} core={n} forests={len(FF)} nonorthogonal_chord_pairs={comb(len(E),2)} fullrank_pair_critical={len(E)} fullrank_forest_joint={len(FF)} exact_modular_nonzero_minor PASS',flush=True)
    gap=min(max(abs(x-y) for x,y in zip(p,q)) for p,q in combinations(P,2));C=16*d**5
    eps=min(F(1,1000),gap/(8*d),F(1,4*C*ceil(K1)*ceil(K2))) if quant else min(F(1,1000),gap/(8*d))
    if quant:assert eps*C*K1*K2<=F(1,4)
    G=guards(P,eps,rng);N=len(G)
    print(f'd={d} guarded stock={N} epsilon={eps} quantitative_cap={quant} K1_bits={ceil(K1).bit_length()} K2_bits={ceil(K2).bit_length()} affine_GP={comb(N,d+1)} PASS',flush=True)
    den=lcm(*(x.denominator for p in G for x in p));I=[tuple(int(x*den) for x in p) for p in G];assert all(dot(p,p)==den*den for p in I)
    for k in ks:
        # exact physical thin-flat SPD witnesses on original coordinates.
        # All point signs remain strict under base ||x||²-1+0.001 G because
        # each integer point has squared norm exactly den²; Q0 op norm=1.
        verify(I,den,k)
    print('near-I conversion exact sphere baseline zero, epsilon=1/1000, Q=I+epsilon Q0 SPD and ||Q-I||<=1/1000 PASS',flush=True)

run(2,4,True,[2]);run(3,4,True,[2,3]);run(4,5,False,[2,3,4])
