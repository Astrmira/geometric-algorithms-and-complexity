# Joint cross-field projected common-profile affine saturation

A target-safe deterministic affine preprocessor for the same actual GF(2)/GF(3) physical material chart pair as the cross-field rank-discordance query theorem. Unlike that query it does not branch on retained profiles: it computes their common affine consequences and projects them back into both full charts. Iterated over all small actual cheap-generated spans, this has a **greatest fixed chart-pair characterisation independent of update order**. It may stop immediately without any useful reduction; it is neither complete exact target decision nor a universal small-rank guarantee. B4 confirms distinct from his earlier single-field true-affine hull procedure; ordinary affine hull and Gaussian elimination are credited. No new physical raw or lift. A strict analytic actual positive source with a fixed logical test illustrates joint vs separate projected hull updates, not superiority to unit propagation.

## 1. Exact local common profile and simultaneous hull restrictions

Let P_2⊂F₂^N and P_3⊂F₃^N be the two nonempty actual affine charts in physical material coordinates, including all previously justified restrictions. Every physical exact binary target y∈{0,1}^N in the current agreed target scope must lie in both (identifying binary values across fields). A verified common existence-equivalent canonical restriction may first be applied to both, but independently chosen recourses in the two fields are not sufficient. If either initial chart is empty, no common target. Use one special bottom representing an impossible pair (both charts empty), and make bottom absorbing. Do not silently discard a common exact target to manufacture a smaller affine chart.

For any actual material subset H, let π_H be restriction to its coordinates, and use r_p(H)=dim_Fp span of their homogeneous material normals in the current chart P_p. Equivalently r_p(H)=affdim_Fp π_H(P_p). We care about H whose rank in at least one field c is ≤k. Choose a basis of its cheap homogeneous readout normals from *actual material indices of H*, not arbitrary ambient abstract basis combinations. Enumerate the ≤2^r_c(H) binary value choices on this independent basis; each has at least one cheap-chart preimage by rank-nullity. Compute all other H values using exact cheap affine offsets and field coefficients. Discard any nonbinary derived value. Test each remaining vector b∈{0,1}^H against the **entire current expensive affine chart**, i.e. solve its actual material pin equations x_i=b_i for i∈H (using its own affine offsets and coefficients). This is just polynomial Gaussian consistency. The resulting finite menu is exactly

	M(P_2,P_3;H)= { b∈{0,1}^H : b∈π_H(P_2), b∈π_H(P_3) }.

No identification of distinct field scalars is assumed, only the same binary values on the same physical material IDs. Distinct fields may have different label classes and offsets; every actual material occurrence in H is checked. The full true target always restricts to a menu element. Optional extra filter: check every original actual physical row whose three material IDs all lie in H, requiring its true integer count exactly1 (not just a cheap parity check). This removes no true target. The filter is not necessary for the preprocessor, and all formulas below hold with or without it.

If M empty, the actual target scope is impossible: any common exact target would give a retained binary H profile. Return bottom. Otherwise form its affine hull A_p=aff_{F_p} M separately over p=2,3 (the entries of M are the same actual binary vectors). Compute a_p=affdim A_p by exact Gaussian rank of differences against any one menu element. Because M⊂π_H(P_p) and this is affine, A_p⊂π_H(P_p). Restrict each full chart by

	P'_p = P_p ∩ π_H^{-1}(A_p).

This is an actual affine condition on H labels, transferred through that field's own chart; no enumeration of the full remaining chart. It is nonempty (any menu profile has a preimage in P_p), preserves every common true exact target, and satisfies the exact dimension identity

	d'_p = d_p − r_p(H) + a_p.

Indeed the affine projection P_p→π_H(P_p) has fibers of constant dimension d_p−r_p(H); restricting the image to affine A_p adds dim a_p. This handles H empty, constant-only H, and distinct offsets. If H empty, its sole empty profile belongs to both nonempty projections and the operator does nothing. If a constant actual readout is nonbinary or inconsistent across the two fields, the tested menu can be empty; this is a real common-target contradiction. No strict affine shrink can be claimed simply from a low number of binary profiles unless the measured hull rank actually drops. If H has small cheap rank but expensive projection has full affine span of this common menu, the expensive update is the identity.

The per-bank work is 2^{r_c(H)} polynomial in the actual matrix size and number of rows, entirely deterministic. This exact local projected common menu need not extend to a true exact target. Its hull is an outer necessary condition, not a solution set.

## 2. Mechanical saturation over all small actual generator spans

Fix k≥0. A generator index consists of a cheap field c∈{2,3} and a subset J of at most k actual material IDs. For the current nonempty chart pair P define

	H(P,J,c)={i∈[N] : s_{c,i}(P) ∈ span_{F_c}{s_{c,j}(P):j∈J}},

