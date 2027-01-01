import json,itertools
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text())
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
            U[i][j]=max(u[k][j] for k in range(i,j));C[i][j]=max(c[k][j] for k in range(i,j))
    return (max([0]+[a for row in U for a in row]),max([0]+[a for row in C for a in row]),max([1]+[U[i][j]+C[i][j] for i in range(n) for j in range(n)]))
def mutate(P,o):
    x,y,d=o['replace'];q=o['delete']
    return sorted([(a*d,b*d) for i,(a,b) in enumerate(P) if i!=q]+[(x,y)])
def check(P,o):
    n=len(P);assert n==20
    assert len({x for x,y in P})==n and len({y for x,y in P})==n
    assert all(ori(P,*t) for t in itertools.combinations(range(n),3))
    a,_,K=ranks(P);b,_,_=ranks(sorted((y,x) for x,y in P));d,_,_=ranks(P,True)
    assert (a,b,K,d)==(3,3,6,1)
    assert any(P[i][1]<P[k][1]<P[j][1] or P[j][1]<P[i][1]<P[k][1] for i,j,k in itertools.combinations(range(n),3))
    h=[1]*n;Z=[]
    for i in range(n):
        h[i]=max([h[j]+1 for j in range(i) if P[j][1]>P[i][1]]+[1])
        if not any(P[j][1]>P[i][1] for j in range(i)) and not any(P[i][1]>P[j][1] for j in range(i+1,n)):Z.append(i)
    if 'expected' in o: assert o['expected']['h']==max(h) and o['expected']['Z']==Z
    vx,vy=map(int,o['dir'])
    T=sorted((vy*x-vx*y,vx*x+vy*y) for x,y in P)
    assert len({x for x,y in T})==n
    u,c,_=ranks(T)
    assert (u,c)==(3,3)
    return max(h),len(Z)
P0=[tuple(p) for p in I['base']];first=[];second=[];stats={}
for o in I['first']:
    P=mutate(P0,o);r=check(P,o);first.append(P);stats[str(r)]=stats.get(str(r),0)+1
bases=[first[i] for i in I['baseIndices']]
for o in I['second']:
    P=mutate(bases[o['base']],o);r=check(P,o);second.append(P);stats[str(r)]=stats.get(str(r),0)+1
assert len(first)==20 and len(second)==207
assert len({tuple(P) for P in first+second})==225
rr=I['reservoir'];s=dict(deletions=0,cells=0,survivorCells=0,compactNonlayered=0,retained=0)
for row in rr['entries']:
    L,V,samples,cells,target=row['geometry']
    assert cells==target and sum(row['counts'])==cells
    assert len(row['stock'])<=12 and len(row['stock'])<=row['compactCount']<=row['counts'][0]
    s['deletions']+=1;s['cells']+=cells;s['survivorCells']+=row['counts'][0];s['compactNonlayered']+=row['compactCount'];s['retained']+=len(row['stock'])
assert s==rr['stats']
print('exact PASS',len(first),len(second),'unique',225,'profiles',stats,'reservoir',s)
