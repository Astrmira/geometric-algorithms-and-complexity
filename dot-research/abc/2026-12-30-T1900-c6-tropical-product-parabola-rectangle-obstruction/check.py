#!/usr/bin/env python3
"""Exact tropical cofactor/closed-cell/rectangle-Delaunay control.
No external dependencies or numerical floating-point computations."""
from itertools import combinations, permutations
from random import Random
import json
from collections import Counter

P4=list(permutations(range(4)))
P5=list(permutations(range(5)))
def parity(p):
    return (-1)**sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))
PAR={p:parity(p) for p in P4+P5}
COLS=[tuple(c for c in range(5) if c!=j) for j in range(5)]
def weights(rows,cols):
    pp=P4 if len(rows)==4 else P5
    best=None; sig=0; number=0
    for p in pp:
        w=sum(row[cols[k]] for row,k in zip(rows,p))
        if best is None or w>best:
            best=w; sig=PAR[p]; number=1
        elif w==best:
            number+=1
    return best,sig,number

def transformed(p):
    a,b=p
    out=[(a,b)]
    for x,y in ((a,b),(b,a)):
        for s in (1,2):
            out.extend(((x,2*y-s*x),(x,y-s*x),(2*y-2*s*x,2*y-s*x)))
    return out

def generic_data(pts):
    n=len(pts)
    tt=list(zip(*(transformed(p) for p in pts)))
    if any(len(set(x for x,y in t))!=n or len(set(y for x,y in t))!=n for t in tt): return
    E=[(0,a,2*a,b,2*b) for a,b in pts]
    co={}; signs={}
    for I in combinations(range(n),4):
        W=[weights([E[i] for i in I],cs) for cs in COLS]
        if any(count!=1 for w,sign,count in W): return
        co[I]=([w for w,s,c in W],[(-1)**j*s for j,(w,s,c) in enumerate(W)])
    for I in combinations(range(n),5):
        w,s,count=weights([E[i] for i in I],tuple(range(5)))
        if count!=1:return
        signs[I]=s
    return E,tt,co,signs

def determinant(A):
    A=[list(r) for r in A]; n=len(A); sg=1; prev=1
    for k in range(n-1):
        ii=next((i for i in range(k,n) if A[i][k]),None)
        if ii is None:return 0
        if ii!=k:A[k],A[ii]=A[ii],A[k];sg=-sg
        pivot=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                value=A[i][j]*pivot-A[i][k]*A[k][j]
                q,r=divmod(value,prev)
                assert r==0
                A[i][j]=q
        for i in range(k+1,n):A[i][k]=0
        prev=pivot
    return sg*A[-1][-1]

def sgn(x):return (x>0)-(x<0)

def inside_box(p,q,r):
    return all(min(a,b)<=c<=max(a,b) for a,b,c in zip(p,q,r))
def box_ids(stock,i,j):
    return {k for k,r in enumerate(stock) if inside_box(stock[i],stock[j],r)}
def rect_edges(stock):
    return {pair for pair in combinations(range(len(stock)),2) if len(box_ids(stock,*pair))==2}

