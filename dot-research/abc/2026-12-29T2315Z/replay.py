#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import Counter
import json
C=Counter()

def trim(p):
 p=list(map(F,p))
 while len(p)>1 and p[-1]==0:p.pop()
 return p or [F(0)]
def add(p,q):
 return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))])
def sc(p,a):return trim([a*x for x in p])
def mul(p,q):
 r=[F(0)]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
    for j,y in enumerate(q):r[i+j]+=x*y
 return trim(r)
def power(p,n):
 r=[F(1)]
 for _ in range(n):r=mul(r,p)
 return r
def evalp(p,x):
 a=F(0)
 for z in reversed(p):a=a*x+z
 return a
def divrem(p,q):
 p=trim(p);q=trim(q);assert any(q)
 r=[F(0)]*max(1,len(p)-len(q)+1)
 while any(p) and len(p)>=len(q):
    k=len(p)-len(q);a=p[-1]/q[-1];r[k]+=a
    p=add(p,sc([0]*k+q,-a))
 return trim(r),trim(p)
def der(p):return trim([i*p[i] for i in range(1,len(p))])
def comp(p,q):
 r=[F(0)]
 for z in reversed(p):r=add(mul(r,q),[z])
 return r
def sturm(p):
 p=trim(p)
 if len(p)==1:return [p]
 s=[p,der(p)]
 while True:
    _,r=divrem(s[-2],s[-1])
    if not any(r):break
    s.append(sc(r,-1))
 return s
def var(s,x):
 v=[p[-1] if x is None else evalp(p,x) for p in s]
 sign=[(a>0)-(a<0) for a in v if a]
 return sum(a!=b for a,b in zip(sign,sign[1:]))
def strict(p,l,r):
 assert evalp(p,l)>0
 if r is not None:assert evalp(p,r)>0
 s=sturm(p)
 assert var(s,l)==var(s,r)
 if r is None:assert p[-1]>0
 C['exact_sturm_quotient_checks']+=1

def run_constraints(W,T,P,M=None):
 n=len(W);out=[]
 for k in range(n-1):
    assert evalp(add(P[W[k]],sc(P[W[k+1]],-1)),T[k])==0
    C['switch_checks']+=1
 for k,a in enumerate(W):
    for b in sorted(set(W)-{a}):
        q=add(P[a],sc(P[b],-1));factors=0
        if k and W[k-1]==b:
            q,rem=divrem(q,[-T[k-1],1]);assert not any(rem)
            factors+=1
        if k+1<n and W[k+1]==b:
            q,rem=divrem(q,[T[k],-1]);assert not any(rem)
            factors+=1
        if k==0:l,r=F(0),None if M is None else F(M)+T[0];q=comp(q,[T[0],-1])
        elif k==n-1:l,r=F(0),None if M is None else F(M)-T[-1];q=comp(q,[T[-1],1])
        else:l,r=T[k-1],T[k]
        strict(q,l,r);out.append((k,b,q,l,r,factors))
        C['designated_factors']+=factors
 return out

def gram_poly(s,t):
 # Each matrix given as (a,b,c) with symmetric off diagonal b.
 for a,b,c in (s,t):
    assert a>=0 and c>=0 and a*c>=b*b
    C['psd_blocks']+=1
 return add([s[0],2*s[1],s[2]],[0,t[0],2*t[1],t[2]])
def bounded_transform(p,l,r):
 q=[F(0)]
 for i,a in enumerate(p):q=add(q,sc(mul(power([l,r],i),power([1,1],3-i)),a))
 return q
def diag_cert(p):
 z=(trim(p)+[F(0)]*4)[:4];assert min(z)>=0
 assert gram_poly((z[0],0,z[2]),(z[1],0,z[3]))==trim(p)
 C['conic_exact_quotients']+=1

def gap(labels,a,b,x=None,leading=False):
 r=[F(0)]*(4*len(labels))
 for d,s in ((a,1),(b,-1)):
    k=4*labels.index(d)
    for j in range(4):
        r[k+j]+=s*(F(int(j==3)) if leading else F(x)**j)
 return r
def vadd(a,b):return [x+y for x,y in zip(a,b)]
def vsc(a,b):return [b*x for x in a]
def rank(A):
 A=[list(map(F,r)) for r in A];k=0
 for i in range(len(A[0])):
    j=next((j for j in range(k,len(A)) if A[j][i]),None)
    if j is None:continue
    A[k],A[j]=A[j],A[k];z=A[k][i];A[k]=[a/z for a in A[k]]
    for j in range(k+1,len(A)):
        z=A[j][i];A[j]=[a-z*b for a,b in zip(A[j],A[k])]
    k+=1
    if k==len(A):break
 return k


