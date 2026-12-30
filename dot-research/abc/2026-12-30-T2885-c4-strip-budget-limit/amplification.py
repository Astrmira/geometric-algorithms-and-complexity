from fractions import Fraction as Q
from itertools import product
from math import gcd

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def mod1(x):return x%1

def gap(xs):
    a=sorted(set(xs)); assert a
    return max(b-c for c,b in zip(a,a[1:]+[a[0]+1]))

def nearest(x):return (x+Q(1,2)).__floor__()

bases=[((3,0),(0,4),[(Q(0),Q(0)),(Q(1,3),Q(1,2))],[5,7,11,17,31,43])]
for k,ps in [(2,[7,11,17,31]),(3,[11,17,31,43]),(4,[23,31,43]),(5,[43,61])]:
    L=2*k;off=[(Q(i,k),Q(0)) for i in range(k)]+[(Q(0),Q(j,k)) for j in range(1,k)]
    bases.append(((L,0),(0,L),off,ps))
field_banks=0;critical_dirs=0;noncrit_dirs=0;actual_cosets=0;exact_grids=0;phase_seams=0;noncrit_deg=0;physical_witnesses=0
for bi,(e,f,off,primes) in enumerate(bases):
    D=cross(e,f);n=len(off);B=max(e[0],f[1])+2
    # Every critical coefficient satisfies |m|<|f|/2, |l|<|e|/2, here axis aligned.
    crit=[(m,l) for m,l in product(range(-B,B+1),repeat=2) if gcd(abs(m),abs(l))==1 and 4*n2(vect(e,f,m,l))<D*D]
    assert all(abs(m)<Q(f[1],2) and abs(l)<Q(e[0],2) for m,l in crit)
    for p in primes:
        assert all(p%d for d in range(2,p))
        lines=[(1,t) for t in range(p)]+[(0,1)]
        if bi==0:
            slopes=[(1,2),(2,1)]
        else:
            avail=[w for w in lines if all(cross(v,w)%p for v in crit)]
            if len(avail)<n:continue
            slopes=avail[:n]
        assert len(slopes)==n and all(cross(u,v)%p for i,u in enumerate(slopes) for v in slopes[i+1:])
        assert all(cross(v,w)%p for v in crit for w in slopes)
        # Actual amplified coset representatives in original and new lattice coordinates.
        pointold=[add(u,mul(j,w)) for u,w in zip(off,slopes) for j in range(p)]
        new=[tuple(mod1(Q(x,p)) for x in z) for z in pointold]
        assert len(set(new))==n*p; actual_cosets+=len(new)
        pp=[vect(mul(p,e),mul(p,f),x,y) for x,y in new]
        Dp=p*p*D; assert Q(n*p,Dp)==Q(n,D*p)
        # Wide physical integer slope banks plus coefficients beyond prime modulus; exact primitive criterion.
        dirs={(m,l) for m,l in product(range(-B-2,B+3),repeat=2) if gcd(abs(m),abs(l))==1}
        dirs|={(p+j,k) for j in [-3,-2,-1,0,1,2,3,5] for k in [-p-1,-5,-2,-1,0,1,2,3,p+1] if gcd(abs(p+j),abs(k))==1}
        dirs|={(k,p+j) for j in [-3,0,2] for k in [-p-1,-3,-1,1,3,p+1] if gcd(abs(k),abs(p+j))==1}
        for m,l in dirs:
            v=(m,l);pv=vect(e,f,m,l);pv2=n2(pv)
            baseph=[mod1(m*beta-l*alpha) for alpha,beta in off]; gb=gap(baseph)
            assert (D*gb)**2<=4*pv2
            degenerates=[i for i,w in enumerate(slopes) if cross(v,w)%p==0]
            phases=[mod1(m*beta-l*alpha) for alpha,beta in new];gn=gap(phases)
            for idx,(u,w) in enumerate(zip(off,slopes)):
                # Actual row projection phases of each indexed true progression, not surrogate residues.
                arr=set(phases[idx*p:(idx+1)*p])
                if idx not in degenerates:
                    target={Q(j+baseph[idx],p) for j in range(p)}
                    assert arr==target; exact_grids+=1
                else:assert len(arr)==1
            if v in crit:
                assert not degenerates
                assert set(phases)=={Q(j+t,p) for j in range(p) for t in baseph}
                assert gn==gb/p and Dp*gn==p*D*gb
                phase_seams+=1;critical_dirs+=1
            else:
                assert 4*pv2>=D*D and len(degenerates)<=1
                assert gn<=Q(1,p);noncrit_dirs+=1;noncrit_deg+=bool(degenerates)
            assert (Dp*gn)**2<=4*p*p*pv2
        # Literal actual Euclidean strip queries: nearest row phase, primitive extension, true coset point.
        for m,l in sorted(dirs,key=lambda z:(n2(vect(e,f,*z)),z))[:12]:
            v=vect(mul(p,e),mul(p,f),m,l);v2=n2(v)
            rr,ss=next((r,s) for r in range(-2*p-8,2*p+9) for s in range(-2*p-8,2*p+9) if m*s-l*r==1)
            w=vect(mul(p,e),mul(p,f),rr,ss);assert cross(v,w)==Dp
            for c in [(Q(0),Q(0)),(Q(3,7),Q(6,11)),(Q(p,3),Q(2*p,5)),(Q(-p,2),Q(p,7))]:
                opts=[]
                for px in pp:
                    j=nearest(Q(-cross(v,sub(px,c)),Dp));py=add(px,mul(j,w))
                    opts.append((abs(cross(v,sub(py,c))),py))
                dd,py=min(opts,key=lambda z:z[0]);assert dd*dd<=v2
                al=Q(cross(py,mul(p,f)),Dp)%1;be=Q(cross(mul(p,e),py),Dp)%1
                assert (al,be) in new
                physical_witnesses+=1
        field_banks+=1
