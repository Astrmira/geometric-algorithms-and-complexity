"""Finite checks for arbitrary marks and fixed-scale ellipses; no float geometry."""
from itertools import combinations, combinations_with_replacement
from random import Random
from fractions import Fraction as F


def runs(a,b):
    word=[]
    for j in range((a|b).bit_length()):
        c=(a>>j&1)-(b>>j&1)
        if c and (not word or word[-1]!=c):
            word.append(c)
    return len(word)


def private(u,v):
    a,b=u
    c,d=v
    return runs(a&~d,c&~b)<4


def sweep(cols,n,t):
    events=[]
    for a,b in cols:
        marks=[i for i in range(n) if a>>i&1]
        if len(marks)>3*t:
            events.append((marks[t-1],marks[2*t],marks[-t-1],a,b))
    active=[]
    for L,l,r,a,b in sorted(events,reverse=True):
        old=0
        for _,x,y,c,d in active:
            msk=(1<<(y+1))-(1<<x)
            old |= msk
            assert not a & msk & ((1<<(r+1))-(1<<l)) & ~d
        gone=[z for z in active if l<=z[1] and z[2]<=r]
        assert (a&old&((1<<(r+1))-(1<<l))).bit_count()<=(t-1)*(len(gone)+2)
        active=[z for z in active if z not in gone]+[(L,l,r,a,b)]
    assert sum(a.bit_count() for a,b in cols)<=n+(6*t-3)*len(cols)


def marks():
    # All pairs of partial labels on five rows, all thresholds 1..3.
    n=5
    cols=[(a,b) for a in range(1,1<<n) for b in range(1<<n) if a&b==a]
    tests=artificial=0
    for u,v in combinations_with_replacement(cols,2):
        if not private(u,v):
            continue
        a,b=u
        c,d=v
        artificial+=runs(a&~c,c&~a)>=4
        for t in range(1,4):
            if max((a&d).bit_count(),(b&c).bit_count())<t:
                sweep([u,v],n,t)
                tests+=1
    assert artificial>0
    print('ordered sweep exhaustive pairs',tests,'artificial ABAB',artificial)
    rng=Random(903)
    retained=0
    for t in range(2,8):
        for _ in range(50):
            n=500
            cols=[]
            for j in range(35):
                s=rng.randrange(0,n-10*t)
                a=sum(1<<x for x in rng.sample(range(s,s+10*t),4*t))
                b=a|sum(1<<x for x in rng.sample(range(n),t))
                if all((a&d).bit_count()<t and (c&b).bit_count()<t and
                       private((a,b),(c,d)) for c,d in cols):
                    cols.append((a,b))
            sweep(cols,n,t)
            retained+=len(cols)
    print('random multi-column sweeps',300,'columns',retained)


def test(x,y,h,k,a,b):
    d=(x-h)**2*b*b+(y-k)**2*a*a-a*a*b*b
    assert d!=0
    return d<0


def grids(p,q):
    rng=Random(43)
    dual=primal=0
    for d in range(1,5):
        N=1<<d
        A=[8**(i*p) for i in range(d+1)]
        B=[8**((d-i)*q) for i in range(d+1)]
        X=[sum(2*A[i] for i in range(d) if j>>i&1) for j in range(N)]
        Y=[sum(2*B[d-i] for i in range(d) if j>>i&1) for j in range(N)]
        for i in range(d+1):
            w,h=1<<i,1<<(d-i)
            for u in range(0,N,2*w):
                for v in range(0,N,2*h):
                    for x in range(N):
                        for y in range(N):
                            assert test(X[x],Y[y],X[u],Y[v],A[i],B[i])==(
                                x//w==u//w and y//h==v//h)
                            dual+=1
    T=6
    # Every bit assignment against one matched and one random test at each stage.
    A=[0]+[8**((T-i)*p) for i in range(1,T+1)]
    B=[0]+[8**((i-1)*q) for i in range(1,T+1)]
    for i in range(1,T+1):
        for v in range(1<<(T-1)):
            for w in range(1<<T):
                x=sum(2*A[j] for j in range(1,T+1) if w>>(j-1)&1)
                y=sum(2*B[j+1] for j in range(T-1) if v>>j&1)
                for wrong in (False,True):
                    vv=v if not wrong else rng.randrange(1<<(T-1))
                    ww=w if not wrong else rng.randrange(1<<T)
                    h=sum(2*A[j] for j in range(1,i+1) if ww>>(j-1)&1)
                    k=sum(2*B[j+1] for j in range(i-1,T-1) if vv>>j&1)
                    truth=(vv>>(i-1)==v>>(i-1) and not (w^ww)&((1<<i)-1))
                    assert test(1000*x,1000*y+1,h*1000,k*1000,A[i]*1000,B[i]*1000)==truth,(p,q,i,v,w,vv,ww,x,y,h,k,A[i],B[i],truth)
                    primal+=1
    print('power exponents',p,q,'dual signs',dual,'primal signs',primal)


def arc_compare():
    # Horizontal stretches preserve ab=1. Compare actual upper arcs exactly
    # by squaring only nonnegative quantities; isolate sqrt(1/2) by inequalities.
    rng=Random(512)
    def gt(k,u,l,v):  # k+sqrt(u) > l+sqrt(v)
        if k<l:
            return not gt(l,v,k,u) and not eq(k,u,l,v)
        r=k-l
        if not r:
            return u>v
        w=v-r*r-u
        return w<0 or 4*r*r*u>w*w
    def eq(k,u,l,v):
        if k<l:
            return eq(l,v,k,u)
        r=k-l
        w=v-r*r-u
        return w>=0 and 4*r*r*u==w*w
    tests=0
    grid=[F(j,10000) for j in range(6900,7241,5)]
    shapes=[]
    for j in range(28):
        a=F(10000+rng.randint(-70,70),10000)
        h=F(rng.randint(-70,70),10000)
        k=F(rng.randint(-70,70),10000)
        shapes.append([(k,(1-((x-h)/a)**2)/(a*a),2*(x-h)**2>=a*a) for x in grid])
    for E,G in combinations(shapes,2):
        words=[[],[]]
        for (k,u,i),(l,v,j) in zip(E,G):
            assert u>0 and v>0 and not eq(k,u,l,v)
            f=gt(k,u,l,v)
            w=words[i if f else j]
            if not w or w[-1]!=f:
                w.append(f)
            tests+=1
        assert all(len(w)<=3 for w in words)
    # Also check the endpoint-weight slack.
    assert F(42,58)**2*F(17,10)<1
    assert F(7,3)/F(13,9)<F(17,10)
    print('equal-area pairwise arc comparisons',tests,'weight slack verified')


if __name__=='__main__':
    marks()
    for p,q in [(1,1),(1,2),(3,1)]:
        grids(p,q)
    arc_compare()
