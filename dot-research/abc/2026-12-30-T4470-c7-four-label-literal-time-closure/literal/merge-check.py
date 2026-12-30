from fractions import Fraction as F
import itertools, random, json, collections

def trim(p):
    p=list(p)
    while p and p[-1]==0:p.pop()
    return p
def add(a,b):
    z=[F(0)]*max(len(a),len(b))
    for i,x in enumerate(a):z[i]+=x
    for i,x in enumerate(b):z[i]+=x
    return trim(z)
def neg(a):return [-x for x in a]
def sub(a,b):return add(a,neg(b))
def mul(a,b):
    if not a or not b:return []
    z=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]+=x*y
    return trim(z)
def sc(a,b):return trim([x*b for x in a])
def ev(a,t):
    z=F(0)
    for x in a[::-1]:z=z*t+x
    return z
def der(a):return trim([i*a[i] for i in range(1,len(a))])
def divmodp(a,b):
    a=trim(a); b=trim(b)
    if not b:raise ValueError('division by zero')
    q=[F(0)]*max(0,len(a)-len(b)+1)
    while a and len(a)>=len(b):
        i=len(a)-len(b);c=a[-1]/b[-1];q[i]=c
        for j,x in enumerate(b):a[i+j]-=c*x
        a=trim(a)
    return trim(q),a
def sign(x):return (x>0)-(x<0)
def vseq(seq,t,side):
    z=[]
    for p in seq:
        if t is None:s=sign(p[-1])*(-1 if side<0 and (len(p)-1)%2 else 1)
        else:s=sign(ev(p,t))
        if s:z.append(s)
    return sum(a!=b for a,b in zip(z,z[1:]))
def rootfree(q,a,b):
    # Strip exact endpoint roots, then count roots in the open interval by Sturm.
    q=trim(q)
    if not q:return False
    for t in (a,b):
        if t is not None:
            while len(q)>1 and ev(q,t)==0:
                q,r=divmodp(q,[-t,F(1)]);assert not r
    if len(q)<=1:return True
    S=[q,der(q)]
    while True:
        _,r=divmodp(S[-2],S[-1])
        if not r:break
        S.append(neg(r))
    return vseq(S,a,-1)==vseq(S,b,1)
def interval_positive(q,a,b):
    x=b-1 if a is None else a+1 if b is None else (a+b)/2
    return ev(q,x)>0 and rootfree(q,a,b)

def ds(w):
    if any(a==b for a,b in zip(w,w[1:])):return False
    A=set(w)
    for a,b in itertools.combinations(sorted(A),2):
        r=0;last=None
        for c in w:
            if c in (a,b) and c!=last:r+=1;last=c
        if r>4:return False
    return True
def inventory(w):
    return collections.Counter(tuple(sorted((a,b))) for a,b in zip(w,w[1:]))
def tight(w):
    E=inventory(w);return ds(w) and len(w)==len(E)+2*len(set(w))-1
def verify(P,w,T):
    assert len(T)==len(w)-1 and all(a<b for a,b in zip(T,T[1:]))
    if set(P)!=set(w):raise AssertionError('labels')
    comp=0;ties=0
    for i,x in enumerate(w):
        a=T[i-1] if i else None;b=T[i] if i<len(T) else None
        for y in P:
            if x==y:continue
            if not interval_positive(sub(P[x],P[y]),a,b):return None
            comp+=1
    for i,t in enumerate(T):
        x,y=w[i:i+2];q=sub(P[x],P[y])
        if ev(q,t)!=0 or ev(der(q),t)==0:return None
        for z in P:
            if z!=x and z!=y:
                if ev(sub(P[x],P[z]),t)<=0:return None
                ties+=1
    return comp,ties

def pathwalks(k):
    out=[]
    def rec(w,c):
        if sum(c)==3*k:
            if w[-1]==k:out.append(w)
            return
        x=w[-1]
        for y in (x-1,x+1):
            if 0<=y<=k and c[min(x,y)]<3:
                e=min(x,y);c[e]+=1;rec(w+[y],c);c[e]-=1
    rec([0],[0]*k);return out
