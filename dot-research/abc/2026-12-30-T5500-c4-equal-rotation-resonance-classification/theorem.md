# Complete baseline-density resonance classification for equally spaced physical rotations of a fixed ellipse

Consider a fixed actual ellipse with semiaxes a≥b>0, aspect κ=a/b≥1, and m prescribed equally spaced physical orientations modulo π:
0,π/m,...,(m−1)π/m.
All translations of each of these m shapes must be weakly pierced. The supplied set may be any locally finite set, not necessarily a lattice or periodic. The established arbitrary-palette baseline rigidity theorem says density achieves the single-orientation lower infimum ρ_0/(ab), ρ_0=2/(3sqrt3), iff one triangular-affine lattice achieves that individual optimum for every prescribed form; otherwise the unrestricted density has a positive strict gap above baseline.

The following arithmetic classification is exact for **all finite m, all κ**, at the baseline equality level:

* κ=1 or m=1: baseline always.
* m=2: baseline iff N=(3/4)(κ−κ^{-1})² is a nonnegative integer such that N,N+3 are both Eisenstein norms (the preceding pair resonance theorem).
* m=3, κ>1: baseline iff
 `κ+κ^{-1}=2l/3,quad l≥5	ext{ odd integer},quad (l²−9)/4 	ext{ is an Eisenstein norm}.`
 The first noncircle occurrence is l=5, κ=3.
* m=6, κ>1: baseline iff
 `κ+κ^{-1}=2r,quad r≥3	ext{ odd integer},quad (r²−1)/4 	ext{ is an Eisenstein norm}.`
 The first noncircle occurrence is r=7, κ=7+4sqrt3.
* m=4 and every m≥5 except m=6: no noncircle aspect attains baseline.

An Eisenstein norm means an integer a²+ab+b², a,b∈Z. This theorem gives exact unrestricted density equality versus strict gap, not the non-baseline optimal values. Closed equality is achieved by explicit same-lattice, potentially different-primitive covers; arbitrarily slightly denser ones realize open infima. All proofs take the actual physical orientations and metrics, not arbitrary abstract shape directions after normalization.

## 1. Physical relative forms and the number-theoretic necessary restriction on m

Scale by common semiaxis product ab and set Q_0=diag(κ,κ^{-1}), Q_φ=R_φ Q_0 R_φ^T, all det1. Normalize by Q_0^{1/2}, so the relative form for physical angle φ has matrix
`K_φ=[[cos²φ+κ^{-2}sin²φ, (κ−κ^{-1})sinφ cosφ], [(κ−κ^{-1})sinφ cosφ, cos²φ+κ² sin²φ]].`
Let t=κ−κ^{-1}, c=κ+κ^{-1}. Its trace is 2+t² sin²φ, hence its pair contrast relative to I has N_φ=(3/4)t² sin²φ in the preceding Eisenstein resonance condition. If κ>1 and the whole palette has baseline, every one of its two-form subpalettes with Q_0 has baseline, so all nonzero N_φ must be represented integers with N_φ+3 also represented.

For m≥3, take φ=π/m and 2φ. Their positive norm ratio is
 N_{2φ}/N_φ = 4cos²(π/m)=2+2cos(2π/m).
It must be rational. But 2cos(2π/m)=ζ+ζ^{-1}, ζ a complex m-th root of unity, is an algebraic integer; if rational it is an ordinary integer. The only possibilities for finite m≥3 are m=3 (−1), m=4 (0), m=6 (1), since the other values are strictly between adjacent integers. At m=4 the ratio is 2; an Eisenstein norm has every inert prime 2 modulo3, in particular the ordinary prime 2, to an even exponent. A positive integer and its double cannot both be Eisenstein norms. Thus m=4 is also impossible. The m=2 formula follows directly from the perpendicular φ=π/2 pair. It remains to solve the two potentially resonant palettes m=3 and m=6.

## 2. Three physical directions: necessity of a rational sum and exact arithmetic condition

