import itertools,math,json,os
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
def mask(K):return sum(1<<i for i in K)
PERM={}
for n in range(1,6):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det(A):
    s=0
    for p,sign in PERM[len(A)]:
        z=sign
        for i,j in enumerate(p):z*=A[i][j]
        s+=z
    return s
def cofactor(R):
    n=len(R[0])
    return [(-1 if k%2 else 1)*det([[r[j] for j in range(n) if j!=k] for r in R]) for k in range(n)]
def strict_bank(R,ins=16):
    # Every admissible weak kernel ray is listed; OR of strictly signed
    # labels on these rays verifies every required strict inequality.
    n=len(R);N=(1<<n)-1;G={};sup=0
    assert any(det([R[i] for i in K]) for K in itertools.combinations(range(n),5))
    for K in itertools.combinations(range(n),4):
        u=cofactor([R[i] for i in K])
        if not any(u):continue
        sup+=1
        h=[sum(x*y for x,y in zip(r,u)) for r in R]
        I=mask(i for i,v in enumerate(h) if v>0);J=mask(i for i,v in enumerate(h) if v<0)
        for A,B in ((I,J),(J,I)):
            if A.bit_count()>3 or A>>ins:continue
            Z=(N^(A|B))&((1<<ins)-1)
            for L in itertools.combinations([i for i in range(ins) if Z>>i&1],3-A.bit_count()):
                t=A|mask(L);G[t]=G.get(t,0)|A|B
    return sorted(t for t,z in G.items() if z==N),sup
def circ_catalog(U):
    assert all(det([U[i] for i in K]) for K in itertools.combinations(range(8),4))
    C=[];A=set();bc=0
    for K in itertools.combinations(range(8),5):
        z=[(-1 if j%2 else 1)*det([U[i] for i in K if i!=k]) for j,k in enumerate(K)]
        assert all(z) and all(sum(z[j]*U[i][c] for j,i in enumerate(K))==0 for c in range(4))
        lam=[0]*8
        for i,v in zip(K,z):lam[i]=v
        C.append(lam);m=sum(map(abs,lam));q=sorted(map(abs,z))
        bc+=(2*(q[-1]+q[-2])<=m)
        for T in itertools.combinations(range(8),3):
            if 2*sum(abs(lam[i]) for i in T)<m:continue
            for sign in (-1,1):
                for h in itertools.product((-1,1),repeat=3):
                    if all(lam[i]*sign*s>=0 for i,s in zip(T,h)):
                        A.add(mask(2*i+(s<0) for i,s in zip(T,h)))
    B={mask(K) for K in itertools.combinations(range(16),3) if len({i//2 for i in K})<3}
    T=sorted({mask(K) for K in itertools.combinations(range(16),3)}-A-B)
    assert not A&B
    return T,len(A),len(B),len(C),bc
def safe(T):
    return [mask(K) for K in itertools.combinations(range(16),5) if not any(t&mask(K)==t for t in T)]
def canon(a):
    d=math.gcd(*a)
    if not d:return None
    if next(z for z in a if z)<0:d=-d
    return tuple(z//d for z in a)
def kernel_basis(U):
    K=list(range(4));F=list(range(4,8));A=[[U[i][j] for i in K] for j in range(4)];D=det(A);assert D
    L=[[0]*4 for _ in range(8)]
    for k,f in enumerate(F):
        L[f][k]=D
        for j,i in enumerate(K):
            R=[r[:] for r in A]
            for h in range(4):R[h][j]=-U[f][h]
            L[i][k]=det(R)
    d=math.gcd(*(x for r in L for x in r));L=[[x//d for x in r] for r in L]
    assert all(sum(U[i][j]*L[i][k] for i in range(8))==0 for k in range(4) for j in range(4))
    return L
def order_fan(U):
    L=kernel_basis(U);A={canon(r) for r in L}
    for i,j in itertools.combinations(range(8),2):
        for s in (-1,1):A.add(canon([x+s*y for x,y in zip(L[i],L[j])]))
    A=sorted(x for x in A if x);rays=set();num=-1;den=1
    for K in itertools.combinations(A,3):
        u=canon(cofactor(K))
        if not u or u in rays:continue
        rays.add(u);v=sorted((abs(sum(x*y for x,y in zip(r,u))) for r in L),reverse=True)
        a=2*sum(v[2:5]);b=sum(v);assert b>0
        if a*den>b*num:num,den=a,b
    d=math.gcd(num,den)
    return {'ratio':[num//d,den//d],'hyperplanes':len(A),'rays':len(rays)}
if __name__=='__main__':
    S=json.load(open(os.path.join(DIR,'stocks.json')))
    summary=[]
    for j,o in enumerate(S):
        P=o['P'];U=P[::2]
        assert len(set(map(tuple,P)))==16
        D=math.isqrt(sum(x*x for x in P[0]))
        assert D>0 and all(sum(x*x for x in p)==D*D for p in P)
        assert all(P[2*i+1]==[-z for z in p] for i,p in enumerate(U))
        T,nA,nB,nC,bc=circ_catalog(U);T0,sup=strict_bank([p+[1] for p in P]);assert T==T0==o['traceMasks'] and len(T)==o['trace']
        assert (nA,nB,nC)==(o['absentByCircuit'],o['antipodalAbsent'],o['circuits'])
        F=safe(T);assert len(F)==o['safe5'] and F[0]==o['firstSafe']
        G={tuple(sorted({i//2 for i in range(16) if t>>i&1})) for t in T};assert all(len(g)==3 for g in G)
        if 'expectedGroups' in o:assert len(G)==o['expectedGroups']
        if 'noBalancedCircuit' in o:assert bc==0
        # Independent geometric pole and physical-power strict banks.
        Tcap,scap=strict_bank([p+[D] for p in P]+[[0,0,0,D,D]])
        R=[]
        for p in P:
            a=D-p[3];assert a>0
            R.append([p[i]*a for i in range(3)]+[-sum(x*x for x in p[:3]),a*a])
        Tball,sball=strict_bank(R+[[0,0,0,-1,0]])
        assert Tcap==Tball==o['physicalBall']['masks']
        BF=safe(Tball);assert len(Tball)==o['physicalBall']['count'] and len(BF)==o['physicalBall']['safe5'] and BF[0]==o['physicalBall']['first']
        rr={'i':j,'primitiveCircuits':nC,'balancedCircuits':bc,'unsignedTriples':len(T),'localCircuitAbsent':nA,'oppositePairAbsent':nB,'unsignedSafe5':len(F),'groupTriples':len(G),'ordinaryTriples':len(Tball),'ordinarySafe5':len(BF),'supportCounts':[sup,scap,sball]}
        if 'fan' in o:
            f=order_fan(U);assert f==o['fan'];rr['fan']=f
        summary.append(rr);print(json.dumps(rr),flush=True)
    print(json.dumps({'MATCH':True,'stocks':len(S),'unsignedLabels':16*len(S),'literalCircuits':sum(q['primitiveCircuits'] for q in summary),'completeUnsignedTripleComparisons':560*len(S),'completeOrdinaryTripleComparisons':560*len(S),'orderFanRays':sum(q.get('fan',{}).get('rays',0) for q in summary)}),flush=True)
