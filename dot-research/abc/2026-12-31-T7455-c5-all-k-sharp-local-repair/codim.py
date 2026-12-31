"""Arbitrary-dimensional codimension-two repair chords and exact common-center replay."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,collections,json,math
from core import det,dot,mask
D=Path(__file__).parent
C=I.combinations
def sub(a,b):return [x-y for x,y in zip(a,b)]
def add(a,b,t=1):return [x+t*y for x,y in zip(a,b)]
def dist(a,b):return dot(sub(a,b),sub(a,b))
def numsolve(A,b):
    d=det(A)
    if not d:return None
    s=1 if d>0 else -1
    u=[s*det([[b[i]if k==j else x for k,x in enumerate(a)]for i,a in enumerate(A)])for j in range(len(A))]
    return u,s*d
def solve(A,b): # rational linear solve by positive row clearing
    M=[];v=[]
    for a,t in zip(A,b):
        q=math.lcm(*(F(x).denominator for x in a+[t]));M.append([int(x*q)for x in a]);v.append(int(t*q))
    u,d=numsolve(M,v);return [F(x,d)for x in u]

def truth_witnesses(P):
    # Complete raw homogeneous ray enumeration, all target sizes; independent
    # ordinary strict witnesses for the three-trace subset.
    n=len(P);d=len(P[0]);r=d+2;e=1<<n;M=e-1;N=2*e-1
    Y=[[*p,1,dot(p,p)]for p in P]+[[0]*(d+1)+[1]]
    Q=[0]*e;rays=[];checks=0
    for ix in C(range(n+1),r-1):
        A=[Y[i]for i in ix];w=[(-1)**j*det([[a[k]for k in range(r)if k!=j]for a in A])for j in range(r)]
        assert any(w);h=[dot(w,a)for a in Y];checks+=len(h)
        a=mask(i for i,v in enumerate(h)if v>0);b=mask(i for i,v in enumerate(h)if v<0);assert (a|b).bit_count()==n-d
        for u,v,dr in [(a,b,1),(b,a,-1)]:
            if u&e:continue
            s=M&~(u|v);j=s
            while True:
                Q[u|j]|=u|v
                if not j:break
                j=(j-1)&s
            if u.bit_count()<=3:rays.append((u,v,[dr*x for x in w]))
    truth=[q==N for q in Q];W={}
    for T in range(e):
        if not truth[T] or T.bit_count()!=3:continue
        u=[0]*r;cov=0
        for a,b,w in rays:
            if a&~T or b&T or cov|(a|b)==cov:continue
            u=add(u,w);cov|=a|b
            if cov==N:break
        assert cov==N and u[-1]<0
        c=[F(x,-2*u[-1])for x in u[:d]];r2=dot(c,c)+F(u[-2],-u[-1])
        assert r2>0 and all((r2-dist(c,p))*(1 if T>>i&1 else -1)>0 for i,p in enumerate(P))
        W[T]=c
    return truth,W,checks

def lower_cells(P):
    d=len(P[0]);n=len(P);X=[[1,*p]for p in P];Q=[dot(p,p)for p in P];out=[]
    for J in C(range(n),d+1):
        z=numsolve([X[i]for i in J],[Q[i]for i in J]);assert z
        a,b=z
        if all(b*Q[i]-dot(a,X[i])>0 for i in range(n)if i not in J):out.append(J)
    return out
def tied_center(P,a,b,c):
    da=dist(c,P[a]);db=dist(c,P[b])
    if da==db:return c
    if da<db:a,b=b,a;da,db=db,da
    t=F(da-db,da-db+dist(P[a],P[b]));return add(c,sub(P[a],c),t)

def common_center(P,W,a,b,R):
    # Interpolate all individual repair witnesses, solving the exact equal-gap
    # equations in their convex weights. Max-min proof guarantees positive weights.
    d=len(P[0]);C0=[tied_center(P,a,b,W[mask((a,b,r))])for r in R]
    G=[]
    for i,c in enumerate(C0):
        q=[dist(c,P[j])-dist(c,P[a])for j in range(len(P))]
        assert q[a]==q[b]==0 and q[R[i]]<=0 and all(q[j]>0 for j in range(len(P))if j not in (a,b,R[i]))
        G.append([q[r]for r in R])
    A=[[F(1)]*len(R)]+[[g[j]-g[0]for g in G]for j in range(1,len(R))]
    w=solve(A,[1]+[0]*(len(R)-1));assert min(w)>0 and sum(w)==1
    z=[sum(t*c[j]for t,c in zip(w,C0))for j in range(d)]
    q=[dist(z,P[j])for j in range(len(P))];assert q[a]==q[b]>q[R[0]] and all(q[r]==q[R[0]]for r in R)
    assert all(q[j]>q[a]for j in range(len(P))if j not in set(R)|{a,b})
    return dict(center=list(map(str,z)),positive_weights=list(map(str,w)))

def order_link(E,boundary):
    V=sorted({i for p in E for i in p});N={i:[j for j in V if tuple(sorted((i,j)))in E]for i in V}
    if boundary:ends=[i for i in V if len(N[i])==1];assert len(ends)==2 and all(1<=len(N[i])<=2 for i in V);s=ends[0]
    else:assert len(V)>=3 and all(len(N[i])==2 for i in V);s=V[0]
    O=[s]
    while len(O)<len(V):O.append(next(i for i in N[O[-1]]if i not in O))
    E0={tuple(sorted(e))for e in zip(O,O[1:])}
    if not boundary:E0.add(tuple(sorted((O[0],O[-1]))))
    assert E0==E;return O

def alternate(a,b,O):
    l={x:i for i,x in enumerate(O)};i,j=sorted(l[x]for x in a);p,q=sorted(l[x]for x in b)
    return len({i,j,p,q})==4 and (i<p<j<q or p<i<q<j)

def check(P,name,core=None):
    n=len(P);d=len(P[0]);r=d-1
    truth,W,checks=truth_witnesses(P)
    # Independent exact complete physical affine directed-Radon truth table.
    M0=(1<<n)-1;Z0=bytearray(1<<n);aff_count=0
    for J in C(range(n),d+2):
        A=[[1,*P[i]]for i in J];v=[(-1)**j*det(A[:j]+A[j+1:])for j in range(len(J))]
        assert all(v) and sum(v)==0 and all(sum(z*x[k]for z,x in zip(v,A))==0 for k in range(d+1))
        gap=sum(z*dot(P[i],P[i])for z,i in zip(v,J));assert gap
        hi=mask(i for z,i in zip(v,J)if z*gap>0);assert hi.bit_count()>=2;rem=M0^mask(J);q=rem
        while True:
            Z0[hi|q]=1
            if not q:break
            q=(q-1)&rem
        aff_count+=1
    assert all(bool(z)!=truth[i]for i,z in enumerate(Z0))
    cells=lower_cells(P);E={e for J in cells for e in C(J,2)};assert {e for e in C(range(n),2)if truth[mask(e)]}==E
    faces=collections.Counter(t for J in cells for t in C(J,d));assert set(faces.values())<={1,2}
    lowfaces={R for J in cells for R in C(J,r)};bf={R for t,k in faces.items()if k==1 for R in C(t,r)}
    M=collections.defaultdict(list);Z={};st=collections.Counter()
    for ab in C(range(n),2):
        if ab in E:continue
        R=[i for i in range(n)if i not in ab and truth[mask((*ab,i))]]
        assert len(R)<=d
        for k in range(1,len(R)+1):
            for S in C(R,k):
                z=common_center(P,W,*ab,S);st['all_repair_subset_common_centers']+=1
                if k==r:
                    M[S].append(ab);Z[S,ab]=z;st['codim2_incidence']+=1
    st['physical_score_comparisons']=checks;st['independent_affine_Radon_circuits']=aff_count;st['all_target_mask_comparisons']=len(truth);st['true_pairs']=len(E);st['full_Delaunay_cells']=len(cells);st['codim2_faces']=len(lowfaces)
    O=[];design=None
    for R in sorted(lowfaces):
        E0={tuple(i for i in J if i not in R)for J in cells if set(R)<=set(J)};Q=order_link(E0,R in bf);v=len(Q);B=M[R];cap=v-3+(R in bf)
        assert cap>=0 and len(B)<=cap and all(set(q)<=set(Q)and q not in E0 for q in B)
        for a,b in C(B,2):assert not alternate(a,b,Q);st['nonalternating_comparisons']+=1
        st['summed_bound']+=cap
        if B or R==core:
            item=dict(core=R,boundary=R in bf,link=Q,capacity=cap,pairs=[dict(pair=ab,common_center=Z[R,ab])for ab in B]);O.append(item)
            if R==core:design=item
    assert set(M)<=lowfaces
    assert st['summed_bound']==d*len(faces)-3*len(lowfaces)+len(bf)
    if core is not None:assert design and len(design['pairs'])==design['capacity']
    print(name,dict(st),'design',None if design is None else (len(design['link']),len(design['pairs'])),flush=True)
    return dict(name=name,d=d,n=n,stats=dict(st),links=O,design=design)
