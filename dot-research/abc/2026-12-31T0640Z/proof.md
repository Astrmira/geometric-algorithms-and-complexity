# C1/C2: hereditary ancestor trace counting and an arbitrary-deletion first-mean bound for the dyadic table

The full dyadic table admits strong geometric obstructions for its canonical ellipse/spherical realization. After deleting arbitrary calibration labels, the arbitrary-affine-representative margin argument may fail if the two horizontal bracket neighbors disappear. We now bound this deletion case by combining a new incidence-width control with the remaining actual brackets. The result rules out a full-logarithm first-mean counterexample from this route, though it does not yet force a uniformly linear net when many sparse tail levels remain.

## 1. Endpoint-determined traces of an antitone two-prefix table

Use the finite dyadic row table on horizontal and vertical addresses \(s,t\in[0,2^d)\cap\mathbb Z\). A row i at level j has a horizontal dyadic prefix interval \(H_i\) of length \(2^{d-j}\) and a vertical dyadic prefix interval \(V_i\) of length \(2^j\). Let P be any subset of these labels; selected even prefixes are allowed but not needed for this section. A query hits exactly the rows with \(s\in H_i,t\in V_i\); allow any subfamily of such queries. Treat genuinely repeated identical row rectangles as one label with combined weight, since selecting one representative hits every row-test of all duplicates.

Define a partial order on P by \(i\preceq q\) if
\[
                  V_q\subseteq V_i,\qquad H_i\subseteq H_q .
\tag{1}
\]
Thus i is higher in the vertical tree and has a narrower horizontal interval. Put
\[
 K=\max_{q\in P}|\{i\in P:i\preceq q\}|\ge1.
\]
A nonempty query trace on any subset \(U\subseteq P\) is uniquely determined by the highest and lowest vertical-tree hit labels i and q (including i=q for a one-label trace). In fact it is precisely
\[
                          \{z\in U:i\preceq z\preceq q\}.
\tag{2}
\]
To check this, all vertical intervals of a query's hits contain the same t, and all horizontal intervals contain the same s. Dyadic intervals are laminar, and the two axis lengths change oppositely in j, so the hits are totally ordered by (1). They have unique first and last hit (only one row per level can hit). Conversely any z between its extremes satisfies \(s\in H_i\subseteq H_z\) and \(t\in V_q\subseteq V_z\), hence is itself a hit. This proves (2) even under arbitrary earlier deletion of labels.

Consequently the full hereditary projection count of this range space satisfies
\[
                       \pi(m)\le 1+Km
\tag{3}
\]
for every m: assign a nonempty trace to its pair (i,q), with at most K possibilities for i per q. If every vertical dyadic node carries at most c row labels in P, then \(K\le c(d+1)\); if only a contiguous range of \(\ell\) levels is present, \(K\le c\ell\). The estimate can also use the actual comparable-ancestor maximum, without the cruder vertical label-width hypothesis.

The VC dimension is at most an absolute constant irrespective of K and d. On m rectangular labels, the horizontal and vertical line arrangements at their endpoints each have at most \(4m+1\) endpoint/open-gap cells; on their products all incidences are constant. Since \((4m+1)^2<2^m\) for m=12, dimension at most eleven suffices. With restrictions, we never introduce new queries into this dimension bound.

## 2. A weighted linear-shatter-to-net lemma

For completeness, any finite bounded-VC class with hereditary projection count \(\pi(m)\le1+Km\), K≥1, admits a weighted strong net at threshold r with
\[
                          O\big((W/r)\ln(2+K)\big)
\tag{4}
\]
labels, where W is total weight and the constant depends only on its VC dimension. We provide the packing/alteration proof so that the dependence on K does not acquire an extraneous \(\ln R\).

### Packing

For a class of VC dimension at most d0 with the stated projection count, a family of sets separated by relative symmetric-difference weight at least \(\xi>0\) has at most \(C_{d0}K/\xi\) members. Here weights are normalized to probability. First use unweighted finite labels; the weighted version follows by arbitrarily fine rational replication (which keeps the projection count and VC bound since duplicate labels have identical behavior), with separation at least \(\xi/2\) after a sufficiently fine approximation.

We recall the projection-size proof of Haussler packing. For any family of VC dimension d0 on a finite coordinate set its unit-distance graph has at most d0 times as many edges as vertices, hereditarily. Induct on the number of coordinates: project the zero- and one-subfamilies on all but the last coordinate, let A be their union and B their intersection. The horizontal graph edges are at most the edges of A plus edges of B, and there are \(|B|\) last-coordinate edges. The VC dimensions of A and B are at most d0 and d0−1 respectively (shattering by B can also vary the omitted coordinate), giving the claim. A hereditary average-degree bound gives a vertex of degree at most \(2d_0\) in every induced graph. If each vertex carries a positive multiplicity and an edge is weighted by the smaller endpoint multiplicity, successively deleting such vertices bounds the total edge weight by \(2d_0\) times total multiplicity.

