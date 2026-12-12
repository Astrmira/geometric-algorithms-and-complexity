"""精确核验多组候选的交换势函数和单调点链上的可行斜率。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_crossed_gate_chains import check as check_crossed


def penalty(rows, choices, forbidden):
    chosen = [row[j] for row,j in zip(rows,choices)]
    return sum(map(len,chosen)) - len(set().union(*chosen) - forbidden)


def exchange(rows, forbidden, initial=None):
    choices = list([0]*len(rows) if initial is None else initial)
    counts = Counter(p for row,j in zip(rows,choices) for p in row[j])
    hist = [penalty(rows,choices,forbidden)]
    while True:
        switched = False
        for i,row in enumerate(rows):
            selected = row[choices[i]]
            counts.subtract(selected)
            cost = [sum(counts[p]>0 or p in forbidden for p in T) for T in row]
            j = min(range(len(row)), key=cost.__getitem__)
            old = choices[i]
            if cost[j] < cost[old]:
                choices[i] = j
                hist.append(hist[-1]+cost[j]-cost[old])
                assert hist[-1]==penalty(rows,choices,forbidden)
                switched = True
            counts.update(row[choices[i]])
        if not switched:
            break
    outside = [{p for p in row[j] if counts[p]==1 and p not in forbidden}
               for row,j in zip(rows,choices)]
    assert sum(map(len,outside))==len(set().union(*outside))
    return choices,outside,hist


def projected(C,i,d,lam):
    # 每个仿射界写成斜率、常数项、是否严格。
    spans=[]
    m=len(C)
    d=min(d,m)
    x,y=C[i]
    for a in range(max(0,i-d+1),min(i,m-d)+1):
        b=a+d-1
        lower=[(x,F(0),True),(F(0),lam*y,lam==1)]
        upper=[(x,y,True)]
        if lam==4:
            lower.append((F(1),F(0),False))
            upper.append((F(2),F(0),True))
        if a:
            X,Y=C[a-1]
            lower.append((X,Y,False))
        forks=[[]]
        if b+1<m:
            X,Y=C[b+1]
            forks=[[(X,F(0),False)],[(F(0),lam*Y,lam==4)]]
        for extra in forks:
            lo,hi,ol,oh=F(0),None,True,False
            good=True
            for (u,v,op),(U,V,Op) in product(lower,upper+extra):
                # 消去截距后得到 (u-U)s <= V-v。
                k,D=u-U,V-v
                strict=op or Op
                if not k:
                    if D<0 or (D==0 and strict):
                        good=False
                    continue
                t=D/k
                if k<0:
                    if t>lo: lo,ol=t,strict
                    elif t==lo: ol|=strict
                else:
                    if hi is None or t<hi: hi,oh=t,strict
                    elif t==hi: oh|=strict
            if good and (hi is None or hi>lo or (hi==lo and not ol and not oh)):
                spans.append((lo,hi,ol,oh))
    return spans


def inc(s,span):
    lo,hi,ol,oh=span
    return (s>lo or (s==lo and not ol)) and (hi is None or s<hi or (s==hi and not oh))


def samples(cuts):
    cuts=sorted({F(0)}|{t for t in cuts if t is not None and t>=0})
    return [t for t in cuts if t>0]+[(a+b)/2 for a,b in zip(cuts,cuts[1:])]+[cuts[-1]+1]


def check_projections():
    rng=Random(361013)
    calls=gap=0
    for _ in range(18):
        # 允许单一坐标并列；真实点本身互异。
        xx=sorted(F(rng.randrange(20,39),20) for _ in range(6))
        yy=sorted(F(rng.randrange(2,25),10) for _ in range(6))
        C=sorted(set(zip(xx,yy)))
        for lam in (1,4):
            lines={(x,F(0)) for x,y in C}|{(F(0),lam*y) for x,y in C}|set(C)
            if lam==4: lines.update([(F(1),F(0)),(F(2),F(0))])
            knots={(D-b)/(a-A) for (a,b),(A,D) in combinations(lines,2) if a!=A}
            for d in (1,2,3):
                projections=[projected(C,i,d,lam) for i in range(len(C))]
                for s in samples(knots|{t for spans in projections for l,h,_,__ in spans for t in (l,h)}):
                    valid=set()
                    for b in samples({a*s+c for a,c in lines}):
                        if lam==4 and not s<=b<2*s: continue
                        T={i for i,(x,y) in enumerate(C) if s*x<b and
                           (y<b if lam==1 else 4*y<=b) and s*x+y>b}
                        if len(T)<=d: valid.update(T)
                    for i,spans in enumerate(projections):
                        exists=i in valid
                        assert exists==any(inc(s,span) for span in spans)
                        calls+=1
                        if d<=i<len(C)-d:
                            X,Y=C[i-d]
                            A,B=C[i+d]
                            if s*X>lam*B-Y and s*(A-X)<Y:
                                assert not exists
                                gap+=1
    print(f"两个顶门的斜率投影与截距单元比对 {calls} 次，其中严格禁区 {gap} 次")


def check_exchanges():
    rng=Random(361014)
    switches=certified=0
    for _ in range(130):
        rows=[[set(rng.sample(range(16),rng.randrange(2,7))) for _ in range(3)]
              for _ in range(3)]
        F0=set(rng.sample(range(16),2))
        choices,private,hist=exchange(rows,F0,[rng.randrange(3) for _ in rows])
        switches+=len(hist)-1
        # 对每一行枚举其他行的所有选择；由此得到有限候选表的实际阈值。
        for i,row in enumerate(rows):
            others=[rr for j,rr in enumerate(rows) if j!=i]
            cap=max(min(len(T&(F0|set().union(*rest))) for T in row) for rest in product(*others))
            assert len(row[choices[i]])-len(private[i])<=cap
            certified+=1
        assert hist[-1]>=min(penalty(rows,v,F0) for v in product(range(3),repeat=3))
    print(f"有限替换阈值核验 {certified} 行，势函数严格下降 {switches} 次")


def saturated_state(rows,choices,C,D):
    pairs=Counter((v,z) for row,j in zip(rows,choices) for v,A in [row[j]] for z in A)
    loads=Counter()
    for (v,z),n in pairs.items():
        loads[z]+=min(C,n)
    return sum(min(D,n) for n in loads.values()),pairs,loads


def saturated_check(rows,C,D):
    choices=[0]*len(rows)
    potential=lambda x:saturated_state(rows,x,C,D)[0]
    while True:
        switched=False
        for i,row in enumerate(rows):
            x=choices[:]
            best=potential(choices)
            for j in range(len(row)):
                x[i]=j
                score=potential(x)
                if score>best:
                    choices[i]=j
                    best=score
                    switched=True
        if not switched: break
    value,pairs,loads=saturated_state(rows,choices,C,D)
    H={z for z,n in loads.items() if n>=D}
    U=set().union(*(A for row in rows for _,A in row))
    total_marginal=0
    for i,row in enumerate(rows):
        v,A=row[choices[i]]
        marginal=sum(pairs[v,z]<=C and loads[z]<=D for z in A)
        reduced=rows[:i]+rows[i+1:]
        assert marginal==value-saturated_state(reduced,choices[:i]+choices[i+1:],C,D)[0]
        for u,E in row:
            assert sum(z not in H and pairs[u,z]<C for z in E)<=marginal
        total_marginal+=marginal
    assert total_marginal<=D*len(U)
    for z in H:
        assert sum(n for (_,y),n in pairs.items() if y==z)>=D
        assert C*sum(y==z for _,y in pairs)>=D
    return H, {key for key,n in pairs.items() if n>=C}


def check_saturation():
    rng=Random(361015)
    for _ in range(140):
        traces=[set(rng.sample(range(12),rng.randint(3,7))) for _ in range(7)]
        rows=[]
        for i in range(rng.randint(2,9)):
            row=[]
            for v in rng.sample(range(7),rng.randint(1,4)):
                points=sorted(traces[v])
                row.append((v,set(rng.sample(points,rng.randint(1,len(points))))))
            rows.append(row)
        saturated_check(rows,rng.randint(1,3),rng.randint(2,6))
    H,B=saturated_check([[(0,{1})] for _ in range(8)],2,4)
    assert not H and B=={(0,1)}
    H,B=saturated_check([[(v,{1})] for v in range(6)],2,4)
    assert H=={1} and not B
    print("跨根双重计数核验 140 张表，另核验两种不同重复来源")


def check_geometry(lam):
    r,L=129,3
    piv,fans=check_crossed(r,L,lam,export_verified=True)
    root=set(range(r))
    def ids(i,side,j):
        return {i}|{(i,side,j,k) for k in range(r-1)}
    opts=[[root,ids(0,True,1)]]+[[ids(i,False,1)] for i in range(r)]
    # 左侧各组外包窗互不相交；第一个请求的两种候选都在其右侧。
    ordered=sorted((qs[1][2],qs[3][2]-qs[1][2]) for _,side,_,qs,_,_ in fans if not side)
    assert all(s+5*width/16<t-5*width2/16 for (s,width),(t,width2) in zip(ordered,ordered[1:]))
    assert max(s+5*width/16 for s,width in ordered)<F(1,2)
    assert all(qs[1][2]-5*(qs[3][2]-qs[1][2])/16>3 for _,side,_,qs,_,_ in fans if side)
    selected,private,hist=exchange(opts,set())
    assert hist==[r,1] and selected[0]==1 and min(map(len,private))==r-1
    d=(r-1)//128
    checked=0
    for _,_,bands,qs,_,_ in fans:
        for (x,y0,y1,n),(_,_,s) in zip(bands,qs):
            assert n==r-1 and (lam*y1-y0)/x<s
            assert n-2*d>0 and 2*d+1<=(r+31)//32
            checked+=n-2*d
    print(f"顶门系数 {lam}，真实重叠费用 {hist[0]} 降至 {hist[-1]}，"
          f"每条至少 {min(map(len,private))} 个私有真点，认证 {checked} 个列内关联无较大斜率见证")


if __name__=="__main__":
    check_exchanges()
    check_saturation()
    check_projections()
    for model in (1,4):
        check_geometry(model)
