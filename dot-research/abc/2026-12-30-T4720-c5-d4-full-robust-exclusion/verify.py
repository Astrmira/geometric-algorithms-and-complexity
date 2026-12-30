import itertools,json,os,time,sys
DIR=os.path.dirname(os.path.abspath(__file__))
def mask(K):return sum(1<<i for i in K)
def sign(x):return (x>0)-(x<0)
PERM={}
for n in (4,5):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det_perm(rows):
    n=len(rows);s=0
    for p,a in PERM[n]:
        v=a
        for i,j in enumerate(p):v*=rows[i][j]
        s+=v
    return s
def mother():
    P=[[0,0,0]]
    for i in range(3):
        for z in (-3,3):
            a=[0,0,0];a[i]=z;P.append(a)
    for r in (1,3):
        for x,y,z in itertools.product((-r,r),repeat=3):P.append([x,y,z])
    return P
def ray_patterns():
    P=mother();R=[p+[-sum(x*x for x in p),1] for p in P]+[[0,0,0,1,0]]
    W=set();supports=0;rankdef=0
    for K in itertools.combinations(range(24),4):
        u=[(-1 if k%2 else 1)*det_perm([[R[i][j] for j in range(5) if j!=k] for i in K]) for k in range(5)]
        if not any(u):rankdef+=1;continue
        supports+=1
        for v in (u,[-x for x in u]):
            if v[3]<0:continue
            I=Z=0
            for i,p in enumerate(R[:23]):
                z=sum(x*y for x,y in zip(p,v))
                if z>0:I|=1<<i
                elif z==0:Z|=1<<i
            W.add((I,Z))
    assert supports==10152 and rankdef==474 and len(W)==1069
    return W

def weak_bank(o,W):
    I=o['I'];assert o['P']==[mother()[i] for i in I] and mask(I)==o['S']
    S=o['S'];loc={i:j for j,i in enumerate(I)};T=set()
    for A,Z in W:
        a=A&S;z=Z&S;k=a.bit_count()
        if k>3:continue
        J=[i for i in I if z>>i&1]
        for K in itertools.combinations(J,3-k):
            T.add(mask([loc[i] for i in I if (a|mask(K))>>i&1]))
    ordered=[mask(K) for K in itertools.combinations(range(16),3) if mask(K) in T]
    assert ordered==o['weak']
    return len(T)
def stable_signs(o):
    P=o['P'];R=[p+[1,sum(x*x for x in p)] for p in P]+[[0,0,0,0,1]]
    S={};V={};rev={};n=0
    for K in itertools.combinations(range(17),5):
        m=mask(K);d=sign(det_perm([R[i] for i in K]));S[m]=d
        if not d:n+=1;V[m]=n;rev[n]=m
    tv={n+i+1:t for i,t in enumerate(o['weak'])}
    return S,V,rev,tv,n
def read_cnf(contents):
    C=[];head=None
    for line in contents.splitlines():
        a=line.split()
        if not a or a[0]=='c':continue
        if a[0]=='p':head=(int(a[2]),int(a[3]));continue
        c=list(map(int,a));assert c[-1]==0 and 0 not in c[:-1];C.append(c[:-1])
    assert head is not None and len(C)==head[1]
    return head,C
def semantic_core(o,C,signs):
    S,V,rev,tv,ns=signs
    cover=set()
    for H in itertools.combinations(range(16),5):
        m=mask(H);cover.add(frozenset(v for v,t in tv.items() if (t&m)==t))
    counts={'cover':0,'five_local':0,'five_convex':0,'six_local':0,'six_convex':0}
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
        union=0;pole=False
        for v in cond:
            m=rev[v];pole |= bool(m>>16&1);union|=m&((1<<16)-1)
        L=[i for i in range(16) if union>>i&1]
        rem=[i for i in range(16) if not union>>i&1]
        def val(m,used):
            if S[m]:return S[m]
            v=V[m]
            if v not in cond:return None
            used.add(v);return cond[v]
        ok=False
        if len(L)<=5:
            for J in itertools.combinations(rem,5-len(L)):
                K=sorted(L+list(J));M=mask(K);used=set();w=val(M,used)
                if w is None:continue
                F=0
                for j,i in enumerate(K):
                    z=val((M^(1<<i))|(1<<16),used)
                    if z is None:break
                    if z*w*(-1 if j%2 else 1)>0:F|=1<<i
                else:
                    if used!=set(cond):continue
                    if T is None:
                        if F.bit_count() not in (2,3,4):ok=True;counts['five_convex']+=1;break
                    else:
                        if F.bit_count() in (2,3) and T&M==F:ok=True;counts['five_local']+=1;break
        if not ok and not pole and len(L)<=6:
            for J in itertools.combinations(rem,6-len(L)):
                K=sorted(L+list(J));M=mask(K);used=set();F=0
                for j,i in enumerate(K):
                    z=val(M^(1<<i),used)
                    if z is None:break
                    if z*(-1 if j%2 else 1)>0:F|=1<<i
                else:
                    if used!=set(cond):continue
                    if T is None:
                        if F.bit_count() not in (2,3,4):ok=True;counts['six_convex']+=1;break
                    else:
                        if T&M in (F,M^F):ok=True;counts['six_local']+=1;break
        assert ok,('semantic-invalid-clause',o['S'],clause,cond,T)
    return counts
