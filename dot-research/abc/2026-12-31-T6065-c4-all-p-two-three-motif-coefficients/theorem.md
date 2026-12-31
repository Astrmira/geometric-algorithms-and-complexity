# Explicit optimized thin coefficients for two and three motifs across all superellipse exponents

Use the same normalized all-translate/all-rotation superellipse problem δ_{m,p}(K), real p≥1, with leading strip c_m. The earlier papers determined the second coefficients for ellipses p=2 at m=2,3, and proved existence for every m,p. Here we give a closed formula for any single-phase pair of true boundary rows, then optimize the two- and three-motif families for every p. The result includes a concrete change of the winning angular mode for flatter caps.

## 1. Single-phase row pair: exact local coefficient for every p≥1

For an actual maximum strip of a fixed periodic stock, suppose the two boundary rows each have one tangent phase modulo primitive period l. Let d∈[0,l/2] be the shortest circular distance between their phases. Put
                  H_p(s)=(1−s)s^p+s(1−s)^p,   0≤s≤1.
The exact local power coefficient from the preceding two-row variational theorem is
          Λ_p(l,d) = l^p max { H_p((1+d/l)/2), H_p(d/(2l)) }.        (1)
In particular p=1 gives (l²−d²)/(2l) and p=2 gives (l²−d²)/4. For p>3 the two terms may switch which wins (e.g. p=4,d/l=1/3 gives 35/432>2/27 for the second term). This is an actual phase effect and not captured by merely aligning the shortest phase distance in the quadratic formula.

**Proof.** Rescale l to one, shift upper phase to 0 and choose lower phase difference e=d/l∈[0,1/2] (reflection permits this). Absorb the positive q_p in the angle variable of the previous local functional, and denote the scaled linear tilt by β. The two periodic row functions are
 f_+(x)=min_{k∈Z}(|k−x|^p−β(k−x)),
 f_−(x)=min_{k∈Z}(|k+e−x|^p+β(k+e−x)).
Their averaged maximum over x and β is the normalized Λ_p. For p>1 there is a unique real s defined by
                     β=|1−s|^p−|s|^p;
the right side is strictly decreasing from +∞ to −∞. It is the tie position between successively translated upper phase costs at 0 and 1. Strict convexity as a function of continuous phase displacement proves those two phases are indeed the nearest-cost phases at that tie (every other integer is outside the interval between them). All other upper Voronoi breakpoints are s+Z; the lower ones are e+1−s+Z. Each row cost is convex on each closed interval between its respective breakpoints, and the max value of either row alone is H_p(s)=(1−s)|s|^p+s|1−s|^p. If s<0, write s=−k with k>0; this maximum is k(1+k)[k^(p−1)−(1+k)^(p−1)]<0. The case s>1 is analogous. Such β cannot maximize the positive two-row coefficient. For p=1 restrict |β|≤1 as in the preceding theorem (endpoints give zero); the same break parameter then lies in [0,1]. Thus it suffices throughout to take 0≤s≤1.

For any such fixed s, f_++f_− is convex on every intersection of their Voronoi intervals, hence its maximum over one circle occurs at a breakpoint of one of the two rows. We consider upper breakpoint x=s. The lower row phase reduction is q=s−e if s≥e and q=s−e+1 otherwise; its two nearest costs are q^p−β q and (1−q)^p+β(1−q), switching at q=1−s. Directly substituting β=(1−s)^p−s^p, the sum at x=s is:
 if 0≤s≤e/2:
   (2−e)s^p+(1+s−e)^p−(1−e)(1−s)^p,
 if e/2≤s≤(1+e)/2:
   (1−e)s^p+|s−e|^p+e(1−s)^p,
 if (1+e)/2≤s≤1:
   (1+e−s)^p+(1+e)(1−s)^p−e s^p.
The first is increasing in s, the last decreasing, and the middle convex, for every p≥1. Therefore the maximum occurs at s=e/2 or s=(1+e)/2. At those values the two row breakpoints coincide modulo the period, and the sum is exactly 2H_p(s). By swapping/reflection the lower-row-breakpoint maximum has the same bound and equality cases. Taking half the sum and restoring physical period l gives (1). This uses actual periodic row costs, including all their phase translates and arbitrary real tilt.

## 2. Optimized true two-motif coefficient for every p

Recall the unique strip-minimizing two-motif stock: v=(1,0),w=(0,4/3), second lattice residue (x,y)=(1/3,1/2), with G₀=2/3. Its five critical gap coefficients correspond to three types of single-phase pairs:
   type v (both gaps): (l,d)=(1,1/3);
   type w: (4/3,2/3);
   type diagonal (both): (5/3,1/3).
Put
       L_v(p)=(3^(p−1)/p) Λ_p(1,1/3),
       L_w(p)=(3^(p−1)/p) Λ_p(4/3,2/3),
       L_d(p)=(3^(p−1)/p) Λ_p(5/3,1/3).
