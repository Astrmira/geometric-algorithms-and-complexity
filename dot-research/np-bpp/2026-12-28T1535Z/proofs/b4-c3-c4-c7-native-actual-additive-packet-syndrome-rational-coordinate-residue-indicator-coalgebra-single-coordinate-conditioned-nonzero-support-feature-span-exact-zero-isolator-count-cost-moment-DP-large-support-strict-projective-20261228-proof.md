# Rational coordinate-residue isolator for exact zero-syndrome counts and additive cost optimization without a low cut width

B4, 2026-12-28. Exact additive tree/packet theorem, with C3/C4/C7 adjacent support-hull, finite function and group DP credit. This is separate from the preceding field-monomial nonlinear cut filters: it can count exact target tuples globally without constructing any cut list, provided a measured low coordinate-interaction degree certificate exists. Rational arithmetic (not merely mod 3) is essential. No new raw inventory, high-girth transfer or universal low degree is claimed.

## 1. A rational feature coalgebra on finite residue sums

Use the verified explicit additive tree menu model from the local pair-closed GF3 packet theorem: finite local states, adjacent compatibility tables (arbitrary already verified/pruned tables), local syndromes g_i(σ_i) in GF(3)^δ, and target total zero. Equivalently any actual finite menu tree with additive syndrome in a product of fixed finite residue groups. The exact physical interpretation requires every actual target to give such a tuple, and actual carried readouts/rows verified for backfill; no generic packet acquisition premise added here.

Use Q rather than GF(3) as coefficient field. For h≥0 define the feature dictionary

  Φ_h(s)_{J,a}=1[s|_J=a],  J⊂[δ], |J|≤h, a∈GF(3)^J,                     (1)

including the empty set feature equal to one. The cube coordinates themselves remain GF(3), but feature values are ordinary integers 0,1. This dictionary may be linearly redundant, which is harmless. Its size is

  D_h=Σ_{j≤min(h,δ)} binom(δ,j) 3^j ≤ (1+3δ)^{O(h)}

(with h=0 giving dimension one). For fixed h it is polynomial in δ; for δ≤poly(N), h=O(log N) it is quasipolynomial.

For U,V in Q^{D_h} define the exact bilinear map

  B_h(U,V)_{J,a}=Σ_{b∈GF(3)^J} U_{J,b} V_{J,a−b}.                       (2)

Here the residue subtraction a−b is mod3 in each coordinate; all summation and multiplication of entries is rational. For actual vectors x,y,

  B_h(Φ_h(x),Φ_h(y))=Φ_h(x+y).

Indeed exactly one b is x|_J, and then the indicator on y has value one iff x+y gives a. Thus (2) stays in the same subset J and never raises the interaction degree. It is equally valid over integer or rational polynomial coefficient rings for moment sums below. It generalizes verbatim to any finite product of explicitly small residue groups by using the appropriate local sum.

For an actual attainable set S⊂GF(3)^δ, E_h(S)=span_Q{Φ_h(s):s∈S}. The union operation is subspace sum; the sumset operation E_h(S+T) is the span of B_h applied to pairs of bases of E_h(S),E_h(T). Both equalities are exact by bilinearity and the independent realization of all pairs of points. Empty S gives zero-dimensional feature span. We can retain each independent basis column as an actual 0/1 feature vector and its actual syndrome representative: when taking a union, select a subset of the input actual bases; for a sumset, combine representatives and select an independent subset of their actual sum features. This makes every rank test and subsequent separator matrix a 0/1 rational linear algebra problem. Gaussian elimination or fraction-free exact elimination has polynomial bit complexity in D_h. For arbitrary-degree trees combine child spaces sequentially; no exponential product over number of children is needed. The local-edge compatibility union over states is counted explicitly.

## 2. Mechanical exact span of every nonzero attainable total

The key is to acquire the feature span of the nonzero attainable totals WITHOUT testing all GF(3)^δ possible syndromes. A run with a single chosen coordinate j adds only three states to each message.

