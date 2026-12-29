from fractions import Fraction as F
from itertools import combinations, product
from collections import Counter
import random, json
R=random.Random(20261229)
out=Counter()

def paths(k):
    if k==1: return ()
    active=[1]+[i for i in range(2,k) if R.randrange(2)]+[k]
    return tuple(zip(active,active[1:]))

def samples(k,L):
    if k<2*L: return [(1,)]
    return list(product(*(range(2*r*L+1,(2*r+1)*L+1) for r in range(k//(2*L)))))

# Literal Cartesian-product sample expectation and groupwise-factorized expectation.
for seed in range(60):
    m=2+seed%3; L=1+seed%4
    k=[R.randrange(1,13) for _ in range(m)]
    S=[samples(n,L) for n in k]
    P={(i,j):paths(k[i]) for i in range(m) for j in range(m) if i!=j}
    for i in range(m):
        for z in S[i]:
            assert len(z)*4*L>=k[i]
            assert all(b-a>=L+1 for a,b in zip(z,z[1:]))
            assert len(z)<2 or not (1 in z and k[i] in z)
            out['local_block_samples']+=1
    ex={}
    for (i,j),p in P.items():
        assert sum(b-a for a,b in p)<=k[i]-1
        assert sum(b-a>=L+1 for a,b in p)*(L+1)<=k[i]-1
        exact=sum(sum(set(e)<=set(z) for e in p) for z in S[i])
        ex[i,j]=F(exact,len(S[i]))
        direct=sum(F(1,L*L) for a,b in p if any(a in z and b in z for z in S[i])) if k[i]>=2*L else F(0)
        assert ex[i,j]==direct<=F(k[i]-1,(L+1)*L*L)
        out['exact_path_moments']+=1
    edges=[]
    for i,j in combinations(range(m),2):
        for e,f in product(P[i,j],P[j,i]):
            edges.append(frozenset([(i,x) for x in e]+[(j,y) for y in f]))
    assert len(set(edges))==len(edges)
    raw=0; cases=0; best=0
    for z in product(*S):
        A=set((i,x) for i,p in enumerate(z) for x in p)
        B=sum(e<=A for e in edges)
        B2=sum(sum(set(e)<=set(z[i]) for e in P[i,j])*sum(set(f)<=set(z[j]) for f in P[j,i]) for i,j in combinations(range(m),2))
        assert B==B2
        # Explicit delete-one procedure, not a numerical estimate.
        A2=set(A)
        for e in edges:
            if e<=A2: A2.remove(min(e))
        assert not any(e<=A2 for e in edges)
        assert len(A2)>=len(A)-B
        best=max(best,len(A2))
        out['literal_cartesian_samples']+=1
        out['literal_fourset_checks']+=len(edges)
        raw+=B; cases+=1
    ef=sum(ex[i,j]*ex[j,i] for i,j in combinations(range(m),2))
    assert F(raw,cases)==ef<=F(sum(k)**2,2*L**6)
    assert best>=F(sum(k),4*L)-F(sum(k)**2,2*L**6)
    out['nonuniform_banks']+=1

# Exact path no-edge probability by a two-state Markov recurrence.
def noedge(k,S,h):
    p=F(2**h,4*k); a,b=F(1),F(0)
    for i in range(1,k+1):
        t=F(1) if i in (1,k) else p
        if i in S:
            a,b=a*(1-t), b*(1-t)+a*t
        else:
            a,b=a+b*t,b*(1-t)
    return a+b

def control(k,ss,literal=False):
    S=sorted(ss); u=len(S); h=u.bit_length()-1
    p=F(2**h,4*k)
    good=[(a,b) for a,b in zip(S,S[1:]) if (b-a)*u<=4*k]
    assert len(good)*2>=u
    used=[]
    for a,b in good:
        if not used or used[-1][1]<a: used.append((a,b))
    assert len(used)*4>=u
    prod_fail=F(1)
    for a,b in used:
        prob=(F(1) if a==1 else p)*(F(1) if b==k else p)*(1-p)**(b-a-1)
        assert prob>=F(u*u,512*k*k)
        prod_fail*=1-prob
        out['exact_short_gap_events']+=1
    f=noedge(k,set(S),h)
    assert f<=prod_fail<=(1-F(u*u,512*k*k))**len(used)
    if literal:
        ff=F(0)
        SS=set(S)
        for flags in product((0,1),repeat=k-2):
            A=[1]+[i for i in range(2,k) if flags[i-2]]+[k]
            if not any(a in SS and b in SS for a,b in zip(A,A[1:])):
                w=p**sum(flags)*(1-p)**(len(flags)-sum(flags))
                ff+=w
            out['literal_bernoulli_path_atoms']+=1
        assert f==ff
    out['exact_local_probability_states']+=1

for k in range(8,13):
    for u in range(8,k+1):
        for S in combinations(range(1,k+1),u):
            control(k,S,literal=(k<=10))
for k in (16,24,32,50,80,120,180):
    for z in range(60):
        u=R.randrange(8,k+1)
        control(k,R.sample(range(1,k+1),u))
print(json.dumps(out,indent=2,sort_keys=True))