def enumerated_cycles(n):
    k=n-2;v=n-1;out=[]
    for w in pathwalks(k):
        for i,a in enumerate(w):
            if a!=0:continue
            for j,b in enumerate(w):
                if b!=k or j<=i:continue
                z=w[:i+1]+[v,0]+w[i+1:j+1]+[v,k]+w[j+1:]
                if ds(z):out.append(z)
    assert all(tight(w) for w in out)
    assert len({tuple(w) for w in out})==len(out)
    return out
def product_roots(rr):
    p=[F(1)]
    for t in rr:p=mul(p,[-t,F(1)])
    return p
def make_cycle(w,T):
    n=len(set(w));k=n-2;v=n-1
    assert set(w)==set(range(n)) and w[0]==0 and w[-1]==k and tight(w)
    at=[i for i,x in enumerate(w) if x==v]
    assert len(at)==2 and w[at[0]-1]==w[at[0]+1]==0 and w[at[1]-1]==w[at[1]+1]==k
    l,r=T[at[0]-1],T[at[0]]
    u,z=T[at[1]-1],T[at[1]]
    R=[[] for i in range(k)]
    for i,(a,b) in enumerate(zip(w,w[1:])):
        if v in (a,b):continue
        assert abs(a-b)==1
        R[min(a,b)].append(T[i])
    assert all(len(z)==3 for z in R)
    anchors=[e for e,rr in enumerate(R) if r<rr[0] and rr[-1]<u]
    assert anchors
    e=anchors[0];Q=[product_roots(rr) for rr in R];L=product_roots([l,r])
    for eps_power in range(1,300):
        eps=F(1,2**eps_power)
        P={0:[]}
        for j in range(k):P[j+1]=add(P[j],sc(Q[j],F(1) if j==e else eps))
        A=ev(P[k],u)/ev(L,u);B=ev(P[k],z)/ev(L,z)
        slope=(B-A)/(z-u);g=[A-slope*u,slope];P[v]=mul(L,g)
        # Verify the entire literal word independently, not only selected probes.
        ok=verify(P,w,T)
        if ok:return P,eps_power,e,ok
    raise ArithmeticError('no epsilon found within finite control cap')

def block_chain_cases():
    # Create chain of local words. Overlaps at a single articulation.
    # Interleave legitimate visits at shared articulations as an additional case.
    rng=random.Random(928173)
    for sizes in ([3,3],[2,4,3],[5,2,4],[3,4,5,2],[4,4,4],[6,3,2,5]):
        W=[];block_words=[];labels=[];last=0;next_id=1
        for n in sizes:
            if n==2:w=[0,1,0,1];end=1
            else:w=rng.choice(enumerated_cycles(n));end=n-2
            mapping={0:last}
            for x in range(1,n):
                mapping[x]=next_id;next_id+=1
            ww=[mapping[x] for x in w];block_words.append((w,mapping))
            if W:W.extend(ww[1:])
            else:W.extend(ww)
            last=mapping[end]
        yield W,block_words
    # Two blocks interleaved at their articulation: ABAB and BCBC.
    yield [0,1,2,1,0,1,2], [([0,1,0,1],{0:0,1:1}),([0,1,0,1],{0:1,1:2})]

def solve_block_chain(W,blocks,T):
    P={};maxpow=0
    E=inventory(W);assert tight(W)
    for w,M in blocks:
        vv=set(M.values())
        gateT=[T[i] for i,(a,b) in enumerate(zip(W,W[1:])) if a in vv and b in vv]
        if len(set(w))==2:
            Q={0:[],1:product_roots(gateT)};pw=0
            assert len(gateT)==3
        else:Q,pw,_,_=make_cycle(w,gateT)
        maxpow=max(maxpow,pw)
        shared=[x for x,y in M.items() if y in P]
        if shared:
            assert len(shared)==1
            a=shared[0];shift=sub(P[M[a]],Q[a])
        else:shift=[]
        for x,y in M.items():
            z=add(Q[x],shift)
            if y in P:assert P[y]==z
            else:P[y]=z
    ok=verify(P,W,T)
    assert ok is not None
    return maxpow,ok

def schedule(L,mode,seed):
    rng=random.Random(seed);s=F(-7);T=[]
    for i in range(L):
        if mode==0:g=F(1)
        elif mode==1:g=F(1,127) if i%2 else F(91)
        else:g=F(rng.randrange(1,301),rng.randrange(1,301))
        s+=g;T.append(s)
    return T


