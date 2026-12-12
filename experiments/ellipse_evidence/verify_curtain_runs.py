"""核验笔记 36c 的截断直线、最少段数、单调顶高和交错构造。"""

from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def segments(word):
    result = []
    start = stop = None
    for i, sign in enumerate((*word, '-')):
        if sign == '+':
            if start is None:
                start = i
            stop = i
        elif sign == '-' and start is not None:
            result.append((start, stop))
            start = stop = None
    return result


def check_minimum():
    count = 0
    for length in range(1, 8):
        for word in product('+-*', repeat=length):
            permitted = [bits for bits in product((0, 1), repeat=length)
                         if all(w=='*' or b==(w=='+') for w,b in zip(word,bits))]
            opt = min(sum(v and (i==0 or not seq[i-1]) for i,v in enumerate(seq))
                      for seq in permitted)
            got = segments(word)
            assert len(got) == opt
            covers = [any(i<=t<=j for i,j in got) for t in range(length)]
            assert all(c or w!='+' for w,c in zip(word,covers))
            assert all(not c or w!='-' for w,c in zip(word,covers))
            count += 1
    return count


def inside(p, label, horn):
    x,y = p
    a,b = label
    top = 4*y<=b if horn else y<b
    return x<a and top and b*(a-x)<a*y


def gates(p, label, horn):
    x,y = p
    a,b = label
    return x<a, (4*y<=b if horn else y<b), a/b>(a-x)/y


