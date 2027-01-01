"""长角区间的约束、整数势和周期字。只用整数坐标和标准库。"""
from itertools import combinations
from random import Random

from gapcycle import chi
from graft import codes, family, flatten, tree, vector, volume
from periodic import events, endpoints, potentials
from verify_shortcuts import require, area, SPIRAL


def sectors(K,P):
    """把时刻零放在正横轴，方向按逆时针排列。"""
    S=sorted((y,-x)for x,y in P)
    T=[[]for _ in range(K)]
    b=0
    for i,j in events(S):
        while b<K:
            x,y=vector(K,b+1)
            d=area(S[i],S[j],(S[i][0]+y,S[i][1]-x))
            require(d!=0)
            if d>0:
                break
            b+=1
        require(b<K)
        T[b].append((i,j))
    return T+[[(v,u) for u,v in L]for L in T]


def bounds(K,C):
    A={}
    for i,a in C:
        require(0<=i<2*K and (a+i-K)%2==0)
        A[i]=min(A.get(i,a),a)
    return A


def lift(n,K,C,T):
    """按一圈的最大值更新。可行时返回每一点的偶重量字。"""
    if not n:
        return []
    A=bounds(K,C)
    r=(min(A)+K)%(2*K) if A else 0
    F=[(r-A[(r+K)%(2*K)])//2 if A else 0]*n
    for _ in range(n+1):
        H=F.copy()
        history=[H.copy()]
        for b in range(r,r+2*K):
            for p,q in T[b%(2*K)]:
                H[q]=max(H[q],H[p]+1)
            t=b+1
            if (t+K)%(2*K) in A:
                z=(t-A[(t+K)%(2*K)])//2
                H=[max(a,z)for a in H]
            if t%(2*K) in A:
                if 2*max(H)>A[t%(2*K)]+t-K:
                    return None
            history.append(H.copy())
        G=[max(a,b-K)for a,b in zip(F,H)]
        if G==F:
            break
        F=G
    else:
        return None
    # 空表时可能需要最后补到周期端点。
    history[-1]=[x+K for x in F]
    B=[[]for _ in F]
    for t in range(K):
        X=history[t].copy()
        Y=history[t+K].copy()
        for p,q in T[(r+t)%(2*K)]:
            if X[p]>=X[q]:
                B[q]+=[1]*(1+X[p]-X[q])
                X[q]=X[p]+1
            if Y[q]>=Y[p]:
                B[p]+=[0]*(1+Y[q]-Y[p])
                Y[p]=Y[q]+1
        for i in range(n):
            a=history[t+1][i]-X[i]
            b=history[t+1+K][i]-Y[i]
            require(min(a,b)>=0)
            B[i]+=[1]*a+[0]*b
    result=[]
    for i,w in enumerate(B):
        require(len(w)==K)
        t=(-F[i]-history[K][i])%(2*K)
        L=(w+[1-x for x in w])*2
        code=sum(x<<j for j,x in enumerate(L[t:t+K]))
        result.append(code)
    require(len(set(result))==n and set(result)<=set(codes(K,C)))
    return result


def direct(n,K,C,T):
    """独立地从每一个起点方向取零步，再直接累计各角区间的最长路。"""
    if not n:
        return True
    A=bounds(K,C)
    if not A:
        L=[e for row in T[:K]for e in row]
        return potentials(*endpoints(n,L),K) is not None
    for j,a in A.items():
        H=[0]*n
        for t in range(j-K,j-K+2*K*(n+2)):
            if t%(2*K) in A and 2*max(H)>a+A[t%(2*K)]-(j-t):
                return False
            for u,v in T[t%(2*K)]:
                H[v]=max(H[v],H[u]+1)
    return True


def first_double(n,rows):
    """最短的首末扇区各走两步、中间扇区各走一步的路径。"""
    N=len(rows)
    best=None
    for s in range(N):
        H=[(i,) for i in range(n)]
        D=[None]*n
        for d in range(N*n+1):
            A=[None]*n
            B=[None]*n
            for i,j in rows[(s+d)%N]:
                if A[i]:
                    B[j]=A[i]+(j,)
                if H[i]:
                    A[j]=H[i]+(j,)
            if d and any(B):
                z=(d+1,s,next(w for w in B if w))
                best=min(best,z) if best else z
                break
            H=A if d else B
            if not any(H):
                break
    return best


def audit():
    rng=Random(193837)
    count=genuine=0
    for K in range(3,9):
        for j in range(60):
            C=[(i,rng.randrange((i+K)%2,K+1,2))
               for i in range(2*K) if rng.randrange(4)==0]
            V=codes(K,C)
            if V:
                P=flatten(K,tree(K,V))
                W=lift(len(P),K,C,sectors(K,P))
                require(W is not None and set(W)==set(V))
                genuine+=1
            n=rng.randrange(2,10)
            P=[(rng.randrange(10**6),rng.randrange(10**6))for _ in range(n)]
            T=sectors(K,P)
            Q=lift(n,K,C,T)
            require((Q is not None)==direct(n,K,C,T))
            count+=1
            if K%2==0 and K>=6:
                C=family((K//2-3,)*K)
                rows=[T[t]+T[(t+1)%(2*K)]for t in range(C[0][0]%2,2*K,2)]
                single=all(all(b<=2 for b in run(n,L))for L in rows)
                require((lift(n,K,C,T) is not None)==(single and not first_double(n,rows)))
    P=[(x+y,10*x+101*y) for x,y in SPIRAL]
    require(chi(P)==4 and lift(len(P),4,[],sectors(4,P)) is None)
    print('长弧和整数势比较通过',count,'组，非空的取等构造',genuine,'组')


def run(n,L):
    H=[0]*n
    for i,j in L:
        H[j]=max(H[j],H[i]+1)
    return H


if __name__=='__main__':
    audit()
    for K in [6,8,10]:
        C=family((K//2-3,)*K)
        V=codes(K,C)
        P=flatten(K,tree(K,V))
        T=sectors(K,P)
        rows=[T[t]+T[(t+1)%(2*K)]for t in range(C[0][0]%2,2*K,2)]
        require(first_double(len(P),rows) is None)
        require(set(lift(len(P),K,C,T))==set(V))
        require(len(P)==volume(K,C)==3**(K//2)-1)
        print('方向数',K,'带宽六取等点数',len(P))
