# Actual sparse cohomology capture: saturated integer HNF flag plus mixed exact residual lattice in highgirth native

2026-12-27. New conditional variable-p near acquisition, complementing direct low-dimensional integer image and measured quotient-lattice GS bounds. Enumerate actual sparse integer retained-row representatives, mechanically capture their exact cohomology rank, handle only remaining lattice coordinates exactly, round captured directions with actual physical error bound. This can work even for large total real cohomology dimension. No universal sparse-rank or residual-dimension claim. No new finite raw replay.

## 1. Setup and actual lattice

Use the established actual cubic owner PM and leaf cycles, pay q odd rows, retain original full P0={p:Ap=1,0<=p<=1}, p0=1/3. Let J be actual signed phase incidence, Y integer fundamental circulation basis with non-tree identity and ker Y=im J, G robust gain linear part (plus leaf p_a, plus private minus owner p_o if owner minus; offset g(0) integral). Let V=YG ker A, d=dim_R V=d_coh. The true integer affine image, obtained with exact SNF, is
  (YG p0+V) intersect Z^b = zbar + L Z^d,
where integer zbar is a particular point, L integer columns a saturated basis of V∩Z^b. If empty no true exact target. This does not assert any lattice point already in the actual box projection. Define actual rational Euclidean section T(v)=P_(im J)^perp iota(v), iota puts actual fundamental coordinates on non-tree rows, zero tree rows. Then YT(v)=v, its Euclidean norm is minimum among all real actual row reps with Yb=v. Physical lattice basis B=T L. The actual quotient norm Q(v)=min_{Y b=v}||b||_1 is ≤sqrt(|R|)||T(v)||_2. Previous verified native rounding: for any integral profile z and any p∈P0, choose phases with residual Q(YGp-z); actual legal
  D <= (8/3)Q(YGp-z)+16q/9,
by true arc law, original physical row checks and explicit legal trim. No promise that arbitrary p already near, and no dependence on its being a particular hidden target.

## 2. Mechanical sparse INTEGER edge-vector acquisition

Fix nonnegative integer support budget s and positive integer amplitude M. Enumerate every actual row-index vector b supported on <=s retained original row IDs, with nonzero entries in {-M,...,-1,1,...,M}; ~sum_{j<=s} binom(|R|,j)(2M)^j candidates. This is not enumeration of arbitrary potential or latent directions. For each compute actual integer cycle vector v=Y b. Test exact rational v∈V by Gaussian/annihilator membership; skip zero. If so, v is an actual integer homogeneous lattice point, v=L c for a unique INTEGER coordinate c (saturation proved), recover c rationally and verify integrality. Physical quotient vector
  w=T(v)=P_perp b,
because Y(b-iota(v))=0 and ker Y=im J. Thus
  ||w||_2 <= ||b||_2 <= M sqrt(s).
Select independent v's greedily, equivalently independent w's or c's, until span exhausted. Let r be their actual rank; every captured direction has the above short actual row-representative bound. Full enumeration certifies the exact rank of the span of the sparse INTEGER reps in the chosen finite support/amplitude budget; not the rank of all real/small-norm lattice vectors. Store actual witnesses b^i, v_i, c_i for every selected direction. If no short direction, r=0. Number of candidates (NM)^{O(s+1)}, polynomial for fixed s,M, strict QP for s=O(log N), M fixed (or poly N). No generic guarantee r large.

This is a structural acquisition on the measured physical cohomology space, not on arbitrary integer linear combinations of huge rational cycle coordinates. In a genuine highgirth graph, total real nullity d_R=O(N/g) via the independently proved Christoffel bound, so also d<=d_R. The number of captured short directions may therefore grow substantially but their combined physical error can be small (section5).

## 3. One-shot polynomial-bit saturated flag via triangular column HNF

We have independent integer vectors c_1,...,c_r in the saturated lattice coordinates Z^d. Extend them to a nonsingular d-by-d INTEGER matrix C by appending suitable distinct ordinary unit vectors (test independence by Gaussian elimination). If d=0 handle trivial. Need a lattice basis compatible with every prefix span, not merely a real basis built by c_i; the latter may generate a nonsaturated sublattice. Here is an exact construction with no cumulative basis multiplication bit blowup.

