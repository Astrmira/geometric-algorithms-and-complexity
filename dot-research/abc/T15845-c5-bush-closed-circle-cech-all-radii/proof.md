# Bush Conjecture 3.2.1, complete closed Čech clause for the circle

Status: full general theorem proved via a double-probability incidence, independently of our preceding special hemispherical proof. Independently audited before archival. This closes the **entire Čech first clause** of the stated 2021 conjecture, not merely the first critical endpoint; the Vietoris–Rips second clause is already established independently by Michael Moy 2023 and is not new here. Focused priority check below.

## 1. Exact external question and conventions

Johnathan E. Bush, *Topological, geometric, and combinatorial aspects of metric thickenings*, PhD thesis, Colorado State University, August 2021, Chapter 3, §3.2, **Conjecture 3.2.1**, PDF page 50 (zero-based P49, printed page 42 in the author-hosted copy).
- Exact author-hosted primary PDF: https://people.clas.ufl.edu/henry-adams/files/JohnBush_PhdThesis2021.pdf
- Institutional thesis record and permanent DOI: https://mountainscholar.org/items/79100594-b49d-46d2-ab9e-afb063cbfb17 ; https://doi.org/10.25675/3.03624 .
- Older Colorado State author's URL may redirect; use the verified author-hosted PDF above.

In the thesis, circumference of S¹ is 2π; its Čech scale r is **twice the ball radius**, thus support must lie in a closed circular arc of length r. The first clause predicts Čech metric thickening Cech^m_≤(S¹;r)≃S^{2k−1} whenever
       2π(k−1)/k ≤ r < 2πk/(k+1),     k=1,2,....
The second clause predicts the corresponding odd spheres for the closed Vietoris–Rips thickening on its different scale intervals 2π(k−1)/(2k−1)≤r<2πk/(2k+1).
The source explicitly proves only Čech 0≤r<π (Lemma 3.2.7, PDF P55) and Rips up to and including r=2π/3 (Theorem 3.2.3, P52). Corollary 3.2.4 only gives a retract sphere and hence nontrivial groups at other scales; Question 3.2.5 proposes a stronger direct union-of-supports property sufficient for the conjecture. Our proof neither assumes nor claims Question 3.2.5.

Michael Moy, *Vietoris–Rips Metric Thickenings of the Circle*, J. Appl. Comput. Topology 2023, arXiv:2206.03539, https://arxiv.org/abs/2206.03539 and https://arxiv.org/pdf/2206.03539 , establishes the complete Rips clause by quotient/cell methods. Its theorem, abstract and construction concern Rips, not the remaining Čech clause. Focused searches for later closed circle Čech metric thickening, Bush Conjecture 3.2.1 Čech, and exact closed π endpoint found the Rips theorem, persistent barcode comparisons (which explicitly ignore endpoint decorations), the recent OPEN metric thickening equivalence arXiv:2512.23108, and prior circle ABSTRACT simplicial theorem Adamaszek–Adams 2017 Theorem 9.7 (closed critical continuum even-sphere wedge). No already published primary proof of the closed Čech clause located in this focused search. This is not an exhaustive publication-priority claim.

## 2. The theorem and the empty-gap structure

Use r in the thesis convention (length of support arc). Let 0≤r<2π, put L=2π−r>0, and k=floor(2π/L). Equivalently L∈(2π/(k+1),2π/k], exactly the scale range in §1. For a closed support stock A⊂S¹, A nonempty, write
 W(A)={u∈S¹ : d_geo(u,p)≤r/2 for all p∈A}.
For a probability measure μ write W(μ)=W(supp μ).