Write the two non-base directions as ±π/3 (because ellipse orientations are moduloπ). Their relative metrics have the same pair norm N=(9/16)t². In the notation of the earlier arithmetic orientation theorem, a compatible lattice orientation θ must satisfy
 2θ ≡ 2β−arg(V/U) (mod 2π/3),
where β is the actual high-eigenvalue direction of the relative metric and U,V are Eisenstein integer numerators satisfying Norm U=N+3, Norm V=N, U+V≡0 modδ, δ=2ω−1=i sqrt3. For the two relative metrics K_+,K_− their high directions are mirror angles β and −β. If one common lattice works for both, subtracting the two equations forces e^{4iβ} to be a ratio of two phases V/U with the same modulus, up to an Eisenstein unit ω². In particular e^{4iβ} belongs to the quadratic field Q(i sqrt3). The same conclusion holds without a genericity assumption on the triangle, by the orientation classification already established.

For the actual physical φ=π/3, the traceless part of K has entries ((K_11−K_22)/2,K_12)=(−3tc/8,t sqrt3/4). Thus the high axis is given by the phase of −3c+2δ:
`exp(4iβ)=(−3c+2δ)/(−3c−2δ).`
If this ratio lies in Q(i sqrt3), solving its fractional linear relation for c shows c lies in that field (the denominator ratio−1 cannot vanish when δ≠0). Since c is real, it is rational. Now N=(9/16)(c²−4) is an integer; setting l=3c/2 gives l²=4N+9 integer. A rational number whose square is integral is integral, so l is an odd integer≥3. For κ>1 we have l≥5. This gives N=(l²−9)/4, and N is an Eisenstein norm by pair resonance. This is the claimed necessity.

For sufficiency take any such odd l and choose W∈Λ of norm N. Write
 E=(l+δ)/2,quad conjugate(E)=(l−δ)/2.
Both are actual Eisenstein integers of norm (l²+3)/4=N+3; they have the same residue modulo δ. By the norm congruence argument in the pair theorem, choose the sign of W so W≡E modδ (if both residues are zero the sign is unrestricted). The physical contrast is the unique κ≥1 with c=2l/3. Choose lattice orientation θ so
 exp(−2iθ)=W/sqrt N
(N>0). The actual high-axis unit phase and necessary ratio magnitude for +π/3 obey
 exp(2iβ) sqrt(N/(N+3))
 = (−l+δ) sqrt(l²−9)/(l²+3)
 = −sqrt N/E.
Therefore the pair numerator choice U=E,V=−W gives exactly V/U=exp[2i(β−θ)] sqrt(N/(N+3)), with the correct norm and congruence. For negative φ take U=conjugate(E) and the same V; the corresponding high-axis phase is conjugated while the common orientation multiplier stays W/sqrt N, giving the required ratio again. These are explicit actual lattice automorphisms. Their Gram forms equal the respective physical relative forms after this common rotation of the triangular lattice: they have the correct spectrum by their norms, and the correct high axes by the ratios. Hence each metric maps that same physical lattice to a triangular lattice (possibly using different primitive triangles), and their individual covering optima are attained simultaneously. The base I is also covered. The baseline classification now gives exact unrestricted density at these aspects. For l=5, N=4 is a norm and κ=3. The l=3 case is κ=1 and handled separately.

## 3. Six physical directions: exact arithmetic reduction

The six orientations contain the three 60° subpalette, so its necessity gives c=2l/3 with l odd and N_60=(l²−9)/4. The 30° directions have N_30=(1/3)N_60=(l²−9)/12, which must also be an integer. Thus 3 divides l, write l=3r with r odd and c=2r. For the three distinct positive angles 30°,60°,90° their norms are
 N_30=3 W_0,quad N_60=9 W_0,quad N_90=12 W_0,
 W_0=(r²−1)/4.
Since N_30 is an Eisenstein norm, W_0 is also an Eisenstein norm: any Eisenstein integer of norm divisible by3 is divisible by δ of norm3. Dividing its numerator by δ divides its norm by3. This proves necessity. For a noncircle r≥3.

