"""The three order classes recovered at cap 24. No search dependencies."""
from collections import Counter, defaultdict
from itertools import combinations
from check import count_sphere, patch, boundary

def witness(n, b):
    assert n>=2 and b in (5,6,7)
    m = 6*n+5
    z,h,u = 0,1,2
    rings = [[3+6*t+j for j in range(6)] for t in range(n)]
    first, last = rings[0],rings[-1]
    cap = [3+6*n+j for j in range(3)]
    fs = []
    def strip(low, high):
        for i in range(6):
            j = (i+1)%6
            fs.extend([(low[i],low[j],high[i]),(low[j],high[i],high[j])])
    strip([z,h,u,-1,u,h],first)
    fs = [f for f in fs if -1 not in f] + [(u,first[2],first[3])]
    for a,c in zip(rings,rings[1:]):
        strip(a,c)
    for i in range(6):
        fs.append((last[i],last[(i+1)%6],cap[i//2]))
        if i%2==0:
            fs.append((last[i],cap[i//2],cap[i//2-1]))
    fs.append(tuple(cap))
    deg = count_sphere(fs)
    assert len(deg)==m+1 and deg[z]==3
    load = Counter()
    for e in boundary((u,first[2],first[3])):
        load[e] += 2
    for i in range(3):
        load[last[2*i+1],cap[i]] += 4
    assert all(4*deg[i]+sum(t for e,t in load.items() if i in e)==24 for i in range(1,m+1))
    out = []
    t = m+1
    for f in fs:
        if b==5 and set(f)=={z,h,first[0]}:
            new,t = patch(f,{i:1+int(i==h) for i in f},t)
        elif (b==7 and set(f)=={z,h,first[0]}) or (b==5 and set(f)=={h,first[0],first[1]}):
            x = z if b==7 else first[0]
            new,t = patch(f,{i:2+int(i==x) for i in f},t)
        else:
            new = []
            root = t
            t += 1
            for e in boundary(f):
                x,y = e
                prev = root
                for j in range(1+load.pop(e,0)):
                    new.extend([(x,prev,t),(y,prev,t)])
                    prev = t
                    t += 1
                new.append((x,y,prev))
        out.extend(new)
    assert not load
    deg = count_sphere(out)
    assert deg[z]==b+6 and all(deg[i]==24 for i in range(1,m+1))
    assert max(deg[i] for i in range(m+1,t))==6
    k = 12+18*m+b
    assert k==len(out)
    stars = defaultdict(list)
    for i,f in enumerate(out):
        for x in f:
            stars[x].append(i)
    w = len({e for s in stars.values() for e in combinations(s,2)})
    assert w==30+7*(k-12)+(342*m+(39 if b==5 else 18+b*b))//2
    return k,w

if __name__=='__main__':
    for n in (2,3,4,8):
        for b in (5,6,7):
            print(f'q=24, m={6*n+5}, b={b}: k,W={witness(n,b)}')
