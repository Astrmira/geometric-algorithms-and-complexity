#!/usr/bin/env python3
"""Same predeclared abstract data as graph_3772_pfaffian_count_control.py.
Deterministic half-degree caps; exact truncated ring skew-shift implementation."""
import itertools, random, json
P=101;SEED=20261227;CASES=40;rng=random.Random(SEED)
def det(M):
    A=[r[:] for r in M]; n=len(A); d=1
    for i in range(n):
        k=next((k for k in range(i,n) if A[k][i]%P),None)
        if k is None:return 0
        if k!=i:A[i],A[k]=A[k],A[i];d=-d
        a=A[i][i]%P;d=d*a%P;iv=pow(a,-1,P)
        for j in range(i+1,n):
            b=A[j][i]*iv%P
            for l in range(i+1,n):A[j][l]=(A[j][l]-b*A[i][l])%P
    return d%P
class Ring:
    def __init__(self,caps):self.caps=caps
    def mono(self,e=(0,0),a=1):return {e:a%P} if a%P and all(e[i]<=self.caps[i] for i in range(2)) else {}
    def add(self,A,B):
        C=A.copy()
        for e,v in B.items():
            c=(C.get(e,0)+v)%P
            if c:C[e]=c
            elif e in C:del C[e]
        return C
    def scale(self,A,a):return {e:v*a%P for e,v in A.items() if v*a%P}
    def mul(self,A,B):
        C={}
        for e,a in A.items():
            for f,b in B.items():
                g=e[0]+f[0],e[1]+f[1]
                if g[0]<=self.caps[0] and g[1]<=self.caps[1]:
                    c=(C.get(g,0)+a*b)%P
                    if c:C[g]=c
                    elif g in C:del C[g]
        return C
    def inv(self,A):
        z=A.get((0,0),0);assert z
        zi=pow(z,-1,P)
        n=self.add(self.scale(A,-zi),self.mono())
        acc=term=self.mono()
        for _ in range(sum(self.caps)):
            term=self.mul(term,n);acc=self.add(acc,term)
        out=self.scale(acc,zi)
        assert self.mul(A,out)==self.mono()
        return out
    def pf(self,M):
        A=[[x.copy() for x in row] for row in M];ans=self.mono()
        while A:
            n=len(A);k=next(j for j in range(1,n) if A[0][j].get((0,0),0))
            if k!=1:
                A[1],A[k]=A[k],A[1]
                for row in A:row[1],row[k]=row[k],row[1]
                ans=self.scale(ans,-1)
            a=A[0][1];ans=self.mul(ans,a);iv=self.inv(a)
            A=[[self.add(A[i][j],self.mul(iv,self.add(self.mul(A[1][i],A[0][j]),self.scale(self.mul(A[0][i],A[1][j]),-1))))
                for j in range(2,n)] for i in range(2,n)]
        return ans
results=[];total_cap=total_good=total_bad=total_nonzero=total_nonzero_cases=0
for case in range(CASES):
    D=2 if case%2==0 else 4; L=3+case%3
    A=[[rng.randrange(P) if rng.random()>.2 else 0 for _ in range(2*L)] for _ in range(D)]
    counts=[[rng.randrange(3),rng.randrange(3)] for _ in range(L)]
    tau=[rng.randrange(P) for _ in range(L)]
    pins=[rng.choice([0,0,0,1,-1]) for _ in range(L)]
    caps=tuple(sum(x[i] for x in counts)//2 for i in range(2)); R=Ring(caps)
    expected={}
    for B in itertools.combinations(range(L),D//2):
        bs=set(B)
        if any((p==1 and l not in bs) or (p==-1 and l in bs) for l,p in enumerate(pins)):continue
        cols=[j for l in B for j in (2*l,2*l+1)]
        coef=det([[r[j] for j in cols] for r in A])
        e=(sum(counts[l][0] for l in range(L) if l not in bs),sum(counts[l][1] for l in bs))
        coef=coef*(-1)**(D*(D-1)//2)
        for l in range(L):
            if l not in bs:coef=coef*tau[l]%P
        expected=R.add(expected,R.mono(e,coef))
    n=D+2*L; s=n//2
    M=[[{} for _ in range(n)] for _ in range(n)]
    for i in range(D):
        for j in range(2*L):
            l=j//2
            x={} if pins[l]==-1 else R.mono((0,counts[l][1] if j%2==0 else 0),A[i][j])
            M[i][D+j]=x;M[D+j][i]=R.scale(x,-1)
    for l in range(L):
        x={} if pins[l]==1 else R.mono((counts[l][0],0),tau[l])
        j=D+2*l;M[j][j+1]=x;M[j+1][j]=R.scale(x,-1)
    good=[]; vals=[]; bad=0
    for t in range(P):
        K=[[a.copy() for a in r] for r in M]
        for j in range(0,n,2):
            K[j][j+1]=R.add(K[j][j+1],R.mono(a=t))
            K[j+1][j]=R.add(K[j+1][j],R.mono(a=-t))
        if not det([[x.get((0,0),0) for x in r] for r in K]):
            bad+=1;continue
        good.append(t);vals.append(R.pf(K))
        if len(good)==s+1:break
    assert len(good)==s+1
    answer={}
    for i,t in enumerate(good):
        lam=1
        for j,u in enumerate(good):
            if i!=j:lam=lam*(-u)*pow((t-u)%P,-1,P)%P
        answer=R.add(answer,R.scale(vals[i],lam))
    assert answer==expected,(case,caps,answer,expected)
    k=(caps[0]+1)*(caps[1]+1)
    total_cap+=k;total_good+=len(good);total_bad+=bad;total_nonzero+=len(answer);total_nonzero_cases+=bool(answer)
    results.append({'case':case,'caps':caps,'ring_dimension':k,'good_shifts':len(good),'singular_shifts':bad,'nonzero_coefficients':len(answer)})
out={'scope':'abstract ring audit of same fixed cases, deterministic half-degree caps, not raw','p':P,'seed':SEED,'cases':CASES,'coefficient_slots_checked':total_cap,'good_shifts':total_good,'singular_shifts_skipped':total_bad,'nonzero_coefficients':total_nonzero,'nonzero_cases':total_nonzero_cases,'results':results}
print(json.dumps({k:v for k,v in out.items() if k!='results'},sort_keys=True))
with open('graph_3772_truncated_ring_pfaffian_control_result.json','w') as f:json.dump(out,f,sort_keys=True,indent=2)
