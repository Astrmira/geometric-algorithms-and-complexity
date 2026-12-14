from itertools import permutations
from pathlib import Path
def read(s):return [list(map(int,l.split())) for l in Path(s+'.txt').read_text().splitlines()]
P=[p+[1] for p in read('sites')]
assert len(P)==21 and all(len(p)==4 for p in P)
Q=(19,3,8,44)
def edges(h):return zip(h,h[1:]+h[:1])
def members(i):
    a,b=divmod(i,7)
    return {a,7+b,14+4*(a+b)%7}
S={i:members(i) for i in Q}
assert len(set.union(*S.values()))==12
flow=read('flow')
w={i:[0]*21 for i in Q}
for i,u,c in flow:
    assert i in Q and 0<=u<21 and c>0
    w[i][u]+=c if u in S[i] else -c
for u in range(21):assert sum(w[i][u] for i in Q)==0
for i in Q:
    assert any(w[i])
    for j in range(4):assert sum(a*b[j] for a,b in zip(w[i],P))==0
print('signed stress terms',len(flow),'incompatible tests',Q)
cycles={h for k in (2,3,4) for h in permutations(Q,k) if h[0]==min(h) and h[1]<=h[-1]}
print('unoriented simple cycles',len(cycles))
bounds=[]
for k,*row in read('no-cycle'):
    h=tuple(row[:k]);cycles.remove(h)
    assert len(row)==5*k
    coeff=[row[j:j+4] for j in range(k,5*k,4)]
    assert all(sum(a)==0 for a in zip(*coeff))
    for (i,j),t in zip(edges(h),coeff):
        for u in S[i]^S[j]:
            v=sum(a*b for a,b in zip(t,P[u]))
            bounds.append(v if u in S[i] else -v)
assert not cycles and min(bounds)>0
print('strict signed evaluations',len(bounds),'minimum',min(bounds))
