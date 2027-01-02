# Arbitrarily large actual own-cut Hall obstructions even when every tested root is absent from all critical endpoints

This is a negative result for a proposed local labeling method, not a counterexample to the full plane-body count.

## 1. Macro obstruction and physical clusters

Use the previously frozen seven-root own-cut Hall obstruction with actual plane coordinates

    (98136,70087),(62386,29988),(76470,54011),(40923,56475),
    (96034,56644),(69751,90881),(22714,12531).

Its three stage scores are (p,q−p,−q). Its original role critical arcs in order, listed as (in-root,out-root), are

    role0: (6,5),(4,4),(0,0);
    role1: (0,3),(2,6),(5,5);
    role2: (3,1),(6,6).

Each of roots X={2,3,6} has the same own-cut active arc index sets ({1,2},{2},{1}), with only two available actual slot triples in union. This is the known genuine own-cut Hall obstruction.

For any integer k>=2, replace every macro root by k³ actual distinct points. Their score offsets are

    ε [i B² (1,1,−2) + j B (−2,1,1) + h (1,−2,1)]

for 0<=i,j,h<k and B>4k. Take ε>0 sufficiently small compared with all finite strict macro-stage separations. All offsets have sum zero, giving actual planar roots. For two offsets in one cluster, their first differing digit dictates the signs of every stage difference, because the smaller terms in absolute value sum to < the minimum leading coordinate magnitude. Therefore the pair is ordinarily comparable in exactly the role of that first differing digit. The role0 maximum ordinary chain has one point from each first digit; no same-first-digit pair is role0-comparable. Similarly a role1 chain must have common first digit and uses at most one per second digit, and a role2 chain common first and second digit. Thus all three local chain maxima are exactly k. Cross-cluster stage orders and all cross ordinary comparisons agree with the macros. If desired, arbitrary sufficiently small further rational perturbations preserve every strict stage comparison and can avoid all finite three-point planarity collinearities.

## 2. Exact aggregation of micro critical tables

At a cut along macro cluster separators (each selected cluster is wholly eligible or wholly absent), the expanded role chain maximum is exactly k times the macro unweighted maximum. The upper bound follows by contracting a micro chain to its sequence of distinct macro labels: those form an ordinary macro chain, and within each cluster at most k micro roots may occur. Conversely each macro chain can take a local length-k chain in each participating cluster, since all cross comparisons agree.

For each role, sum its micro critical mixed differences over the consecutive block of input ranks belonging to macro cluster u and consecutive block of output ranks belonging to macro cluster v. The mixed differences telescope to the four cut-corner values at the macro cluster separators, and hence equal k times the macro critical mixed difference M_r(u,v). This proves exact aggregated arc mass, including zero macro arc entries. Because the expanded stock is strict-stage and unit, each micro critical arc has mass one; every old positive macro arc therefore has exactly k micro arcs over it, and every macro-zero pair has none. The three expanded critical arc counts are respectively 3k,3k,2k.

If a micro critical arc is active at a root of macro cluster x's own cut, its input macro label has stage rank >=x and its output macro label has rank <=x in the corresponding stage (because macro orders are preserved). Thus its contracted macro arc is active at x's old own cut, even when an endpoint macro label equals x. Consequently every micro slot active at the own cut of any root in the three clusters X projects to one of the two old macro slot triples above. Each of those old slot triples has at most k³ possible micro combinations, by the exact arc aggregation. No assertion that all combinations are compatible is needed for the upper bound. Thus the union of all available own-cut micro slots for roots in X clusters has size at most 2k³.

## 3. Remove all endpoint roots; Hall still fails

Call a root unmarked if it is absent from EVERY critical arc endpoint in all three roles. The number of marked roots in the entire expanded stock is at most the number of endpoint occurrences, 2(3k+3k+2k)=16k. There are 3k³ roots in the three macro clusters X, so at least 3k³−16k of them are unmarked. When k>=5 this is strictly greater than 2k³. Their union of own-cut slots is no larger than the union just bounded. Thus Hall fails for the actual unmarked subset for every k>=5, giving an unbounded family of genuine geometric failures of even this strengthened local method. Nonlocal slot eligibility is necessary.

There is no need to infer anything about the full body lower bound. For the explicit k=5 control the expanded stock has 875 roots and actual volume 1,375 >875: it is not a direct-count failure.

## 4. Standalone exact control

Scale macro scores by 1,000,000 and use integer offsets with B=32 and k=5. The checker independently computes all actual rank tables via a suffix-start Fenwick longest-chain method (not a macro aggregation assumption), extracts all unit critical arcs, verifies exact aggregated endpoint pairs and their counts, and constructs the union of own-cut slots of unmarked selected roots. Observed: 875 actual distinct roots, critical arc counts 15,15,10 and exact old arc aggregation 5 each, 60 distinct marked roots overall, 345 unmarked roots in the three X clusters, only 250 own-cut slots in their neighborhood, and full volume 1,375. All exact assertions pass.
