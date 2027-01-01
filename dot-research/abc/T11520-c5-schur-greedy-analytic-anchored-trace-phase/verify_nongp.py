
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

from math import gcd
def alternating_thresholds(A):
    d=3;J=[[F(0)]*4 for _ in range(7)];J[0][0]=F(1)
    for i in range(1,4):J[i][i]=F(1)
    W=[row+[F(int(k in [2,4,6]))] for k,row in enumerate(J)]
    H=[[F(1)]+p for p in A];L=[h+[dot(p,p)] for h,p in zip(H,A)]
    M=len(A);forbid=[dict(empty=False,L0=999,L1=999) for _ in range(1<<M)]
    circuits=[];zero=0;anchoronly=0
    def minor(c,ids,cols,lifted=False):
        R=W if lifted else J;F0=L if lifted else H
        jets=[[row[i] for i in cols] for row in R]
        fixed=[[F0[a][i] for i in cols] for a in ids]
        _,sg=greedy(jets,fixed,c);return sg
    for k in range(2,6):
        for j in range(k+1):
            if k-j>M:continue
            for ids in combinations(range(M),k-j):
                if k<=4 and any(minor(j,ids,C) for C in combinations(range(4),k)):continue
                cs=None
                for cols in combinations(range(4),k-1):
                    C=[]
                    for i in range(k):
                        z=minor(j-1,ids,cols) if i<j else minor(j,ids[:i-j]+ids[i-j+1:],cols)
                        C.append((-1)**i*z)
                    if all(C):cs=C;break
                if cs is None:continue
                hs=(-1)**(k-1)*minor(j,ids,list(cols)+[4],True)
                assert any(z>0 for z in cs) and any(z<0 for z in cs)
                assert all(cs[i]==-cs[i-1] for i in range(1,j))
                zero+=hs==0
                anchoronly+=j==0
                circuits.append([j,list(ids),list(cols),cs,hs])
                for orient in ([hs] if hs else [-1,1]):
                    C=[x*orient>0 for x in cs]
                    for M0,G in enumerate(forbid):
                        if any(bool(M0>>a&1)!=C[j+i] for i,a in enumerate(ids)):continue
                        if j==0:G['empty']=True
                        else:
                            key='L1' if C[0] else 'L0';G[key]=min(G[key],j)
    return forbid,circuits,zero,anchoronly
def predword(x,s,G):
    if G['empty']:return False
    for bit,key in [(0,'L0'),(1,'L1')]:
        y=G[key]
        if y<=s and has_subseq(x,s,tuple((bit+i)%2 for i in range(y))):return False
    return True
def norm(row):
    g=0
    for z in row:g=gcd(g,abs(z))
    return tuple(z//g for z in row) if g else tuple(row)
def feasible(P,mask):
    R=set()
    for i,p in enumerate(P):
        row=[-x for x in p]+[F(-1),dot(p,p)]
        sg=-1 if mask>>i&1 else 1
        den=lcm(*(x.denominator for x in row));R.add(norm(tuple(int(sg*x*den) for x in row)))
    for k in range(4):
        pos=[];neg=[];Z=set()
        for x in R:
            if not any(x[:-1]):
                if x[-1]<=0:return False
                continue
            if x[0]>0:pos.append(x)
            elif x[0]<0:neg.append(x)
            else:Z.add(norm(x[1:]))
        for a in pos:
            for b in neg:
                z=norm(tuple(-b[0]*a[i]+a[0]*b[i] for i in range(1,len(a))))
                if not any(z[:-1]):
                    if z[-1]<=0:return False
                else:Z.add(z)
        R=Z
    return all(x[-1]>0 for x in R)
def maxword(s,b,g,G):
    if G['empty']:return -1
    L0,L1=G['L0'],G['L1']
    ans=-1
    for x in [0,1]:
      for y in [0,1]:
       for r in range(s+1):
        if r==0:
            if x or y:continue
            if L0>1:ans=max(ans,0)
            continue
        o=r+1-x-y
        if o<0 or r+o>s:continue
        if 2*r+1-x-y-x>=L0 or 2*r+1-x-y-(1-x)>=L1:continue
        if b==0:ans=max(ans,s-o);continue
        if x+y>r or (x and not g[0]) or (y and not g[-1]):continue
        z=[]
        for i,a in enumerate(g):
            if i==0:
                if not x:z.append(max(0,a-1))
            elif i==len(g)-1:
                if not y:z.append(max(0,a-1))
            else:z.append(a)
        v=(g[0] if x else 0)+(g[-1] if y else 0)+sum(sorted(z,reverse=True)[:r-x-y])
        # chosen words with fewer runs still allowed, except no nonempty word
        if v>=x+y:ans=max(ans,v)
    return ans
def formula_net(s,M,H):
    R=[]
    from itertools import product
    for k in range(1,s+M+1):
        optimum=s+M
        for a in range(1<<M):
            cand=[(I,G) for I,G in enumerate(H) if not I&a and not G['empty']]
            for b in range(s+1):
                # fixed boundary sizes, interior balanced
                gbank=[]
                if b==0:gbank=[(s,)]
                elif b==1:gbank=[(i,s-1-i) for i in range(s)]
                else:
                    for l in range(s-b+1):
                      for h in range(s-b-l+1):
                        q,r=divmod(s-b-l-h,b-1);gbank.append((l,)+tuple(q+int(i<r) for i in range(b-1))+(h,))
                for g in gbank:
                    if all((x:=maxword(s,b,g,G))<0 or x+I.bit_count()<k for I,G in cand):
                        optimum=min(optimum,b+a.bit_count());break
        R.append(optimum)
    return R
R=[]
banks=[
 ('collinear',[[0,0,1],[0,0,2],[0,0,3]]),
 ('concyclic',[[1,1,2],[-1,1,2],[-1,-1,2],[1,-1,2]]),
 ('on_osculating_circle',[['1/2','1/2',0],[0,'1/2','1/2'],['-1/2','1/2',0],[0,'1/2','-1/2']])]
for id,A in banks:
    A=[[F(x) for x in p] for p in A];s=5;M=len(A);n=s+M
    P=[[F(i,600000)**j for j in range(1,4)] for i in range(1,s+1)]+A
    H,C,Z,Q0=alternating_thresholds(A)
    direct={x for x in range(1<<n) if feasible(P,x)}
    pred={x for x in range(1<<n) if predword(x&((1<<s)-1),s,H[x>>s])}
    assert pred==direct,(id,sorted(pred-direct),sorted(direct-pred))
    assert not H[0]['empty']
    assert all(interval(a,b) in direct for a in range(s) for b in range(a,s))
    r=min(2,(H[0]['L0']-2)//2,(H[0]['L1']-1)//2)
    assert r>=1
    assert all(x in direct for x in range(1<<s) if runs(x)<=r)
    assert all(runs(x)<=r for x in direct if x>>s==0 and not (x&1 or x>>(s-1)&1))
    mi=minimums(direct,n,n)
    calc=formula_net(s,M,H);assert mi==calc,(id,mi,calc)
    R.append(dict(id=id,P=[[str(x) for x in p] for p in P],s=s,thresholds=H,circuits=C,zero_height=Z,anchor_only=Q0,actual_traces=sorted(direct),net=mi,phase=r,checked_masks=1<<n))
    print('PASS',id,len(direct),Z,Q0,r,flush=True,file=sys.stderr)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