def check_traces(points, labels, horn):
    assert labels==sorted(labels,key=lambda t:t[0])
    n_labels = len(labels)
    traces = [{p for p in points if inside(p,t,horn)} for t in labels]
    required = [set(sorted(S,key=lambda p:(p[1],p[0]))[:(len(S)+1)//2]) for S in traces]
    drawn = [set() for _ in labels]
    n_pieces = forced_valleys = ties = 0
    for p in points:
        gs = [gates(p,t,horn) for t in labels]
        assert all((p in S)==all(g) for g,S in zip(gs,traces))
        signs = ['+' if p in req else '-' if g[2] and p not in S else '*'
                 for g,S,req in zip(gs,traces,required)]
        runs = segments(signs)
        mandatory = [i for i in range(n_labels) if signs[i]=='+']
        valleys = sum(any(not gs[t][1] for t in range(i+1,j))
                      for i,j in zip(mandatory,mandatory[1:]))
        assert len(runs)==bool(mandatory)+valleys
        forced_valleys += valleys
        for i,j in runs:
            for h in range(i,j+1):
                if gs[h][2]:
                    assert p not in drawn[h]
                    drawn[h].add(p)
        n_pieces += len(runs)
        ties += sum(p[0]==a or (p[1]*(4 if horn else 1)==b)
                    or b*(a-p[0])==a*p[1] for a,b in labels)
    assert all(A<=D<=S for A,D,S in zip(required,drawn,traces))
    assert all(len(drawn[i]&drawn[j])<=len(traces[i]&traces[j])
               for i,j in combinations(range(n_labels),2))
    return n_pieces, forced_valleys, ties


def check_instances():
    random = Random(3603)
    cases = pairs = runs = valleys = ties = 0
    special = [(F(9,8),F(8)),(F(5,4),F(1,4)),(F(11,8),F(8)),
               (F(3,2),F(1,4)),(F(25,16),F(6))]
    families = [special]+[sorted([(F(random.randrange(16,32),16),
                                    F(random.randrange(1,33),8)) for _ in range(18)],
                                  key=lambda t:t[0]) for _ in range(16)]
    for labels in families:
        grid = {(F(i,16),F(j,16)) for i in range(9,33) for j in range(1,24)}
        for a,b in labels:
            for x in (a,3*a/4,a/2):
                grid.update([(x,b),(x,b/4)])
                if x<a:
                    grid.add((x,b*(a-x)/a))
        for horn in (False,True):
            f,g,e = check_traces(grid,labels,horn)
            cases += 1
            pairs += len(grid)*len(labels)
            runs += f
            valleys += g
            ties += e
    assert valleys and ties
    return cases,pairs,runs,valleys,ties


def check_monotone_ranks():
    count = both = repaired = 0
    for pairs in product([(u,h) for h in range(1,4) for u in range(1,h+1)],repeat=4):
        low,high = zip(*pairs)
        options = list(product(*(range(a,b+1) for a,b in pairs)))
        up = any(all(i<=j for i,j in zip(s,s[1:])) for s in options)
        down = any(all(i>=j for i,j in zip(s,s[1:])) for s in options)
        assert up==all(u<=min(high[i:]) for i,u in enumerate(low))
        assert down==all(u<=min(high[:i+1]) for i,u in enumerate(low))
        both += down and up
        repaired += down and any(a<b for a,b in zip(high,high[1:]))
        count += 1
    assert repaired
    return count,both,repaired


def check_paid_gaps():
    """以独立穷举比较有总误收预算时的最少段数，也核对跨点合并。"""
    def losses(word):
        plus = [i for i,w in enumerate(word) if w=='+']
        return [word[i+1:j].count('-') for i,j in zip(plus,plus[1:])
                if '-' in word[i+1:j]]

    def oracle(word):
        out = {}
        for bits in product((0,1),repeat=len(word)):
            if any(c=='+' and not b for c,b in zip(word,bits)):
                continue
            cost = sum(c=='-' and b for c,b in zip(word,bits))
            count = sum(b and (i==0 or not bits[i-1]) for i,b in enumerate(bits))
            out[cost] = min(out.get(cost,len(word)+1),count)
        return out

    def check(words):
        alternatives = {0:0}
        for w in words:
            merged = {}
            for a,i in alternatives.items():
                for b,j in oracle(w).items():
                    merged[a+b] = min(merged.get(a+b,999),i+j)
            alternatives = merged
        gaps = sorted(v for word in words for v in losses(word))
        initial = sum(len(segments(w)) for w in words)
        costs = [0]
        for v in gaps:
            costs.append(costs[-1]+v)
        for E in range(sum(map(len,words))+1):
            assert initial-max(i for i,x in enumerate(costs) if x<=E)==min(
                k for x,k in alternatives.items() if x<=E)

    tests = 0
    for size in range(1,7):
        for w in product('+-*',repeat=size):
            check([w])
            tests += 1
    short = ['+-+','+--+','*-++','-+-+','***']
    for a,b in product(short,repeat=2):
        check((a,b))
        tests += 1
    return tests


def check_rank_variation():
    """穷举全部可行截断序列，与逐秩同时最优的扫描结果比较。"""
    weight = (0,2,7,10)
    count = 0
    for pairs in product([(a,b) for a in range(4) for b in range(a,4)],repeat=4):
        current = 0
        greedy = []
        for a,b in pairs:
            current = min(b,max(a,current))
            greedy.append(current)
        def variation(seq):
            return sum(max(0,weight[j]-weight[i]) for i,j in zip((0,*seq),seq))
        opt = min(variation(s) for s in product(*(range(a,b+1) for a,b in pairs)))
        assert variation(greedy)==opt
        count += 1
    return count


def check_star(J,r):
    a0 = F(3,2)
    p0 = (a0,F(1))
    K = F(2)**(3*r+12)
    eta = 1/(16*K**J)
    labels = []
    expected = []
    private = []
    for j in range(1,J+1):
        for high,s in ((True,K**j),(False,K**(j-J-1))):
            i = len(labels)+1
            a = a0+i*eta/(2*J+1)
            labels.append((a,s*a))
            own = set()
            for t in range(1,(r-1 if high else r)+1):
                d = F(8)**(-t)/16
                own.add((a-d,2*s*d))
            private.extend(own)
            expected.append(own|({p0} if high else set()))
    points = set(private)|{p0}
    assert len(points)==1+J*(2*r-1)
    actual = [{p for p in points if inside(p,t,True)} for t in labels]
    assert actual==expected and all(len(S)==r for S in actual)
    assert max(len(S&T) for S,T in combinations(actual,2))==1
    for (a,b),S in zip(labels,actual):
        intervals = sorted((a-y*a/b,x) for x,y in S)
        assert all(R<=L for (_,R),(L,_) in zip(intervals,intervals[1:]))
    word = [('+' if p0 in S else '-') for S in actual]
    assert all(gates(p0,label,True)[2] for label in labels)
    assert len(segments(word))==J
    assert all(min(y for x,y in S)==1 for S in actual[::2])
    pieces, breaks, _ = check_traces(points,labels,True)
    assert breaks==J-1
    assert pieces==2*J*((r+1)//2)
    guard = {(x,y/4) for x,y in private}
    assert not guard&points
    assert all(not inside(g,t,True) for g in guard for t in labels)
    matches = sorted((y/4,y) for _,y in private)
    assert all(R<L for (_,R),(L,_) in zip(matches,matches[1:]))
    for S in actual:
        for (x,y),(u,v) in combinations(sorted(S,key=lambda q:q[1]),2):
            assert (u,v/4) in guard and y<=v/4<=v
    totals = []
    for universe in (points,points|guard):
        heights = sorted(y for x,y in universe)
        current = F(0)
        variation = 0
        for (a,b),S in zip(labels,actual):
            median = sorted(y for x,y in S)[(len(S)-1)//2]
            nxt = min(b/4,max(median,current))
            variation += sum(current<y<=nxt for y in heights)
            current = nxt
        assert variation>=(r-1)*J*(J-1)//2
        totals.append(variation)
    return len(points),len(labels),pieces,breaks,totals


if __name__ == '__main__':
    print(f'最少段数穷举通过，覆盖 {check_minimum()} 个三符号字。')
    a,b,c,d,e = check_instances()
    print(f'几何谓词和低顶间隔通过，{a} 组、{b} 次点与代表比对，'
          f'{c} 段、{d} 个额外间隔、{e} 次边界相等。')
    a,b,c = check_monotone_ranks()
    print(f'顶高秩判据通过，{a} 组，双向可排 {b} 组，原顶高并非非增、下调后可非增的情形计 {c} 组。')
    print(f'误收预算下的最少段数通过，{check_paid_gaps()} 组。')
    print(f'加权高度秩的最小上升总量通过，{check_rank_variation()} 组。')
    for J,r in ((2,16),(5,20),(11,17)):
        n,m,pieces,breaks,totals = check_star(J,r)
        print(f'交错构造通过，{n} 点、{m} 条范围，整体保留半迹需 {pieces} 段，公共点贡献 {breaks} 次重启，加护卫前后的最小秩上升总量为 {totals}。')
