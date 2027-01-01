
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from collections import Counter
import json,sys
def det(M):
    a=[list(row) for row in M]; n=len(a); s=1; q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];s=-s
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                t=a[j][k]*p-a[j][i]*a[i][k]
                assert t%q==0
                a[j][k]=t//q
            a[j][i]=0
        q=p
    return s*a[-1][-1]
def sign(x):return (x>0)-(x<0)

from array import array
from math import comb
def inverse_rep(V,w):
    # exact Fraction determinant for rows
    def df(M):
        M=[list(row) for row in M];n=len(M);s=F(1)
        for i in range(n):
            j=next((j for j in range(i,n) if M[j][i]),None)
            if j is None:return F(0)
            if j!=i:M[i],M[j]=M[j],M[i];s=-s
            q=M[i][i];s*=q
            for j in range(i+1,n):
                c=M[j][i]/q
                for k in range(i+1,n):M[j][k]-=c*M[i][k]
        return s
    z=df(V);assert z
    return [df(V[:i]+[w]+V[i+1:])/z for i in range(len(V))]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def osc(r,coef,A):
    d,e,f,g=coef
    rhs=[F(0),dot(d,d),2*dot(d,e)]
    basis=[inverse_rep([d,e,f],[F(int(i==j)) for j in range(3)]) for i in range(3)]
    b=[dot(c,rhs) for c in basis]
    assert [dot(b,z) for z in (d,e,f)]==rhs
    q4=dot(e,e)+2*dot(d,f)-dot(b,g);assert q4
    W=[[x-y for x,y in zip(a,r)] for a in A]
    signs=[dot(w,w)-dot(b,w) for w in W];assert all(signs)
    old=sum(1<<i for i,z in enumerate(signs) if z<0)
    return old,sign(q4),dict(beta=list(map(str,b)),radius2=str(dot(b,b)/4),q4=str(q4),oldpowers=list(map(str,signs)))
def physical(r,coef,A,s,den):
    Q=[[r[j]+sum((F(i,den*(s+1)))**k*c[j] for k,c in enumerate(coef,1)) for j in range(3)] for i in range(1,s+1)]+A
    return Q
def all_traces(P):
    n=len(P);Y=[]
    for p in P:
        row=[F(1)]+p+[dot(p,p)]
        den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
    D4={J:sign(det([Y[i][:4] for i in J])) for J in combinations(range(n),4)}
    D5={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),5)}
    assert all(D4.values()) and all(D5.values())
    R=set()
    for J,s in D4.items():
        H=0
        for x in range(n):
            if x in J:continue
            sx=s*D5[tuple(sorted(J+(x,)))]*(-1)**sum(j>x for j in J)
            if sx<0:H|=1<<x
        for x in range(16):
            R.add(H|sum(1<<j for i,j in enumerate(J) if x>>i&1))
    # Simple arrangement of n planes in general position in R^4 (normals all 4 independent)
    assert len(R)==sum(comb(n,i) for i in range(5))
    return R,len(D4),len(D5)
def interval(a,b):return ((1<<(b-a+1))-1)<<a
def allowed(s):
    R={0}
    for a in range(s):
        for b in range(a,s):
            m=interval(a,b);R.add(m)
            for c in range(b+2,s):
                for d in range(c,s):R.add(m|interval(c,d))
    assert len(R)==1+comb(s+1,2)+comb(s+1,4)
    return R
def runs(x):return (x&~(x<<1)).bit_count()
def changes(x,s):return ((x^(x>>1))&((1<<(s-1))-1)).bit_count()
def net2(s,k):
    for b in range(s+1):
        q,r=divmod(s-b,b+1);j=min(2,b+1)
        if j*q+min(j,r)<k:
            # exact balanced gaps and selected-point positions
            G=[q+int(i<r) for i in range(b+1)];p=0;H=0
            for i,a in enumerate(G):
                p+=a
                if i<b:H|=1<<p;p+=1
            assert p==s and H.bit_count()==b
            return b,H
    raise AssertionError
def minimums(R,n,s):
    if n>18:return None
    Z=1<<n;f=array('B',[0])*Z
    for x in R:f[x]=x.bit_count()
    for i in range(n):
        bit=1<<i
        for j in range(bit,Z,bit*2):
            for u in range(j,j+bit):
                z=f[u^bit]
                if z>f[u]:f[u]=z
    m=[n+1]*(n+2);full=Z-1
    for H in range(Z):
        k=f[full^H]+1;b=H.bit_count()
        if b<m[k]:m[k]=b
    for k in range(2,len(m)):m[k]=min(m[k],m[k-1])
    return m[1:s+1]