Let the separated family have M members on n labels. Sample uniformly an s-set of labels, \(s=\lceil8d_0/\xi\rceil\), and choose a uniform label x of the sample to delete. If s≥n, all M traces are distinct in the full projection and the count bound already suffices; assume s<n. On the sample's projection, weight vertices by number of original members inducing that trace. The total weighted unit-distance graph is at most \(2d_0 M\). On first projecting onto the (s−1)-set, consider a class of b original members inducing the same trace. A new uniform remaining coordinate x splits it into b0,b1; its weight contribution along the deleted coordinate is \(\min(b_0,b_1)\ge b_0b_1/b\). Each pair of original members differs on at least \(\xi n\) coordinates, all outside the (s−1)-set, hence expected contribution is ≥\(\xi(b-1)/2\). Sum over classes to get ≥\(\xi(M-E_m)/2\), where \(E_m\) is expected number of distinct traces on the (s−1)-set. Each weighted edge differs in exactly one sampled coordinate, so random deletion selects its contribution with probability 1/s. Combining bounds gives \(2d_0 M\ge s\xi(M-E_m)/2\ge4d_0(M-E_m)\), hence \(M\le2E_m\le2(1+Ks)\). This proves the claimed packing estimate. This is the usual projection form of the Haussler argument, included here for this particular linear shatter count.

### Sample and repair

Let r≤W (otherwise no qualifying range). Group heavy queries by their hit masses \([t,2t)\) for \(t=2^j r\), including truncation at W. In each such group take a maximal family of reps separated by symmetric-difference weight ≥\(t/2\). By packing there are at most \(C K W/t\) representatives (use \(K+1\) in constants). Any range in the group shares weight at least \(w(A)-t/2\ge w(A)/2\) with some representative A, by maximality.

Draw a single independent Poisson sample: label i receives count of mean \(Lw_i/r\), with \(L=C_0\ln(2+K)\), then include each label drawn at least once. For a representative A, conditional on its sample count, the draws are independent from weight normalized on A. The induced family of intersections with A of weight ≥\(w(A)/2\) is a bounded-VC family at fixed relative threshold. For m draws the probability of missing any such intersection is at most \(C_{d0}e^{-c_{d0}m}\). An elementary proof uses double sampling at relative threshold 1/2: with constant probability a second independent size-m sample contains ≥m/4 occurrences of a missed large range; conditioned on combined draws, Sauer's lemma bounds the number of traces polynomially in m, and the chance the training half avoids all those ≥m/4 positions is ≤\(2^{-m/4}\). Adjust constants for small m. Thus the exponential bound is independent of the representative size and the number of queries.

