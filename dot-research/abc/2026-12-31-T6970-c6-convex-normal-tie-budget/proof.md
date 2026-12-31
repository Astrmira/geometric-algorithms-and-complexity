# Convex normal-witness local tie budget and true rich-block consequence

Let k local labels have distinct ordered real axial coordinates \(x_1<\cdots<x_k\) and arbitrary transverse vectors \(B_b\in\mathbb R^2\). For a parameter \(w\in\mathbb R^2\) write \(h_b(w)=x_b^2-w\cdot B_b\). Let \(W=\{w_1,\dots,w_m\}\) be any finite set of distinct parameters in strictly convex position, so no affine line contains three of them. This includes the actual ordered pair-support samples \(w_{ij}\) at any one of the admissible tangent macros in the previous packets: its side equation \(w\cdot C_{ij}=1\) strictly exposes \(w_{ij}\) from all other pair supports at that macro (by the other macro strict outsider inequalities). Thus every sample is an exposed vertex of the convex hull of the samples and no three can be collinear. No prescribed cyclic order of W is needed.

For each w, a maximal collinear lower block is the full label set on one nonvertical supporting line of the ordinary planar stock \((x_b,h_b(w))\). Count only blocks with at least three labels. Different supporting lower blocks have disjoint interiors of their axial intervals, and may share an endpoint; their labels need not be consecutive in the full stock order. Write \(q_w\) for the number of distinct labels in the union of these nontrivial blocks.

## 1. A single fixed triple ties at at most two of the parameter states

For any ordered triple \(a<b<c\), define its divided chord residual: the value of the middle height minus the interpolation of the two endpoint heights at x_b. As a function of w this is affine. Its constant term at w=0 is the same residual for the strictly convex function \(x^2\), namely \((x_b-x_a)(x_b-x_c)<0\). It is therefore never identically zero. Its zero set is empty or an affine line, and consequently any prescribed triple is collinear at at most two of the actual W parameters. This bound does not depend on coefficients, numerical precision, the width of the normal polygon, or the scale of the axial coordinates. It is valid for every local label subset (and its induced lower hull/label order), not just the full stock.

## 2. A per-state and total short-triple budget

For a maximal collinear block of size s≥3, write its full-order label indices in increasing order \(a_1,\dots,a_s\). Count its \(s-2\) consecutive triples \((a_j,a_{j+1},a_{j+2})\) and use the integer span \(a_{j+2}-a_j\). Their sum is at most \(2(a_s-a_1)\), because each consecutive gap is counted at most twice. Across all blocks at one w the spans of their axial-order intervals sum to at most k−1 (interiors disjoint), and therefore the sum of these triple spans is at most \(2(k-1)\). The number of consecutive triples is at least one third of the sum of block sizes, hence at least \(q_w/3\). No triple is counted twice at the same state, because separate blocks intersect only at an endpoint.

If \(q_w\ge\delta k\), \(0<\delta\le1\), then at least \(\delta k/6\) of these consecutive triples have span at most \(12/\delta\), since the number of longer triples is at most \(2(k-1)/(12/\delta)<\delta k/6\). In the full order of k indices the total number of triples with span at most \(12/\delta\) is \(O(k/\delta^2)\): choose the least index, then the two larger ones within this span. Each fixed triple can be collinear at at most two W states by §1. Summing the small-span triple incidences gives
\[
            \boxed{\quad
              \#\{w\in W:q_w\ge\delta k\}=O(\delta^{-3}).
                     \quad}                                  \tag{1}
\]
The constant is absolute. In particular the number of actual distinct coarse macro parameter states at which a fixed positive fraction of all local labels lie in nontrivial collinear lower blocks is bounded independently of the stock size and macro count.

Summing the distribution tail, or ordering the q_w values using (1), gives
\[
                          \sum_{w\in W}q_w=O(k m^{2/3}).       \tag{2}
\]
For an equivalent constructive count, call a block dense when \(s\ge\delta(a_s-a_1+1)\), otherwise sparse. Each dense block contributes at least \(s/6\) triples of span ≤\(12/\delta\) by the same span bound, so the total sum of dense block sizes across all states is \(O(k/\delta^2)\). At each state the sum of the sparse block sizes is at most \(2\delta k\), since the disjoint interiors give total interval spans ≤k−1 and at most k−1 blocks occur. Optimizing at \(\delta=m^{-1/3}\) yields (2) and accommodates shared block endpoints exactly. Both estimates hold on every induced axial-label subset, with k replaced by its size and the blocks recomputed on that subset. This latter hereditary statement can matter when choosing fine local labels.

