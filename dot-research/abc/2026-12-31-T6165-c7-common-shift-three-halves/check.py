from fractions import Fraction as F
from itertools import combinations, permutations
from math import comb
import json

def poly(a): return tuple(F(x) for x in a)
def asc(a): return poly(a[::-1])
def add(a,b): return tuple((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b))))
def mul(a,b): return tuple(sum(a[j]*b[i-j] for j in range(len(a)) if 0<=i-j<len(b)) for i in range(len(a)+len(b)-1))
def scale(a,c): return tuple(x*c for x in a)
def sub(a,b): return add(a,scale(b,-1))
def deriv(a): return tuple(i*a[i] for i in range(1,len(a))) or (F(0),)
def ev(a,x): return sum(v*x**i for i,v in enumerate(a))
def trans(a,x): return tuple(sum(a[j]*comb(j,i)*x**(j-i) for j in range(i,len(a))) for i in range(len(a)))
def const(a,c): return add(a,(c,))
def quotient(a,t):
    z=[F(0)]*(len(a)-1)
    for i in range(len(z)-1,-1,-1): z[i]=a[i+1]+(t*z[i+1] if i+1<len(z) else 0)
    assert a[0]==-t*z[0]
    return tuple(z)
def bern(a,l,r):
    d=len(a)-1
    v=tuple(x*(r-l)**i for i,x in enumerate(trans(a,l)))
    return [sum(v[i]*F(comb(k,i),comb(d,i)) for i in range(k+1)) for k in range(d+1)]

def strict(a,l,r,depth=0):
    v=bern(a,l,r)
    if min(v)>0:return 1
    assert ev(a,l)>0 and ev(a,r)>0 and depth<24
    m=(l+r)/2
    return strict(a,l,m,depth+1)+strict(a,m,r,depth+1)

def check_run(P,H,I,R,a,b):
    assert a<b and H!=I!=R and H!=R
    assert ev(P[H],a)==ev(P[I],a) and ev(P[R],b)==ev(P[I],b)
    assert ev(deriv(sub(P[I],P[H])),a)<0
    assert ev(deriv(sub(P[R],P[I])),b)<0
    pieces=0
    for k in range(len(P)):
        if k==I:continue
        q=sub(P[k],P[I])
        if k==H:
            assert ev(q,b)>0
            q=quotient(q,a)
        elif k==R:
            assert ev(q,a)>0
            q=scale(quotient(q,b),-1)
        else:assert ev(q,a)>0 and ev(q,b)>0
        pieces += strict(q,a,b)
    return pieces

def switches(P,rate,E,lam=None,all_middle=True):
    edges=[]
    for H,R,t in E:
        q=sub(P[R],P[H]);A=q[3];dd=ev(deriv(q),t)
        assert ev(q,t)==0 and dd<0 and dd+rate[R]-rate[H]==0
        assert all(ev(P[k],t)>ev(P[H],t) for k in range(len(P)) if k not in (H,R))
        if all_middle:
            assert A>0
            v=trans(q,t)
            assert v[0]==0 and v[1]<0 and v[3]>0
            s=-dd/A;beta=v[2]/A
            if lam is not None:assert s==lam
            edges.append((H,R,t,s,beta))
    return edges

def forest(edges):
    parent={}
    def root(x):
        parent.setdefault(x,x)
        while parent[x]!=x:x=parent[x]
        return x
    for H,R,*_ in edges:
        a=root(('s',H));b=root(('t',R))
        if a==b:return False
        parent[a]=b
    return True
def root_gap_controls(P,E):
    cnt=0
    for i,j in combinations(E,2):
        H,R,t,*_=i;h,r,u,*_=j
        if t>u:H,R,t,h,r,u=h,r,u,H,R,t
        assert t<u
        if H==h:
            assert ev(sub(P[R],P[H]),u)>0 and ev(sub(P[r],P[h]),t)>0
            cnt+=1
        if R==r:
            assert ev(sub(P[R],P[H]),u)<0 and ev(sub(P[r],P[h]),t)<0
            cnt+=1
    return cnt

