import json,itertools,math
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text());want=json.loads((root/'results.json').read_text());S={k:0 for k in want}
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
            U[i][j]=max(u[k][j] for k in range(i,j));C[i][j]=max(c[k][j] for k in range(i,j))
    return (max([0]+[a for row in U for a in row]),max([0]+[a for row in C for a in row]),max([1]+[U[i][j]+C[i][j] for i in range(n) for j in range(n)]))
def test(o,sharp):
    P=[tuple(map(int,p)) for p in o['P']];n=len(P)
    assert all(P[i][0]<P[i+1][0] for i in range(n-1));assert len({y for x,y in P})==n
    for i,j,k in itertools.combinations(range(n),3):
        S['orientations']+=1;assert ori(P,i,j,k)
    a,_,K=ranks(P);b,_,_=ranks(sorted((y,x) for x,y in P));d,_,_=ranks(P,True)
    r=o['r'];assert [a,b,K,d]==[r[k] for k in ['a','b','K','d']] and d<=1
    if sharp:
        assert a<=o['a'] and b<=o['b'];a=o['a'];b=o['b'];S['sharp']+=1
    else:S['random']+=1
    inc=[any(P[j][1]>P[i][1] for j in range(i)) for i in range(n)]
    out=[any(P[i][1]>P[j][1] for j in range(i+1,n)) for i in range(n)]
    Z=[i for i in range(n) if not inc[i] and not out[i]]
    cr=[1]*n
    for i in range(n):
        cr[i]=max([cr[j]+1 for j in range(i) if P[j][1]>P[i][1]]+[1])
    h=max(cr);levels=[[] for _ in range(h)]
    for i in range(n):
        if inc[i] or out[i]:levels[(1 if not inc[i] else h if not out[i] else cr[i])-1].append(i)
    assert [h,Z,levels]==[r[k] for k in ['h','Z','levels']]
    edge=[[None]*n for _ in P]
    for i in range(n-2,-1,-1):
        for j in range(i+1,n):
            if P[i][1]>=P[j][1]:continue
            u=max([edge[j][k][0]+1 for k in range(j+1,n) if edge[j][k] and ori(P,i,j,k)>0]+[1])
            c=max([edge[j][k][1]+1 for k in range(j+1,n) if edge[j][k] and ori(P,i,j,k)<0]+[1])
            edge[i][j]=(u,c)
    D=[[max([c for u,c in row if u>k]+[0]) for k in range(a)] for row in (list(filter(None,x)) for x in edge)]
    assert D==r['D'];M={}
    for i,H in enumerate(D):
        S['idealChecks']+=1;M.setdefault(tuple(H),[]).append(i)
        assert H[0]<=b
        for j in range(i+1,n):
            if edge[i][j]:
                u,c=edge[i][j];assert D[j][u-1]<c
    for H,J in M.items():
        assert len(J)<=h
        if len(J)>1:
            S['duplicateClasses']+=1;assert H[0]<=b-1 and H[-1]==0
    F=ch(a+b,a);G=ch(a+b-2,a-1)
    if h==1:assert n<=F and len(Z)==n
    else:
        assert n<=F+(h-1)*G and n<=F+(h-2)*G+min(len(Z),G)
        for i,J in enumerate(levels):
            Q=[P[j] for j in J];u,c,_=ranks(Q)
            assert all(Q[k][1]<Q[k+1][1] for k in range(len(Q)-1))
            assert u<=a-(i>0) and c<=b-(i<h-1)
            S['levelChecks']+=1
    if sharp:
        assert h==o['h'] and len(Z)==o['z'] and K==a+b+h-2+bool(Z)
        assert n==F+(h-2)*G+len(Z)
        pos=0;B=[]
        for l in o['blocks']:B.append(P[pos:pos+l]);pos+=l
        assert pos==n and len(B)==h+1 and len(B[0])==len(Z)
        # All ordinary B indices are decreasing between center blocks.
        for i in range(1,len(B)):
            for j in range(i+1,len(B)):
                assert min(y for x,y in B[i])>max(y for x,y in B[j])
        # W is B with all others; early W->B1 slopes exceed, later W->Bk
        # slopes are below all internal slopes in the entire stock.
        from fractions import Fraction
        internal=[Fraction(q[1]-p[1],q[0]-p[0]) for L in B for p,q in itertools.combinations(L,2)]
        assert all(s>0 for s in internal)
        for p in B[0]:
            for q in B[1]:
                v=Fraction(q[1]-p[1],q[0]-p[0]);assert v>0 and all(v>s for s in internal)
            for L in B[2:]:
                for q in L:
                    v=Fraction(q[1]-p[1],q[0]-p[0]);assert v>0 and all(v<s for s in internal)
    S['coefs']+=1;S['points']+=n;S['maxStock']=max(S['maxStock'],n);S['maxHeight']=max(S['maxHeight'],h)
for o in I['sharp']:test(o,True)
for o in I['random']:test(o,False)
assert S==want,(S,want)
print('exact PASS',S)
