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

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def neg(a):return sc(-1,a)
def proj(u,v):return sub(u,sc(dot(u,v)/norm2(v),v))
def polyvec(C,t):return tuple(sum(c[i]*t**(j+1)for j,c in enumerate(C))for i in range(4))
def dpolyvec(C,t):return tuple(sum((j+1)*c[i]*t**j for j,c in enumerate(C))for i in range(4))
def curve(U,C,t):
    z=polyvec(C,t);z1=dpolyvec(C,t);r=norm2(z);r1=2*dot(z,z1)
    N=add(sc(1-r,U),sc(2,z));N1=add(sc(-r1,U),sc(2,z1))
    v=sc(1/(1+r),N);d=sc(1/(1+r)**2,sub(sc(1+r,N1),sc(r1,N)))
    assert norm2(v)==1 and dot(v,d)==0 and norm2(d)>0
    return v,d
C=[];newnorm=[];jets=0
for i in range(5):
    J=[j for j in range(5)if j!=i];j,k=macroorders[i][:2]
    diff=[sub(U[i],U[l])for l in J];eta=tuple(sum(a[h]for a in diff)for h in range(4));z=add(sub(U[i],U[j]),sub(U[i],U[k]))
    normal=[sc(1/dot(NN[i,l],eta),NN[i,l])for l in J];rad=sc(1/dot(U[i],eta),U[i])
    corner=solve([W[i],sub(U[i],U[j]),sub(U[i],U[k]),eta],[0,0,0,1]);assert corner
    e=min(dot(z,n)for n in normal+[rad])/2;assert e>0
    w=proj(add(neg(z),sc(e,eta)),W[i]);f=dot(w,corner);g=dot(w,rad);assert f==e and g<0
    theta=f/(f-g);n=add(sc(1-theta,corner),sc(theta,rad))
    assert dot(n,w)==dot(n,W[i])==0 and all(dot(n,d)>0 for d in diff)
    a=sc(F(1,2),W[i]);K2=sc(-2*norm2(a)/dot(w,U[i]),w)
    b=sc(F(1,2),add(K2,sc(2*norm2(a),U[i])))
    K3=cof3([U[i],n,W[i]]);K3=sc(1/max(map(abs,K3)),K3)
    c=sc(F(1,2),add(K3,sc(2*norm2(a),a)))
    K40=add(sc(-2*norm2(a),b),sc(-2*(norm2(b)+2*dot(a,c))+2*norm2(a)**2,U[i]))
    t0=proj(n,U[i]);d=sc(-(abs(dot(n,K40))+1)/(2*norm2(t0)),t0);K4=add(K40,sc(2,d))
    assert all(dot(U[i],t)==0 for t in [a,b,c,d])
    assert dot(a,b)==0 and dot(n,K2)==dot(n,K3)==0 and dot(n,K4)<0
    assert all(dot(norm,K2)<0 for norm in normal)
    assert det([W[i],K2,K3,K4])
    C.append((a,b,c,d));newnorm.append(n);jets+=14
# Exact convex polygon cyclic order via suitable coordinate projection, exploiting
# strict support that makes every listed normal a strict vertex of their hull.
def order_norms(pts):
    keys=list(pts);ax=None
    for i,j in combinations(range(4),2):
        p=pts[keys[0]];q=pts[keys[1]]
        if any((q[i]-p[i])*(pts[k][j]-p[j])!=(q[j]-p[j])*(pts[k][i]-p[i])for k in keys[2:]):
            ax=i,j;break
    assert ax is not None
    uv={k:(pts[k][ax[0]],pts[k][ax[1]])for k in keys};keys.sort(key=lambda k:uv[k])
    def cr(a,b,c):
        p,q,r=uv[a],uv[b],uv[c];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
    L=[];R=[]
    for k in keys:
      while len(L)>=2 and cr(L[-2],L[-1],k)<=0:L.pop()
      L.append(k)
    for k in reversed(keys):
      while len(R)>=2 and cr(R[-2],R[-1],k)<=0:R.pop()
      R.append(k)
    ans=L[:-1]+R[:-1];assert set(ans)==set(keys);return ans
def standard(C):
    i=C.index(min(C));return C[i:]+C[:i]