The common factor is exactly (2/h₀)(2/p)(G₀/2)^(2−p), converting the power correction to normalized density rate. We prove
        δ_{2,p}(K)/K = 1/6 + a_{2,p} K^(−p)+o(K^(−p)),
        a_{2,p}=(27 L_v+20 L_w+25 L_d)/72.              (2)
A matching asymptotic stock has u=0,y=1/2 and
 h=4/3+H/K^p, x=1/3+X/K^p, with
 H=(25/9)[L_d+(4/5)L_w−(9/5)L_v],  X=2(L_w−L_v)−H/2.
All parameters define an actual reduced period and distinct motif for sufficiently large K.

**Why the actual optimized asymptotic reduces to these coefficients.** The strip coefficient and its local derivatives are independent of p. The prior optimized two-motif proof established strict linear growth in the four true shape/motif coordinates around the unique strip minimizer. The uniform O(K^(−p)) upper for this exponent consequently forces any near-optimal actual stock to be within O(K^(−p)) in those coordinates, after compactness and symmetries. Pass to a subsequence of scaled deviations (U,H,X,Y)=K^p(z−z₀) tending to a finite vector. Each of the old five critical gaps persists with distinct boundary phase groups. A true maximizing center/angle must limit to one such gap midpoint/direction; relative to its **current** gap, the sign-directed actual row argument forces normal/angle deviations O(K^(−p)). For p>1 the scaled power lower c|t|^p−C(1+|t|) bounds all actual winning tangent coordinates as in our previous uniform proof. For p=1 use the current-gap nearest row and the positive true lower R_{1,K}≥G(P)/2+1/(6mK); since the current gap is at most G(P), the near-row sign bound from the diamond theorem forces scaled tilt K|sinθ|≤1−η, so the actual linear winner bound applies uniformly. In either case only the current gap's two boundary rows can win (after tangent boundedness, other rows have uniform positive normal margin). Actual phases converge to the base phases, and the local expansions pass through the real site minimum. Likewise any bounded maximizing base local parameters can be tested against the current gap; for p=1 its positive local maximum is attained at |b|<1. Thus the limit is genuinely the maximum of the five base coefficients plus their corresponding normalized current strip derivatives, not an interchange of a fixed-stock limit and infimum.

The normalized strip derivatives in scaled coordinates were already computed exactly:
    D_v±=H/8±2Y/3,
    D_w=−H/8−X/2,
    D_±=−7H/200+2X/5±(3U/25+2Y/5).
They are the same at any p because the leading strip b²/area is unchanged. The local coefficient to minimize is max of L_type+D_j. Its v and diagonal pairs contribute nonnegative absolute-value terms, so U=Y=0 is best for any H,X. The positive convex weights 27/72,20/72,25/72 cancel H and X between the three remaining terms, giving lower bound (2). Equality is achieved by the stated H,X balancing all five; the strict positive weights force uniqueness of these limiting deviations in the reduced chart, modulo elementary symmetries. This supplies both actual finite-K optimizing lower and upper limits. The formula can be used for any real p≥1, not just rational p or an abstract phase model.

For example at integer p=1,...,6 the coefficients exactly are
  p=1: 7/12,     H=10/9, X=−4/9.
  p=2: 11/18,   H=20/9, X=−7/9.
  p=3: 35/36,   H=130/27, X=−40/27.
  p=4: 8785/4608, H=6265/576, X=−3493/1152.
  p=5: 6703/1152, H=1817/48, X=−18577/1440.
  p=6: 34025/1728, H=60235/432, X=−93149/1728.
At p=4 the v-gap coefficient uses the alternative alignment in (1), and at p=5 and 6 so does the diagonal gap. These are new local angular-mode changes as the supporting cap flattens.

## 3. Optimized true three-motif coefficient for every p

Recall the unique triangular-period strip stock of the previous three-motif theorem, using h₀=sqrt3/2, G₀=(sqrt3−1)/2, r=1/sqrt3, t=1−r, l₀=2r−1 and motif (0,0),(t,l₀),(r,r). There are six equivalent primary maximum gaps with both rows singleton and (l,d)=(1,G₀), and three equivalent secondary maximum gaps with primitive l=sqrt3 and one row double. Define L_P(p) as (3/h₀)(2/p)(G₀/2)^(2−p) times the closed formula Λ_p(1,G₀). Define L_S(p) as the same factor times the exact base two-row variational coefficient for one secondary gap from the fixed-stock theorem. This is an explicitly specified finite-phase variational value. Symmetry guarantees every secondary gap has that same value; its two row phase-gap circles have respectively one phase and two phases with physical gaps 1,sqrt3−1, and the larger double-row gap midpoint agrees with the singleton row midpoint.

Then for every real p≥1,
      δ_{3,p}(K)/K = c₃ + a_{3,p} K^(−p)+o(K^(−p)),
      a_{3,p}=(sqrt3 L_P(p)+L_S(p))/(1+sqrt3).                       (3)
A matching stock keeps the period exactly triangular and uses lattice residues
    (0,0),(t+d/K^p, l₀−2d/K^p),(r−d/K^p,r−d/K^p),
                       d=(2/3)(L_S(p)−L_P(p)).
