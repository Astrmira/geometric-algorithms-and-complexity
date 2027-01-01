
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

from itertools import product
def comp(n,k):
    if k==1:return [(n,)]
    return [(i,)+a for i in range(n+1) for a in comp(n-i,k-1)]
def evalcurve(C,t):
    return [sum(x[j]*t**i for i,x in enumerate(C)) for j in range(3)]
def jet(C,k,lift):
    a=[F(int(k==0))]+(C[k] if k<len(C) else [F(0)]*3)
    if lift:a+=[sum(dot(C[i],C[k-i]) for i in range(k+1) if i<len(C) and k-i<len(C))]
    return a
def anchorrow(a,lift):
    return [F(1)]+a+([dot(a,a)] if lift else [])
def types(C,A):
    q=len(C);R={}
    for D in (4,5):
        for l in range(min(D,len(A))+1):
            for ids in combinations(range(len(A)),l):
                for counts in comp(D-l,q):
                    rows=[]
                    for i,k in enumerate(counts):rows.extend(jet(C[i],j,D==5) for j in range(k))
                    rows.extend(anchorrow(A[i],D==5) for i in ids)
                    R[D,counts,ids]=matdet(rows)
    return R
def patterns(T,q,M):
    R=[[] for _ in range(1<<M)]
    for (D,c,ids),sg in T.items():
        if D!=5:continue
        A=[];z=0
        for i,k in enumerate(c):
            J=list(c);J[i]-=1
            A.append(tuple((-1)**(z+j)*T[4,tuple(J),ids]*sg>0 for j in range(k)) if k else ())
            z+=k
        B=[(-1)**(z+i)*T[4,c,ids[:i]+ids[i+1:]]*sg>0 for i in range(len(ids))]
        for m0 in range(1<<M):
            if all(bool(m0>>i&1)==bb for i,bb in zip(ids,B)):
                assert all(all(x!=y for x,y in zip(a,a[1:])) for a in A)
                R[m0].append(tuple(A))
    return [tuple(sorted(set(S))) for S in R]
def has(word,p):
    if not p:return True
    i=0
    for c in word:
        if c==p[i]:
            i+=1
            if i==len(p):return True
    return False
def permitted(words,D):
    return not any(all(has(w,p) for w,p in zip(words,z)) for z in D)
def boxD(P,q):
    out=[r for r in product(range(3),repeat=q) if permitted([tuple((0,1)*x+(0,)) for x in r],P[0])]
    assert all(sum(r)<=2 for r in out)
    assert all(tuple(int(i==j) for j in range(q)) in out for i in range(q))
    return tuple(out)
def maxes(D):return [x for x in D if not any(y!=x and all(a<=b for a,b in zip(x,y)) for y in D)]
def standard(c,s):
    q,r=divmod(s-c,c+1);H=0;p=0
    for i in range(c+1):
        p+=q+int(i<r)
        if i<c:H|=1<<p;p+=1
    return H
def G(s,b,r):
    if r==0:return 0
    q,u=divmod(s-b,b+1);j=min(r,b+1)
    return j*q+min(j,u)
def B_sizes(S,D,k):
    D=maxes(D)
    best=None
    for bs in product(*(range(s+1) for s in S)):
        if best is not None and sum(bs)>=sum(best):continue
        if all(sum(G(s,b,r) for s,b,r in zip(S,bs,x))<k for x in D):best=bs
    assert best is not None
    return best

