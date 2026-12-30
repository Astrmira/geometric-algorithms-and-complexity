from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import json
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(c,a):return tuple(c*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm2(a):return dot(a,a)
def sign(x):return (1 if x>0 else -1 if x<0 else 0)
def det(A):
    A=[list(map(F,r)) for r in A];n=len(A);d=F(1)
    for j in range(n):
        i=next((i for i in range(j,n)if A[i][j]),None)
        if i is None:return F(0)
        if i!=j:A[j],A[i]=A[i],A[j];d=-d
        p=A[j][j];d*=p
        for i in range(j+1,n):
            q=A[i][j]/p
            for k in range(j+1,n):A[i][k]-=q*A[j][k]
    return d
def solve(A,b):
    A=[list(map(F,r))+[F(x)] for r,x in zip(A,b)];n=len(A)
    for j in range(n):
      i=next((i for i in range(j,n)if A[i][j]),None)
      if i is None:return None
      A[j],A[i]=A[i],A[j];p=A[j][j];A[j]=[v/p for v in A[j]]
      for i in range(n):
        if i!=j:
            p=A[i][j];A[i]=[x-p*y for x,y in zip(A[i],A[j])]
    return tuple(a[-1]for a in A)
def cof3(A):
    return tuple((-1)**j*det([r[:j]+r[j+1:]for r in A])for j in range(4))
def clear(r):
    D=lcm(*(v.denominator for v in r));return [v.numerator*(D//v.denominator)for v in r]
def pa(a,b):
    c=[0]*max(len(a),len(b))
    for i,v in enumerate(a):c[i]+=v
    for i,v in enumerate(b):c[i]+=v
    while c and c[-1]==0:c.pop()
    return c
def pm(a,b):
    if not a or not b:return []
    c=[0]*(len(a)+len(b)-1)
    for i,v in enumerate(a):
      for j,w in enumerate(b):c[i+j]+=v*w
    while c and c[-1]==0:c.pop()
    return c
def pdet(rows):
    n=len(rows);dp={0:[1]}
    for i in range(n):
      N={}
      for mask,v in dp.items():
        for j in range(n):
          if (mask>>j)&1:continue
          k=mask|(1<<j);z=pm(v,rows[i][j]);s=(-1)**((mask>>(j+1)).bit_count())
          N[k]=pa(N.get(k,[]),[s*w for w in z])
      dp=N
    return dp[(1<<n)-1]
def detsigneval(poly,eps):
    return sign(sum(F(c)*eps**i for i,c in enumerate(poly)))
# Explicit rational regular-simplex perturbation; four signs forming regular tetra.
U=[(F(0),F(0),F(0),F(1))]+[tuple(F(24,43)*x for x in s)+(F(-11,43),)for s in [(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)]]
M=[[0,-9,7,-11,13],[-10,0,9,-10,11],[14,7,0,-18,-3],[11,15,-20,0,-6],[-4,11,7,-14,0]]
assert all(norm2(u)==1 for u in U)
assert det([[F(1),*p]for p in U])
W=[tuple(sum(M[i][j]*U[j][k]for j in range(5))for k in range(4))for i in range(5)]
W=[sub(v,sc(dot(v,u),u))for u,v in zip(U,W)]
assert all(dot(u,v)==0 and norm2(v)>0 for u,v in zip(U,W))
NN={};macrotest=0
for i,j in combinations(range(5),2):
    n=cof3([sub(U[j],U[i]),W[i],W[j]]);assert any(n)
    assert dot(n,sub(U[j],U[i]))==0 and dot(n,W[i])==dot(n,W[j])==0
    V=[dot(n,sub(U[i],U[k]))for k in range(5)if k not in (i,j)]
    assert all(v>0 for v in V)or all(v<0 for v in V)
    if V[0]<0:n=sc(-1,n)
    NN[i,j]=NN[j,i]=n;macrotest+=3
# Independent macro boundary-side cycle, using a compact normal cone section.
def cycle(adj):
    s=min(adj);r=[s];p=None;q=s
    while True:
        assert len(adj[q])==2
        t=next(i for i in adj[q] if i!=p)
        if t==s:break
        assert t not in r;r.append(t);p,q=q,t
    assert len(r)==len(adj);return r
macroorders=[];conechecks=0
for i in range(5):
    J=[j for j in range(5)if j!=i]
    diff=[sub(U[i],U[j])for j in J];eta=tuple(sum(a[k]for a in diff)for k in range(4))
    for j in J:
        assert dot(NN[i,j],eta)>0
    adj={j:[]for j in J}
    for j,k in combinations(J,2):
        n=solve([W[i],sub(U[i],U[j]),sub(U[i],U[k]),eta],[0,0,0,1])
        if n is None:continue
        V=[dot(n,sub(U[i],U[l]))for l in J if l not in (j,k)];conechecks+=len(V)
        if all(v>=0 for v in V):
            assert all(v>0 for v in V)
            adj[j].append(k);adj[k].append(j)
    macroorders.append(cycle(adj))
# Actual rational sphere endpoints on the prescribed tangent great circles.
# Their affine rows can be multiplied by positive denominators, yielding quadratic polynomials in tiny scale.
rows=[]
for i in range(5):
    r=norm2(W[i])
    for s in [-1,1]:
        raw=[[F(1),F(0),r]]+[[u,2*s*v,-r*u]for u,v in zip(U[i],W[i])]
        vals=clear([z for a in raw for z in a])
        rows.append([vals[t:t+3]for t in range(0,15,3)])
polys={};leading={};expo=3
for q in combinations(range(10),5):
    p=pdet([rows[i]for i in q]);assert p
    j=next(i for i,c in enumerate(p)if c)
    leading[q]=sign(p[j]);polys[q]=p
    bb=max((abs(c).bit_length()for c in p[j+1:]),default=1)-abs(p[j]).bit_length()+4
    expo=max(expo,bb)
eps=F(1,1<<expo)
P=[]
for i in range(5):
    r=norm2(W[i])
    for s in [-1,1]:
        p=tuple(((1-eps*eps*r)*u+2*s*eps*v)/(1+eps*eps*r)for u,v in zip(U[i],W[i]))
        assert norm2(p)==1;P.append(p)
D={q:sign(det([[F(1),*P[i]]for i in q]))for q in leading}
assert D==leading
assert all(detsigneval(polys[q],eps)==leading[q]for q in leading)
def facet_inventory(D):
    F0=[];checks=0
    for f in combinations(range(10),4):
        V=[D[tuple(sorted((*f,i)))]*(-1)**sum(j>i for j in f)for i in range(10)if i not in f];checks+=len(V)
        if all(v==V[0] for v in V):F0.append(f)
    return F0,checks
facets,checks=facet_inventory(D);assert len(facets)==35
for i,j in combinations(range(5),2):assert (2*i,2*i+1,2*j,2*j+1) in facets
edges={e for f in facets for e in combinations(f,2)};assert len(edges)==45
linkorders=[]
for i in range(5):
    e={2*i,2*i+1};J=[j for j in range(10)if j not in e];adj={j:[]for j in J}
    for f in facets:
      if e<=set(f):
        u,v=set(f)-e;adj[u].append(v);adj[v].append(u)
    L=[j//2 for j in cycle(adj)]
    C=[a for j,a in enumerate(L)if a!=L[j-1]]
    assert len(C)==4 and len(set(C))==4
    linkorders.append(C)
def standard(C):
    i=C.index(min(C));return C[i:]+C[:i]
def equiv(A,B):return standard(A)==standard(B)or standard(A[::-1])==standard(B)
assert all(equiv(C,A)for C,A in zip(linkorders,macroorders))
# Global circular order up to reversal would be obtained by inserting label 0 in
# one of the 4 slots of restriction to the other labels. Check all possibilities.
bad=[]
for i in range(4):
    A=linkorders[0][:];A.insert(i,0)
    wrong=[j for j in range(5) if not equiv([x for x in A if x!=j],linkorders[j])]
    assert wrong;bad.append([A,wrong])
# Earlier ordinary simplex exact positivity is an independent K5 tangent control.
ordinary_checks=0
for i,j in combinations(range(5),2):
    K=[k for k in range(5)if k not in (i,j)]
    a=[F(M[i][k])for k in K];b=[F(M[j][k])for k in K]
    z=(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
    assert all(x>0 for x in z)or all(x<0 for x in z);ordinary_checks+=3
print(json.dumps(dict(macros=[[str(v)for v in u]for u in U],tangents=[[str(v)for v in w]for w in W],row_matrix=M,macro_strict_checks=macrotest,macro_cone_checks=conechecks,regular_simplex_positive_checks=ordinary_checks,macro_normal_orders=macroorders,actual_link_orders=linkorders,dyadic_scale_exponent=expo,leading_polynomial_minors=len(leading),actual_lifted_minors=len(D),actual_hull_sign_tests=checks,actual_facets=[list(f)for f in facets],actual_edges=len(edges),global_order_exclusions=bad,actual_points=[[str(v)for v in p]for p in P]),separators=(',',':')))
