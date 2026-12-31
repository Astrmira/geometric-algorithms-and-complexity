## 6. Projective line-ball preimages after angular factor; sparse actual demand deletion

At this fixed reflection patch we have (1), with the j-th height derivative of H bounded away from zero uniformly. As before projective line parameters (alpha,beta) of unshifted anchor shape line are smooth local bi-Lipschitz coordinates on (theta,s) space, regardless of D at the base: use L,L_s,L_theta independence and nonzero F_u. Thus if another candidate anchor's unshifted line parameters lie within rho of e's, then |theta'-theta_e|<=C rho and |s(theta',y')-s(theta_e,y_e)|<=C rho.

For designated anchors outside |z_e|>=delta_n, choose

    sigma=1-1/[2(j+1)],   rho=M^-sigma.

Here sigma∈[3/4,1) so rho>>h, and choose epsilon additionally small enough that rho=o(delta_n), which follows already for epsilon<1/(8k) since k>=1 and sigma>=3/4. Then for any such nearby line-ball pair theta', |theta'-theta0|>=delta_n/2 for large M. For each fixed theta' in its angular interval O(rho), (1) implies

    | H(theta',y') - (s_e-b(theta'))/(theta'-theta0)^k |
                            <= C rho delta_n^-k.

The j-th y derivative lower of H gives length of this sublevel O((rho delta_n^-k)^(1/j)), by divided differences. The right side tends to zero by our epsilon choice; even if large, the same bound with larger constants trivially covers finite interval. Thus by Fubini in (theta',y') and local pair-coordinate Jacobian bounded,

    area of preimage line ball <= C rho^(1+1/j) delta_n^(-k/j).  (7)

This remains valid for entire slightly enlarged local pair domains and for line balls of fixed constant multiple of rho, where |theta'-theta0| still at least delta_n/2. Count candidate grid pair centers by surrounding each with disjoint small O(h)-coordinate squares as in previous non-reflection proof: line-parameter changes O(h) by bounded derivatives, h≪rho, so their union lies in enlarged ball preimage; their angle may shift O(h) as well, insignificant relative delta_n. Thus number of candidate second anchors for a fixed designated e is at most

    C M² rho^(1+1/j) delta_n^(-k/j).

For shared individual cell count use monotone chord angle in other arclength (its derivative magnitude bounded away by separated convex geometry), giving O(M rho+1), unchanged. Both arguments hold even for anchor e' outside the designated angular mask because ball angular proximity itself puts it outside half-mask; we count only designated-real coincidences or overcount all nearby ones.

Delete/mark both actual active anchor demands whenever two distinct designated pair identities' unshifted shape-line parameters are within rho. Use exact fixed-n joint activity of three/four distinct cells, comparable to (lambda/M) per two cells. For all four-distinct coincidences, number of potential first anchors O(M²), second candidates as above, activation O((lambda/M)²). Expected removed demand count (at most twice pair count) <=

    C M² rho^(1+1/j) delta_n^(-k/j) lambda²
       <= C M^(1-1/(2j)+2epsilon k/j) lambda²
       <= C M^(1-1/(4j)) lambda²,                             (8)

because sigma(1+1/j)=1+1/(2j) and delta_n>=M^-2epsilon, choose 2epsilon k<=1/4 (strict room if desired). For sharing exactly one cell the same previous calculation gives <=C M^(3/2-sigma) lambda^(3/2), exponent<=3/4. All removed demands are real physical singles at this lower-power expected cost. No independence of coincidences is assumed; exact three/four-cell activity is all that is needed. This uniformly controls projective line coincidences through approaching symmetry direction, despite local pair map rank tending to zero.

Surviving distinct designated anchors' unshifted line parameters separated >rho. Shifted one-sided lines differ from unshifted by O(h), so still at least rho/2. If their full actual sufficient incidence strips inside bounded Omega overlap, slope difference must be at least c rho, because common t gives |delta alpha t+delta beta|<=C h; then common t-length O(h/rho), u-section O(h). Hence their common shape area

    <= C h²/rho = C h M^(-eps0),  eps0=1/[2(j+1)]>0.           (9)

This is fixed-power small despite the band shrinking with n. It is the only needed deterministic pair-codegree support bound for weighted rounding.

## 7. Apply improved varying-load weighted physical cover uniformly on masked reflection patch

We now have the exact hypotheses of the logarithmic-rank physical cover proof c4_log_rank_epoch_sharp_all_scale_local_final, with the finite-order substitutions also used in c4_nonreflection_analytic_sharp_local_final:

* truthful one-sided marked/free cell activity and signed physical incidence on fixed separated target arcs; all outsiders tested and exactly-three marked cell probabilities comparable sqrt(lambda/M), with exact fixed-n correction;
* bounded deterministic degrees, shape strip area lower >=c h for anchor e with |z_e|>=delta_n, reference normalizer lambda_Q comparable lambda on that subset;
* far shared edge fraction polynomially small by §5, near strip-product area fraction O(M^-1/2); refined factorial joint at r=c_* sqrt(lambda log M) gives conditional Z_e variance O(M^-alpha) uniformly, E W_tot<=C, factorial-bad expected O(M^(1-alpha) lambda);
* after removing genuine active coincident demand lines from §6 (cost lower-power negligible), pair shape-overlap upper (9).
  
The same h-net and matching union bound gives uniform maximum actual D_Q<=C_J log M outside O(M^-J) for arbitrary fixed J. On that event both high-rank weights and two-anchor incidence integrand densities <=M^(C c_*), because x=lambda/log M, r log(C logM/lambda)<=c_* logM sqrt(x)log(C/x) bounded by C' c_* logM over all variable loads; additional factors r² negligible. All helper cells can be anywhere in the fixed root arcs (including angular region not among designated anchors); their graph incidences guaranteed physical signed band as before. Their purpose is constructing weighted shapes, not introducing additional target requirements. Only target anchors outside angular mask require good Z_e; every one thereof has degree >=c h r/lambda in that finite true r-subset weighted family. Other e need not have sweep. Scale weights by 2lambda/(c h r), total W' with E<=C M lambda/r and each designated good real degree>=2.

By (9), pair weighted codegree between surviving designated e,e' <=C (lambda/r) M^(-eps0+C c_*)<=M^-eps0/2 for small fixed c_*; other graph/dummy controls as in previous theorem, N capacity rW'<=M²-1. If good real family cardinality <M^.9 pay those singly; otherwise dummy normalize using N_dummy>=V>=M^.9, all degrees near unit, real pair-codegree <=M^-eps0/2, dummy pairs/mixed <=C r/N_dummy. Apply the logarithmic-rank epoch cover with a fixed positive a=min(eps0/4,1/10), c_* sufficiently small for r<=c_a log M. Physical realization uses ancestor actual shapes and true single fallback. Maximum bad event O(M^-J) handled singly. Thus at each scale/sign/shift for designated masked reflection-patch anchors the expected actual cover is

    O(M lambda/r)+O(M^(1-eta) polylog M)

with fixed eta>0 and constants UNIFORM over h in scale band and anchor angle at least delta_n. The same proof as previous refined factorial lower works for varying load lambda in [c log^-1/4 M,C log M], because all deterministic constants above stayed fixed; far overlap exponent and sparse deletion losses fixed positive powers. The new mask shrinks only angular set of designated real demands, not the physical shape rectangle, root margins, or active graph degree. This is why its constants do not blow as delta_n→0.

For true actual pairs in smaller target arcs whose actual chord angle distance from theta0 exceeds a sufficiently large fixed multiple of delta_n, their grid-center chord angle differs by O(h) with fixed derivative upper (separation fixed). Since h≪delta_n throughout scale band, all grid anchor centers selected by witness shifts likewise satisfy |z_e|>=delta_n for large n. Every such true actual critical pair is thus covered by the mask-designated instances after paying extra close-outsider pairs etc as before. Pairs just inside that angular band will instead be covered by the direct direction mesh in §8; no requirement that their active incidence line satisfies good anchor arguments. Direct-rank-one physical sufficiency holds for every true pair independent of this macro patch's shifted band.

## 8. Finite complete separated macropair cover; reflection bands cost negligible

Now fix the separation threshold ell0>0 from theorem. The set of ordered macro pairs with shorter arclength separation >=ell0 is compact (if empty then trivial) and separated from diagonal. The global affine-reflection directions of this analytic nonellipse are finite by the preceding theorem. For each fixed pair whose direction is not a reflection direction, choose a fixed local open target rectangle of its non-reflection result, which gives exact log-fifth all-gap-scale upper with fixed constants and no angular mask. For each fixed pair in a reflection direction choose the above fixed target rectangle around that base, with factor integers k,j,m and corresponding geometric constants. These form an open cover of this compact separated pair set; take finitely many. Choose one epsilon>0 small enough for **all** reflection-patch integers k (e.g. epsilon<min 1/(8 k)) and other fixed margins/rho comparisons used above. If no reflections appear, any small positive epsilon suffice and no such band needed. Thus all chosen reflection patches admit the same delta_n=M0^-epsilon mask and the finite number of fixed constants. This selection occurs independently of n. The shape/guard proof still uses only finite fixed arcs; no number of patches growing with log or n.

We handle all true pairs of the complete separated target set across scales together. Put h_min=h0(log n)^-1/20, h_max=h0(log n)^1/5 as before. Those with Rpair>=h_max have common true direction grid cover O(1/h_max)=O(M0/log^1/5) against whole stock. For Rpair<h_min fixed positive chord lower from separation ensures four actual guards within h_min and distinct, so expected cost O(n^6 h_min^4)=O(M0/log^1/5) paid individually. This is independent of reflection angles. For remaining h_min<=Rpair<h_max, first cover all whose chord direction lies within fixed-multiple delta_n neighborhood of ANY reflection direction by a restricted rank-one direction mesh:

Each true guaranteed direction interval has chord-normal anchor exactly that direction (in projective direction circle) and length >=c Rpair>=c h_min. It contains the chord-normal anchor and may be asymmetric, but at least one of its sides extends >=c h_min/2. A grid of spacing <c h_min/4 restricted to that angular band of chord-normal positions enlarged on both sides by C h_min can therefore hit it strictly: choose a nearest grid point on its longer side within spacing, if anchor itself coincides there also strict open membership. Use projective cyclic grid and wrap if band crosses cut. The guaranteed interval used here is the explicit rank-one strict interval of the base theorem; no minimum symmetric width needed. The number of such directions over all finitely many reflection bands is

    O(delta_n/h_min + 1)
       = O(M0^(1-epsilon) (log n)^(1/20))
       = o(M0/(log n)^(1/5)).

For all assigned pairs at any shared direction use the previously proved strict finite SPD perturbation simultaneously (independent pair affine terms). This is deterministic conditional on actual stock; no estimate of how many pairs land in narrow angular band and no need to individually pay their potentially clustered demands. If angular band and direction-normal band differ by fixed 90-degree rotation, grid is simply rotated accordingly.

Every remaining intermediate true pair (outside these bands) belongs to one of the finite target macro rectangles; for reflection patch its angle distance from that patch's reflection axis exceeds constant multiple delta_n, so its cell centers satisfy the designated mask in §7. Non-reflection patch's prior local theorem handles its entire region regardless of other angular bands. Use dyadic levels h=h_max2^-j with Rpair∈[h,2h), h>=h_min/2, exact-three marked/free one-sided witness shifts as before; extra outsider demands expected O(n^7 h^5) per level, sum O(n log n) negligible (across finite patches or globally fixed separation), individually pay. Each reflection patch's good masked level cover expected O(M lambda/r)+lower-power error by §7 uniformly. Sum across levels using r=c_*sqrt(lambda log M):

    sum_h M lambda/r <= C n³/sqrt(log n) sum_h h^(3/2)
                      <= C M0/(log n)^(1/5).

This is as in improved local theorem and geometric decay gives no loglog multiplier. Sum fixed finitely many patches/types/shifts and lower-power errors over O(loglog n) scales, still matching upper. This yields exact logarithmic power with fixed separation threshold ell0 and **no angle exclusions whatsoever** in final target. Compact finite patch count and constants may depend on ell0. If target pair domain contains a nonempty open pair rectangle, analytic D cannot vanish identically there (as nonellipse), choose a smaller generic three-rank subpatch and use coarser-scale lower for its actual cross demands; then matching-order lower with probability tending to one. Empty/zero-open extreme-threshold target may be trivial; our upper still valid. This establishes the stated theorem and precisely leaves near-diagonal (ell0 shrinking) as remaining global issue.

## Dependencies and scope

* c4_nonreflection_analytic_sharp_local_final: exact reflection definition and finiteness, rank-one derivative identity, projective immersion/small-ball setup, finite-order local nonreflection all-gap-scale theorem.
* c4_log_rank_epoch_sharp_all_scale_local_final: variable load adapted logarithmic-rank weighted cover, refined factorial joint formula, actual exact log-fifth local all-scale and high multiplicity control.
* c4_all_scale_local_log_fifth_upper_final and c4_physical_interior_strips_and_conic_patch_final: actual one-sided sign witness bands, exact marked/free true guards, bounded partial graph geometry and shifted lines, symmetric-independent outsider tests.
* c4_positive_curvature_oval_power_final: true rank-one direction grid and common SPD perturbation, exact full-stock pair comparator.
* c4_global_coarser_scale_log_fifth_lower_final: matching-order real all-PSD lower.
* New §§1–6: analytic angular-zero factor of s and normalized true root motion, uniform relative sweep visitation outside polynomially narrow angle bands, corresponding factorial-shared and projective-small-ball controls; §8's deterministic band grid removes all angular restrictions at fixed separation. No claim yet of uniformity for shrinking partner separation or full all-oval analytic upper.