def graph_certificate(C,A,D):
    q=len(C);pred={tuple([0]*q)};loops=[];edges=[]
    for i,c in enumerate(C):
        e=tuple(int(j==i) for j in range(q));pred.add(e)
        old,sg,O=osc(c[0],c[1:],[C[j][0] for j in range(q) if j!=i]+A)
        allowed=sg>0 and old==0
        if allowed:pred.add(tuple(2*x for x in e))
        loops.append(dict(i=i,allowed=allowed,osc=O))
    for i,j in combinations(range(q),2):
        E=[];Y=[]
        for p,d,e,f,g in [C[i],C[j]]:
            E.extend([p+[F(1)],d+[F(0)]])
            Y.extend([dot(p,p),2*dot(p,d)])
        z=[dot(inverse_rep(E,[F(int(l==k)) for k in range(4)]),Y) for l in range(4)]
        assert all(dot(row,z)==y for row,y in zip(E,Y))
        b=z[:3];lam=z[3];R2=dot(b,b)/4+lam;assert R2>0
        sec=[dot(c[1],c[1])+dot([2*p-v for p,v in zip(c[0],b)],c[2]) for c in [C[i],C[j]]];assert all(sec)
        powers=[dot(p,p)-dot(b,p)-lam for p in [C[k][0] for k in range(q) if k not in [i,j]]+A]
        assert all(powers)
        allowed=all(v>0 for v in sec+powers)
        if allowed:pred.add(tuple(int(k in [i,j]) for k in range(q)))
        edges.append(dict(i=i,j=j,allowed=allowed,second=list(map(str,sec)),powers=list(map(str,powers)),radius2=str(R2)))
    assert pred==set(D),(pred,D)
    return dict(loops=loops,edges=edges)
def check_stock(C,A,S,PAT,D,T,tag):
    q=len(C);S=list(S);M=len(A);s=sum(S);n=s+M
    P=[];labels=[]
    for i,m in enumerate(S):
        for j in range(1,m+1):
            P.append(evalcurve(C[i],F(j,10**(8+i*2)*(m+1))));labels.append((0,i))
    for j,a in enumerate(A):P.append(a);labels.append((1,j))
    R,d4,d5=all_traces(P)
    # All physical maximal determinants compared directly with joint jet types.
    for K0 in (4,5):
        for I in combinations(range(n),K0):
            cnt=tuple(sum(labels[i]==(0,j) for i in I) for j in range(q));ids=tuple(labels[i][1] for i in I if labels[i][0])
            actual=matdet([anchorrow(P[i],K0==5) for i in I])
            assert actual==T[K0,cnt,ids],(tag,K0,cnt,ids)
    offs=[sum(S[:i]) for i in range(q)];ends=sum((1<<o)|(1<<(o+s0-1)) for o,s0 in zip(offs,S));Amask=((1<<M)-1)<<s
    def words(z):return [tuple(bool(z>>(o+j)&1) for j in range(s0)) for o,s0 in zip(offs,S)]
    Pred={z for z in range(1<<n) if permitted(words(z),PAT[z>>s])}
    assert Pred==R,(tag,len(Pred),len(R))
    prod=0;miss=0
    for z in range(1<<s):
        rr=tuple(runs((z>>o)&((1<<s0)-1)) for o,s0 in zip(offs,S))
        if any(all(x<=y for x,y in zip(rr,a)) for a in D):assert z in R;prod+=1
        if z in R and not z&ends:assert rr in D;miss+=1
    mi=minimums(R,n,n);nets=[]
    for k in range(1,n+1):
        bs=B_sizes(S,D,k);b=sum(bs);H=sum(standard(c,s0)<<o for c,s0,o in zip(bs,S,offs));H|=ends|Amask
        assert all(z&H or z.bit_count()<k for z in R)
        assert b<=mi[k-1]<=H.bit_count()
        nets.append([k,b,H.bit_count(),mi[k-1],list(bs)])
    return dict(tag=tag,S=S,M=M,graph_certificate=graph_certificate(C,A,D),types=len(T),patterns=sum(len(x) for x in PAT),D=D,maxD=maxes(D),trace_count=len(R),nodes=P_to_str(P),products=prod,endpoint_miss=miss,det4=d4,det5=d5,nets=nets)
def P_to_str(P):return [[str(x) for x in a] for a in P]
def perturb(C,seed):
    rng=random.Random(seed)
    return [[[x+F(rng.randint(-99,99),10**7) for x in v] for v in D] for D in C]