from itertools import combinations
from functools import cmp_to_key,lru_cache
import sympy as sp
import random
rng=random.Random(835711)
def solve(A,b):
 M=[list(map(F,a))+[F(z)] for a,z in zip(A,b)];n=len(M)
 for k in range(n):
    j=next(j for j in range(k,n) if M[j][k])
    M[k],M[j]=M[j],M[k];v=M[k][k];M[k]=[x/v for x in M[k]]
    for i in range(n):
        if i==k:continue
        v=M[i][k];M[i]=[a-v*b for a,b in zip(M[i],M[k])]
 return [m[-1] for m in M]
def sg(a):return (a>0)-(a<0)
def inertia(A):
 A=[list(map(F,a)) for a in A];res=0
 while A:
    n=len(A);i=next((i for i in range(n) if A[i][i]),None)
    if i is None:
        p=next(((i,j) for i in range(n) for j in range(i+1,n) if A[i][j]),None)
        if p is None:break
        i,j=p
        # congruence e_i <- e_i+e_j
        for k in range(n):A[i][k]+=A[j][k]
        for k in range(n):A[k][i]+=A[k][j]
        assert A[i][i]!=0
    if i:
        A[0],A[i]=A[i],A[0]
        for k in range(n):A[k][0],A[k][i]=A[k][i],A[k][0]
    v=A[0][0];res+=sg(v)
    A=[[A[i][j]-A[i][0]*A[0][j]/v for j in range(1,n)] for i in range(1,n)]
 return res
def newton_sums(P,N):
 P=sc(P,1/P[-1]);m=len(P)-1;s=[F(m)]
 for k in range(1,N+1):
    q=sum(P[m-i]*s[k-i] for i in range(1,min(k-1,m)+1))
    if k<=m:q+=k*P[m-k]
    s.append(-q)
 return s
def hermite(P,G,cache):
 m=len(P)-1
 if m==0:return 0
 # Reduce G modulo P, signatures unchanged by the residue.
 _,G=divrem(G,P);h=tuple(G)
 if h in cache:return cache[h]
 S=newton_sums(P,len(G)+2*m)
 M=[[sum(a*S[k+i+j] for k,a in enumerate(G)) for j in range(m)] for i in range(m)]
 v=inertia(M);C['hermite_queries']+=1;cache[h]=v;return v
def derivatives(P,n):
 R=[]
 for _ in range(n):
    R.append(P);P=der(P)
 return R
def thom_cmp(a,b,m):
 if a==b:return 0
 j=max(i for i in range(m) if a[i]!=b[i])
 assert j+1<m and a[j+1]==b[j+1]!=0
 return sg(a[j]-b[j])*a[j+1]
def exponents_on(E,S):
 R=[];chosen=[];k=0
 for e in E:
    a=[prodval(s,e) for s in S]
    if rank(R+[a])>k:
        chosen.append(e);R.append(a);k+=1
        if k==len(S):break
 assert k==len(S)
 return chosen
def prodval(s,e):
 a=1
 for x,j in zip(s,e):a*=x**j
 return a
def recovered(P,gs):
 cache={};m=len(P)-1;N=hermite(P,[1],cache)
 if N==0:return []
 S=[()];E=[()];H=[[F(1)]]
 for G in gs:
    NN=[s+(v,) for s in S for v in (-1,0,1)]
    EE=[e+(v,) for e in E for v in range(3)]
    H=[[prodval(s,e) for s in NN] for e in EE]
    A=[]
    for e in EE:
        h=[F(1)]
        # compute using all functions added so far
        for x,k in zip(gs,e):
            if k:h=mul(h,power(x,k));_,h=divrem(h,P)
        A.append(hermite(P,h,cache))
    counts=solve(H,A);assert all(z>=0 and z.denominator==1 for z in counts)
    S=[s for s,z in zip(NN,counts) if z]
    assert len(S)<=N and sum(counts)==N
    E=exponents_on(EE,S);C['sign_recovery_stages']+=1
 assert len(S)==N # P derivatives uniquely determine each real root
 return S
