from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
import random,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,s):return tuple(x*s for x in a)
def sumv(v):return tuple(map(sum,zip(*v)))
def det(A):
    M=[list(r) for r in A];N=len(M);p=1;sgn=1
    for k in range(N-1):
        j=next((j for j in range(k,N) if M[j][k]),None)
        if j is None:return 0
        if j!=k:M[k],M[j]=M[j],M[k];sgn=-sgn
        x=M[k][k]
        for i in range(k+1,N):
            for j in range(k+1,N):
                v=M[i][j]*x-M[i][k]*M[k][j];assert v%p==0
                M[i][j]=v//p
        p=x
        for i in range(k+1,N):M[i][k]=0
    return sgn*M[-1][-1]
def introw(p):
    d=lcm(*(v.denominator for v in p));return (d,*(int(v*d) for v in p))
def cof(A):
    n=tuple((-1)**j*det([r[:j]+r[j+1:] for r in A]) for j in range(len(A[0])))
    g=gcd(*n);return tuple(x//g for x in n) if g else n
def support(P,I):
    n=cof([P[i] for i in I])
    if not any(n):return None
    Z=[dot(n,p) for i,p in enumerate(P) if i not in I]
    if all(x<0 for x in Z):return n
    if all(x>0 for x in Z):return tuple(-x for x in n)
    return None
def trig(M):
    P=[]
    for j in range(M):
        s=F(j,4*M);c=(1-s*s)/(1+s*s);d=2*s/(1+s*s)
        P.append((F(3,5)*c,F(3,5)*d,F(4,5)*(c*c-d*d),F(8,5)*c*d))
    return P
def tangent_orth(U,A,B,seed):
    R=random.Random(seed)
    for _ in range(100):
        terms=[U,A,B] if B else [U,A,tuple(F(R.randint(-9,9)) for _ in range(4))]
        V=cof([tuple(int(x*lcm(*(v.denominator for v in row))) for x in row) for row in terms])
        if any(V):
            w=scale(tuple(F(x) for x in V),1/F(sum(abs(x) for x in V)));assert dot(w,U)==dot(w,A)==0
            if B:assert dot(w,B)==0
            return w
        if B is not None:raise AssertionError('rank deficient tangent basis')
    raise AssertionError()
def random_tangent(U,R):
    while True:
        r=tuple(F(R.randint(-10,10)) for _ in range(4));v=sub(r,scale(U,dot(U,r)))
        if any(v):return scale(v,1/sum(abs(x) for x in v))
def chart(U,v):
    q=dot(v,v);return tuple(((1-q)*x+2*y)/(1+q) for x,y in zip(U,v))
def groupdata(U,normals,m,seed):
    # 2 first-order child groups, each split into 2 second-order child groups;
    # remaining siblings separate at third and generic fourth scale.
    R=random.Random(seed);k=len(normals)
    v=tangent_orth(U,normals[seed%k],normals[(seed+1)%k],seed)
    w=tangent_orth(U,normals[(seed+2)%k],normals[(seed+4)%k],seed+1)
    z=tangent_orth(U,normals[(seed+3)%k],None,seed+2)
    data=[]
    for i in range(m):
        a=0 if i<m//2 else 1
        j=i if not a else i-m//2
        b=0 if j<2 else 1
        cc=j if b==0 else j-2
        data.append((scale(v,a),scale(w,b),scale(z,cc),random_tangent(U,R)))
    assert len(set(data))==m
    return data
def tree(data):
    nodes=[]
    for d in range(len(data[0])):
        groups={}
        for i,r in enumerate(data):groups.setdefault(tuple(r[:d]),[]).append(i)
        for ids in groups.values():
            children={}
            for i in ids:children.setdefault(data[i][d],[]).append(i)
            if len(children)>1:nodes.append((d,tuple(ids),children))
    return nodes
def bad_items(nodes,normals):
    badv=set();bade=set();linechecks=0;k=len(normals);ties=0
    for d,ids,children in nodes:
        for a,b in combinations(children,2):
            linechecks+=1;Z=[dot(n,sub(a,b)) for n in normals]
            assert any(Z)
            bv={j for j,x in enumerate(Z) if x==0}
            be={j for j in range(k) if Z[j]*Z[(j+1)%k]<0}
            # when a side is contained in tie line its endpoints count already.
            assert len(bv)+len(be)<=2
            badv|=bv;bade|=be;ties+=len(bv)
    return badv,bade,linechecks,ties
def compatible(nodes,n,i):
    ties=0
    # check strict winner hierarchy while the selected anchor is forced;
    # a tied node can use higher-order normal correction, so stop.
    ids=set(range(max(j for _,I,_ in nodes for j in I)+1))
    for d,I,ch in nodes:
        if set(I)!=ids:continue
        V={a:dot(n,a) for a in ch};h=max(V.values());W=[a for a,s in V.items() if s==h]
        assert i in [j for a in W for j in ch[a]]
        if len(W)>1:return ties+1
        ids=set(ch[W[0]])
        if len(ids)==1:break
    return ties
def make(M,m0,m1,seed):
    U=trig(M);P=[introw(p) for p in U]
    old={I:n for I in combinations(range(M),4) if (n:=support(P,I))}
    assert len(old)==M*(M-3)//2
    fan=[(0,1,j,j+1) for j in range(2,M-1)]+[(0,1,2,M-1)]
    assert set(fan)=={I for I in old if 0 in I and 1 in I}
    norms=[tuple(F(x) for x in old[I][1:]) for I in fan]
    D0=groupdata(U[0],norms,m0,seed);D1=groupdata(U[1],norms,m1,seed+1)
    T0=tree(D0);T1=tree(D1)
    b0,e0,l0,t0=bad_items(T0,norms);b1,e1,l1,t1=bad_items(T1,norms)
    exp=16
    while True:
        lam=F(1,2**exp);stock=[]
        for u,data in [(U[0],D0),(U[1],D1)]:
            for r in data:
                w=sumv([scale(v,lam**(d+1)) for d,v in enumerate(r)])
                stock.append(chart(u,w))
        stock+=U[2:]
        assert len(set(stock))==len(stock) and all(dot(p,p)==1 for p in stock)
        PP=[introw(p) for p in stock];selected=[];tests=0;compat=0
        for I,n in zip(fan,norms):
            x,y=I[2:];F2=(m0+m1+x-2,m0+m1+y-2);found=[]
            for a in range(m0):
                for b in range(m1):
                    ids=(a,m0+b,*F2)
                    N=support(PP,ids);tests+=len(PP)-4
                    if N:found.append((a,b))
            if len(found)!=1:break
            a,b=found[0];selected.append((a,b))
            try:compat+=compatible(T0,n,a)+compatible(T1,n,b)
            except AssertionError:break
        if len(selected)==len(fan):
            try:
                for n,(a,b) in zip(norms,selected):compatible(T0,n,a);compatible(T1,n,b)
                break
            except AssertionError:pass
        exp*=2
        assert exp<=1024
    cv=0;k=len(fan)
    B=b0|b1;E=e0|e1
    for i in range(k):
        if selected[i]!=selected[(i+1)%k]:
            cv+=1;assert i in E or i in B or (i+1)%k in B
    assert cv<=2*len(B)+len(E)
    return dict(macros=M,actual_vertices=len(stock),old_facets=len(old),old_edge_fan=k,cloud_sizes=[m0,m1],scale_exp=exp,hierarchy_nodes=len(T0)+len(T1),line_checks=l0+l1,all_node_old_ray_ties=t0+t1,bad_vertices=len(B),bad_arcs=len(E),actual_anchor_pairs=len(set(selected)),actual_cycle_changes=cv,actual_ambiguous_anchor_events=compat,facet_outsider_candidate_comparisons=tests)
if __name__=='__main__':
    for M,m0,m1,s in [(8,6,7,2),(12,7,9,4),(18,9,10,6),(24,12,13,8)]:
        print(json.dumps(make(M,m0,m1,s)),flush=True)