For sufficiently large K these are real distinct sites and all three formerly double-row clusters remain exactly on one projected row. The coefficient (3) is closed in terms of actual two-row phase optimizations; for 1≤p≤3 it reduces entirely to explicit scalar powers as below.

**Lower including true split-row deformations.** The previous m3 optimized ellipse proof established strict local linear stability from six invertible primary strip gradients and the three secondary mean/split gradient matrices, independent of the power exponent. The compactness and O(K^(−p)) upper force actual scaled deformations to stay bounded near the limiting Latin motif charts. With physical local scaled normal-center and angle parameters A,b at any base critical gap, the actual p-power limit for a boundary phase site is
               |t|^p−σ q_p(A+b t)+W_i,
where W_i=σ q_p r_i is its actual normal-height deformation weight, q_p=p(G₀/2)^(p−1) and r_i its scaled original normal shift. Nearby non-boundary rows cannot win: for p>1 the earlier coercivity argument applies, and for p=1 choose a maximizing base local |b|<1 (the endpoints have zero coefficient) giving a uniformly coercive linear tangent term even with bounded row weights. Thus the actual lower can choose this finite physical query and use the minimum weight on each split cluster. It is at least its base coefficient plus the average of those two minimum weights after balancing A. Upon converting the p-power to normalized density rate, the weight factor cancels exactly to the same old strip-gradient scale, since
              (2/p)(G₀/2)^(2−p) q_p /2 = G₀/2.
Therefore write p_j for the six normalized primary strip derivatives, s_j for the secondary means and Δ_j for their split differences as in the previous exact matrices. The true scaled limit is at least
            max{ L_P+p_j, L_S+s_j−|Δ_j|/2 }.
For M at least this maximum put P=M−L_P, E=sum_j(P−p_j)≥0. Those earlier proved exact matrices give
               (1/3) sum(s_j−|Δ_j|/2)≥−sqrt3 P+(2sqrt3/27)E.
Hence M≥L_S−sqrt3(M−L_P), giving the lower (3) and forcing E=0 at equality. No differentiability of the double row's selected inner member is assumed.

**Matching actual family.** For the symmetric displacements above, all p_j=3G₀d/2 and all s_j=−9G₀d/(4h₀), Δ=0. Their slope sum is 3/2, explaining the chosen d; they make all nine coefficients equal (3). For this genuine family, all old critical gaps continue with the same one- or two-phase boundary row structure and positive margin to other rows. The uniform current-gap maximizing-query localization/expansion from Section 2 (or the previous fixed-stock proofs) applies without a split; the p=1 angle cap similarly bounds the true winner. Hence the actual whole-family upper matches the lower. This proves (3) for the unrestricted three-motif class, including nonsymmetric split-row perturbations.

For 1≤p≤3 the secondary base value is simply
                   Λ_secondary,p=(1+3^(p/2))/2^(p+1).
Indeed on any single consecutive phase gap of length g, the maximum row cost under any tilt is g^p H_p(s) if its weighted breakpoint lies between its endpoints, and is nonpositive when it lies outside. More directly for an arbitrary x in that actual gap, considering its two bounding phase sites gives an upper by the maximum of the minimum of the two tilted costs on that interval; convexity of the individual costs bounds their pointwise minimum by its endpoints or the crossing. The endpoint minimum is ≤0, and the interior crossing, if present, is g^p H_p(s). For p=1,2,3 one directly checks H_p(s)≤2^(-p) on [0,1] (p=3 is a(1−2a) with a=s(1−s)≤1/4, increasing there). Log-convexity of H_p(s) in p (positive weighted sum of exponentials) interpolates this inequality for the entire range 1≤p≤3. Therefore every possible tilt gives each row cost≤(its largest phase gap/2)^p. The secondary largest gaps have lengths one and sqrt3 and aligned midpoints, so b=0 and that actual phase achieve the average of these two bounds simultaneously. This proves the displayed formula including noninteger p.

For p=1, L_P=3(sqrt3−1)/4 and L_S=sqrt3/2, hence
                  a_{3,1}=(5sqrt3−6)/4,  d=(3−sqrt3)/6.
For p=2, L_P=3/4, L_S=sqrt3, recovering a_{3,2}=7(3−sqrt3)/8. Thus the optimized genuine diamond and ellipse coefficients differ even with identical leading strip motifs. The rectangle limit p=∞ instead has the exact strip plateau as already proved.

## 4. Exact controls

The replay verifies the singleton formula by exact rational row minima and both matching alignment modes at integer exponents 1,2,3,4,5,6; evaluates the displayed constants with exact arithmetic and symbolic normalized strip balancing; and reconstructs actual optimized two-motif stock families at p=1,2,4,6 for several K, with real current phase-aligned center and angle. True minima over all supplied physical points are found by exact discrete convex row minimization and continuous row lower bounds, then converted to normalized density rate by certified rational radicals. It also gives actual p=1 three-motif optimized family queries in Q(sqrt3) using their true current boundary-row phases. These verify the predicted physical coefficients and angular-mode switch; the universal optimized upper and lower are the analytic arguments above, not approximation from the finite controls.
