from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm,comb
from functools import reduce
from random import Random
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ

def clean(p):return {i:a for i,a in p.items() if a}
def add(a,b):z=dict(a);[z.__setitem__(i,z.get(i,0)+x) for i,x in b.items()];return clean(z)
def smul(a,c):return clean({i:x*c for i,x in a.items()})
def mul(a,b):
    z={}
    for i,x in a.items():
        for j,y in b.items():z[i+j]=z.get(i+j,0)+x*y
    return clean(z)
def primitive(p,c):
    g=reduce(gcd,[abs(a) for a in p.values()]+[abs(a) for a in c]);assert g
    return {i:a//g for i,a in p.items()},[a//g for a in c]
def basis(d):
    S={2*5**i:1 for i in range(d-1)};H=add({0:1},S)
    X=[{5**i:2} for i in range(d-1)]+[add(S,{0:-1})]
    B=[('c',0,0)]+[('l',i,i) for i in range(d)]+[('q',i,j) for i in range(d) for j in range(i,d) if (i,j)!=(d-1,d-1)]
    P=[mul(H,H)]+[mul(x,H) for x in X]+[mul(X[i],X[j]) for kind,i,j in B[1+d:]]
    D=d*(d+3)//2;assert len(P)==D
    R=[(p,[int(i==j) for j in range(D)]) for i,p in enumerate(P)];out=[]
    while R:
        R.sort(key=lambda z:min(z[0]));p,c=R.pop(0);e=min(p);u=p[e];out.append((p,c));new=[]
        for q,k in R:
            if e in q:
                v=q[e];q=add(smul(q,u),smul(p,-v));k=[u*a-v*b for a,b in zip(k,c)];assert q
                q,k=primitive(q,k)
            new.append((q,k))
        R=new
    assert len({min(p) for p,c in out})==D
    for p,c in out:
        s={}
        for w,q in zip(c,P):s=add(s,smul(q,w))
        assert s==p
    return H,X,B,out

def val(p,t,b,L,der=False):
    if der:return sum(j*c*t**(j-1)*b**(L-j+1) for j,c in p.items() if j)
    return sum(c*t**j*b**(L-j) for j,c in p.items())

def null(M):
    R=DomainMatrix.from_list(M,ZZ).nullspace().to_Matrix()
    assert R.rows==1
    v=[int(x) for x in R.tolist()[0]]
    g=reduce(gcd,map(abs,v));assert g;v=[x//g for x in v]
    assert any(v) and all(sum(x*y for x,y in zip(r,v))==0 for r in M)
    return v

def run(d,N,b,ks):
    H,X,B,R=basis(d);D=len(R);K=(D-1)//2
    L=max(max(p) for p,c in R)
    # Coordinates scaled by the common denominator b^degree(H).
    hdeg=max(H);pts=[]
    for i in range(1,N+1):
        h=val(H,i,b,hdeg);x=[val(x,i,b,hdeg) for x in X];assert sum(a*a for a in x)==h*h
        g=reduce(gcd,[h]+[abs(a) for a in x]);h//=g;x=[a//g for a in x];pts.append((h,x))
    vals=[[val(p,i,b,L) for p,c in R] for i in range(1,N+1)]
    ders=[[val(p,i,b,L,True) for p,c in R] for i in range(1,N+1)]
    traces=members=outs=0;bit=0
    for k in ks:
        assert 1<=k<=min(K,N);J=2*k+1
        for T in combinations(range(N),k):
            mat=[row[:J] for i in T for row in (vals[i],ders[i])]
            w=null(mat);c=[sum(w[j]*R[j][1][i] for j in range(J)) for i in range(D)]
            V=[sum(a*b for a,b in zip(w,row[:J])) for row in vals]
            assert all(V[i]==0 for i in T)
            O=[i for i in range(N) if i not in T]
            if O:
                if V[O[0]]<0:c=[-a for a in c];V=[-a for a in V]
                assert all(V[i]>0 for i in O),(d,k,T)
            # Independent physical coefficient powers on original sphere coordinates.
            W=[]
            for h,x in pts:
                W.append(sum(a*(h*h if tag=='c' else x[i]*h if tag=='l' else x[i]*x[j]) for a,(tag,i,j) in zip(c,B)))
            assert all((W[i]==0 if i in T else W[i]>0) for i in range(N))
            delta=min((F(W[i],pts[i][0]**2) for i in O),default=F(2))/2
            C=[a*delta.denominator for a in c];C[0]-=delta.numerator
            g=reduce(gcd,map(abs,C));C=[x//g for x in C]
            eps=F(1,1000*(1+sum(map(abs,C))))
            # Exact symmetric perturbation row-sum norm <= sum |C| * eps.
            assert eps*sum(map(abs,C))<F(1,1000)
            for i,(h,x) in enumerate(pts):
                pow0=sum(a*(h*h if tag=='c' else x[j]*h if tag=='l' else x[j]*x[l]) for a,(tag,j,l) in zip(C,B))
                assert (pow0<0 if i in T else pow0>0)
                bit=max(bit,abs(pow0).bit_length())
            traces+=1;members+=k;outs+=N-k
    print(f'd={d} D={D} K={K} N={N} t=i/{b} leading_exponents={[min(p) for p,c in R]} traces={traces} members={members} outsiders={outs} max_cleared_power_bits={bit} max_site_bits={max(max([h.bit_length()]+[abs(x).bit_length() for x in X]) for h,X in pts)} PASS',flush=True)

for d,N,b,ks in [(2,7,100,[1,2]),(3,10,100,[1,2,3,4]),(4,8,1000,[1,2,3,4,5,6]),(5,10,1000,[1,5,9])]:
    run(d,N,b,ks)
