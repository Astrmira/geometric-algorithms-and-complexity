# Independent verifier: Python standard library only; assertions must be enabled.
import itertools, json, gzip, os, sys, math
DIR=os.path.dirname(os.path.abspath(__file__))
assert __debug__
def mask(K):return sum(1<<i for i in K)
def sign(x):return (x>0)-(x<0)
PERM={}
for n in (4,5):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det(rows):
    n=len(rows);s=0
    for p,a in PERM[n]:
        v=a
        for i,j in enumerate(p):v*=rows[i][j]
        s+=v
    return s
def mother():
    P=[]
    for i in range(4):
        for a in (-2,2):
            p=[0]*4;p[i]=a;P.append(tuple(p))
    return P+list(itertools.product((-1,1),repeat=4))
def group(P):
    lookup={p:i for i,p in enumerate(P)}
    generators=[]
    for i in range(4):
        generators.append(tuple(lookup[tuple(-v if j==i else v for j,v in enumerate(p))] for p in P))
    for i in range(3):
        def swap(p):
            q=list(p);q[i],q[i+1]=q[i+1],q[i];return tuple(q)
        generators.append(tuple(lookup[swap(p)] for p in P))
    H=((1,1,1,1),(1,-1,1,-1),(1,1,-1,-1),(1,-1,-1,1))
    assert all(sum(a*b for a,b in zip(r,s))==(4 if i==j else 0) for i,r in enumerate(H) for j,s in enumerate(H))
    def had(p):
        z=[sum(a*b for a,b in zip(r,p)) for r in H];assert all(v%2==0 for v in z);return tuple(v//2 for v in z)
    generators.append(tuple(lookup[had(p)] for p in P))
    for g in generators:
        assert sorted(g)==list(range(24))
        for i,j in itertools.combinations(range(24),2):
            assert sum((x-y)**2 for x,y in zip(P[i],P[j]))==sum((x-y)**2 for x,y in zip(P[g[i]],P[g[j]]))
    G=[tuple(range(24))];seen=set(G)
    for g in G:
        for h in generators:
            a=tuple(g[i] for i in h)
            if a not in seen:seen.add(a);G.append(a)
    assert len(G)==1152
    return G
def weak_bank(P):
    R=[p+(1,) for p in P];W=set();sup=bad=0
    # Global rank-five witness: first four independent axes + opposite first axis.
    assert det([R[i] for i in (0,1,2,4,6)])
    for K in itertools.combinations(range(24),4):
        u=[(-1 if k%2 else 1)*det([[R[i][j] for j in range(5) if j!=k] for i in K]) for k in range(5)]
        if not any(u):bad+=1;continue
        sup+=1
        for s in (-1,1):
            scores=[s*sum(x*y for x,y in zip(r,u)) for r in R]
            W.add((mask(i for i,z in enumerate(scores) if z>0),mask(i for i,z in enumerate(scores) if z==0)))
    assert (len(W),sup,bad)==(1776,10152,474)
    return W
def local(S,W):
    I=[i for i in range(24) if S>>i&1];L={i:1<<j for j,i in enumerate(I)};assert len(I)==16
    T=set()
    for A,Z in W:
        a=A&S;k=a.bit_count()
        if k>3:continue
        base=sum(L[i] for i in I if a>>i&1)
        for J in itertools.combinations([i for i in I if Z>>i&1],3-k):T.add(base+sum(L[i] for i in J))
    return I,T
def stable(P,T):
    R=[tuple(p)+(1,) for p in P];S={};V={};rev={};n=0
    for K in itertools.combinations(range(16),5):
        m=mask(K);d=sign(det([R[i] for i in K]));S[m]=d
        if not d:n+=1;V[m]=n;rev[n]=m
    tv={n+i+1:t for i,t in enumerate(sorted(T))}
    return S,V,rev,tv,n
def read_cnf(contents):
    C=[];head=None
    for line in contents.splitlines():
        a=line.split()
        if not a or a[0]=='c':continue
        if a[0]=='p':head=(int(a[2]),int(a[3]));continue
        c=list(map(int,a));assert c[-1]==0 and 0 not in c[:-1];C.append(c[:-1])
    assert head is not None and len(C)==head[1] and all(0<abs(v)<=head[0] for c in C for v in c)
    return head,C
def semcore(C,signs):
    S,V,rev,tv,ns=signs
    cover=set()
    for H in itertools.combinations(range(16),5):
        m=mask(H);cover.add(frozenset(v for v,t in tv.items() if t&m==t))
    counts={'cover':0,'local':0,'convex':0}
    for clause in C:
        assert len(set(clause))==len(clause) and not any(-x in clause for x in clause)
        traces=[x for x in clause if abs(x)>ns]
        assert all(abs(v) in tv for v in traces)
        if traces and all(x>0 for x in traces):
            assert len(traces)==len(clause) and frozenset(traces) in cover
            counts['cover']+=1;continue
        assert len(traces)<=1 and (not traces or traces[0]<0)
        T=tv[-traces[0]] if traces else None
        cond={abs(x):-sign(x) for x in clause if abs(x)<=ns}
        assert len(cond)==len(clause)-len(traces) and all(v in rev for v in cond)
        union=0
        for v in cond:union|=rev[v]
        L=[i for i in range(16) if union>>i&1];rem=[i for i in range(16) if not union>>i&1]
        assert len(L)<=6
        def val(m,used):
            if S[m]:return S[m]
            v=V[m]
            if v not in cond:return None
            used.add(v);return cond[v]
        ok=False
        for J in itertools.combinations(rem,6-len(L)):
            K=sorted(L+list(J));M=mask(K);used=set();F=0
            for j,i in enumerate(K):
                z=val(M^(1<<i),used)
                if z is None:break
                if z*(-1 if j%2 else 1)>0:F|=1<<i
            else:
                if used!=set(cond):continue
                if T is None:
                    if F.bit_count() not in (2,3,4):ok=True;counts['convex']+=1;break
                elif T&M in (F,M^F):
                    ok=True;counts['local']+=1;break
        assert ok,('semantic-invalid',clause,cond,T)
    return counts

def lrat_check(C,contents):
    F={i+1:c for i,c in enumerate(C)};adds=deletes=hints=checks=0;empty=False
    for line in contents.splitlines():
        a=line.split()
        if not a or a[0]=='c':continue
        idx=int(a[0])
        if a[1]=='d':
            assert a[-1]=='0'
            for j in map(int,a[2:-1]):
                assert j in F
                del F[j];deletes+=1
            continue
        arr=list(map(int,a[1:]));k=arr.index(0);c=arr[:k];H=arr[k+1:-1]
        assert arr[-1]==0 and all(i>0 for i in H) and idx not in F
        ass={};conf=False
        for x in c:
            v=abs(x);b=-sign(x)
            if v in ass and ass[v]!=b:conf=True;break
            ass[v]=b
        for h in H:
            if conf:break
            hints+=1;q=F[h];pending=[];sat=False
            for z in q:
                checks+=1;b=ass.get(abs(z))
                if b is None:pending.append(z)
                elif b==sign(z):sat=True;break
            assert not sat and len(pending)<=1,('not-unit-hint',idx,h,len(pending),sat)
            if not pending:conf=True;break
            z=pending[0];ass[abs(z)]=sign(z)
        assert conf,('RUP-no-conflict',idx,c,H)
        F[idx]=c;adds+=1
        if not c:empty=True;break
    assert empty
    return {'additions':adds,'deletions':deletes,'hints':hints,'literalChecks':checks}

if __name__=='__main__':
    cert=json.load(gzip.open(os.path.join(DIR,'certificates.json.gz'),'rt'))
    P=mother()
    # Every vertex is exposed by its own tangent normal (uniform strict margin).
    assert all(sum(x*x for x in p)==4 for p in P)
    margin=min(4-sum(x*y for x,y in zip(p,q)) for p,q in itertools.permutations(P,2))
    assert margin>0
    G=group(P);W=weak_bank(P)
    U=set();counts=[0,0];rows=cert['rows'];res=cert['res']
    assert len(rows)==870 and len(res)==12
    for j,o in enumerate(rows+res):
        S=o['S'];I,T=local(S,W)
        O={mask(g[i] for i in I) for g in G}
        assert not U&O and len(O)==o['orbit'] and S==min(O)
        U|=O
        counts[j>=len(rows)]+=len(O)
        if j<len(rows):
            F=o['F'];assert F.bit_count()==5 and 0<F<1<<16 and len(T)==o['weakCount'] and not any(t&F==t for t in T)
        else:
            assert o['I']==I and o['P']==[list(P[i]) for i in I] and o['weak']==sorted(T)
    assert counts==[731412,4059] and len(U)==math.comb(24,16)==735471
    X=[]
    for i,o in enumerate(res):
        sg=stable(o['P'],o['weak']);head,C=read_cnf(o['cnf'])
        assert head[0]==sg[-1]+len(sg[3])
        sem=semcore(C,sg);rr=lrat_check(C,o['lrat'])
        r={'i':i,'S':o['S'],'weak':len(o['weak']),'signvars':sg[-1],'core':len(C),'semantic':sem,'lrat':rr}
        if 'expected' in o:assert r==o['expected']
        X.append(r);print(json.dumps(r),flush=True)
    summary={'MATCH':True,'group':len(G),'patterns':len(W),'strictExposedMargin':margin,'weakCovered':counts[0],'residualCovered':counts[1],'total16':len(U),'weakOrbits':len(rows),'residualOrbits':len(res),'coreClauses':sum(q['core'] for q in X),'RUPAdditions':sum(q['lrat']['additions'] for q in X),'RUPHints':sum(q['lrat']['hints'] for q in X),'RUPliterals':sum(q['lrat']['literalChecks'] for q in X),'semantic':{k:sum(q['semantic'][k] for q in X) for k in X[0]['semantic']}}
    if 'expectedSummary' in cert:assert summary==cert['expectedSummary']
    print(json.dumps(summary),flush=True)
