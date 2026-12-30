from fractions import Fraction as F
from itertools import combinations
import random,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,s):return tuple(s*x for x in a)
def solve(A,b):
    n=len(A);M=[list(row)+[v] for row,v in zip(A,b)]
    for k in range(n):
        j=next(j for j in range(k,n) if M[j][k]);M[k],M[j]=M[j],M[k]
        p=M[k][k];M[k]=[x/p for x in M[k]]
        for i in range(n):
            if i!=k:
                p=M[i][k];M[i]=[x-p*y for x,y in zip(M[i],M[k])]
    return tuple(r[-1] for r in M)
def det3(A):
    a,b,c=A
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def dependent(v):
    return all(det3([[r[j] for j in idx] for r in v])==0 for idx in combinations(range(4),3))
def trig_stock(n,seed):
    r1,r2=F(3,5),F(4,5)
    R=random.Random(seed);T=sorted(R.sample(range(-70,71),n));coords=[]
    for x in T:
        s=F(x,100);c=(1-s*s)/(1+s*s);d=2*s/(1+s*s);coords.append((c,d))
    U=[(r1*c,r1*d,r2*(c*c-d*d),2*r2*c*d) for c,d in coords]
    supports=0
    for i,j in combinations(range(n),2):
        a,b=coords[i];c,d=coords[j]
        N=((a+c)/r1,(b+d)/r1,-(a*c-b*d)/(2*r2),-(a*d+b*c)/(2*r2))
        h=1+(a*c+b*d)/2
        assert dot(N,U[i])==dot(N,U[j])==h
        for k in range(n):
            if k not in (i,j):assert dot(N,U[k])<h;supports+=1
    return U,supports
def random_tangent(U,seed):
    R=random.Random(seed);T=[]
    for u in U:
        q=tuple(F(R.randint(-30,30)) for _ in range(4));v=sub(q,scale(u,dot(q,u)));assert any(v);T.append(v)
    return T
def star(U,V):
    v=V[0];T=[v]
    for u in U[1:]:
        s=(1-dot(U[0],u))/dot(v,u)
        p=add(U[0],scale(v,s));T.append(sub(p,u))
    return T
def grouped(U):
    n=len(U);T=random_tangent(U,n)
    for i in range(0,n-3,4):
        p=solve(U[i:i+4],[F(1)]*4)
        for j in range(i,i+4):T[j]=sub(p,U[j])
    return T
def audit(U,V,mode,seed,supports):
    n=len(U);assert all(dot(u,u)==1 and dot(u,v)==0 and any(v) for u,v in zip(U,V))
    adj=[set() for _ in U]
    for i,j in combinations(range(n),2):
        if dependent((V[i],V[j],sub(U[j],U[i]))):adj[i].add(j);adj[j].add(i)
    common=[len(adj[i]&adj[j]) for i,j in combinations(range(n),2)]
    assert max(common)<=3
    E=sum(map(len,adj))//2
    assert 2*E*(2*E-n)<=3*n*n*(n-1)
    if mode=='star':assert len(adj[0])==n-1
    if mode=='grouped':
        for i in range(0,n-3,4):assert all(j in adj[k] for j,k in combinations(range(i,i+4),2))
    if mode=='sharp':assert max(common)==3 and E==8
    return dict(mode=mode,seed=seed,macros=n,strict_macro_pair_comparisons=supports,tangent_rank_checks=n*(n-1)//2,rank_deficient_edges=E,max_degree=max(map(len,adj)),max_common_neighbors=max(common))
if __name__=='__main__':
    p=(F(5,3),0,0,0)
    U=[(F(3,5),F(4,5),0,0),(F(3,5),-F(4,5),0,0),(F(3,5),0,F(4,5),0),(F(3,5),0,0,F(4,5)),(-F(1),0,0,0)]
    # Exact rank-four simplex; every macro pair strict support.
    p0=U[0];A=[sub(u,p0) for u in U[1:]];assert solve(A,[F(1)]*4)
    print(json.dumps(audit(U,[sub(p,u) for u in U[:4]]+[(F(0),F(1),F(0),F(0))],'sharp',0,0)))
    for n in (8,12,20,28):
        U,s=trig_stock(n,777+n)
        for mode,V in [('random',random_tangent(U,n)),('star',star(U,random_tangent(U,n))),('grouped',grouped(U))]:
            print(json.dumps(audit(U,V,mode,777+n,s)))
