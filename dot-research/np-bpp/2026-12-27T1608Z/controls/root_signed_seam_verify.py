"""Independent exact enumeration of the signed-vs-nonnegative transfer-policy seam control."""
import itertools, json
# 3 left A, 2 left B; 2 right A, 3 right B; splice by 3 disjoint seam edges.
E = {(a,b):b for a in range(3) for b in range(2)}
E.update({(a,b):a-1 for a in range(3,5) for b in range(2,5)})
E.update({(a,a+2):4 for a in range(3)})
assert len(E)==15
assert all(sum(a==i for a,b in E)==3 and sum(b==i for a,b in E)==3 for i in range(5))
assert all(sum(c==i for c in E.values())==3 for i in range(5))
matchings=[]
for p in itertools.permutations(range(5)):
    if not all((i,p[i]) in E for i in range(5)): continue
    counts=[sum(E[(i,p[i])]==c for i in range(5)) for c in range(5)]
    assert counts==[1]*5
    matchings.append(p)
# each color gets signed potentials on A then B; seam via shore imbalance
P=[[0]*10 for _ in range(5)]
P[0][5]=1; P[1][6]=1; P[2][3]=1; P[3][4]=1
P[4]=[1,1,1,0,0,-1,-1,0,0,0]
assert all(sum(p)==1 for p in P)
checks=0
for mask in range(32):
    U=[c for c in range(5) if mask>>c&1]
    u=[sum(P[c][i] for c in U) for i in range(10)]
    assert sum(u)==len(U)
    for (a,b),c in E.items():
        assert u[a]+u[5+b]>=int(c in U)
        checks+=1
seam=[e for e,c in E.items() if c==4]
assert len({a for a,b in seam})==len({b for a,b in seam})==3
# Ordinary nonnegative cover budget 1 impossible since these 3 edge constraints have disjoint endpoints.
print(json.dumps({"actual_triples":len(E),"perfect_matchings":len(matchings),"exact_color_profiles":[1]*5,"closed_set_dual_checks":checks,"nonnegative_seam_cover_lower_bound":3,"signed_seam_cover_total":sum(P[4])}))