def equiv(A,B):return standard(A)==standard(B)or standard(A[::-1])==standard(B)
def expanded(m,bits):
    d=F(1,1<<bits);A=[];D=[]
    for i in range(5):
        for j in range(m):
            p,v=curve(U[i],C[i],d*F(2*j-(m-1),2));A.append(p);D.append(sc(1/max(map(abs,v)),v))
    n=len(A);NN0={};strict=0
    for i,j in combinations(range(n),2):
        q=cof3([sub(A[j],A[i]),D[i],D[j]])
        if not any(q):return None
        vals=[dot(q,sub(A[i],A[k]))for k in range(n)if k not in (i,j)]
        if not (all(v>0 for v in vals)or all(v<0 for v in vals)):return None
        if vals[0]<0:q=neg(q)
        NN0[i,j]=NN0[j,i]=q;strict+=len(vals)
    orders=[];groups=[]
    for i in range(n):
        eta=tuple(sum(A[i][h]-p[h]for p in A)for h in range(4))
        Z={j:sc(1/dot(q,eta),q)for j in range(n)if j!=i for q in [NN0[i,j]]}
        assert all(dot(NN0[i,j],eta)>0 for j in range(n)if j!=i)
        L=order_norms(Z);orders.append(L)
        G=[j//m for j in L if j//m!=i//m];G=[g for j,g in enumerate(G)if g!=G[j-1]]
        if len(G)!=4 or not equiv(G,macroorders[i//m]):return None
        groups.append(G)
    return A,D,orders,groups,strict
def idet(A):
    A=[list(r)for r in A];n=len(A);last=1;s=1
    for i in range(n-1):
        j=next((j for j in range(i,n)if A[j][i]),None)
        if j is None:return 0
        if j!=i:A[i],A[j]=A[j],A[i];s=-s
        p=A[i][i]
        for j in range(i+1,n):
          for h in range(i+1,n):
            z=A[j][h]*p-A[j][i]*A[i][h];assert z%last==0;A[j][h]=z//last
        for j in range(i+1,n):A[j][i]=0
        last=p
    return s*A[-1][-1]
def icof(R):
    c=[(-1)**j*idet([r[:j]+r[j+1:]for r in R])for j in range(5)]
    g=gcd(*c);return tuple(x//g for x in c)if g else None
def double(A,D,bits,full_links):
    eps=F(1,1<<bits);R=[]
    for u,v in zip(A,D):
        r=norm2(v)
        for s in [-1,1]:
            p=tuple(((1-eps*eps*r)*a+2*s*eps*b)/(1+eps*eps*r)for a,b in zip(u,v))
            assert norm2(p)==1
            R.append(clear([F(1),*p]))
    n=len(A);N=len(R);checks=0
    def support(q):
        nonlocal checks
        c=icof([R[i]for i in q])
        if c is None:return False
        s=0
        for i,r in enumerate(R):
            if i in q:continue
            v=sign(dot(c,r));checks+=1
            if not v:return False
            if s and s!=v:return False
            s=v
        return True
    pairfacets=[]
    for i,j in combinations(range(n),2):
        q=(2*i,2*i+1,2*j,2*j+1)
        if not support(q):return None
        pairfacets.append(q)
    if not full_links:return (len(pairfacets),checks,None)
    cycles=[]
    for i in range(n):
        e=(2*i,2*i+1);adj={j:[]for j in range(N)if j not in e}
        for a,b in combinations(adj,2):
            if support((*e,a,b)):adj[a].append(b);adj[b].append(a)
        if not all(len(x)==2 for x in adj.values()):return None
        L=cycle(adj);G=[j//2 for j in L];G=[g for j,g in enumerate(G)if g!=G[j-1]]
        if len(G)!=n-1:return None
        cycles.append(G)
    return (len(pairfacets),checks,cycles)
ans=[]
for m in [3,5]:
    for b in [8,12,16,20,24,28,32,40]:
        Z=expanded(m,b)
        if Z is not None:break
    else:raise AssertionError('no expanded bank')
    A,D,orders,groups,strict=Z
    for eps in [24,40,64,96,128,192]:
        zz=double(A,D,eps,m==3)
        if zz is not None:break
    else:raise AssertionError('no physical pair support')
    fac,checks,cyc=zz
    if cyc is not None:assert all(equiv(x,y)for x,y in zip(cyc,orders))
    ans.append(dict(micro_macros_per_group=m,macro_count=len(A),cluster_scale_exponent=b,macropair_strict_support_signs=strict,macro_normal_orders=orders,external_group_blocks=groups,doubled_actual_vertices=2*len(A),tangent_pair_scale_exponent=eps,actual_pair_union_facets=fac,actual_support_sign_tests=checks,actual_full_link_cycle_checks=(len(cyc)if cyc is not None else 0)))
print(json.dumps(dict(jet_constraint_checks=jets,expanded=ans),separators=(',',':')))
