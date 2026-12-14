"""Exact C7 transversal via reachable-hit labels. No dependencies or solver."""
from itertools import product, combinations
def roster():
    for a,b,c in combinations(range(5),3):
        for u in product(range(3),repeat=3):
            for v in product(range(3),repeat=3):
                if any((u[k-1]!=v[k-1]) != (a<k<c and k!=b) for k in (1,2,3)):
                    continue
                mid=tuple(v[i-1] if i<b else u[i-1] for i in (1,2,3))
                yield tuple(27*h+9*x+3*y+z for h,(x,y,z) in [(a,u),(b,mid),(c,v)])

cover={0,1,2,3,4,5,7,8,10,13,15,17,18,20,21,23,25,36,38,39,41,46,49,53,
       55,56,58,59,60,62,69,70,71,74,77,78,81,84,88,91,94,99,102,106,
       109,110,112,113,114,116,117,119,120,122,124,127,128,130,131,132,134}
edges=set(roster())
assert len(cover)==61 and len(edges)==621 and all(cover.intersection(t)for t in edges)
print('upper: 61 sites hit all 621 triples')
digits=range(3)
W=list(product(digits,repeat=3))
weight=(0,9,13)
def pot(f):
    return sum(weight[x]for x in f)
def endpoint(f):
    return max(sum(a)+sum(i<j for i,j in zip(a,f))for a in product(range(2),repeat=3)
               if all(a[i]<=f[j]for i in digits for j in digits if i!=j))
def middle(f,g):
    if any(f[i]+g[j]>2 for i in digits for j in digits if i!=j):
        return 1000
    return 54-pot(f)-pot(g)-7*sum(i+j<2 for i,j in zip(f,g))
L={f:3+pot(f)-7*endpoint(f)for f in W}
B=[[middle(f,g)for g in W]for f in W]
assert min(L.values())>=0 and min(map(min,B))>=0
# Each row is a 3x3 array, indexed first by z, then by y.
rows=list(product(range(27),repeat=3))
def flat(row):
    return sum((W[j]for j in row),())
H={r:sum(L[line]for line in zip(*(W[j]for j in r)))for r in rows}
for axis in digits:
    # Replace axis g[axis,:] with f[axis,:] by min-plus contraction.
    H={r:min(b+H[r[:axis]+(j,)+r[axis+1:]]for j,b in enumerate(B[r[axis]]))for r in rows}
assert min(H.values())==2
pool=sorted((v,flat(k))for k,v in H.items()if v<=15-2*2)
print('row types:',len(rows),'minimum row deficit:',pool[0][0],'eligible rows:',len(pool))
n=0
for i,(a,A) in enumerate(pool):
    if 3*a>15:break
    for j in range(i,len(pool)):
        b,Y=pool[j]
        if a+2*b>15:break
        for k in range(j,len(pool)):
            c,Z=pool[k]
            if a+b+c>15:break
            n+=1
            assert a+b+c+sum(L[t]for t in zip(A,Y,Z))>15
print('unordered row triples tested:',n,'none with deficit <=15')
print('lower: 75 unmarked sites impossible; transversal number = 61')
