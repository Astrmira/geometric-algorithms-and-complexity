# Cross-domain C1 auxiliary: fixed-number lattice coset covers of hyperbolic crosses cannot exploit the logarithmic area gain

## 1. Statement, connection and limits
Let Λ be any full rank lattice in the actual Euclidean plane, with covolume Δ>0, and let S be a union of at most s cosets of this **same** lattice. Coincident cosets may be deduplicated; s is fixed in the use below. There exists an absolute explicit constant
\[
       c_s=2^{-45}s^{-5}>0
\]
and a point u such that
\[
   |(u_1-p_1)(u_2-p_2)|\ge c_s\Delta
              \quad\hbox{for every }p\in S .
\tag{1}
\]
Coordinates are the fixed axes of the product. No basis orientation, arithmetic property or condition number is assumed.

Here is the covering interpretation. Write H_T={(x,y):|xy|<T}. This is an unbounded infinite-area region, so **its area times center density is not a finite covering density**. Formula (1) implies that if translates S+H_T cover the whole plane, then T>=c_s Δ and the periodic center density (number of distinct centers per unit area) is at least 2^{-45}/(s^4 T). For a finite truncation H_T intersect [-L,L]^2 with L²>=T, the same necessary center density holds because the truncated translates are a subset of the untruncated ones. Its actual area is 4T[1+ln(L²/T)]. Thus any covering of the plane by this finite truncated shape using s common-lattice cosets has ordinary covering density (center density times area, counting overlaps with multiplicity) at least
\[
  2^{-43}s^{-4}[1+\ln(L^2/T)] .
\tag{2}
\]
For fixed s, increasing the aspect/arm length cannot yield a bounded ordinary covering density through such a periodic center palette.

This is relevant to the C1 rank-product model: diffuse countermonotone rank-depth profiles resemble hyperbolic crosses. Such finite shapes are exact separable **rational** query traces on a Cartesian stock, for example the condition ab<T for a=|X-u_1|+δ, b=|Y-u_2|+δ, δ>0, is equivalent to a/(a+c)+b/(b+d)<1 with c,d>0 and cd=T. A coordinate truncation is just an interval domain. Formula (2) rules out a fixed-size lattice motif covering strategy for the corresponding planar translated shape family, not all hitting sets. The larger question of efficient arbitrary periodic translates of unions of varied aspect rectangles/hyperbolic regions is discussed by Bollobás--Janson--Riordan, "On covering by translates of a set" (arXiv:0910.3815), Section 12, in the related limit of such shapes. We do not claim a resolution of that arbitrary periodic covering problem: the constant here deteriorates with s, and s may grow without bound. No actual ball or ellipse realization is asserted for these rational hyperbolic crosses. This is an explicitly scoped cross-domain auxiliary, not a solution of unrestricted C1/C3.

The proof below is self-contained except for the standard elementary continued fraction properties stated at use. Its main number-theoretic mechanism is a dyadic avoidance lemma akin to the lacunary-sequence local-lemma method of Peres--Schlag, "Two Erdős problems on lacunary sequences: Chromatic number and Diophantine approximation", arXiv:0706.0223. We give an explicit elementary conditional-probability proof valid for the shifted finite family needed here. A sharper constant may be available through the classical theory of inhomogeneous minima; no priority or optimality claim about this particular coarse constant is made.

## 2. Uniform lacunary avoidance with finitely many phases
Let q_1<q_2<... be positive integers, finite or infinite, with q_{j+2}>=2q_j whenever defined. For each index j prescribe s arbitrary real phases gamma_{j,l}. Put δ=2^{-20}s^{-2}. There exists β in [0,1] such that
\[
      ||q_j β-\gamma_{j,l}||\ge δ \quad\text{for all }j,l ,
\tag{3}
\]
where ||x|| denotes distance to the nearest integer.

Proof. Set r_j=ceil(log2(q_j/δ)). In [0,1), let E_j be the union of all dyadic cells of side 2^{-r_j} that intersect one of the strict forbidden sets ||q_j x−gamma_{j,l}||<δ. For one phase its intervals have centers with spacing 1/q_j and length 2δ/q_j. Expanding each to the dyadic cells meeting it adds at most twice the cell length, at most 2δ/q_j. Hence on the whole [0,1) the union has measure <=s(q_j+2)4δ/q_j<=12sδ. Every E_j is measurable at dyadic level r_j.

