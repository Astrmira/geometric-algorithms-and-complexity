# Addendum: sharp integer semiaxis precision about every fixed real aspect center

This addendum strengthens, without changing, the preceding additive-defect precision theorem T16745. It removes the unnecessary arithmetic restriction to rational central ratios in the sharp axis-budget statement. It also gives a directly improved class count instead of the earlier rational-approximation upper. No claim about unrestricted-center inner affine full-plane primal is made.

## 1. The result

Fix **any real number r₀>0**, rational or irrational, and 0<w≤r₀/4. Consider genuine axis-parallel ellipses whose two positive integer semiaxes a,b are at most M, and whose ratios lie in the symmetric bucket
  |a/b−r₀|≤w.
Let D=floor(Mw). For each fixed r₀, these ellipses can be partitioned into at most
  K≤C_(r₀)(1+D)
pseudodisk classes, stable under a common proportional strictification and center perturbations. Consequently the previous factor-two bounded-aspect colored theorem (T16745) gives
  P=O_(r₀)(R[1+α(min(1+D,R))]),
  Dual=O_(r₀)(R log(2+α(min(1+D,R)))).

Conversely when D is sufficiently large depending on r₀, the worst costs already for the one-sided open bucket r₀<a/b<r₀+w are matching
  Θ_(r₀)(R[1+α(min(D,R))]),
  Θ_(r₀)(R log(2+α(min(D,R)))).
Centers and sites can be integer too, but only the two semiaxes are bounded by M in this sharp statement. Their coordinates might exceed M when replicating arbitrary many copies. If all coordinates and axes must share absolute bound M, the same sufficient full-order regime Mw≥C_(r₀) R^C holds (with common quadrant possible), and the intermediate simultaneous coordinate window is still open.

In particular even an irrational central ratio has the same bounded-defect linear regime Mw=O(1). No Diophantine approximation scale M√w is necessary for the order. All constants here may depend on the fixed positive center r₀; no uniformity for centers diverging or tending to zero with R is claimed.

## 2. Monotone shape coordinates give pseudodisks

For axes a,b define
  A=a^(2/3)b^(−4/3),   B=b^(2/3)a^(−4/3).
If two shapes have both A,B ordered in the same direction (nondecreasing or nonincreasing), their translates cannot share three distinct boundary points, unless the shapes are actually identical and the boundaries coincide. Here is a direct proof. Write a=e^(g+s),b=e^(g−s). For three noncollinear points on both ellipses, scale by diag(e^(−s),e^s) to the corresponding circle of radius e^g. A side vector (u,v) has transformed squared length e^(2g/3)(B u²+A v²). The triangle area is unchanged by this determinant-one map. Multiplying the three squared side lengths and using the circumradius formula cancels e^(2g), giving
  ∏_(three sides)(B u²+A v²)=(4 Area)^2.
If A and B for the second shape are both no greater and at least one is strictly smaller, every factor is no greater and at least one side has nonzero coordinate in the strict coefficient's direction (otherwise the triangle is collinear). Hence the positive product is strictly smaller, contradiction. If A,B are identical, a,b are identical by invertibility of the two log-linear formulas and two translates become circles. Three distinct boundary points on any genuine ellipse are noncollinear, so this covers all cases. This is the same circumradius invariant as the monograph outer-slope proof, with no need to parametrize a continuous law between the shapes.

In particular if a₂>a₁>0, b₂>b₁>0 and
  1/2 ≤ ln(a₂/a₁)/ln(b₂/b₁) ≤2,
then both A,B are nonincreasing along this pair. For example ln(A₂/A₁)=(2/3)ln(a₂/a₁)−(4/3)ln(b₂/b₁)≤0, and similarly for B. They cannot both be equal unless both axes are equal. If two shapes have equal axes they are already in the same trivial shape class of translated circles. Thus such pairs are pseudodisks. Proportional scaling of all shapes by a common positive factor multiplies both A and B by the same factor to the power −2/3, retaining the comparison.

