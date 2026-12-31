"""逐点选择圆周上的不相邻标记，核对分层计数、移位势和顶层凸性。"""
from collections import Counter, defaultdict
from functools import cmp_to_key
from itertools import combinations, product
from math import prod
from random import Random

from gapcycle import chi
from graft import codes, flatten, tree, vector, volume
from verify_shortcuts import area, hull, require


def data(length):
    """长、短交替，长段以偶数编号。反向两段在整数时刻上同样长。"""
    m=len(length)
    K=sum(length)
    require(m>=3 and m%2 and min(length)>=1)
    a=1+sum(length[1::2])
    s=(K-a)%2
    positions=[]
    C=[]
    for j,b in enumerate(length*2):
        positions.append(s%(2*K))
        if j%2==0:
            C.append((s%(2*K),a))
        a+=b if j%2==0 else -b
        s+=b
    return positions,C


def independent(m):
    for z in range(1<<m):
        if not z&(z<<1) and not (z&1 and z>>(m-1)):
            yield frozenset(i for i in range(m) if z>>i&1)


def slots(length,D):
    m=len(length)
    return [t for t in range(m) if t not in D and (t+1)%m not in D]


def counts(length):
    C=Counter()
    for D in independent(len(length)):
        C[len(D)]+=prod(length[t] for t in slots(length,D))
    return C


def sectors(P,length):
    """用整数叉积按实际方向分类、排序，保留每个长段的两种定向。"""
    m=len(length)
    K=sum(length)
    Z=[vector(K,t) for t in data(length)[0]]
    O=(0,0)
    H=[[] for _ in Z]
    for i,j in combinations(range(len(P)),2):
        d=P[j][0]-P[i][0],P[j][1]-P[i][1]
        u,=[t for t in range(2*m) if area(O,Z[t],d)>0 and area(O,d,Z[(t+1)%(2*m)])>0]
        H[u].append((d,i,j))
        H[(u+m)%(2*m)].append(((-d[0],-d[1]),j,i))
    key=cmp_to_key(lambda a,b:-area(O,a[0],b[0]))
    return [[(i,j) for d,i,j in sorted(row,key=key)] for row in H]


def limits(n,length,H):
    m=len(length)
    for s in range(1,2*m,2):
        x=[0]*n
        M=1
        for d in range(m):
            for p,q in H[(s+d)%(2*m)]:
                x[q]=max(x[q],x[p]+1)
            if d%2==0:
                require(max(x)<=M)
            else:
                M+=length[(s+d)%m]


def moves(S,m):
    """每段先隔一个取一个，偶长段的最后一个标记可以右移。"""
    G=set()
    E=[]
    for p in sorted(S):
        if (p-1)%m in S:
            continue
        k=1
        while (p+k)%m in S:
            k+=1
        G.update((p+j)%m for j in range(0,k,2))
        if k%2==0:
            E.append((p+k-1)%m)
    return G,E


def phi(m,D):
    """返回势乘 4h(m-2r-1) 的整数值。"""
    v=sorted(D)
    r=len(v)
    if r<=1:
        return 0
    holes=[]
    for i,x in enumerate(v):
        y=v[i+1] if i+1<r else v[0]+m
        require(y>=x+2)
        holes+=[i]*(y-x-2)
    return m*sum((j-i)*(j-i-r) for i,j in combinations(holes,2))


def assign(m,S,B):
    h=m//2
    G,E=moves(S,m)
    r=len(G)
    if r==h or not E:
        return frozenset(G),0
    best=None
    for mask in range(1<<len(E)):
        D=set(G)
        w=0
        for i,t in enumerate(E):
            if mask>>i&1:
                D.remove((t-1)%m)
                D.add(t)
                w+=h+1-2*B[t]
        score=phi(m,D)+w*2*h*(m-2*r-1)
        if best is None or score>best[0]:
            best=score,frozenset(D),mask.bit_count()
    return best[1:]


