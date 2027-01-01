import json,itertools,math
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text());want=json.loads((root/'results.json').read_text());S={k:0 for k in want}
def ori(P,i,j,k):
    a,b,c=P[i],P[j],P[k]
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    for i in range(n):
        u=[[0]*n for _ in P];c=[[0]*n for _ in P]
        for j in range(i+1,n):
            u[i][j]=c[i][j]=1
            for k in range(i+1,j):
                u[k][j]=max([u[h][k]+1 for h in range(i,k) if u[h][k] and ori(P,h,k,j)>0]+[0])
                c[k][j]=max([c[h][k]+1 for h in range(i,k) if c[h][k] and ori(P,h,k,j)<0]+[0])
            U[i][j]=max(u[k][j] for k in range(i,j));C[i][j]=max(c[k][j] for k in range(i,j))
    return max([0]+[a for row in U for a in row]),max([0]+[a for row in C for a in row]),max([1]+[U[i][j]+C[i][j] for i in range(n) for j in range(n)])
def test(o,sharp):
    P=[tuple(map(int,p)) for p in o['P']];n=len(P)
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    assert len({y for x,y in P})==n
    for i,j,k in itertools.combinations(range(n),3):
        S['orientations']+=1;assert ori(P,i,j,k)
    a,_,K=ranks(P);b,_,_=ranks(sorted((y,x) for x,y in P))
    assert [a,b,K]==[o['r'][k] for k in ['a','b','K']]
    if sharp:
        assert a<=o['a'] and b<=o['b'];a=o['a'];b=o['b'];assert K==a+b+1
        S['sharp']+=1
    else:S['random']+=1
    U=[];V=[];Z=[]
    for i in range(n):
        cin=any(P[j][1]>P[i][1] for j in range(i))
        cout=any(P[i][1]>P[j][1] for j in range(i+1,n))
        assert not(cin and cout)
        (V if cin else U if cout else Z).append(i)
    assert [U,V,Z]==[o['r'][k] for k in ['U','V','Z']]
    edge=[[None]*n for _ in P]
    for i in range(n-2,-1,-1):
        for j in range(i+1,n):
            if P[i][1]>=P[j][1]:continue
            u=max([edge[j][k][0]+1 for k in range(j+1,n) if edge[j][k] and ori(P,i,j,k)>0]+[1])
            c=max([edge[j][k][1]+1 for k in range(j+1,n) if edge[j][k] and ori(P,i,j,k)<0]+[1])
            edge[i][j]=(u,c)
    D=[[max([c for u,c in row if u>k]+[0]) for k in range(a)] for row in (list(filter(None,r)) for r in edge)]
    assert D==o['r']['D'];M={}
    for i,h in enumerate(D):
        S['ideals']+=1;assert h[0]<=b
        M.setdefault(tuple(h),[]).append(i)
        for j in range(i+1,n):
            if edge[i][j]:
                u,c=edge[i][j];assert D[j][u-1]<c
    for h,J in M.items():
        assert len(J)<=2
        if len(J)==2:
            S['duplicates']+=1
            assert J[0] in U and J[1] in V and h[0]<=b-1 and h[-1]==0
    cap=math.comb(a+b,a)+math.comb(a+b-2,a-1)
    assert n<=cap
    if sharp:
        assert n==cap
        w,u,v=o['blocks']
        assert w+u+v==n and list(range(w))==Z and list(range(w,w+u))==U and list(range(w+u,n))==V
        for start,end in [(0,w),(w,w+u),(w+u,n)]:
            for i,j in itertools.combinations(range(start,end),2):
                dx=P[j][0]-P[i][0];dy=P[j][1]-P[i][1]
                assert dx<dy<2*dx
        for i in Z:
            for j in U:assert P[j][1]-P[i][1]>2*(P[j][0]-P[i][0])
            for j in V:assert 0<P[j][1]-P[i][1]<P[j][0]-P[i][0]
        for i in U:
            for j in V:assert P[i][1]>P[j][1]
    S['coefs']+=1;S['points']+=n;S['maxStock']=max(S['maxStock'],n)
for o in I['sharp']:test(o,True)
for o in I['random']:test(o,False)
assert S==want,(S,want)
print('exact PASS',S)