A convenient discrete criterion is as follows. Put Δa=a₂−a₁, Δb=b₂−b₁, with Δa,Δb>0. If
  (Δa/Δb)/(a₁/b₁)∈[1/2,2],
then the logarithmic ratio belongs to the same interval, because for t>0 and 1/2≤c≤2,
  min(1,c) ln(1+t) ≤ ln(1+c t) ≤ max(1,c) ln(1+t).
For 0<c≤1 the lower inequality follows by concavity of ln, and the upper by monotonicity; for c≥1 reverse via 1/c. This proves the criterion. No real-analytic shape law is assumed.

## 3. Linear number of colors by local integer blocks

Put η=Mw, so every allowed integer pair obeys
  a=r₀ b+ε,   |ε|≤η.
Choose once a positive rational p/q in [3r₀/4,5r₀/4]. Its denominator may depend on r₀, but is fixed independent of M,w,R. Let L be a positive integer with
  8η/r₀ < L ≤ 8η/r₀+2
(e.g. floor(8η/r₀)+1). Partition the integer b values into consecutive length-L blocks, indexed by j=floor((b−1)/L). Use parity of j as a first color.

Within a block color the allowed integer axis pairs by the ordinal of their signed integer defect
  e=q a−p b=(q r₀−p)b+qε,
among all defect values in that block, in increasing order. Its range over the block has length no more than |q r₀−p|L+2qη. Hence the number of ordinals is at most 1+ceil(|q r₀−p|L+2qη)=O_(r₀)(1+η). Reuse these ordinals in all blocks; total colors are twice this bound. Empty blocks do not matter. Here ordinal, not the actual unbounded global defect value, is the reusable color.

Consider any two shapes with same parity and ordinal. If they lie in the same block then e is the same exactly. Distinct b implies Δa/Δb=p/q∈[.75r₀,1.25r₀]; equal b forces equal a. In the former case a₁/b₁∈[.75r₀,1.25r₀] by the bucket, so the discrete criterion's ratio lies in [.6,5/3]⊂[1/2,2]. If they lie in different same-parity blocks order them by b₂>b₁, with Δb≥L. Then
  Δa/Δb=r₀+(ε₂−ε₁)/Δb
is also in [.75r₀,1.25r₀], because |ε₂−ε₁|≤2η and L>8η/r₀. The same comparator argument applies. Thus in either case the shapes' A,B are coordinatewise comparable. By §2 every color is a pseudodisk class, stable under common strictification. Since 1+η≤2+D, this proves K≤C_(r₀)(1+D).

The bucket is brought to [3/4,5/4] by the fixed anisotropic scaling x→x/r₀, which can be split into two factor-two aspect buckets (exchange axes for the lower part). The same classes remain pseudodisks under this affine change; apply the T16745 colored factor-two theorem. As α(C_(r₀)(1+D))≤α(1+D)+O_(r₀)(1), this gives the stated upper in both orientations. If D=O(1) no nonlinearity follows from an apparently large number of Farey fractions. This proof uses fixed-block local defect order and distant-block shape comparison, not rational approximation at the tiny bucket width; the earlier Dirichlet estimate remains true but is weaker here.

## 4. Matching lower at an arbitrary real center

We use exactly the controlled strict cubic table, circular patch and rounding estimates of T16745 §4. Write U=min(D,R). Its Ackermann reserve permits a full hard finite table with magnitude, inverse sign margin and inverse distinct abscissa gap bound M₀, and with C M₀^H≤U for any predetermined fixed H and constant (increase reserve as needed). The finite primal/dual half-retention table has threshold size ℓ=Ω(1+α(U)) or Ω(log(2+α(U))) respectively once large, and V≤U/8 raw selectable vertices; the bounded α case can use singleton cubics. The common leading term shift makes every cubic leading coefficient strictly negative of absolute value at least one.

