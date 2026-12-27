"""Independent exact rational check of witness partition/Fourier/Pfaffian sign identity."""
from fractions import Fraction as F
from itertools import product,combinations
from functools import lru_cache
import json
rows=[[(0,1),(1,1),(2,-1)],[(0,-1),(1,-1),(3,1)],[(0,1),(2,1),(3,-1)],[(0,-1),(2,-1),(3,1)]]
m=len(rows); n=4
edges=[]
for v in range(n):
    occ=[(j,s) for j,r in enumerate(rows) for w,s in r if w==v]
    for (a,sa),(b,sb) in combinations(occ,2):
        edges.append((a,b,v,sa*sb))
e=len(edges)
def crossing(x,y):
    a,b,_,_=x;c,d,_,_=y
    return a<c<b<d or c<a<d<b
q=[(i,j) for i in range(e) for j in range(i) if edges[i][2]!=edges[j][2] and crossing(edges[i],edges[j])]
polar=[sum(1<<j for j in range(e) if (max(i,j),min(i,j)) in q) for i in range(e)]
def rank(rows):
    b={}
    for x in rows:
        while x:
            p=x.bit_length()-1
            if p in b:x^=b[p]
            else:b[p]=x;break
    return len(b)
r=rank(polar)
z=[(-1)**sum(1 for i,j in q if a>>i&1 and a>>j&1) for a in range(1<<e)]
h=1
while h<len(z):
    for i in range(0,len(z),2*h):
        for j in range(i,i+h):
            x,y=z[j],z[j+h];z[j],z[j+h]=x+y,x-y
    h*=2
walsh=[(i,F(a,1<<e)) for i,a in enumerate(z) if a]
assert len(walsh)==1<<r
assert all(abs(a)==F(1,1<<(r//2)) for _,a in walsh)
def pf(a):
    @lru_cache(None)
    def rec(I):
        if not I:return F(1)
        return sum((-1)**(j+1)*a[I[0]][I[j]]*rec(I[1:j]+I[j+1:]) for j in range(1,len(I)))
    return rec(tuple(range(len(a))))
def true(t):
    return sum(prod([(F(sum(s*x[v]==1 for v,s in row))+t*sum(s*x[v]==-1 for v,s in row))/3 for row in rows]) for x in product((-1,1),repeat=n))/2**n
def prod(a):
    z=F(1)
    for x in a:z*=x
    return z
def twisted_pf(u,mask):
    N=m+(m%2)
    A=[[F(0) for j in range(N)] for i in range(N)]
    for j,(a,b,v,s) in enumerate(edges):
        A[a][b]+=s*u*u*(-1 if mask>>j&1 else 1)
    B=[[F(0) for j in range(N)] for i in range(N)]
    for a in range(N):
        for b in range(a+1,N):
            B[a][b]=1-(-1)**(a+b)*A[a][b]
            B[b][a]=-B[a][b]
    return pf(B)
def direct_matching(u):
    v=F(0);nn=0
    # Enumerate all selected edges with disjoint actual row vertices.
    def rec(j,used,sel,p):
        nonlocal v,nn
        if j==e:
            sign=(-1)**sum(1 for i,k in combinations(sel,2) if edges[i][2]==edges[k][2] and crossing(edges[i],edges[k]))
            v+=p*sign;nn+=1;return
        rec(j+1,used,sel,p)
        a,b,_,s=edges[j];mm=(1<<a)|(1<<b)
        if not used&mm:rec(j+1,used|mm,sel+[j],p*s*u*u)
    rec(0,0,[],F(1))
    return v,nn
for t in [F(0),F(1,3)]:
    a=(1+t)/2;u=(1-t)/(3*(1+t))
    exact=true(t)
    direct,nm=direct_matching(u)
    calc=sum(c*twisted_pf(u,h) for h,c in walsh)
    assert calc==direct and exact==a**m*calc
    print(json.dumps(dict(t=str(t),rows=m,variables=n,matching_edges=e,crossing_pairs=len(q),rank=r,Walsh_nonzero=len(walsh),actual_matchings=nm,exact_partition=str(exact),pfaffian_sum=str(calc))))