def union(q,r):
 P=mul(q,r);m=len(P)-1
 if m<=0:return []
 gs=derivatives(der(P),m)+derivatives(q,4)+derivatives(r,4)
 S=recovered(P,gs)
 S.sort(key=cmp_to_key(lambda a,b:thom_cmp(a,b,m)))
 M=[]
 for s in S:
    v=s[m:m+4];w=s[m+4:m+8]
    a=next(i for i,z in enumerate(v) if z);b=next(i for i,z in enumerate(w) if z)
    assert a or b
    M.append((a,b))
 C['reconstructed_root_unions']+=1;C['reconstructed_distinct_roots']+=len(M)
 return M

x=sp.Symbol('x')
def poly(p):return sp.Poly(sum(sp.Rational(v.numerator,v.denominator)*x**i for i,v in enumerate(map(F,p))),x,domain='QQ')
def intervals(P):
 if P.degree()<=0:return []
 return P.intervals(eps=sp.Rational(1,10**30))
def mult_at(P,q,I):
 a,b=I
 if a==b:
    d=0
    while q.eval(a)==0:
        d+=1;q=q.diff()
    return d
 d=0
 while q.degree()>=1:
    g=P.gcd(q)
    if g.degree()==0 or not g.count_roots(a,b):break
    d+=1;q=q.diff()
 return d
def oracle(q,r):
 Q,R=poly(q),poly(r);P=Q*R
 return [(mult_at(P,Q,I),mult_at(P,R,I)) for I,_ in intervals(P)]
def test_pair(q,r):
 if not any(q) or not any(r):return
 A=union(q,r);B=oracle(q,r)
 assert A==B,(q,r,A,B)
 C['literal_sturm_comparisons']+=1

def maxset(signs,n):
 return tuple(i for i in range(n) if all((signs[i,j] if i<j else -signs[j,i])>=0 for j in range(n) if i!=j))
def root_table(P):
 n=len(P);Q={(i,j):add(P[i],sc(P[j],-1)) for i,j in combinations(range(n),2)}
 if any(not any(q) for q in Q.values()):return None
 nodes={};cross={}
 for key,q in Q.items():
    nodes[key]=[a for a,b in union(q,[1])];assert all(nodes[key])
 for a,b in combinations(Q,2):
    U=union(Q[a],Q[b]);i=j=0
    posA={};posB={}
    for k,(u,v) in enumerate(U):
        if u:assert nodes[a][i]==u;posA[i]=k;i+=1
        if v:assert nodes[b][j]==v;posB[j]=k;j+=1
    assert i==len(nodes[a]) and j==len(nodes[b])
    for i,j in product(range(i),range(j)):
        cross[(a,i),(b,j)]=sg(posA[i]-posB[j])
 def cmp(a,b):
    if a[0]==b[0]:return sg(a[1]-b[1])
    return cross[a,b] if (a,b) in cross else -cross[b,a]
 R=[(k,i) for k in Q for i in range(len(nodes[k]))];R.sort(key=cmp_to_key(cmp))
 groups=[]
 for u in R:
    if groups and cmp(groups[-1][0],u)==0:groups[-1].append(u)
    else:groups.append([u])
 signs={k:sg(q[-1])*(-1)**(len(q)-1) for k,q in Q.items()}
 left=maxset(signs,n);W=[left];valid=len(left)==1
 for G in groups:
    t=signs.copy()
    for k,i in G:t[k]=0
    mid=maxset(t,n)
    for k,i in G:
        if nodes[k][i]%2:signs[k]*=-1
    right=maxset(signs,n)
    if left==right:valid &= (len(left)==1 and mid==left)
    else:
        valid &= len(left)==len(right)==1 and set(mid)==set(left+right)
        key=tuple(sorted((left[0],right[0])))
        valid &= any(k==key and nodes[k][i]==1 for k,i in G)
    if right!=left:W.append(right)
    left=right;C['global_root_classes']+=1
 return (W,bool(valid))

