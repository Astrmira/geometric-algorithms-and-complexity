# Simultaneous first-seam and primitive rank on distinct-shift triple covers: exact tradeoff and measured joint certificates

Pure finite-dimensional cross-field algebra addendum to C4–NAV's exact GF(3) first-seam maximizing row-orientation theorem and prior GF(4) row-option rank optimization. Uses their verified actual row representation. Gives unconditional rank-loss tradeoff, and exact joint optimization under specified small influence sets, not a theorem that simultaneous maxima always exist.

## 1. Shared row orientations and two exact individual maxima

Let A be an actual square proper cubic base; each row has ordered distinct columns a,b,c. Restrict distinct-shift cyclic3 cover row channels to canonical choices +:(1,2,0), −:(2,1,0). Any other distinct-shift permutation is obtained by adding a common cyclic offset to one of these, which merely permutes raw row sheets and scales its primitive GF4 row; rank objectives unchanged.

Over GF3 let U,V be bases of left/right kernels of A, and u_r,d_r the actual row vectors of U and cyclic right differences from C4's theorem. With row signs ε_r=±1, the first seam is

L(ε)=sum_r ε_r u_r^T d_r.

Its exact maximum obtainable rank k is the maximum common independent cardinality of these two row vector matroids, computable by deterministic ordinary linear matroid intersection. Moreover given any common independent set I of size k, fixing arbitrary signs outside I and using the transformed leading-sign-minor proof on I always attains rank k.

Over GF4 choose primitive cube root ω. The primitive row vector for each actual row r has two possible values, g_r^+ and g_r^−, supported on a,b,c with coefficients (ω,ω²,1) or (ω²,ω,1). Let B(ε) be the primitive matrix collecting these chosen rows. Their difference in char2 is the vector with ones in positions a,b (since ω+ω²=1) and zero elsewhere. In particular changing one orientation changes just one actual row and hence the matrix by rank at most one. All primitive rows have sum zero (1+ω+ω²=0), so primitive rank <=n−1.

Maximum rank R4 of B(ε) is exactly ordinary linear/partition matroid intersection on the actual two row options per row ID (one selected option per original row at most). For every assignment a row basis is a common independent set. Conversely any common independent option set extends to a full orientation by arbitrary choices on omitted row IDs, preserving its rank. This proves exact maximum and constructive realization. The same method works if some row signs already fixed, using a singleton option part for each fixed row and both options on the other rows. This is a standard row-option method, not a new arbitrary multi-field simultaneous matroid intersection theorem.

## 2. Guaranteed first optimum with bounded primitive-rank loss

Start with a GF4-optimal orientation ε0 of primitive rank R4. Choose any common independent I for the first seam of size k and hold every sign outside I fixed at ε0. C4's leading-sign minor proof changes only signs in I and produces a first-seam optimal orientation ε*. Since at most k actual primitive rows changed, rank(B(ε*)−B(ε0))<=k. Rank subadditivity therefore gives

rank_GF4 B(ε*) >= R4−k,    rank_GF3 L(ε*)=k.

This is an unconditional deterministic tradeoff on the verified row pattern. It makes no second-seam optimality claim. When k=0, no sign changes are needed and the two individual maxima are trivially simultaneous. Otherwise a maximum first-seam rank does not ensure loss zero; the fixed B example of C4 already has maximum-first orientations with suboptimal primitive rank.

## 3. Measured robust row-set certificate

A sufficient exact joint-max certificate is a primitive-optimal orientation ε0 and a common independent first-seam set I of size k, such that for the fixed outside-I signs of ε0, EVERY choice of signs on I retains primitive rank R4. This can be checked by 2^k ordinary GF4 rank evaluations on actual matrices, with no field extrapolation. Then the leading-sign first-seam construction of §2 necessarily returns a simultaneous exact maximum. More generally enumerate the same I signs and directly choose one with rank L=k and largest primitive rank, which tests exact joint attainment within this fixed outside assignment even if robustness fails. Success is a real common certificate; failure in this restricted assignment does not deny simultaneous max elsewhere.

For k=1 there is a simple polynomial sufficient certificate: choose a row i with both u_i and d_i nonzero (a usable common-independent singleton), and check that deleting row i from a primitive-optimal B leaves rank R4. The row is redundant regardless of its option, so either orientation on i preserves R4, while one choice attains the maximum first seam. If R4=n−1, the unique one-dimensional GF4 left kernel relation detects this redundancy exactly: its coefficient on row i is nonzero iff that row is in the span of the others. Thus a verifiable intersection of the usable first-seam row IDs with this support suffices. Neither such an intersection nor the more general robust I property is asserted for arbitrary bases. The test can also be phrased as factoring out the fixed outside row span and verifying that every allowed orientation of I spans the required remaining quotient dimension.

## 4. Measured minor influence set: exact joint optimization on the residual rows

There is a distinct stronger measured algorithm not requiring robustness of a fixed outside assignment. Let k>0 be the exact global first-seam maximum. Select a particular k-by-k minor row and column coordinate sets J,T of L (or supplied exact rank-k left/right projection maps). Let

S = { actual row r : restricted u_r on J is nonzero AND restricted d_r on T is nonzero }.

The entire projected k-by-k matrix equals the sum of only contributions with r∈S; all other projected rank-one contributions are identically zero. Thus its determinant depends ONLY on the orientations of actual row IDs in S. This influence set is computed exactly from the measured readouts. Set h=|S|.

Enumerate the 2^h orientations on S. For each, evaluate the actual GF3 minor and retain the assignments where it is nonzero. Any completion of such an assignment has rank L>=k, hence exactly k by the global upper bound. With these signs fixed, maximize the GF4 primitive rank over all remaining orientations by the row-option matroid intersection of §1 (singleton parts on S). Retain the best completion over the tested assignments.

This gives EXACT maximum GF4 rank among all orientations witnessing the chosen first-seam minor. If the result equals R4, simultaneous global maxima are achieved with a genuine assignment. No restriction is put on orientations of residual rows except their actual choices; they are optimized, not frozen beforehand. Time is 2^h poly(input), measured h. If no nonzero minor assignment exists, the particular minor cannot witness rank k; a minor from a common-independent set and appropriate coordinates is known to attain it by §1, but its h may be large.

One can scan any supplied collection of such k-minors or projections, with measured total sum of 2^h costs. The global joint optimum among first-rank maxima is found if a witnessing minor of some true joint-optimal assignment is included: at that assignment rank k guarantees at least one nonzero k-minor. Scanning all ordinary k-minors would be complete with up to binom(d,k)^2 choices and their measured influence costs, which need not be favorable. We make no claim that an arbitrary single minor witnesses simultaneous maxima or that a small h can always be found.

## 5. Boundaries

These results explicitly separate two row-orientation rank objectives over different fields. A binary value safe for one minor may be forbidden for the other; unlike the width-five simultaneous lift with five available digits, two choices alone do not yield a common-safe union bound. At the level of arbitrary abstract scalar pencils this can be seen from x over one field and 1−x over another, whose maximum-one assignments conflict on x∈{0,1}; this is not asserted to arise from an actual native distinct-shift seam. The verified actual B orientation distributions instead demonstrate only that some max-first choices are primitive-suboptimal, while a simultaneous optimum exists there.

The measured certificates above allow proving or finding simultaneous attainment without claiming arbitrary multi-field optimization. No guarantee of a desired second seam, connectivity (check separately), generic simultaneous max, fixedgap transfer, or complexity-class consequence is made.