Compute rational C^{-1}, clear denominators by one positive integer D so W=D C^{-1} is integer nonsingular. Compute column Hermite normal form
  W U=H
with U unimodular integer and H nonsingular UPPER triangular (columns transformed, rows not). If a chosen standard column HNF convention is lower triangular, reverse the rows first, apply its unimodular column transformation, then reverse rows and columns: for reversal permutation P, (P W) U0=H_lower implies W(U0 P)=P H_lower P=H_upper. Thus U in the desired orientation. Kannan–Bachem polynomial algorithms output HNF and unimodular multipliers with polynomial binary encoding. C was built from original short reps' integer coordinates with polynomial bits, D via exact rational inverse has polynomial bits, so this is a single polynomial-bit operation, not an unbounded sequence of basis updates. Their primary 1979 SIAM paper DOI 10.1137/0208040 (already cited in SNF proof) is sufficient.

From W U=H follows U=C H/D. Because H upper triangular with nonzero diagonal, first i columns of U span exactly the first i columns of C over R, every i. Because U is a full unimodular basis of Z^d, its first i columns generate the SATURATED primitive lattice Z^d∩span_R(c_1,...,c_i) (for i<=r): an integer vector of that span has U^{-1} coordinates integral and all subsequent coordinates zero. Therefore this is a compatible primitive flag, and the original c_i is an integer combination of the first i U columns with its coefficient on column i nonzero (independence from earlier prefix). The analogous independent per-prefix HNF/primitive quotient construction also works; the one-shot proof makes bit control explicit.

Transform actual column basis B'=B U and integer profile basis L'=L U (same affine lattice, saturation unchanged). For i<=r, project physical w_i=B c_i orthogonally outside the span of earlier B' columns. Since c_i uses a nonzero integer coefficient k_i on U_i, this projection is k_i times the actual i-th Gram–Schmidt vector b_i^* of B'. Hence
  ||b_i^*||_2 <= ||w_i||_2/|k_i| <= M sqrt(s),   i<=r.
This is an actual bound on a SATURATED lattice basis's prefix GS lengths, despite the captured sparse vectors themselves possibly generating only a finite-index sublattice. No naive denominator-clearing saturation assumption. Later GS vectors i>r unbounded and not rounded approximately in the next algorithm.

## 4. Exact residual integer profile with variable p, not fixing the hidden target

For any p∈P0, its actual cycle vector z=YGp lies in zbar+V, so has unique real coordinates t(p) with z=zbar+L' t. Obtain rational affine map t(p) by any exact left inverse of L'. Let k=d-r. Solve only the following actual mixed integer problem:
  find p∈P0, t(p)_{r+1:d} ∈ Z^k.
The first r coordinates deliberately allowed real. This system contains every true exact target (its full lattice coordinates integral by saturation). The residual projected convex body
  K_res={ t(p)_{r+1:d} : p∈P0 }
is compact and full k-dimensional: original uniform p0 strict unit box gives affine hull p0+ker A; the full image in t coordinates has dimension d by definition, and projection to k coordinate directions is surjective on that affine hull. Real feasible body nonempty independently of integer requirement. If actual extra pins are added and reduce hull, recompute that hull or use explicit mixed IP rather than assuming this full dimension. Exactly as in the SNF fixed-parameter proof, rational LP membership and Farkas separating oracle, polynomial bit outer and inner radii follow from rational left/right inverses and original strict center. Hence standard Kannan deterministic k^{O(k)} poly or Reis–Rothvoss Theorem5 randomized (log(2k))^{O(k)} poly may be used on these k integral coordinates, including polynomial continuous variables. If k0 take any p∈P0. If certified no integer residual coordinate, no original true exact target. Randomized failure is only probabilistic negative/UNKNOWN; positive accepted after physical verification.

This residual integer problem may succeed even on a rank-zero-uniform-obstructed frame; p is fully variable in original P0. On success find exact rational feasible p with actual residual coordinate integers n_{r+1:d}. No hidden p, target or good cohomology chosen by assumption. Subtract the corresponding exact later basis columns from physical T(YGp-zbar). The remaining real vector belongs precisely to span of the first r columns B': because its later lattice coordinates have now been subtracted, not merely made small in some approximate projection.

## 5. Round only captured prefix; physical near bound and complexity

