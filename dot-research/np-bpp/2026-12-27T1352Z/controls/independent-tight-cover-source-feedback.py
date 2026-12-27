#!/usr/bin/env python3
"""Independent exhaustive check of actual source tight-cover witness freedom.
3x3 occurrence rows and pair conflict clauses with distinct private pad variables.
This is a finite max-occurrence-5 control, not balanced exact5 or NP breakthrough.
"""
from itertools import combinations, product
from collections import Counter

rows = [tuple(1+3*i+j for j in range(3)) for i in range(3)]
columns = [tuple(1+3*i+j for i in range(3)) for j in range(3)]
clauses = list(rows)
for c in columns:
    for a,b in combinations(c,2):
        p=10+(len(clauses)-3)//2
        clauses += [(-a,-b,p),(-a,-b,-p)]
assert len(clauses)==21
occ = Counter(abs(l) for c in clauses for l in c)
assert len(occ)==18 and max(occ.values())==5
assert all(len({abs(l) for l in c})==3 for c in clauses)

def lit(w,l):
    return bool(w[abs(l)-1]) == (l>0)

def sat(w, cls):
    return all(any(lit(w,l) for l in c) for c in cls)

actual_targets=0; core_targets=set(); q_core=set(); witness_count=0
for root in product((0,1), repeat=9):
    q_ok=all(sum(root[v-1] for v in c)<=1 for c in columns)
    if q_ok:q_core.add(root)
    core_sat=False
    for pad in product((0,1), repeat=9):
        w=root+pad
        actual_q=sat(w,clauses[3:])
        assert actual_q==q_ok
        if sat(w,clauses):
            actual_targets+=1;core_sat=True
            # Every actual row provider can be selected independently.
            providers=[[v for v in c if lit(w,v)] for c in rows]
            for pick in product(*providers):
                witness_count+=1
                assert len(pick)==3
                assert all(sum(v in pick for v in c)==1 for c in columns)
            assert all(sum(root[v-1] for v in c)==1 for c in rows+columns)
    if core_sat:core_targets.add(root)
# Two legitimate tight disjoint clique covers, both size 3. Their union yields
# row and column exact-one physical implications for the target set.
assert len(q_core)==64 and len(core_targets)==6
assert actual_targets==6*512 and witness_count==actual_targets
# Binary implication from any distinct row occurrence pair with same column.
# Within a row, artificial provider exclusivity is not itself a root conflict;
# verify derived physical exclusivity only for the true targets.
for w in core_targets:
    assert all(not(w[a-1] and w[b-1]) for c in rows for a,b in combinations(c,2))
assert any(any(sum(w[v-1] for v in c)>1 for c in rows) for w in q_core)
print('vars',len(occ),'clauses',len(clauses),'maxocc',max(occ.values()),'Q-core',len(q_core),'exact core',len(core_targets),'full words',actual_targets,'provider witnesses',witness_count)