In the near-circle normalized circular patch take t=M₀^(−12) and u=(w/r₀) M₀^(−12). Its ratio lies strictly in (1,1+w/r₀); lower endpoint margin at least u/8 and upper margin at least w/(2r₀). Its normalized true power margin is ≥c w/(r₀ M₀^49) as established in T16745 §4. All its axes and coordinates are in one compact positive-radius patch, with centers near origin and rows near (1,1). Now apply the **real** fixed anisotropic stretch diag(r₀,1), followed by common scale
  S=M/(4 max(1,r₀)).
The unrounded ratio is exactly r₀ times the base ratio, so lies strictly in (r₀,r₀+w). In particular the lower endpoint separation is at least w/(8 M₀^12), and the upper separation at least w/2. This real stretch is only an intermediate construction. Round the actual two axes independently to nearest positive integers, and likewise the center and site coordinates if integer data are wanted. In unscaled coordinates after the fixed stretch, all errors are O_(r₀)(1/M)=O_(r₀)(w/D). The Lipschitz constants of the ellipse power and ratio on the resulting compact positive-axis patch depend only on r₀, and the x-separation gains the fixed factor r₀. Consequently for D≥C_(r₀) M₀^H with the same sufficiently large fixed H (take H>50 and adjust constants) every strict incidence, both strict ratio-bound margins and every site distinction persists. The physical axes are positive and at most M: before rounding they are at most M/2 for the chosen patch. Crucially no ratio is required to remain equal to a specific rational value, only to lie in the narrow open bucket. This is why an irrational r₀ creates no problem and no extra denominator cost.

Now perform the same standard half-retention and far-separated integer translations of the full patch table as in T16745 to achieve arbitrary R, preserving axes as bounded integers. The proof of the Ω(Rℓ) threshold count is identical. For bounded α(U), there exists an allowed single integer shape once D≥a sufficiently large r₀-dependent constant: e.g. take b=floor(M/(2max(1,r₀)))≥1 and choose the next integer a strictly above r₀ b. For sufficiently large D this a is below (r₀+w)b and at most M. Then disjoint singleton tests yield Ω(R). Equivalently the same finite single-cubic patch construction works for all sufficiently large D. This proves the matching lower uniformly in w for every fixed real center.

Finally for the simultaneous all-parameter absolute M bound, use the polynomially controlled same-leading cubic replication of T16745 §6 *before* this one patch and real stretch. The entire replicated table has polynomial-in-R M₁ with fixed exponent. Take t=M₁^−12, u=(w/r₀)M₁^−12, and round after S=M/(4max(1,r₀)). The same D≥C_(r₀) M₁^H condition follows from Mw≥C_(r₀)R^C. Because the normalized site coordinates are near (r₀,1), centers near (0,0), and axes near (√2 r₀,√2), all final integer coordinates and axes have absolute value ≤M; the common separating quadrant persists. The shape-center value still contributes coefficient one to log₂(1/w) in the bit sufficiency, not an irrational-denominator penalty. This is a sufficient regime only, exactly as the previous full-coordinate corollary.

## 5. Independent exact controls

The native script enumerates integer axis pairs in buckets about square-root irrational centers, using certified rational brackets of the center, builds the block-parity/signed-defect ordinal colors, and checks the A³=a²/b⁴, B³=b²/a⁴ coordinatewise comparison on every same-color pair. It then independently performs the cubic patch, extremely accurate rational intermediate stretch to irrational target, positive integer completed-square axis rounding, and literal integer incidence signs. Ratio inequalities are checked strictly against rational lower/upper brackets containing the true irrational center, not rounded decimal approximations. Native controls do not substitute for the general combinatorial coloring or analytic patch estimates.

This is a genuine stronger consequence of the previous precision theorem, but only for the specified integer/common-grid semiaxis precision. Arbitrary rational encodings with independent denominators and the unrestricted-inner-affine primal row remain separate.