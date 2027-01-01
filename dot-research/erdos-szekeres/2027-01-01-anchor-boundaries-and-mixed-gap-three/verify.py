import json,itertools,math
from fractions import Fraction
from pathlib import Path
root=Path(__file__).resolve().parent
I=json.loads((root/'input.json').read_text())
want=json.loads((root/'results.json').read_text())
S={k:0 for k in want}
def choose(n,k): return math.comb(n,k) if 0<=k<=n else 0
def ori(P,i,j,k):
    a,b,c=P[i],P[j],P[k]
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P,orient=None,allow=None):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    if orient is None: orient=lambda i,j,k:ori(P,i,j,k)
    for i in range(n):
        u=[[0]*n for _ in P];c=[[0]*n for _ in P]
        for j in range(i+1,n):
            if allow is None or allow(i,j): u[i][j]=c[i][j]=1
            for k in range(i+1,j):
                if allow is not None and not allow(k,j): continue
                u[k][j]=max([u[h][k]+1 for h in range(i,k) if u[h][k] and orient(h,k,j)>0]+[0])
                c[k][j]=max([c[h][k]+1 for h in range(i,k) if c[h][k] and orient(h,k,j)<0]+[0])
            U[i][j]=max(u[k][j] for k in range(i,j));C[i][j]=max(c[k][j] for k in range(i,j))
    H=[[U[i][j]+C[i][j] for j in range(n)] for i in range(n)]
    return U,C,H,[max(row[j] for row in U) for j in range(n)],[max(row) for row in C]
def table(o):
    P,E,F,D,t=[o[k] for k in ['P','E','F','D','t']]
    n=len(P);r=ranks(P);U,C,H,u,v=r
    assert all(P[i][0]<P[i+1][0] for i in range(n-1))
    assert all(ori(P,i,j,k)!=0 for i,j,k in itertools.combinations(range(n),3))
    for i in range(n):
        assert E[i]>=u[i] and F[i]>=v[i] and t[i]==E[i]+F[i]-D>=0
        for j in range(i+1,n): assert F[i]+E[j]>=D+H[i][j]-1
    S['tables']+=1
    return r
def edges(P,asc=True):
    return sorted(itertools.combinations(range(len(P)),2),key=lambda ij:((1 if asc else -1)*Fraction(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),ij))
def scan(P,asc=True):
    R=len(P)-1; X=[-1]*len(P);Y=X[:];W=['']*len(P)
    for i,j in edges(P,asc):
        if i==0 and j<R: assert X[j]==-1;X[j]=0
        elif j==R and i>0: assert Y[i]==-1;Y[i]=0
        elif i>0 and j<R:
            if X[i]>=0:
                assert X[j]>=0
                a=max(X[j],X[i]+1);W[j]+='0'*(a-X[j]);X[j]=a
            if Y[j]>=0:
                assert Y[i]>=0
                b=max(Y[i],Y[j]+1);W[i]+='1'*(b-Y[i]);Y[i]=b
    return W
def literal(A,B,e,f,M):
    raw=[0]*(M+1)
    for w in itertools.product('01',repeat=M):
        w=''.join(w)
        hits=sum(w.startswith(a) and w.endswith(b) for a,b in zip(A,B))
        assert hits<=1
        raw[w.count('0')]+=hits;S['words']+=1
    for a in range(M+1):
        z=sum(choose(M-x-y,a-x) for x,y in zip(e,f))
        assert raw[a]==z<=choose(M,a);S['coefs']+=1
for o in I['boundary']:
    U,C,H,u,v=table(o)
    P,E,F,t,D=[o[k] for k in ['P','E','F','t','D']]
    R=len(P)-1;X=[0]*R;Y=[-1]*R;W=['']*R
    assert E[R]==1 and t[R]==0 and all(t[i]>0 for i in range(R))
    for i,j in edges(P):
        if j==R: assert Y[i]==-1;Y[i]=0
        else:
            assert ori(P,i,j,R)<0 and Y[i]>=0 and Y[j]>=0
            a=max(X[j],X[i]+1);b=max(Y[i],Y[j]+1)
            W[j]+='0'*(a-X[j]);W[i]+='1'*(b-Y[i]);X[j]=a;Y[i]=b
    e=E[:R];f=[F[i]-D for i in range(R)];N=max(t)
    for i in range(R):
        assert X[i]==u[i] and Y[i]==C[i][R]-1 and U[i][R]==1
        assert e[i]>=X[i] and f[i]>=Y[i]
        W[i]+='0'*(e[i]-X[i])+'1'*(f[i]-Y[i])
    literal(W,['']*R,e,f,N)
    # Actual half-turn, reversed order, and mirrored table checks.
    Q=[[-x,-y] for x,y in reversed(P)]
    _,_,HH,uu,vv=ranks(Q)
    assert all(F[R-i]>=uu[i] and E[R-i]>=vv[i] for i in range(R+1))
    assert all(E[R-i]+F[R-j]>=D+HH[i][j]-1 for i,j in itertools.combinations(range(R+1),2))
    for A in range(N+D+1):
        z=sum(choose(N-t[i],A-E[i]) for i in range(R))
        zz=sum(choose(N-t[i],N+D-A-F[i]) for i in range(R))
        assert z==zz<=choose(N,A)
    S['boundary']+=1;S['mirrors']+=1