**Gap lemma.** Each W(A) is either empty or a union of at most k disjoint nonempty closed arcs (possibly individual points), with each such component a topological interval or point. Indeed the complement of the closed allowed arc B(u,r/2) is the open arc of length L centered at the antipode −u. The requirement that it avoid A is precisely that this connected open arc be contained in a connected component of S¹\A. Components of the complement are disjoint open gaps (for a singleton, one gap of length 2π with endpoints identified). A gap of length g supports possible open excluded length-L arcs iff g≥L, and their center parameters form exactly a closed interval of length g−L, with endpoints allowed because the excluded arc is OPEN. Intervals from distinct gaps are disjoint and separated (L>0), including the case of point intervals. At most floor(2π/L)=k gaps can have length at least L, by summing their disjoint lengths. This also handles infinitely many smaller gaps for arbitrary compact supports. If r=0, L=2π, only a singleton A has nonempty witness set, which is itself that singleton.

For any finite support with at most k points, one of the circular gaps has length at least 2π/k≥L (for one point the unique gap is the full complement). Consequently every such support fits in an actual closed r-arc, so W(A) is nonempty. Both facts are exact at equality L=2π/k; the use of open excluded gaps is essential.

Write B_j(W) for the probability measures on W with at most j support points, Wasserstein topology. If W is a nonempty disjoint union of l≤j closed arc/point components, B_j(W) is contractible:
- Choose in each component a fixed point and contract the interval to it by its arc-coordinate linear homotopy, leaving singleton components fixed. This is a continuous homotopy of W, because finitely many compact components are disjoint and positively separated. Pushing the measures forward along it never increases their support count, and is continuous on the compact space of measures (uniform continuity of the joint interval homotopy).
- The image at the end is the full probability simplex on the l chosen points, since j≥l; contract that simplex linearly. This yields a genuine contraction, including single component/point cases.

For the whole circle let X_r denote all probability measures supported in some closed r-arc, and X_r^fin the finitely-supported subspace. These use W₁ topology. Then
   X_r^fin ≃ X_r ≃ S^{2k−1}.
For r=2π all measures are allowed and both variants contract by linear interpolation to a Dirac; the same for any larger scale. Thus all r≥0 are covered.

## 3. Double-probability incidence on bounded support families

For integers N≥k let X_{r,N}=X_r∩B_N(S¹), and define
 Z_{k,N}(r)={(μ,ν)∈B_N(S¹)×B_k(S¹):
      d_geo(p,u)≤r/2 for EVERY p∈supp μ and u∈supp ν }.
This is a genuine symmetric pairwise support relation (equivalently p·u≥cos(r/2) on the unit circle). Consider its two projections
   X_{r,N} ← Z_{k,N}(r) → B_k(S¹).                     (1)

Both are onto:
- For μ∈X_{r,N}, W(μ) nonempty, so choose ν a Dirac at any witness.
- For ν∈B_k(S¹), W(ν) nonempty by the k-point gap pigeonhole; choose μ a Dirac at a witness. Symmetry makes it the required relation.

Their exact fibers are respectively
   B_k(W(μ)),       B_N(W(ν)).
By the gap lemma every relevant W has at most k interval/point components. Both support allowances are at least k, hence both fibers are contractible by the interval-collapse proof.

To justify using this as an actual homotopy argument (not merely inference from abstract nerve or homology), all three finite bounded-support spaces, their fibers, and the projections have compact semialgebraic models:
- Represent μ with ≤N atoms by closed simplex weights (zero allowed), N unit circle coordinates (coincidence allowed), and likewise ν. A finite-support probability measure uniquely determined by polynomial moments through degree max(2,2N−1): for two candidate supports their union has ≤2N points; for each point p use the product over other q of affine linear factors ((x−q)·(p−q))/||p−q||², which isolates p, and has degree ≤2N−1. Equal moments imply equal masses at every union point. The continuous moment embedding is a homeomorphism onto its compact image.
- The condition for X_{r,N} is existence of a unit u with λ_i>0 implying p_i·u≥cos(r/2); and the pair relation condition is λ_iη_j>0 implying p_i·u_j≥cos(r/2). These are semialgebraic, including zero weights; Tarski–Seidenberg gives compact semialgebraic moment images. Compactness/closedness also follows directly in the original measure topology via integrals of continuous negative parts over the two measures. The fibers at actual fixed μ or ν are likewise compact semialgebraic (fixed finite many support constraints, or by slicing the semialgebraic model).
- The projections are continuous proper surjections, with contractible locally contractible fibers, compact locally contractible targets/domains (semialgebraic triangulation). All spaces have finite CW type. One may apply Smale's Vietoris mapping theorem in all degrees, then Whitehead, to conclude they are homotopy equivalences. In case any connectedness condition is needed, B_k(S¹) is path connected by continuously moving the finitely many atoms of each individual measure to a fixed point; X_{r,N} is path connected by first contracting its support inside one witnessing arc to a point and then moving that point. The incidence is connected because the projection to the connected right target has connected nonempty fibers and compact domain; if disconnected into two closed components their images would give disjoint nonempty closed subsets covering the target. Local path connectedness then gives path connectedness. Smale primary: Stephen Smale, *A Vietoris mapping theorem for homotopy*, Proc. AMS 8 (1957), 604–610, https://webhomes.maths.ed.ac.uk/~v1ranick/papers/smale3.pdf .

