# Standard-library, exact angle arithmetic. No floating geometry.
from fractions import Fraction as F
from itertools import combinations
from math import lcm

def contains(arc,x,P):
    a,w=arc
    return 0<(x-a)%P<w

def disjoint(arcs,P):
    z=sorted(arcs)
    return (all(a+w<=b for (a,w),(b,v) in zip(z,z[1:]))
            and z[-1][0]+z[-1][1]<=z[0][0]+P)

def min_stab(arcs,P):
    # Every open-endpoint cell can be represented by its interior midpoint.
    ends=sorted({x%P for a,w in arcs for x in (a,a+w)})
    best=len(arcs)
    doubled=[(2*a,2*w) for a,w in arcs]
    PP=2*P
    for i,x in enumerate(ends):
        y=ends[i+1] if i+1<len(ends) else ends[0]+P
        cut=(x+y)%PP
        rest=[]
        for a,w in doubled:
            if contains((a,w),cut,PP):continue
            l=(a-cut)%PP
            assert l+w<=PP
            rest.append((l+w,l))
        rest.sort()
        val=1;last=-1
        for r,l in rest:
            if l>=last:
                val+=1;last=r
                if val>=best:break
        best=min(best,val)
    return best

def stock(m,hs,alpha,theta):
    # Scale sufficiently that all true endpoints, midpoints and transformed
    # half-widths are integers; derive every gap from sorted actual points.
    raw=[]
    for i,h in enumerate(hs):
        for role,x in [('L',alpha-2),('C',alpha),('R',alpha+2)]:
            raw.append(((F(i,m)+x*h)%1,role,i))
    P=4*m*theta.denominator*lcm(*(x.denominator for x,_,_ in raw))
    pts=sorted((int(x*P),r,i) for x,r,i in raw)
    assert all(F(x,P) == a for (x,r,i),(a,rr,ii) in zip(pts,sorted(raw)))
    assert len({x for x,_,_ in pts})==len(pts)
    G=[];n=len(pts)
    for i,(x,r,j) in enumerate(pts):
        prev=pts[i-1][0] if i else pts[-1][0]-P
        nxt=pts[i+1][0] if i<n-1 else pts[0][0]+P
        assert (x-prev)%2==0 and (nxt-x)%2==0
        l=(x-prev)//2;v=(nxt-x)//2;G.append((l,v))
        if r=='C':
            assert F(l,P)==F(v,P)==hs[j]
        else:
            assert max(l,v)*4*m>P
    pairs=[]
    for i,j in combinations(range(n),2):
        if j==i+1 or (i==0 and j==n-1):continue
        x,rx,gx=pts[i];y,ry,gy=pts[j]
        L=G[i][0]+G[j][0];R=G[i][1]+G[j][1]
        assert (R-L)%2==0
        midpoint=x+y+(R-L)//2
        radius=(R+L)//2
        scaled=radius*theta
        assert scaled.denominator==1
        scaled=int(scaled)
        A=((midpoint-radius)%P,2*radius)
        T=((midpoint-scaled)%P,2*scaled)
        assert max(A[1],T[1])<P
        g=max(*G[i],*G[j])
        K=((x+y-g)%P,2*g)
        ml=max(G[i][0],G[j][0]);mr=max(G[i][1],G[j][1])
        S=((x+y-ml)%P,ml+mr)
        pairs.append((rx,ry,gx,gy,A,T,K,S))
    return P,pairs

def distortions():
    total=0;targets=0
    for theta in [F(1,2),F(999,1000),F(1001,1000),F(3,2)]:
        b=min(F(1),theta);c=max(F(1),theta)
        alpha=(b+c)/2
        R=int(2*(alpha+b)/(alpha-b))+2
        for m in [4,6,9,12,16]:
            h0=1/(100*m*(1+alpha+c))
            hs=[h0/R**i for i in range(m)]
            P,pairs=stock(m,hs,alpha,theta)
            broadidx=4 if theta<1 else 5;narrowidx=9-broadidx
            grid=[P*i//(4*m) for i in range(4*m)]
            assert P%(4*m)==0
            broad=[r[broadidx] for r in pairs];narrow=[r[narrowidx] for r in pairs]
            assert all(any(contains(a,u,P) for u in grid) for a in broad)
            centers=[r for r in pairs if r[0]==r[1]=='C']
            assert len(centers)==m*(m-1)//2
            assert disjoint([r[narrowidx] for r in centers],P)
            for r in centers:
                u=P*((r[2]+r[3])%m)//m
                assert contains(r[broadidx],u,P)
                assert not contains(r[narrowidx],u,P)
            if m<=9:
                B=min_stab(broad,P);N=min_stab(narrow,P)
                assert m-1<=B<=4*m and N>=len(centers)
                exact=(B,N)
            else:exact='not needed'
            print("theta",theta,"R",R,"n",3*m,"all-pair checks",len(pairs),
                  "disjoint narrow",len(centers),"exact broad/narrow",exact)
            total+=len(pairs);targets+=len(centers)
    print("Distortion control totals:",total,"complete pairs;",targets,"narrow center windows")

def twosided():
    total=0;targettotal=0
    for p in [3,5,7,11,13,17]:
        assert all(p%k for k in range(2,p))
        m=p*p;colors={}
        for c in range(p):
            for r in range(p):
                i=r+p*((r*r+c)%p)
                assert i not in colors
                colors[i]=c
        assert len(colors)==m
        h0=F(1,1000*m)
        hs=[h0/16**colors[i] for i in range(m)]
        P,pairs=stock(m,hs,F(3,4),F(1))
        gridstep=P//(4*m);assert gridstep*4*m==P
        # Exact grid coverage at the next cyclic grid position after the left endpoint.
        for _,_,_,_,A,_,K,S in pairs:
            u=(A[0]//gridstep+1)*gridstep%P
            assert contains(A,u,P)
        reps={};mult={}
        for rx,ry,i,j,A,T,K,S in pairs:
            if rx!=ry or rx!='C' or colors[i]!=colors[j]:continue
            c=colors[i];s=(i+j)%m
            key=(c,s);mult[key]=mult.get(key,0)+1
            assert K==S
            assert contains(A,P*s//m,P)
            assert not contains(K,P*s//m,P)
            reps[key]=K
        assert max(mult.values())<=2
        assert sum(mult.values())==p*p*(p-1)//2
        assert 4*len(reps)>=p*p*(p-1)
        assert disjoint(list(reps.values()),P)
        print("prime",p,"n",3*m,"complete true pairs",len(pairs),"distinct color-sums",
              len(reps),"max multiplicity",max(mult.values()),"lower",F(p*p*(p-1),4))
        total+=len(pairs);targettotal+=len(reps)
    print("Two-sided control totals:",total,"complete pairs;",targettotal,"disjoint target windows")

distortions()
twosided()
