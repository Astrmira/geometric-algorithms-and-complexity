
from fractions import Fraction as Q
from itertools import combinations,product
from functools import lru_cache
from collections import Counter
from math import comb
import json,sys
B=json.load(sys.stdin);P=[[Q(x,10**6) for x in p] for p in B['P']];r=P[0];old=tuple(range(1,9))
d=list(map(Q,["-356375/1000000","-879339/1000000","-315847/1000000"]))
e=list(map(Q,["-243/1000","-61/1000","260/1000"]))
f=list(map(Q,["1/10","-2/10","3/10"]))
g=list(map(Q,["2/10","1/10","4/10"]))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
W=[[x-y for x,y in zip(p,r)] for p in P]
V=[w+[dot(w,w)] for w in W]
D=d+[Q(0)];E=e+[dot(d,d)];F=f+[2*dot(d,e)];G=g+[2*dot(d,f)+dot(e,e)]
def det(M):
    M=[list(row) for row in M];n=len(M);s=Q(1)
    for i in range(n):
        k=next((k for k in range(i,n) if M[k][i]),None)
        if k is None:return Q(0)
        if k!=i:M[k],M[i]=M[i],M[k];s=-s
        p=M[i][i];s*=p
        for k in range(i+1,n):
            q=M[k][i]/p
            for j in range(i+1,n):M[k][j]-=q*M[i][j]
    return s
@lru_cache(None)
def chy(dim,c,O):
    assert c+len(O)==dim+1
    if c:
        jets=[d,e,f] if dim==3 else [D,E,F,G]
        V0=W if dim==3 else V
        M=jets[:c-1]+[V0[x] for x in O]
    else:
        M=[[Q(1)]+P[x]+([dot(P[x],P[x])] if dim==4 else []) for x in O]
    z=det(M);assert z
    return 1 if z>0 else -1
def delsign(dim,c,O,i):
    if i<c:return chy(dim,c-1,O)
    return chy(dim,c,O[:i-c]+O[i-c+1:])
@lru_cache(None)
def balanced(c,O):
    C=tuple((-1)**i*delsign(4,c,O,i) for i in range(6))
    if sum(x>0 for x in C)!=3:return ()
    return tuple(x>0 for x in C)
@lru_cache(None)
def obstacle(c,O):
    sg=chy(4,c,O)
    return tuple((-1)**i*delsign(3,c,O,i)*sg>0 for i in range(5))
@lru_cache(None)
def compositions(n,k):
    if k==1:return ((n,),)
    return tuple((i,)+t for i in range(n+1) for t in compositions(n-i,k-1))
def demands(j,A,kind):
    # feasible witness outside clone allocations, antichain reduced.
    n=6 if kind=='bal' else 5
    R=set();X=tuple(x for x in old if x not in A)
    Tin=tuple(range(j))+A
    # selected clone index 0..j-1 overlaps old ids! use separate tagged structure
    Tin=tuple(('c',i) for i in range(j))+tuple(('o',x) for x in A)
    assert len(Tin)==3
    subsets=[Tin] if kind=='bal' else [I for t in range(1,4) for I in combinations(Tin,t)]
    for I in subsets:
        ic={x for z,x in I if z=='c'};io={x for z,x in I if z=='o'}
        b=n-len(I)
        for ell in range(b+1):
            for Y in combinations(X,b-ell):
                O=tuple(sorted(io|set(Y)));c=len(ic)+ell
                S=balanced(c,O) if kind=='bal' else obstacle(c,O)
                if not S:continue
                oldbits=tuple(x in io for x in O)
                if kind=='bal':
                    if S[c:]==oldbits:target=S
                    elif tuple(not z for z in S[c:])==oldbits:target=tuple(not z for z in S)
                    else:continue
                    # If there are no old labels, both orientations must be checked.
                    targets=[target]
                    if not O:targets=[S,tuple(not z for z in S)]
                else:
                    if S[c:]!=oldbits:continue
                    targets=[S]
                for gaps in compositions(ell,j+1):
                    bits=[]
                    for i,q in enumerate(gaps):
                        bits.extend([False]*q)
                        if i in ic:bits.append(True)
                    test=tuple(bits)
                    if any(test==t[:c] for t in targets):R.add(gaps)
    # remove dominated demands (all gap capacities monotone)
    return tuple(sorted(U for U in R if not any(V!=U and all(a<=b for a,b in zip(V,U)) for V in R)))
