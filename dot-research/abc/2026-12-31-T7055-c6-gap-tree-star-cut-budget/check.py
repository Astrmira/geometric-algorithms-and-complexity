from random import Random
from itertools import product
from fractions import Fraction as F
import json
def leaf_case(D,B,r,seed):
    R=Random(seed);rows={():[]};depths={}
    # varying order splits with arbitrary source gap and arbitrary external permutations
    pending=[()]
    while pending:
        p=pending.pop(R.randrange(len(pending)))
        if len(p)==D:continue
        k=B if len(p)<D-1 else R.randint(2,B)
        kids=[p+(j,) for j in range(k)]
        ext=rows.pop(p)
        for q in list(rows):
            idx=rows[q].index(p);bb=kids[:];R.shuffle(bb);rows[q][idx:idx+1]=bb
        for q in kids:
            bb=[c for c in kids if c!=q];R.shuffle(bb);idx=R.randrange(len(ext)+1)
            rows[q]=ext[:idx]+bb+ext[idx:]
        depths[p]=k;pending.extend(kids)
    leaves=list(rows);m=len(leaves)
    group=lambda i,j: next(j[:a+1] for a in range(D) if i[a]!=j[a])
    gbound=boundary=runmax=removed=kept=0
    specs={};safe={}
    for i,cy in rows.items():
        G=[group(i,j) for j in cy];g=len(set(G));Bnds=[z for z in range(m-1) if G[z-1]!=G[z]]
        runs=len(Bnds) or 1;assert runs<=g+D;gbound+=1;boundary+=len(Bnds);runmax=max(runmax,runs)
        # r disjoint partition passes, intervals assigned at most one per pass to each of k labels
        k=2*m+3;S=[[] for _ in range(k)];cover=[0]*(m-1)
        for p in range(r):
            start=R.randrange(m-1);left=m-1;labels=list(range(k));R.shuffle(labels)
            for h in labels:
                if not left:break
                ln=min(left,R.randint(1,max(1,m//3)));I=[(start+q)%(m-1) for q in range(ln)]
                S[h].append(tuple(cy[z] for z in I))
                for z in I:cover[z]+=1
                start=(start+ln)%(m-1);left-=ln
        assert max(cover)<=r
        bad={h for h,L in enumerate(S) if any(len({group(i,j) for j in I})>1 for I in L)}
        assert len(bad)<=r*len(Bnds);removed+=len(bad);specs[i]=S
        good=[h for h in range(k) if h not in bad];good=[h for h in good if h%2==0]
        safe[i]=good;kept+=len(good)
        for h in good:
            for I in S[h]:assert len({group(i,j) for j in I})==1
    # exact probability per retained local label using relevant level and independent child bits
    layer_probchecks=0
    for i,good in safe.items():
        for h in good:
            prob=F(1)
            for slot in range(r):
                if slot<len(specs[i][h]):
                    J=group(i,specs[i][h][slot][0]);L=len(J);assert i[:L-1]==J[:-1] and i[:L]!=J
                    # four equiprobable bits, exactly one keeps source and discards sibling
                    exact=sum(x==1 and y==0 for x,y in product((0,1),repeat=2))
                    prob*=F(exact,4*D)
                else:prob*=F(1,2)
            assert prob>=F(1,(4*D)**r);layer_probchecks+=1
    # independent concrete pruning outcomes; check all intervals for selected labels against all selected macros
    safety_checks=0;selected_total=0
    for _ in range(2000):
        layers=[]
        for slot in range(r):
            l=R.randint(1,D)
            choices={p+(j,):R.randint(0,1) for p,k in depths.items() if len(p)+1==l for j in range(k)}
            layers.append((l,choices))
        retained={i for i in leaves if all(ch[i[:l]] for l,ch in layers)};each={}
        for i in retained:
            A=[]
            for h in safe[i]:
                good=True
                for slot,I in enumerate(specs[i][h]):
                    J=group(i,I[0]);l,ch=layers[slot]
                    if len(J)!=l or ch[J]:good=False;break
                if good:A.append(h)
            each[i]=A;selected_total+=len(A)
        for i,A in each.items():
            for h in A:
                assert all(abs(h-t)!=1 for t in A if t!=h)
                for I in specs[i][h]:
                    for j in I:assert j not in retained;safety_checks+=1
    print(json.dumps(dict(D=D,B=B,r=r,leaves=m,seed=seed,ancestry_bound_checks=gbound,
          group_run_max=runmax,total_group_boundaries=boundary,discarded_crossing_labels=removed,
          safe_local_color_labels=kept,exact_marginal_probability_checks=layer_probchecks,
          pruning_trials=2000,selected_labels_total=selected_total,all_interval_safety_checks=safety_checks),sort_keys=True))
for z in [(2,3,1,1201),(3,2,2,1202),(3,3,2,1203),(4,2,3,1204),(5,2,1,1205)]:
    leaf_case(*z)