def canonical(w):
    M={};out=[]
    for x in w:
        if x not in M:M[x]=len(M)
        out.append(M[x])
    return tuple(out)
def maximal_words(n):
    W=set()
    def rec(w,k):
        if k==n:W.add(tuple(w))
        for j in range(min(k+1,n)):
            if not w or j!=w[-1]:
                z=w+[j]
                if ds(z):rec(z,max(k,j+1))
    rec([],0);parents=set()
    for w in W:
        for j,x in enumerate(w):
            if w.count(x)>1 and (not 0<j<len(w)-1 or w[j-1]!=w[j+1]):
                z=canonical(w[:j]+w[j+1:]);assert z in W
                parents.add(z)
    return sorted(W-parents),len(W)
def line_sec(p,L,a,b):
    u=ev(p,a)/ev(L,a);v=ev(p,b)/ev(L,b);s=(v-u)/(b-a)
    return [u-s*a,s]
def inserted_bump(p,Tearly,Tlate):
    L=product_roots(Tearly);return mul(L,line_sec(p,L,*Tlate))
def norm_word(w):return ''.join(chr(65+x) for x in w)
def make_max4(w,T):
    word=norm_word(w)
    # Convenient 1-based switch indexing for the formulas.
    t=[None]+T
    if word=='ABCBADADBDCD':
        rev=canonical(w[::-1]); assert norm_word(rev)=='ABACADADCBCD'
        revT=[-x for x in T[::-1]]
        Q=make_max4(rev,revT)
        M={}
        for x in w[::-1]:
            if x not in M:M[x]=len(M)
        return {x:[q*((-1)**i) for i,q in enumerate(Q[M[x]])] for x in M}
    if word in ('ABACADADBDCD','ABACADADCDBD','ABACADADCBCD'):
        D=product_roots(t[5:8])
        if word=='ABACADADCBCD':
            C=inserted_bump(D,[t[3],t[4]],[t[8],t[11]])
            B=inserted_bump(C,[t[1],t[2]],[t[9],t[10]])
        else:
            lateB=[t[8],t[9]] if word=='ABACADADBDCD' else [t[10],t[11]]
            lateC=[t[10],t[11]] if word=='ABACADADBDCD' else [t[8],t[9]]
            B=inserted_bump(D,[t[1],t[2]],lateB)
            C=inserted_bump(D,[t[3],t[4]],lateC)
        return {0:[],1:B,2:C,3:D}
    assert word=='ABACACBDBDCD'
    L=product_roots(t[1:3]);P=product_roots(t[3:6]);Q=product_roots(t[7:10])
    gF=line_sec(P,L,t[10],t[11]);gH=line_sec(Q,L,t[10],t[11])
    b=(ev(gF,t[6])-ev(P,t[6])/ev(L,t[6]))/ev(gH,t[6])
    b0=(ev(gF,t[9])-ev(P,t[9])/ev(L,t[9]))/ev(gH,t[9])
    assert b>b0>0
    g0=sub(gF,sc(gH,b0));D0=sub(add(mul(L,g0),sc(Q,b0)),P)
    K=D0[-1];assert D0==sc(product_roots(t[9:12]),K)
    U=lambda x:(x-t[7])*(x-t[8])/((x-t[10])*(x-t[11]))
    assert K/b0>U(t[3])>U(t[6])
    g=sub(gF,sc(gH,b));B=mul(L,g);D=add(B,sc(Q,b))
    assert ev(sub(B,P),t[9])>0
    assert ev(B,t[5])<0
    return {0:[],1:B,2:P,3:D}

