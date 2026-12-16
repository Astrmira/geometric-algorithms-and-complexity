"""Independent final lift: Python sets and direct two-symbol projections."""
from itertools import groupby, combinations
from pathlib import Path

w=Path(__file__).with_name('WORD21.txt').read_text().strip()
assert len(w)==104 and len(set(w))==21
N=len(w);X='V'
assert X not in w
slots=[(i,b) for i in range(N) for b in (0,1)]+[(N,0)]
old={}
for i in range(N+1):
    v=set();old[i,i]=frozenset()
    for j in range(i,N):
        v.add(w[j]);old[i,j+1]=frozenset(v)

def project(u,a,b):return len(list(groupby(x for x in u if x in (a,b))))
def normalize(u):
    labels={c:chr(65+i)for i,c in enumerate(dict.fromkeys(u))}
    return ''.join(labels[c]for c in u)

assert all(project(w,a,b)<=4 for a,b in combinations(set(w),2))

def insert(g):
    hits=set()
    for left,right in combinations(slots,2):
        occupied=old[0,left[0]+left[1]] & old[right[0],N]
        remaining=g-left[1]-right[1]-2
        if remaining<0:continue
        def descend(p,interior,prior):
            if not interior:
                block=old[p[-1][0],right[0]+right[1]]
                if not block or block&prior:return
                ends=set(p+[right]);u=[]
                for i in range(N+1):
                    if (i,0) in ends:u.append(X)
                    if i<N:
                        if (i,1) in ends:u.extend((w[i],X))
                        u.append(w[i])
                u=''.join(u)
                assert len(u)==N+g and all(a!=b for a,b in zip(u,u[1:]))
                assert all(project(u,a,X)<=4 for a in set(w))
                assert ''.join(a for a,_ in groupby(c for c in u if c!=X))==w
                hits.add(normalize(u));return
            for i in range(p[-1][0]+1,right[0]+1):
                t=(i,0)
                if t>=right:break
                block=old[p[-1][0],i]
                if not block or block&prior:continue
                descend(p+[t],interior-1,prior|block)
        descend([left],remaining,occupied)
    return hits

for gain,expected in ((5,275),(6,0)):
    n=len(insert(gain));assert n==expected,(gain,n)
    print(f"21-label seed, gain {gain}: {n} canonical children")
