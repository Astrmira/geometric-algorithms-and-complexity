from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import random,json
R=random.Random(19261229); out=Counter()
def noedge(k,S,p):
    a,b=F(1),F(0)
    for i in range(1,k+1):
        t=F(1) if i in (1,k) else p
        if i in S: a,b=a*(1-t),b*(1-t)+a*t
        else: a,b=a+b*t,b*(1-t)
    return a+b
for t in (2,3,4,5):
    k=t**5;p=F(1,t**3);B=t**3
    blocks=[range(a,min(a+B,k)) for a in range(2,k,B)]
    d=len(blocks)
    assert d<=2*k*p
    for trial in range(15):
        u=R.randrange(4*d+4,k+1)
        S=set(R.sample(range(1,k+1),u));up=len(S-{1,k})
        assert up>=2*d and up*2>=u
        counts=[len(S.intersection(b)) for b in blocks]
        pairs=sum(v*(v-1)//2 for v in counts)
        assert pairs>=F(u*u,32*k*p)
        pf=F(1)
        for b,v in zip(blocks,counts):
            if v>=2:
                prob=F(v*(v-1),2)*p*p*(1-p)**(len(b)-2)
                assert prob>=F(v*(v-1),16)*p*p
                pf*=1-prob
                out['exact_block_events']+=1
        f=noedge(k,S,p)
        assert f<=pf
        out['exact_local_probability_controls']+=1
    exp=sum(F(k-2-gap)*p**4*(1-p)**(2*(gap-1)) for gap in range(1,k-2))
    assert exp<=k*p**3
    out['exact_common_interior_expectations']+=1

def edges(a):return set(zip(a,a[1:]))
def has(a,S):return any(x in S and y in S for x,y in zip(a,a[1:]))
for t,rep in ((2,8),(3,2)):
    m=t**4;k=t**5;pden=t**3
    for trial in range(rep):
        orig={};ref={}; A=[{1,k} for _ in range(m)]
        for i in range(m):
            count=Counter()
            for j in range(m):
                if i==j:continue
                a=[1]+[x for x in range(2,k) if R.randrange(pden)==0]+[k]
                orig[i,j]=a
                count.update(zip(a,a[1:]))
            mark={e for e,n in count.items() if n>=2 and e[1]-e[0]>=2}
            for a,b in mark:
                if a!=1 and b!=k: A[i].update((a,b))
            out['marked_nonadjacent_edges']+=len(mark)
            out['interior_affected_endpoints']+=len(A[i])-2
            count2=Counter()
            for j in range(m):
                if i==j:continue
                old=orig[i,j]; new=[1]
                for a,b in zip(old,old[1:]):
                    if (a,b) in mark: new.extend(range(a+1,b+1))
                    else:new.append(b)
                assert new==sorted(set(new)) and new[-1]==k
                E=edges(new);O=edges(old)
                assert O-mark<=E and not E&mark
                assert all(b-a==1 for a,b in E-O)
                assert all(e in E for e in O if not set(e)&A[i])
                ref[i,j]=new;count2.update(E)
                out['literal_path_refinements']+=1
                out['original_edge_preservation_checks']+=len(O)
            assert all(b-a==1 or n==1 for (a,b),n in count2.items())
            out['temporal_longedge_uniqueness_checks']+=len(count2)
        # The independent-set transfer verified on nontrivial constructed samples.
        for z in range(10):
            S=[{x for x in range(1,k+1) if R.randrange(3)==0} for _ in range(m)]
            for i,j in combinations(range(m),2):
                if has(ref[i,j],S[i]) and has(ref[j,i],S[j]):
                    # Delete an endpoint of each fully selected edge in one direction.
                    for a,b in zip(ref[i,j],ref[i,j][1:]):
                        if a in S[i] and b in S[i]: S[i].remove(b)
            S0=[s-a for s,a in zip(S,A)]
            for i,j in combinations(range(m),2):
                assert not(has(ref[i,j],S[i]) and has(ref[j,i],S[j]))
                assert not(has(orig[i,j],S0[i]) and has(orig[j,i],S0[j]))
                out['literal_independence_transfer_pairs']+=1
            out['literal_independent_samples']+=1
        out['random_system_controls']+=1
print(json.dumps(out,indent=2,sort_keys=True))