def check(pts,data,physical=False):
    E,tt,co,signs=data; n=len(pts)
    RECT=[rect_edges(t) for t in tt]; union=set.union(*RECT)
    stats=Counter(n=n,cofactor_minors=5*len(co),five_minors=len(signs))
    extreme={min(range(n),key=lambda i:pts[i][d]) for d in (0,1)}|{max(range(n),key=lambda i:pts[i][d]) for d in (0,1)}
    for I,(A,S) in co.items():
        sl=[]
        for k in range(n):
            if k in I:continue
            V=[a+b for a,b in zip(A,E[k])]; best=max(V)
            js=[j for j,v in enumerate(V) if v==best]
            assert len(js)==1
            sort_sign=parity(tuple(sorted(range(5),key=lambda q:(I+(k,))[q])))
            assert S[js[0]]==sort_sign*signs[tuple(sorted(I+(k,)))]
            stats["outsider_signs"]+=1
            sl.append(S[js[0]])
        if len(set(sl))!=1:continue
        S=[s*sl[0] for s in S]
        stats["facets"]+=1
        tight=[]; neighbors=[[] for _ in range(5)]
        for i in I:
            V=[a+b for a,b in zip(A,E[i])]
            js=[j for j,v in enumerate(V) if v==max(V)]
            assert len(js)==2 and S[js[0]]!=S[js[1]]
            tight.append((i,tuple(js)))
            for j in js:neighbors[j].append(i)
            stats["contact_rows"]+=1
        reachable={0}
        for _ in range(5):
            for i,(x,y) in tight:
                if x in reachable or y in reachable:reachable|={x,y}
        assert len(reachable)==5
        neg=[j for j,s in enumerate(S) if s<0]
        for j in neg:
            for k in range(n):
                V=[a+b for a,b in zip(A,E[k])]
                if V[j]==max(V):
                    assert k in neighbors[j] and k in I
                stats["closed_cell_checks"]+=1
        if any(len(neighbors[j])>=2 for j in neg):
            stats["negative_degree_facets"]+=1
            edge_found=False
            for j in neg:
                for i,k in combinations(neighbors[j],2):
                    # Construct the prescribed coordinate system.
                    if j==0: idx=0
                    else:
                        d=0 if j in (1,2) else 1
                        s=1 if j in (1,3) else 2
                        pi=pts[i];pk=pts[k]
                        if pi[d]>pk[d]:pi,pk=pk,pi
                        dx=pk[d]-pi[d];dy=pk[1-d]-pi[1-d]
                        idx=1+6*d+3*(s-1)+(0 if 2*dy<=s*dx else 1 if dy>=s*dx else 2)
                    stats["rectangle_transform_"+str(idx)]+=1
                    stock=tt[idx]
                    # Invert all four rectangle corners and test closed-cell inequalities;
                    # integer scaled coordinates keep the replay exact.
                    x1,x2=sorted((stock[i][0],stock[k][0]))
                    y1,y2=sorted((stock[i][1],stock[k][1]))
                    for X,Y in ((x1,y1),(x1,y2),(x2,y1),(x2,y2)):
                        if j==0:a,b,D=X,Y,1
                        else:
                            if (idx-1)%3==0:
                                x,y,D=2*X,Y+s*X,2
                            elif (idx-1)%3==1:
                                x,y,D=X,Y+s*X,1
                            else:
                                x,y,D=2*(Y-X),s*(2*Y-X),2*s
                            a,b=(x,y) if d==0 else (y,x)
                        corner=(0,a,2*a,b,2*b)
                        V=[D*aa+bb for aa,bb in zip(A,corner)]
                        assert V[j]==max(V)
                        stats["rectangle_corner_checks"]+=1
                    ids=box_ids(stock,i,k)
                    assert ids.issubset(I)
                    pair_edge_found=any(pair in RECT[idx] for pair in combinations(sorted(ids),2))
                    assert pair_edge_found
                    edge_found=True
                    stats["negative_cell_pairs"]+=1
            assert edge_found
        else:
            pos=[j for j,s in enumerate(S) if s>0]
            assert len(pos)==1 and pos[0] in (1,3)
            d=0 if pos[0]==1 else 1
            assert min(range(n),key=lambda i:pts[i][d]) in I
            assert max(range(n),key=lambda i:pts[i][d]) in I
            stats["positive_star_facets"]+=1
        assert set(I)&extreme or any(pair in union for pair in combinations(I,2))
        stats["all_facet_cover_checks"]+=1
    if physical:
        M=128
        assert min(min(p) for p in pts)>=0
        U=[(M**a,M**b) for a,b in pts]
        R=[[1,u,u*u,v,v*v] for u,v in U]
        L=M**(4*max(max(p) for p in pts)+10); LL=L*L
        # This homogeneous row is the true normalized inscribed torus row,
        # multiplied by positive common row and fixed column factors.
        S=[[(LL+u*u)*(LL+v*v),u*(LL+v*v),u*u*(LL+v*v),v*(LL+u*u),v*v*(LL+u*u)] for u,v in U]
        for I,expected in signs.items():
            for rows,key in ((R,"integer_product_minors"),(S,"rational_inscribed_minors")):
                assert sgn(determinant([rows[i] for i in I]))==expected
                stats[key]+=1
        for I,(A,Sg) in co.items():
            for j,cs in enumerate(COLS):
                assert sgn(determinant([[R[i][k] for k in cs] for i in I]))==(-1)**j*Sg[j]
                stats["integer_product_cofactors"]+=1
    return dict(stats)

def main():
    cases=[]; total=Counter()
    settings=[(7,90,True),(8,150,True),(9,500,True),(10,10**7,False),(12,10**8,False),(14,10**8,False),(16,10**8,False),(18,10**8,False),(20,10**8,False)]
    for i,(n,cap,physical) in enumerate(settings):
        rng=Random(28107+137*i)
        for attempt in range(1,10001):
            pts=[(rng.randrange(cap),rng.randrange(cap)) for _ in range(n)]
            data=generic_data(pts)
            if data:
                stats=check(pts,data,physical)
                cases.append({"n":n,"attempt":attempt,"physical":physical,"exponents":pts,"stats":stats})
                total.update(stats)
                break
        else: raise AssertionError(("no generic bank",i,n,cap))
    print(json.dumps({"banks":cases,"totals":dict(total)},indent=2))
if __name__=="__main__":main()