def distances(n,length,H):
    m=len(length)
    h=m//2
    A=[None]*m
    S=[set(range(m)) for _ in range(n)]
    for t in range(0,2*m,2):
        s=t%m
        A[s]=H[t]
        for x,y in H[t]:
            S[x].discard((s+1)%m)
            S[y].discard(s)
    # 每种颜色连续走指定步数，算出可能的末点。
    reach=[]
    for s,E in enumerate(A):
        U=[1<<j for j in range(n)]
        for _ in range(length[s]):
            Z=[0]*n
            for x,y in E:
                Z[x]|=U[y]
            U=Z
        reach.append(U)
    B=[[h+1]*m for _ in range(n)]
    for _ in range(h):
        V=[v.copy() for v in B]
        for i in range(n):
            for t in range(m):
                z=reach[t][i]
                while z:
                    k=z&-z
                    z^=k
                    j=k.bit_length()-1
                    val=1 if (t+1)%m not in S[j] else 1+B[j][(t+2)%m]
                    V[i][t]=min(V[i][t],val)
        B=V
    require(all(t in S[i] or B[i][t]>h for i in range(n) for t in range(m)))
    return A,S,B


def verify_set(P,length,H=None):
    n=len(P)
    m=len(length)
    if H is None:
        H=sectors(P,length)
    limits(n,length,H)
    A,S,B=distances(n,length,H)
    groups=defaultdict(set)
    top=[]
    shifted=0
    for i in range(n):
        D,r=assign(m,S[i],B[i])
        shifted+=r
        require(D<=S[i] and all((t+1)%m not in D for t in D))
        if len(D)==m//2:
            top.append(P[i])
        else:
            groups[D].add(i)
    require(len(top)<=2 or hull(top)==len(top))
    sizes=Counter({m//2:len(top)})
    for D,G in groups.items():
        ranks={i:[] for i in G}
        for t in range(m):
            Y={i:0 for i in G}
            for i,j in A[t]:
                if i in G and j in G:
                    Y[j]=max(Y[j],Y[i]+1)
            if t in slots(length,D):
                require(max(Y.values())<length[t])
                for i in G:
                    ranks[i].append(Y[i])
            else:
                require(not max(Y.values()))
        require(len(set(map(tuple,ranks.values())))==len(G))
        sizes[len(D)]+=len(G)
    return sizes,shifted


def potential():
    """穷举环上不相邻标记和两个相反的单步移动。"""
    total=0
    for m in range(5,20,2):
        h=m//2
        for D in independent(m):
            r=len(D)
            if not 0<r<h:
                continue
            den=4*h*(m-2*r-1)
            for t in D:
                if (t+2)%m in D:
                    continue
                E=D-{t}|{(t+1)%m}
                delta=phi(m,E)-phi(m,D)
                require(2*abs(delta)<(h-1)*den)
                if (t+3)%m in D:
                    F=D-{(t+3)%m}|{(t+2)%m}
                    require(delta+phi(m,F)-phi(m,D)>den)
                total+=1
    print("移位差及二阶差通过，核对次数",total)


def verify():
    potential()
    total=0
    rng=Random(12821)
    for m in range(3,16,2):
        for _ in range(24):
            L=tuple(rng.randrange(1,6) for _ in range(m))
            require(volume(sum(L),data(L)[1])==sum(counts(L).values()))
            total+=1
    print("互补格路与不相邻标记计数相符的参数组",total)
    for L in [(2,2,2),(1,3,4),(1,1,1,1,1),(1,2,1,2,2),(1,)*7,(1,)*9,(1,)*11]:
        K=sum(L)
        P=flatten(K,tree(K,codes(K,data(L)[1])))
        H=sectors(P,L)
        V,r=verify_set(P,L,H)
        require(V==counts(L) and chi(P)==K)
        for _ in range(40):
            J=sorted(rng.sample(range(len(P)),rng.randint(2,len(P))))
            D={x:i for i,x in enumerate(J)}
            A=[[(D[x],D[y]) for x,y in G if x in D and y in D] for G in H]
            W,c=verify_set([P[x] for x in J],L,A)
            require(W<=V)
        print("段长",L,"点数",len(P),"逐层点数",sorted(V.items()),"移位次数",r,flush=True)


if __name__=="__main__":
    verify()