DB={}
for j in range(4):
 for A in combinations(old,3-j):
    DB[j,A]={kind:demands(j,A,kind) for kind in ['bal','ball']}
def possible(ds,g):
    return any(all(a<=b for a,b in zip(d,g)) for d in ds)
def profile_term(j,g,cap):return (j+sum(g),sum(x==cap for x in g))
def histogram_trip(kind,desired,cap):
    H=Counter()
    for (j,A),Z in DB.items():
        for g in product(range(cap+1),repeat=j+1):
            if possible(Z[kind],g)==desired:H[profile_term(j,g,cap)]+=1
    return H
def subgap(g,J):
    # select clone positions J, sum intervening gaps and omitted selected clone labels.
    ans=[];start=0
    for x in J:
        ans.append(sum(g[start:x+1])+x-start);start=x+1
    ans.append(sum(g[start:])+len(g)-1-start)
    return tuple(ans)
def hist5(kind,cap):
    H=Counter()
    for j in range(6):
        for A in combinations(old,5-j):
            T=tuple(range(j))+A
            T=tuple(('c',i) for i in range(j))+tuple(('o',x) for x in A)
            req=[]
            for I in combinations(T,3):
                J=tuple(x for z,x in I if z=='c');O=tuple(x for z,x in I if z=='o')
                req.append((J,DB[len(J),O][kind]))
            for g in product(range(cap+1),repeat=j+1):
                if all(possible(ds,subgap(g,J)) for J,ds in req):
                    H[profile_term(j,g,cap)]+=1
    return H
def count(H,s):
    ans=0
    for (b,k),v in H.items():
        if s<b:continue
        if k:ans+=v*comb(s-b+k-1,k-1)
        elif s==b:ans+=v
    return ans
def polynomial(H):
    coeff=[Q(0)]*8
    for (b,k),v in H.items():
        if k==0:continue
        p=[Q(v)]
        for h in range(1,k):
            z=[Q(0)]*(len(p)+1)
            for i,x in enumerate(p):z[i]+=x*(h-b)/h;z[i+1]+=x/h
            p=z
        for i,x in enumerate(p):coeff[i]+=x
    while len(coeff)>1 and coeff[-1]==0:coeff.pop()
    return [str(x) for x in coeff]
HH={'unsupported':histogram_trip('bal',False,3),'ordinary_triple':histogram_trip('ball',False,4),'strong_safe5':hist5('bal',3),'ordinary_safe5':hist5('ball',4)}
R={}
expected_poly={'unsupported':[Q(50),Q(14),Q(1)],'ordinary_triple':[Q(46),Q(5),Q(1)],'ordinary_safe5':[Q(-51),Q(871,30),Q(-55,12),Q(11,24),Q(1,12),Q(1,120)],'strong_safe5':[Q(-61),Q(1141,30),Q(-85,12),Q(-1,24),Q(1,12),Q(1,120)]}
for name,H in HH.items():
    p=list(map(Q,polynomial(H)));assert p==expected_poly[name]
    start=3 if name in ('unsupported','ordinary_triple') else 5
    for s in range(start,max(b for b,k in H)+2):
        assert count(H,s)==sum(q*s**i for i,q in enumerate(p))
    R[name]=dict(terms=[[b,k,v] for (b,k),v in sorted(H.items())],values=[[s,count(H,s)] for s in range(1,41)],poly=polynomial(H),threshold=max(b for b,k in H)+1)
print(json.dumps(dict(profiles=R,demand_table=[[j,list(A),Z] for (j,A),Z in DB.items()],chirotopes=chy.cache_info().currsize,balanced_types=balanced.cache_info().currsize,ball_types=obstacle.cache_info().currsize,demand_patterns=sum(len(Z[ki]) for Z in DB.values() for ki in Z)),sort_keys=True,separators=(',',':')))