Thus (1) is a zigzag of actual homotopy equivalences:
   X_{r,N} ≃ B_k(S¹)       for every N≥k.              (2)
Also for any N'≥N≥k, the inclusion X_{r,N}→X_{r,N'} is itself a homotopy equivalence: the diagrams of (1) commute with the corresponding inclusion of incidence spaces and with the identity of B_k(S¹). Since the right projections are homotopy equivalences, the incidence inclusion is one by two-out-of-three; since both left projections are equivalences, so is the X inclusion. This uses no choices of witnesses and no need to identify critical values via a stratification.

## 4. Full finite-support and completed metric thickening

We need to pass from bounded support counts to the actual metric thickening; a naive CW compactness argument for arbitrary Wasserstein space would NOT be valid.

Choose a finite cover of S¹ by open short arcs U_i of lengths strictly less than min(L,π), and a continuous nonnegative partition of unity φ_i subordinate to these arcs (with supports in the chosen arcs, after taking a finite shrink refinement if necessary). Give each arc a continuous real angle coordinate θ_i into an interval of length <min(L,π). For any μ define
 λ_i=∫φ_i dμ,  a_i= (∫φ_i(p)θ_i(p)dμ)/λ_i when λ_i>0,
 and let A(μ)=Σ_{i:λ_i>0} λ_i δ_{θ_i^{−1}(a_i)}.
The integrand φ_i θ_i extends continuously by 0 outside U_i (bounded coordinate and support condition). The coordinate barycenter is in the same interval. Because the weights λ_i→0 erase the corresponding term, A is continuous in the weak/Wasserstein topology, and has at most M=number of arcs atoms. Enlarge M if necessary so M≥k.

Crucial support preservation: for ANY closed arc K of length r that contains supp μ, its intersection with U_i is an interval in θ_i-coordinates (or empty). Otherwise the open complementary arc of length L separates two points of K inside U_i; the complete complement arc would lie between those two points in U_i, impossible since U_i shorter than L. Thus whenever λ_i>0 those support points with positive bin weight lie in a single convex interval K∩U_i. Their weighted real-coordinate average remains in K∩U_i (K closed, coordinate support lies within compact support of φ_i in U_i). Hence every output atom belongs to EVERY original witnessing arc K. This is stronger than preserving just one arc. Consequently
        H_t(μ)=(1−t)μ+t A(μ)
is a continuous homotopy in X_r, also in X_r^fin for initially finite μ.

Let i:X_{r,M}→X_r be inclusion. Then i A≃id_{X_r} via H. On X_{r,M}, the homotopy H has at most 2M atoms at every time, so the two maps
 j∘(A|_{X_{r,M}}),  j:X_{r,M}→X_{r,2M}
are homotopic (j is inclusion in both expressions). By §3, j is a homotopy equivalence. Composing with its homotopy inverse gives A i≃id_{X_{r,M}}. Therefore i and A are homotopy inverses on the complete space. Exactly the same argument applies with X_r^fin in place of X_r, since H preserves finite support. Moreover the latter inclusion into the completion commutes with these maps and homotopies; it is itself a homotopy equivalence.