For each node, each local state σ, and r∈GF(3), store the exact feature span of sums attainable on its descendant subtree with the local state fixed and total coordinate j equal to r. At a leaf the state contributes one feature in exactly its actual residue bucket. At an internal vertex, union the compatible child states separately in their residue buckets, then combine the child sets by the bilinear sumset operation (2), adding the residue buckets mod3. Add the vertex's own contribution by pairing with its feature vector and shifting the residue bucket accordingly. All child choices are independent once the vertex state is fixed: this is the actual tree condition, including any explicit edge-pair deletions or equality copies. Thus induction proves exact feature spans, not a synthesized feasible set. A postorder is sufficient for the unconditioned total at the root, and reroot if desired.

At the root sum the subspaces over allowed root states and r=1,2. This is exactly

  L_j = span_Q{Φ_h(s): s is an attainable total and s_j≠0}.               (3)

Repeat for each j; each run uses only a local three-valued residue interface rather than all δ coordinates. Compute

  L_nonzero = Σ_{j=1}^δ L_j.                                             (4)

An attainable total is nonzero iff at least one coordinate is nonzero, so (4) is EXACTLY the span of every nonzero attainable total's feature vector. The union may contain the same vector in several L_j, which changes neither its span nor its meaning. We never treat a union of *counts* as a disjoint count.

The test and acquisition are now ordinary rational linear algebra:

  Φ_h(0) ∉ L_nonzero   iff there is p∈Q^{D_h}
       with p^T Φ_h(0)=1 and p^T L_nonzero=0.                             (5)

The forward implication extends a linear functional from a basis of L_nonzero and Φ_h(0); the reverse is immediate. Solve an exact rational system for p. It has polynomial bit complexity because its coefficients are 0/1 actual feature representatives and the right side is 0 or1. Let

  P(s)=p^T Φ_h(s).

On EVERY attainable total s, P(s) is exactly 1 at zero and 0 at nonzero. It need not behave this way on unattainable totals. Call p a verified degree-h rational target isolator. This is a specifically measured support-degree criterion. If (5) fails, the method is unavailable at this degree, not a NO or YES conclusion. If (5) succeeds while zero is unattainable, P is zero on the entire attainable support and the exact count below correctly gives zero. For δ=0 there are no nonzero totals and the constant isolator is valid. For an arbitrary fixed target t, subtract t in the contribution of one vertex and repeat.

This acquisition differs from C3 scalar finite-spectrum moment/Hankel recovery: it does not need a small number of different energies or support totals. It differs from the preceding GF3 monomial vanishing filters: rational P has an actual integer counting interpretation on the reachable support and is global, without a bound on exact/affine/nonlinear cut list width. It uses previous group DP and finite-feature span principles, with the new one-coordinate-conditioned acquisition of the entire nonzero-support span.

## 3. Exact rational moment sum and target witness/count/cost DP

Compute the unconditioned moment SUM over tree-consistent tuples. For every node state define the vector

  M_{i,σ}=Σ_{actual descendant assignments with state σ}
                     Φ_h(total descendant syndrome).

At a leaf it is Φ_h(g_i(σ)). To combine, sum M for all child states compatible with the fixed parent state, and pair independent children via the bilinear B_h, then pair with Φ_h of the parent contribution. This follows from distributivity of a bilinear map over a sum of actual assignments. Unlike the span computations in §2, these sums are over disjoint menu states for each child and count every actual assignment once. The final root sum over allowed states is M=Σ_{compatible tuples} Φ_h(total).

All entries of the unweighted M are nonnegative integers ≤ the product of the explicit menu sizes. Exact bit length is polynomial in the explicit input, including if this count is exponential. Now use (5):

  p^T M = Σ_{compatible tuples} P(total)
         = # {compatible tuples with total zero}.                        (6)

Thus the rational result is an exact nonnegative integer. We did not use finite-field counts mod3 and then infer an integer count. This distinction is essential. If it is zero then no global tuple meets the target, yielding exact NO for the represented target-necessary chart. If positive, backfill a witness by successively pinning a local state and recomputing (6), retaining a positive-count choice. The original p remains valid for every such prefix, since each newly reachable total was already in the original reachable set. No repeated isolator acquisition is required. There are polynomially many calls in the explicit input. All tuple counts and witnesses respect the actual specified compatibility tables and hidden syndrome.

For any verified additive integer cost c_i(σ), the same idea gives an exact optimizer. Shift each local minimum so that costs are nonnegative, recording the total shift. Suppose the measured total cost span

  C = Σ_i (max_{σ} c_i(σ) − min_{σ} c_i(σ))

