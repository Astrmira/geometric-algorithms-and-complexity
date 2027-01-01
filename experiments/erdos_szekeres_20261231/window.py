"""用平面实点检验六方向中局部窗口的缺额与延长路径。"""
from itertools import combinations, product

from gapcycle import chi
from lift import first_double, run
from periodic import events
from verify_shortcuts import area, hull, require

P=[(-10800, 25784), (-10500, 26184), (-9800, 25050), (-9600, 15500), (-9300, 27818), (4600, 14483), (5000, 9762), (5200, 9684), (5400, 400), (5700, 0), (17900, 4693), (18100, 4393)]
TEST=(0,3,4,5,7)


def slices(P):
    require(P==sorted(P) and len({x for x,y in P})==len(P))
    H=[[],[],[]]
    for i,j in events(P):
        x=P[j][0]-P[i][0]
        y=P[j][1]-P[i][1]
        require(x>0 and x!=abs(y))
        H[int(y>-x)+int(y>x)].append((i,j))
    return H+[[(j,i)for i,j in E]for E in H]


def paths(n,H):
    A=[];B=[]
    for E in H:
        A.append(run(n,E))
        B.append(run(n,[(j,i)for i,j in E[::-1]]))
    return A,B


def flags(n,H):
    A,B=paths(n,H)
    out=[]
    for i in range(n):
        D=tuple(max(A[s][i],B[s-3][i])for s in range(6))
        need={s:0 for s in range(6) if B[s][i]==2}
        for s in range(6):
            if A[s][i]==2:
                t=(s+1)%6
                require(t not in need)
                need[t]=1
        S=set()
        for u in product(range(2),repeat=3):
            b=u+tuple(1-j for j in u)
            T=[s for s in range(6)if b[s]==b[(s+1)%6]==0]
            if T:
                r=next(s for s in range(6)if b[s]==0 and b[s-1]==1)
                U=(D[r],D[(r+1)%6])
                if max(U)<2:
                    S.add((r,*U))
            elif all(b[s]==v for s,v in need.items()):
                S.add(('交替',b[0]))
        out.append(S)
    return out


def check():
    n=len(P)
    require(min(abs(area(*T))for T in combinations(P,3))==2600)
    require(chi(P)==6)
    require(any(hull(T)==6 for T in combinations(P,6)))
    require(all(hull(T)<7 for T in combinations(P,7)))
    H=slices(P)
    for s in range(6):
        for r in range(1,4):
            require(max(run(n,sum((H+H)[s:s+r],[])))<=r+1)
    r,s,seq=first_double(n,H)
    require((r,s)==(4,3))
    W=(9,7,5,4,1,2,6)
    d=[(s+j)%6 for j in (0,0,1,2,3,3)]
    require(all((p,q)in H[t]for p,q,t in zip(W,W[1:],d)))
    require(all(area(P[i],P[j],P[k])>0 for i,j,k in zip(W,W[1:],W[2:])))
    print('最大凸子集六点，长度一至三的扇区段全部合格，最短例外占',r,'个扇区')
    T=flags(n,H)
    require(all(T))
    W=set().union(*(T[i]for i in TEST))
    require(W=={(1,0,0),(0,0,0),(5,0,0),(4,1,0)})
    print('五个点的可用窗口合计',len(W),'个')
    for i in TEST:
        print('点',i,'窗口',sorted(T[i]))


if __name__=='__main__':
    check()
