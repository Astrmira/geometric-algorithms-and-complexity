# Head erasure: a single binary roster for the full polynomial band

**Abstract, not yet a three-dimensional ball realization.** Compare [tail widening](../c1-widening-holes/README.md), which merges cells at exactly the wrong end of the horizontal word for this argument. No labels, weights or coordinates of the roster change with the threshold. The traces themselves ask for middle substrings, not just a larger fixed-axis interval.

For d≥2 take every label (i,x,y), 1≤i≤d, where x is an i-bit word and y a (d−i)-bit word. Every nonempty word must end in 0. The label count is N₀=(d+1)2^{d−2}. A query (a,s,t) for integer 0≤a<d and d-bit words s,t takes exactly the labels satisfying

    i>a,    x[a+1:i]=s[a+1:i],    y=t[1:d−i],

with one-based inclusive indices. In particular one erases a **leading** bits even if i changes along the same query. A single s must work for every i in that query.

Fix a and set h=d−a. After forgetting x[1:a], the active subroster i>a consists of exactly 2^a copies of each even-switch block of depth h with horizontal length i−a≥1. The vertical length is d−i=h−(i−a), and the final zero of every nonempty word survives. It is precisely the table of [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) with horizontal length zero omitted. It has L=(h+1)2^{h−2} underlying labels. Each depth-h grid test is a query here by using the h-bit horizontal coordinate for s[a+1:d] and the h-bit vertical coordinate for t[1:h]. No inactive label hits.

For any selection of fewer than L/2 sites project its active part to the underlying blocks. By the parity-path partition there are 2^{h−1} grid tests avoiding them and covering all the unselected blocks. To recall why, at every interior level, in each pair of horizontal siblings times each pair of vertical siblings mark the two diagonal entries containing the even-even entry if it is unselected, the other diagonal otherwise. At endpoint levels mark exactly one of each sibling pair with the same decision for the even entry, treating absent entries as unselected. Across adjacent levels, deleting the last horizontal or vertical digit projects the respective marked rosters bijectively onto the same intermediate addresses. Link by those addresses. Each path determines one pair of full words by its longest prefixes, and each test meets exactly its own path. Thus some avoiding query hits more than

    2^a L / 2^h = (h+1)2^{a−2}

sites. Consequently τ_k≥L/2 whenever k≤(h+1)2^{a−2}. This argument concerns a strong net (the chosen sites are labels, not grid cells).

For arbitrary large N take largest d with N₀≤N and add permanently inactive sites. Then N₀>N/3. For any fixed 0<α<1 and integer 1≤k≤N^α take a minimal with k≤(d−a+1)2^{a−2}. Such an a exists and a≤(1+α)d/2 for all sufficiently large d by exponential growth. At a=0 the lower bound is N₀/2; otherwise (h+2)2^{a−3}<k gives

    L/2 = N₀(h+1)/(2(d+1)2^a) > N₀(h+1)(h+2)/(16(d+1)k).

In particular the lower bound is Ω_α(min{N,(N/k)log N}) simultaneously throughout this interval, including [N^{1/3},N^{2/3}] when α=2/3. Only fixed polynomial bands away from N are claimed.

## A low-complexity sanity check

The primal VC dimension is at most three. Any shattered set is hit together, so all y words are compatible and no two distinct labels have the same level. In any trace containing the lowest and highest levels of this set, all intermediate y tests are automatic. Each intermediate x is accepted exactly when its last disagreement with the corresponding prefix of the highest x occurs at or before a (last disagreement zero if identical). These interior choices are nested. Two interior labels cannot be included separately in both orders while retaining both extremes. More generally, for an arbitrary subroster and fixed hit extremes, the entire trace grows monotonically with a, after removing the labels whose y words are not prefixes of the lowest-level y. Hence at most one trace of any prescribed size ≥2 per pair of extremes. Neither low VC dimension nor this shallow count supplies the missing geometric representation.

Run python3 -B check.py for finite checks on the common roster, including path partition, erased-clone multiplicity, attained VC dimension and shallow counts.