for o in I['mixed']:
    U,C,H,u,v=table(o);P,E,F,t,D=[o[k] for k in ['P','E','F','t','D']]
    R=len(P)-1;M=max(t)+1
    assert D==3 and E[0]==0 and E[R]==3 and t[0]==t[R]==0 and H[0][R]<=4
    assert any(y>0 for x,y in P[1:R]) and any(y<0 for x,y in P[1:R])
    p=scan(P);q=scan(P,False);A=[];B=[];e=[];f=[]
    for i in range(1,R):
        a=E[i]-1;b=F[i]-1
        assert a>=H[0][i]-2 and b>=H[i][R]-2
        A.append(p[i]+'0'*(a-(H[0][i]-2))+'1'*(b-(H[i][R]-2)))
        B.append(q[i][::-1]);e.append(a);f.append(b)
        assert len(A[-1])+len(B[-1])==a+b
    for i,j in itertools.combinations(range(1,R),2):
        S['pairs']+=1
        assert ori(P,0,i,j)*ori(P,i,j,R)<0
    literal(A,B,e,f,M);S['mixed']+=1
def block(a,b):
    if not a or not b:return [(0,0)]
    P=block(a-1,b);Q=block(a,b-1)
    h=(len(P)+len(Q)+1)*(max(y for x,y in P+Q)+1)
    return P+[(x+len(P),y+h) for x,y in Q]
for o in I['same']:
    U,C,H,u,v=table(o)
    P,E,F,t,D=[o[k] for k in ['P','E','F','t','D']]
    R=len(P)-1
    assert D==3 and H[0][R]<=4 and all(y>0 for x,y in P[1:R])
    for N in [max(t),max(t)+3]:
        M=N+1
        for a in range(M+1):
            b=M-a
            if min(a,b)>2: continue
            K=10**12;shear=max(y for x,y in P)+1;Q=[(0,0)]
            for i in range(1,R):
                alpha=a-(E[i]-1);beta=b-(F[i]-1)
                if min(alpha,beta)<0:continue
                for x,y in block(alpha,beta):Q.append((K*i+x,K*P[i][1]+y+shear*x))
            Q.append((K*R,0));m=len(Q)
            S['expansions']+=1;S['expPoints']+=m-2;S['maxStock']=max(S['maxStock'],m-2)
            assert m-2==sum(choose(N-t[i],a-(E[i]-1)) for i in range(1,R))
            for i,j,k in itertools.combinations(range(m),3):
                assert ori(Q,i,j,k)!=0;S['expOrient']+=1
            _,_,HH,_,_=ranks(Q)
            assert HH[0][m-1]<=4
            for i in range(1,m-1):
                assert HH[0][i]<=a+2 and HH[i][m-1]<=b+2
                for j in range(i+1,m-1): assert HH[i][j]<=M
            T=[(Fraction(x,y),Fraction(K*R-x,y)) for x,y in Q[1:-1]]
            T.sort()
            ua=ranks(T)[0]
            ud=ranks(T,allow=lambda i,j:T[i][1]>T[j][1])[0]
            assert max([0]+[z for row in ua for z in row])<=a
            assert max([0]+[z for row in ud for z in row])<=1
            T=sorted((y,x) for x,y in T)
            ub=ranks(T)[0]
            assert max([0]+[z for row in ub for z in row])<=b
            assert m-2<=choose(M,a);S['sectorChecks']+=3
o=I['rawMultiplicity'];P=o['P'];p=scan(P);q=scan(P,False)
_,_,H,_,_=ranks(P)
assert H[0][-1]==4
for i,j in itertools.combinations(o['ids'],2):
    assert (p[i].startswith(p[j]) or p[j].startswith(p[i])) and (q[i].startswith(q[j]) or q[j].startswith(q[i]))
S['rawClique']=len(o['ids'])
assert S==want,(S,want)
print('exact PASS',S)