def marks(P,lam,runs):
    rate=[lam*p[3] for p in P]
    E=[e for H,I,R,a,b in runs for e in ((H,I,a),(I,R,b))]
    ed=switches(P,rate,E,lam)
    assert forest(ed)
    initial=sum(check_run(P,*z) for z in runs)
    g=[const(deriv(p),r) for p,r in zip(P,rate)]
    for i in range(2,100):
        h=F(1,2**i)
        if min(b-a for _,_,_,a,b in runs)<=h:continue
        if any(runs[k][4]+h>=runs[k+1][3] for k in range(len(runs)-1)):continue
        old=[sub(p,scale(q,h/2)) for p,q in zip(P,g)]
        delta=[h*r+h**3*p[3]/2 for p,r in zip(P,rate)]
        actual_new=[const(p,d) for p,d in zip(old,delta)]
        try:
            assert all(d==(h*lam+h**3/2)*p[3] for p,d in zip(P,delta))
            assert all(trans(q,h)==add(p,scale(v,h/2)) for q,p,v in zip(actual_new,P,g))
            pieces=0
            for H,I,R,a,b in runs:
                pieces+=check_run(old,H,I,R,a,b)
                pieces+=check_run(actual_new,H,I,R,a+h,b+h)
                assert a<a+h<b<b+h and b-a==(b+h)-(a+h)
        except AssertionError:continue
        print(json.dumps(dict(bank=len(P),marks=len(runs),lambda_=str(lam),shift=str(h),stationary_edges=len(ed),shared_edge_controls=root_gap_controls(P,ed),midpoint_positive_intervals=initial,actual_positive_intervals=pieces),sort_keys=True))
        return
    raise AssertionError("no verified shift")

def margin_bound(base,pert,l,r,depth=0):
    B=bern(base,l,r)
    if min(B)>0:
        M=max(abs(x) for x in bern(pert,l,r))
        return min(F(1),min(B)/(2*M)) if M else F(1)
    assert ev(base,l)>0 and ev(base,r)>0 and depth<24
    m=(l+r)/2
    return min(margin_bound(base,pert,l,m,depth+1),margin_bound(base,pert,m,r,depth+1))

# High-precision reference search only; all final inequalities use Fraction.
import mpmath as mp
import sympy as sy
from math import isqrt
mp.mp.dps=650
BITS=1500
def mpf(x):x=F(x);return mp.mpf(x.numerator)/int(x.denominator)
def rat(x,bits=BITS):return F(int(mp.nint(x*mp.mpf(2)**bits)),2**bits)
def mp_poly(p):return [mpf(x) for x in p]
def mev(p,x):return mp.polyval(p[::-1],x)
def madd(p,c):p=list(p);p[0]+=c;return p
def gauss(A,b):
    A=[list(map(F,z))+[F(v)] for z,v in zip(A,b)];n=len(A);det=F(1)
    for j in range(n):
        k=next(i for i in range(j,n) if A[i][j])
        if k!=j:A[j],A[k]=A[k],A[j];det=-det
        p=A[j][j];det*=p;A[j]=[x/p for x in A[j]]
        for i in range(n):
            if i==j:continue
            c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[j])]
    return [z[-1] for z in A],det