Conversely assume r odd and W_0 represented by W∈Λ. Set κ≥1 from c=2r, choose the same kind of common orientation e^(-2iθ)=W/sqrt(W_0), and write
 E=(r+δ)/2,quad E_3=(3r+δ)/2.
Their norms are (r²+3)/4 and (9r²+3)/4, respectively. We show all five non-base actual forms are compatible using a single θ. For negative directions below, conjugate only the designated E or E_3; the chosen W and δ themselves stay fixed.

* ±30°: the traceless high-axis direction from the actual K has + phase of −r+δ. In fact e^{2iβ_30} sqrt(N_30/(N_30+3))=−sqrt(W_0)/E. Thus the desired V/U is −W/E. Take U=δ E,V=−δ W for +30°, and U=δ conjugate(E), same V for −30°. The norms are N_30+3=3 Norm(E), N_30=3 Norm W. Both are divisible by δ, so congruence is automatic.
* ±60°: the + high axis phase is that of −3r+δ. One gets e^{2iβ_60} sqrt(N_60/(N_60+3))=−3 sqrt(W_0)/E_3. Take U=E_3,V=−3W, or U=conjugate(E_3) for the negative direction. Here Norm U=N_60+3, Norm V=N_60. Both are δ-divisible since δ divides 3r and E_3=(3r+δ)/2, with 2 invertible in the residue field. Thus the same congruence is satisfied.
* 90° (also −90°): the high axis is vertical; e^{2iβ_90}=−1 and sqrt(N_90/(N_90+3))=sqrt(r²−1)/r=2sqrt(W_0)/r. So take U=δ r,V=−2δ W, giving the ratio −2W/r, Norm U=3r²=N_90+3 and Norm V=12 W_0=N_90, both δ-divisible.

In each case the ratio matches the same e^(-2iθ) times the actual high-axis unit phase and its required magnitude. Valid norm-difference numerators and congruence therefore give actual automorphism Gram forms in the very same lattice orientation. The base and all five other actual metrics cover individually optimally on that one lattice. This proves sufficiency for the six-orientation family, hence its exact unrestricted baseline density.

The first nontrivial odd r possibilities are r=3, W_0=2 (not a norm), r=5, W_0=6 (not a norm), r=7, W_0=12=Norm(2δ). Thus the first noncircle k is 7+4sqrt3. Examples with r=25,55 also occur. The r=1 case is the circle and requires no ratios.

## 4. Exact real-stock controls

The companion replay enumerates eligible l and r up to 80 from the norm criterion, then independently realizes actual physical lattices for the first three nontrivial 3-orientation and 6-orientation resonances. For each it chooses an actual represented W, constructs the common real orthogonal R_θ from its algebraic unit phase, forms each pair of valid Eisenstein numerators U,V, and computes the **real** determinant-one map A with complex coefficients U/δ,V/δ. It checks in the √3-side triangular basis that A has an actual integer unimodular matrix. Using the true relative matrix K_φ obtained from the physical angle and aspect, it verifies the full exact matrix equality R_θ^T K_φ R_θ=A^T A. Then it forms the corresponding actual primitive triangle in the same supplied lattice and verifies its exact metric Gram is the Euclidean reference Gram; the metric circumcenter equations in this actual Gram give squared radius one. This is enough for each actual metric lattice tessellation to cover every center and is not a surrogate direction count.

Actual 3-orientation checked aspects are 3, (11+4sqrt7)/3, 7+4sqrt3. Actual 6-orientation checked aspects are 7+4sqrt3, 25+4sqrt39, 55+12sqrt21. The 21 non-base actual metric radius controls (6 across the three-orientation stocks, 15 across the six-orientation stocks) pass exactly. All arithmetic necessities and sufficiencies above are analytic and do not rely on these finite examples.

For all incompatible aspect/count cases in the theorem, the universal arbitrary-palette geometric gap theorem already proves a strictly larger density infimum for arbitrary locally finite supplies. No stronger assertion about the exact gap size in each nonresonant case, or about strong epsilon-net orders, is made here.