is within the desired computational budget. Work with polynomial coefficients in an indeterminate t of degree≤C. At a leaf multiply its feature vector by t^{shifted local cost}; at each internal node sum over compatible child states and use the bilinear formula (2) in the coefficient ring Q[t], then multiply by the node's own t-power. At the root obtain

  M(t)=Σ_{compatible tuples} t^{shifted total cost} Φ_h(total).

Consequently p^T M(t) is precisely the nonnegative integer count polynomial for syndrome-zero tuples at each shifted cost. Its least nonzero coefficient index gives the exact minimum and its coefficient gives the number of minimizing tuples. For a witness, preserve that coefficient positive in the same prefix self-reduction with the fixed p; use the recorded shifts carefully, or keep the original globally shifted cost convention throughout. Exact integer moment polynomial coefficients are bounded by the total tuple count; p rational has polynomial bit length. Ordinary polynomial arithmetic gives a polynomial dependence on C (pseudopolynomial if huge binary-encoded costs). No supplied low-degree statistical expectation replacing actual cost is involved.

For a physical near solver, the additive cost must really count the specified metric on one actual reconstructible word, for example a once-owned set of actual row failures in a verified response chart, or verified physical material weights. Do not assume arbitrary hidden physical costs decompose. The previous full packet coverage gives an exact Boolean physical word if all relevant carried character values are binary and all actual row equations are retained. Partial coverage uses precisely the previous actual uncovered-row union payment and legal clamp/trim proof D≤2P; cost optimization can improve this only when its relationship to actual payment or defects is independently verified. If a full true-target-necessary chart has no syndrome-zero tuple, this is exact NO; it is not automatically an original all-legal fixed-gap lower bound outside the chart. Counts of packet tuples equal counts of represented global evaluations under the original unique local-state restriction condition, not automatically counts of all physical private completions.

Runtime for acquisition plus count/witness is poly(explicit input,δ,D_h,3^h); each of δ runs has three residue buckets, and (2) has 3^{|J|} summands. Polynomial bit complexity includes exact rationals. With polynomial explicit packet data, δ≤poly(N) and a verified h=O(log N) isolator, deterministic quasipolynomial time; fixed h gives polynomial time. Additive optimization remains so if C is at most the corresponding polynomial/quasipolynomial budget. This is one conditional measured criterion, no generic small h.

## 4. Strict scalable abstract control: many syndromes, large affine width, minimal isolator degree two

Use m independent copies of the four-projective-line GF3 sign system

  q_3−q_1−q_2=0, q_4−q_1+q_2=0.                                        (7)

As in the earlier nonlinear-filter proof, the four syndrome columns are (−1,−1),(−1,+1),(+1,0),(0,+1); all four projective lines are distinct. All-sign choices q_i∈{±1} never give zero total, since one of sum/difference of the first two signs is zero. Moreover THEIR ATTAINABLE SYNDROME SET IS EXACTLY the eight nonzero points of GF3², each with two preimages. To verify without a search, GL_2(GF3) permutes the four projective coefficient lines, and maps a chosen representative to ± the representative of its image. Relabeling the four sign choices and absorbing these ± signs thus maps the attainable syndrome multiset equivariantly. The group acts transitively on its eight nonzero points; all 16 assignments give nonzero, hence equal multiplicity 2 on each.

Take a path of 4m vertices, one per sign label in each copy. Each vertex has a singleton mode-0 state contributing zero and two mode-1 states contributing its column or the negative in its own two-coordinate syndrome block. Require neighboring modes equal (within either mode the sign choices are unrestricted). Thus all vertices use the same mode. Order the path with the first two columns of every block in the first half, the remaining two columns in the second half (any such fixed interleaving). In mode 0 there is exactly one tuple, total zero. In mode 1 each block has a nonzero syndrome independently, so attainable total support is exactly

  S = {0} ∪ (GF3² \ {0})^m,    |S|=1+8^m.                               (8)

The total number of compatible tuples is 1+16^m. It has full affine span of dimension 2m: each local eight-point set spans F3² affinely, and the mode-1 support is their full product. The target isolation problem is not one of few reachable totals.