Apply ordinary exact rational nearest-plane descending Gram–Schmidt rounding on the r captured prefix columns to this remaining vector, leaving the already found later integer coordinates fixed. Let n_1,...,n_r be chosen integers. The resulting actual integer profile zint=zbar+L' n is integral in ALL actual cycle coordinates. It need not belong to the box projection itself (allowed for near). Its physical least-Euclidean representative error is
  e=T(YGp-zint)=sum_{j<=r} eta_j b_j*, |eta_j|<=1/2.
All later coefficients exactly zero. By section3,
  ||e||²<= (1/4) sum_{j<=r} ||b_j*||² <= r M² s/4.
Thus
  Q(YGp-zint) <= (M/2) sqrt(|R| r s),
and original actual legal near guarantee
  D <= (4M/3) sqrt(N r s) +16q/9.
The earlier weighted rowwise deterministic rounding potential may sharpen this measured bound using actual prefix GS row energies instead of Frobenius; not required for guarantee. Also optimize the actual full variable-p L1 phase LP for the selected integral zint if desired, which cannot worsen the achieved true bound. Recover actual phases by integer edge representative and projection as in preceding norm proof, enumerate physical arc endpoints, and verify all actual counts/weight. For k=0 use initial p0; for r=0 this reduces to exact integer projection solver; intermediate case genuinely trades approximate short directions against exact residual coordinates.

If d_R<=C N/g (g actual Berge girth and fixed unconditional Christoffel constant), then r<=d<=d_R yields normalized
  D/N <= (4M/3) sqrt(C s/g) +16/(9g).
Thus for fixed epsilon, choose s and M so actual measured bound is <epsilon (e.g. choose fixed M, s a sufficiently small fixed fraction eps² g/M² with known C and large g; or stronger s M²=o(g)). Because g=Theta(log N) in the target regime, even s=O(log N) exact sparse support enumeration is strict quasipolynomial. If k=O(log²N/loglog N), deterministic residual mixed IP also strict QP; randomized threshold k=O(log²N/logloglog N) under the verified Reis–Rothvoss oracle. Constant s and k yield polynomial, more generally deterministic k=O(log N/loglog N) polynomial dependence on residual (randomized k=O(log N/logloglog N)). These are measured conditions, not promised by highgirth alone. Either exact residual emptiness, verified near below the fixed gap, or UNKNOWN if measured bound/rank inadequate. The algorithm may compute the exact final physical D even if the sufficient estimate is too large—accept only actually verified threshold.

All critical bit sizes polynomial for fixed original data plus explicit sparse vector coefficient encodings: Y,G, integer lattice basis L/SNF multipliers, rational T, and c_i are polynomial bits; complete C inverse and one HNF upper transform polynomial; Gram–Schmidt and affine coordinate inverses rational with polynomial determinant/recursion bit bounds. Lattice enumeration/LLL transformation is not assumed beyond standard polynomial rational linear algebra and one HNF. At fixed support budget, the only exponential scale is the explicit actual sparse enumeration and residual fixed-integer-dimension backend. Highgirth alone does not bound k=d-r.

## 6. Limits and relation to the uniform mechanism obstruction

The previously independently audited robust planted tripartite highgirth YES family forbids every actual owner/gauge uniform-phase frame from achieving B<=N/600, even with small actual paid budget. In that family, if the entire cohomology lattice dimension were spanned by captured sparse reps with sM²=o(g), the k=0 case above would succeed from p0=uniform with uniform B=o(N), contradiction. Hence at least one residual dimension survives such sparse capture on those frames (or choices violate the small-error assumption). This is NOT a proof the residual k is large; a small nonzero exact residual could allow variable p sufficiently nonuniform and work. Nor is every sparse integer rep necessary for general short lattice bases. The direct full integer cohomology solver, arbitrary other methods, true YES existence and general complexity are unaffected.

This theorem is a substantive actual variable-p acquisition route for potentially high total d while exact-solving only un-captured gain directions. No evidence establishes the needed sparse spanning rank on every promised input. No generic NP subset QP/BPP proof or lower bound. No new raw test; prior fixed n15 nonzero cohomology and highrank d_coh0 controls independently check the underlying actual phase and integer-profile pipeline, not this new sparse capture rank.