def geom_certificate(C,signs):
    # common 2+2 tangent sphere.
    E=[];Y=[]
    for p,d,e,f,g in C:
        E.extend([p+[F(1)],d+[F(0)]])
        Y.extend([dot(p,p),2*dot(p,d)])
    x=[dot(inverse_rep(E,[F(int(i==j)) for j in range(4)]),Y) for i in range(4)]
    assert all(dot(E[i],x)==Y[i] for i in range(4))
    b=x[:3];lam=x[3];R2=dot(b,b)/4+lam;assert R2>0
    sec=[dot(c[1],c[1])+dot([2*p-z for p,z in zip(c[0],b)],c[2]) for c in C];assert all(v>0 for v in sec)
    osc=[]
    for i,c in enumerate(C):
        old,sg,O=oscfun(c[0],c[1:],[C[1-i][0]])
        assert sg>0 and old==int(signs[i]>0)
        osc.append(O)
    return dict(center=list(map(str,[v/2 for v in b])),radius2=str(R2),second=list(map(str,sec)),osculating=osc)
oscfun=osc


def sphere_pair(C,i,j):
    E=[];Y=[]
    for p,d,e,f,g in [C[i],C[j]]:
        E.extend([p+[F(1)],d+[F(0)]])
        Y.extend([dot(p,p),2*dot(p,d)])
    z=[dot(inverse_rep(E,[F(int(l==k)) for k in range(4)]),Y) for l in range(4)]
    assert all(dot(row,z)==y for row,y in zip(E,Y))
    assert dot(z[:3],z[:3])/4+z[3]>0
    return z
def all_spheres(C):
    S={}
    q=len(C)
    for i in range(q):
        p=C[i][0]
        old,sg,O=osc(p,C[i][1:],[C[k][0] for k in range(q) if k!=i])
        assert old==0
        beta=list(map(F,O['beta']))
        b=[2*x+y for x,y in zip(p,beta)]
        S[i,i]=b+[dot(p,p)-dot(b,p)]
    for i,j in combinations(range(q),2):S[i,j]=sphere_pair(C,i,j)
    return S
def power(B,p):return dot(p,p)-dot(B[:3],p)-B[3]
def makejet(q,eps):
    return [[[F(comb(j,k)*(t**(j-k)))*(eps if j==3 else 1) if j>=k else F(0) for j in range(1,4)] for k in range(5)] for t in range(1,q+1)]
def blocker_v(i,j,eps):
    t=F(i+1);u=F(j+1)
    r=t+u-F(1,3);s=t+u+F(1,3)
    A=(1+4*t*t)/(1+r*s);B=A*(t+(r+s)/2)
    return [F(0),A,eps*B]
