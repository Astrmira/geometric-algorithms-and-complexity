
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

import random
def matdet(M):
    A=[]
    for row in M:
        den=lcm(*(Q.denominator if isinstance(Q,F) else 1 for Q in row))
        A.append([int(x*den) for x in row])
    return sign(det(A))
def rank(M,D):
    M=[list(map(F,row)) for row in M];i=0
    for j in range(D):
        k=next((k for k in range(i,len(M)) if M[k][j]),None)
        if k is None:continue
        M[i],M[k]=M[k],M[i];p=M[i][j]
        for k in range(i+1,len(M)):
            if M[k][j]:
                z=M[k][j]/p
                for l in range(j,D):M[k][l]-=z*M[i][l]
        i+=1
        if i==len(M):break
    return i
def greedy(J,A,j):
    D=len(J[0]);assert len(A)+j==D
    if rank(A,D)<len(A):return None,0
    L=[];B=list(A);r=len(A)
    for i,w in enumerate(J):
        if rank(B+[w],D)>r:
            L.append(i);B.append(w);r+=1
            if len(L)==j:break
    if len(L)<j:return None,0
    return L,matdet([J[i] for i in L]+A)
def tuples(j):
    return [
      [F(i+1,10**8) for i in range(j)],
      [F(1,10**(8+9*(j-1-i))) for i in range(j)],
      [F(1,10**8)+F(i,10**50) for i in range(j)],
      [F(1,10**8)+F(i*i,10**38) for i in range(j)],
      [F(i+1,10**30) if i<j-1 else F(1,10**8) for i in range(j)]
    ]
rng=random.Random(710297)
abstract=[]
for D0 in range(3,9):
 for rep0 in range(12):
    j=rng.randrange(1,D0+1);a=D0-j
    A=[[F(int(k==l)) for k in range(D0)] for l in range(a)]
    piv=sorted(rng.sample(range(14),j));J=[];r=0
    for k in range(15):
        row=[F(rng.randint(-3,3)) for _ in range(a)]+[F(0)]*j
        for l in range(r):row[a+l]=F(rng.randint(-3,3))
        if k in piv:
            row[a+r]=F(rng.choice([-2,-1,1,2]));r+=1
        J.append(row)
    R=[F(rng.randint(-3,3)) for _ in range(D0)]
    g0,sg=greedy(J,A,j);assert g0==piv and sg
    bases=0
    for K in combinations(range(len(J)),j):
        if matdet([J[i] for i in K]+A):
            assert all(x<=y for x,y in zip(piv,K));bases+=1
    for T in tuples(j):
        rows=[]
        for t in T:
            rows.append([sum(J[k][l]*t**k for k in range(len(J)))+R[l]*t**15/(1-3*t) for l in range(D0)])
        assert matdet(rows+A)==sg,(D0,j,piv)
    abstract.append(dict(D=D0,j=j,piv=piv,nonzero_bases=bases,sign=sg,checks=5))
# rank-deficient analytic rows have identically zero determinant
Z=[[F(1),F(0),F(0)],[F(0),F(1),F(0)]]
assert greedy(Z,[],3)==(None,0)
assert greedy([[F(1),F(0),F(0)]],[[F(0),F(1),F(0)],[F(0),F(2),F(0)]],1)==(None,0)
def curve(d,kind):
    if kind=='neg':
        assert d==3
        v=[[F(7),F(0),F(0)],[F(0),F(2),F(0)],[F(-1),F(0),F(1)],[F(0)]*3]
        def p(t):return [7*t-t**3,2*t*t,t**3]
    else:
        C=[0]*d if kind=='moment' else [1]*d
        v=[[F(C[j-1])**(k-j) if k>=j else F(0) for j in range(1,d+1)] for k in range(1,d+2)]
        def p(t):return [t**j/(1-C[j-1]*t) for j in range(1,d+1)]
    V=[[F(0)]*d]+v
    h=[sum(dot(V[i],V[k-i]) for i in range(k+1) if i<len(V) and k-i<len(V)) for k in range(d+2)]
    beta=[dot(inverse_rep(v[:d],[F(int(i==j)) for j in range(d)]),h[1:d+1]) for i in range(d)]
    assert [dot(beta,x) for x in v[:d]]==h[1:d+1]
    aa=h[d+1]-dot(beta,v[d]);assert aa
    J=[([F(1)] if k==0 else [F(0)])+V[k] for k in range(d+2)]
    W=[row+[h[k]] for k,row in enumerate(J)]
    return v,h,beta,aa,J,W,p
