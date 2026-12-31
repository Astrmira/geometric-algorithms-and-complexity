"""双向链长不超过二、公共链长不超过一时的端点核验。只用标准库。"""
from collections import Counter
from itertools import combinations, permutations

def role_choices(y):
    """按两个投影的次序，枚举三类点的所有可能身份。"""
    n=len(y)
    pts=range(n)
    before=[any(y[t]>y[i] for t in range(i)) for i in pts]
    after=[any(y[t]<y[i] for t in range(i+1,n)) for i in pts]
    allowed=[i for i in pts if not (before[i] and after[i])]
    for j in range(max(0,n-4),min(4,n-2)+1):
        for J in combinations(allowed,j):
            if sum(before[t] for t in J)>1 or sum(after[t] for t in J)>1:
                continue
            R=tuple(i for i in pts if i not in J)
            if any(i>R[0] and y[i]>min(y[t] for t in R) for i in J):
                continue
            for size in (1,2):
                if len(R)-size not in (1,2):
                    continue
                for Z in combinations(R,size):
                    I=tuple(i for i in R if i not in Z)
                    # Z 与 I 内部均下降。每个 I 点有一个 Z 后继，可能已被删掉。
                    if y[I[0]]<y[I[-1]] or y[Z[0]]<y[Z[-1]]:
                        continue
                    if Z[-1]<I[-1] or y[Z[0]]<y[I[0]]:
                        continue
                    if any(y[k]>y[h] for h in Z for k in range(h+1,n)):
                        continue
                    yield Z,I,J

def directions(y):
    """固定投影次序，按三元组枚举方向。正号用 1 表示。"""
    pts=range(len(y))
    triples=list(combinations(pts,3))
    known={}
    for i,j,k in triples:
        if y[i]>y[j] or y[j]>y[k]:
            # 双下降只能是上链，两种异号组合由斜率的正负确定。
            known[i,j,k]=int(y[i]>y[j] and y[j]<y[k])
        else:
            # 在正斜率两步链的起点再接一条负斜率边。
            if any(y[t]>y[i] for t in range(i)):
                known[i,j,k]=0
            if any(y[t]<y[i] for t in range(i+1,len(y))):
                if (i,j,k) in known:
                    return
                known[i,j,k]=1
    free=[q for q in triples if q not in known]
    order={q:i+1 for i,q in enumerate(free)}
    checks=[[] for _ in range(len(free)+1)]
    for u in combinations(pts,4):
        a,b,c,d=u
        g=list(combinations(u,3))
        pos=max(order.get(q,0) for q in g)
        checks[pos].append((*g,y[a]<y[b]<y[c]<y[d]))
    def walk(level):
        for a,b,c,d,up in checks[level]:
            v,w,x,z=known[a],known[b],known[c],known[d]
            if (v!=w)+(w!=x)+(x!=z)>1 or (up and v==z):
                return
        if level==len(free):
            yield known.copy()
            return
        for h in (0,1):
            known[free[level]]=h
            yield from walk(level+1)
    yield from walk(0)

def possible_successors(y,D,I):
    """每个 I 端点必须存在正斜率后继。这里只检验斜率上下界。"""
    for t in I:
        lower=set()
        upper=set()
        for q in range(t):
            if y[q]>y[t]:
                continue
            if any(y[r]<y[q] for r in range(q+1,len(y))):
                lower.add(q)
            if any(y[r]>y[q] for r in range(q)):
                upper.add(q)
            for p in range(q):
                if y[p]<y[q]:
                    (upper if D[p,q,t] else lower).add(q)
        for a in lower:
            for b in upper:
                # 比较 at 和 bt 的斜率，要求前者严格更小。
                if a==b or (a<b and not D[a,b,t]) or (a>b and D[b,a,t]):
                    return False
    return True

def convex_masks(n,D):
    """四元组非凸当且仅当其中有一点落入另三点所成三角形。"""
    masks=[0]
    for i in range(n):
        avoid=[]
        for a,b,c in combinations(range(i),3):
            if D[a,b,c]!=D[a,b,i] or D[a,c,i]!=D[b,c,i]:
                avoid.append((1<<a)|(1<<b)|(1<<c))
        masks=masks+[m|(1<<i) for m in masks if all(m&u!=u for u in avoid)]
    return masks

def credit(y,masks,R):
    if len(R)==1:
        return max(4,max(m.bit_count() for m in masks))-1
    p,q=R
    endpoints=(1<<p)|(1<<q)
    allowed=endpoints|sum(1<<i for i,v in enumerate(y) if i<p or v<y[q])
    return max(m.bit_count()-2 for m in masks if m&endpoints==endpoints and not m&~allowed)

def verify():
    count=Counter()
    pending=Counter()
    for n in range(2,9):
        for y in permutations(range(n)):
            roles=list(role_choices(y))
            if not roles:
                continue
            for D in directions(y):
                masks=convex_masks(n,D)
                for Z,I,J in roles:
                    key=(len(Z),len(I),len(J))
                    count[key]+=1
                    if credit(y,masks,Z)+credit(y,masks,I)>=len(J)+2:
                        continue
                    pending[key]+=1
                    if possible_successors(y,D,I):
                        raise ArithmeticError(("未排除的端点数据",y,Z,I,J,D))
        print("核验到",n,"点，累计检查",sum(count.values()),"组。",flush=True)
    print("端点数、前置点数、初始候选、须检查后继的候选")
    for key in sorted(count):
        print(*key,count[key],pending[key])
    print("总计",sum(count.values()),"组。其中",sum(pending.values()),"组由后继斜率条件排除。")
    return count,pending

if __name__=="__main__":
    verify()