def make(q,E,L):
    M=sorted(set(combinations(range(q),2))-E)
    for exp in range(1,9):
        eps=F(1,10**exp);C=makejet(q,eps);SS=all_spheres(C)
        checks=[]
        for i,j in M:
            p,d,e,f,g=C[i];v=blocker_v(i,j,eps)
            for h in range(q):
                B=SS[min(i,h),max(i,h)];be=[x-2*y for x,y in zip(B[:3],p)]
                v2=dot(d,d)-dot(be,v)
                checks.append((v2<0 if h==j else v2>0))
        if all(checks):break
    else:raise AssertionError('eps')
    A=[];deltas=[];V=[]
    for i,j in M:
        p,d,e,f,g=C[i];v=blocker_v(i,j,eps);V.append(v)
        for h in range(2,30):
            delta=F(1,10**h);a=[x+delta*y+delta**2*z for x,y,z in zip(p,d,v)]
            if all((power(B,a)<0 if key==(i,j) else power(B,a)>0) for key,B in SS.items()) and a not in A:break
        else:raise AssertionError('delta')
        A.append(a);deltas.append(delta)
    A0=A
    for i,c in enumerate(C):
        if i not in L:
            old,sg,O=osc(c[0],c[1:],[C[k][0] for k in range(q) if k!=i]+A)
            assert old==0 and sg==1
            beta=list(map(F,O['beta']));d,e,f,g=c[1:]
            c[4]=[v*(dot(e,e)+2*dot(d,f)+1)/dot(beta,beta) for v in beta]
    # Perturb the anchors alone; all fixed-base prefix rows independent by scaled Hermite.
    if not all(types(C,A).values()):
        found=False
        for h in range(8,25):
            for rep in range(5):
                rng=random.Random(91300+100*q+10*h+rep)
                Ap=[[x+F(rng.randint(-99,99),10**h) for x in a] for a in A0]
                if not all((power(B,a)<0 if key==ij else power(B,a)>0) for ij,a in zip(M,Ap) for key,B in SS.items()):continue
                if not all(types(C,Ap).values()):continue
                A=Ap;found=True;break
            if found:break
        assert found
    # Each anchor truly private relative to ALL pair and osculating sphere powers.
    P=[[str(power(B,a)) for key,B in sorted(SS.items())] for a in A]
    assert all((F(v)<0 if key==ij else F(v)>0) for ij,row in zip(M,P) for key,v in zip(sorted(SS),row))
    D={tuple([0]*q)}|{tuple(int(k==i) for k in range(q)) for i in range(q)}
    D|={tuple(int(k in ij) for k in range(q)) for ij in E}
    D|={tuple(2*int(k==i) for k in range(q)) for i in L}
    T=types(C,A);assert all(T.values())
    cert=graph_certificate(C,A,D)
    return C,A,dict(eps=str(eps),blocker_pairs=M,blocker_v=P_to_str(V),delta=list(map(str,deltas)),unperturbed_anchors=P_to_str(A0),sphere_keys=sorted(SS),spheres={str(k):list(map(str,b)) for k,b in SS.items()},private_powers=P,graph=cert,joint_types=len(T)),D,T
def pattern0(T,q):
    P=[]
    for (D,c,ids),sg in T.items():
        if D!=5:continue
        A=[];z=0
        for i,k in enumerate(c):
            J=list(c);J[i]-=1
            A.append(tuple((-1)**(z+j)*T[4,tuple(J),ids]*sg>0 for j in range(k)) if k else ())
            z+=k
        B=[(-1)**(z+i)*T[4,c,ids[:i]+ids[i+1:]]*sg>0 for i in range(len(ids))]
        if not any(B):
            assert all(all(x!=y for x,y in zip(a,a[1:])) for a in A)
            P.append(tuple(A))
    return tuple(sorted(set(P)))
def allB(S,D):
    n=sum(S);D=maxes(D);best=[None]*(n+2)
    for bs in product(*(range(s+1) for s in S)):
        u=max(sum(G(s,b,r) for s,b,r in zip(S,bs,a)) for a in D);k=u+1
        if best[k] is None or sum(bs)<sum(best[k]):best[k]=bs
    for k in range(2,len(best)):
        if best[k] is None or (best[k-1] is not None and sum(best[k-1])<sum(best[k])):best[k]=best[k-1]
    return best[1:n+1]
