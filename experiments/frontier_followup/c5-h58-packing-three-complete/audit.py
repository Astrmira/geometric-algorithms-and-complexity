"""Independent chart-roster check; recompute shape orbits and feasible strata."""
from itertools import combinations,combinations_with_replacement,permutations
edges=list(combinations(range(4),2))
def canon(m):
    return min(sum(1<<edges.index(tuple(sorted((p[i],p[j]))))
                   for k,(i,j) in enumerate(edges) if m>>k&1)
               for p in permutations(range(4)))
shapes={canon(m) for m in range(64) if m.bit_count()<=4}
lo=set();hi=set()
for x in combinations_with_replacement(range(8),3):
    L=sum(x)
    for m in shapes:
        r=m.bit_count()
        if 43-L-r>3*min(8,11-r):continue
        if L<18:lo.add((L,m))
        else:hi.add((L,x[::-1]))
        assert x[0]>=1
seen=set();tot=0
for line in open('LOW.txt'):
    a,b,_,_,*vals=line.split()
    label=int(a[2:]),canon(int(b[2:]))
    assert label not in seen and len(vals)==7 and vals[-2:]==['0','0']
    seen.add(label);tot+=int(vals[0])
assert seen==lo
print('Low:',len(lo),'shape strata;',tot,'initial attachment triples; no complete local survivors')
seen=set();nt=nc=0
for line in open('HIGH.txt'):
    first,*rows=line.strip().split(' | ')
    l,x,_,_,_,v=first.split();l=int(l)
    label=l,tuple(map(int,x.split(',')))
    assert label not in seen and len(rows)==5
    seen.add(label);nt+=int(v)
    for i,row in enumerate(rows):
        j,vals=row.split(':')
        a,b,c=map(int,vals.split(','))
        assert i==int(j) and b==c==0
        if i==0:assert a<=int(v) and (l==18 or a==int(v))
        if i==4:nc+=a
assert seen==hi
print('High:',len(hi),'sorted join strata;',nt,'safe anchor triples;',nc,'four-row prefixes; no complete local survivors')
