# Bit-free small-overlap theorem via ordered graph-bin collision

This strengthens the immediately preceding rank-localization packet (axis ellipses/full cylinders). It removes the point-pair codegree hypothesis and does not need an external low-union-complexity incidence theorem.

**Theorem.** For every epsilon>0 there are zeta>0 and k0, such that on N arbitrary-precision stock labels, any family of distinct k-element traces with k>=k0 and
\[
             |I\cap J|\le\zeta k\quad(I\ne J)
\]
satisfies
\[
             M=O_\epsilon((N/k)N^\epsilon).             \tag{1}
\]
This holds for the graph-piece geometric families of the preceding packet: all axis-aligned planar ellipses and in fact all diagonal planar conic tests; all real 3D balls on the full fixed parabolic cylinder z=y^2, with unrestricted center and radius; and the fixed bounded-format plane-curve extrusion surfaces in its stated charts (e.g. circular cylinder). The assertion matches the small-*query-overlap* form of main note 103 on these supported families while removing all bit assumptions. In particular this does not require a bound on point-pair co-degree. The free 3D general case is not covered.

## 1. Graph piece conditions

Use parameter coordinates (u,v). Each full trace is covered by at most a fixed C pieces, each the trace on a domain l<u<r and v>h or v<h, where on the domain the true membership is exactly v<f(u) or v>f(u). The cutoff h is constant in u, and may vary with the query. The continuous graph f is defined throughout (l,r). Its orientation is one of two. For any two same-orientation graphs the number of strict sign reversals of their difference on a common u-interval is a fixed bounded s; identical portions cause no strict reversal. All full traces have absolute bounded VC dimension. The exact geometric verification of these piece conditions was given in the preceding packet for the families in the theorem. In particular for a ball on (v,u,u^2), (v-h)^2<q(u) with q(u)=-u^4+a u^2+b u+c gives at most two positive-domain intervals and two sides; upper/lower graph intersections have at most four roots unless the graphs coincide. No planar reduced model is used for an unsupported free 3D stock.

Choose constants eta=1/8 and K sufficiently large depending only on the VC dimension and s that K-s>2 eta K, with sample size as below. For coincident subarcs in more general fixed-format functions count the total number of disjoint strict sign-reversal intervals; the bounded-format condition gives a fixed s. The graph geometry and all point memberships are fixed before sampling.

## 2. Rank-bin collision lemma

Consider a group of upper graph pieces on a common domain stock S, such that the true membership on this domain is exactly v<f_I(u) for each I. (The lower case v>f_I is identical with inequalities reversed.) Partition u coordinates into consecutive disjoint rank blocks, whose real u-intervals have disjoint interiors, with no u-coordinate ties after the usual strict-incidence-preserving perturbation. Each column has exactly K sampled actual marks in S, one per K distinct blocks, and all columns of the group have the same set of marked block IDs. Suppose at most eta K of I's sampled marks hit any other original column J.

If two distinct columns I,J existed in the group, examine each marked block. Let p_i be the sampled mark of I and p_j that of J in that same block. If neither mark hits the other's original column, then the exact common-domain equivalence gives
\[
                f_I(u(p_i))>f_J(u(p_i)),\quad
                f_I(u(p_j))<f_J(u(p_j)).
\]
For lower graph pieces the two displayed signs reverse. This follows from strict own membership and non-membership in the other; it also holds if a mark happens to meet the other graph exactly. Opposite signs cannot occur at the same u-coordinate. Thus this block contains a genuine strict sign reversal of f_I-f_J between its two sampled abscissas. Distinct blocks give disjoint reversal intervals. At most s blocks can have neither mark shared. In every other block at least one sampled mark hits the other original column. The two directed overlap bounds then give K-s<=2 eta K, contradiction. Hence **each such common-domain plus marked-block code contains at most one column**, without an incidence count, coordinate gap or precision hypothesis.

## 3. Joint rank recursion with mark dispersion

Fix a small delta>0 to be chosen, and use the same branching b=ceil(N^delta) at every node. Perturb the finite stock and its specified strict true traces as needed, as in the preceding packet, to make u,v coordinates distinct (for cylinder input perturb parameter pairs on the actual cylinder). For each original column choose once one of its <=C graph pieces with >=k/C hits. The domain l<u<r, v-side relative h, and graph inequality orientation of this piece are fixed during the recursion.