def verify_stock(id,q,E,L):
    C,A,cert,D,T=make(q,E,L);M=len(A)
    P0=pattern0(T,q);assert set(boxD([P0],q))==D
    S=[5]*q if q<=3 else [5,5]+[3]*(q-2)
    ss=sum(S);n=ss+M;offs=[sum(S[:i]) for i in range(q)]
    for h in [14,20,30]:
        P=[];labels=[]
        for i,m in enumerate(S):
            for j in range(1,m+1):
                P.append(evalcurve(C[i],F(j,10**(h+i)*(m+1))));labels.append((0,i))
        P+=A;labels.extend((1,j) for j in range(M))
        exact=True;Dcount=[]
        for K0 in (4,5):
            count=0
            for I in combinations(range(n),K0):
                cnt=tuple(sum(labels[i]==(0,j) for i in I) for j in range(q));ids=tuple(labels[i][1] for i in I if labels[i][0])
                actual=matdet([anchorrow(P[i],K0==5) for i in I])
                if actual!=T[K0,cnt,ids]:exact=False;break
                count+=1
            Dcount.append(count)
            if not exact:break
        if exact:break
    assert exact
    R,d4,d5=all_traces(P);assert Dcount==[d4,d5]
    Raf={z for z in R if z>>ss==0}
    def words(z):return [tuple(bool(z>>(o+j)&1) for j in range(m)) for o,m in zip(offs,S)]
    assert all(permitted(words(z),P0) for z in Raf)
    # Reverse check independent on all small anchorfree masks.
    if ss<=15:assert Raf=={z for z in range(1<<ss) if permitted(words(z),P0)}
    m1=[[0]+[interval(a,b)<<o for a in range(m) for b in range(a,m)] for o,m in zip(offs,S)]
    prod={0}
    for B in m1:prod.update(B)
    for i,j in E:prod.update(x|y for x in m1[i] for y in m1[j])
    for i in L:prod.update(x<<offs[i] for x in allowed(S[i]))
    assert prod<=Raf
    ends=sum((1<<o)|(1<<(o+m-1)) for o,m in zip(offs,S));miss=0
    for z in Raf:
        if z&ends:continue
        r=tuple(runs((z>>o)&((1<<m)-1)) for o,m in zip(offs,S));assert r in D;miss+=1
    # Direct D recognition via 010 and 01010 masks in actual trace set when enough samples.
    for i,j in combinations(range(q),2):
        target=(2<<offs[i])|(2<<offs[j]);assert (target in Raf)==((i,j) in E)
    for i,m in enumerate(S):
        if m>=5:assert ((10<<offs[i]) in Raf)==(i in L)
    mi=minimums(R,n,n);net=[]
    for k,bs in enumerate(allB(S,D),1):
        H=sum(standard(c,m)<<o for c,m,o in zip(bs,S,offs))|ends|(((1<<M)-1)<<ss)
        assert all(z&H or z.bit_count()<k for z in R)
        if mi is not None:assert sum(bs)<=mi[k-1]<=H.bit_count()
        net.append([k,sum(bs),H.bit_count(),None if mi is None else mi[k-1]])
    return dict(id=id,q=q,M=M,S=S,edges=sorted(E),loops=sorted(L),cert=cert,jets=[P_to_str(c) for c in C],anchors=P_to_str(A),nodes=P_to_str(P),node_scale_exp=h,det4=d4,det5=d5,types=len(T),patterns0=len(P0),traces=len(R),anchorfree=len(Raf),products=len(prod),endpoint_miss=miss,net=net)
CASES=[]
for m in range(8):
    E={e for i,e in enumerate(combinations(range(3),2)) if m>>i&1};l=(m*3+1)%8
    L={i for i in range(3) if l>>i&1}
    CASES.append((3,E,L))
CASES.extend([(4,set(),{0,1}),(4,{(0,1),(1,2),(2,3),(0,3)},{1}),(4,{(0,1),(2,3)},{0}), (5,{(0,1),(1,2),(2,3),(3,4),(0,4)},{0}), (5,{(i,j) for i in [0,1] for j in [2,3,4]},{1,3}), (5,{(0,2),(0,4),(1,2),(1,3),(2,3),(2,4),(3,4)},{0,2,4}), (6,{(i,j) for i,j in combinations(range(6),2) if (i+j)%3!=0},{0,1,3})])
import gzip,base64,hashlib
R=[]
idx=int(sys.argv[1]) if len(sys.argv)>1 else None
for id,(q,E,L) in enumerate(CASES):
    if idx is not None and idx!=id:continue
    z=verify_stock(id,q,E,L)
    print('PASS',id,q,z['M'],z['det4'],z['det5'],z['traces'],z['anchorfree'],z['products'],flush=True,file=sys.stderr)
    x=(json.dumps([z],sort_keys=True,separators=(',',':'))+'\n').encode()
    R.append(dict(id=id,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),summary={k:v for k,v in z.items() if k not in ['jets','anchors','nodes','cert','net']}))
print(json.dumps(R,sort_keys=True,separators=(',',':')))