Choose an integer h=2 ceil(log2(4/δ))+2. If j>h then q_j/q_{j-h}>=2^{floor(h/2)}. Every dyadic cell I of level r_{j-h} has length >=δ/(2q_{j-h}), so q_j|I|>=2. For one phase at most q_j|I|+3 periodically spaced expanded intervals of total width at most 4δ/q_j can meet I. Thus E_j occupies at most 4sδ(1+3/(q_j|I|))<=10sδ<=p=16sδ of every such cell, as a fraction of its length. In particular conditioning on all earlier complements E_i^c with i<=j-h gives conditional probability <=p, whenever the conditioning event has positive measure: all those complements are unions of cells of the required level or coarser. For j<=h use the unconditional bound <=p instead.

Put x=32sδ. With the specified δ,h we have hx<1/2 (for s>=1, h<=46+4 log2 s up to a harmless additive two; x=1/(32768s)). Hence p<=x(1-x)^h. Induction over j gives
\[
 \Pr(E_j\mid\bigcap_{i<j}E_i^c)\le x .
\]
Indeed first condition on complements up to j-h, with numerator bound p. To further condition on the at most h-1 recent complements, the conditional probability can increase by at most the reciprocal of their probability; by sequential use of the induction hypothesis that probability is at least (1-x)^{h-1}. For the initial indices use the same argument with fewer recent events. Thus every finite intersection of complements has positive measure. They avoid all strict forbidden intervals. The corresponding closed inequalities in (3) have the finite intersection property on the compact [0,1]; this proves (3) also for infinite sequences. The phases may depend arbitrarily on j and l.

## 3. Uniform inhomogeneous one-dimensional product avoidance
Fix real α (reduce mod integers), and any s shifts b_l. Choose the ordinary continued fraction convergent denominators q_j of α including denominator 1; delete an initial duplicate 1 if necessary, retaining the later convergent's denominator/error bound. The standard recurrence q_{j+2}>=q_{j+1}+q_j gives the hypothesis of Section 2. For every nonterminal convergent, ||q_j α||<1/q_{j+1}. For rational α include its final exact denominator (zero error); for integer α the single exact denominator 1 suffices. These standard continued fraction properties follow from the convergent determinant identity and its error formula; they are valid for negative α after reducing modulo one.

Apply (3) with gamma_{j,l}=q_j b_l, so all ||q_j(β-b_l)||>=δ. For n any integer write T=1+|n|. Choose the largest denominator q_j<=4T/δ (there is one because denominator 1 occurs). Either it is the terminal exact rational denominator, or q_{j+1}>4T/δ. In either case
\[
 |n|\,||q_j α||\leδ/4.
\]
If T ||n α-(β-b_l)||<δ²/8, the triangle inequality on R/Z gives
\[
  ||q_j(β-b_l)|| \le
    q_j ||nα-(β-b_l)||+|n|\,||q_jα||
       < (4T/δ)(δ²/(8T))+δ/4=3δ/4,
\]
contradicting (3). Thus simultaneously for every integer n and all l,
\[
    (1+|n|)\,||nα+b_l-β||\ge δ²/8 .
\tag{4}
\]
This is a uniform bound for **all** integer n, not just a liminf at infinity, which is important for the covering application.

## 4. Horizontal-vector lattices and common cosets
First suppose Λ has a horizontal primitive basis vector (a,0), and a second vector (b,c), with a,c>0 after harmless signs. Then Δ=ac. Every coset can be represented by (a b_l,c gamma_l) with gamma_l in [0,1): subtract an integer multiple of the second vector to put its vertical coordinate there, allowing the horizontal offset b_l to change accordingly. Set α=b/a. Choose gamma in [0,1) with circular distance >=1/(2s) from all gamma_l (midpoint of a largest gap). For every n and every l,
\[
  |n+\gamma_l-\gamma|\ge(1+|n|)/(4s).
\]
Indeed its distance is always >=1/(2s) by the circular avoidance. For |n|<=1 that suffices; for |n|>=2 use |n|-1 >=(1+|n|)/3.

Choose β using (4) for α and the offsets b_l, and use u=(aβ,c gamma). Every point p of S has coordinates (a(m+nα+b_l), c(n+gamma_l)). Its horizontal separation from u is at least a||nα+b_l-β||, for all integer m. Its vertical separation is bounded as above. Hence
\[
 |(u_1-p_1)(u_2-p_2)|\ge ac\,\delta^2/(32s)
       =2^{-45}\Delta\,s^{-5}.
\]
The lattice can be arbitrarily elongated or sheared; no estimate on Euclidean covering radius is used.