For completeness X_r is the actual Wasserstein completion of X_r^fin: it is compact closed in P(S¹) because admitting a witness is projection of the closed incidence relation (test the nonnegative continuous function max(cos(r/2)−p·u,0) integrated against μ); arbitrary measures in a fixed admissible arc are approximated by finite measures in that same arc by finite mesh partitions. This verifies all completion labels.

## 5. Barycenter space of the circle is a sphere (elementary moment proof)

We include a self-contained argument for the standard topology B_k(S¹)≅S^{2k−1}. Consider the trigonometric moment curve
 T(θ)=(cos θ,sin θ,...,cos kθ,sin kθ)∈R^{2k},
and its compact convex hull C. It has full affine dimension 2k by linear independence of the real Fourier functions 1,cos jθ,sin jθ. Therefore its boundary is homeomorphic to S^{2k−1} by radial projection from any interior point.

For any j≤k distinct selected angles θ_i, the nonnegative trigonometric polynomial
 f(θ)=∏_{i=1}^j (1−cos(θ−θ_i))
has degree≤k and vanishes exactly at the selected angles. It defines an affine supporting functional of C, with zero face exactly the convex hull of their moments. Thus the barycentric moment map M(μ)=∫T dμ sends every μ∈B_k(S¹) to ∂C.

Conversely a nonzero affine supporting inequality at any boundary point restricts to a nonzero nonnegative trig polynomial f of degree ≤k (not identically zero by full affine dimension). It has at most 2k zeros counted with multiplicity on the circle: multiply its Laurent polynomial in z=e^{iθ} by z^k to obtain nonzero complex polynomial degree ≤2k; real nonnegative zeros in θ have even order, at least two. Therefore at most k distinct zero angles. A convex combination representing the boundary point must use only zero angles of this supporting polynomial, and so yields a measure in B_k(S¹). This proves surjectivity.

For injectivity, two measures mapping to the same boundary point must both be supported on the same ≤k zeros of one supporting functional. For j≤k distinct unit complex numbers z_i, the Vandermonde system of their moments of orders 0,...,j−1 has full rank (order0 is the mass sum, positive orders are among the real moment coordinates). Thus their weights coincide. M is continuous and bijective from compact B_k(S¹) onto Hausdorff ∂C, hence a homeomorphism.

Combining §§3–5 proves for every r in the exact scale interval the asserted sphere homotopy type. This includes all boundary r=2π(k−1)/k values, the precise cases for which endpoints cannot be inferred from persistence barcodes.

## 6. Broader explanatory mechanism

The proof is an instance of a symmetric closed-relation principle, rather than a special Rips quotient. Whenever a compact geometric space T has a symmetric semialgebraic relation R⊂T×T such that (i) every ≤k-point subset has a common witness and (ii) for each relevant finite support its witness set is a nonempty disjoint union of at most k contractible components admitting contractions (in the ambient witness component), the double probability incidence with ≤N and ≤k atoms, N≥k, gives homotopy equivalences between bounded-support relation thickening and B_k(T). The local compact semialgebraic models plus Smale are exactly the hypotheses used. Extension to unbounded or completed measure thickening additionally needs the geometry-preserving finite-atom approximation in §4, which we explicitly construct for the circle. This conditional principle is not asserted for arbitrary higher-dimensional sphere radii, where witness intersections are not just disjoint intervals.

Our separate all-dimensional π/2 theorem T15840 gives the same k=2-circle endpoint (rank k=2 in that other notation) and uses a different PSD boundary quotient. There is no contradiction with the abstract simplicial nerve's continuum wedge at closed threshold: finite-support Wasserstein topology and weak CW realization differ.

This completes the **Čech clause of Bush Conjecture 3.2.1 in its original full quantifiers**, independently of any unproved direct Carathéodory projection support property. Since its Rips clause is already known by Moy's separate prior theorem, the two results together settle the statement; no claim to have re-proved Moy's result here. Independent external peer review and priority verification are still needed; no author communication or unrestricted H(16,3) claim.