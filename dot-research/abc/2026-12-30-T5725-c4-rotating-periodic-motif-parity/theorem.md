# Rotating ellipse periodic motif obstruction: shortest-period bound and quantitative even-m parity gap

Consider a square- or oblique-periodic point supply P=Λ+M in the plane, with full-rank period lattice Λ of physical area A, and exactly m distinct residue classes M in its fundamental torus. The chosen period lattice need not be the full period group; the statements hold for any such finite representation. The density is ρ=m/A. Its task is to meet all translates and **all rotations** of a fixed area-πs ellipse with semiaxes a=√(sK), b=√(s/K), K≥1. Put δ=sρ (density normalized by the semiaxis product).

Every such periodic cover satisfies the strict lower bounds
         shortest period length L > √(sK)/(2δ),
                         mδ > √3 K/8.                    (1)
If m is even, there is a further quantitative arithmetic obstruction:
                         mδ > (√3 K/8)(1+1/(30m)).         (2)
These are necessary conditions for periodic motifs, not unrestricted weak piercing lower bounds. When m=1, (1)'s leading term at large K agrees with the previously known all-rotation Bravais optimum. For periodic stocks with logarithmic bounded-all-aspect density δ=O(log K), (1) forces m=Ω(K/log K) and shortest period length Ω(√(sK)/log K). In particular a fixed number of motif points cannot implement that logarithmic-density regime. The result requires all rotations of the extreme fixed-aspect ellipse; it does not apply to a fixed-axis scale family, where a golden lattice covers infinitely many aspects.

Equation (2) is a new correction near the geometric strip bound, coming from the finite cyclic-group parity obstruction to three simultaneous uniformly spaced projection lists. It is not asserted sharp for even m or sufficient for odd m. No historical first-use claim for cyclic complete mappings is made.

## 1. Actual empty strips and strict closed-query endpoints

For a primitive period vector v∈Λ of length l, complete it to a lattice basis v,w. Project all points orthogonally to v. The period spacing in this normal coordinate is h_v=A/l. The motif supplies at most m distinct residues in the circle of circumference h_v. Let g_v be the largest normalized cyclic gap, as a fraction of h_v; then g_v≥1/m. Between consecutive residue rows there is a genuine empty open strip of width h_v g_v.

If h_v g_v>2b, a physical ellipse oriented with major axis parallel to v fits entirely inside that strip at its midpoint, so is empty. At equality h_v g_v=2b even an ordinary closed ellipse can be placed to be empty: it touches the two boundary rows only at its two minor-axis endpoint positions with one common coordinate along v. The actual sites in those rows lie on finite unions of arithmetic progressions of period v, hence only a finite set of tangential residues mod l is forbidden. Translate the ellipse center along the strip to avoid these finitely many residues. Then neither tangency point is a supplied point, and all other sites are outside the closed ellipse. Thus for both boundary conventions a cover must satisfy
                      h_v g_v < 2√(s/K).                  (3)
This is strict and uses actual translations, not an assumption that an open-strip exclusion automatically implies closed ellipse exclusion.

For a shortest period vector of length L, primitive by shortestness, use g_v≥1/m. Equation (3) gives A/(mL)<2√(s/K), equivalently L>√(sK)/(2δ) and
                  mδ = sm²/A > K A/(4L²).
The standard planar Hermite inequality A/L²≥√3/2 follows directly by a reduced basis: reduce w's projection onto shortest v to absolute value≤L/2; since |w|≥L its orthogonal height is≥√3 L/2. Applying this yields (1). More generally for any primitive direction v the exact-gap version is
                (m g_v)² < 4(mδ) l²/(K A).              (4)
All statements are invariant under uniform physical scaling.

## 2. Near equality forces three nearly uniform torus projections

Assume for contradiction that m is even and
       mδ ≤ (√3 K/8)(1+ε),    ε=1/(30m).
Normalize the shortest period L to one, and use a reduced basis v=(1,0), w=(u,h) with 0≤u≤1/2 (choose the signs and physical coordinates appropriately). Its physical area is h. Let h0=√3/2. The shortest property gives u²+h²≥1 and h≥h0. By the first bound of Section 1,
     h<h0(1+ε),    h²−3/4<2ε,
since ε≤1/60. Hence
     1/2−u=(1/4−u²)/(1/2+u) <4ε.
