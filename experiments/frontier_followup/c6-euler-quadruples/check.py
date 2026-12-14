from itertools import combinations
from fractions import Fraction as F
from random import Random
from collections import defaultdict,Counter
rr=Random(1958)
for trial in range(500):
    Y=rr.sample(range(-10000,10001),15)
    C=[(i+1,Y[i]) for i in range(15)]
    L=[];H=[]
    for r in range(3):
        for i,j in combinations(range(5*r,5*r+5),2):
            x,y=C[i];X,Y2=C[j];s=F(Y2-y,X-x)
            L.append((s,y-s*x));H.append((i,j))
    if len(set(z[0] for z in L))!=30:continue
    P=defaultdict(set)
    for i,j in combinations(range(30),2):
        m,b=L[i];n,c=L[j];x=(c-b)/(m-n);y=m*x+b
        P[x,y].update((i,j))
    if Counter(map(len,P.values()))!={2:345,4:15}:continue
    assert {p for p,q in P.items() if len(q)==4}==set(C)
    break
else: raise AssertionError('no generic example')
x=F(100000)
assert x not in {p[0] for p in P}
for j,(s,b) in enumerate(L):
    p=x,s*x+b
    assert p not in P
    P[p]={j}
O=[]
for comp in range(3):
    G=defaultdict(list)
    for i,(x,y) in enumerate(H):
        if x//5!=comp:continue
        G[x].append((y,i));G[y].append((x,i))
    used=set();stack=[(comp*5,None)];ms=[]
    while stack:
        x,j=stack[-1]
        while G[x] and G[x][-1][1] in used:G[x].pop()
        if G[x]:
            y,i=G[x].pop();used.add(i);stack.append((y,i))
        else:
            stack.pop()
            if j is not None:ms.append(j)
    assert len(used)==10 and len(ms)==10
    O.extend(reversed(ms))
I={j:i for i,j in enumerate(O)}
for S in P.values():
    V=sorted(I[j] for j in S)
    if len(V)==4:
        l,r=next((l,r) for l,r in zip(V,V[1:]) if r==l+1)
        V1=[z for z in V if z not in (l,r)]
        f=lambda t:(t-l)*(t-r)*((t-V1[0])*(t-V1[1]))**2
    elif len(V)==2:
        f=lambda t:((t-V[0])*(t-V[1]))**2
    else:
        f=lambda t:(t-V[0])**2
    assert all(f(I[j])==0 if j in S else f(I[j])>0 for j in range(30))
print('trial',trial,'rational center ordinates',[y for x,y in C])
print('actual lines',len(L),'private/double/quad',dict(sorted(Counter(map(len,P.values())).items())))
print('all exact degree-six support signs',len(P)*len(L))