def make_short4(w,T):
    E=inventory(w);edges=set(E);n=len(set(w));assert len(edges)<=n
    cycles=[]
    for k in range(3,n+1):
        for V in itertools.combinations(range(n),k):
            ee={e for e in edges if set(e).issubset(V)}
            if len(ee)==k and all(sum(x in e for e in ee)==2 for x in V):
                cycles.append((set(V),ee))
    assert len(cycles)<=1
    todo=[]
    if cycles:
        V,ce=cycles[0];todo.append(V)
    else:ce=set()
    for e in edges-ce:todo.append(set(e))
    P={}
    while todo:
        j=next(j for j,V in enumerate(todo) if not P or len(set(P)&V)==1)
        V=todo.pop(j)
        raw=[x for x in w if x in V];g=[x for i,x in enumerate(raw) if not i or x!=raw[i-1]]
        assert tight(g)
        Wt=[T[i] for i,(a,b) in enumerate(zip(w,w[1:])) if a in V and b in V]
        if len(V)==2:
            Q={g[0]:[],g[-1]:product_roots(Wt)}
        else:
            cnt=inventory(g);weak=[e for e,m in cnt.items() if m==2]
            v=next(iter(set(weak[0])&set(weak[1])));a=g[0];z=g[-1];path=[a]
            while a!=z:
                b=next(b for e,m in cnt.items() if m==3 and a in e for b in e if b!=a and b not in path)
                path.append(b);a=b
            order=path+[v];M={x:i for i,x in enumerate(order)}
            local,_,_,_=make_cycle([M[x] for x in g],Wt)
            Q={x:local[M[x]] for x in order}
        overlap=set(P)&V
        shift=sub(P[next(iter(overlap))],Q[next(iter(overlap))]) if overlap else []
        for x in V:
            a=add(Q[x],shift)
            if x in P:assert P[x]==a
            else:P[x]=a
    return P

def main4():
    words,count=maximal_words(4)
    assert count==525 and len(words)==17
    stats=collections.Counter(map(len,words))
    assert stats=={10:4,11:8,12:5}
    rng=random.Random(743179);total=comp=ties=0
    for w in words:
        for j in range(32):
            if j<3:T=schedule(len(w)-1,j,177)
            else:
                x=F(0);T=[]
                for _ in range(len(w)-1):
                    x+=F(rng.randrange(1,100),rng.randrange(1,100))*10**rng.randrange(0,7);T.append(x)
            if len(w)==12:P=make_max4(w,T)
            else:P=make_short4(w,T)
            ok=verify(P,w,T);assert ok,(norm_word(w),T)
            total+=1;comp+=ok[0];ties+=ok[1]
        print(json.dumps(dict(word=norm_word(w),physical=32),separators=(',',':')),flush=True)
    print(json.dumps(dict(all_words=count,maximal=len(words),length_hist=stats,stocks=total,interval_comparisons=comp,outsider_tie_comparisons=ties),separators=(',',':')))

def early_bump_tail(D,Learly,u,K=None):
    L=product_roots(Learly)
    # On t >= D's last root, D/L strictly convex increasing,
    # with derivative below D's leading coefficient 1.
    if K is None:
        # Root lies before u but after that last root if K sufficiently large.
        K=F(2)+abs(ev(D,u)/ev(L,u))*1000
    g0=ev(D,u)/ev(L,u)
    return mul(L,[g0-K*u,K])
def poly_lin(s,i):return [i,s]
def chooseK(D,Learly,u,lastroot):
    L=product_roots(Learly);F_u=ev(D,u)/ev(L,u)
    return F(2)+abs(F_u)/(u-lastroot)
def tail_add_from_host(host,D,Learly,u,cut,K=None):
    # C = host + L*g, line anchored to (D-host)/L at u,
    # large slope guarantees g(cut)<0 and comparison monotone on [cut,infty).
    L=product_roots(Learly);F_u=ev(sub(D,host),u)/ev(L,u)
    if K is None:K=F(2)+abs(F_u)/(u-cut)
    return add(host,mul(L,[F_u-K*u,K]))
def roots_base(T):return product_roots(T)
def norm(w):return ''.join(chr(65+x) for x in w)
def canon(w):
 return canonical(w)
