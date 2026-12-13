from itertools import product, combinations
from fractions import Fraction as F
from collections import Counter
import json,random

def layer(n, cuts, extras=True):
    L={0}
    for a,b in zip(cuts,cuts[1:]):
        for i in range(a,b):
            for j in range(i+1,b+1):L.add(((1<<(j-i))-1)<<i)
    return {z|(1<<i) for z in L for i in range(n)}|L if extras else L

def all_worlds(n,parts,extras=True):
    A={0}
    for p in parts:
        Q=layer(n,p,extras)
        A={a|q for a in A for q in Q}
    return A

def exact_tau(Q,n,r):
    heavy=[x for x in Q if x.bit_count()>=r]
    return min(z.bit_count() for z in range(1<<n) if all(z&x for x in heavy))

def random_replay():
    R=random.Random(91); steps=0; local=0
    for t in range(65):
        n=R.randint(3,9);k=R.randint(1,4)
        parts=[[0]+[i for i in range(1,n) if R.randrange(2)]+[n] for j in range(k)]
        Q=all_worlds(n,parts);P=all_worlds(n,parts,False)
        maximum=sorted([max(b-a for a,b in zip(p,p[1:])) for p in parts],reverse=True)
        for h in range(1,k+1):
            B=sum(maximum[h:])+k
            for r in range(B+1,n+1):
                step=(r-1-B)//h+1; mask=sum(1<<(i-1) for i in range(step,n+1,step))
                assert all(mask&q for q in Q if q.bit_count()>=r)
                assert exact_tau(Q,n,r)<=n//step
                steps+=1
        # For every forbidden S, independently verify the refined-cell gaps can each be assigned to a different layer.
        cuts=sorted(set().union(*parts))
        for S in range(1<<n):
            gaps=[]
            for a,b in zip(cuts,cuts[1:]):
                tail=0
                for i in range(a,b):
                    if S>>i&1:gaps.append(tail);tail=0
                    else:tail|=1<<i
                gaps.append(tail)
            gaps=sorted(gaps,key=int.bit_count,reverse=True)[:k]
            q=sum(gaps)
            assert q in P and not (q&S)
            assert len([g for g in gaps if g])<=k
            local+=1
    return steps,local

def menu():
    C=1; f=F(3,4)
    AA=[F(49,100), F(16,25), F(99,100)]
    H=[C//x for x in AA]
    U=[-(-f*h//1) for h in H]
    assert H==[2,1,1] and U==[2,1,1]
    def cost(J):
        return sum(max(AA[i] for i in J if U[i]>=l) for l in range(1,1+max(U[i] for i in J)))
    assert cost([0,1,2])==F(37,25)>1
    assert max(cost([0]),cost([1,2]))==F(99,100)<1
    return {'threshold_exponents':[str(x) for x in AA],
            'required_active_layers':U,'union_cost':str(cost([0,1,2])),
            'minimum_menu':2}
if __name__=='__main__':
    a,b=random_replay()
    print(json.dumps({'finite_rank_skip_certificates':a,'finite_gap_witnesses':b,'skyline_example':menu()},
                     sort_keys=True,indent=2))
