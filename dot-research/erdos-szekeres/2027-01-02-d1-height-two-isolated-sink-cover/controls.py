import random,itertools,functools,json
rng=random.Random(817219)
def data(P):
    n=len(P)
    def ori(i,j,k):
        a,b,c=P[i],P[j],P[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    if any(ori(*T)==0 for T in itertools.combinations(range(n),3)):return
    if any(P[i][1]>P[j][1]>P[k][1] and ori(i,j,k)>0 for i,j,k in itertools.combinations(range(n),3)):return
    H=[[0]*n for _ in P];u=[0]*n;v=[0]*n;d=[0]*n
    for s in range(n):
        U=[[0]*n for _ in P];C=[[0]*n for _ in P]
        for j in range(s+1,n):
            U[s][j]=C[s][j]=1
            for i in range(s+1,j):
                U[i][j]=max([0]+[U[k][i]+1 for k in range(s,i) if U[k][i] and ori(k,i,j)>0])
                C[i][j]=max([0]+[C[k][i]+1 for k in range(s,i) if C[k][i] and ori(k,i,j)<0])
            a=max(U[i][j] for i in range(s,j));b=max(C[i][j] for i in range(s,j))
            H[s][j]=a+b;u[j]=max(u[j],a)
    B=[[0]*n for _ in P];D=[[0]*n for _ in P]
    for i in range(n-2,-1,-1):
        for j in range(i+1,n):
            if P[i][1]<P[j][1]:
                B[i][j]=max([1]+[B[j][k]+1 for k in range(j+1,n) if B[j][k] and ori(i,j,k)<0]);v[i]=max(v[i],B[i][j])
            else:
                D[i][j]=max([1]+[D[j][k]+1 for k in range(j+1,n) if D[j][k] and ori(i,j,k)>0]);d[i]=max(d[i],D[i][j])
    return u,[a+b for a,b in zip(v,d)],H

def primal(u,v,H,s,A,B):
    n=len(u);K=max(2,*u,*v,*(x for row in H for x in row))
    states={tuple(v):0}
    for j in range(n-1,-1,-1):
        nxt={}
        for f,b in states.items():
            for e in range(u[j],K+1):
                g=tuple(max(f[i],H[i][j]-s-e) for i in range(j))
                z=b+A[j]*e+B[j]*f[j]
                nxt[g]=min(nxt.get(g,z),z)
        states=nxt
    return states[()]

def matching(u,v,H,s,row,col):
    n=len(u);g=[[H[i][j]-s-v[i]-u[j] for j in range(n)] for i in range(n)]
    @functools.lru_cache(None)
    def rec(i,C):
        if i==n:return 0
        best=rec(i+1,C)
        js=[j for j in range(i+1,n) if g[i][j]>0 and C[j]]
        def visit(k,left,D,reward):
            nonlocal best
            if k==len(js) or left==0:
                best=max(best,reward+rec(i+1,tuple(D)));return
            j=js[k]
            for x in range(min(left,D[j])+1):
                D[j]-=x;visit(k+1,left-x,D,reward+x*g[i][j]);D[j]+=x
        visit(0,row[i],list(C),0)
        return best
    return rec(0,tuple(col))

def scan(u,v,H,s,t):
    E=[]
    for j in range(len(t)):
        E.append(max([u[j]]+[E[i]-t[i]+H[i][j]-s for i in range(j)]))
    return all(E[i]+v[i]<=t[i] for i in range(len(t)))
def paths(u,v,H,s,t):
    n=len(t)
    for b in range(1,1<<n):
        J=[i for i in range(n) if b>>i&1]
        if sum(t[i] for i in J)<u[J[0]]+v[J[-1]]+sum(H[i][j]-s for i,j in zip(J,J[1:])):return False
    return True
from math import comb
def C(n,k):return comb(n,k) if n>=0 and 0<=k<=n else 0
def maximize(u,v,H,A,B,s=0):
    n=len(u);K=max(2,*u,*v,*(x for row in H for x in row));states={tuple(min(x,B+1) for x in v):0}
    for j in range(n-1,-1,-1):
        nxt={}
        for f,z in states.items():
            nxt[f[:j]]=max(nxt.get(f[:j],-1),z)
            if f[j]<=B:
                for e in range(u[j],min(A,K)+1):
                    k=tuple(min(B+1,max(f[i],H[i][j]-s-e)) for i in range(j))
                    a=z+C(A+B-e-f[j],A-e)
                    nxt[k]=max(nxt.get(k,-1),a)
        states=nxt
    return states[()]
def cover_size(edges,weights):
    V=sorted(set(i for e in edges for i in e));best=sum(weights[i] for i in V)
    for m in range(1<<len(V)):
        S={V[i] for i in range(len(V)) if m>>i&1}
        if all(i in S or j in S for i,j in edges):best=min(best,sum(weights[i] for i in S))
    return best
stocks=0;checks=0;positive=0;nonempty=0;isolated=0;phases=0
while stocks<180:
    n=rng.randrange(3,10);x=sorted(rng.sample(range(1,1000),n));y=rng.sample(range(1,1000),n)
    if any(y[i]>y[j]>y[k] for i,j,k in itertools.combinations(range(n),3)):continue
    D=data(list(zip(x,y)))
    if D is None:continue
    u,v,H=D;W=[];V=[];S=[]
    for i in range(n):
        incoming=any(y[j]>y[i] for j in range(i));outgoing=any(y[i]>y[j] for j in range(i+1,n))
        assert not(incoming and outgoing)
        if incoming:V.append(i)
        elif outgoing:S.append(i)
        else:W.append(i)
    edges=[]
    for i in range(n):
        for j in range(i+1,n):
            g=H[i][j]-v[i]-u[j];assert g<=1
            if g>0:assert i in W and j in V;edges.append((i,j))
    positive+=len(edges);nonempty+=bool(edges);isolated+=len(W);stocks+=1
    K=max(2,*u,*v,*(z for r in H for z in r))
    for _ in range(8):
        A=rng.randrange(K+2);B=rng.randrange(K+2);N=A+B
        base=[C(N-u[i]-v[i],A-u[i]) for i in range(n)]
        weights=[0]*n
        for i in W:weights[i]=base[i]-C(N-u[i]-v[i]-1,A-u[i])
        for j in V:weights[j]=base[j]-C(N-u[j]-v[j]-1,A-u[j]-1)
        assert all(x>=0 for x in weights)
        assert maximize(u,v,H,A,B)==sum(base)-cover_size(edges,weights)
        assert maximize(u,v,H,A,B,1)==sum(base)
        checks+=1;phases+=1
print(json.dumps(dict(stocks=stocks,positive_edges=positive,nonempty_graphs=nonempty,isolated_labels=isolated,cover_checks=checks,surplus_one_checks=phases)))
