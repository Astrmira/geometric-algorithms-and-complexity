from fractions import Fraction as F
from itertools import combinations
import json

def rank(A):
    if not A: return 0
    H=[list(map(F,r)) for r in A]
    r=0
    for k in range(len(H[0])):
        q=next((j for j in range(r,len(H)) if H[j][k]),None)
        if q is None: continue
        H[r],H[q]=H[q],H[r]; v=H[r][k]
        H[r]=[a/v for a in H[r]]
        for j in range(r+1,len(H)):
            if H[j][k]:
                c=H[j][k];H[j]=[x-c*y for x,y in zip(H[j],H[r])]
        r+=1
    return r
def unit(m,i):return tuple(F(j==i) for j in range(m))
def norm(a):return tuple(F(t,sum(a)) for t in a)
def nonzero(l): return {i for i,x in enumerate(l) if x}
def signature(l): return [l[i]*l[j] for i,j in combinations(range(len(l)),2)]
def features(A):
    m=len(A[0]);return [[l[i]*l[j] for i in range(m) for j in range(i,m)] for l in A]
def coeff(A):
    Z=[]
    for n,l in enumerate(A):
        for y in [-2,0,3]:
            Z.append([y*y-n*n-2]+[y*t for t in l]+features([l])[0])
    return Z
def extend(A,m):
    B=A.copy()
    if rank(B)==m-1:return B
    for i in range(m):
        z=unit(m,i)
        if rank(B+[z])>rank(B):B.append(z)
        if rank(B)==m-1:return B
    assert False
def general(A,m):
    B=[]
    for a in A:
        if all(rank(list(T)+[a])==len(T)+1 for T in combinations(B,min(m-1,len(B)))):B.append(a)
    assert len(B)<=rank(features(A))
    return [list(t) for t in combinations(B,m-1)]
def two(A,m):
    B=[a for a in A if len(nonzero(a))>=2]
    full=[a for a in B if len(nonzero(a))==m]
    E=[unit(m,i) for i in range(m)]
    def plane(i):return [e for j,e in enumerate(E) if j!=i]
    if full:
        B0=[a for a in B if a not in full]
        I=set(range(m))
        for l in B0:I-=nonzero(l)
        i=min(I)
        H=[E[i]]+full
        assert rank(H)<=3
        return [plane(i),extend(H,m)]
    basis=[]
    for a in B:
        if rank([signature(x) for x in basis+[a]])>len(basis):basis.append(a)
    supp=[nonzero(a) for a in basis]
    U=set.union(set(),*supp)
    if len(U)<m:
        i=min(set(range(m))-U)
        return [plane(i),plane((i+1)%m)]
    i=min(supp[0]-supp[1]);j=min(supp[1]-supp[0])
    return [plane(i),plane(j)]
def verify(m,mode):
    E=[unit(m,i) for i in range(m)]
    if mode=='coordinate_lines':
        A=E+[norm((a,1,0,0)+(0,)*(m-4)) for a in (1,2,3)]
        A+=[norm((0,0,a,1)+(0,)*(m-4)) for a in (1,2,3)]
    if mode=='two_disjoint_supports':
        assert m==5
        A=E+[norm((1,2,3,0,0)),norm((0,0,0,1,2)),norm((0,0,0,3,1))]
    if mode=='moving_line':
        A=E+[norm((i,)+tuple(range(1,m))) for i in (0,1,2,3,4)]
    if mode=='two_generic_full':
        A=E+[norm((1,)*m),norm(tuple(range(1,m+1)))]
    if mode=='higher_rank':
        assert m==5
        A=E+[norm((i,j,1,0,0)) for i,j in ((1,1),(2,3),(3,4),(4,6),(2,7))]
    b=rank(features(A)); old=rank(coeff(A));assert old==1+m+b
    H=two(A,m) if b<=m+2 else general(A,m)
    assert len(H)<= (2 if b<=m+2 else 70)
    seen=set()
    for L in H:
        t=rank(L);assert t<=m-1
        inds=[i for i,x in enumerate(A) if rank([*L,x])==t];seen.update(inds)
        AA=[A[i] for i in inds]
        if AA:
            assert rank(coeff(AA))<=old-2
    assert len(seen)==len(A)
    return [m,mode,b,old,len(H)]
rs=[verify(m,mode) for m in (4,5,6,7) for mode in ('coordinate_lines','moving_line','two_generic_full')]
rs += [verify(5,mode) for mode in ('two_disjoint_supports','higher_rank')]
print(json.dumps(rs,sort_keys=True))
