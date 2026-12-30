# C2: short-pair inventory obstructs low-codegree high-degree switch-table lower constructions

The sharp lower constructions in current main use extremely high-precision digit/switch tables. This is a new codegree obstruction on their *designated collecting trace families*, independent of their geometric coordinate precision. It extends the adjacent-pair type of obstruction in main note 25 to the actual multistage switched/digit lower table. It does not assert that every arbitrary ball trace on the resulting stock is a designated collecting trace.

## 1. Multistage address model

There are d digit positions with radices m_i>=2, total full inventory n=prod_i m_i. Each actual original label h starts at its address (h_1,...,h_d). At stage i its current address is (h_{>=i},v_{<i}), with the previously processed output digits v_1,...,v_{i-1}. Each line with all coordinates except i fixed uses a permutation of its m_i positions. Thus at every stage the map from original labels to current addresses is a bijection; each stage-i line contains exactly m_i full-inventory labels before any deletions.

A query is specified by a complete input address a and output address t. At stage i it visits the line L_i(a,t) with a_{>i},t_{<i} fixed, and may collect some labels on that line. The actual main switch rule (09-switch.tex Equation rule) and the permutation-following/identity rules (10-exchanges.tex) are special cases. We only use that each collected label is on its designated query line. If a label could be collected multiple times, assign it to one collecting stage; in the actual main switch construction labels collected at different stages are distinct by their highest differing input digit.

Retain any N<=n original labels, with no restriction on the retained set. A trace may be an arbitrary subset of the labels collected by some query, so the conclusion is also valid for arbitrary truncations/subtraces. Let a family consist of distinct such traces, each of size at least k>=2, with pair-codegree <=L (count actual distinct traces, not duplicate query descriptions).

Let m_hit be the largest radix of a stage at which any label of any trace in this family is assigned as a hit. This allows enormous inactive digits, such as copy selectors that collect no labels.

## 2. The fixed candidate pair inventory

Given a retained label p appearing on a query line at stage i, that line is determined by p's actual current address with coordinate i removed. For a later visited line at stage j>=i, the input suffix a_{>j} is already fixed by the original a_{>i}. The output prefix t_{<j} extends the already fixed t_{<i} by the freely chosen digits i,...,j-1. Therefore there are at most prod_{s=i}^{j-1}m_s possible later lines, and each contains at most m_j labels. The number of possible distinct retained partner labels q that can appear together with p at these two stages of any one query path is at most

  prod_{s=i}^j m_s.

This uses only the global stage bijections, and is valid for arbitrary line permutations at all stages, inclusion or not of identity/permutation-following-only steps, and arbitrary retained subsets.

Define the inclusive logarithmic length of stage interval [i,j] to be

  ell(i,j)=sum_{s=i}^j ln m_s.

For any theta>0, form an undirected graph G_theta on the retained stock: connect distinct labels if they can be on visited query lines at two stages in some order with ell(i,j)<=theta. The count just proved gives

  |E(G_theta)| <= N d floor(theta/ln 2) exp(theta),        (1)

with the convention zero if no such interval exists. Indeed for each first label and first stage there are at most floor(theta/ln 2) possible last stages (all radices at least two); for each such interval the partner count is at most exp(theta). Counting ordered pairs and multiple interval descriptions only increases this upper bound. One may replace the floor by min(d,floor(theta/ln 2)). Also the d factor can count only first stages that actually contribute assigned hits in the family. In the later threshold formula ln n can be replaced by the largest log-span of the interval between the first and last assigned hits of any trace in this group; the same telescoping proof shows this sharper bound. These optional refinements are useful when a huge full inventory has many dormant exterior digits, but must be verified for the specific path family.

## 3. Every large trace has many short candidate pairs

Take any trace A of size K>=k, and sort its distinct hit labels by assigned nondecreasing stage i_1<=...<=i_K, breaking ties arbitrarily. Its K-1 consecutive hit pairs are distinct unordered pairs. The exact telescoping identity

  sum_{l=1}^{K-1} ell(i_l,i_{l+1})
    = sum_{s=i_1}^{i_K} ln m_s + sum_{l=2}^{K-1} ln m_{i_l}
    <= ln n + (K-2) ln m_hit

also holds for repeated stage indices. For

  theta=2(ln n/(k-1)+ln m_hit),

at least (K-1)/2 of these adjacent pairs have inclusive length <=theta by Markov's inequality. Each of those is an actual edge of the fixed G_theta.

Double-count these short pairs over all M distinct traces. Because each is contained in at most L traces, irrespective of which consecutive description is used, we obtain

  M <= 2 L |E(G_theta)|/(k-1)
    <= [2 L N d/(k-1)] floor(theta/ln 2) exp(theta).        (2)

In fact only the pair-codegree bound on edges of G_theta is needed.

If all traces have exactly k labels, their average incidence degree d_avg=kM/N is bounded by

  d_avg <= 2 L d k/(k-1) floor(theta/ln 2) exp(theta).

More generally summing the actual bound (K-1)/2 yields total incidence degree O(L |E(G_theta)|/N) for a family of variable-size traces with minimum k>=2.