where s_{c,i}(P) is the homogeneous actual material readout on the tangent space of P_c. In particular every cheap-zero label is included automatically. This is basis invariant, mechanically found by Gaussian elimination on the current tangent coordinates, and its cheap rank at most k. It includes all actual material occurrences, not just one representative; different affine offsets are checked individually in the menu. Such banks include every hidden set of cheap rank ≤k in some H, because a basis of its cheap actual normals can be selected from within that set.

For each fixed generator index (J,c), define T_{J,c}(P) to be the pair update from §1 on this current H(P,J,c), with bottom conventions. Use the same optional full-row-in-H filter throughout if selected. T_{J,c} is deflationary: it restricts the pair of charts and never enlarges it.

It is also **monotone under the pair inclusion order**, even though the bank H is recalculated at each node. Proof: take nonempty P'⊂P coordinatewise. The cheap tangent of P'_c is a linear subspace of the old one. Every old cheap homogeneous readout relation remains valid on the restricted tangent by restriction of linear forms. Therefore

	H=H(P,J,c) ⊂ H'=H(P',J,c).

Each binary common profile on H' attainable in both restricted charts projects to a binary common profile on H attainable in both old charts. If using optional row filters, every original row wholly contained in H is also wholly in H', so its exact integer count filter survives this projection. Thus for the respective menus M',M,

	π_H(M') ⊂ M.

If the old menu is empty then the new one must be empty; if the new is empty its image update is already bottom. For both nonempty, affine projection commutes with formation of affine hull over either field:

	π_H(aff_p M')=aff_p(π_H M') ⊂ aff_p M.

This follows directly from affine linear combinations whose coefficients sum1, with no equality of coefficients across fields needed. A chart point in T_{J,c}(P') therefore lies in P'_p⊂P_p and its old H coordinate image lies in the hull required by T_{J,c}(P). So T_{J,c}(P')⊂T_{J,c}(P), coordinatewise. Bottom cases follow from its absorption. This proves monotonicity even if new dependencies create many new bank coordinates and affine offsets have changed.

Start at the given initial P^0. Enumerate all at most 2·∑_{j≤min(k,N)} binom(N,j) fixed generator indices. Recompute the current H at each update, and restart or continue scanning after a strict shrink. A non-bottom proper affine restriction of one field chart strictly decreases its dimension (a nonempty affine subset of equal dimension is identical). Consequently at most d_2^0+d_3^0 strict nonempty pair updates are possible and at most one additional update to bottom. Stop at bottom or after a full pass with no strict change. Any generator order works; one must ensure all fixed indices are checked on the final unchanged pair.

### Greatest fixed-pair theorem

If Q⊂P^0 is any common fixed pair (T_{J,c}(Q)=Q for all generator indices), induction by monotonicity proves Q⊂P^t for every intermediate updated pair: from Q⊂P^t and applying the next operator T, Q=T(Q)⊂T(P^t)=P^{t+1}. The terminal pair P^* is itself a common fixed pair below P^0, by the complete final pass or bottom absorption. It contains **every** common fixed pair below P^0. Therefore P^* is the unique greatest such pair and does not depend on update order. This argument also applies if the greatest pair is bottom (then no nonempty common fixed pair below P^0 can exist). Equality of chart pairs here is equality of their affine subsets in physical coordinates, not equality of arbitrary chosen basis matrices.

Moreover if the current physical exact target scope has a nonempty set X of true binary exact words, the actual per-field affine hulls Q_p=aff_{F_p} X form a common fixed pair: when a bank is tested on Q, all true target H profiles are retained, so their affine span is π_H(Q_p), every point of Q_p already satisfies the imposed hull, and the operator is identity. Thus these true target affine hulls lie inside the computed greatest fixed pair. Bottom is a sound exact-target contradiction; non-bottom is not a true exact feasible certificate. In particular a strict false local relaxation may survive all these projected checks.

Total work of this complete k-span closure is N^{O(k)}2^k poly(N,d_2+d_3), since each final unchanged pass or restarted pass costs the generator bank count times §1, and the number of strict recheck rounds is O(d_2+d_3+1)≤2N+1. This is polynomial for constant k and deterministic N^{O(log N)} for k=O(log N). It is a preprocessor or per-node subroutine for the actual cross-field rank-discordance branching theorem, not a standalone universal QP solver. If the fixed point has low rank in one chart, the mother's exact actual basis enumeration can finish; if it has a favorable rank-discordance bank, branch using that bank; otherwise another verified solver or UNKNOWN is needed. If k is increased, the greatest fixed pair can only become smaller, because for each smaller generator budget the larger-budget terminal pair is also a common fixed pair, but no strict difference is guaranteed.

The previously frozen fully affine-saturated Fourier subset-mode carrier has both affine charts equal to the affine hulls of their common true canonical physical targets. Hence this closure leaves both charts unchanged for EVERY k. It still has the strict low cheap/high expensive bank and is solved by cross-field phase branching; this demonstrates why local affine closure is not a replacement for nonlinear actual queries.

## 3. Strict actual positive cardinal ladder projected control

This is an analytic physical-source control for joint versus individual affine-hull updates on the *same saturated H bank*. It is not claimed harder than ordinary actual propagation. First the usual true force motif uses distinct labels P,F,G,J and rows (P,F,G),(P,G,J),(P,J,F), forcing P=1,F=G=J=0 in every binary exact word. Apply these same necessary constants to both charts.

Use four fresh logical labels x_1,…,x_4, a further free label q, three fresh s_1,s_2,s_3 and four fresh w_1,…,w_4. Set s_0=s_4=q, and put eight positive triple rows

	(s_{i−1},x_i,w_i),   (s_i,P,w_i),       i=1,…,4.

Every row proper and distinct: each w_i occurs in its two rows only, each x_i and s_i distinct from P and w's, q separate, and the force motif rows have distinct auxiliary labels. All logical rows connected via P and the chain pair overlaps; every logical material is used. Logical rows11, distinct material labels16.

Over any field after the force pins, the row equations are precisely

	s_i=s_{i−1}+x_i−1,
	w_i=1−s_{i−1}−x_i.

The same q appears at both endpoints, hence exactly one linear core constraint ∑_{i=1}^4 x_i=4 in that field; q is independently free and every other auxiliary readout determined. Conversely these formulas satisfy every row if that sum equation holds. Both GF(2),GF(3) charts have dimension4. The span of actual x normals has dimension3 (choose x_1,x_2,x_3 as its basis), and the homogeneous normals of q,s_i,w_i all have a nonzero coefficient on independent q. Thus the cheap-span saturation on those three x basis indices includes exactly x_1,…,x_4 and the constant force labels. This holds in each field.

Apply the previously audited plain positive 21× occurrence-cloud compiler, giving actual connected proper square cubic N=231. As in the prior cross-field Fourier carrier, logical clone equalities hold over both fields and every logical row solution lifts with a free private p_g per cloud group, q_g=1−logical clone−p_g. Choose the same existence-equivalent canonical p_g=0 in both fields. Every true logical word extends; full current canonical affine chart in each field is exactly the one just derived. In this chart the corresponding saturated H bank comprises all physical copies of the x labels and their private complementary readouts, plus constants from the force and canonical private pins. For any other logical label q,s_i,w_i, its physical copies and their complementary readouts retain their nonzero q homogeneous coefficient, so none enters H (their canonical private zero readouts are constants already included). No other physical dependencies are assumed. Thus every binary H profile is determined by four actual x bits with the appropriate fixed constants and complementary copies, and the same relation between its physical values holds in both fields.

The GF(2) binary projected x menu consists of all eight even-weight words. Its affine hull is the whole three-dimensional parity-even affine projection (weight-two differences span it). The GF(3) binary projected x menu consists of the four singleton words and the all-ones word, since weight must be1 modulo3; the singleton differences already span the whole dimension-three projection. Neither separate projected affine-hull restriction on this H changes its respective full affine chart. But common profiles require both modular weight conditions, and the only one is x=(1,1,1,1). No original row wholly contained in the x/force H adds any other constraint that would alter this common result. Thus the common H affine hull has rank0 in both fields, and one joint update shrinks BOTH charts from dimension4 to1, leaving only the q direction initially.

Actual true exact words are easy: the same ladder over the integers forces all x_i=1, and the rows (s_i,P,w_i) with P=1 force all s_i,w_i=0, including q=s_4. The force motif gives its constants. There is exactly one true canonical logical word and hence one true canonical physical word under p_g=0; without canonical choice private phases may remain. Ordinary actual unit propagation from P1 already solves this control. The example proves strict **local joint H-hull vs two separate H-hulls** and strict simultaneous rank drop, not greater power than arbitrary unit propagation, full single-field constraint solving, or arbitrary necessary saturation. It is not a fixedgap or solver lower-bound example.

Fixed logical replay c4-actual-logical-common-profile-GF2-GF3-cardinal-ladder-joint-affine-hull-saturation-replay-20261228.js enumerates all16 GF2 and81 GF3 affine logical words after force pins, verifies 1,067 field-row checks, calculates both saturated H banks, exact projected menu sizes8 and5 with common1, separate hull ranks3 and3, common0, and exact chart dimensions4→1 in both. It also verifies the unique canonical true logical word. No physical cubic compiler or lift was generated/run in this replay.

No generic useful common-profile rank shrink, favorable cross-field bank guarantee, fixedgap transfer, or NP inclusion is proved.
