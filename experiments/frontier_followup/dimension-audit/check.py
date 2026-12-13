"""Independent checks of the distinct-distance extension/obstruction to note 133.
Run with the checkout root as the first argument. Never modifies the checkout.
"""
from itertools import combinations, product
from functools import lru_cache
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import json
import sys

base=Path(sys.argv[1]) if len(sys.argv)>1 else Path.cwd()
spec=spec_from_file_location('note133',base/'experiments/verify_dimension.py')
old=module_from_spec(spec); spec.loader.exec_module(old)

def d2(p,q):
    return sum((x-y)**2 for x,y in zip(p,q))

def sidon(points):
    N=len(points); C=2*N+1
    b=lambda j:C*j*j+j
    S=b(N)+1
    out=[tuple(S*y for y in x)+(b(j),) for j,x in enumerate(points)]
    ds=set()
    for i,j in combinations(range(N),2):
        oldd=d2(points[i],points[j]); newd=d2(out[i],out[j])
        assert newd//(S*S)==oldd and newd not in ds
        ds.add(newd)
    return out

def bounded_cover(P,s,k):
    # Independent decision on physical distances via demand bit masks.
    n=len(P); targets=[v for v in range(n) if v!=s]
    moves=[sum(1<<j for j,t in enumerate(targets) if d2(P[x],P[t])<d2(P[s],P[t]))
           for x in targets]
    containing=[[m for m in moves if m&(1<<j)] for j in range(len(targets))]
    @lru_cache(None)
    def visit(left,budget):
        if left==0:return True
        if budget==0:return False
        j=min((j for j,t in enumerate(targets) if left&(1<<j)),key=lambda j:len(containing[j]))
        return any(visit(left&~mask,budget-1) for mask in containing[j])
    return visit((1<<len(targets))-1,k)

def source_case(colors,modes=None):
    k=max(colors)
    edges=[(i,j) for i,j in combinations(range(len(colors)),2) if colors[i]!=colors[j]]
    roster=[[i for i,x in enumerate(colors) if x==j] for j in range(1,k+1)]
    ctr=[0,0]
    for r in range(1<<len(edges)) if modes is None else modes:
        missing={e for b,e in enumerate(edges) if r>>b&1}
        K=any(not any(e in missing for e in combinations(sorted(p),2)) for p in product(*roster))
        C=old.make_core(colors,sorted(missing))
        P=sidon([(0,)*len(C[0])]+C)
        assert bounded_cover(P,0,k)==K
        ctr[int(K)]+=1
    return ctr

def globals_no_loses():
    # Two singleton colors, forbidden edge: no clique.
    C=old.make_core([1,2],[(0,1)])
    assert not bounded_cover([(0,)*len(C[0])]+C,0,2)
    Q=sidon(old.make_full(C))
    M=len(C);R=len(Q)-M;K=2*R+2*(R-1)+M*M
    plans=[]
    for s in range(len(Q)):
        if s<M:
            plans.append([j for j in range(M) if j!=s]+[M])
        else:
            near=[j for j in (s-1,s+1) if M<=j<len(Q)]
            plans.append(near+(list(range(M)) if s==M else []))
    for s,nbrs in enumerate(plans):
        assert all(any(d2(Q[x],Q[t])<d2(Q[s],Q[t]) for x in nbrs)
                   for t in range(len(Q)) if t!=s)
    cost=sum(map(len,plans))
    assert cost==2*(R-1)+M+M*M<K
    return {'core_points':M,'source_clones':R,'certified_yes_cost_after_tie_break':cost,'original_no_budget':K}

if __name__=='__main__':
    s=[source_case((1,2)),source_case((1,1,2,2)),source_case((1,2,3)),
       source_case((1,1,2,2,3,3),(0,23,511,2011,4094,4095)),source_case((1,2,3,4))]
    print(json.dumps({'distinct_source_test_no_yes':s,'global_tie_break_false_positive':globals_no_loses()},
                     sort_keys=True,indent=2))
