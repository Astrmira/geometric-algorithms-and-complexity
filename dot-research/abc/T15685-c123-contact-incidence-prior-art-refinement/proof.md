# Literature and sharper consequences for 331: 1991 Delaunay degree theorem, 2026 congruent minimum contacts

This is an add-only provenance correction and consequence note. The original 331 proof remains correct, but its Section 3 no-three-common-circle argument and asymptotic noncyclic incidence order must be credited to stronger older work. No external open problem closure or priority claim.

## 1. Exact prior Delaunay-cell incidence bound

Herbert Edelsbrunner and Micha Sharir, "A Hyperplane Incidence Problem with Applications to Counting Distances", DIMACS Series vol. 4 (1991), pp.253–263. Primary scan https://pub.ista.ac.at/~edels/Papers/1991-01-HyperplaneIncidence.pdf . I inspected the original PDF pages 1–4, 8–11. In §4.4 (printed pp.261–262, PDF pp9–10), Delaunay subsets are defined by a unique sphere on those points, with all other points outside. This is exactly the full-dimensional noncyclic empty-sphere contact notion in our 331 when the lifted hull has dimension 4.

Their **Theorem 4.4, printed p262 (PDF p10)** bounds the sum of vertex counts of any n selected Delaunay cells of a stock of m points by O(m^(2/3)n^(2/3)+m). Immediately preceding the theorem they explicitly establish that three Delaunay spheres cannot meet in the same circle: the center of the middle one is between the others, so its contact points away from the common circle would be inside one of the other empty spheres. This is precisely the same geometric observation as 331 §3. Therefore both the no-three-circle fact and its asymptotic incidence consequence were already available, and Edelsbrunner–Sharir's result is stronger than the generic Zahl theorem (also valid but unnecessary here).

General supporting-hyperplane version in §2 requires no three collinear stock points, no three hyperplanes meeting in a common affine 2-flat, and a containing closed halfspace for each. The normalized paraboloid lift and middle-convex-combination argument give those hypotheses even before specializing to the Delaunay theorem: three hyperplanes containing a common 2-flat would have affine power coefficients collinear after fixing the coefficient of ||x||² to 1, and the middle contact would be contained in a 2D affine flat, impossible for a noncyclic parent. The original §4.4 already bypasses such details.

Thus 331's elementary explicit inequality remains an independent simple proof with explicit constants and no advanced theorem, and its combination with arbitrary actual ball subtraces and cyclic parents remains a scoped contact-retarget obstruction, but **not a new asymptotic noncyclic degree bound**.

For m=N, n=M_s, minimum noncyclic parent size h>=4, put I_s=sum sizes. Since M_s<=I_s/h, the old Theorem 4.4 gives
   I_s <= C[N^(2/3)(I_s/h)^(2/3)+N].
If I_s>2CN, solve I_s^(1/3)<=2C N^(2/3)/h^(2/3), giving I_s=O(N²/h²), hence
   I_s=O(N+N²/h²).                                                    (A)
If whole lifted stock is lower-dimensional with one noncyclic parent, this bound also holds directly. This recovers O(N) at h=Omega(sqrt N) asymptotically, though not the explicit denominator 331.

Using 330's independent cyclic carrier-free estimate I_c=O_delta(N) for min h>=N^(1/3+delta), combine (A) with the linear halfspace-net transfer of 331:
   any contact-retarget trace family with all parents at least h rich, and every trace of size>=k (k arbitrary <=h), has a strong net of size O_delta((N/k)(1+N/h²)).
In particular take h=k (discard all parents smaller than k). On the same original stock, for each k>=N^(1/3+delta), the complete contact-contained real-ball trace family has hitting number
   O_delta((N/k)(1+N/k²)).                                           (B)
Hence for k in this range a full-log lower c(N/k)ln(N/k) forces k²=O_delta(N/ln(N/k)), whenever ln(N/k) grows. In the polynomial critical window with k<=N^(2/3), ln(N/k)>=ln N/3, so any contact-retarget architecture exhibiting a full-log lower there must have k=O_delta(sqrt(N/ln N)). This is a sharper sublog obstruction around sqrt N from older Delaunay degree theorem + new contact-contained reduction, not a free-ball result.