def zero_construct(w,T):
 s=norm(w);t=[None]+T
 # Reversal representatives chosen lexicographically.
 v=canonical(w[::-1]);rev=norm(v)
 if rev<s:
    Q=zero_construct(v,[-x for x in T[::-1]])
    M={}
    for x in w[::-1]:
        if x not in M:M[x]=len(M)
    return {x:[a*((-1)**i) for i,a in enumerate(Q[M[x]])] for x in M}
 if len(w)==12:return make_max4(w,T)
 if s=='ABACACBDBCD':
    # A-B at1,2, A-C at3,4,5, B-C at6, B-D at7,8,
    # B-C at9 (third Q root strictly afterwards), C-D at10.
    L=roots_base(t[1:3]);P=roots_base(t[3:6])
    rr=(t[9]+t[10])/2;Q=roots_base([t[7],t[8],rr])
    g=line_sec(P,L,t[6],t[9]);B=mul(L,g)
    b=ev(sub(P,B),t[10])/ev(Q,t[10]);assert b>0
    return {0:[],1:B,2:P,3:add(B,sc(Q,b))}
 if s=='ABACADACBCD':
    # D anchor third root after the A->C switch.
    r=(t[7]+t[10])/2;D=roots_base([t[5],t[6],r])
    C0=roots_base([t[3],t[4],t[7]])
    C=sc(C0,ev(D,t[10])/ev(C0,t[10]))
    B=inserted_bump(C,[t[1],t[2]],[t[8],t[9]])
    return {0:[],1:B,2:C,3:D}
 if s in ('ABACADADBDC','ABACADADCDB'):
    D=roots_base(t[5:8]);Bfirst=s=='ABACADADBDC'
    early1=[t[1],t[2]] if Bfirst else [t[3],t[4]]
    early2=[t[3],t[4]] if Bfirst else [t[1],t[2]]
    P=inserted_bump(D,early1,[t[8],t[9]])
    Q=early_bump_tail(D,early2,t[10],chooseK(D,early2,t[10],t[7]))
    return {0:[],1:P if Bfirst else Q,2:Q if Bfirst else P,3:D}
 if s=='ABCBADADBDC':
    D=roots_base(t[5:8]);B=inserted_bump(D,[t[1],t[4]],[t[8],t[9]])
    # For exact finite control choose sufficiently large rational slope by halving reciprocal.
    for j in range(1,250):
        C=tail_add_from_host(B,D,[t[2],t[3]],t[10],t[9],F(2**j))
        P={0:[],1:B,2:C,3:D}
        if verify(P,w,T):return P
    raise ValueError('tail')
 # Overlap cases: exact switch equations preserved after rational approximation.
 # We construct one bank by moving one root rationally, bisection for the second
 # to match desired equality, then project to the exact rational tie kernel.
 if s in ('ABACADADBCD','ABACADADCBD'):
    D=roots_base(t[5:8]);Bfirst=s=='ABACADADBCD'
    e1=[t[1],t[2]] if Bfirst else [t[3],t[4]]
    e2=[t[3],t[4]] if Bfirst else [t[1],t[2]]
    tau=t[9]
    # Choose desired first late polynomial by extending its right endpoint.
    def pots(delta,eps):
        P=inserted_bump(D,e1,[t[8],tau+eps])
        Q=inserted_bump(D,e2,[tau-delta,t[10]])
        return P,Q
    # For the control, enforce every rational switch tie by exact projection.
 elif s in ('ABCADADBDC','ABCADADCDB'):
    D=roots_base(t[4:7]);Bfirst=s=='ABCADADBDC'
    tau=t[2]
    # Early B then C, but either B or C may be the late bounded bump.
    K=chooseK(D,[t[2],t[3]] if Bfirst else [t[1],t[2]],t[9],t[6])+1
    def pots(delta,eps):
        eB=[t[1],tau+eps];eC=[tau-delta,t[3]]
        if Bfirst:
            P=inserted_bump(D,eB,[t[7],t[8]])
            Q=early_bump_tail(D,eC,t[9],K)
        else:
            P=early_bump_tail(D,eB,t[9],K)
            Q=inserted_bump(D,eC,[t[7],t[8]])
        return P,Q
 else:raise ValueError(s)
 if s in ('ABACADADBCD','ABACADADCBD'):
    gap=min(tau-t[8],t[10]-tau)
 else:gap=min(tau-t[1],t[3]-tau)
 for j in range(4,100):
    eps=gap/F(2**j);lo=F(0);hi=gap/4
    p,q=pots(lo,eps);assert ev(sub(p,q),tau)>0
    p,q=pots(hi,eps)
    if ev(sub(p,q),tau)>=0:continue
    for _ in range(100):
        md=(lo+hi)/2;p,q=pots(md,eps)
        if ev(sub(p,q),tau)>0:lo=md
        else:hi=md
    p,q=pots((lo+hi)/2,eps)
    if s in ('ABACADADBCD','ABACADADCBD') and not Bfirst:p,q=q,p
    P={0:[],1:p,2:q,3:D}
    PP=exact_switch_project(P,w,T)
    if verify(PP,w,T):return PP
 raise ValueError(('overlap fail',s))
