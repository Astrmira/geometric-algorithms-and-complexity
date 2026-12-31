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
def make_lex(m,sigma):
    N=2*m;C=6*(N+1)**3;H=(N+1)**2;R=1024*C+1
    t=[0]*N
    for r,i in enumerate(sigma):t[2*i]=2*r+1;t[2*i+1]=2*r+2
    P=[(F(v),F(v*v),F(H*R**z)) for z,v in enumerate(t)]
    out=[]
    for i in range(m):
        a,b=P[2*i:2*i+2];p=mul(F(1,2),add(a,b));d=sub(b,a)
        out.append(dict(X=p[2],Y=p[:2],V=(d[0]/d[2],d[1]/d[2]),u=(d[1]/d[0],F(-1)),path=(i,)))
    return out
def data(stock):
    m=len(stock);C={};w={};orders={};neg=0
    for i,a in enumerate(stock):
        for j,b in enumerate(stock):
            if i==j:continue
            g=b['X']-a['X'];assert g
            C[i,j]=mul(1/(g*g),sub(sub(b['Y'],a['Y']),mul(g,a['V'])))
            assert dot(a['u'],C[i,j])<0;neg+=1
    out=0;ori4=0
    for i,j in combinations(range(m),2):
        a,b=C[i,j];c,d=C[j,i];z=a*d-b*c;assert z
        w[i,j]=w[j,i]=((d-b)/z,(a-c)/z)
        for r,s in [(i,j),(j,i)]:
            assert dot(w[i,j],C[r,s])==1
            for l in range(m):
                if l in (i,j):continue
                assert dot(w[i,j],C[r,l])<1;out+=1
        A=stock[i];B=stock[j]
        rows=[[F(1),*A['Y'],A['X']],[F(0),*A['V'],F(1)],
              [F(1),*B['Y'],B['X']],[F(0),*B['V'],F(1)]]
        assert detfrac(rows)>0;ori4+=1
    for i in range(m):
        PP={j:C[i,j] for j in range(m) if j!=i};PP[i]=(F(0),F(0))
        orders[i]=hull(PP)
    return C,w,orders,dict(macros=m,pair_systems=m*(m-1)//2,paired_ref_outsiders=out,recession_checks=neg,positive_orientations=ori4)
def step(parent,locals):
    m=len(parent);C,w,oldorders,oldstats=data(parent)
    localdata=[data(L) for L in locals]
    maps=[];zs=[];cone_checks=0
    for i,(P,L,(Cl,wl,ol,st)) in enumerate(zip(parent,locals,localdata)):
        u=P['u'];t=(-u[1],u[0])
        vs=list(wl.values())+[q['u'] for q in L]
        assert all(v[1]<0 for v in vs)
        delta=F(1)
        for v in vs:
            for j in range(m):
                if i==j:continue
                a=-v[1]*dot(u,C[i,j]);b=v[0]*dot(t,C[i,j]);assert a<0
                delta=min(delta,-a/(2*(abs(b)+1)))
        M=((delta*t[0],-u[0]),(delta*t[1],-u[1]));A=invtranspose(M)
        for v in vs:
            for j in range(m):
                if i!=j:assert dot(mv(M,v),C[i,j])<0;cone_checks+=1
        maps.append((M,A))
        MaxC=[mv(A,c) for c in Cl.values()]
        zet=F(1)
        for j in range(m):
            if j==i:continue
            for q in MaxC:zet=min(zet,1/(4*(abs(dot(w[i,j],q))+1)))
        g=min(-dot(u,C[i,j]) for j in range(m) if i!=j)
        for q in MaxC:zet=min(zet,g/(4*(abs(dot(u,q))+1)))
        for j,k in combinations([l for l in range(m) if l!=i],2):
            base=ori((0,0),C[i,j],C[i,k]);assert base
            for q in MaxC:
                z=ori(q,C[i,j],C[i,k])-base
                zet=min(zet,abs(base)/(2*(abs(z)+1)))
        zs.append(zet)
    eps=F(1,2**64)
    for attempt in range(128):
        out=[];org=[]
        for i,(P,L,(M,A),zeta) in enumerate(zip(parent,locals,maps,zs)):
            for r,q in enumerate(L):
                X=P['X']+eps*q['X']
                Y=add(add(P['Y'],mul(eps*q['X'],P['V'])),mul(eps*eps*zeta,mv(A,q['Y'])))
                V=add(P['V'],mul(eps*zeta,mv(A,q['V'])))
                U=mv(M,q['u']);out.append(dict(X=X,Y=Y,V=V,u=U,path=P['path']+(r,)));org.append((i,r))
        try:
            Cn,wn,on,stats=data(out)
            axial_orders=[]
            for i,L in enumerate(locals):axial_orders.append(tuple(sorted(range(len(L)),key=lambda r:L[r]['X'])))
            own_checks=ext_checks=within=0
            idx={(i,r):j for j,(i,r) in enumerate(org)}
            for i,L in enumerate(locals):
                M,A=maps[i];zeta=zs[i];Cl,wl,ol,st=localdata[i]
                for r,s in combinations(range(len(L)),2):
                    a,b=idx[i,r],idx[i,s]
                    assert Cn[a,b]==mul(zeta,mv(A,Cl[r,s]))
                    assert wn[a,b]==mul(1/zeta,mv(M,wl[r,s]))
                    within+=1
            for a,(i,r) in enumerate(org):
                seq=on[a];cy=seq
                bead=[org[b][0] for b in cy]
                B=[z for k,z in enumerate(bead) if z!=bead[k-1]]
                assert len(B)==m and canon(B)==canon(oldorders[i])
                for j in range(m):
                    subord=[org[b][1] for b in cy if org[b][0]==j]
                    if j==i:
                        assert canon(subord)==canon(localdata[i][2][r]);own_checks+=1
                    else:
                        # linearize at first child after a different parent
                        pos=next(k for k,x in enumerate(bead) if x==j and bead[k-1]!=j)
                        q=cy[pos:]+cy[:pos];S=tuple(org[b][1] for b in q[:len(locals[j])])
                        assert S==axial_orders[j],(a,i,j,S,axial_orders[j]);ext_checks+=1
            # Every path-prefix subtree is consecutive in every augmented link.
            paths=[q['path'] for q in out];P=set()
            for path in paths:
                for l in range(1,len(path)+1):P.add(path[:l])
            tc=0
            for a,cy in on.items():
                for prefix in P:
                    B=[paths[b][:len(prefix)]==prefix for b in cy]
                    assert sum(v and not B[i-1] for i,v in enumerate(B))<=1;tc+=1
            break
        except AssertionError as exc:
            if attempt%16==15:print("retry",attempt,str(exc)[:100],flush=True)
            eps/=2**32
    else:raise AssertionError('no common epsilon')
    mx=max(v.numerator.bit_length()+v.denominator.bit_length() for q in out for v in [q['X'],*q['Y'],*q['V']])
    print(json.dumps(dict(kind='substitution',parent_macros=m,child_sizes=list(map(len,locals)),children=len(out),
        epsilon_exponent=eps.denominator.bit_length()-1,cone_mapped_vector_checks=cone_checks,
        within_parent_exact_systems=within,own_contiguous_orders=own_checks,external_axial_orders=ext_checks,
        subtree_block_checks=tc,max_combined_rational_bits=mx,**stats),sort_keys=True),flush=True)
    return out,(Cn,wn,on)
def refine(m,sigma,stockdata):
    p,d,V,ws=stockdata;k=3;N=m*k;Bs=[]
    for i in range(m):
        w=ws[i,(i+1)%m];norm=dot(w,w);assert norm>0
        r=F(2)
        while any(dot(tuple(-r*v/norm for v in w),ws[i,j])==-1 for j in range(m) if i!=j):r+=1
        Bs.append([(F(0),F(0)),tuple(-r*v/norm for v in w),(F(0),F(0))])
    def pairlist(i,j):
        w=ws[i,j];v=dot(w,Bs[i][1]);assert v!=-1
        return [(0,2)] if v< -1 else [(0,1),(1,2)]
    target=set();nonadj=0
    for i,j in combinations(range(m),2):
        A=pairlist(i,j);B=pairlist(j,i);nonadj+=((0,2) in A)+((0,2) in B)
        for a in A:
            for b in B:target.add(tuple([i*k+z for z in a]+[j*k+z for z in b]))
    for e in range(128,8193,128):
        lam=F(1,2**e);rows=[]
        for i in range(m):
            y,z,x=p[i];v,w=V[i]
            for a,(B,D) in enumerate(Bs[i],1):
                X=x+lam*a;Y=y+lam*a*v+lam*lam*B;Z=z+lam*a*w+lam*lam*D
                rows.append(homogenize((lam*lam*Y,lam*lam*Z,X)))
        ok=True
        for I in target:
            W=cf([rows[z] for z in I])
            if not W[4] or any(dot(W,row)*W[4]<=0 for z,row in enumerate(rows) if z not in I):
                ok=False;break
        if not ok:continue
        inv,stats=full_inventory(rows)
        actual={I for I in inv if len({z//k for z in I})==2 and all(sum(q//k==i for q in I)==2 for i in {z//k for z in I})}
        if actual==target:break
    else:raise AssertionError('refinement scale')
    print(json.dumps(dict(kind='actual_refinement',macros=m,vertices=N,lambda_exponent=e,
        all_facets=len(inv),target_and_actual_two_plus_two=len(target),nonadjacent_endpoint_requests=nonadj,
        two_plus_two_strict_outsider_checks=len(target)*(N-4),**stats),sort_keys=True),flush=True)

P=make_lex(3,[2,1,0]);L=[make_lex(3,s) for s in ([1,0,2],[2,1,0],[0,2,1])]
Q,(CQ,WQ,OQ)=step(P,L)
p=[(*q['Y'],q['X']) for q in Q];V=[q['V'] for q in Q];d=[(*q['V'],F(1)) for q in Q]
refine(len(Q),list(range(len(Q))), (p,d,V,WQ))
# one further layer of independently permuted tangent stocks
R=Random(2017);L=[]
for q in Q:
    s=[0,1,2];R.shuffle(s);L.append(make_lex(3,s))
S,Sdata=step(Q,L)
# A root with varied link orders and heterogeneous child sizes.
P=make_lex(5,[4,3,2,1,0]);L=[]
for n in [3,4,3,5,3]:
    s=list(range(n));R.shuffle(s);L.append(make_lex(n,s))
T,Tdata=step(P,L)
