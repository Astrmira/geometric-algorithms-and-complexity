# Mixed interior/exterior/halfspace grid entropy and Möbius chart minimization

This extends the deterministic entropy upper of main `11-entropy.tex` (R11E) to mixed signs of ordinary spheres and planes, with the same order \(O_d(R(1+D_h))\). It therefore allows a common inversion/Möbius chart to be chosen before applying the entropy estimate, including a different chart per threshold. It is not an upper smaller than the full logarithm for arbitrary free 3D samples without an entropy assumption.

## 1. Claim and setup

Normalize a compactly supported law to \([0,1]^d\). At inverse threshold R≥1 take the nested dyadic grid of side \(2^{-h}\), \(h=\lceil(\log_2 R)/d\rceil\), with \(N_0=2^{dh}\in[R,2^d R]\) fine cells. Let their masses be \(p_i\) and \(D_h=\sum_i p_i\ln(N_0p_i)\). The mixed family contains open/closed ordinary interior balls, open/closed exterior balls (complements of the corresponding opposite closed/open balls), and open/closed affine halfspaces. Then there is a common strong net of actual support sites for this entire family of size
\[
\tag{1}
O_d(R(1+D_h)).
\]
The original interior-only argument supplies sharpness of this order under the same worst entropy budget (the larger family includes the old witnesses). We establish only the new upper here.

We follow the main entropy proof, replacing its geometric column count by a mixed one. Begin with a finite positive weighted stock, selecting one actual representative from every nonempty fine cell. Work in fine-cell units so a level-j cube Q has side \(L=2^j\). A range is now called missed if it avoids all these initial representatives. We will cover the remaining missed tasks at absolute mass threshold \(1/(2R)\), as in the main proof, using a universal VC count for affine signs on the paraboloid lift.

