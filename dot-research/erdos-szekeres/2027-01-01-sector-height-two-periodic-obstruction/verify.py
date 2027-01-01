import json,itertools
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text());R=json.loads((root/'results.json').read_text())
def ori(P,i,j,k):
    a,b,c=P[i],P[j],P[k]
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def brute(P):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P];gp=0
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    assert len({y for x,y in P})==n
    for t in itertools.combinations(range(n),3):
        assert ori(P,*t);gp+=1
    for k in range(1,n+1):
        for J in itertools.combinations(range(n),k):
            s=[ori(P,*J[i:i+3]) for i in range(k-2)]
            if all(x>0 for x in s):U[J[0]][J[-1]]=max(U[J[0]][J[-1]],k-1)
            if all(x<0 for x in s):C[J[0]][J[-1]]=max(C[J[0]][J[-1]],k-1)
    return dict(U=U,C=C,a=max(map(max,U)),K=max([1]+[U[i][j]+C[i][j] for i,j in itertools.combinations(range(n),2)]),gp=gp)
for z,o in enumerate(I['cases']):
    P=o['P'];n=len(P);r=brute(P);sw=brute(sorted((y,x) for x,y in P))
    assert r==R[z]['r'] and sw==R[z]['sw']
    assert (r['a'],sw['a'],r['K'])==(o['a'],o['b'],o['K'])
    U=[];V=[];Z=[]
    for i in range(n):
        ci=any(P[j][1]>P[i][1] for j in range(i));co=any(P[i][1]>P[j][1] for j in range(i+1,n))
        assert not(ci and co);(V if ci else U if co else Z).append(i)
    assert (U,V,Z)==(R[z]['U'],R[z]['V'],R[z]['Z'])
    if z==0:
        assert r['C'][0][8]==r['C'][1][10]==4 and r['U'][0][10]==4
    else:
        vals=[r['U'][1][13],r['C'][0][13],r['U'][0][16],r['C'][1][16]]
        assert vals==[4,4,4,5] and sum(vals)==17>2*o['K']
        for key,J in I['witnesses'].items():
            typ,i,j=key.split('_');i=int(i);j=int(j)
            assert (J[0],J[-1])==(i,j)
            assert all(ori(P,*t)>0 if typ=='U' else ori(P,*t)<0 for t in zip(J,J[1:],J[2:]))
            assert len(J)-1==r[typ][i][j]
            assert ['B' if P[y][1]>P[x][1] else 'C' for x,y in zip(J,J[1:])]==I['types'][key]
    print('exact PASS',z,n,o['a'],o['b'],o['K'])
