"""Exact local and composed controls for B2, without MILP or NumPy/SciPy."""
import ast, sys
from collections import Counter, deque
from functools import lru_cache
from itertools import product
from pathlib import Path
from typing import Dict, List, Set, Tuple

src=Path(sys.argv[1])/'src'/'strict_biregular_hardness.py'
names={'build_symplectic_gq22','build_split_cayley_gh22'}
node=ast.Module(body=[x for x in ast.parse(src.read_text()).body if isinstance(x,ast.FunctionDef) and x.name in names],type_ignores=[])
assert len(node.body)==2
exec(compile(node,str(src),'exec'))

def mask(E):return [sum(1<<i for i in e) for e in E]
def residual(E,y):return sum((r&y).bit_count()%2 for r in E)
def kernel(rows,n):
    R=list(rows);I=[1<<i for i in range(len(R))];p=[]
    for i in range(n):
        j=next((j for j in range(len(p),len(R)) if R[j]>>i&1),None)
        if j is None:continue
        k=len(p);R[j],R[k]=R[k],R[j];I[j],I[k]=I[k],I[j]
        for z in range(len(R)):
            if z!=k and R[z]>>i&1:R[z]^=R[k];I[z]^=I[k]
        p.append(i)
    return [(1<<j)^sum(1<<i for i,r in zip(p,R) if r>>j&1) for j in range(n) if j not in p],I[len(p):]

def gadget(n,E):
    rm=mask(E);B,D=kernel(rm,n);Y=[0]
    for b in B:Y += [y^b for y in Y]
    assert all(any(v>>i&1 for v in D) for i in range(n))
    assert all(residual(rm,y)==0 for y in Y)
    pair=next(y for y in Y if y.bit_count()==2*n//3 and (y&rm[0]).bit_count()==2)
    zero=next(y for y in Y if y.bit_count()==2*n//3-2 and y&rm[0]==0)
    sz=[next(y for y in Y if y.bit_count()==2*n//3 and (y&1)==p) for p in (0,1)]
    ports=[];edges=list(E[1:])
    for i,w in enumerate(E[0]):
        start=n+i*(n+1);p=start+n;ports.append(p)
        for j,e in enumerate(E):
            edges.append(tuple(p if (j==0 and x==0) else start+x for x in e))
        edges.append((p,w,start))
    G=mask(edges)
    def witness(bits,more):
        y=pair if more else zero
        for i,p in enumerate(bits):
            start=n+i*(n+1)
            y|=sz[p]<<start
            y|=p<<ports[i]
        return y
    for bits in product((0,1),repeat=3):
        for more in (False,True):
            y=witness(bits,more);r=residual(G,y)
            assert r==2*more and y.bit_count()-r==8*(n//3)-2+sum(bits)
            assert tuple((y>>p)&1 for p in ports)==bits
    print('base',n,'kernel dimension',len(B),'all singleton syndromes excluded;',
          'zero core',hex(zero),'two-boundary core',hex(pair),'16 explicit local saturation witnesses')
    return 4*n+3,ports,edges,witness

def gp(n,j):
    return [(i,(i+1)%n) for i in range(n)]+[(i,n+i) for i in range(n)]+[(n+i,n+(i+j)%n) for i in range(n)]
def mob(n):return [(i,(i+1)%n) for i in range(n)]+[(i,i+n//2) for i in range(n//2)]
def lcf(n,seq):
    return [(i,(i+1)%n) for i in range(n)]+sorted({tuple(sorted((i,(i+seq[i%len(seq)])%n))) for i in range(n)})

def graph_independent(n,edges):
    a=[0]*n
    for u,v in edges:a[u]|=1<<v;a[v]|=1<<u
    @lru_cache(None)
    def rec(M):
        if not M:return (0,0)
        v=(M&-M).bit_length()-1
        h,x=rec(M^(1<<v));j,y=rec(M&~((1<<v)|a[v]))
        return (h,x) if h>j+1 else (j+1,y|(1<<v))
    return rec((1<<n)-1)

def girth_lower(n,edges,g):
    # A shortest cycle <2g has a root on the cycle and a repeated BFS
    # visit from distinct parents at distance at most g-1.
    a=[[] for _ in range(n+len(edges))]
    for j,e in enumerate(edges):
        for v in e:a[v].append(n+j);a[n+j].append(v)
    for r in range(n):
        D={r:(0,-1)};Q=deque([r])
        while Q:
            u=Q.popleft();d,p=D[u]
            for v in a[u]:
                if v==p:continue
                if v in D:
                    assert d+D[v][0]+1>=2*g
                elif d<g-1:D[v]=(d+1,u);Q.append(v)

for builder,g,examples in [(build_symplectic_gq22,4,[('Q3',8,gp(4,1),4),('M8',8,mob(8),3)]),
                            (build_split_cayley_gh22,6,[('Nauru',24,gp(12,5),12),('McGee',24,lcf(24,[-12,7,-7]),10)])]:
    nbase,E=builder()
    size,ports,edges,witness=gadget(nbase,E)
    for name,n,G,pred in examples:
        s,I=graph_independent(n,G);assert s==pred
        k=n//2;N=n+k*size;H=[]
        for z in range(k):
            shift=n+z*size
            H.extend(tuple(shift+v for v in e) for e in edges)
            H.extend((*G[3*z+j],shift+p) for j,p in enumerate(ports))
        assert len(H)==N and len(set(map(frozenset,H)))==N
        assert Counter(v for e in H for v in e)==Counter({i:3 for i in range(N)})
        girth_lower(N,H,g)
        h=mask(H);ex=((1<<n)-1)^I
        cut=[((ex>>a)^(ex>>b))&1 for a,b in G];uncut=[j for j,c in enumerate(cut) if not c]
        assert len(uncut)==3*k-3*s
        W0=k*(8*(nbase//3)-2)+n+2*s;rs={}
        for a in range(len(uncut)+1):
            flags=cut.copy()
            for j in uncut[:a]:flags[j]=1
            for b in range(k+1):
                w=ex
                for i in range(k):
                    w|=witness(flags[3*i:3*i+3],i<b)<<(n+i*size)
                r=residual(h,w)
                assert r==a+2*b and w.bit_count()==W0+r
                rs[r]=w
        Rmax=5*k-3*s
        assert set(rs)==set(range(0,Rmax+1,1 if s<k else 2))
        print(name, 'N=M',N,'alpha',s,'W0',W0,'explicit residual levels',len(rs),'max',Rmax)
# Exact odd path local payoff and matching-based filler on K3,3.
for d in range(1,7):
    for L,R in product((0,1),repeat=2):
        states=((L,*z,R) for z in product((0,1),repeat=2*d))
        best=max(sum(v[1:-1]) for v in states if not any(a and b for a,b in zip(v,v[1:])))
        assert best==d-(L and R)
K=[(i,j) for i in range(3) for j in range(3,6) if (i,j)!=(0,3)]+[(0,6),(3,6)]
assert all(max(sum(v) for v in product((0,1),repeat=7) if v[6]==p and not any(v[i] and v[j] for i,j in K))==3 for p in (0,1))
count=0
for n in range(16,191,2):
    for K0 in range((n+3)//4,n//2+1):
        r=8*K0-3*n
        if r>=0:
            b=(r//2)%2;a=(r+6*b)//4
        else:
            a=next(j for j in range(3) if (4*j-r)%6==0);b=(4*a-r)//6
        added=4*a+6*b
        assert added<=n+16 and 8*(K0+a+3*b)==3*(n+added)
        count+=1
print('24 exact path endpoint controls, two exact filler states,',count,'exact constant-threshold padding controls.')