print('actual field amplified stocks',field_banks,'distinct real cosets',actual_cosets)
print('actual critical primitive directions',critical_dirs,'exact seam equalities',phase_seams,'other directions',noncrit_dirs,'one degenerate class',noncrit_deg,'complete true p-grids',exact_grids)
print('actual reconstructed Euclidean strip witnesses',physical_witnesses)
# Independent composite-modulus actual Euclidean row controls; two bad classes can differ.
e=(4,0);f=(0,4);D=16;off=[(Q(0),Q(0)),(Q(1,2),Q(0)),(Q(0),Q(1,2))];n=3
crit=[(m,l) for m,l in product(range(-3,4),repeat=2) if gcd(abs(m),abs(l))==1 and 4*n2(vect(e,f,m,l))<D*D]
P,Qp=7,11

def slope_bank(p):
    return [w for w in [(1,t) for t in range(p)]+[(0,1)] if all(cross(v,w)%p for v in crit)][:n]
sp,sq=slope_bank(P),slope_bank(Qp);assert len(sp)==len(sq)==n
assert sp[0][0]==sq[1][0]==1

def crt(a,b):return a+P*((b-a)*pow(P,-1,Qp)%Qp)
sl=[(crt(w[0],z[0]),crt(w[1],z[1])) for w,z in zip(sp,sq)]
assert all(tuple(x%P for x in w)==u and tuple(x%Qp for x in w)==v for w,u,v in zip(sl,sp,sq))
comps=0;comp_cosets=0;comp_crit=0;comp_other=0;two_bad=0;partial=0;units=0
for M in [P*P,P*Qp,Qp*Qp,P*P*Qp,P*Qp*Qp]:
    new=[tuple(mod1(Q(x,M)) for x in add(u,mul(j,w))) for u,w in zip(off,sl) for j in range(M)]
    assert len(set(new))==n*M;comp_cosets+=len(new)
    dirs={(m,l) for m,l in product(range(-4,5),repeat=2) if gcd(abs(m),abs(l))==1}
    # This true integer vector is parallel to different selected lines modulo the two primes.
    dirs|={(1,crt(sp[i][1],sq[j][1])) for i,j in product(range(n),repeat=2) if sp[i][0]==sq[j][0]==1}
    dirs|={(M+1,M+2),(M+2,M+1),(2*M+1,M),(M,2*M+1)}
    for v in dirs:
        m,l=v;pv=vect(e,f,m,l);baseph=[mod1(m*beta-l*alpha) for alpha,beta in off];gb=gap(baseph)
        ph=[mod1(m*beta-l*alpha) for alpha,beta in new];gn=gap(ph);bad=0
        for idx,w in enumerate(sl):
            d=gcd(abs(cross(v,w)),M);arr=set(ph[idx*M:(idx+1)*M]);assert len(arr)==M//d
            if d==1:
                assert arr=={Q(j+baseph[idx],M) for j in range(M)};units+=1
            else:bad+=1;partial+=1
        assert bad<=2
        if v in crit:assert bad==0 and gn==gb/M;comp_crit+=1
        else:assert 4*n2(pv)>=D*D and gn<=Q(1,M);comp_other+=1;two_bad+=(bad==2)
        assert (M*D*gn)**2<=4*n2(pv)
    comps+=1
assert two_bad>0
print('actual composite amplified stocks',comps,'distinct cosets',comp_cosets,'critical seam checks',comp_crit,'noncritical',comp_other,'two actual bad classes',two_bad,'full grids',units,'partial grids',partial,'ALL PASS')