aa,bb,rr,ss=sy.symbols('a b r s')
T=sy.Matrix([[(rr-aa)**3,(rr-bb)**3,-(rr-aa),-(rr-bb)],[3*(rr-aa)**2,3*(rr-bb)**2,-3,-3],[(ss-aa)**3,(ss-bb)**3,-(ss-aa),-(ss-bb)],[3*(ss-aa)**2,3*(ss-bb)**2,-3,-3]])
assert sy.factor(T.det())==9*(aa-bb)**2*(rr-ss)**2*(-2*aa+rr+ss)*(-2*bb+rr+ss)
# Four-label seed: exact strict samples (upper envelope), translated to positive sample times.
G0=list(map(asc,[[-583,5750,-118667,209000],[0,0,-107500,204000],[327,-6661,-67488,143571],[750,-16250,0,0]]))
G=[trans(p,-1) for p in G0]
word="ABACADADCBCD";W=[ord(c)-65 for c in word];L=len(W);k=len(G)
for i,j in enumerate(W,1):assert all(ev(G[j],F(i))>ev(G[l],F(i)) for l in range(k) if l!=j)
keep=[W.index(c)<i<len(W)-1-W[::-1].index(c) for i,c in enumerate(W)]
assert sum(keep)==4 and sum(keep[i-1] and keep[i] for i in range(1,L))==1
alpha=[F(1)]
for i in range(1,L):
    z=sub(G[W[i]],G[W[i-1]]);l,r=F(i),F(i+1)
    assert ev(z,l)<0<ev(z,r)
    for _ in range(80):
        m=(l+r)/2
        if ev(z,m)<0:l=m
        else:r=m
    mz=mp_poly(z);x=mp.findroot(lambda t:mev(mz,t),(mpf(l),mpf(r)),tol=mp.mpf(2)**(-BITS-200),verify=True)
    assert mpf(l)<=x<=mpf(r)
    alpha.append(rat(x,256))
alpha.append(F(L))
sigma=F(1,2**20);mu=1-sigma*sigma;bb=F(1,4);tau=sigma**8;ww=tau/4;d0=4*tau*tau
B=poly([0,0,mu/2,1]);K=trans(poly([0,0,0,2]),-bb)
H=[trans(add(B,tuple(v*sigma**(6-i) for i,v in enumerate(g))),-bb) for g in G]
bl=list(map(F,[10,40,100,200]))
def Q4(x):return trans(poly([0,0,F(1,2),1,F(1,2)]),-x)
ideals=[]
for i,A in enumerate(alpha):
    z=sigma*A;a=bb+z
    F1=trans(poly([0,-tau*tau,0,1]),-a);F2=trans(F1,-ww)
    I=add(F1,F2);rhs=sub(K,I);assert rhs[3]==0
    p3=rhs[2]/3;p2=(rhs[1]+3*p3)/2;p1=rhs[0]-p3+p2
    height0=-(1-mu)*z*z/2-z**4/2
    p0=Q4(bb)[0]-Q4(a)[0]+height0
    U=poly([p0,p1,p2,p3]);S=add(U,I)
    l=W[i-1] if i else W[0];r=W[i] if i<L else W[-1]
    kl=bool(i and keep[i-1]);kr=bool(i<L and keep[i])
    dl0=sub(U,H[l]);dr0=sub(S,H[r])
    # scaled variable y=(t-a)/sigma^2, to keep the numerical roots well conditioned
    gl=tuple(x*sigma**(2*j-4) for j,x in enumerate(trans(dl0,a)))
    gr=tuple(x*sigma**(2*j-4) for j,x in enumerate(trans(dr0,a)))
    ml=mp_poly(gl);mr=mp_poly(gr);msigma=mpf(sigma)
    mld=mp_poly(deriv(gl));mrd=mp_poly(deriv(gr))
    def roots(D):
        u=mp.sqrt(2*D)
        x=mp.findroot(lambda y:mev(ml,y)+D,(-u,-u*mp.mpf('1.01')),tol=mp.mpf(2)**(-BITS-300),verify=True)
        y=mp.findroot(lambda y:mev(mr,y)+D,(u,u*mp.mpf('1.01')),tol=mp.mpf(2)**(-BITS-300),verify=True)
        return x,y,mev(mld,x)*msigma**2,-mev(mrd,y)*msigma**2
    if kl and kr:
        target=mpf(sigma*sigma*(bl[l]-bl[r])-d0)
        Dstar=mpf((bl[l]-bl[r])**2/8)
        D=mp.findroot(lambda D:sum(roots(D)[2:])-target,(Dstar,Dstar*mp.mpf('1.001')),tol=mp.mpf(2)**(-BITS-300),verify=True)
    else:D=mpf((F(3)+F(i,3))**2/2)
    Dq=rat(D);Ul=const(U,Dq*sigma**4);Se=add(Ul,I)
    xl,xr,dl,dr=roots(mpf(Dq));left=rat(mpf(a)+msigma**2*xl);right=rat(mpf(a)+msigma**2*xr)
    assert min(dl,dr)>0 and left<a-tau<a+tau+ww<right
    if kl:Cstart=rat(mpf(sigma*sigma*bl[l])-dl)
    elif kr:Cstart=rat(mpf(sigma*sigma*bl[r]+d0)+dr)
    else:Cstart=sigma*sigma*(500+i)
    ideals.append(dict(a=a,U=Ul,S=Se,l=l,r=r,keep_l=kl,keep_r=kr,left=left,right=right,C=Cstart))
