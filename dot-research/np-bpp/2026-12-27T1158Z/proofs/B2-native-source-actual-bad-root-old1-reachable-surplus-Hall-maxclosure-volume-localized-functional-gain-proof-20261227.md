# Actual bad-root reachable surplus Hall: localized target-unknown functional gain

Frozen 2026-12-27. This is a mechanical localization of the functional comparator chunk theorem, removing the need for the global inequality h>a whenever some actual root region has a favorable surplus ratio. The closure/Hall tools are standard; the specific surplus weights and transfer to genuine physical progress are the new mechanism.

Mother:
 B2-native-source-actual-functional-comparator-chunk-partition-highgirth-multiowner-surplus-conditioned-no-matching-progress-proof-20261227.md

## 1. Actual reach graph and local comparator proof

At any actual incumbent w of a balanced proper exact-five source, let H be its actual old0 bad row set, h=|H|. For each actual label v define d(v)=the number of old1 rows with unique oldtrue owner v, and a_v=max(0,d(v)-1). These are physical counts from original rows. The full actual old1 candidate digraph has the arc owner->false head for BOTH false heads of every old1 row (each arc retains its actual row ID). All owner arcs are included, even for multiowners. Its undirected label degree is at most 9 from true/false occurrence caps.

For each bad row r, let R_r be the set of actual labels reachable in this digraph from ANY of its three actual false labels (including the starting labels). For any selected set G subset H of actual bad roots define
      R_G = union_{r in G} R_r,
      n_G = |R_G|,
      a_G = sum_{v in R_G} a_v,
      B_G = |G|-a_G.
The set R_G is forward closed under EVERY old1 owner-to-head arc. No old2 propagation is included: we will use the physical girth condition to prevent small individual chunk losses, rather than assume a global old2 closure.

Suppose an original exact target exists, and let T be its unknown actual flip set relative to w. Use T_G=T intersect R_G. This set satisfies every old1 row: if the owner is in T_G then it is in T and the exact target supplies some actual false head in T; both false heads are in R_G by forward closure. All old3 rows remain true by downward restriction. Every goal row r in G has a true flip head in T_G since all three of its actual labels are in R_G. There is no assertion that T_G satisfies old2 globally, or that it repairs goal-exterior bad rows.

Apply the actual functional comparator chunk lemma only on T_G: for each selected old1 owner choose its one representative owned row and some true comparator head, making one outgoing arc, actual incoming degree<=3. Mark each r in G on one of its flipped labels in T_G. Partition T_G into connected chunks of size<=4L with total crossing representative arcs<=2|T_G|/L<=2n_G/L. Extra owned-old1 losses total<=a_G, because owners lie in R_G and each belongs to only one chunk. Old3 losses are zero. If there are no old2 rows or actual source Berge girth g>4L, each small connected chunk has no old2 loss (the actual connecting owner-row path between two oldtrue labels would give a physical Berge cycle shorter than g). Thus for the individual true moves against the same incumbent,
      sum_chunk actual gain >= |G|-a_G-2n_G/L = B_G-2n_G/L.
Other initially bad rows can only add additional gains, not detract.

If B_G>0, set L=ceil(4n_G/B_G). Provided old2 are absent or g>4L, the sum of genuine gains is >=B_G/2, so a positive actual connected support of size<=4L lies inside R_G. Enumerate all such actual connected supports in the candidate old1 graph restricted to R_G, evaluating ALL original source rows for every genuine move. Cost 2^{O(L)} poly(N). No comparator known. The true maximum-gain greedy row-disjoint batch argument from the mother theorem applies unchanged: positive comparator chunks are disjoint labels, each enumerated support touches<=20L actual rows and blocks<=60L comparator chunks, so resulting genuine simultaneous gain >=B_G/(120L). This is a useful local sufficient condition even when h<=a(V). All true original rows are still checked.

The construction of R_G does not rely on a target; only the correctness proof uses T as an existence witness. It is an overapproximation of possible active labels. There is no claim that every element of R_G must flip, nor that its surplus is unavoidable in every true target.

## 2. Target-independent optimal root set by actual maximum weight closure

For any nonnegative rational parameter lambda, we can compute
       max_{G subset H} (B_G - lambda n_G)
