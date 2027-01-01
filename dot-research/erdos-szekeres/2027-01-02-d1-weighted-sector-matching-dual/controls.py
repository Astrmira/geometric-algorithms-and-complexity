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
stocks=0;checks=0;pathchecks=0;zero=0;unequal=0
while stocks<120:
    n=rng.randrange(3,9);x=sorted(rng.sample(range(1,200),n));y=rng.sample(range(1,200),n)
    D=data(list(zip(x,y)))
    if D is None:continue
    u,v,H=D;stocks+=1
    for s in range(3):
        for mode in range(2):
            A=[rng.randrange(0,4) for _ in x]
            B=A[:] if mode==0 else [rng.randrange(0,4) for _ in x]
            target=primal(u,v,H,s,A,B)
            assert target==sum(a*b for a,b in zip(A,u))+sum(a*b for a,b in zip(B,v))+matching(u,v,H,s,B,A)
            checks+=1;unequal+=mode;zero+=sum(a==0 or b==0 for a,b in zip(A,B))
        for _ in range(4):
            t=[rng.randrange(0,12) for _ in x];assert scan(u,v,H,s,t)==paths(u,v,H,s,t);pathchecks+=1
print(json.dumps(dict(stocks=stocks,matching_checks=checks,unequal_capacity=unequal,zero_weight_labels=zero,path_cover_checks=pathchecks)))
