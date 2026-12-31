"""双方向条件下的整数构造与链长核验。仅用标准库。"""
from functools import cache
from math import comb
from periodic import events, endpoints

def require(condition):
    if not condition:
        raise ArithmeticError("参数或核验结果不符")

def choose(n,k):
    return comb(n,k) if 0<=k<=n else 0

def parameters(K,a,b,d):
    require(K>=2 and 0<=d<=min(a,b) and a+b-d+int(d>0)<=K)
    return K-a-b+2*d-1

def lower(K,a,b,d):
    m=parameters(K,a,b,d)
    if not d:
        return comb(a+b,a)
    return sum(choose(a+b-2*d,a-i)*sum(comb(m,h) for h in range(min(i,2*d-i)+1))
               for i in range(2*d+1))

def upper(K,a,b,d):
    parameters(K,a,b,d)
    return sum(comb(a+b-2*i,a-i)*comb(K-2+i,i) for i in range(d+1))

def diagonal(K,a,b,d):
    """非负余量下的另一种计数。"""
    s=K-a-b
    require(s>=0)
    return comb(a+b,a)+sum(comb(s+2*i-2,i)*comb(a+b-2*i,a-i) for i in range(1,d+1))

def label_sum(K,a,b,d):
    """逐个统计第一层每种起始下链秩对应的第二层容量。"""
    m=parameters(K,a,b,d)
    total=0
    for i in range(d+1):
        for r in range(i+1):
            ways=1 if r==0 else comb(m-i+r-1,r)
            v=r+max(0,2*d-1-2*i)
            total+=ways*choose(a+b-i-v,a-i)
    return total

def join(P,Q,shift):
    """令所有跨组斜率严格大于两组的内部斜率。第三个坐标只作标记。"""
    if not P:
        return Q
    if not Q:
        return P
    span=max(P[-1][1],Q[-1][1])+1
    rise=(len(P)+len(Q)+1)*span
    left=tuple((x,y,t+shift) for x,y,t in P) if shift else P
    return left+tuple((x+len(P),y+rise,t) for x,y,t in Q)

@cache
def block(a,b):
    if not a or not b:
        return ((0,0,0),)
    return join(block(a-1,b),block(a,b-1),1)

def construct(K,a,b,d):
    m=parameters(K,a,b,d)
    if not d:
        return [(x,y) for x,y,_ in block(a,b)]
    # 组内标签为从此点出发的最长下链边数，组间拼接不更改它。
    P=()
    for i in range(d+1):
        group=tuple((x,y,(i,r)) for x,y,r in block(i,m-i))
        P=join(P,group,0)
    shear=P[-1][1]+1
    pieces=[]
    for x,y,(i,r) in P:
        v=r+max(0,2*d-1-2*i)
        if v<=b:
            pieces.append((x,y-shear*x,block(a-i,b-v)))
    # 各中心的非零整数行列式绝对值至少为一。放大中心使一阶扰动小于主项。
    radius=max(max(abs(x),abs(y)) for x,y,_ in pieces)
    width=max(max(u,w) for _,_,B in pieces for u,w,_ in B)
    scale=64*(radius+1)*(width+1)
    return [(scale*x+u,scale*y+w) for x,y,B in pieces for u,w,_ in B]

def measure(P):
    P=sorted(P)
    n=len(P)
    require(len(set(y for x,y in P))==n)
    L=events(P)
    U,C=endpoints(n,L)
    # 逆序扫描负边求从每个点出发的负斜率下链。
    # 顺序扫描正边求从每个点出发的正斜率上链。
    f=[0]*n
    g=[0]*n
    for i,j in reversed(L):
        if P[i][1]>P[j][1]:
            f[i]=max(f[i],1+f[j])
    for i,j in L:
        if P[i][1]<P[j][1]:
            g[i]=max(g[i],1+g[j])
    return (max([1]+[U[i][j]+C[i][j] for i,j in L]),max(max(row) for row in U),
            max(x+y for x,y in zip(f,g)),max(f))

def verify():
    counts=[0,0]
    for K in range(2,16):
        for a in range(1,K):
            for b in range(1,K):
                for d in range(min(a,b)+1):
                    if a+b-d+int(d>0)>K:
                        continue
                    tag=K,a,b,d
                    target=lower(*tag)
                    require(target==label_sum(*tag) and target<=upper(*tag))
                    if K>=a+b:
                        require(target==diagonal(*tag))
                    if a==b==d==K-1:
                        require(target==2**(K-1))
                    if (a,b,d)==(2,2,1):
                        require(target==2*K-2)
                    counts[0]+=1
                    if K>7:
                        continue
                    P=construct(*tag)
                    require(len(P)==target)
                    require(all(x<=y for x,y in zip(measure(P),tag)))
                    counts[1]+=1
    print("计数公式核验",counts[0],"组。整数构造与凸链核验",counts[1],"组。")
    for tag in ((6,2,2,1),(6,3,3,2),(6,5,5,5)):
        P=construct(*tag)
        print("参数",tag,"点数",len(P),"实测",measure(P))

if __name__=="__main__":
    verify()