The three primitive directions v,w,w−v consequently have squared lengths at most
    1,  1+2ε,  1+6ε+16ε² ≤1+8ε,
respectively, by these elementary inequalities. Apply (4) to each; because h≥h0, it yields
      (m g_i)² < (1+8ε)(1+ε) ≤1+10ε,
      g_i < (1+5ε)/m.                                  (5)
Put η=5ε=1/(6m). These three normal lists must each have all m residues distinct: otherwise their maximum gap is at least 1/(m−1)>(1+η)/m.

In integer lattice coordinates write the motif points as (x_i,y_i) modulo1. For the period v the normalized normal residues are y_i, for w they are −x_i, and for w−v they are −(x_i+y_i), since determinant with the respective basis vector gives projection normal coordinate divided by the period height. Signs do not change cyclic gap bounds. Therefore each of the three residue lists x_i,y_i,z_i=x_i+y_i mod1 has maximum cyclic gap <(1+η)/m.

A simple circular gap lemma now applies. If m distinct residues have cyclic gaps each <(1+η)/m, and their cyclic order starts at a representative α, then after a lift each sorted point of index i differs from α+i/m by strictly less than η. In fact the deviation of its prefix sum of i gaps is upper bounded by iη/m<η; the complementary prefix gives its negative lower bound by (m−i)η/m≤η with strict inequality (and the first point has zero error). Thus for each of the three lists there is a shifted m-grid whose labels match bijectively to the actual sites with error <η in circular (and chosen lifted) distance.

## 3. Cyclic-group parity contradiction

Use the order of the first list x_i to index sites i=0,...,m−1. Applying the gap lemma to all three lists gives residues
      x_i ≡ α+i/m+e_i,
      y_i ≡ β+π(i)/m+f_i,
      z_i ≡ γ+σ(i)/m+g_i              (mod 1),
where π and σ are permutations of 0,...,m−1 and each error has absolute value <η. Because z_i=x_i+y_i mod1, their integer labels satisfy
  (i+π(i)−σ(i))/m ≡ γ−α−β + g_i−e_i−f_i  (mod 1).
For any two sites the corresponding right-hand errors differ by <6η=1/m. The circular distance between two different residues of the m-grid is at least1/m. Therefore all i+π(i)−σ(i) equal one fixed residue c modulo m. Summing gives the contradiction
       m c ≡0  (mod m),  but
       Σ_i (i+π(i)−σ(i)) ≡ m(m−1)/2 ≡ m/2 ≠0  (mod m)
for even m. This proves (2) with the explicit 1/(30m) correction and even at its equality endpoint (strict gap margins are retained throughout). For odd m the exact equal-spacing parity condition is consistent, e.g. equiphase pairs x_i=y_i=i/m give a uniform sum list because multiplication by two permutes the residues. This is an arithmetic consistency example, not an upper construction of an optimal all-rotation cover.

The proof does not assume a grid motif, preselected rational coordinates, or a fixed relative orientation of the physical queries. The approximate permutations are forced from the actual projected gaps. In particular one can use the additional obstruction to reject an almost-hexagonal candidate period with even motif count before searching all continuum orientations.

## 4. Exact physical controls

The replay builds actual rational period lattices and finite motifs, finds the largest normal residue gap in each of three real primitive directions, and constructs a physical ellipse of semiminor equal to half that gap. Its true closed-ellipse tangencies are avoided by an explicitly chosen rational along-period phase, and exact squared power tests of actual motif translates confirm strict exclusion. This independently tests the boundary-equality mechanism in (3), while the residue-row argument covers distant periods.

It also exhaustively checks the exact discrete parity obstruction for small even m permutations and verifies real near-uniform odd controls. For larger even motifs it constructs actual perturbed integer-coordinate grids with arbitrary permutation and residue shifts, computes the three actual fractional projection gaps, and checks that their area/metric exclusion thresholds exceed the quantitative corrected strip bound. The tested motifs use a genuinely near-hexagonal period with rational height close to sqrt3/2; any geometric deviation alone is also allowed in the analytic argument. The replay verifies 36 actual period motifs, 108 strictly empty gap-equality ellipses (24,900 actual power tests and 1395 avoided tangencies), all 41,066 permutations for m=2,4,6,8, six odd equal-spacing consistency stocks, and 80 even perturbed near-hexagonal physical stocks with 20,500 further powers. The proof of the parity correction is universal and does not rely on enumerating these perturbations.