Every missed interior-ball hit x has distance to its center at least \(r_{\rm ball}-\sqrt d\) (use a representative in x's own cell). Every missed exterior-ball hit x has distance at most \(r_{\rm ball}+\sqrt d\), by the same argument with reversed inequalities. The inequalities with either boundary convention suffice. Assign each interior or exterior ball to the first j with \(r_{\rm ball}^2\le16dL^2\), or the last level h if necessary. Then the corresponding missed hits of either sign lie in a box centered at that ball center of side \(O_d(L)\) below the last level: for interiors this is immediate; for exteriors use the added \(\sqrt d\) bound. Hence they meet at most a fixed B_d level cubes; the last level is one cube only. Assign halfspace ranges to the last level.

## 2. Mixed thin-column bound

For each level cube Q let U_Q be the union of fine cells of Q having some actual missed-range hit at that level, of any permitted type. Level zero allows the whole cube. We claim
\[
\tag{2}
|U_Q|L\le C'_d L^d .
\]
We may choose a possibly different actual range and witnessed label x for each relevant cell, as in the original chapter. Partition witnessed cells by type, signed coordinate axis, transverse indices, and longitudinal residue modulo \(4d+1\). For every type we show two distinct witnessed cells with identical such data are impossible. In each case let y be the **initial actual representative in the other witnessed cell**, ordered in the chosen signed direction from x's cell. Their longitudinal coordinate difference t satisfies \(4d\le t\le L\), and every transverse difference has magnitude at most one. Boundaries cause no failure because we obtain a strict improvement in the relevant power.

**Interior ball.** For j>0 minimality of assigned level gives \(r_{\rm ball}>2\sqrt d L\). Since x's own representative is missed, the original argument bounds \(M=\max_i|c_i-x_i|\ge L\): otherwise every point of this fine cell is within \(\sqrt d(L+1)\le2\sqrt d L<r_{\rm ball}\) of c. Choose an axis realizing M directed toward c. Along it squared-distance change is \(t^2-2Mt\le-4d M\); all other coordinates contribute at most \((d-1)(2M+1)\le3(d-1)M\). The representative y is strictly closer than the actual hit x, hence also a hit, contradiction.

**Exterior ball.** Choose axis at maximum \(M=\max_i|c_i-x_i|\), directed *away* from c. Here j>0 and x an exterior hit imply \(M\ge r_{\rm ball}/\sqrt d>2L\), with nonstrict comparator harmless. Longitudinal squared-distance change is \(t^2+2Mt\ge 8d M\). The remaining coordinates contribute at least \(-2(d-1)M\) in total, since the squares of their small displacements are nonnegative. Thus the representative y is strictly farther than x, hence a hit of the very exterior range that was missed, contradiction. This direction differs from the interior argument and is required for the exterior sign.

**Halfspace.** Express its hit side by a linear form \(\langle b,x\rangle\) exceeding (or at least) a threshold with b nonzero. Choose a coordinate attaining \(\max |b_i|>0\) directed into the halfspace. Its contribution to the form's change is at least \(4d\max|b_i|\), while the remaining negative contributions total at most \((d-1)\max|b_i|\). Thus y is strictly deeper and a hit. A constant full range cannot be missed by the representatives, and an empty one is irrelevant.

There are only O_d(\(L^{d-1}\)) descriptions, including the three types and \(2d(4d+1)\) signed-axis/residue options. This proves (2) simultaneously for both strictness conventions; no radius spread bound is involved.

## 3. Moment and shared sampling, for the mixed family

Now the original entropy proof's local tasks apply to the *unions* U_Q. Let \(a_Q=\mu(U_Q)/\eta\) with \(\eta=1/(2B_dR)\). Every missed heavy range of mass at least \(1/(2R)\) hits at least η mass in one of its assigned level cubes and only labels in U_Q there. (For halfspaces its one assigned cube suffices as well.) Define \(M_i=\max(\{1\}\cup\{a_Q:i\subseteq U_Q\})\). The U_Q at each fixed level lie in disjoint cubes, so \(\sum_Q a_Q\le1/\eta\) at that level.

Take \(\beta=\ln(3/2)/(d\ln2)\). Since \(a_Q^\beta\le (3/2)^j(1+a_Q/L^d)\), (2) and the level cube count give
\[
\sum_i M_i^\beta
\le N_0+\sum_Q |U_Q| a_Q^\beta
\le N_0+C_d\sum_{j=0}^h(3/4)^j(N_0+1/\eta)
=O_d(N_0).
\]
With the same weights \(w_i=1+\ln M_i\), entropy concavity yields \(\sum_i p_iw_i=O_d(1+D_h)\).

The mixed family of sphere and plane signs has finite VC dimension at most d+2, exactly as needed: on the paraboloid lift \(x\mapsto(x,\|x\|^2)\) these signs are ordinary affine halfspaces of either orientation, including the zero-coefficient case. Thus the local independent sample and double-sampling arguments of main `11-entropy.tex` for each conditional task U_Q remain valid with no increased depth factor. Sampling from the single global law with density proportional to \(w_i\) relative to μ costs \(O_d(R(1+D_h))\), and the expected constant-size local repairs sum over at most \(2N_0\) cubes. More explicitly for a_Q≥1 use \(b_Q=O_d(a_Q(1+\ln a_Q))\) local samples to have task failure ≤\(1/(4a_Q^2)\); a global sample of size O(W/η) with W=Σp_iw_i dominates enough such local draws with comparable failure. On failure reapply ordinary local net theorem; expected repair O_d((1+\ln a_Q)/a_Q)=O_d(1). At most 2N_0 cubes across all levels. This supplies a true common labeled net and proves (1) for finite weighted samples.

For an arbitrary compact law, partition the support by fine cell and any finite family of heavy closed mixed queries, replace each nonempty positive-mass piece by an actual point and preserve all tested masses/entropy. The finite result gives the uniform bound for that finite family. Hitting a closed range is closed in the compact tuple space of support points (allow repetitions), so the finite intersection property handles all closed heavy members. Every heavy open interior ball contains a smaller closed one of mass at least \(1/(2R)\); every heavy open exterior contains a closed exterior of slightly increased excluded radius with that mass; every heavy open halfspace contains a slightly moved closed halfspace of that mass. Continuity from below gives each assertion (including zero-radius exterior by positive approximating radius). Thus (1) holds simultaneously. This discussion matters for real singular probability supports with positive spherical boundary mass.

## 4. Inversion/Möbius consequence

An ordinary inversion about a pole a outside a compact support maps that support homeomorphically to another compact set. For any ordinary ball its membership outside the pole is transformed to another interior ball, exterior ball, or halfspace according to the sign of its squared power at a. Explicitly for \(y=(x-a)/\|x-a\|^2\),
\[
\|y\|^2(\|x-c\|^2-r^2)=
\Pi\|y\|^2-2(c-a)\cdot y+1,\quad
\Pi=\|c-a\|^2-r^2,
\]
and \(\|y\|^2>0\). For \(\Pi>0\) complete the square to an interior inequality, for \(\Pi<0\) the inequality reverses giving an exterior, and for \(\Pi=0\) it is affine. Halfspaces and exteriors transform within the same mixed class. Similarities preserve the class as well; compositions give the usual Möbius sphere/plane preservation on any domain avoiding poles. Thus the true strong net count of the full mixed family is invariant under such common transformations, and for the interior-only problem a mixed net after transformation certainly pulls back to an ordinary-ball net.

Consequently, for any finite stock P, any permitted inversion a (not an actual label), and any R, compute grid deficiency after normalizing the transformed compact stock to a cube. Then
\[
\tau_R^{\rm balls}(P)\le C_d R\big(1+D_{h(R)}(\iota_a P)\big),
\]
with a constant independent of pole distance, distortion, and arithmetic precision. One may take the infimum over available common charts separately at every threshold. The same is true for arbitrary compact measures with a pole outside the support. This is a genuine extra entropy test for all-scale constructions; it does not imply that such entropy deficiencies must be small for an arbitrary stock in some chart. A fixed smooth inversion on compact support away from its pole preserves entropy dimension up to bounded scale factors, so it is not a way to turn all singular measures into full-dimensional ones.

## 5. Exact physical controls

The replay enumerates physical finite stocks and representative-missed true interior, exterior and affine halfspace tests (including distinct open and closed boundary behavior), assigns their actual relevant cells to radius levels, and checks the mixed signed-column certificates and thin-cell inequalities. Independent exact inversion controls check actual interior/exterior/plane conversions for rational poles on both sides of true sphere boundaries, with original label membership preserved. The replay covers 6 physical stocks, 6,843 actual labels, 2,695 missed tests (895 interior, 900 exterior, 900 halfspace), 1,026,130 representative non-hit comparisons, 17,800 actual relevant hit-cell occurrences, 972 true mixed cube counts, and 1,239 signed-column certificates (237 interior, 501 exterior, 501 plane). Its 420 actual rational inversion identities split equally among interior/exterior/plane conversions. The power-moment and shared VC sampling extension is analytical as above.