The weak local supporting pair graph at w consists of the path of consecutive lower hull contacts and the possible extra edges inside maximal collinear blocks (all pairs on such a line). At any fixed coarse macro state \(w_0\), under sufficiently small normal perturbations all new strict pairs must be weak lower pairs of the fixed limiting bank at \(w_0\), since the finitely many strict blocking inequalities persist. Thus the only additional weak pair variety beyond the chain of lower hull segments at that state comes from the collinear blocks. If one tries to replay a large complete local pair inventory through a fine macro partner cluster near each of many coarse distinct W states, (1),(2) quantify the cost: genuinely large collinear banks cannot occur densely across that collection. This is a restriction on that specific repeated-degeneracy mechanism, not a global bound on all strict local pair events (the old single-scale selector can make all pairs strict at differing states).

## 3. Pair-codegree and a genuine ordinary rich-block transfer

Fix r≥3 and take the indexed bank of maximal lower collinear blocks of size at least r, over W. A given pair of local labels a,b is contained in at most one such block at any one state, because the two distinct axial coordinates determine one affine supporting line. Each other label c in such a block yields a collinear triple a,b,c, which occurs at most twice across W by §1. Thus the physical-label pair codegree of this block bank is at most
\[
                             \lambda_r\le\frac{2(k-2)}{r-2}.  \tag{3}
\]
In particular this pair-codegree bound is for the complete actual block inventory, not a chosen partial labeling of a larger trace.

These **exact scalar supporting blocks** can all be turned into genuine strict ordinary ball traces on one actual point stock. For every block let its fixed supporting score be
\[
              F_{w,\ell,c}(b)=x_b^2-w\cdot B_b-\ell x_b-c
\]
zero exactly at that block and strictly positive at every other label. Choose a common small positive transverse scale \(\delta_0\) and actual ordinary sites
\(P_b=(x_b,\delta_0 B_b)\in\mathbb R^3\).
Choose a positive τ smaller than the minimum of the finitely many strictly positive outside-block residuals (if there are none, choose τ arbitrarily), then take \(\delta_0\) so small that \(\delta_0^2\|B_b\|^2<\tau\) at every label. The actual ordinary sphere powers
\[
       x_b^2+\delta_0^2\|B_b\|^2-w\cdot B_b-\ell x_b-c-\tau
\]
are strictly negative precisely on their given block, and strictly positive elsewhere. The linear transverse score coefficient is \(-w/\delta_0\) in the actual physical coordinates. Completing squares shows a genuine ball radius, strictly positive because the trace contains at least one actual point with negative power. Thus (3) persists for actual strict ordinary ball traces on k distinct ordinary points; we did not reinterpret an arbitrary subtrace as a new ball.

Apply the independent precision-free physical point-pair low-codegree incidence theorem from the C2 packet c2_global_precision_free_low_codegree_incidence, whose stated range is r≥k_0(ε), to obtain the further conditional consequence for this rich-block bank:
\[
              M_r \le C_\epsilon\,\lambda_r (k/r) k^\epsilon
                 = O_\epsilon(k^{2+\epsilon}/r^2),
      \qquad r\ge \max(3,k_0(\epsilon)).                      \tag{4}
\]
The comparison uses actual sphere traces and the physical codegree assumption, and does not generalize it to fractional pairwise overlaps. The elementary estimates (1)–(3) are independent of that C2 theorem. They remain true even if it is not invoked. For the original C6 tetrahedron problem these are selector-architecture restrictions, not a proof of unrestricted near-linear independence or a polynomial-saving construction.

## 4. Exact native control

The companion check.py uses the actual strict macro support parameters of the independently verified lex-tangent construction, not arbitrary numerical random normal angles. For each chosen local row it prescribes two distinct piecewise-affine convex height banks with many collinear blocks at two linearly independent genuine support parameters, by solving the exact two-by-two coefficient system for each transverse B label. It enumerates every weak supporting line and maximal local lower block at every actual sampled normal, tests all ordered local triple ties across all states and checks the short-span accounting and actual pair-codegree of rich blocks. It then uses one common rational physical transverse scale and the exact above strict ordinary sphere powers to verify every full block and every outsider. Additional banks use arbitrary parameter-specific lower height samples and induced axial-label subsets. These finite controls are verification of the mechanisms, not the proof of the asymptotic budgets.
