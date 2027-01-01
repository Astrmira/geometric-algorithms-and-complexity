"""核验三进制网格的两条闭路、三轴比较和空位计数。"""
from collections import Counter
from itertools import combinations, product
from math import comb

from corona_bound import center, sectors
from verify_shortcuts import require


def unit(h,t):
    return tuple((1 if t%(2*h)<h else -1) if i==t%h else 0 for i in range(h))


def step(x,y,b=1):
    return tuple(u+b*v for u,v in zip(x,y))


def support(x,y):
    h=len(x)
    return tuple(i+h*(a>b) for i,(a,b) in enumerate(zip(x,y)) if a!=b)


def loops(h):
    D=Counter()
    for i in range(h):
        group=set()
        for sign in [1,-1]:
            t=i+h*(sign<0)
            v=unit(h,t+h)
            P=[v]
            for j in range(2*h):
                w=step(v,unit(h,t+j),2 if j%h==0 else 1)
                require(support(v,w)==((t+j)%(2*h),))
                P.append(w)
                v=w
            require(P[0]==P[-1] and len(set(P))==2*h)
            require(all(abs(q[i])==1 and max(map(abs,q))==1 for q in P))
            group.update(P)
        require(len(group)==4*h-2)
        U=set()
        for u in [1,-1]:
            for d in [1,-1]:
                x=(0,)*h
                for a in range(h):
                    x=step(x,unit(h,i+d*a),u)
                    U.add(x)
        require(group==U)
        D.update(group)
    require(max(D.values())==2)
    require(all(m==min(2,sum(map(abs,p))) for p,m in D.items()))
    for i,j,k in combinations(range(h),3):
        for r in (0,h):
            x=step(step(unit(h,i+r),unit(h,j+r),-1),unit(h,k+r))
            require(x not in D)
    for g in range(h+1):
        require(1+(h-g+1)//2+comb(g,3)>=(h+1)//2)
    return len(D)


def orders(n,F):
    """每个切口按扇区给出成对先后。核对所有比较是否为全序。"""
    L=[]
    for t in range(6):
        def before(i,j):
            d=F[i,j] if i<j else F[j,i]+3
            return (d-t)%6<3
        order=sorted(range(n),key=lambda i:sum(before(j,i)for j in range(n) if j!=i))
        if not all(before(i,j)for i,j in combinations(order,2)):
            return None
        L.append(tuple(order))
    return L


def axes():
    Z=[unit(3,i+3)for i in range(6)]
    X=(-1,1,-1)
    Y=(1,-1,1)
    n=0
    for row in product([0,1],repeat=3):
        F={}
        for i,j in combinations(range(6),2):
            J=support(Z[i],Z[j])
            if j-i==3:
                F[i,j],=J
            else:
                a,b=sorted([i%3,j%3])
                s=(a,b)[row[a+b-1]^(i//3)^(j//3)]
                F[i,j],=[u for u in J if u%3==s]
        L=orders(6,F)
        if not L:
            continue
        n+=1
        choices=[]
        for T in [X,Y]:
            H=[]
            for v in product(*(support(p,T)for p in Z)):
                G={**F,**{(i,6):s for i,s in enumerate(v)}}
                if orders(7,G):H.append(v)
            require(len(H)==1)
            choices.append(H[0])
        A,B=choices
        G={**F,**{(i,6):s for i,s in enumerate(A)},**{(i,7):s for i,s in enumerate(B)}}
        for s in support(X,Y):
            G[6,7]=s
            require(not orders(8,G))
        if L[0][0]==0:
            require(all(w==tuple((t+j)%6 for j in [0,1,2,5,4,3]) for t,w in enumerate(L)))
            require(all(A[i]==(i+1)%6 for i in [0,2,4]))
            require(all(B[i]==(i+1)%6 for i in [1,3,5]))
    require(n==2)
    return n


def height(n,E):
    A=[1]*n
    for i,j in sorted(E):
        require(i<j)
        A[j]=max(A[j],A[i]+1)
    return max(A)


def standard(h):
    P=center((h-3,)*(2*h))
    S=sectors(P,2*h,h-3)
    require(len(P)==3**h-1)
    V=[height(len(P),E) for E in S[:h]]
    require(4<=max(V)<=6)
    return V


if __name__=='__main__':
    print('六个单坐标点的可行次序数',axes(),'均不能同时放入两个交替格子')
    print('三至二十个轴的闭路与空位比较通过，格子总数',sum(loops(h)for h in range(3,21)))
    for h in range(3,6):
        print('方向对数',h,'标准构造各扇区链的最大点数',standard(h))