The Poisson mean on A is ≥\(L t/r\); using its exponential moment, the probability that A needs repair is at most \(C'e^{-c'L t/r}\). For each such failed representative add a fixed constant-size relative 1/2 net on A, whose existence follows by the preceding probability tail. Then every heavy query hits either the sampled or repaired net of its associated representative. The expected repair cost is at most
\[
 C''K(W/r)\sum_{j\ge0} 2^{-j}\exp(-c'L2^j)=O(W/r)
\]
with sufficiently large fixed \(C_0\). The initial expected number of distinct selected labels is at most \(LW/r\). A suitable deterministic outcome proves (4).

Combining (3), (4), every deleted dyadic table with vertical label width c and at most \(\ell\) relevant levels has
\[
                   \tau_r=O\big((W/r)\ln(2+c\ell)\big).
\tag{5}
\]
In particular bounded comparable-ancestor count gives a linear weighted strong net irrespective of coordinate precision or representatives. All these arguments are incidence-only; no assertion about other undesignated ball traces is made.

## 3. Restore the canonical geometric stock, allow actual deletion and arbitrary affine representatives

Use the same exact spherical lift of the canonical dyadic rows as before:
\[
 s_j=2^{-4\cdot8^j},\quad
 X=A_u-s_j^3/4,\quad Y=B_v s_j^2,\quad H=Y^2,\quad
 (t,y,z)=(\lambda X,\lambda^2H,\lambda^2H^2),
 \quad L=t^2+y^2+z^2\le1.
\]
Arbitrarily delete geometric labels now, not just their weights, and retain arbitrary nonnegative weights plus arbitrary padding missed by all designated queries. The remaining affine query representatives may be **any** actual tests giving the right dyadic hit and miss signs on the retained row stock; their behavior on physically deleted rows is unconstrained. Let each spatial normal be normalized and let their common strict separation margin be \(\gamma>0\). Choose arbitrary moving ten-space with residuals \(\delta_i\) satisfying
\[
                          \sum_i w_i\delta_i\le K_0\gamma W.
\tag{6}
\]
The notation \(K_0\) is for the mean budget, distinct from ancestor count K in Sections 1–2. Fix a threshold \(r>0\). Call a retained row eligible if it has positive weight and is hit in any qualifying (mass≥r) designated query. Other rows are not needed for the net; if physically retained they still supply legitimate miss calibration signs.

### A single global horizontal bracketing scale

At a fixed level j and a fixed vertical prefix, sort the actually retained rows by their even horizontal prefix p. Call a row interior if it has a retained neighbor on each horizontal side. For each eligible interior row, examine its two nearest retained horizontal neighbors, both of which are genuine misses of any query hitting it at that level. Let k be the first differing horizontal address bit between the hit row and one neighbor. Define \(k_0\) as the maximum of both such bit indices over all eligible interior rows and both neighbors, and put \(k_0=0\) if no eligible row is interior. This definition is meaningful after arbitrary deletion and may depend on threshold r.

If \(k_0>0\), one actual eligible interior row has a bracketing side whose first differing bit is \(k_0\). Both neighbors are at the same level and actual vertical prefix as this hit, hence at exactly the same H. All three retained signs are prescribed. On these points the arbitrary affine query numerator is the fixed-H quadratic from the earlier calibration theorem. Interpolation yields \(\gamma\le\lambda^2(X-X_-)(X_+-X)\) after normalized spatial coefficients. For the side with first differing bit \(k_0\), the address difference is at most \(3s_{k_0}\) by the tail sum of the lacunary horizontal code. The other side is within span \(<1\), and the level shift cancels. Thus
\[
                              \gamma\le3\lambda^2s_{k_0}.
\tag{7}
\]
This is one global actual margin control, from some threshold-qualifying query, regardless of what other queries do. We do not claim it comes from the deepest label of a current query.

### Remove shallow levels by a single charge

Choose the unit affine row J in the ten-space as before. Exact stereographic expansion, refined vertical exponent gap, and the six separated exponent bands are unaffected by row deletion or query representative choice: they describe actual canonical row hit addresses. On each designated query, outside at most 60 comparison-exception levels, every hit satisfies
\[
                           \delta_i\ge c\lambda^2s_j^{148/7}.
\tag{8}
\]
The exception set is allowed to depend on query. This is the genuine previous affine-row proof, applied on the retained subset.

When \(k_0\ge2\), put \(m=k_0-2\). For any nonexceptional hit at level \(j\le m\), (7), (8) imply
\[
 \frac{\delta_i}{\gamma}
       \ge c\frac{s_{k_0-2}^{148/7}}{s_{k_0}}
       =c\,s_{k_0}^{-75/112}=:{\cal E}_{k_0}.
\tag{9}
\]
This tends doubly exponentially to infinity in k_0. Choose a fixed positive \(\theta\le\inf_{k\ge2}{\cal E}_k/[4(k+1)]\). Mark all weights ≥\(r/240\) and all charges \(w_i\delta_i/\gamma\ge\theta r\). The sizes are bounded by \(240W/r\) and \(K_0W/(\theta r)\). In a missed qualifying query the shallow exceptional weight is below r/4 (at most 60 such labels), and the shallow nonexceptional weight is also below r/4 by (9) and their at most \(k_0+1\) count. Therefore its deeper retained hit weight is strictly greater than r/2.

If \(k_0<2\), set \(m=-1\) and skip this charge construction; all levels are deep and every qualifying query has weight ≥r there. This includes absence of any actual bracketing candidate. No division by a nonexistent \(s_{k_0}\)-margin is used.

### A bounded label width on the remaining deep groups

Set \(\ell=m+1\) (zero if m=-1), and group eligible deep rows \(j\ge\ell\) by their horizontal prefix of length \(\ell\). These groups are label-disjoint. Each query's deep hits all belong to exactly one such horizontal group, because all their prefixes agree with its own initial \(\ell\) bits.

Fix a depth-j vertical block inside one horizontal group. If \(j\le k_0\), the group admits at most \(2^{k_0-\ell}\le2\) horizontal prefixes (for the \(k_0=0,1\) special cases the same bound holds). If \(j>k_0\), subdivide its horizontal group by prefixes of length \(k_0\). There are at most \(2^{k_0-\ell}\le2\) of these. Within one such subprefix, at most two eligible retained rows at this vertical block can occur. Indeed if two distinct eligible rows have this subprefix, the first differing bit is \(>k_0\). If one is interior of the full retained horizontal list, its nearest retained neighbor on the side toward the other lies in the same prefix (as that prefix is a consecutive range of addresses). This contradicts the maximality of k_0. Thus all such eligible rows, when more than one, must be endpoints of the full retained list, of which there are only two. This reasoning includes an intervening retained but noneligible row; its shared-prefix status supplies the same contradiction.

Every deep group therefore has vertical label width at most four, independently of d, precision, and deletion. It occupies at most \(d-\ell+1=O(d-k_0+1)\) layers. The hereditary ancestor bound of Section 1 within that group is \(K\le4(d-\ell+1)\). By (4), a group of total weight \(W_g\) has a net for all its designated query restrictions of weight ≥r/2 with size
\[
                   O\big((W_g/r)\ln(2+d-k_0)\big).
\]
Sum over the disjoint horizontal groups, \(\sum_g W_g\le W\). Any still-missed qualifying query had deep group mass >r/2 (or ≥r in the no-shallow case), so is hit by its group net. Add the two initial charge marks if needed. The final conclusion for arbitrary actual deletion and arbitrary same-incidence affine representatives on the original canonical geometry is
\[
       \boxed{\quad \tau_r\le O_{K_0}\big((W/r)\ln(2+d-k_0)\big).\quad}
\tag{10}
\]
At bounded distance between k_0 and d this is linear; with arbitrary deletion it is still \(O_{K_0}(R\ln(2+d))\). No Möbius changes are asserted in (10). No step requires zero-weight or deleted bracket neighbors to be physically present: the scale k_0 was obtained from genuinely retained neighbors only, and when such a comparison is unavailable the eligible deep row inventory is controlled instead.

## Scope

The previous full calibration result gives O_K(R) using the guaranteed adjacent brackets. This new result sets a quantitative fallback for arbitrary physical deletion and arbitrary alternate representatives: it cannot retain an \(\Omega(dR)\) full-log cost as depth d increases, even if the retained row weights are chosen adversarially. The remaining \(\ln(d-k_0)\) factor is not known to be necessary; it is a bound from general sparse-ancestor trace counting and might be removable with more geometry or stronger path combinatorics. This does not construct a first-moment lower example, nor prove the unrestricted ten-equation endpoint, nor control other noncanonical query incidence sets. Section 2 is independent combinatorics and can also be used wherever such opposite laminar prefix labels occur.

## 4. Exact finite incidence and weighted-net control

`incidence_replay.js` / `incidence_results.json` cover 60 actual projection/deletion patterns of depths 3–7, with 171,818 literal endpoint-determined traces and all 60 hereditary count bounds. At 300 threshold-specific eligible scales they check 4,008 deep group widths, 4,677 actual ancestor-count bounds and 133 cases with no usable interior bracket. Maximum observed deep group width was two. Indeed the proof's conservative bound four can be sharpened to two: if both eligible endpoints of a global retained horizontal list lie in the same length-k0 prefix, every retained coordinate lies between them and has that prefix, so the second subprefix of the coarse group has no row at all. Otherwise every length-k0 subprefix contributes at most one. The broader bound four used above already suffices.

The weighted packing and repair mechanism is independently exercised on 200 deleted-table weighted banks: 9,387 greedily separated representatives, 13,597 exact half-weight intersections, 1,158 weighted unit graph inequalities, 579 finite packing-bound checks, 600 exact finite local repair nets and 13,597 heavy-query coverage checks. In these runs the local repair net is found by exact subset search on at most d+1 hit labels, so no heuristic solver substitutes for the stated theoretical bounds. The constant-size existence bound in Section 2 is from the fixed-VC argument, not from these small d values.

`geometry_replay.js` / `geometry_results.json` independently check the arbitrary physical deletion and arbitrary actual same-retained-trace affine representative part. Nine depth-three/four stocks retain 123 row labels and physically remove 49. Fifty-one actual affine covectors are independently recentered on the retained signs, yielding 615 strict retained signs; importantly, 32 signs on physically deleted labels actually change from the original table, so the control does not quietly keep the old full calibration. Across 21 eligible-threshold configurations, 23 actual retained fixed-H bracketing candidate gaps and interpolation identities give eight genuine nonzero common-margin bounds; 13 configurations have no interior bracket at all. The exact deep group widths are checked 104 times. On actual remaining shallow hits, 195 nonexceptional arbitrary-affine dominance comparisons and 195 new normalized charge lower bounds pass. All arithmetic is exact rational with divisor assertions. The uniform coefficient dominance proof and general weighted packing argument remain separate from these finite checks.