def det3(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def has_subseq(x,s,B):
    i=0
    for j in range(s):
        if ((x>>j)&1)==B[i]:
            i+=1
            if i==len(B):return True
    return False
def caps(b,K,typ):
    assert K>=0
    if typ in ['PL','NL']:
        if K==0:return -1
        if b<=1:return K-1
        if typ=='PL':return (b+1)*(K//2)+K%2-1
        if K==1:return 0
        return (b-1)*(K-1)+1
    if b==0:return K
    if typ=='P':return (b+1)*(K//2)+K%2
    if typ=='L':return b*K
    assert typ=='N'
    return K if b==1 else (b-1)*K
def Bnet(s,K,typ):
    if K<0:return 10**9
    return next((b for b in range(s+1) if s-b<=caps(b,K,typ)),10**9)
def single_net(s,k,sg,in_anchor):
    K=k-1;P='P' if sg>0 else 'N'
    if in_anchor:return min(1+Bnet(s,K,'L'),Bnet(s,K-1,P))
    return min(1+Bnet(s,K,P),Bnet(s,K,P+'L'))
def cap_audit():
    from itertools import product
    cnt=0
    for b in range(6):
        for K in range(7):
            best={typ:-1 for typ in ['P','N','L','PL','NL']}
            for g in product(range(K+1),repeat=b+1):
                if b==0:p=n=l=g[0]
                else:
                    p=sum(sorted(g,reverse=True)[:2])
                    n=g[0]+g[-1]+max(g[1:-1],default=0)
                    l=g[0]+max(g[1:])
                for typ,ok in [('P',p<=K),('N',n<=K),('L',l<=K),('PL',p<=K and l<=K-1),('NL',n<=K and l<=K-1)]:
                    if ok:best[typ]=max(best[typ],sum(g))
                cnt+=1
            assert all(best[t]==caps(b,K,t) for t in best),(b,K,best)
    return cnt
def validate(id,r,co,A,s,den):
    old,sg,O=osc(r,co,A);P=physical(r,co,A,s,den);n=len(P);R,d4,d5=all_traces(P)
    cm=(1<<s)-1;allowed_masks=allowed(s)
    if sg<0:allowed_masks={cm^x for x in allowed_masks}
    projection={z&cm for z in R};assert projection==allowed_masks
    assert all((x|(old<<s)) in R for x in allowed_masks)
    single=None
    if len(A)==1:
        d,e,f,g=co; w=[x-y for x,y in zip(A[0],r)]
        sa=sign(det3(d,e,w));s0=sign(det3(d,e,f));assert sa*s0
        same=sa==s0
        B=(0,1,0,1) if (bool(old)==same) else (1,0,1,0)
        pred=set()
        for x in allowed_masks:
            for z in (0,1):
                restricted=(z!=bool(old)) if old else (z==1)
                # for inside anchor only absent state restricted; outside only present
                assert restricted==(z!=bool(old)) if old else restricted==(z==1)
                if restricted and has_subseq(x,s,B):continue
                pred.add(x|(z<<s))
        assert pred==R
        single=dict(forbidden=list(B),nets=[single_net(s,k,sg,bool(old)) for k in range(1,s+2)],mixed_original_sign=sa*s0)
    c4=0
    for z in R:
        x=z&cm
        if changes(x,s)==4:
            c4+=1;assert z>>s==old
        assert runs(x if sg>0 else cm^x)<=2
    for a in range(s):
        for b in range(a,s):assert interval(a,b) in R
    mi=minimums(R,n,s);counts=[]
    Aall=((1<<len(A))-1)<<s
    for k in range(1,s+1):
        floor=s//k
        if sg>0 and old==0:lo,H=net2(s,k);H|=Aall
        else:
            lo=floor
            H=Aall|1|(1<<(s-1))|sum(1<<i for i in range(k-1,s,k))
        assert all(x&H or x.bit_count()<k for x in R)
        hi=H.bit_count()
        if mi is not None:
            assert lo<=mi[k-1]<=hi
            if single is not None:assert mi[k-1]==single['nets'][k-1]
        counts.append([k,lo,hi,None if mi is None else mi[k-1]])
    return dict(id=id,s=s,n=n,old_signature=old,orientation=sg,osculating=O,range_count=len(R),curve_ranges=len(projection),four_changes=c4,anchor_free_contiguous=s*(s+1)//2,det4=d4,det5=d5,nets=counts,single_anchor=single,P=[[str(x) for x in p] for p in P])

from itertools import permutations
def padd(a,b):
    c=[F(0)]*max(len(a),len(b))
    for i,x in enumerate(a):c[i]+=x
    for i,x in enumerate(b):c[i]+=x
    while len(c)>1 and not c[-1]:c.pop()
    return c
def pscale(a,k):return [k*x for x in a]
def pmul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    while len(c)>1 and not c[-1]:c.pop()
    return c
def mono(k,x=F(1)):return [F(0)]*k+[x]
def rowL(a,lift=True):
    # u=a eps² with a rational coefficient
    P=[padd([-F(1)],padd(mono(4,a*a/2),mono(6,a**3))),mono(2,a),mono(6,a**3)]
    h=[F(0)]
    for x in P:h=padd(h,pmul(x,x))
    return [[F(1)]]+P+([h] if lift else [])
def rowR(b,lift=True):
    P=[padd([F(1)],mono(2,-b*b/4)),mono(3,b**3),mono(1,b)]
    h=[F(0)]
    for x in P:h=padd(h,pmul(x,x))
    return [[F(1)]]+P+([h] if lift else [])
def detpoly(A):
    n=len(A);z=[F(0)]
    for I in permutations(range(n)):
        sg=(-1)**sum(I[i]>I[j] for i in range(n) for j in range(i+1,n))
        v=[F(sg)]
        for i,j in enumerate(I):v=pmul(v,A[i][j])
        z=padd(z,v)
    return z
def leading(P):
    return next((i,x) for i,x in enumerate(P) if x)
def lcurve(u):return [F(-1)+u*u/2+u**3,u,u**3]
def rcurve(v):return [F(1)-v*v/4,v**3,v]
def direct(P):
    # all traces actual original and lift GP sphere arrangement via previous function
    R,d4,d5=all_traces(P)
    n=len(P);mi=minimums(R,n,n)
    return R,d4,d5,mi
R=[]
for c in [F(1,100),F(1,48),F(1,10)]:
    rows=[rowL(i*c) for i in (1,2,3)]+[rowR(F(j)) for j in (1,2)]
    lp=detpoly(rows);L=leading(lp)
    if c!=F(1,48):assert L==(9,c**3*(48*c-1)),(c,L)
    O=[]
    for j in range(5):
        op=detpoly([row[:4] for i,row in enumerate(rows) if i!=j])
        O.append(leading(op));assert O[-1][1]<0
    controls=[]
    for e in map(F,['1/100','1/1000','1/10000','1/1000000']):
        P=[lcurve(i*c*e*e) for i in (1,2,3)]+[rcurve(j*e) for j in (1,2)]
        traces,d4,d5,mi=direct(P)
        vals=[sum(x*e**i for i,x in enumerate(poly)) for poly in [lp]]
        sg=sign(vals[0]);assert sg==sign(L[1])
        missing=[x for x in range(32) if x not in traces]
        assert missing==([10] if sg>0 else [21])
        assert mi==([5,3,3,2,1] if sg>0 else [5,4,2,2,1]),mi
        controls.append(dict(e=str(e),P=[[str(x) for x in p] for p in P],bad=missing,net=mi,trace_count=len(traces)))
    R.append(dict(c=str(c),lift_leading=[L[0],str(L[1])],original_leading=[[i,str(x)] for i,x in O],lift_poly=list(map(str,lp)),controls=controls))
# Mixed coefficient normalized leading terms via actual jet row determinants.
def md(A):
    den=[];B=[]
    for row in A:
        q=lcm(*(F(x).denominator for x in row));den.append(q);B.append([int(F(x)*q) for x in row])
    D=1
    for x in den:D*=x
    return F(det(B),D)
L0=[1,-1,0,0,1];L1=[0,0,1,0,0];L2=[0,F(1,2),0,0,0];L3=[0,1,0,1,-2]
R0=[1,1,0,0,1];R1=[0,0,0,1,0];R2=[0,F(-1,4),0,0,F(1,2)];R3=[0,0,1,0,0]
vals=[md(rows) for rows in [[L0,L1,L2,R0,R1],[L0,L1,L3,R0,R1],[L0,L1,L2,R0,R2],[L0,L1,L2,R0,R3],[L0,L1,L2,R1,R2]]]
assert vals==[0,4,0,0,F(-1,4)]
print(json.dumps(dict(stock=R,jet_coeff=list(map(str,vals))),sort_keys=True,separators=(',',':')))