print(json.dumps(dict(stage="reference",base_labels=k,base_runs=L,retained=sum(keep),two_sided=sum(z["keep_l"] and z["keep_r"] for z in ideals),sigma=str(sigma)),sort_keys=True),flush=True)

def shifted(p,j):return add(Bj[j],trans(p,-j))
periods=2
Bj=[poly([0]*4)]
for j in range(periods):Bj.append(add(Bj[-1],trans(K,-j)))
P=[];rates=[];old={}
def add_label(p,C):
    j=len(P);P.append(tuple(p));rates.append(F(C));return j
for j in range(periods+1):
    for l in range(k):old[j,l]=add_label(shifted(H[l],j),sigma*sigma*bl[l]-j*d0)
guards={};leftc={};rightc={};internal=[];matcount=0
for i,z in enumerate(ideals):
    t0=z["left"];oid=old[0,z["l"]];U=z["U"];C=z["C"]
    U=const(U,ev(P[oid],t0)-ev(U,t0))
    if z["keep_l"]:C=ev(deriv(P[oid]),t0)+rates[oid]-ev(deriv(U),t0)
    S0=add_label(U,C);leftc[i,0]=t0
    for j in range(periods):
        a=z["a"]+j;b=a+ww;r=z["right"]+j;s=z["left"]+j+1
        assert a!=b and r!=s and r+s!=2*a and r+s!=2*b
        oldr=old[j,z["r"]];olds=old[j+1,z["l"]]
        SI=shifted(z["S"],j);CI=z["C"]-(j+1)*d0
        M=[];Y=[]
        for t,oid,retain in [(r,oldr,z["keep_r"]),(s,olds,z["keep_l"])]:
            M.extend([[(t-a)**3,(t-b)**3,-(t-a),-(t-b)],[3*(t-a)**2,3*(t-b)**2,-3,-3]])
            Y.append(ev(P[oid],t)-ev(P[S0],t))
            gtarget=ev(deriv(P[oid]),t)+rates[oid] if retain else ev(deriv(SI),t)+CI
            Y.append(gtarget-ev(deriv(P[S0]),t)-rates[S0])
        [ea,eb,za,zb],det=gauss(M,Y)
        assert det==9*(a-b)**2*(r-s)**2*(r+s-2*a)*(r+s-2*b)
        assert min(ea,eb,za,zb)>0 and abs(ea-1)<F(1,1000) and abs(eb-1)<F(1,1000)
        assert abs(za/tau**2-1)<F(1,1000) and abs(zb/tau**2-1)<F(1,1000)
        qa=trans(poly([0,-za,0,ea]),-a);qb=trans(poly([0,-zb,0,eb]),-b)
        mid=add_label(add(P[S0],qa),rates[S0]-2*za)
        end=add_label(add(P[mid],qb),rates[mid]-2*zb)
        assert ev(P[end],r)==ev(P[oldr],r) and ev(P[end],s)==ev(P[olds],s)
        if z["keep_r"]:assert ev(deriv(P[end]),r)+rates[end]==ev(deriv(P[oldr]),r)+rates[oldr]
        if z["keep_l"]:assert ev(deriv(P[end]),s)+rates[end]==ev(deriv(P[olds]),s)+rates[olds]
        guards[i,j]=(S0,mid,end)
        internal.append((S0,mid,end,a,b,ea,eb,za,zb))
        rightc[i,j]=r;leftc[i,j+1]=s;S0=end;matcount+=1
