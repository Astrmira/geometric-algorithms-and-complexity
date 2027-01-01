import json,itertools,math,functools
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text());want=json.loads((root/'results.json').read_text())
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
    H=[[U[i][j]+C[i][j] for j in range(n)] for i in range(n)]
    return max([0]+[a for row in U for a in row]),max([0]+[a for row in C for a in row]),max([1]+[a for row in H for a in row])
def gp(P):
    assert all(P[i][0]<P[i+1][0] for i in range(len(P)-1))
    assert len({y for x,y in P})==len(P)
    assert all(ori(P,*t)!=0 for t in itertools.combinations(range(len(P)),3))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def half(v):return 0 if v[1]>0 or v[1]==0 and v[0]>0 else 1
def cmp(a,b):
    return half(a)-half(b) if half(a)!=half(b) else -cross(a,b)
def cells(P):
    n=len(P);rays=set()
    for i,j in itertools.combinations(range(n),2):
        x=P[j][0]-P[i][0];y=P[j][1]-P[i][1];g=math.gcd(x,y)
        rays.add((x//g,y//g));rays.add((-x//g,-y//g))
    rays=sorted(rays,key=functools.cmp_to_key(cmp));out=[]
    for a,b in zip(rays,rays[1:]+rays[:1]):
        assert cross(a,b)>0
        v=[a[0]+b[0],a[1]+b[1]]
        proj=[v[1]*x-v[0]*y for x,y in P]
        assert len(set(proj))==n
        J=sorted(range(n),key=lambda i:proj[i])
        U=[[0]*n for _ in P];h=0
        for j in range(1,n):
            for i in range(j):
                U[i][j]=max([U[k][i]+1 for k in range(i) if ori(P,J[k],J[i],J[j])>0]+[1])
                h=max(h,U[i][j])
        pos=[J.index(i) for i in range(n)]
        out.append(dict(v=v,order=J,pos=pos,h=h))
    return out
def layer(R):
    return not any(R[i]<R[k]<R[j] or R[j]<R[i]<R[k] for i,j,k in itertools.combinations(range(len(R)),3))
results=[]
for o in I['rayStocks']:
    P=o['P'];gp(P);n=len(P)
    a,_,K=ranks(P);b,_,_=ranks(sorted((y,x) for x,y in P));d,_,_=ranks(P,True)
    assert (a,b,K,d)==(o['a'],o['b'],o['K'],1)
    C=cells(P);assert C==o['cells']
    st=dict(cells=len(C),eligible=0,nonlayer=0,layer=0,faild=0)
    ex=[]
    for i,v in enumerate(C):
        if v['h']>a:continue
        for j,w in enumerate(C):
            if w['h']>b:continue
            st['eligible']+=1
            J=v['order'];R=[-w['pos'][k] for k in J]
            if not layer(R):st['nonlayer']+=1;continue
            st['layer']+=1
            witness=None
            for x,y,z in itertools.combinations(range(n),3):
                if R[x]>R[y]>R[z] and ori(P,J[x],J[y],J[z])>0:
                    witness=[J[x],J[y],J[z]];break
            assert witness is not None
            ex.append(dict(v=i,w=j,cup=witness));st['faild']+=1
    assert ex==o['examples'];results.append(st)
assert results==want['rayStocks']
st=dict(stocks=0,nonlayered=0,maxSize=0)
for o in I['heightTwo']:
    P=o['P'];gp(P);n=len(P)
    a,_,K=ranks(P);b,_,_=ranks(sorted((y,x) for x,y in P));d,_,_=ranks(P,True)
    assert (a,b,K,d)==(o['a'],o['b'],o['K'],1)
    U=[];V=[]
    for i in range(n):
        cin=any(P[j][1]>P[i][1] for j in range(i))
        cout=any(P[i][1]>P[j][1] for j in range(i+1,n))
        assert cin!=cout
        (V if cin else U).append(i)
    assert U==o['U'] and V==o['V']
    A=[P[i] for i in U];B=[P[i] for i in V]
    assert all(A[i][1]<A[i+1][1] for i in range(len(A)-1))
    assert all(B[i][1]<B[i+1][1] for i in range(len(B)-1))
    u,c,_=ranks(A);v,e,_=ranks(B)
    assert u<=a and c<=b-1 and v<=a-1 and e<=b
    assert len(A)<=math.comb(a+b-1,a) and len(B)<=math.comb(a+b-1,a-1)
    assert n<=math.comb(a+b,a)
    st['stocks']+=1;st['nonlayered']+=not layer([y for x,y in P]);st['maxSize']=max(st['maxSize'],n)
assert st==want['heightTwo'],(st,want)
print('exact PASS',results,st)
