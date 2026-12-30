from fractions import Fraction as Q
from math import gcd,isqrt
from itertools import product
import numpy as np

def norm(v):m,l=v;return m*m+m*l+l*l

def cross(v,w):return v[0]*w[1]-v[1]*w[0]
def Wline(p):
    B=isqrt(p)//3
    shorts=[(m,l) for m,l in product(range(-B,B+1),repeat=2) if m or l]
    assert len(shorts)<p+1
    return next(w for w in [(1,t) for t in range(p)]+[(0,1)] if all(cross(v,w)%p for v in shorts))

def power_coeff(point,c,d,kap,lam):
    # Actual triangular Gram form: |v_phys|²=(16/3)λ²(m²+ml+l²), det²=(64/3)λ⁴.
    x,y=point[0]-c[0],point[1]-c[1];a,b=d
    I=a*x+b*y+Q(a*y+b*x,2);T=a*y-b*x
    return lam*lam*(Q(16,3)*I*I/(kap*kap)+4*T*T)/norm(d)

# Exact convex interpolation: actual short lattice-step segment between equal residues.
interps=0;segment_powers=0
for p in [29,101,251,503,1009]:
    w=Wline(p); W={(j*w[0]%p,j*w[1]%p) for j in range(p)}
    lam=Q(4,5)
    short=[v for v in product(range(-isqrt(p)//3-1,isqrt(p)//3+2),repeat=2) if norm(v)>0 and 64*norm(v)<=3*p]
    for v in short[:16]:
        assert cross(v,w)%p
        for x in [(2,3),(p//2,5),(-7,3)]:
            y=(x[0]+p*v[0],x[1]+p*v[1]);c=(Q(x[0]+y[0],2),Q(x[1]+y[1],2))
            # Use a major radius guaranteeing both real segment endpoints strictly interior.
            kap=Q(2*p*(abs(v[0])+abs(v[1])))
            assert power_coeff(x,c,v,kap,lam)<1 and power_coeff(y,c,v,kap,lam)<1
            j=(-cross(x,w)*pow(cross(v,w)%p,-1,p))%p
            m=(x[0]+j*v[0],x[1]+j*v[1]);assert (m[0]%p,m[1]%p) in W
            assert (x[0]%p,x[1]%p)==(y[0]%p,y[1]%p)
            assert power_coeff(m,c,v,kap,lam)<1;interps+=1;segment_powers+=3

# Exact physical missed ellipses (finite representative bank, not universal discretization).
# Work in true triangular lattice coordinates. Double center c2 integer, λ=r/s.
trace_sets=[];mask_counts=0;duplicate_checks=0;strictify=0;misses=0;inside_points=0;greedy_total=0
lam=Q(4,5);eta=Q(3,5);rr,ss=lam.numerator,lam.denominator
for p,L in [(101,1),(251,2),(503,2)]:
    kap=p*L;assert 16*L*L<lam*lam*p and kap*eta>=22
    w=Wline(p);W={(j*w[0]%p,j*w[1]%p) for j in range(p)}
    R=2*isqrt(p)+3
    ds=[(m,l) for m,l in product(range(-R,R+1),repeat=2) if gcd(abs(m),abs(l))==1 and cross((m,l),w)%p==0]
    ds=sorted(ds,key=lambda z:(norm(z),z));dirs=[]
    for d in ds:
        if (-d[0],-d[1]) not in dirs:dirs.append(d)
        if len(dirs)==3:break
    assert dirs
    local=[]
    for a,b in dirs:
        J=max(abs(a),abs(b))+1
        r,s=next((r,s) for r,s in product(range(-J,J+1),repeat=2) if a*s-b*r==1)
        # Actual normal midpoint between primary rows: det(d,c)=p/2 (mod p).
        for j in [0,1,3,7]:
            c2=((p*r+j*a)%(2*p),(p*s+j*b)%(2*p));c=(Q(c2[0],2),Q(c2[1],2))
            dd=cross((a,b),c)%p;assert dd==Q(p,2)
            assert lam*lam*p*p>norm((a,b)) # every primary point too far in true normal distance
            # All possible actual ellipse points in integral box: shortest coefficient metric >1.
            assert lam*lam*Q(8,3)>1
            m0=c2[0]//2;n0=c2[1]//2
            m=np.arange(m0-kap,m0+kap+2,dtype=np.int64)[:,None]
            n=np.arange(n0-kap,n0+kap+2,dtype=np.int64)[None,:]
            M=2*m-c2[0];U=2*n-c2[1]
            K=2*a*M+2*b*U+a*U+b*M;T=a*U-b*M
            fine=max(int(np.max(np.abs(K))),int(np.max(np.abs(T))))
            assert rr*rr*(1+3*kap*kap)*fine*fine <2**62
            vals=rr*rr*(K*K+3*kap*kap*T*T)-3*ss*ss*kap*kap*norm((a,b))
            # Exact actual ellipse sign and strict boundary perturbation, all integer.
            openmask=vals<0
            assert np.array_equal(openmask,2*vals+1<0)
            assert np.array_equal(vals<=0,2*vals-1<0)
            strictify+=2*vals.size;mask_counts+=vals.size
            ii,jj=np.nonzero(openmask);pts=[(int(m[i,0]),int(n[0,jj0])) for i,jj0 in zip(ii,jj)]
            assert len(pts)>=kap*eta/22
            residues={(x%p,y%p) for x,y in pts}
            assert len(residues)==len(pts) and not (residues&W)
            local.append(residues);misses+=1;duplicate_checks+=len(pts);inside_points+=len(pts)
            # Independent rational power evaluation for selected true points and an excluded boundary candidate.
            for point in pts[::max(1,len(pts)//12)]:assert power_coeff(point,c,(a,b),Q(kap),lam)<1
            # Center and actual phase obstruction check on any true primary row representative.
            for t in [0,p//3,p-1]:
                pp=(t*w[0],t*w[1]);assert power_coeff(pp,c,(a,b),Q(kap),lam)>1
    # Literal greedy supplement for the finite sampled missed ranges.
    S=set();unhit=list(range(len(local)))
    while unhit:
        counts={}
        for i in unhit:
            for q in local[i]:counts[q]=counts.get(q,0)+1
        pick=max(counts,key=counts.get);assert pick not in W and pick not in S
        S.add(pick);unhit=[i for i in unhit if pick not in local[i]]
    assert all(s&S for s in local);greedy_total+=len(S)
    print('actual prime',p,'aspect',kap,'missed ellipse traces',len(local),'actual points',sum(map(len,local)),'sample greedy added',len(S),flush=True)
print('exact actual repeated-residue convex segment witnesses',interps,'powers',segment_powers)
print('actual physical missed ellipse banks',misses,'direct candidate powers',mask_counts,'strict sign controls',strictify,'inside distinct residue points',inside_points,'sample supplement additions',greedy_total,'ALL PASS')
