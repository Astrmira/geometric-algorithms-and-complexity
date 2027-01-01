
from fractions import Fraction as F
from itertools import combinations,product
from math import gcd,lcm,comb
import random,json,sys,gzip,base64,hashlib
sys.set_int_max_str_digits(0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def sg(x):return (x>0)-(x<0)
def det(A):
    M=[list(map(F,row)) for row in A];n=len(M);s=F(1)
    for j in range(n):
        i=next((i for i in range(j,n) if M[i][j]),None)
        if i is None:return F(0)
        if i!=j:M[i],M[j]=M[j],M[i];s=-s
        p=M[j][j];s*=p
        for k in range(j+1,n):
            if M[k][j]:
                c=M[k][j]/p
                for l in range(j+1,n):M[k][l]-=c*M[j][l]
    return s
def solve(A,b):
    n=len(A);M=[list(map(F,row))+[F(v)] for row,v in zip(A,b)]
    for i in range(n):
        j=next(j for j in range(i,n) if M[j][i]);M[i],M[j]=M[j],M[i]
        p=M[i][i];M[i]=[x/p for x in M[i]]
        for j in range(n):
            if j!=i:
                c=M[j][i]
                if c:M[j]=[x-c*y for x,y in zip(M[j],M[i])]
    t=[row[-1] for row in M];assert all(dot(row,t)==v for row,v in zip(A,b));return t
def circle(P,J):
    return solve([[F(1)]+P[i] for i in J],[norm(P[i]) for i in J])
def cospheres(P):
    d=len(P[0]);n=len(P);O={I:det([[F(1)]+P[i] for i in I]) for I in combinations(range(n),d+1)}
    if not all(O.values()):return None,None
    Z={}
    for J in O:
        h=circle(P,J);S=tuple(i for i,p in enumerate(P) if norm(p)-dot([F(1)]+p,h)==0)
        if len(S)>=d+2:
            assert norm(h[1:])/4+h[0]>0
            if S in Z:assert Z[S]==h
            Z[S]=h
    return sorted(Z.items()),O
def Cvec(I,O):
    d=len(I)-2
    return [(-1)**(j+d+1)*O[I[:j]+I[j+1:]] for j in range(len(I))]
def rowbasis(P,SS,O):
    d=len(P[0]);n=len(P);rows=[];meta=[]
    for s,(Z,h) in enumerate(SS):
        J=Z[:d+1]
        for i in Z[d+1:]:
            I=tuple(sorted(J+(i,)));C=Cvec(I,O)
            assert sum(C)==0 and all(sum(c*P[j][k] for j,c in zip(I,C))==0 for k in range(d))
            rr=[F(0)]*(d*n)
            for j,c in zip(I,C):rr[j*d:(j+1)*d]=[c*(2*x-y) for x,y in zip(P[j],h[1:])]
            D=lcm(*(v.denominator for v in rr));raw=[int(v*D) for v in rr];g=gcd(*map(abs,raw));assert g
            scale=F(D,g);row=[v//g for v in raw]
            assert [scale*v for v in rr]==row
            rows.append(row);meta.append(dict(s=s,I=I,extra=i,C=list(map(str,C)),scale=str(scale)))
    return rows,meta
def echelon(rows):
    m=len(rows);B={};first=None
    for i,row in enumerate(rows):
        v=list(map(F,row));c=[F(int(j==i)) for j in range(m)]
        for j in sorted(B):
            if v[j]:
                x=v[j];w,t=B[j];v=[a-x*b for a,b in zip(v,w)];c=[a-x*b for a,b in zip(c,t)]
        if not any(v):
            assert all(sum(x*r[j] for x,r in zip(c,rows))==0 for j in range(len(row)))
            if first is None:first=c
            continue
        j=next(j for j,x in enumerate(v) if x);x=v[j];B[j]=([a/x for a in v],[a/x for a in c])
    return len(B),sorted(B),first

def make(n0):
    z=(F(1),F(0));W=[]
    for k in range(n0):
        W.append(list(z));x,y=z;z=((3*x-4*y)/5,(4*x+3*y)/5)
    assert len(set(map(tuple,W)))==n0
    P=W+[[2*x for x in w] for w in W]
    rng=random.Random(2027+n0)
    for rep in range(20):
        a=[F(rng.randint(-50,50),rng.randint(11,23)),F(rng.randint(-50,50),rng.randint(11,23))]
        if a in P:continue
        Q=[[x/norm(w) for x in w] for p in P for w in [[x-y for x,y in zip(p,a)]]];SS,O=cospheres(Q)
        if SS is not None:break
    else:assert False
    want={tuple(sorted((i,j,k+n0,l+n0))) for i,j in combinations(range(n0),2) for k,l in combinations(range(n0),2) if i+j==k+l}
    want|={tuple(range(n0)),tuple(range(n0,2*n0))}
    assert want=={Z for Z,h in SS}
    rows,meta=rowbasis(Q,SS,O);rank,piv,dep=echelon(rows)
    assert rank==4*n0-8
    # Eight explicit independent kernel fields, push forward through fixed inversion.
    U=[]
    for type in range(8):
        V=[]
        for i,(x,y) in enumerate(P):
            if type==0:u=[F(1),F(0)]
            elif type==1:u=[F(0),F(1)]
            elif type==2:u=[x,y]
            elif type==3:u=[-y,x]
            elif type==4:u=[x*x-y*y,2*x*y]
            elif type==5:u=[-2*x*y,x*x-y*y]
            elif type==6:u=[F(0),F(0)] if i<n0 else [x/2,y/2]
            else:u=[-(i%n0)*y,(i%n0)*x]
            w=[x-a[0],y-a[1]];z=norm(w)
            V.extend([v/z-2*t*dot(w,u)/(z*z) for v,t in zip(u,w)])
        assert all(dot(row,V)==0 for row in rows)
        D=lcm(*(x.denominator for x in V));V=[int(x*D) for x in V];g=gcd(*map(abs,V));U.append([x//g for x in V])
    rr,_,dep0=echelon(U);assert rr==8 and dep0 is None
    return dict(n0=n0,P=[[str(x) for x in p] for p in P],inversion_center=list(map(str,a)),points=[[str(x) for x in p] for p in Q],circles=[dict(Z=Z,h=list(map(str,h))) for Z,h in SS],rows=rows,basis=meta,rank=rank,pivots=piv,kernel=U,counts=dict(circles=len(SS),quotient=len(rows),physical_rank=rank,stress_dim=len(rows)-rank,kernel_rank=rr))
n0=int(sys.argv[1]);z=make(n0);x=(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(n0=n0,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),counts=z['counts']),sort_keys=True,separators=(',',':')))