At a node partition its assigned stock into at most b u-rank blocks and into at most b v-rank blocks; partitions have maximum block size ceil(n'/b) or singleton blocks if n'<b. Record the endpoint blocks of l,r and the center block of h, with sentinels for endpoints outside the coordinate extent. The common safe domain for this code uses u-blocks strictly between both recorded interval endpoints, and v-blocks strictly on the chosen side of the center block. Every safe point is within the chosen true piece's domain, with exactly its graph membership. Every counted piece-hit label omitted from the safe domain lies in one of at most three exceptional rank blocks. The proof of these statements is purely by the coordinate order (see explicit rank control in the preceding packet). Equality with a cutoff/cut does not enter the safe domain; it is assigned to an adjacent exceptional block as needed.

For a column currently having m>=1 piece hits at the node, do the following:

* If fewer than m/2 lie in the safe domain, assign the column to one exceptional rank block containing at least m/6 hits, and recurse in that block's stock.
* Otherwise take its safe hits S, of size >=m/2. If some u-rank block has more than mu|S| of these labels, for a small fixed mu>0 chosen below, assign the column to that block, retaining at least mu m/2 hits, and recurse.
* In the remaining (good) case, every u-block receives at most fraction mu of the safe hits. With replacement, sample K marks uniformly from these safe hits. There exists such a sample with one mark per K **distinct** u-rank blocks and with at most eta K marks hitting any other original column. To prove existence, choose first K sufficiently large (depending on VC dimension, eta and s) that the standard VC absolute uniform approximation on the finite safe hit set fails at error eta/2 with probability <1/4. The safe-hit fraction of any other original column is <=zeta k/|S|, which we ensure is <=eta/2 below. Independent sampling has repeated u-block probability at most binom(K,2)*mu. Choose fixed mu so small that this is <1/4. Both desired sample properties then hold simultaneously with positive probability. Record the ordered set of K sampled-block IDs as an additional code.

All bad columns go to exactly one stock block child; construct a child node per used u- or v-rank block, not per full query code. A stock label is present in at most two children of a node (one of each partition), so the sum of stock sizes at depth j is <=2^jN. Each bad step retains at least fixed fraction c0=min(1/6,mu/2)>0 of the previous piece hits. Every nontrivial child stock has size <=2n'/b when n'>=b. When n'<b the partition blocks are singleton and neither bad condition can occur if m is larger than a constant depending only on mu (the three exceptional singleton blocks cannot remove m/2, and one bin cannot capture more than mu of >=m/2 labels). Thus after at most J=ceil(2/delta)+2 bad steps each column is good (choose k0 large enough for the retained fractions to keep m above that constant). Otherwise n'<=N(2/b)^J<1 for all sufficiently large N, impossible. Treat the finitely many smaller sizes by increasing constants.

Throughout all safe samples retain at least c_* k hits, where c_*=(1/(2C)) c0^J. Choose zeta<=eta c_*/2 to ensure the needed absolute VC overlap condition. This explains the order of constants: eta and K, then mu and c0, then delta and J, then zeta and k0. In particular the overlap allowance is a fixed positive constant depending on epsilon and the family format, not on N or numerical scales.

At a node group its good columns by piece orientation, v-side, the three boundary block IDs, and K sampled u-block IDs. The common safe domain is determined by the boundary IDs and the side, and guarantees every selected mark is in the actual graph domain of every same-code column. Section 2 says at most one column per code. Thus each node supplies at most O((b+2)^{K+3}) good columns. Every active node stock has >=c_* k labels (it is assigned some original column retaining that many piece hits), so total active node count through depth J is O_delta(N/k) using the summed stock-mass bound. Summing good columns exactly once over nodes gives
\[
 M=O_\delta\!\left(\frac Nk (b+2)^{K+3}\right).
\]
Choose delta sufficiently small that delta(K+3)<epsilon. This proves (1), for all k>=k0, not only the critical k asymptotic to log N. All choices were on ranks of stock coordinates or fixed-size samples, so no depth depends on minimum separation or magnitude.

## 4. Explicit consequence for the low pair-codegree critical regime

For k=Theta(ln N) and point-pair codegree lambda, first color columns greedily into O((1+lambda)k^2) classes of pairwise overlap <=1, as in the previous packet. For lambda=1 nothing needs to be thinned. In one class run the same algorithm with J=floor(c ln ln N), for a small positive c with c|ln c0|<=1/4, and b=ceil(N^{2/J}). Its depth is at most J for all sufficiently large N, with singleton block stopping as above. Its safe hit fractions are now >=Omega((ln N)^{3/4}) in absolute size, so the overlap of at most one automatically has relative size <=eta/2. The total active node count is O(2^J N/(\ln N)^{3/4}), and each node still has at most O((b+2)^{K+3}) good codes, at most one column per code. Thus
\[
 M\le (1+\lambda)N\exp\!\left(O\!\left(\frac{\ln N}{\ln\ln N}\right)\right).
\]
This is the earlier explicit bound, now independently derived without the K_{2,2}-free low-union incidence theorem. More importantly (1) is genuinely stronger because its overlap allowance is a fixed fraction of the trace size, not a point-pair codegree restriction; it is the supported-family analogue of note 103's exact statement.

## 5. Controls

The previous packet's exact 3D cylinder and planar ellipse controls verify the two rank partitions, safe group domains, and recursive boundary assignments. The companion replay for this new packet constructs 28 genuine axis ellipses and 28 genuine balls on the parabolic cylinder, and directly checks the same-bin collision claim for every pair. All tests use a common fixed u interval, both upper branches, and 32 ordered disjoint u bins. For each pair it chooses one mark near each true graph at a distinct rational abscissa of every bin (the mark height uses exact integer-square-root dyadic approximation and a downward strict shift). The marks are on the common upper side of both centers. All four power signs in each bin are computed exactly on the actual conics or actual 3D points. It counts bins where neither mark hits the other true query; by the crossing bound there are never more than four, with actual crossing-bin examples in both families. There are 96,768 strict physical-power checks and 24,192 bin checks across 756 pairs. This independently verifies the central new collision implication. The fixed-size VC sampling proof and rank depth/mass argument are mathematical, not asserted from finite data.

## 6. Remaining limitation

This result excludes high-degree low-overlap column systems on the entire indicated cylinder and generic local diagonal pencil even with arbitrary precision. It does not rule out the full logarithmic strong nets already known on those supports; those may arise through differently overlapping traces. It also does not apply to arbitrary rotated ellipses (their vertical chord midlines are tilted and can directly encode arbitrarily oriented line strips), nor to true free 3D balls whose common upper graph lives over a 2D domain: there the sign-reversal set of two surfaces is a curve rather than a bounded list of positions, and a constant set of mark cells along that curve can all be crossed. Resolving that genuinely two-dimensional dispersion/near-curve case is still required for original C2.
