from fractions import Fraction as F
from itertools import combinations,permutations
from math import gcd,lcm
import random,json
def det(A):
    M=[list(r) for r in A];N=len(M);p=1;sgn=1
    for k in range(N-1):
        j=next((j for j in range(k,N) if M[j][k]),None)
        if j is None:return 0
        if j!=k:M[k],M[j]=M[j],M[k];sgn=-sgn
        x=M[k][k]
        for i in range(k+1,N):
            for j in range(k+1,N):
                v=M[i][j]*x-M[i][k]*M[k][j];assert v%p==0
                M[i][j]=v//p
        p=x
        for i in range(k+1,N):M[i][k]=0
    return sgn*M[-1][-1]
def chart(sign,v,den=64):
    q=sum(x*x for x in v);D=den**2+q
    return (D,sign*(den**2-q),*(2*den*x for x in v))
def point(row):return tuple(F(x,row[0]) for x in row[1:])
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def section(a,b):
    assert a[0]<0<b[0];t=-a[0]/(b[0]-a[0])
    v=tuple((1-t)*x+t*y for x,y in zip(a,b));assert v[0]==0
    return v[1:]
def segment_touch_nonendpoint(a,b,c,d):
    # Exact segment intersection in R3. Return True for any intersection
    # except a shared endpoint. Parallel overlap tested on a nonzero coordinate.
    u=sub(b,a);v=sub(d,c);w=sub(c,a);uv=cross(u,v)
    q=dot(uv,uv)
    if q:
        if dot(w,uv):return False
        t=dot(cross(w,v),uv)/q;s=dot(cross(w,u),uv)/q
        if 0<=t<=1 and 0<=s<=1:return not (t in (0,1) and s in (0,1))
        return False
    if any(cross(w,u)):return False
    k=next(i for i,x in enumerate(u) if x)
    l,r=sorted((F(c[k]-a[k],u[k]),F(d[k]-a[k],u[k])))
    left,right=max(F(0),l),min(F(1),r)
    if left<right:return True
    if left>right:return False
    return not (left in (0,1) and left in (l,r))
def make(k,seed):
    R=random.Random(seed)
    P=[chart(s,[R.randint(-10,10) for _ in range(3)]) for s in (-1,1) for _ in range(k)]
    P0=list(map(point,P)); assert len(set(P0))==2*k
    assert all(dot(p,p)==1 for p in P0)
    facets=[];tets=[];signs=0
    for ids in combinations(range(2*k),4):
        A=[P[x] for x in ids]
        z=[det(A+[P[x]]) for x in range(2*k) if x not in ids];signs+=len(z)
        if all(x>0 for x in z) or all(x<0 for x in z):
            facets.append(ids)
            if ids[1]<k<=ids[2]: tets.append((ids[0],ids[1],ids[2]-k,ids[3]-k))
    S={(i,j):section(P0[i],P0[k+j]) for i in range(k) for j in range(k)}
    assert len(set(S.values()))==k*k # generic actual crossing edges and nonedges
    # Both diagonals in each face meet in strict interior. Distinct facet
    # interiors do not meet, including between the two possible diagonals.
    diag=[];intra=0
    for i,j,a,b in tets:
        q=[S[x] for x in ((i,a),(j,b),(i,b),(j,a))]
        assert segment_touch_nonendpoint(*q);intra+=1
        diag.append(((i,a),(j,b)));diag.append(((i,b),(j,a)))
    tests=0
    for p,q in combinations(range(len(diag)),2):
        if p//2==q//2:continue
        a,b=diag[p];c,d=diag[q]
        assert not segment_touch_nonendpoint(S[a],S[b],S[c],S[d]);tests+=1
    # Obtain exact counts for each bijection, plus the same-identity matching.
    best=0;tot=0;identity=None
    for pi in permutations(range(k)):
        edges=[(i,j) for i,j,a,b in tets if {pi[i],pi[j]}=={a,b}]
        assert len(edges)==len(set(edges))
        assert len(edges)<=3*k-6
        tot+=1;best=max(best,len(edges))
        if pi==tuple(range(k)):identity=len(edges)
    return dict(k=k,seed=seed,actual_vertices=2*k,facet_count=len(facets),tetra_22=len(tets),determinants=signs,interior_diagonal_crossings=intra,distinct_face_no_interior_crossings=tests,bijections=tot,maximum_matched_edges=best,identity_matched_edges=identity)
if __name__=='__main__':
    for k in (4,5,6,7,8):
        for s in range(3):
            print(json.dumps(make(k,500*k+s)),flush=True)