def lrat_check(C,contents):
    F={i+1:c for i,c in enumerate(C)};adds=deletes=hints=checks=0;empty=False
    for line in contents.splitlines():
        a=line.split()
        if not a or a[0]=='c':continue
        idx=int(a[0])
        if a[1]=='d':
            for j in map(int,a[2:-1]):
                assert j in F
                del F[j];deletes+=1
            assert a[-1]=='0';continue
        arr=list(map(int,a[1:]));k=arr.index(0);c=arr[:k];H=arr[k+1:-1];assert arr[-1]==0 and all(i>0 for i in H) and idx not in F
        ass={};conf=False
        for x in c:
            v=abs(x);b=-sign(x)
            if v in ass and ass[v]!=b:conf=True;break
            ass[v]=b
        for h in H:
            hints+=1
            if conf:break
            q=F[h];pending=[];sat=False
            for z in q:
                checks+=1
                b=ass.get(abs(z))
                if b is None:pending.append(z)
                elif b==sign(z):sat=True;break
            if sat or len(pending)>1:
                raise AssertionError(('not-unit-hint',idx,h,pend:=len(pending),sat))
            if not pending:conf=True;break
            z=pending[0];ass[abs(z)]=sign(z)
        assert conf,('RUP-no-conflict',idx,c,H)
        F[idx]=c;adds+=1
        if not c:empty=True;break
    assert empty
    return {'additions':adds,'deletions':deletes,'hints':hints,'literalChecks':checks}


def cover_check(cert,W):
    n=23;allmask=(1<<n)-1
    B={mask(K):set() for K in itertools.combinations(range(n),3)}
    for I,Z in W:
        if I.bit_count()>10:continue
        A=[i for i in range(n) if (I|Z)>>i&1]
        for K in itertools.combinations(A,3):
            T=mask(K);E=I&~T
            if E.bit_count()<=7:B[T].add(E)
    assert sum(len(a) for a in B.values())==70248
    covered=set();checks=0
    for c in cert['coverageCores']:
        F=c['F'];U=c['U'];assert F.bit_count()==5 and F&U==F and U.bit_count()<=16
        A=[i for i in range(n) if F>>i&1]
        for K in itertools.combinations(A,3):
            for E in B[mask(K)]:
                assert E&U,('weak requirement not hit by certified core',F,U,mask(K),E)
                checks+=1
        rem=[i for i in range(n) if not U>>i&1];old=len(covered)
        for K in itertools.combinations(rem,16-U.bit_count()):covered.add(U|mask(K))
        assert len(covered)-old==c['gain'] and c['gain']>0
    failure=[mask(K) for K in itertools.combinations(range(n),16) if mask(K) not in covered]
    assert failure==cert['failures'] and len(covered)==244738 and len(failure)==419
    return {'covered':len(covered),'failures':len(failure),'cores':len(cert['coverageCores']),'rawRequirements':sum(len(a) for a in B.values()),'rawCoreChecks':checks}

def orbit_check(cert):
    P=mother();d={tuple(p):i for i,p in enumerate(P)};G=[]
    for perm in itertools.permutations(range(3)):
        for s in itertools.product((-1,1),repeat=3):
            g=[d[tuple(p[perm[k]]*s[k] for k in range(3))] for p in P]
            assert len(set(g))==23;G.append(g)
    assert len(G)==48 and len({tuple(g) for g in G})==48
    def trans(m,g):return mask([g[i] for i in range(23) if m>>i&1])
    U=set()
    assert len(cert['orbits'])==len(cert['residual'])==19
    for o,r in zip(cert['orbits'],cert['residual']):
        S=o['S'];assert S==r['S'] and S.bit_count()==16
        A={trans(S,g) for g in G}
        assert len(A)==o['orbit'] and min(A)==S and not U&A
        U|=A
    assert U==set(cert['failures'])
    return {'group':48,'orbits':19,'coveredResidual':len(U)}

if __name__=='__main__':
    cert=json.load(open(os.path.join(DIR,'certificates.json')))
    W=ray_patterns();coverage=cover_check(cert,W);orbits=orbit_check(cert)
    results=[]
    for i,o in enumerate(cert['residual']):
        w=weak_bank(o,W);sg=stable_signs(o);head,C=read_cnf(o['cnf'])
        assert head[0]==sg[-1]+len(sg[3])
        sem=semantic_core(o,C,sg);lrat=lrat_check(C,o['lrat'])
        r={'idx':i,'S':o['S'],'weak':w,'signvars':sg[-1],'core':len(C),'semantic':sem,'lrat':lrat}
        assert r==cert['expectedResidual'][i],('residual mismatch',i,r,cert['expectedResidual'][i])
        results.append(r)
    summary={'MATCH':True,'coverage':coverage,'orbits':orbits,'total16':coverage['covered']+orbits['coveredResidual'],'coreClauses':sum(x['core'] for x in results),'RUPAdditions':sum(x['lrat']['additions'] for x in results),'hints':sum(x['lrat']['hints'] for x in results),'semantic':{k:sum(x['semantic'][k] for x in results) for k in results[0]['semantic']}}
    assert summary['total16']==245157
    print(json.dumps(summary,separators=(',',':')))