Every local state and every adjacent allowed pair survives degree-one affine hull pruning from the earlier theorem. In mode 0 this is true by the actual zero tuple. For mode 1, fixing a state or pair fixes at most two sign columns in any block; the remaining unrestricted GF3 columns span the entire syndrome space (any two distinct columns independent), so zero can be obtained at the level of affine hull of the remaining sign choices. The independent unfixed sign values span their full GF3 coordinate lines affinely, so the conditioned full attainable-sum affine hull contains zero. For the central cut, choose any allowed mode-1 endpoint states. At most two blocks are affected by their fixed signs; on every other block both shores each have two independent columns with freely varying signs, so each side's affine hull is all GF3² in those coordinates. The complete conditioned full hull contains zero by the same argument, hence the two matching affine hulls have nonempty intersection. Its direction dimension is at least 2m−4. This supplies a linear lower bound on the measured affine filter width of this fixed tree for growing m; not a lower bound on every tree or solver.

Nevertheless the exact rational isolator

  P(s) = 1 − (1/m) Σ_{i=1}^m (1−1[s_{2i−1}=0 and s_{2i}=0])             (9)

has coordinate-feature degree two. On mode 0 it equals1 and on mode1 it equals0, since every block is nonzero. The one-coordinate-conditioned feature-span method acquires some exact degree-two isolator from the actual menu structure; (9) is an analytic witness of its existence, not an assumption that the hidden mode is known to the algorithm beyond the explicitly provided menu compatibility. It yields exact count one.

There is no degree-one rational isolator for this support. A linear combination of degree≤1 residue features is a constant plus a sum of univariate functions. If it vanishes on the product of all eight nonzero points in each block, fix every other block. The sum of its two univariate functions in that block must be constant on all eight nonzero pairs. Holding the second coordinate at a fixed nonzero value and varying the first through all GF3 shows the first univariate function is constant. Similarly the second is constant. This holds in all blocks, hence the polynomial is constant everywhere, contradicting value1 at zero. Thus exact minimal h=2 for all m≥1. This is a strict high-support/high-affine-width versus low-degree-isolator separation on an abstract tree system. It is deliberately not claimed as a new physical hard benchmark or as a lower bound against earlier exact DP on a different chart/tree.

## 5. Honest degree boundary and finite controls

For the full GF3^δ attainable support, the exact minimum isolator degree is δ. The obvious product of zero-coordinate indicators uses δ coordinates and is an exact isolator. Conversely restrict each coordinate to {0,1}, and take the alternating mixed difference over the 2^δ Boolean subcube. For any term involving fewer than δ coordinates, one missing coordinate's two contributions cancel exactly over Q, giving zero mixed difference. The zero indicator has a single nonzero value (at all-zero), with mixed difference ±1, contradiction. This remains true even for very easy additive systems of δ independent ternary choices (one per coordinate), which is an honest degree limitation of this method, not a general complexity obstruction.

Companion standalone JS (no raw inventory) implements the exact rational residue-indicator feature dictionary and coproduct, one-coordinate-conditioned path span recursion retaining actual representative totals, primitive integer elimination and exact rational null-separator acquisition, then exact integer moment sum evaluation of the acquired separator. Independently exhaustive fixed attainable supports and counts verify the spans, isolation values, count. No modular count inference. Fixed results:

* d=2,3 and h=1,2: direct feature coproduct comparisons PASS.
* Synchronized four-projective-line controls m=1,2,3: syndrome rank 2,4,6; attainable support counts 9,65,513; compatible tuple counts 17,257,4097. Degree-one nonzero-feature ranks 5,9,13 and no isolator; degree-two ranks 8,31,70 and mechanically acquired isolators returning exact count1 in every case.
* Independent full residue cubes d=1,2,3: reachable supports 3,9,27. Degree d−1 test fails, degree d succeeds with exact count1, in agreement with the analytic bound.

The moment polynomial cost extension is proved algebraically in §3; these fixed controls replay the unweighted count, not a new actual cost benchmark.

Actual status: the root's N2115 local packet chart had measured hidden dimension64 in its maximum-overlap tree. No rational isolator acquisition or degree measurement on that raw benchmark by this worker. This theorem is a next conditional target-facing acquisition test, even if previous linear/nonlinear cut widths are large. It may fail at all allocated small degrees; absence of a low-degree separator is simply UNKNOWN for this method. Neither a universal NP⊆BPTIME(n^{O(log n)}) algorithm nor NP⊆BPP follows from the above conditional criterion.