## 5. Arbitrary lattices by approximation compactness of avoidance
Write the original full rank lattice Λ=M Z² with M invertible real, and represent its s cosets by M b_l (now b_l are fixed two-vectors, unrelated to the scalar notation in Section 4). Take rational invertible matrices M_j->M. Each rational lattice M_j Z² has a horizontal primitive vector: the rational second row has a nonzero integer kernel vector, then divide by gcd to be primitive, extend to a unimodular integer basis, and make the horizontal/vertical signs positive. Apply Section 4 to that rational lattice and the s cosets M_j b_l. It gives a shift u_j satisfying all product lower inequalities at covolume Δ_j=|det M_j|.

Translate u_j by a vector of M_j Z² into its closed fundamental parallelogram M_j[0,1]². The inequality remains valid because the entire union of cosets is periodic by that lattice. The shifted u_j now stay in a compact bounded set, so some subsequence converges to u. For every fixed integer vector n and each l, the corresponding site M_j(n+b_l) converges to M(n+b_l); continuity gives
\[
 |(u_1-[M(n+b_l)]_1)(u_2-[M(n+b_l)]_2)|\ge c_s|\det M| .
\]
This holds for every actual lattice index and coset, using the same convergent subsequence. No uniform convergence over unbounded site indices is needed. The compactness is on the *avoiding shifts* and the inequalities are preserved separately for every fixed site. In particular it does **not** assume the covering property of an unbounded shape passes to a limiting lattice (witnessing cover centers might escape to infinity; such an argument would be invalid).

This proves (1). The density computation (2) then follows by integrating four quadrants: area of one truncated positive quadrant is \int_0^L min(L,T/x) dx=T[1+ln(L²/T)] when T<=L². Distinct s cosets have center density s/Δ, reduced to the actual count if coincident. If T<c_sΔ, point u is outside every translate of the open H_T, and also outside its truncated subset. Hence coverage forces Δ<=T/c_s, which substituted into s/Δ times actual truncated area yields (2). For weak closed H_T the same necessary weak inequality follows by excluding any T<c_sΔ.

## 6. Finite grid connection under an explicit interior hypothesis
For clarity one concrete finite-stock implication, not a theorem about arbitrary finite selected sets: let P be the full integer grid [1,M]^2 and suppose a proposed set of selected centers is contained in the s-coset periodic set S above. If the underlying lattice has Euclidean covering radius <=M/16 then translate the avoiding shift u by a lattice vector to within M/16 of the grid's center. It remains a true avoiding point, and every coordinate has a margin of order M to the outer grid. Let K=c_sΔ/2 and use the translated product query
\[
     (1+|X-u_1|)(1+|Y-u_2|)<K
\]
clipped to the grid (or to an interior box). It strictly misses every selected center because the product without added ones is >=c_sΔ there. This predicate is exactly a bounded-format separable rational query by the algebraic identity in Section 1. If Δ lies in [M^a,M^{2-a}] for fixed a>0 and fixed s, counting integer offsets in an interior quadrant gives Omega_{s,a}(Δ ln M) actual grid labels in the query, for all sufficiently large M. One way is to choose integer offset bands from x=max(2,ceil(8K/M)) to min(floor(M/8),floor(K/8)); the number of usable y offsets is bounded below by a constant times K/x, so the harmonic sum is Theta_a(ln M) and all points lie in the interior. The additive ones and nonintegral u change only a constant. Thus a reasonably interior fixed-motif lattice sample cannot hit all heavy queries of this hyperbolic-product type at a scale corresponding to its covolume divided by the logarithmic area gain. We do not assert such a lower bound for arbitrary selected nets, and the explicit interior covering-radius assumption is not needed for the infinite periodic theorem.

## 7. Reproducible exact controls
The companion check.js works with rational alpha and skew lattice bases, multiple independently offset common-lattice cosets, exact continued-fraction denominators, and rational witnesses of the phase-avoidance condition. For a rational alpha=A/B, the horizontal norm in (4) is periodic in n modulo B. For each coset and residue, the vertical absolute distance is minimized over the corresponding arithmetic progression by the two nearest integers to its real minimum. Thus the replay independently computes an exact **all-integer minimum** of the actual coordinate product over each infinite rational affine lattice union, not merely a floating or finite-box search. It compares that exact minimum to the proved constant and checks finite rational-shape trace conversion by the displayed identity a/(a+c)+b/(b+d)<1. The arbitrary real lattice conclusion is the closed-inequality compactness proof of Section 5, not a numerical approximation claim.
