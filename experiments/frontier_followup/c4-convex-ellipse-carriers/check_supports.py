"""Reduced controls for supports.md, only integer incidence arithmetic."""
from collections import Counter
from itertools import product, combinations


def groups(P,k):
    # Even input and odd external abscissae: sentinels stand for the outer gaps.
    masses=Counter(x for x,y in P)
    cells, current=[],[]
    for x,mass in sorted(masses.items()):
        if current and sum(masses[v] for v in current)+mass>k:
            cells.append((min(current),max(current)))
            current=[]
        if mass>k:
            cells.append((x,x))
        else:
            current.append(x)
    if current:
        cells.append((min(current),max(current)))
    # Include all empty abscissa gaps as separate cells (at most doubles the count).
    out=[]
    prev=-10**9
    for l,r in cells:
        if l>prev:
            out.append((prev,l-1))
        out.append((l,r))
        prev=r+1
    out.append((prev,10**9))
    assert k*len(out)<=12*len(P)
    return out


def check_center():
    tests=heavies=cells=0
    for L in (1,2,5,9,15):
        P=[(2*i,3*j) for i in range(31) for j in range(L)
           if i%6==0 or (i*j+5*i+j*j)%11<4]
        n=len(P)
        byrow={y:sorted(x for x,z in P if z==y) for y in {z for x,z in P}}
        assert len(byrow)==L
        for k in [1,2,4,8,16,32,64,128,256]:
            if k>n:
                break
            for lo,hi in groups(P,k):
                cells+=1
                local={(x,y) for x,y in P if lo<=x<=hi}
                assert len(local)<=max(k,L)
                heavies+=int(len(local)>k)
                pool=set(local)
                for y,xx in byrow.items():
                    pool.update((x,y) for x in [a for a in xx if a<lo][-2*k:])
                    pool.update((x,y) for x in [a for a in xx if a>hi][:2*k])
                assert len(pool)<=5*k*L
                hvals={max(-5,lo),min(65,hi)}
                for h,v,(a,b) in product(hvals,(0,5,13,38),[(1,9999),(1,1),(9999,1)]):
                    assert lo<=h<=hi
                    scores=sorted((a*(x-h)**2+b*(y-v)**2,x,y) for x,y in P)
                    seen=set()
                    for j,(score,x,y) in enumerate(scores[:2*k-1]):
                        seen.add((x,y))
                        if j+1>=k and (j+1==n or scores[j+1][0]>score):
                            assert seen<=pool
                            tests+=1
    assert heavies and tests
    print('center cells, overloaded singletons, valid ellipse-trace inclusions:',cells,heavies,tests)


def check_chart():
    # Every test is monotone vertically on [-5,5] x [-4,4] with common
    # strict signs on the bottom and top sides. Use one point per abscissa.
    Y=[0,-1,2,-2,1,2,0,-1,1,-2,0]
    P=list(zip(range(-5,6),Y))
    cols=set()
    for a,b,h,D,E in product((1,10,100),(1,10,100),range(-7,8),
                               (10,30,100,1000,10000),range(-800,801,40)):
        if D<=8*b or a*(5+abs(h))**2+16*b-4*D+E>=0 or 16*b+4*D+E<=0:
            continue
        vals=[a*(x-h)**2+b*y*y+D*y+E for x,y in P]
        if 0 in vals:
            continue
        full=sum((v<0)<<i for i,v in enumerate(vals))
        left=sum((x<=h and vals[i]<0)<<i for i,(x,y) in enumerate(P))
        right=sum((x>=h and vals[i]<0)<<i for i,(x,y) in enumerate(P))
        if full:
            cols.add((full,left,right))
    pairs=0
    for side in (1,2):
        for A,B in combinations(cols,2):
            X,Y=A[side]&~B[0],B[side]&~A[0]
            words=[(X>>i)&1 for i in range(len(P)) if (X|Y)>>i&1]
            assert sum(a!=b for a,b in zip(words,words[1:]))<=3
            pairs+=1
    print('strict implicit charts: distinct marked triples, same-side pair tests:',len(cols),pairs)


def check_labels():
    blocks=memberships=0
    for d in range(1,7):
        Q=1<<d
        def cant(j):
            return sum(((j>>i)&1)*(8**i) for i in range(d))
        coords=list(map(cant,range(Q)))
        labels=[(i,u,v) for i in range(d+1) for u in range(0,Q,2<<i)
                for v in range(0,Q,2<<(d-i))]
        assert len(labels)==(d+3)*Q//4
        assert len({(i,v) for i,u,v in labels}) < 2*Q
        assert len(set(coords))==Q
        for i,u,v in labels:
            dx=[4*(x-coords[u])**2 * 64**(d-i) for x in coords]
            dy=[4*(y-coords[v])**2 * 64**i for y in coords]
            for s,t in product(range(Q),repeat=2):
                score=dx[s]+dy[t]-64**d
                assert score and ((score<0)==(u<=s<u+(1<<i) and v<=t<v+(1<<(d-i))))
                memberships+=1
        blocks+=len(labels)
    print('horizontal-copy source: labels, exact dual tests:',blocks,memberships)


if __name__=='__main__':
    assert __debug__
    check_center()
    check_chart()
    check_labels()