by a single standard directed maximum weight closure (equivalently mincut).
Use nodes:
- one node for each actual bad row r, profit +1, directed to its three actual label nodes;
- one node per actual label v, cost a_v+lambda;
- actual old1 owner-to-both-head directed arcs between label nodes.

A feasible closure means including a node requires including all its out-neighbors. A closed set with selected bad rows G contains every label in R_G. All label weights are nonpositive, so extra labels cannot increase the objective. For any G, the set of its bad nodes together with R_G is closed and has objective B_G-lambda n_G. Conversely any optimum can delete extraneous unneeded label nodes by replacing its label set with the exact forward union, preserving closure and not reducing value. Therefore the claimed maximum is exact. Use rational scaled capacities and ordinary maxflow/mincut; the implication arc capacities can be a finite value exceeding all finite possible totals. This obtains a true root set and its actual minimal reach union, not a guessed region. If obtained value is positive, G is nonempty and B_G>0. If lambda>0, the acquired ratio B_G/n_G>lambda. If the value is zero, a nonempty set may merely tie; do not infer positive ratio.

In particular, if one seeks a length cap L0, select lambda=4/L0. A positive value implies 4n_G/B_G < L0 and hence ceil(4n_G/B_G)<=L0 for integer L0. If old2 exist, L0 can be chosen with 4L0<g to certify the geometric assumption. More generally one can maximize the ratio B_G/n_G over nonempty G by the same exact parameter oracle: numerator is an integer in a bounded range and denominator lies between 1 and n, so enumerating positive candidate rational ratios or exact rational search is polynomial in raw input size. For a fixed threshold, check the strict inequality as above; for an exact maximum tied at zero use a verified nonempty tight set or scan a slightly smaller rational below every positive attainable value. Do not report the empty closure as a genuine repair. A measured high ratio yields actual local enumeration with small L; low ratio may still give a longer true search but no bound is presumed.

The method recognizes coupled reach unions without enumerating all root subsets. Reachability is actual graph reach, not an unknown mode or a target-specific path.

## 3. Exact Hall certificate at lambda=0

Make a bipartite graph with a left vertex for every actual bad row r and on the right a_v distinct abstract surplus slots owned by actual label v (a_v<=2 here). Join r to all slots whose owner v belongs to R_r. Slot multiplicity is purely a capacity model for extra owned-old1 count, not additional physical occurrences. For any root subset G, its neighbor count is exactly a_G because R_G is the union of these reachable sets. By the ordinary maximum matching deficiency formula,
      h - maximum root-to-surplus-slot matching size
          = max_{G subset H} (|G|-a_G)
          = max_G B_G.
One may instead compute the same capacitated matching without explicit token duplication. Hall/maxflow returns a maximizing actual root deficiency witness.

If the deficiency D is positive, there is a mechanically acquired root region with positive B_G; the actual size/ratio/girth conditions of Section 1 still must be checked. If D=0, every actual bad row can be assigned to a distinct reachable surplus token. This is a genuine combinatorial bottleneck certificate for this particular upper-charge method. It means no root subset gives a positive difference using this full reach and surplus charge; it does **not** prove no real improvement or no original exact target. The matching assignment is not itself an allowed flip solution. A path from a bad label to a surplus owner may contain many additional obligations; reaching an owner is not equivalent to repairing one of the owner's actual extra rows.

This provides a concrete target for future rechart work: measured root-specific reachable multiowner surplus, rather than merely a global count. It may remain large or all regions may reach the full graph, so no automatic shrink claim.

## 4. Iteration and actual scope

Whenever the verified local backend succeeds, update the actual incumbent and recompute row types, owner surplus, old1 reach digraph and the objective. The previous root region and matching deficiency can change. Strict accepted gain monotonically lowers original bad-row count; a future no-progress certificate pertains to the new measured state. Original YES and a positive acquired volume-priced root closure are sufficient for the displayed actual progress under the stated geometric/no-old2 condition, not a universal theorem that such closure exists at every incumbent.

This is a genuine mechanical extension of the functional-chunk proof. It does not overwrite the prior unrestricted old1/Hermite lasso or matching-domain obstruction; it uses no fixed maximum head assumptions or distinct goal-head requirement. C3 confirmed distinctness from its generic protector maxclosure/grant scope. No raw stock run and no claim of a general NP inclusion.
