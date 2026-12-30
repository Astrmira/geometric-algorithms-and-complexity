from fractions import Fraction as Q
from math import isqrt,gcd
from itertools import product
import random
import numpy as np

def norm(m,l):return m*m+m*l+l*l

def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def gcdp(a,b):return gcd(abs(a),abs(b))
def nearest(x):return (x+Q(1,2)).__floor__()

def maxgap(arr,p):
    a=np.unique(np.asarray(arr,dtype=np.int64)%p);assert a.size
    return int(max(np.max(np.diff(a)) if a.size>1 else 0, a[0]+p-a[-1]))

def greedy(p,L):
    # Exact deterministic incidence greedy, one bit per scalar-length-L interval.
    masks=[]
    for s in range(p):
        a=0
        for t in range(1,p):
            z=t*s%p
            for j in range(L):
                pos=(t-1)*p+(z-j)%p;a|=1<<pos
        masks.append(a)
    U=(1<<(p*(p-1)))-1; S=[]
    while U:
        i=max(range(p),key=lambda j:(masks[j]&U).bit_count())
        old=U.bit_count();got=(masks[i]&U).bit_count();assert got*p>=L*old and i not in S
        U &=~masks[i];S.append(i)
        assert U.bit_count()==old-got
    return S

def larger_witness(p,L):
    # A small random initial set with exact union-bound choice; repair makes the result deterministic from seed.
    k=0
    while 4*p*p*(p-k)**L>=p**L:k+=1
    S=set(random.Random(65000+p).sample(range(p),k)); repairs=0
    for t in range(1,p):
        z=sorted(t*x%p for x in S)
        for a,b in zip(z,z[1:]+[z[0]+p]):
            for c in range(a+L,b,L):
                S.add(c*pow(t,-1,p)%p);repairs+=1
    return sorted(S),k,repairs

banks=0;scalar_checks=0;short_pairs=0;actual_classes=0;deg_checks=0;nondeg_checks=0;near_short=0;physical=0;greedy_picks=0
for p in [29,101,251,1009,4093,8191]:
    assert all(p%d for d in range(2,isqrt(p)+1))
    L=isqrt(p)//5; assert L>=1 and 25*L*L<=p and (L+1)**2*25>p
    B=isqrt(p)//3
    shorts=[(m,l) for m,l in product(range(-B,B+1),repeat=2) if (m or l)]
    assert len(shorts)<p+1;short_pairs+=len(shorts)
    lines=[(1,t) for t in range(p)]+[(0,1)]
    ws=[w for w in lines if all(cross(v,w)%p for v in shorts)]
    assert ws;w=ws[0];w2=next(v for v in lines if cross(w,v)%p)
    # Check the actual metric exclusion threshold against a larger coordinate square.
    for m,l in product(range(-B-3,B+4),repeat=2):
        if gcdp(m,l)!=1:continue
        if 64*norm(m,l)<=3*p: # (16/3)norm <= p/4
            assert abs(m)<=B and abs(l)<=B and cross((m,l),w)%p
            near_short+=1
    if p<=251:
        S=greedy(p,L);ini=len(S);rep=0;greedy_picks+=len(S)
    else:S,ini,rep=larger_witness(p,L)
    assert len(set(S))==len(S)
    sarr=np.asarray(S,dtype=np.int64)
    for t in range(1,p):
        assert maxgap(sarr*t,p)<=L;scalar_checks+=1
    # Literal period pΛ sites in original lattice coefficient residues, not independent fake phase labels.
    prim={(j*w[0]%p,j*w[1]%p) for j in range(p)}
    supp={(s*w2[0]%p,s*w2[1]%p) for s in S}
    assert prim&supp <= {(0,0)}
    pts=sorted(prim|supp);n=len(pts);assert n==p+len(set(S)-{0});actual_classes+=n
    Pts=np.asarray(pts,dtype=np.int64)
    # Genuine primitive vectors, including closest degenerate vectors and very large coefficients.
    dirs={(m,l) for m,l in product(range(-5,6),repeat=2) if gcdp(m,l)==1}
    R=2*isqrt(p)+3
    deg=[(m,l) for m,l in product(range(-R,R+1),repeat=2) if gcdp(m,l)==1 and cross((m,l),w)%p==0]
    assert deg
    dirs.update(sorted(deg,key=lambda z:(norm(*z),z))[:20])
    if w[0]==1:dirs.update((1,w[1]+j*p) for j in [-2,-1,0,1,2])
    else:dirs.update((j*p,1) for j in [-2,-1,1,2])
    dirs.update([(p,p+1),(p+1,p),(2*p+1,p),(p,2*p+1)])
    for m,l in dirs:
        assert gcdp(m,l)==1
        arr=(m*Pts[:,1]-l*Pts[:,0])%p;G=maxgap(arr,p)
        assert G*G<=norm(m,l) # exact physical gap² <=4 using D0²=64/3 and |v|²=(16/3) norm
        if cross((m,l),w)%p:
            assert G==1;nondeg_checks+=1
        else:
            assert cross((m,l),w2)%p and G<=L and 64*norm(m,l)>3*p
            deg_checks+=1
    # Actual perpendicular rows in original real triangular coordinates via invariant determinants.
    for m,l in sorted(dirs,key=lambda z:(norm(*z),z))[:5]+sorted(deg,key=lambda z:(norm(*z),z))[:3]:
        # Find a lattice complement of the true primitive v (Bezout); evaluate actual strip distance.
        RR=max(abs(m),abs(l))+1
        rr,ss=next((rr,ss) for rr in range(-RR,RR+1) for ss in range(-RR,RR+1) if m*ss-l*rr==1)
        for c in [(Q(0),Q(0)),(Q(p,3),Q(p,5)),(Q(-7,11),Q(2*p,7))]:
            opts=[]
            for x,y in pts:
                d0=m*(y-c[1])-l*(x-c[0]);j=nearest(-d0/p)
                point=(x+p*j*rr,y+p*j*ss)
                d=m*(point[1]-c[1])-l*(point[0]-c[0]);opts.append((abs(d),point))
            d,point=min(opts);assert 4*d*d<=norm(m,l)
            assert (point[0]%p,point[1]%p) in prim|supp;physical+=1
    print('prime',p,'short box',B,'main slope',w,'supplement gap',L,'initial/final',ini,len(S),'repair',rep,'actual cosets',n,flush=True)
    banks+=1
assert Q(64,3)<25 and Q(3,32)<Q(1,9) and Q(1,25)<Q(3,64)
print('actual prime stock banks',banks,'short box pairs',short_pairs,'metric short avoidance controls',near_short,'deterministic greedy picks',greedy_picks)
print('all scalar cyclic gap checks',scalar_checks,'actual distinct cosets',actual_classes,'primitive degenerate/nondegenerate',deg_checks,nondeg_checks,'actual row point witnesses',physical,'ALL PASS')
