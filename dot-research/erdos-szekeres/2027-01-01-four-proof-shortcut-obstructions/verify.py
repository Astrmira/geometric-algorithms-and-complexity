import json,itertools
from fractions import Fraction
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text())
R=json.loads((root/'results.json').read_text())
def ranks(P,J=None):
    n=len(P); J=list(range(n)) if J is None else J
    U=[[0]*n for _ in range(n)]; C=[[0]*n for _ in range(n)]
    def ori(i,j,k):
        a,b,c=P[i],P[j],P[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    assert all(ori(*T)!=0 for T in itertools.combinations(range(n),3))
    for k in range(1,len(J)+1):
        for S in itertools.combinations(J,k):
            signs=[ori(*S[i:i+3]) for i in range(k-2)]
            if all(s>0 for s in signs): U[S[0]][S[-1]]=max(U[S[0]][S[-1]],k-1)
            if all(s<0 for s in signs): C[S[0]][S[-1]]=max(C[S[0]][S[-1]],k-1)
    u=[max(row[j] for row in U) for j in range(n)]
    v=[max(row) for row in C]
    H=[[U[i][j]+C[i][j] for j in range(n)] for i in range(n)]
    return U,C,H,u,v
for key,o in I.items():
    P=o['P']; n=len(P)
    U,C,H,u,v=ranks(P)
    r=R[key]
    assert [U,C,H,u,v]==[r[s] for s in ['U','C','H','u','v']]
    assert max(1,max(map(max,H)))==r['K']
    if key=='split':
        L=lambda J: 0 if not J else u[J[0]]+v[J[-1]]+sum(H[i][j]-1 for i,j in zip(J,J[1:]))
        J=o['J']; splits=[]
        for m in range(1<<(len(J)-1)):
            A=[i for z,i in enumerate(J) if (m>>z)&1]
            B=[i for i in J if i not in A]
            splits.append(dict(I=A,J=B,total=L(A)+L(B)))
        assert splits==r['splits']
        assert L(J)==8 and max(x['total'] for x in splits)==10<11
    else:
        D,E,F,t=(o[s] for s in ['D','E','F','t'])
        assert all(0<=t[i]==E[i]+F[i]-D and E[i]>=u[i] and F[i]>=v[i] for i in range(n))
        assert all(F[i]+E[j]>=D+H[i][j]-1 for i,j in itertools.combinations(range(n),2))
        w=[2**(max(t)-a) for a in t]
        assert sum(w)==r['wn'] and 2**max(t)==r['wd']
        assert sum(w)<=2**max(t)*(D+1)
        if key=='tail':
            X=E[:];Y=F[:]; events=['']*n
            edges=sorted(itertools.combinations(range(n),2),key=lambda ij:(-Fraction(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),ij))
            for i,j in edges:
                a=min(X[i],X[j]-1); b=min(Y[j],Y[i]-1)
                events[i]+='0'*(X[i]-a); events[j]+='1'*(Y[j]-b)
                X[i]=a; Y[j]=b
                assert min(X+Y)>=0
            W=['0'*X[i]+'1'*Y[i]+events[i][::-1] for i in range(n)]
            V=[s[D:] for s in W]
            assert X==o['X'] and Y==o['Y'] and W==o['W'] and V==o['V']
            assert all(len(W[i])==D+t[i] for i in range(n))
            assert sum('10'.startswith(s) for s in V)==4>D+1
        else:
            good=[]
            for d in range(D+1):
                G=[]
                for m in range(1<<n):
                    J=[i for i in range(n) if (m>>i)&1]
                    _,_,_,lu,lv=ranks(P,J)
                    if all(lu[i]<=E[i]-d and lv[i]<=F[i]-D+d for i in J): G.append(m)
                good.append(G)
            assert good==r['good']
            opts=[max(sum(w[i] for i in range(n) if (m>>i)&1) for m in G) for G in good]
            assert opts==r['maxWeights']
            prev={0}; sizes=[]
            for G in good:
                prev={u|m for u in prev for m in G if not(u&m)}
                sizes.append(len(prev))
            assert sizes==r['unionSizes']
            assert (((1<<n)-1) in prev)==r['coverPossible']==False
            if key=='weighted': assert sum(opts)==18<sum(w)==19
    print(key,'exact PASS')
