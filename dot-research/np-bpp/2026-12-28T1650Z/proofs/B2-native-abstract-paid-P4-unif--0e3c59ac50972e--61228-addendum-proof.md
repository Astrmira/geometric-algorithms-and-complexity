# Quantitative paid abstract joint phase-chart acquisition boundary from the rank-two three-color Latin-triangle gadgets

**Scope.** Strengthening of the preceding NAV–Graph–B4 exact joint P4/basis-hitting NP-complete representation-search theorem, not a new hardness reduction for native B2 or semantic satisfiability. The same explicit abstract odd-phase-factor dictionaries have a known all-zero exact target. We quantify the minimum number of plane owners that must be paid to obtain a favorable basis. This is a clean comparison to graph 3-coloring defect, without invoking an additional PCP or approximate hardness theorem. No raw/physical inventory or lift.

Recall the construction. Starting with graph G, attach a private K_{4,4,4} block per original vertex, sharing only its root, forming G^+. Every coloring of G extends to each helper block properly using the root's color on its part and the other colors on the other parts. Each helper block's chosen Latin triangles (a_i,b_j,c_{i+j mod4}) partition its edges, and every augmented vertex belongs to exactly four selected triangles; the selected triangles over all blocks are edge-disjoint.

For each augmented graph vertex v use an independent rank2 direct-sum phase-normal block U_v with three nonzero color lines l_v^0,l_v^1,l_v^2. Factor planes are the local U_v and, for every G^+ edge uv and color c, the cross plane span(l_u^c,l_v^c). Its only possible mixed nonzero line is l_u^c+l_v^c. The actual abstract odd row testers choose the same nonzero forbidden evaluations as in the prior proof: local values (0,1,1) on the three nonzero lines, cross values1 on both endpoint lines. Thus every semantic phase dictionary is true exact YES at zero (and no raw incidence matrix compiler is claimed).

Let P_miss denote the number of plane owners missed (not hit by a basis line) by an arbitrary invertible basis B of the whole direct-sum space. For joint mixed P4 representation search, let P_paid denote the number of plane owners removed so that one common tag tuple preserves every retained actual factor. Every retained P4-admissible rank2 factor must have a hit plane (prior C4 classification), so P_paid>=P_miss for that basis. The uniform AND subclass is a special case.

## 1. Deficiency count yields a quantitative mixed-axis penalty

Let n'=number of augmented vertices. Put

    delta_v = 2 - |B intersect U_v|  in {0,1,2},
    Delta = sum_v delta_v.

Basis independence implies at most two vectors in each two-dimensional U_v, and these local intersections count disjoint actual axes. Since the whole basis has size 2n', the number of its mixed/nonlocal vectors is EXACTLY Delta. An axis not lying in any U_v counts as mixed even if its support has more than two blocks.

Say color c is omitted at v if l_v^c is not literally one of the local basis axes. The number of omitted colors at v is

    3 - |B intersect U_v| = 1+delta_v.

Consider one selected Latin triangle T. Its total omitted-color incidences over the three vertices are 3+sum_{v∈T}delta_v. For a color c, let m_c∈{0,1,2,3} be how many of its vertices omit c. Each pair of such vertices is an edge of the triangle and yields a cross plane with BOTH endpoint lines omitted. The number of distinct such conflicting edge-color planes in T is exactly sum_c binom(m_c,2). Since binom(m,2)>=m−1 for every positive integer m, and there are at most three used colors,

    sum_c binom(m_c,2)
       >= sum_c m_c - |{c:m_c>0}|
       >= (3+sum_{v∈T}delta_v)-3
       = sum_{v∈T}delta_v.                               (1)

This counts all repeated omissions, not merely one from a deficient triangle. Sum over the chosen Latin triangles. Every augmented vertex belongs to four of them and their edges are all disjoint. Therefore these helper-block triangles contain at least

    4 Delta