For k=Theta(ln N), ln n=O(ln N), and m_hit=N^{o(1)}, equation (2) gives M<=L N^{1+o(1)} and average degree <=L N^{o(1)}. In the fixed-radix case theta=O(1), d=O(ln N), hence M=O(LN) and average degree O(L ln N); the latter logarithm is still present because each trace contains Theta(ln N) labels. One must not confuse the linear trace count with a constant incidence-degree bound. For polylogarithmic active radices this upper is near-linear with explicit polylogarithmic overhead. It rules out any polynomial average degree when pair-codegree <=N^{o(1)}. No assumption about the encoded stock coordinates' bit complexity enters.

## 4. Multi-group version for the critical profile

Main's critical-window construction allows a query to choose at most b groups independently, but their stock labels are disjoint. Suppose every group's table has full inventory <=n_max, digit depth <=d_max, and every hit-contributing radix across groups <=m_hit. Let the total retained stock across all groups be N and consider distinct traces of minimum size k>b. For one trace of size K, list its assigned hits in each nonempty group. The total number of consecutive within-group pairs is K-g', where g'<=b is the number of nonempty selected groups. Their total inclusive logarithmic length is at most

  b ln n_max + K ln m_hit.

Consequently for the common threshold

  theta=2[b ln n_max/(k-b)+(k/(k-b)) ln m_hit]

at least (K-b)/2 pairs in the trace are on its within-group short graph. Indeed K/(K-b)<=k/(k-b), and K-g'>=K-b. Sum (1) over groups to get the same bound N d_max floor(theta/ln 2) exp(theta) on the disjoint union of their short graphs. Hence

  M <= [2 L N d_max/(k-b)] floor(theta/ln 2) exp(theta).   (3)

For fixed b, k=Theta(ln N), logarithmic n_max and subpolynomial active radices this is again L N^{1+o(1)}. This covers both the original geometric switch-table lower implementation and any exact geometric transfer of the same finite incidence tables, including the local hypersurface profiles. It requires no assumptions about how group angles or coordinates are encoded.

## 5. Strict clone-and-thinning extension

Suppose the designated lower traces are first replicated by making any number of distinct nearby clones of each original label while preserving the strict finite table, and are then restricted to an arbitrary retained subset of those clones. Each designated trace contains all surviving clones of any original label it collects. Call a retained original label multi if at least two clones survive, and singleton otherwise. Every surviving clone of a multi original has a fixed distinct surviving mate that occurs in every designated trace containing it. A family of pair-codegree <=L consequently has at most L occurrences of each such clone, so total multi-clone incidences are <=LN.

For traces of size >=k, those containing at least half their actual hit count in multi-clone hits number at most 2LN/k and have total incidence count at most 2LN. Every remaining trace contains at least half its own hits, in particular at least k/2, as singleton-original hits following the original collecting path(s). Their total actual incidence count is at most twice their singleton incidence count. Apply the preceding short-graph proof to those singleton hits only, with the corresponding reduced threshold ceil(k/2), original full inventories and active-radix bounds. This is legitimate even if restricting to singleton hits produces duplicate subsets: we count the original distinct traces and their pair-codegrees, not distinct singleton subsets. The short pairs are literal singleton clone labels, therefore their count ceiling L still applies.

Thus arbitrary thinning of strict clone constructions, and the addition of spare labels outside the designated tests, cannot restore a polynomial average degree with subpolynomial pair-codegree at k=Theta(ln N), under the same logarithmic-inventory/subpolynomial-active-radix conditions. If the user selects arbitrary proper subtraces that discard only some surviving clones of one original on a query-dependent basis, this mate argument is not promised; the un-cloned/truncated path statement in sections 1–3 remains separate.

## 6. Main context and scope

For the main dense switch proof `09-switch.tex`, the copy digit initially used to isolate one copy can have large radix but is inactive (equal input/output collects nothing). The other radices are fixed for the leading-coefficient argument. The critical sparse version again uses fixed radices after parameters are chosen. For `10-exchanges.tex`'s finite polylog-threshold construction the active radices are powers of a polylogarithmic H and the original full inventory has logarithm O(ln N) in the regime under consideration. These all meet the conditions of the bounds above. Similar claims about infinite-sequence variants must separately check their local full-inventory size relative to the retained N; this theorem states the needed quantitative condition, not an unconditional assertion about those variants.

This gives a direct combinatorial reason the sharp known high-precision lower-table construction does not itself realize the *different* C2 route of a logarithmic-size uniformly low-pair-codegree family with polynomially large average degree. It complements main note 103's coordinate-bit obstruction: the present one does not restrict bit length but restricts the trace family to actual switch collecting paths (or their suitable truncations/clones). The total family may still require large strong nets, as the main sharp lower proves. Other balls on the same encoded stock may have traces outside the designated collecting family; no bound on those arbitrary traces is claimed.

The companion replay reconstructs literal arbitrary-permutation layer tables, enumerates designated switch traces and independent truncations on retained stocks and selectable groups, and independently compares the candidate short-pair inventory against actual query-path co-occurrence, the per-interval partner bound, consecutive-pair length identity, actual pair-codegree counts, and the strict clone mate charging argument.

The finite replay includes a nontrivial short inventory on n=64, retained N=55, k=5 with threshold product 32: the fixed graph has 1107 edges rather than all 1485 pairs; each of the eight full distinct 5-heavy traces supplied four actual short consecutive pairs. The larger group and clone controls also exercise arbitrary stock deletions and arbitrary stage permutations. The true sphere control is a one-digit valid suffix-switch table on an actual circular cylinder with fixed unit-radius balls; the multistage combinatorial path controls are independent of it, as the theorem itself is combinatorial once the trace realization has been established.
