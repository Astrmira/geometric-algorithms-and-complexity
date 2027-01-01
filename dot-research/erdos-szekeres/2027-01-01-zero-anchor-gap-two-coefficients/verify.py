import json,itertools,math
from fractions import Fraction
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text())
want=json.loads((root/'results.json').read_text())
S={k:0 for k in want}
def ranks(P):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    def ori(i,j,k):
        a,b,c=P[i],P[j],P[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    for i,j,k in itertools.combinations(range(n),3):
        assert ori(i,j,k);S['orientations']+=1
    for m in range(1,n+1):
        for T in itertools.combinations(range(n),m):
            sig=[ori(*T[z:z+3]) for z in range(m-2)]
            if all(q>0 for q in sig): U[T[0]][T[-1]]=max(U[T[0]][T[-1]],m-1)
            if all(q<0 for q in sig): C[T[0]][T[-1]]=max(C[T[0]][T[-1]],m-1)
    H=[[U[i][j]+C[i][j] for j in range(n)] for i in range(n)]
    u=[max(row[j] for row in U) for j in range(n)]
    v=[max(row) for row in C]
    return U,C,H,u,v
def scan(P,L,R,asc):
    X=[-1]*len(P);Y=X[:];W=['']*len(P)
    edges=sorted(itertools.combinations(range(L,R+1),2),key=lambda ij:((1 if asc else -1)*Fraction(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),ij))
    for i,j in edges:
        if i==L and j<R:
            assert X[j]==-1;X[j]=0
        elif j==R and i>L:
            assert Y[i]==-1;Y[i]=0
        elif i>L and j<R:
            if X[i]>=0:
                assert X[j]>=0
                v=max(X[j],X[i]+1);W[j]+='0'*(v-X[j]);X[j]=v
            if Y[j]>=0:
                assert Y[i]>=0
                v=max(Y[i],Y[j]+1);W[i]+='1'*(v-Y[i]);Y[i]=v
    return X,Y,W
def choose(n,k):
    return math.comb(n,k) if 0<=k<=n else 0
def test(P,L,R,r,e,f,Ns):
    U,C,H,_,_=r
    assert H[L][R]<=3
    x,y,p=scan(P,L,R,True)
    xx,yy,q=scan(P,L,R,False)
    J=list(range(L+1,R));A={};B={}
    for i in J:
        S['ranks']+=4
        assert [x[i],y[i],xx[i],yy[i]]==[U[L][i]-1,C[i][R]-1,C[L][i]-1,U[i][R]-1]
        a=e[i]-(H[L][i]-2);b=f[i]-(H[i][R]-2)
        assert a>=0 and b>=0
        A[i]=p[i]+'0'*a+'1'*b;B[i]=q[i][::-1]
        assert len(A[i])+len(B[i])==e[i]+f[i]
        assert (A[i]+B[i]).count('0')==e[i]
    def inc(a,b): return not a.startswith(b) and not b.startswith(a)
    for i,j in itertools.combinations(J,2):
        S['pairs']+=1
        assert inc(A[i],A[j]) or inc(q[i],q[j])
    for N in Ns:
        S['maxN']=max(S['maxN'],N)
        cnt=[]
        assert all(e[i]+f[i]<=N for i in J)
        for h in range(N+1):
            S['coefs']+=1
            z=sum(choose(N-e[i]-f[i],h-e[i]) for i in J)
            assert z<=choose(N,h);cnt.append(z)
        if N<=12:
            raw=[0]*(N+1)
            for bits in itertools.product('01',repeat=N):
                w=''.join(bits);S['finiteWords']+=1
                hits=sum(w.startswith(A[i]) and w.endswith(B[i]) for i in J)
                assert hits<=1
                raw[w.count('0')]+=hits
            assert raw==cnt
for z,o in enumerate(I['stocks']):
    P,L,R=o['P'],o['L'],o['R'];r=ranks(P);H=r[2]
    e=[H[L][i]-2+(z+i)%3 for i in range(len(P))]
    f=[H[i][R]-2+(z+2*i)%3 for i in range(len(P))]
    N=max(e[i]+f[i] for i in range(L+1,R))
    test(P,L,R,r,e,f,[N,N+1]);S['stocks']+=1
for o in I['tables']:
    P,Z,zs,D,E,F,t=[o[k] for k in ['P','Z','zs','D','E','F','t']]
    r=ranks(P);U,C,H,u,v=r;n=len(P);N=max(t)
    assert Z==[i for i in range(n) if t[i]==0]
    assert zs==[E[i] for i in Z] and zs[0]==0 and zs[-1]==D
    for i in range(n):
        assert E[i]>=u[i] and F[i]>=v[i] and t[i]==E[i]+F[i]-D>=0
        for j in range(i+1,n): assert F[i]+E[j]>=D+H[i][j]-1
    for L,R in zip(Z,Z[1:]):
        a=E[L]
        assert 1<=E[R]-a<=2
        if E[R]-a==1: assert R==L+1
        else: test(P,L,R,r,[x-a-1 for x in E],[x-(D-a-1) for x in F],[N,N+1])
    for W in [N,N+1,N+2]:
        for A in range(W+D+1):
            S['tableCoefs']+=1
            assert sum(choose(W-t[i],A-E[i]) for i in range(n))<=sum(choose(W,A-j) for j in range(D+1))
    S['tables']+=1
assert S==want,(S,want)
print('exact PASS',S)
