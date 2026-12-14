from collections import Counter,defaultdict
from itertools import combinations
from fractions import Fraction as F
from pathlib import Path
A=Path(__file__).with_name('SEW.txt').read_text().splitlines()
assert A[0].startswith('SOL ')
history=[tuple(map(int,z.split())) for z in A[1:-4]]
groups=[tuple(frozenset(i for i in range(63) if int(x)>>i&1) for x in z.split()) for z in A[-4:]]
facets={frozenset(set(range(5))-{i}) for i in range(5)}
for n,h in enumerate(history,5):
    u,v,x,y=h; chosen=frozenset(h)
    assert len(chosen)==4 and chosen in facets and all(0<=i<n for i in h)
    edge=frozenset((u,v))
    assert set().union(*(f for f in facets if edge<=f))==set(range(n))
    visible={f for f in facets if edge<=f and f!=chosen}
    assert visible
    R=Counter(f-{i} for f in visible for i in f)
    assert max(R.values())==2 or max(R.values())==1
    facets=(facets-visible)|{t|{n} for t,c in R.items() if c==1}
    assert len(facets)==(n+1)*(n-2)//2 and all(len(f)==4 for f in facets)
    assert {e for f in facets for e in combinations(sorted(f),2)}==set(combinations(range(n+1),2))
    assert set(Counter(f-{i} for f in facets for i in f).values())=={2}
host=5+len(history)
used=set()
line_vertex={}
for comp,G in enumerate(groups):
    assert len(set(G))==5 and set(G)<=facets
    T=set().union(*G)
    assert len(T)==10 and not used&T
    used|=T
    for i,j in combinations(range(5),2):
        q=G[i]&G[j]; assert len(q)==1
        line_vertex[comp*5+i,comp*5+j]=next(iter(q))
assert len(set(line_vertex.values()))==40
# Every required edge is a host face; its intersection with the restricted
# vertex set is the same edge, even if the host tetrahedron loses vertices.
assert all(any({i,j}<=f for f in facets) for i,j in combinations(used,2))
Y=(-1863,-3145,4573,5024,6741,-629,-4741,8784,-1676,-5213,7484,-4788,7438,6751,-8526,10037,-7103,3263,11231,5927)
P=[(i+1,y) for i,y in enumerate(Y)]
lines={}
for (i,j),v in line_vertex.items():
    x,y=P[i];X,Y0=P[j];m=F(Y0-y,X-x)
    lines[v]=(m,y-m*x)
assert len(set(m for m,b in lines.values()))==40
Q=defaultdict(set)
for i,j in combinations(sorted(used),2):
    m,b=lines[i];n,c=lines[j];x=(c-b)/(m-n);y=m*x+b
    Q[x,y].update((i,j))
for comp,G in enumerate(groups):
    for l,f in enumerate(G):assert Q[P[5*comp+l]]==set(f)
assert Counter(map(len,Q.values()))=={2:660,4:20}
assert F(100000) not in {x for x,y in Q}
for j,(m,b) in lines.items():Q[F(100000),100000*m+b]={j}
assert Counter(map(len,Q.values()))=={1:40,2:660,4:20}
print('rational-constructible host',host,'sewing steps',len(history),'simplicial facets',len(facets))
print('four disjoint K5 facet nerves, selected vertices',len(used),'exposed edges',len(list(combinations(used,2))))
print('all actual source line sites',dict(sorted(Counter(map(len,Q.values())).items())),'total',len(Q))
print('line endpoint centers -> dual labels',sorted(line_vertex.items()))