assert len(P)==(2*periods+1)*(L+1)+(periods+1)*k
assert len({p[3] for p in P})==len(P) and len(set(rates))==len(P)

# Integer Bernstein numerators: avoid a large gcd at every arithmetic operation.
from math import lcm
def bern_int(a,l,r):
    d=len(a)-1
    den=lcm(*(x.denominator for x in a))
    den_lr=lcm(l.denominator,r.denominator)
    u=int(l*den_lr);v=int(r*den_lr);w=v-u
    num=[int(x*den) for x in a]
    p=[sum(num[j]*comb(j,i)*u**(j-i)*w**i*den_lr**(d-j) for j in range(i,d+1)) for i in range(d+1)]
    bden=lcm(*(comb(d,i) for i in range(d+1)))
    B=[sum(p[i]*comb(k,i)*(bden//comb(d,i)) for i in range(k+1)) for k in range(d+1)]
    return B,den*den_lr**d*bden
def strict(a,l,r,depth=0):
    v,den=bern_int(a,l,r)
    if min(v)>0:return 1
    assert v[0]>0 and v[-1]>0 and depth<24
    m=(l+r)/2
    return strict(a,l,m,depth+1)+strict(a,m,r,depth+1)
def margin_bound(base,pert,l,r,depth=0):
    B,D=bern_int(base,l,r)
    if min(B)>0:
        V,E=bern_int(pert,l,r);m=max(map(abs,V))
        if m==0:return F(1)
        a=min(B)*E;b=2*m*D;bits=max(0,b.bit_length()-a.bit_length()+2)
        return F(1,2**bits)
    assert B[0]>0 and B[-1]>0 and depth<24
    m=(l+r)/2
    return min(margin_bound(base,pert,l,m,depth+1),margin_bound(base,pert,m,r,depth+1))

# Give a common rate increase and keep the exact stationary conditions.
T=1-min(rates)
rates=[c+T for c in rates];assert min(rates)>0
print(json.dumps(dict(stage="rational_chains",periods=periods,labels=len(P),linear_matrices=matcount,shared_identifications=(L+1)*(periods-1),distinct_rates=len(set(rates))),sort_keys=True),flush=True)

def sqrt_bracket(x,bits=800):
    k=isqrt((x.numerator*2**(2*bits))//x.denominator)
    l=F(k,2**bits);r=l+F(1,2**bits);assert l*l<=x<r*r
    return l,r

marks=[]
g=[const(deriv(p),C) for p,C in zip(P,rates)]
N=len(P)
# Internal algebraic-root runs: establish exact factorization and positive closed outsider covers.
for S,M,E,a,b,ea,eb,za,zb in internal:
    qa=sub(P[M],P[S]);qb=sub(P[E],P[M]);ga=sub(g[M],g[S]);gb=sub(g[E],g[M])
    sa=za/ea;sb=zb/eb
    assert qa==trans(poly([0,-za,0,ea]),-a) and qb==trans(poly([0,-zb,0,eb]),-b)
    assert ga==trans(poly([-3*za,0,3*ea]),-a) and gb==trans(poly([-3*zb,0,3*eb]),-b)
    la,ua=sqrt_bracket(sa);lb,ub=sqrt_bracket(sb)
    for s in [-1,1]:
        A=(a-ua,a-la) if s<0 else (a+la,a+ua)
        B2=(b-ub,b-lb) if s<0 else (b+lb,b+ub)
        assert A[1]<B2[0]
        gap=(min(a,b)-B2[1]) if s<0 else (A[0]-max(a,b))
        assert gap>0
        marks.append(dict(H=S,I=M,R=E,a=A,b=B2,internal=True,gap=gap,side=s,centers=(a,b)))
# Old retained runs with exact rational entry and exit contacts.
for j in range(periods):
    for i,I in enumerate(W):
        if not keep[i]:continue
        H0=guards[i,j][2];R0=guards[i+1,j][0];I0=old[j,I]
        a=rightc[i,j];b=leftc[i+1,j]
        assert a<b
        marks.append(dict(H=H0,I=I0,R=R0,a=(a,a),b=(b,b),internal=False))
marks.sort(key=lambda z:z["a"][0]);assert all(marks[i]["b"][1]<marks[i+1]["a"][0] for i in range(len(marks)-1))
assert len(marks)==periods*(2*(L+1)+sum(keep))
h=min(z["b"][0]-z["a"][1] for z in marks)/4
h=min(h,min(marks[i+1]["a"][0]-marks[i]["b"][1] for i in range(len(marks)-1))/4)
for z in marks:
    if z["internal"]:h=min(h,z["gap"]/4)
    H0,I,R0=z["H"],z["I"],z["R"];a=z["a"][0];b=z["b"][1]
    for j in range(N):
        if j==I:continue
        if z["internal"] and j in (H0,R0):continue
        d=sub(P[I],P[j]);e=sub(g[I],g[j])
        if not z["internal"] and j==H0:d=quotient(d,a);e=quotient(e,a)
        if not z["internal"] and j==R0:d=scale(quotient(d,b),-1);e=scale(quotient(e,b),-1)
        h=min(h,margin_bound(d,e,a,b))
# Guarantee distinct positive offsets for the finite rational rate list.
for i,j in combinations(range(N),2):
    dr=abs(rates[i]-rates[j]);da=abs(P[i][3]-P[j][3]);assert dr>0
    if da:h=min(h,dr/(1+da))
h=min(h,F(1,4));assert h>0
h=F(1,2**max(2,h.denominator.bit_length()-h.numerator.bit_length()+2))
OLD=[sub(p,scale(v,h/2)) for p,v in zip(P,g)]
delta=[h*C+h**3*p[3]/2 for p,C in zip(P,rates)]
NEW=[const(p,d) for p,d in zip(OLD,delta)]
ALIGNED=[trans(p,h) for p in NEW]
assert all(q==add(p,scale(v,h/2)) for q,p,v in zip(ALIGNED,P,g))
assert len(set(delta))==N and min(delta)>0
cnt=0;root_checks=0
for z in marks:
    H0,I,R0=z["H"],z["I"],z["R"];a=z["a"][0];b=z["b"][1]
    if not z["internal"]:
        # independently verify the actual upper scores as negated lower ones.
        cnt+=check_run([scale(p,-1) for p in P],H0,I,R0,a,b)
        cnt+=check_run([scale(p,-1) for p in OLD],H0,I,R0,a,b)
        cnt+=check_run([scale(p,-1) for p in NEW],H0,I,R0,a+h,b+h)
    else:
        c1,c2=z["centers"]
        # Outer roots remain identical, and both old/new central roots lie strictly
        # to the right of the first band or to the left of the second band.
        if z["side"]<0:assert b<min(c1,c2)-3*h/2
        else:assert a>max(c1,c2)+3*h/2
        root_checks+=2
        for bank in [P,OLD,ALIGNED]:
            for j in range(N):
                if j not in (H0,I,R0):cnt+=strict(sub(bank[I],bank[j]),a,b)
            # Verify literal exact increment factorization in all aligned banks.
            for i,j,c in [(H0,I,c1),(I,R0,c2)]:
                q=sub(P[j],P[i]);A=q[3];Z=-trans(q,c)[1]
                sh=0 if bank is P else (-3*h/2 if bank is OLD else 3*h/2)
                expected=trans(mul(poly([-Z,0,A]),poly([sh,1])),-c)
                assert sub(bank[j],bank[i])==expected
                root_checks+=1
    assert z["a"][1]+h<z["b"][0]
assert all(marks[i]["b"][1]+h<marks[i+1]["a"][0] for i in range(len(marks)-1))
print(json.dumps(dict(stage="actual_common_shift",labels=N,marks=len(marks),base_marks=periods*sum(keep),internal_marks=periods*2*(L+1),uniform_positive_shift=True,distinct_positive_offsets=N,exact_positive_intervals=cnt,root_factor_sign_checks=root_checks,shift_num_bits=h.numerator.bit_length(),shift_den_bits=h.denominator.bit_length()),sort_keys=True),flush=True)