def literal_envelope(P):
 n=len(P);Q={(i,j):poly(add(P[i],sc(P[j],-1))) for i,j in combinations(range(n),2)}
 if any(q.is_zero for q in Q.values()):return None
 PP=sp.Poly(1,x,domain='QQ')
 for q in Q.values():PP*=q
 I=[z for z,m in intervals(PP)]
 S=[I[0][0]-1] if I else [sp.Rational(0)]
 for a,b in zip(I,I[1:]):
    assert a[1]<=b[0]
    u=(a[1]+b[0])/2
    assert PP.eval(u)!=0
    S.append(u)
 if I:S.append(I[-1][1]+1)
 V=[poly(p) for p in P];w=[]
 for u in S:
    z=[p.eval(u) for p in V];h=max(z);w.append(tuple(i for i,v in enumerate(z) if v==h))
 W=[w[0]];valid=len(w[0])==1
 for j,G in enumerate(I):
    a,b=w[j],w[j+1];mult={k:mult_at(PP,q,G) for k,q in Q.items()}
    ss={k:0 if mult[k] else sg(F(q.eval(S[j]))) for k,q in Q.items()}
    mid=maxset(ss,n)
    if a==b:valid &= len(a)==1 and mid==a
    else:
        valid &= len(a)==len(b)==1 and set(mid)==set(a+b)
        key=tuple(sorted((a[0],b[0])));valid &= mult[key]==1
    if a!=b:W.append(b)
 return (W,bool(valid))


def difference_anchor(p,d=F(0)):
 z=list(p)+[F(0)]*(3-len(p));assert len(z)==3
 a=z[2]/3;b=(z[1]+3*a)/2;c=z[0]-a+b
 U=trim([d,c,b,a]);assert add(U,sc(comp(U,[-1,1]),-1))==trim(p)
 return U
def ctrl(Q,t,i):
 vals=[evalp(p,t) for p in Q]
 assert vals[i]>max(vals[:i]+vals[i+1:]);C['strict_module_probes']+=len(Q)-1
def bank(periods,tau,a,b,w,s0):
 F0=[0,-1,0,1];F1=comp(F0,[-w,1]);source=[[F(0)],F0,add(F0,F1)]
 d=[F(0),-s0,-2*s0];offsetdrop=2*tau**3*s0
 # κ=r=2. Compress exactly, preserving arbitrary finite module offsets.
 fs=[sc(comp(p,[-a/tau,1/tau]),tau**3) for p in source]
 K=sc(power([-b,1],3),2)
 U=difference_anchor(add(K,sc(fs[-1],-1)),d=F(5,13));P=[add(U,f) for f in fs]
 assert P[-1]==add(K,comp(P[0],[-1,1]));C['exact_end_start_identities']+=1
 Q=[];off=[];base=[F(0)];S=source
 for j in range(periods):
    cur=[add(base,comp(p,[-j,1])) for p in P]
    ds=[tau**3*o-j*offsetdrop for o in d]
    if j:
        assert cur[0]==Q[-1] and ds[0]==off[-1]
        C['exact_shared_offset_identities']+=1
        Q.extend(cur[1:]);off.extend(ds[1:])
    else:Q.extend(cur);off.extend(ds)
    base=add(base,comp(K,[-j,1]))
 N=2*periods+1;assert len(Q)==N and len(set(off))==N
 R=[add(p,[o]) for p,o in zip(Q,off)]
 word=[]
 for j in range(periods):
    V=[2*j,2*j+1,2*j+2,2*j,2*j+1,2*j+2]
    word.extend(V if not j else V[1:])
 for j in range(periods):
    # At both positive-slope roots of F, the new root moves right by <w/2.
    for z in [F(-1),F(1)]:
        assert evalp(F0,z)==0< s0<evalp(F0,z+w/2)
        assert evalp(F0,z-w/2)<0
        assert evalp(der(F0),z)>0 and evalp(der(F0),z+w)>0
        t=F(j)+a+tau*(z+w/2)
        ctrl(Q,t,2*j+1);ctrl(R,t,2*j+1)
        # The two endpoint differences are exactly translated copies even after sharing.
        E0=add(Q[2*j+1],sc(Q[2*j],-1));E1=add(Q[2*j+2],sc(Q[2*j+1],-1))
        assert E1==comp(E0,[-tau*w,1])
        E0=add(R[2*j+1],sc(R[2*j],-1));E1=add(R[2*j+2],sc(R[2*j+1],-1))
        assert E1==comp(E0,[-tau*w,1])
        C['exact_width_translation_identities']+=2
        C['compressed_marked_pairs']+=1
 if periods<=2:
    assert literal_envelope(Q)==([(i,) for i in word],True)
    assert literal_envelope(R)==([(i,) for i in word],True)
    C['whole_axis_old_new_sweeps']+=2
 C['periodic_module_banks']+=1
for q in [1,2,3,5,12]:
 for trial in range(2):
    bank(q,F(1,10**(3+trial)),F(1,2)+F(trial,13),F(1,4),F(1,8)+F(trial,20),F(1,100+trial*20))
print(json.dumps(C,indent=2))