def geom_anchors(v,h,beta):
    d=len(beta);A=[]
    # anchors exactly on osculating sphere, all possible highest nonzero j>=2, both signs for j>=3
    for j in range(2,d+1):
        signs=[1] if j==2 else [-1,1]
        for s in signs:
            if j==2:w=v[1]
            else:w=[(abs(h[j])+2)*x+s*y for x,y in zip(v[1],v[j-1])]
            scale=dot(beta,w)/dot(w,w);assert scale>0
            A.append([scale*x for x in w])
    # off-sphere tangent anchor tests lower-jet original degeneracy.
    A.append([F(1,3)*x for x in v[0]])
    return A
def lift(p):return [F(1)]+p+[dot(p,p)]
geometric=[];single=[]
for d in (3,5,7,9):
 for kind in (['moment','rational','neg'] if d==3 else ['moment','rational']):
    v,h,beta,aa,J,W,p=curve(d,kind);A=geom_anchors(v,h,beta)
    sig0=matdet(J[:d+1]);sigL=matdet(W);assert sigL==sig0*sign(aa)
    records=[];mixed=0;zeros=0
    for a in A:
        orig=[F(1)]+a;wa=lift(a);alpha=inverse_rep(v[:d],a)
        j0=max(i+1 for i,c in enumerate(alpha) if c)
        power=dot(a,a)-dot(beta,a)
        pred=sign(power) if power else (-1)**j0*sign(alpha[j0-1]*aa)
        K,s4=greedy(J,[orig],d);L,s5=greedy(W,[wa],d+1)
        assert K==[i for i in range(d+1) if i!=j0]
        if not power:assert L==[i for i in range(d+2) if i!=j0]
        else:assert L==list(range(d+1))
        assert s4==((-1)**(d-j0))*sign(alpha[j0-1])*sig0
        assert s5*sig0==pred
        for T in tuples(d+1):
            P=[p(t) for t in T]
            assert matdet([[F(1)]+x for x in P])==sig0
            assert matdet([lift(x) for x in P]+[wa])*sig0==pred
            assert matdet([[F(1)]+x for x in P[:d]]+[orig])==s4
        records.append(dict(a=list(map(str,a)),power=str(power),highest=j0,alpha=list(map(str,alpha)),effective=pred,orig_greedy=K,lift_greedy=L))
        if d==3:
            for s in [6,10,14]:
                P=[p(F(i,10**7*(s+1))) for i in range(1,s+1)]+[a]
                R,d4,d5=all_traces(P);cm=(1<<s)-1;allowed_masks=allowed(s)
                if aa<0:allowed_masks={cm^x for x in allowed_masks}
                I=int(pred<0);same=s4==sig0
                B=(0,1,0,1) if (bool(I)==same) else (1,0,1,0)
                predR=set()
                for x in allowed_masks:
                    for q in (0,1):
                        if q!=I and has_subseq(x,s,B):continue
                        predR.add(x|(q<<s))
                assert R==predR,(kind,a,s,I,B)
                assert all((x|(I<<s)) in R for x in allowed_masks)
                assert all(z>>s==I for z in R if changes(z&cm,s)==4)
                mi=minimums(R,s+1,s)
                assert mi==[single_net(s,k,sign(aa),bool(I)) for k in range(1,s+1)]
                single.append(dict(kind=kind,s=s,anchor=list(map(str,a)),effective=I,orientation=sign(aa),mixedsign=s4*sig0,nets=mi,traces=len(R),P=[[str(x) for x in z] for z in P]))
    # Multiple fixed anchors: every mixed type in d<=5, sampled types in d>5.
    for dim,jets,make in [(d+1,J,lambda x:[F(1)]+x),(d+2,W,lift)]:
        for j in range(1,dim):
            l=dim-j
            if l>len(A):continue
            AA=list(combinations(range(len(A)),l))
            if d>5 and len(AA)>40:AA=rng.sample(AA,40)
            for ids in AA:
                fixed=[make(A[i]) for i in ids]
                K,sg=greedy(jets,fixed,j)
                if not sg:zeros+=1
                for T in tuples(j)[:3]:
                    assert matdet([make(p(t)) for t in T]+fixed)==sg,(d,kind,j,ids,K)
                    mixed+=1
    geometric.append(dict(d=d,kind=kind,beta=list(map(str,beta)),a_top=str(aa),records=records,mixed_checks=mixed,identically_zero_types=zeros))
print(json.dumps(dict(abstract=abstract,geometric=geometric,single=single),sort_keys=True,separators=(',',':')))