## 2. New external result relevant to congruent parent architecture

Kangke Cheng, Guanlin Mo, Hu Ding, "Euclidean Minimum Spanning Trees in Three Dimensions in Near-Linear Time", arXiv:2612.39536, primary PDF https://arxiv.org/pdf/2612.39536 . In this recent preprint (read 2027-01-01), Corollary 11, PDF p24 (printed p24), states for n distinct red/blue points in 3D with both colors present, the number of pairs attaining the smallest red–blue distance is O(n log^20 n). Their proof is in Appendix F. It improves the previous O(n^(4/3)) bound, but the linear conjecture remains unresolved. Treat this as an announced preprint theorem, not an independently audited proof or our result.

For our congruent empty contact bank, all parent balls radius r>0, label set P (N points), center set Q (M distinct centers). All cross distances >=r, and every parent has contacts, so the minimum is exactly r. Centers cannot equal P labels because r>0. Thus Corollary 11 applies directly:
   I <= C(N+M) log^20(N+M).
If all parents are h-rich, h>=3, then M<=2 binom(N,3): any 3 distinct sphere contact points are noncollinear and determine a circle, and at most two radius-r centers lie on its normal line at the necessary distance. Thus log(N+M)=O(log(2+N)). If h is at least a sufficiently large constant times log^20(2+N), absorb M<=I/h, yielding
   I=O(N log^20(2+N)).
Consequently any polynomial weighted-mean-degree exact rich parent mechanism using congruent balls (as in 327) is impossible in this high-richness regime: scale max weight to 1, so weighted total incidence <= I. This does not apply at h~c log N, does not give a linear strong-net bound, and does not address ordinary strict-congruent-ball lower constructions whose many selected labels lie in the interior rather than on an empty parent boundary.

More generally suppose a bank uses a radius palette. For each radius r let w_r be the maximum parent weight among that class, and suppose all parent sizes meet the same h>=C log^20(2+N) threshold. Applying each congruent bound separately gives weighted mean degree D <= O(log^20(2+N)) sum_r w_r. Thus if D/max_E w_E>=N^gamma, there must be at least Omega(N^gamma/log^20 N) effective radius classes (effective count sum_r w_r/max_E w_E). This only concerns empty parents and finite palettes; all classes can be handled independently and no random model needed. At integer k≥h, using their halfspace nets yields O((N/k) L log^20 N) for L distinct radius classes, which alone is weaker than free-ball O((N/k)ln(N/k)) when L large and should not be mistaken for a stronger universally useful upper bound.

If the old linear bichromatic-minimum-distance conjecture were proved, then I<=C(N+M) for one radius class; any contact bank with h>2C would have I=O(N) and all its contact-contained ball traces would have linear nets. This cleanly separates the *exact contact architecture* from more general congruent ball strong-net hard families. Conversely a superlinear congruent empty contact incidence bank would be a true lower bound for bichromatic minimum distances; no such bank presently constructed here. The 2026 preprint explicitly identifies that no superlinear lower was known to its authors and does not claim the exact linear conjecture solved.

## 3. Summary of source attribution

- 331 explicit square-root inequality: independent elementary consequence of earlier 327 ridge incidence identity; old asymptotic Delaunay theorem 4.4 cited above is stronger overall.
- 331 no-three common-circle fact: already in Edelsbrunner–Sharir §4.4 p262, not new; generic Zahl 2012 valid but unnecessary.
- 330's carrier-free *cyclic* contact bound derives via the SSZ circle partition proof and exact empty carrier geometry, separate from 1991 proper Delaunay cells (which require unique sphere and hence do not include circular 2D contacts).
- (B): combined upper bound for all actual traces contained in an empty sphere contact parent, not a claim of general strong-ball net; no priority claim.
- Cheng–Mo–Ding 2026: recent outside theorem, not our result; no external closure ledger entry.