def exact_switch_project(P,w,T):
    # Solve homogeneous switch equations by exact RREF, retaining all nonpivot
    # coefficients from nearby proposal. This is continuous near an exact bank.
    n=len(P);A=[]
    for i,(x,y) in enumerate(zip(w,w[1:])):
        t=T[i];r=[F(0)]*(4*(n-1))
        for v,s in ((x,1),(y,-1)):
            if v:
                for j in range(4):r[4*(v-1)+j]+=s*t**j
        A.append(r)
    m=len(A);nc=len(A[0]);piv=[];k=0
    for j in range(nc):
        i=next((i for i in range(k,m) if A[i][j]),None)
        if i is None:continue
        A[i],A[k]=A[k],A[i];u=A[k][j];A[k]=[x/u for x in A[k]]
        for i in range(m):
            if i!=k and A[i][j]:
                u=A[i][j];A[i]=[x-u*y for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==m:break
    v=[]
    for j in range(1,n):v.extend((P[j]+[F(0)]*4)[:4])
    for i,j in enumerate(piv):v[j]=-sum(A[i][z]*v[z] for z in range(nc) if z!=j)
    return {i:trim(v[(i-1)*4:i*4]) if i else [] for i in range(n)}
Z=["ABACACBDBCD","ABACACBDBDCD","ABACADACBCD","ABACADADBCD","ABACADADBDC","ABACADADBDCD","ABACADADCBCD","ABACADADCBD","ABACADADCDB","ABACADADCDBD","ABCACBDBDCD","ABCADADBDC","ABCADADBDCD","ABCADADCDB","ABCADADCDBD","ABCBADADBDC","ABCBADADBDCD","ABCBDADBDCD","ABCBDBDACD","ABCBDBDADCD","ABCBDBDCACD","ABCBDBDCAD","ABCBDBDCDAD"]
def mainZ():
 total=comp=ties=0
 for ww in Z:
    w=[ord(x)-65 for x in ww]
    for i in range(12):
        T=schedule(len(w)-1,i%3,81721+len(w)*100+i*7)
        P=zero_construct(w,T);ok=verify(P,w,T);assert ok,(ww,T)
        total+=1;comp+=ok[0];ties+=ok[1]
    print(json.dumps(dict(word=ww,physical=12),separators=(',',':')),flush=True)
 print(json.dumps(dict(zero_merge_words=len(Z),stocks=total,interval_comparisons=comp,outsider_tie_comparisons=ties),separators=(',',':')))

import scipy.optimize, numpy as np

def compress(w):return [x for i,x in enumerate(w) if not i or x!=w[i-1]]
def literal_small(w):
    if not ds(w):return False
    if w[0]!=w[-1]:return True
    for x,y in itertools.combinations(sorted(set(w)),2):
        if len(compress([z for z in w if z in (x,y)]))>3:return False
    return True
def all_four():
    out=[]
    def rec(w,k):
        if k==4 and w[0]!=w[-1]:out.append(w)
        for x in range(min(k+1,4)):
            z=w+[x]
            if ds(z):rec(z,max(k,x+1))
    rec([],0);return out
def merge_options(w):
    out=[]
    for a,b in itertools.combinations(range(4),2):
        raw=[a if x==b else x for x in w];gw=compress(raw)
        if literal_small(gw):out.append((a,b,gw))
    return out
def nbasis(A,nc):
    A=[list(map(F,r)) for r in A];m=len(A);piv=[];k=0
    for j in range(nc):
        i=next((i for i in range(k,m) if A[i][j]),None)
        if i is None:continue
        A[i],A[k]=A[k],A[i];c=A[k][j];A[k]=[x/c for x in A[k]]
        for i in range(m):
            if i!=k and A[i][j]:
                c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==m:break
    B=[]
    for j in range(nc):
        if j in piv:continue
        v=[F(0)]*nc;v[j]=F(1)
        for i,k in enumerate(piv):v[k]=-A[i][j]
        B.append(v)
    return B,piv
def diffrow(x,y,t,G,d,deriv=0):
    r=[F(0)]*((len(G)-1)*(d+1))
    for v,s in ((x,1),(y,-1)):
        if v!=G[0]:
            i=G.index(v)-1
            for j in range(deriv,d+1):
                fac=1
                for z in range(deriv):fac*=j-z
                r[i*(d+1)+j]+=s*fac*t**(j-deriv)
    return r
def leadrow(x,y,G,d):
    r=[F(0)]*((len(G)-1)*(d+1))
    for v,s in ((x,1),(y,-1)):
        if v!=G[0]:r[G.index(v)*(d+1)-1]+=s
    return r
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def baseline(w,T):
    G=sorted(set(w));d=2 if w[0]==w[-1] else 3;nc=(len(G)-1)*(d+1)
    E=[diffrow(x,y,t,G,d) for (x,y),t in zip(zip(w,w[1:]),T)]
    N,piv=nbasis(E,nc);assert len(piv)==len(E)
    def dr(x,y,t,k=0):return diffrow(x,y,t,G,d,k)
    fixed=[]
    for i,t in enumerate(T):
        x,y=w[i:i+2];fixed.append(dr(y,x,t,1))
        for z in G:
            if z!=x and z!=y:fixed.append(dr(x,z,t))
    if d==3:
        for y in G:
            if y!=w[0]:fixed.append(leadrow(y,w[0],G,d))
            if y!=w[-1]:fixed.append(leadrow(w[-1],y,G,d))
    for mode in (0,1,2,3):
        I=list(fixed)
        for i,x in enumerate(w):
            a=T[i-1] if i else None;b=T[i] if i<len(T) else None
            for y in G:
                if y==x:continue
                if mode==0:
                    if a is None or b is None:
                        t=b if a is None else a;sgn=-1 if a is None else 1
                        I.extend(sc(dr(x,y,t,k),sgn**k) for k in range(d+1))
                    else:
                        I.append(sc(dr(x,y,a),3));I.append(add(sc(dr(x,y,a),3),sc(dr(x,y,a,1),b-a)))
                        I.append(sub(sc(dr(x,y,b),3),sc(dr(x,y,b,1),b-a)));I.append(sc(dr(x,y,b),3))
                else:
                    if a is None:ts=[b-F(j,2) for j in range(1,10)]+[b-10,b-30]
                    elif b is None:ts=[a+F(j,2) for j in range(1,10)]+[a+10,a+30]
                    else:
                        m={1:10,2:40,3:160}[mode]
                        ts=[a+(b-a)*F(j,m) for j in range(1,m)]
                    I.extend(dr(x,y,t) for t in ts)
        R=[]
        for r in I:
            z=[dot(r,v) for v in N]
            if any(z):R.append(z)
        B=np.array([[float(x) for x in z] for z in R],dtype=float)
        B=B/np.linalg.norm(B,axis=1)[:,None]
        r=scipy.optimize.linprog(np.zeros(len(N)),A_ub=-B,b_ub=-np.ones(len(B)),bounds=[(None,None)]*len(N),method='highs')
        if not r.success:continue
        v=[F(0)]*nc
        for k,basis in zip(r.x,N):
            a=F(float(k)).limit_denominator(10**9)
            v=[x+a*y for x,y in zip(v,basis)]
        P={G[0]:[]}
        for j,x in enumerate(G[1:]):P[x]=trim(v[j*(d+1):(j+1)*(d+1)])
        if verify(P,w,T):
            if d==3:
                lead=lambda p:(p+[F(0)]*4)[3]
                assert all(lead(P[w[0]])<lead(P[x]) for x in G if x!=w[0])
                assert all(lead(P[w[-1]])>lead(P[x]) for x in G if x!=w[-1])
            return P,mode
    raise ValueError(('baseline',w,T))
def particular(A,rhs,nc):
    A=[list(map(F,r))+[F(b)] for r,b in zip(A,rhs)];m=len(A);piv=[];k=0
    for j in range(nc):
        i=next((i for i in range(k,m) if A[i][j]),None)
        if i is None:continue
        A[i],A[k]=A[k],A[i];c=A[k][j];A[k]=[x/c for x in A[k]]
        for i in range(m):
            if i!=k and A[i][j]:
                c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==m:break
    assert k==m
    v=[F(0)]*nc
    for i,j in enumerate(piv):v[j]=A[i][-1]
    return v
def merged_construct(w,T,option):
    a,b,gw=option;M=lambda x:a if x==b else x
    GT=[T[i] for i,(x,y) in enumerate(zip(w,w[1:])) if M(x)!=M(y)]
    P,mode=baseline(gw,GT);G=sorted(set(gw))
    # q = R_b - R_a; choose roots at actual split-pair transitions or the
    # interior of skipped intervals of the other labels.
    z=[i for i,x in enumerate(w) if x in (a,b)]
    rr=[]
    for i,j in zip(z,z[1:]):
        if w[i]!=w[j]:
            rr.append(T[i] if i+1==j else (T[i]+T[j-1])/2)
    q=sc(product_roots(rr),F(1 if w[z[-1]]==b else -1))
    sametail=gw[0]==gw[-1]
    if sametail and len(q)==2:q=mul(q,[F(1),F(0),F(1)])
    fixed={x:[] for x in G}
    if sametail:
        assert w[0]==a and w[-1]==b and len(q)==4 and q[-1]>0
        # G[0]=a, since original first is canonical 0.
        fixed={x:([F(0),F(0),F(0),q[-1]/2] if x!=a else []) for x in G}
    d=2 if sametail else 3;nc=(len(G)-1)*(d+1)
    A=[];rhs=[]
    def fx(x):return add(fixed[M(x)],q if x==b else [])
    for i,(x,y) in enumerate(zip(w,w[1:])):
        if M(x)==M(y):assert ev(q,T[i])==0;continue
        t=T[i];A.append(diffrow(M(x),M(y),t,G,d))
        rhs.append(-ev(sub(fx(x),fx(y)),t))
    vv=particular(A,rhs,nc);R={G[0]:fixed[G[0]]}
    for j,x in enumerate(G[1:]):R[x]=add(trim(vv[j*(d+1):(j+1)*(d+1)]),fixed[x])
    R[b]=add(R[a],q)
    for j in range(1,300):
        eps=F(1,2**j)
        PP={x:add(P[M(x)],sc(R[x],eps)) for x in range(4)}
        ok=verify(PP,w,T)
        if ok:return PP,j,mode,ok
    raise ValueError(('epsilon',w,T))
def mainM():
    W=all_four();assert len(W)==491
    hist=collections.Counter();total=comp=ties=0;maxpow=0;modes=collections.Counter();st=0
    rng=random.Random(771392)
    zeros=[]
    for j,w in enumerate(W):
        O=merge_options(w);hist[len(O)]+=1
        if not O:zeros.append(norm(w));continue
        O=sorted(O,key=lambda x:x[2][0]==x[2][-1])
        # One uneven schedule for every mergeable word; two additional
        # schedules on systematic spaced representatives.
        for mode in range(3 if j%23==0 else 1):
            gaps=[rng.randrange(1,9) if mode!=1 else (1 if i%2 else 9) for i in range(len(w)-1)]
            T0=list(itertools.accumulate(gaps));T=[F(2*(x-T0[0]),T0[-1]-T0[0])-1 for x in T0]
            PP,pw,md,ok=merged_construct(w,T,O[0]);total+=1;maxpow=max(maxpow,pw);modes[md]+=1
            st+=O[0][2][0]==O[0][2][-1];comp+=ok[0];ties+=ok[1]
        if j%50==0:print(json.dumps(dict(at=j,stocks=total,maxpow=maxpow),separators=(',',':')),flush=True)
    assert set(zeros)==set(Z)
    # Additional explicit same-tail merge control even where a different-tail option exists.
    for j,w in enumerate(W):
        O=[x for x in merge_options(w) if x[2][0]==x[2][-1]]
        if O:
            T=schedule(len(w)-1,0,0)
            PP,pw,md,ok=merged_construct(w,T,O[0]);total+=1;maxpow=max(maxpow,pw);modes[md]+=1
            st+=1;comp+=ok[0];ties+=ok[1]
    print(json.dumps(dict(words=len(W),merge_hist=hist,zero_words=len(zeros),stocks=total,same_tail_merge_stocks=st,interval_comparisons=comp,outsider_tie_comparisons=ties,max_epsilon_power=maxpow,baseline_modes=modes),separators=(',',':')),flush=True)
if __name__=='__main__':mainM()
