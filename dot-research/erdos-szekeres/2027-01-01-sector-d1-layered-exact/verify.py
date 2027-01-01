import json,itertools,math
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text())
want=json.loads((root/'results.json').read_text());S={k:0 for k in want}
def ch(n,k):return math.comb(n,k) if 0<=k<=n else 0
def ori(P,i,j,k):
    a,b,c=P[i],P[j],P[k]
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P,neg=False):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    for i in range(n):
        u=[[0]*n for _ in P];c=[[0]*n for _ in P]
        for j in range(i+1,n):
            if not neg or P[i][1]>P[j][1]:u[i][j]=c[i][j]=1
            for k in range(i+1,j):
                if neg and P[k][1]<P[j][1]:continue
                u[k][j]=max([u[h][k]+1 for h in range(i,k) if u[h][k] and ori(P,h,k,j)>0]+[0])
                c[k][j]=max([c[h][k]+1 for h in range(i,k) if c[h][k] and ori(P,h,k,j)<0]+[0])
            U[i][j]=max(u[k][j] for k in range(i,j))
            C[i][j]=max(c[k][j] for k in range(i,j))
    H=[[U[i][j]+C[i][j] for j in range(n)] for i in range(n)]
    return max([0]+[a for row in U for a in row]),max([0]+[a for row in C for a in row]),max([1]+[a for row in H for a in row])
def verify(o,sharp):
    P=[tuple(map(int,p)) for p in o['P']];n=len(P)
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    assert len({y for x,y in P})==n
    for i,j,k in itertools.combinations(range(n),3):
        assert ori(P,i,j,k)!=0;S['orientations']+=1
    u,c,K=ranks(P)
    d,_,_=ranks(P,True)
    b,_,_=ranks(sorted((y,x) for x,y in P))
    assert dict(a=u,b=b,d=d,K=K)==o['r']
    if sharp:
        a,b,s=o['a'],o['b'],o['s'];assert u<=a
        assert o['r']['b']<=b and K<=a+b+s
        S['sharpStocks']+=1
    else:
        a=u;s=o['s'];assert s==max(0,K-a-b);S['randomStocks']+=1
    assert d<=1
    T=ch(a+b,a)+s*ch(a+b-2,a-1)
    assert n<=T
    if sharp: assert n==T
    bs=[];pos=0
    for m in o['blocks']:
        bs.append(P[pos:pos+m]);pos+=m
    assert pos==n and all(bs)
    for i,B in enumerate(bs):
        assert all(B[j][1]<B[j+1][1] for j in range(len(B)-1))
        for C in bs[i+1:]: assert min(y for x,y in B)>max(y for x,y in C)
    uc=[ranks(B)[:2] for B in bs]
    for i,(ui,ci) in enumerate(uc):
        assert ui<=a-(i>0) and ci<=b-(i+1<len(uc))
        assert len(bs[i])<=ch(ui+ci,ui)
        for j in range(i+1,len(uc)):
            assert ci+uc[j][0]+j-i+1<=K
    S['points']+=n;S['maxStock']=max(S['maxStock'],n)
    S['dirChecks']+=3;S['convexChecks']+=n*(n-1)//2
for o in I['sharp']:verify(o,True)
for o in I['random']:verify(o,False)
for a,b,s,m in itertools.product(range(1,4),range(1,4),range(4),range(1,5)):
    for A in itertools.product(*(range(1 if i else 0,a+1) for i in range(m))):
        for B in itertools.product(*(range(1 if i<m-1 else 0,b+1) for i in range(m))):
            S['deficitTables']+=1
            if any(A[j]+B[i]<j-i+1-s for i,j in itertools.combinations(range(m),2)):continue
            S['deficitFeasible']+=1
            cap=sum(ch(a+b-A[i]-B[i],a-A[i]) for i in range(m))
            assert cap<=ch(a+b,a)+s*ch(a+b-2,a-1)
            if m>=s+2 and m>1:
                ell=max(i+1-A[i] for i in range(m))
                r=min(i+1+B[i] for i in range(m))
                k=max(1,ell-s)
                assert k<=min(m-1-s,r-1)
            S['arithmeticChecks']+=1
assert S==want,(S,want)
print('exact PASS',S)
