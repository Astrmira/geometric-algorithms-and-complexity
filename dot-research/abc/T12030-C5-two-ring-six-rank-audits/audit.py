
from fractions import Fraction as F
from itertools import combinations,permutations
import json,sys,hashlib,gzip,base64
import sympy as sp
from sympy.polys.matrices import DomainMatrix
sys.set_int_max_str_digits(0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return sum(x*x for x in a)
def sgn(x):return 1 if x>0 else -1 if x<0 else 0
def det(A):
    # Independent direct permutation determinant (very small physical minors).
    n=len(A);v=F(0)
    for p in permutations(range(n)):
        s=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));q=F(s)
        for i,j in enumerate(p):q*=A[i][j]
        v+=q
    return v
def fv(a):return list(map(F,a))
def cv(I,O,d):return [(-1)**(j+d+1)*O[I[:j]+I[j+1:]] for j in range(len(I))]

from math import gcd,lcm
def audit(z):
    n0=z['n0'];n=2*n0;d=2;P=[fv(p) for p in z['points']];A=[fv(p) for p in z['P']];a=fv(z['inversion_center']);assert len(P)==n
    W=[];q=[F(1),F(0)]
    for j in range(n0):
        W.append(q);x,y=q;q=[(3*x-4*y)/5,(4*x+3*y)/5]
    assert A==W+[[2*x for x in p] for p in W] and P==[[x/norm(v) for x in v] for p in A for v in [[u-w for u,w in zip(p,a)]]]
    O={I:det([[F(1)]+P[i] for i in I]) for I in combinations(range(n),3)};assert all(O.values())
    old={I:sgn(sum(c*norm(P[i]) for i,c in zip(I,cv(I,O,d)))) for I in combinations(range(n),4)}
    SS=[(tuple(o['Z']),fv(o['h'])) for o in z['circles']];seen=set()
    for Z,h in SS:
        assert Z==tuple(i for i,p in enumerate(P) if norm(p)==dot([F(1)]+p,h)) and norm(h[1:])/4+h[0]>0
        for I in combinations(Z,4):assert old[I]==0 and I not in seen;seen.add(I)
    assert seen=={I for I,s in old.items() if s==0}
    want={tuple(sorted((i,j,k+n0,l+n0))) for i,j in combinations(range(n0),2) for k,l in combinations(range(n0),2) if i+j==k+l}|{tuple(range(n0)),tuple(range(n0,n))}
    assert want=={Z for Z,h in SS}
    R=z['rows'];meta=z['basis'];assert len(R)==sum(len(Z)-3 for Z,h in SS)
    for j,o in enumerate(meta):
        I=tuple(o['I']);Z,h=SS[o['s']];C=cv(I,O,d);assert C==fv(o['C'])
        row=[F(0)]*(2*n)
        for i,c in zip(I,C):row[2*i:2*i+2]=[c*(2*x-y)*F(o['scale']) for x,y in zip(P[i],h[1:])]
        assert row==R[j]
    rank=DomainMatrix.from_Matrix(sp.Matrix(R)).rank();assert rank==4*n0-8==z['rank']
    K=[]
    for k in range(8):
        V=[]
        for i,(x,y) in enumerate(A):
            if k==0:u=[F(1),F(0)]
            elif k==1:u=[F(0),F(1)]
            elif k==2:u=[x,y]
            elif k==3:u=[-y,x]
            elif k==4:u=[x*x-y*y,2*x*y]
            elif k==5:u=[-2*x*y,x*x-y*y]
            elif k==6:u=[F(0),F(0)] if i<n0 else [x/2,y/2]
            else:u=[-(i%n0)*y,(i%n0)*x]
            w=[x-a[0],y-a[1]];r=norm(w)
            V.extend([v/r-2*t*dot(w,u)/(r*r) for v,t in zip(u,w)])
        assert all(dot(row,V)==0 for row in R)
        den=lcm(*(x.denominator for x in V));vv=[int(v*den) for v in V];g=gcd(*map(abs,vv));K.append([v//g for v in vv])
    assert K==z['kernel'] and DomainMatrix.from_Matrix(sp.Matrix(K)).rank()==8
    return dict(n0=n0,circles=len(SS),zero_circuits=len(seen),quotient=len(R),rank=rank,kernel_rank=8,stress_dim=len(R)-rank)
if __name__=='__main__':
    z=json.load(open(sys.argv[1]));print(json.dumps(audit(z),sort_keys=True,separators=(',',':')))
