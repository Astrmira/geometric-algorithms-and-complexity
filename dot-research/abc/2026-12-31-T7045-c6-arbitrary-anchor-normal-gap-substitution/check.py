from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
import json

def det(A):
    A=[list(map(int,r)) for r in A]; n=len(A); sign=1; old=1
    for k in range(n-1):
        if not A[k][k]:
            q=next((q for q in range(k+1,n) if A[q][k]),None)
            if q is None:return 0
            A[k],A[q]=A[q],A[k];sign=-sign
        v=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*v-A[i][k]*A[k][j]
                assert z%old==0
                A[i][j]=z//old
            A[i][k]=0
        old=v
    return sign*A[-1][-1]
def cf(rows):
    out=[(-1)**j*det([r[:j]+r[j+1:] for r in rows]) for j in range(5)]
    g=0
    for x in out:g=gcd(g,x)
    return [x//max(1,g) for x in out]
def homogenize(P):
    D=lcm(*(x.denominator for x in P))
    nums=[int(x*D) for x in P]
    r=[D*D]+[D*x for x in nums]+[sum(x*x for x in nums)]
    g=0
    for x in r:g=gcd(g,x)
    return [x//g for x in r]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def detfrac(rows):
    # clear every row separately; positive factors
    z=[]
    for r in rows:
        D=lcm(*(F(x).denominator for x in r))
        z.append([int(F(x)*D) for x in r])
    return det(z)
def primitive(v):
    g=0
    for x in v:g=gcd(g,x)
    return [x//max(1,g) for x in v]
def full_inventory(rows):
    N=len(rows); start=None; start_tests=0
    for I in combinations(range(N),4):
        start_tests+=1
        c=cf([rows[z] for z in I])
        if not any(c):continue
        sg=0;ok=True
        for z in range(N):
            if z in I:continue
            v=dot(c,rows[z])
            if not v:ok=False;break
            ss=1 if v>0 else -1
            if sg and ss!=sg:ok=False;break
            sg=ss
        if ok and sg:
            start=I;L=[sg*x for x in c];break
    assert start is not None
    Fs={start:L}; queue=[start]; R={};pivots=0;ratios=0;outside=0
    def reg(I):
        for J in combinations(I,3):R.setdefault(J,set()).add(I)
    reg(start)
    for I in queue:
        L=Fs[I]
        for J in combinations(I,3):
            if len(R[J])==2:continue
            assert len(R[J])==1
            old=next(z for z in I if z not in J)
            for j in range(5):
                e=[0]*5;e[j]=1
                G=cf([rows[z] for z in J]+[e])
                v=dot(G,rows[old])
                if v:
                    if v<0:G=[-x for x in G]
                    break
            else:raise AssertionError('ridge rank')
            o=next(z for z in range(N) if z not in I)
            lo=dot(L,rows[o]);go=dot(G,rows[o])
            assert lo>0
            G=primitive([lo*x-(go+abs(go)+1)*y for x,y in zip(G,L)])
            assert dot(G,rows[old])>0 and dot(G,rows[o])<0
            assert all(dot(G,rows[z])==0 for z in J)
            zbest=None;num=0;den=1;ties=0
            for z in range(N):
                if z in I:continue
                gg=dot(G,rows[z])
                if gg>=0:continue
                ll=dot(L,rows[z]);assert ll>0;ratios+=1
                if zbest is None or ll*den<num*(-gg):
                    zbest=z;num=ll;den=-gg;ties=1
                elif ll*den==num*(-gg):ties+=1
            assert zbest is not None and ties==1, ('nonsimplicial adjacent facet',ties)
            I2=tuple(sorted(J+(zbest,)))
            L2=primitive([den*x+num*y for x,y in zip(L,G)])
            assert I2 not in Fs # it would have registered this ridge already
            assert all(dot(L2,rows[z])==0 if z in I2 else dot(L2,rows[z])>0 for z in range(N))
            Fs[I2]=L2;queue.append(I2);reg(I2);pivots+=1
    assert all(len(v)==2 for v in R.values())
    for I,L in Fs.items():
        assert all(dot(L,rows[z])==0 if z in I else dot(L,rows[z])>0 for z in range(N))
        outside+=N-4
    return Fs,dict(start_search_tests=start_tests,facet_pivots=pivots,strict_outsider_checks=outside,
                   pivot_ratio_comparisons=ratios,closed_ridges=len(R))

from random import Random

from random import Random
def sg(x):return (x>0)-(x<0)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def mv(M,v):return tuple(dot(row,v) for row in M)
def invtranspose(M):
    (a,b),(c,d)=M;D=a*d-b*c;assert D>0
    return ((d/D,-c/D),(-b/D,a/D))
def ori(a,b,c):return cross(sub(b,a),sub(c,a))
def canon(S):
    j=S.index(min(S));return tuple(S[j:]+S[:j])
def hull(P):
    ss=sorted(P,key=lambda i:P[i]);lo=[];hi=[]
    assert len(set(P.values()))==len(P)
    for i in ss:
        while len(lo)>1 and ori(P[lo[-2]],P[lo[-1]],P[i])<=0:lo.pop()
        lo.append(i)
    for i in ss[::-1]:
        while len(hi)>1 and ori(P[hi[-2]],P[hi[-1]],P[i])<=0:hi.pop()
        hi.append(i)
    S=lo[:-1]+hi[:-1];assert len(S)==len(P)
    return S

def ws(a,b,s=F(1),t=F(1)):
    den=cross(a,b);assert den
    return ((s*b[1]-t*a[1])/den,(t*a[0]-s*b[0])/den)
def data(stock):
    m=len(stock);C={};W={};orders={};checks=0
    for i,p in enumerate(stock):
        for j,q in enumerate(stock):
            if i==j:continue
            d=q['X']-p['X'];assert d
            C[i,j]=mul(1/(d*d),sub(sub(q['Y'],p['Y']),mul(d,p['V'])))
    for i,j in combinations(range(m),2):
        w=ws(C[i,j],C[j,i]);W[i,j]=W[j,i]=w
        for p,q in [(i,j),(j,i)]:
            assert dot(w,C[p,q])==1
            for l in range(m):
                if l in (p,q):continue
                assert dot(w,C[p,l])<1;checks+=1
    for i in range(m):
        orders[i]=hull({j:C[i,j] for j in range(m) if j!=i})
    return C,W,orders,checks
def metric_check(P,C):
    m=len(P)
    def L(i,j):
        pi,pj=P[i],P[j];d=pj['X']-pi['X'];dy=sub(pj['Y'],pi['Y'])
        return 2*dot(pi['Y'],C[i,j])+dot(dy,dy)/(d*d)
    for exponent in range(16,32769,32):
        scale=F(1,2**exponent);eta=scale*scale;ct=0;good=True
        for i,j in combinations(range(m),2):
            w=ws(C[i,j],C[j,i],1+eta*L(i,j),1+eta*L(j,i))
            a=P[i];ell=2*a['X']+2*eta*dot(a['Y'],a['V'])-dot(w,a['V'])
            c=a['X']**2+eta*dot(a['Y'],a['Y'])-dot(w,a['Y'])-ell*a['X']
            r2=c+ell**2/4+dot(w,w)/(4*eta)
            if r2<=0:good=False;break
            for l,p in enumerate(P):
                raw=p['X']**2+eta*dot(p['Y'],p['Y'])-dot(w,p['Y'])-ell*p['X']-c
                if l in (i,j):
                    assert raw==0
                    assert 2*p['X']+2*eta*dot(p['Y'],p['V'])-dot(w,p['V'])-ell==0
                elif raw<=0:good=False;break
                ct+=1
            if not good:break
        if good:return exponent,ct,m*(m-1)//2
    raise AssertionError('metric threshold')
def choose_CE(W,N):
    out=[]
    for j,w in enumerate(W):
        n=N[j];n=mul(1/dot(n,w),n);assert dot(n,w)==1
        assert all(dot(n,u)<1 for l,u in enumerate(W) if l!=j)
        per=(-w[1],w[0]);delta=F(1)
        for l,u in enumerate(W):
            if l!=j:delta=min(delta,(1-dot(n,u))/(2*(abs(dot(per,u))+1)))
        a=add(n,mul(delta,per));b=sub(n,mul(delta,per))
        assert cross(a,b) and dot(a,w)==1 and dot(b,w)==1
        assert all(dot(a,u)<1 and dot(b,u)<1 for l,u in enumerate(W) if l!=j)
        out.append((a,b))
    return out
def make_anchor(W,N,name,do_metric=True):
    CE=choose_CE(W,N);R=F(2)
    for a in range(80):
        P=[dict(X=F(0),Y=(F(0),F(0)),V=(F(0),F(0)),path=(0,))]
        for j,(C,E) in enumerate(CE,1):
            X=R**j;P.append(dict(X=X,Y=mul(X*X,C),V=mul(X,add(C,E)),path=(j,)))
        try:
            C,A,O,ct=data(P)
            if not do_metric:assert all(w[0]>0 for w in A.values())
            break
        except AssertionError:R*=R
    else:raise AssertionError('R')
    assert all(A[0,j]==w for j,w in enumerate(W,1))
    if do_metric:
        exp,mc,rad=metric_check(P,C)
        print(json.dumps(dict(kind='anchor',name=name,macros=len(P),anchor_exact=len(W),R_bits=R.numerator.bit_length(),
                  scalar_outsiders=ct,metric_scale_exponent=exp,metric_values=mc,metric_positive_radii=rad,
                  normal_polygon_vertices=sum(map(len,O.values()))),sort_keys=True),flush=True)
    return P,(C,A,O,ct)
def quartic(k):
    b=[F(1),F(2)]
    while len(b)<k:b.append(100*b[-1]**3)
    pairs=[(a,h) for h in range(1,k) for a in range(h)]
    W=[(2*(b[a]+b[h]),2*(b[a]+b[h])*b[a]*b[h]) for a,h in pairs]
    slope=lambda a,b:(b[1]-a[1])/(b[0]-a[0])
    seq=[(F(0),F(0))]+W;s=[slope(a,c) for a,c in zip(seq,seq[1:])]
    assert all(a<c for a,c in zip(s,s[1:]))
    N=[((s[j]+s[j+1])/2,F(-1)) if j<len(s)-1 else (s[-1]+1,F(-1)) for j in range(len(W))]
    return b,pairs,W,N
def local_selector(ax,B,w):
    k=len(ax);res=[]
    hs=[x*x-dot(w,b) for x,b in zip(ax,B)]
    for a,b in combinations(range(k),2):
        v=[hs[j]-(hs[a]+(hs[b]-hs[a])*(ax[j]-ax[a])/(ax[b]-ax[a])) for j in range(k) if j not in (a,b)]
        if all(x>=0 for x in v):
            assert all(x>0 for x in v);res.append((a,b))
    return res
def refine(P,CW,AX=None,BS=None,name=''):
    W=CW[1];m=len(P)
    if AX is None:
        AX=[[F(0),F(1),F(2)] for p in P];BS=[]
        for i in range(m):
            w=W[i,(i+1)%m];r=F(2)
            while any(dot(mul(-r/dot(w,w),w),W[i,j])==-1 for j in range(m) if i!=j):r+=1
            BS.append([(F(0),F(0)),mul(-r/dot(w,w),w),(F(0),F(0))])
    inds=[];g=[];z=0
    for i,L in enumerate(AX):
        inds.append(list(range(z,z+len(L))));g.extend([i]*len(L));z+=len(L)
    N=z;T=set();nonadj=0
    for i,j in combinations(range(m),2):
        A=local_selector(AX[i],BS[i],W[i,j]);B=local_selector(AX[j],BS[j],W[i,j]);assert A and B
        nonadj+=sum(abs(a-b)>1 for a,b in A+B)
        for a in A:
            for b in B:T.add(tuple(inds[i][x] for x in a)+tuple(inds[j][x] for x in b))
    for e in range(128,32769,128):
        lam=F(1,2**e);rows=[]
        for i,p in enumerate(P):
            for b,B in zip(AX[i],BS[i]):
                x=p['X']+lam*b;y=add(add(p['Y'],mul(lam*b,p['V'])),mul(lam*lam,B))
                rows.append(homogenize((lam*lam*y[0],lam*lam*y[1],x)))
        good=True
        for I in T:
            q=cf([rows[z] for z in I])
            if not q[4] or any(dot(q,row)*q[4]<=0 for z,row in enumerate(rows) if z not in I):
                good=False;break
        if not good:continue
        try:
            inv,st=full_inventory(rows)
            actual={I for I in inv if len({g[z] for z in I})==2 and all(sum(g[q]==i for q in I)==2 for i in {g[z] for z in I})}
            if actual==T:break
        except AssertionError:continue
    else:raise AssertionError('fine scale')
    print(json.dumps(dict(kind='physical_refine',name=name,macros=m,vertices=N,lambda_exponent=e,
          facets=len(inv),predicted_actual_22=len(T),nonadjacent_endpoint_requests=nonadj,predicted_22_outsiders=len(T)*(N-4),**st),sort_keys=True),flush=True)
def gap(P,dataP,i,a,b):
    C,W,O,_=dataP;cy=O[i];assert cy[(cy.index(a)+1)%len(cy)]==b
    u=C[i,a];v=C[i,b];d=sub(v,u);n=(d[1],-d[0]);S=dot(n,u)
    if S<=0:return None
    assert dot(n,v)==S and all(dot(n,C[i,l])<S for l in cy if l not in (a,b))
    mid=mul(F(1,2),add(u,v));s=F(1)
    for j in cy:s=min(s,(1-dot(W[i,j],mid))/(2*(abs(dot(W[i,j],n))+1)))
    for _ in range(100):
        c0=add(mid,mul(s,n));pp={j:C[i,j] for j in cy};pp[-1]=c0
        try:
            order=hull(pp)
            assert all(ori(pp[r],pp[t],pp[z]) for r,t,z in combinations(order,3))
            assert order[(order.index(a)+1)%len(order)]==-1 and order[(order.index(-1)+1)%len(order)]==b
            assert dot(n,c0)>S
            assert all(dot(W[i,j],c0)<1 for j in cy)
            w0=mul(1/dot(n,c0),n);assert all(dot(w0,C[i,j])<1 for j in cy)
            return c0,w0,order
        except AssertionError:s/=2
    raise AssertionError('gap')
def make_local(k,seed):
    # W supports all in narrow open -y halfplane; no recession assumed by gap implementation.
    x=[F(j+1) for j in range(k-1)];W=[(t,-1-t*t) for t in x]
    N=[(2*t,F(1)) for t in x]
    # this normal exposes concave graph and may have negative maximum for t=1 (t²-1);
    # choose instead lower parabola with positive y, map sign after anchor.
    W=[(t,t*t) for t in x];N=[(2*t,F(-1)) for t in x]
    R=Random(seed);ind=list(range(k-1));R.shuffle(ind);W=[W[i] for i in ind];N=[N[i] for i in ind]
    L,Ldata=make_anchor(W,N,'local',False)
    assert all(w[0]>0 for w in Ldata[1].values())
    return L,Ldata
def transform_local(L,LD,c0,w0,Cp,Wp):
    C,W,_,_=LD
    def invt(A):
        (a,b),(c,d)=A;z=a*d-b*c;assert z
        return ((d/z,-c/z),(-b/z,a/z))
    aux=(-w0[1],w0[0]);delta=F(1)
    def cone(v):return add(mul(v[0],w0),mul(delta*v[1],aux))
    for _ in range(256):
        v=[cone(w) for w in W.values()]
        if all(dot(c0,x)>0 and all(dot(mul(1/dot(c0,x),x),c)<1 for c in Cp) for x in v):
            # strict margin on normalized ray
            break
        delta/=2
    else:raise AssertionError('cone')
    for exponent in range(0,32769,16):
        T=F(2**exponent);M=((T*w0[0],T*delta*aux[0]),(T*w0[1],T*delta*aux[1]));A=invt(M)
        LC={p:add(c0,mv(A,c)) for p,c in C.items()};LW={p:mul(1/(1+dot(c0,mv(M,w))),mv(M,w)) for p,w in W.items()}
        if not all(dot(w,c)<1 for w in LW.values() for c in Cp):continue
        if not all(dot(w,c)<1 for w in Wp for c in LC.values()):continue
        Y=[]
        for p in L:
            x=p['X'];Y.append(dict(X=x,Y=add(mul(x*x,c0),mv(A,p['Y'])),
              V=add(mul(2*x,c0),mv(A,p['V'])),path=p['path']))
        # local stock k=2 has only one external directed normal, so data hull helper needs >=3; direct formula checks below
        for i,j in combinations(range(len(Y)),2):
            assert ws(LC[i,j],LC[j,i])==LW[i,j]
            for s,t in [(i,j),(j,i)]:
                assert dot(LW[i,j],LC[s,t])==1
                for l in range(len(Y)):
                    if l not in (s,t):assert dot(LW[i,j],LC[s,l])<1
        return Y,LC,LW,exponent,delta.denominator.bit_length()
    raise AssertionError('local T')
def substep(P,PD,choices,name):
    C,W,O,_=PD;m=len(P);Y={};exact={};gaporders={};exps=[];checks=0
    for i,(a,b,k,seed) in choices.items():
        got=gap(P,PD,i,a,b);assert got is not None
        c0,w0,go=got;gaporders[i]=go
        L,LD=make_local(k,seed)
        Cp=[C[i,j] for j in range(m) if j!=i];Wp=[W[i,j] for j in range(m) if j!=i]
        r,LC,LW,e,d=transform_local(L,LD,c0,w0,Cp,Wp);Y[i]=r;exact[i]=(LC,LW);exps.append((e,d))
        checks+=len(Cp)*len(LW)+len(Wp)*len(LC)
    for i in range(m):
        if i not in Y:Y[i]=[dict(X=F(0),Y=(F(0),F(0)),V=(F(0),F(0)))]
    for e in range(64,32769,32):
        eps=F(1,2**e);Q=[];org=[]
        for i,p in enumerate(P):
            for r,L in enumerate(Y[i]):
                x=L['X'];Q.append(dict(X=p['X']+eps*x,Y=add(add(p['Y'],mul(eps*x,p['V'])),mul(eps*eps,L['Y'])),V=add(p['V'],mul(eps,L['V'])),path=p['path']+(r,)))
                org.append((i,r))
        try:QD=data(Q);cn,wn,on,ct=QD
        except AssertionError:continue
        good=True;blockchecks=0
        for s,(i,r) in enumerate(org):
            cy=on[s];B=[-1 if org[t][0]==i else org[t][0] for t in cy]
            block=[z for k,z in enumerate(B) if z!=B[k-1]]
            old=gaporders[i] if i in choices else O[i]
            if len(block)!=len(old) or canon(block)!=canon(old):good=False;break
            blockchecks+=len(old)
        if not good:continue
        for i,(LC,LW) in exact.items():
            ix={r:s for s,(j,r) in enumerate(org) if j==i}
            for a,b in combinations(ix,2):
                assert cn[ix[a],ix[b]]==LC[a,b] and wn[ix[a],ix[b]]==LW[a,b]
        break
    else:raise AssertionError('eps')
    print(json.dumps(dict(kind='gap_substitution',name=name,parents=m,new_macros=len(Q),replaced=len(choices),
         local_transform_scales=exps,epsilon_exponent=e,strict_pocket_checks=checks,scalar_outsiders=ct,
         cyclic_block_checks=blockchecks),sort_keys=True),flush=True)
    return Q,QD
# arbitrary rational circle normals surrounding zero, shuffled in insertion order
W=[(F(1),F(0)),(F(0),F(1)),(F(-1),F(0)),(F(0),F(-1)),(F(3,5),F(4,5)),(F(-3,5),F(-4,5))]
R=Random(1801);R.shuffle(W);P,PD=make_anchor(W,W,'whole_circle')
# Independent random convex arc.
u=[F(x) for x in (1,2,5,9,10,14,21)];W2=[(t,t*t) for t in u];N2=[(2*t,F(-1)) for t in u];idx=list(range(len(u)));R.shuffle(idx)
A,AD=make_anchor([W2[i] for i in idx],[N2[i] for i in idx],'mixed_arc')
# exact all pair quartic bank; shuffle insertion unrelated to convex order
b,pairs,W3,N3=quartic(4);idx=list(range(len(W3)));R.shuffle(idx);W3=[W3[i] for i in idx];N3=[N3[i] for i in idx];pairs=[pairs[i] for i in idx]
B,BD=make_anchor(W3,N3,'quartic_every_pair')
ax=[x*x for x in b];bb=[(x**3,x) for x in b]
assert all(I in local_selector(ax,bb,w) for w,I in zip(W3,pairs))
AX=[ax]+[[F(0),F(1),F(2)] for _ in W3];BS=[bb]
for i in range(1,len(B)):
    w=BD[1][i,0];r=F(2)
    while any(dot(mul(-r/dot(w,w),w),BD[1][i,j])==-1 for j in range(len(B)) if i!=j):r+=1
    BS.append([(F(0),F(0)),mul(-r/dot(w,w),w),(F(0),F(0))])
refine(B,BD,AX,BS,'quartic_every_pair')
# Replace anchor and one external partner by two 3-child banks.
def positive_choices(P,D,i):
    O=D[2][i]
    return [(a,b) for a,b in zip(O,O[1:]+O[:1]) if gap(P,D,i,a,b) is not None]
# choose an external j with a positive gap
a1,b1=positive_choices(P,PD,0)[0]
j=next(j for j in range(1,len(P)) if positive_choices(P,PD,j))
a2,b2=positive_choices(P,PD,j)[0]
Q,QD=substep(P,PD,{0:(a1,b1,3,31),j:(a2,b2,3,57)},'first_pockets')
# choose source descendant of anchor and true positive gap within external j ancestry block
found=None
for i,p in enumerate(Q):
    if p['path'][0]!=0:continue
    cy=QD[2][i];labels=[Q[l]['path'][0] for l in cy]
    assert sum(x==j and labels[k-1]!=j for k,x in enumerate(labels))==1
    for a,b in zip(cy,cy[1:]+cy[:1]):
        if Q[a]['path'][0]==Q[b]['path'][0]==j and gap(Q,QD,i,a,b) is not None:
            found=(i,a,b);break
    if found:break
assert found is not None
i,a,b=found
S,SD=substep(Q,QD,{i:(a,b,3,72)},'ancestor_splitting_pocket')
for s,p in enumerate(S):
    if p['path'][:-1]==Q[i]['path']:
        cy=SD[2][s];labels=[S[l]['path'][0] for l in cy]
        assert sum(x==j and labels[k-1]!=j for k,x in enumerate(labels))==2
print(json.dumps(dict(kind='actual_ancestor_split',source_ancestry=0,split_ancestry=j,source_children=3,
        old_ancestry_blocks=1,new_ancestry_blocks=2),sort_keys=True),flush=True)
refine(S,SD,name='ancestor_split')