distinct conflicting **edge-color planes**. Distinct edges use different pairs of direct-sum blocks; distinct colors on one edge give distinct nonzero endpoint projections. Consequently all their respective mixed lines l_u^c+l_v^c are distinct. With both endpoint lines absent, such a plane is hit ONLY if that unique mixed line is a member of the basis (linear-span membership does not suffice). At most Delta of all these distinct conflicting planes can be hit by the Delta mixed axes available. Hence

    P_miss >= 3 Delta,
    Delta <= P_miss/3.                                    (2)

This is a true quantitative strengthening of the zero-paid deficiency-triangle argument, and includes vertices having even zero local axes (their delta=2, omissions3).

## 2. A coloring extracted from ANY basis with few missed planes

At each original vertex choose arbitrarily one of its omitted colors (at least one, because at most two local axes). This gives an actual 3-color assignment of the original graph, not necessarily proper.

Every monochromatic original graph edge uv of chosen color c has a conflicting cross plane span(l_u^c,l_v^c) because both chosen colors were omitted at their endpoints. That plane is either missed, or hit by its unique mixed sum basis vector. Distinct original edges give distinct such planes and distinct mixed vectors. Thus the number m_bad of monochromatic original edges in this coloring is at most

    m_bad <= (#missed cross planes on original edges)
                  + (#mixed axes)
            <= P_miss + Delta
            <= (4/3) P_miss,

using (2). The coloring extraction is deterministic polynomial time and uses any given basis, regardless of its tag compatibility. If some planes were paid to obtain a P4-compatible basis on retained factors, P_miss<=P_paid and this same bound applies.

## 3. Conversely a coloring of small defect gives a paid uniform AND basis

Take any coloring of the original graph with m_bad monochromatic edges. Extend it to all helper block vertices by proper tripartite coloring as above; helper edges have no monochromatic defects. In every local rank-two block choose the two color lines other than that vertex's assigned color. Their direct sum is a global basis. The local plane U_v is hit. For every edge and color, its cross plane is hit iff the endpoints do not both omit that color. Thus precisely ONE cross plane is missed per monochromatic original edge, and none on other edges. Hence P_miss=m_bad for this basis.

Pay those m_bad missed planes. Tag every basis axis by AND. Exactly the earlier preservation proof applies to every retained row:
* local plane's forbidden values (0,1,1) on its three lines give a nonzero forbidden binary word on the chosen axes, preserved by AND;
* cross plane with both endpoint axes chosen forbids(1,1), AND preserves;
* cross plane with one omitted endpoint expresses that line as the sum of its two selected local axes, and the chosen endpoint is a strong guard at forbidden1; conditional residual allowed parity0 is equality of the two other actual phase bits, preserved by identical AND on them.
No retained cross row has both endpoint lines omitted. Thus a common uniform AND tag tuple preserves all retained actual abstract factors, paying exactly the monochromatic defect count, regardless of the graph coloring quality.

Let OPT_mono be the minimum monochromatic edges of a 3-color assignment of G, OPT_miss the minimum missed plane count over all bases of the constructed dictionary, OPT_P4 the minimum paid owners to admit one basis with common P4 tags on retained factors, and OPT_A the same with uniform AND. The two directions prove

    (3/4) OPT_mono <= OPT_miss <= OPT_P4 <= OPT_A <= OPT_mono.    (3)

In particular zero paid is equivalent to proper 3-colorability as already proved. More generally this is a direct constant-factor cost relation between approximate **representation acquisition** and graph coloring defects, with polynomial mapping and extraction. Any independently established graph defect gap transfers with these explicit constants and linear-sized construction, but this note does not rely on or reassert a PCP/gap hardness theorem. The known semantic zero phase target remains exact for every original constructed row, including paid ones. Thus this is not a fixedgap native B2 instance hardness or an obstacle to computing the semantic target; no physical compiler or highgirth transfer is claimed.

**Independent peer:** Graph verified the quantitative deficiency sum, distinct mixed-edge support count, arbitrary omitted-color extraction, and converse uniform AND retained-row cases. The original exact gadget and uniform AND basis proof were already independently checked by Graph and B4. No raw or sampled stock.
