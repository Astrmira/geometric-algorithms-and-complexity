# C1–C2 equivalence: a polynomial-bit free-ball hard stock exists iff a uniformly anticoncentrated fixed hard law exists

This is a conditional reduction theorem, not a solution of free C2. It makes the still conjectural uniformly normalized-power anticoncentration principle equivalent to a precise negative critical short-bit statement for ordinary 3D balls. It also shows that the revised universal dimension-zero mass conjecture would be false if that C2 positive construction exists. The proof of the forward implication uses a genuine five-point unisolvent physical power template in between hard generations, ensuring polynomial slab thickness, not merely positive Hausdorff dimension. B2 and the handbook questions are unrelated and remain frozen.

## 1. Exact statements (no maximal coefficient claim)

Let A be the following critical short-bit lower-bound assertion:

* There exist fixed constants c,c_1,c_2,C>0 and infinitely many n→∞ such that a stock P_n of n distinct actual rational points in R³ has every coordinate numerator and denominator of absolute value at most n^C; at some critical integer threshold c_1 ln n ≤ k_n ≤ c_2 ln n, its ordinary open-ball strong-net minimum is at least c (n/k_n) ln(n/k_n).

One can equivalently require τ_{k_n}≥c' n at such a critical threshold. Finite true balls and not abstract rank/order tables are required. Query parameter bit constraints may be added with an adjusted uniform constant, by the elementary lemma in Section 2. The forward argument in fact needs only ln(n/k_n)≥γ ln n for fixed γ>0, with the same full-log lower. This is precisely a conditional version of the free spatial C2 short-bit target, not the already known restricted planar/cylindrical upper or fixed-stock computation.

For compact probability μ define the leading coefficients h(μ),h_iid(μ) as in 78–80. Define **uniform polynomial power anticoncentration** to mean fixed constants C_*,α_*>0 with

    μ{|F(x)|≤t} ≤ C_* t^α_*  for all 0<t≤1
    and every F(x)=a|x|²−2b·x+c, a≥0, a²+|b|²=1, c∈R.     (S)

This includes normalized planes a=0 and normalized actual balls a>0, with no restriction on c or physical centers/radii. Let B assert existence of a single compact probability satisfying (S) with h(μ)>0. Let C assert existence of such a probability with positive h_iid with positive probability on its iid sequence.

Then

    A implies B and, for the same law, h_iid>0 almost surely;
    B implies A; and C implies A.                          (1)

The constructed forward law also satisfies a uniform positive-exponent **ambient Frostman** bound for all Euclidean centers/radii, so has no zero-lower-local-dimension mass. Its leading coefficients are positive, not asserted maximal or prescribed. The proof does not give A or its negation unconditionally.

## 2. Auxiliary short data→short strict true ball witnesses (fixed-dimensional LP)

For any finite rational stock of bounded coordinate bit O(log n), choose one ordinary open-ball witness for each nonempty trace to be used. Its power may be written

    f(x)=|x|²−2c_vec·x+t_0.

Originally f<0 on the trace T and f≥0 outside it. Increase t_0 by a sufficiently small positive number, smaller than all original strict inside margins; this makes even outside boundary equalities strictly positive, keeping all signs and positive physical radius on the nonempty trace. Thus a strictly feasible real signed affine-in-parameters system exists.

Use variables (c_1,c_2,c_3,t_0,δ) with constraints

    |x|²−2c_vec·x+t_0 ≤ −δ   (x∈T),
    |x|²−2c_vec·x+t_0 ≥ +δ   (x∉T),
    0≤δ≤1.

Choose one coordinate sign orthant for the first four variables containing an actual strictly feasible witness (zero values may take either sign). This closed rational polyhedron is pointed: after reflecting fixed signs, all five variables are nonnegative, so its recession contains no line. Maximize δ. The objective is bounded above by one and has a feasible positive value; the standard finite-dimensional polyhedral LP theorem gives attainment at a vertex (one may take a vertex of the nonempty optimal face in the pointed orthant). At that vertex five independent active constraints determine the five variables. Clear denominators in each active row separately. Because the original rational coordinates have uniform n^C height, these fixed-size integer rows have n^{O(C)} height; Cramer's rule in dimension five bounds numerator/denominator of every vertex coordinate by n^{O(C)} independently of the particular trace and number of constraints. In particular δ>0 is at least n^{−O(C)}.

The resulting physical squared radius r²=|c_vec|²−t_0 is positive automatically since the trace includes a point with f<0, and has the same polynomial height. This is an elementary fixed-dimensional rational LP fact, not a new general optimization theorem. It shows that A's data-only short-bit hypothesis suffices for all designated true ball traces to have uniformly polynomial-height c_vec,r² and strictly signed **polynomial power gaps**. If main's related bit or normalized margin lemmas are used instead, the conclusion is the same. We use no query count bound other than finiteness (one witness per distinct trace).

## 3. Uniform hard normalization and nested true-ball hierarchy

Assume A (or the more general polynomial-ratio assumption above). For each chosen hard stock of n sites use the witnesses from Section 2 for every threshold-heavy trace. All coordinates, centers and radii are bounded in magnitude by the same fixed n^D. Normalize the entire finite bank, including all whole witness balls, by a homothety of ratio n^{−D'} so large an exponent D' that all sites and whole witness balls now lie strictly in the open origin ball of radius 1/16. This multiplies all actual squared powers by n^{−2D'}, retains signs, and leaves uniform margins n^{−D''} for one fixed exponent. Distinct rational sites have a difference in some coordinate ≥n^{−2C}; thus after normalization all pair distances are at least n^{−D'''} with fixed exponent.

Choose a fixed integer A_h large enough for all hard banks, increasing it to handle any finitely small initial sizes or simply discard them. The closed ball of radius λ_n=n^{−A_h} about each normalized representative lies strictly inside the origin ball of radius 1/8. These child balls have pairwise distance between their **closed sets** at least 4λ_n (e.g. their center gaps ≥16λ_n). Every designated true ball has its intended strict sign throughout every child ball: the perturbation of squared power moving a normalized point a distance λ_n is at most 2|x−center|λ_n+λ_n²=O(λ_n), while the strict gaps are uniformly polynomial as above. Make λ_n≤1/32. These inequalities are simultaneous for the entire finite bank, with the same exponent A_h, not exponents depending on generation.

At any parent center p and parent radius r, transplant this bank by the map x↦p+rx. Every new witness ball is contained in B(p,r/16) and all new child closed balls in B(p,r/8), all strictly inside the parent. Their physical signs are preserved by the common homothety (squared powers multiply by r²). Each new child's relative radius is λ_n. Thus every new witness excludes all other parent components as actual geometric sets whenever parents are separated. Every previously selected witness's strict sign on the entire parent ball is inherited by all child balls. This is the same kind of exact nested sign preservation as 78 but now entirely in the unrestricted 3D ambient space with small whole witness balls, not a curved support construction.

## 4. Five-point benign stages guarantee uniform normalized-sphere slab thinning

Between hard stages use a genuine **five-child** template in the normalized parent ball:

    u_0=0,   u_1=e_1/4,   u_2=−e_1/4,
    u_3=e_2/4,   u_4=e_3/4.

The five evaluations of the polynomial A|u|²−2B·u+C determine all five coefficients: origin gives C; sum and difference of the two u_1,u_2 evaluations give A,B_1; the last two give B_2,B_3. Explicitly if M is the largest absolute evaluation, |C|≤M, |A|≤32M, |B_1|≤2M and |B_2|,|B_3|≤8M, so Λ²=A²+|B|²≤1156 M². Equivalently the five-row physical power evaluation matrix is invertible, so a fixed c_0>0 gives

    max_i |A|u_i|²−2B·u_i+C| ≥ c_0 sqrt(A²+|B|²+C²).

Parent centers will all lie in the closed origin unit ball, with r≤1. For any original normalized F in (S), restriction to the normalized coordinates of that parent gives

    F(p+ru)=A|u|²−2B·u+C,
    A=ar², B=r(b−ap), C=F(p).

With Λ=sqrt(A²+|B|²), bounded |p| and a²+|b|²=1 imply

    1 ≤ C'[A²/r⁴+|B|²/r²] ≤ C' Λ²/r⁴,
    hence Λ≥c_1 r².                              (2)

With |p|≤1 one may explicitly take 1≤3Λ²/r⁴, so Λ≥r²/2. This is uniform even at a limiting halfspace, at an actual sphere whose center approaches the parent, or at arbitrary original offset c. The constant C in the restricted polynomial may be arbitrarily large; it does not affect the derivative.

At least one template representative has |F|≥c_0 Λ. On a fixed tiny normalized child radius λ_b about that u_i, the restricted power varies by ≤C_2 Λ λ_b (derivative 2Au−2B on the bounded parent coordinate domain). Choose a fixed rational λ_b=5^{−A_b}>0 sufficiently small that C_2 λ_b<c_0/2 and so the five child closed balls are contained in the parent and pairwise closed-set gaps ≥4λ_b of its radius, λ_b≤1/32. Then at least one whole actual child has

    |F| ≥ (c_0/2)Λ ≥ c_3 r².

For concrete constants the above template has M≥Λ/34, and on normalized child radius λ_b≤5^{-5} its power variation is ≤3Λλ_b≤Λ/68. Thus that child's actual |F|≥Λ/68≥r²/136; one may take c_4=1/256. The chosen λ_b also satisfies the required closed-set separations. Thus whenever ε≤c_4 r² with one fixed c_4<c_3, the true closed slab |F|≤ε meets at most four of the five children of every benign parent. This is a genuinely uniform statement for **all** normalized physical powers and all parent poses/scales, not just independent random rotations or generic F.

No new requested witnesses are made at a benign stage. All children are real balls inside the parent and preserve all its previously fixed signs. Assign equal conditional mass 1/5 to the children. Hard stages assign equal masses 1/n.

## 5. Schedule, separation, dimension and anticoncentration of the single fixed law

Start with the closed origin unit ball. At each stage all parents have the same radius r_{j−1}, all generation child counts m_j are equal across parents, and their closed balls are pairwise separated by a gap at least 4 r_{j−1}. Let P_j=∏_{i≤j}m_i be the number of generation-j cells and r_j=r_{j−1}λ_j. Both kinds of stage obey the separation and strict inheritance requirements: siblings have the specified closed-set gap; children of distinct parents have distance at least the old parent gap, at least 4 r_j because they are shrunk. This gives the claimed global separation by induction. Nested nonempty compact cells with uniform radius tending to zero identify one compact support and the continuous injective map from infinite child addresses. Uniform independent address digits define the law, all generation-j cells have mass 1/P_j and there are no atoms.

Let B_j count benign stages through j and H_j be the sum of ln n over hard stages through j; thus ln P_j=H_j+B_j ln5. At each next hard stage choose an actually available short-bit hard stock size n so large that ln n≥ln P_current, and n grows unbounded; possible because the successful sizes are infinite. Before inserting that hard stage, perform the minimum number of benign stages to reach

    B_pre ln5 ≥ H_prev + ln n.

This ensures after each hard stage H_j≤B_j ln5, and the inequality is preserved at intervening benign stages. At the hard stage the number P_pre of parents obeys

    ln n ≤ ln P_pre = H_prev+B_pre ln5 ≤ ln n+2H_prev+ln5
              ≤ 3 ln n+ln5.                      (3)

The upper follows by minimal padding, and H_prev≤ln n by the hard-size choice. If the successful sizes have enormous gaps, these merely add more genuine benign stages; (3) still holds. No assumed density of successful sizes is used.

There is one constant A_*≥max(A_h,A_b) with λ_j≥m_j^{−A_*} throughout, and λ_j≤1/32. Also m_j≤P_{j−1} after the initial finite stage: benign m=5 once there are at least five parents; hard m=n≤P_pre by (3). Thus P_j≤P_{j−1}², r_j≥P_j^{−A_*}≥P_{j−1}^{−2A_*}. For any real ambient center z and sufficiently small radius t>0, choose j with r_j≤t<r_{j−1}. The query ball of radius t cannot meet two depth-(j−1) closed cells: its diameter <2r_{j−1}, while distinct cells have distance≥4r_{j−1}. So its support mass is ≤1/P_{j−1}. By the radius inequality,

    μ(B(z,t)) ≤ 1/P_{j−1} ≤ r_j^{1/(2A_*)} ≤ t^{1/(2A_*)}.

For the finitely large radii increase the constant. This proves a uniform positive ambient Frostman exponent for **every center**, not only support points; consequently the lower local dimension at every sampled support point is positive. It is a fixed single law.

More importantly, r_j is the exact product of the contractions, so

    −ln r_j=A_h H_j + A_b B_j ln5
                ≤ (A_h+A_b) B_j ln5.             (4)

Fix any normalized physical power F and 0<ε<c_4 small. Take j with r_j<sqrt(ε/c_4)≤r_{j−1}. All benign levels through j have parent radius at least r_{j−1}, hence ε≤c_4 r_parent²; the guarantee of Section 4 applies at **every** such benign level, including level j if benign. No loss from the final critical-radius crossing is needed, since it is the parent radius that controls exclusion. At each such level, of the address components whose parent ball meets the slab, at most four fifths of their equal conditional child mass can still belong to child balls intersecting the slab. Hard levels can never increase that surviving mass. Thus the union of generation-j cells meeting the actual slab has mass at most (4/5)^{B_j}, and the slab event itself is a subset of that union. By (4) and r_j<sqrt(ε/c_4),

    B_j ≥ ln(c_4/ε)/[2(A_h+A_b) ln5],

up to a harmless initial constant. Consequently uniformly in **every** normalized a,b and arbitrary c,

    μ{|F|≤ε} ≤ (4/5)^{B_j} ≤ C_* ε^α_*,
    α_* = ln(5/4)/[2(A_h+A_b) ln5] >0.

For larger ε absorb constants using μ≤1. This proves (S), stronger than the joint Frostman property. The measure is one fixed law and no random perturbation of witness balls/data is invoked. The hard branching table and benign metric dispersion coexist because benign stages consume logarithmic scale but still leave a positive hard log-ratio by (3).

## 6. Actual support and iid lower: A implies B and C

At any chosen hard stage with n sites and local R_loc=n/k_n, there are P_pre separated parent components. Every saved local true ball is isolated to one parent, and its trace on the whole final support is exactly the union of its local child slots by strict inheritance. Each slot has μ-mass 1/(P_pre n), so every saved k_n-heavy local ball has μ-mass≥1/(P_pre R_loc).

For every finite set of actual support points hitting these balls, project each selected point in the parent component to its child slot; exact strict trace preservation means these slots are a strong net on the original finite stock. No other parent points can hit it. Consequently at R_glob=P_pre R_loc,

    H(μ,R_glob) ≥ P_pre τ_{k_n}(P_n)
                ≥ c R_glob ln R_loc.

By (3) and ln R_loc≥γ ln n the ratio ln R_loc/ln R_glob is ≥γ/(3+γ)−o(1), and R_glob grows unbounded over the hard stages. Thus h(μ)>0. We claim no maximal coefficient.

For the iid lower, choose deterministic N_j so large at each hard stage's finite number P_pre n of cells that all actual iid component counts are ≥(1−η_j)N_j/(P_pre n) with failure probability≤2^{−j} via the genuine binomial Chernoff union bound; take η_j↓0 and η_j N_j/R_glob→∞. Choose increasing N_j and k'_j=floor((1−η_j)N_j/R_glob). Borel–Cantelli gives these counts eventually on one iid sequence. Every saved actual ball then has ≥k'_j labels and each selected actual label belongs to its precise child component, so the same local finite net lower holds. The normalized empirical ratio N_j/k'_j=(1+o(1))R_glob. The iid coefficient is hence positive almost surely on the law just proved to satisfy (S) and positive ambient lower local dimension. This refutes the universal dimensional-hard-mass conjecture and the uniform slab-anticoncentration conjecture **if A is true**; this is not an unconditional refutation.

## 7. B implies A: From a fixed uniformly anticoncentrated hard law to a critical polynomial-bit stock

Assume compact law μ satisfies (S) and h(μ)>0. Choose R→∞ along a sequence with H(μ,R)≥c R ln R. Write every original μ-heavy actual open ball as a normalized power F with a>0. Choose ε_R=R^{−D} with D so large that C_*(2ε_R)^α_*≤1/(4R). For every such ball, its true inner ball F<−2ε_R has μ-mass at least 3/(4R) by (S); nonempty measure implies a genuine positive radius. This handles boundary losses uniformly over every original center and radius.

Draw m=ceil(K R ln R) actual iid sample points for large fixed K. With probability tending to one every actual ball of μ-mass≥3/(4R) contains at least m/(2R) sample labels. For explicit constants this is the usual constant-relative VC approximation: if one such range had original count below m/(2R), an independent size-m ghost sample has at least 5m/(8R) labels in it with conditional probability≥1/2 by Chernoff. On pooling these samples, a violating trace has total size v≥5m/(8R) and demands at most fraction 4/9 original labels among its marks. A uniformly random size-m split of the pooled labels has probability≤e^{−c_5 v} for this imbalance by hypergeometric Chernoff. Union over O(m^4) pooled true ball traces, or any fixed polynomial VC shatter exponent, and choose K large. The failure probability is O(m^4)e^{−c_6 m/R}→0. Thus this is an actual sample of the critical size, not an arbitrary large finite approximation.

Quantize every sample coordinate to the nearest dyadic grid of spacing R^{−D'}/2<h_R≤R^{−D'}, where D'>D+2 and D'α_*>4. The law is compact, so these rational labels have coordinate bit O(ln R)=O(ln m). The normalized powers have a uniform bounded Lipschitz constant on a compact neighborhood of the support, since a²+|b|²=1 and the offset c disappears on subtraction. Hence |F(q)−F(x)|≤ε_R/2 under this quantization for all such F, eventually. The grid labels are distinct with probability tending to one: (S) includes planes, so the chance that any pair of original sample x-coordinates have difference ≤h_R is at most C' m² h_R^{α_*}=o(1) (same coordinate roundings imply such a difference). Here x-coordinate means the first actual Cartesian coordinate. Choose a sample with this and the relative approximation property.

For each original μ-heavy B, its **true quantized inner ball** F<−ε_R now contains the quantizations of all original labels with F<−2ε_R, hence at least m/(2R) labels. Conversely any quantized label q in F<−ε_R has original label x with F(x)<−ε_R/2<0. A k-net on the quantized distinct stock at k=floor(m/(2R))=Θ(ln m) must hit every such true inner ball; projecting those selected labels back to their actual unquantized sample points yields a support-point net for **all** original μ-heavy balls. Therefore

    τ_k(P_quantized) ≥ H(μ,R) ≥ c R ln R = Ω(m).

This is exactly A at an unbounded sequence of critical finite rational stocks. It is a simultaneous actual sign-preservation/inward containment argument, not an assumption that arbitrary boundary equality survives quantization. The optional polynomial-height query parameters then follow by Section 2 for these true nonempty traces.

## 8. C implies A: also if only the fixed-law iid leading coefficient is known positive

This separate step avoids assuming that iid positive hardness is already a measure lower bound. On an iid sample path with positive h_iid and satisfying all the standard almost-sure concentration/spacing events below, choose an unbounded hard sequence of N,k,R=N/k with τ_k(P_N)≥c R ln R. Such a path exists by the positive-probability hypothesis and the probability-one events. Necessarily k≥c ln R because τ_k≤N. We will choose a substock of size Θ(R ln R) and retain a constant fraction of each original k-heavy trace after a genuine inward ball perturbation and grid quantization. Fix a small exponent β=1/32 for the two regimes.

### Case I: R≥N^β

Then k≥cβ ln N and log N≤β^{-1}log R. Let ε=N^{−D} with Dα_*>3. The class of normalized slabs |F|≤ε has a fixed polynomial shatter bound (intersection of two halfplanes after the paraboloid lift). By the many-ghost small-set lemma already proved in the analytic chart work, for every fixed κ>0 almost surely eventually no such slab of μ-mass o(ln N/N) contains ≥κ ln N actual labels. More explicitly use that lemma at threshold κ ln N and its fixed sufficiently small relative mass constant; (S) gives the required mass bound simultaneously over all powers. Taking κ<cβ/4 along countable choices ensures every original k-heavy ball loses fewer than k/4 labels when requiring F<−2ε, uniformly over the hard sequence. Uniform plane anticoncentration also gives eventually all first-N chosen Cartesian coordinate pair spacings ≥N^{−D_1} for fixed D_1α_*>4, by union bound and Borel–Cantelli.

Quantize the entire N-stock on a dyadic grid of spacing ≤N^{−D_2} with D_2>D,D_1+2, so normalized power error≤ε/2 and all quantized coordinates are distinct. Thus bits O(logN)=O(logR). Every original k-heavy ball has a genuine inner quantized ball F<−ε with at least 3k/4 labels; every label that hits it maps back to an inside original label. If N≤K R ln R (fixed sufficiently large K), keep all these quantized labels and threshold floor(k/2). The original lower ensures N≥c R ln R, so the result is already critical size and threshold.

Otherwise independently retain each quantized label with probability K R ln R/N. The expected stock size is K R ln R; Chernoff gives a realization of size between half and twice this value with high probability. Each of the relevant true inner ball traces of at least 3k/4 labels has expected retained count ≥(3K/4) ln R. There are at most polynomially many such actual traces on N points by VC, bounded by O(N^4)≤O(R^{4/β}). Chernoff and union bound with fixed K sufficiently large ensure with high probability **all** these true traces retain at least floor(K ln R/4) labels. Choose a realization with both properties. It is a distinct actual substock with bit O(logR) at critical size/threshold, and any of its nets maps to a net for all original k-heavy balls. Hence its strong-net lower is Ω(R ln R), i.e. Ω(its stock size), proving A in this case.

### Case II: R<N^β

Use ε_R=R^{−D} with Dα_*>4 and a sufficiently finer dyadic grid h_R with h_R^{α_*}≤R^{-9}. Uniform VC empirical deviation from μ on the true slab class and all Cartesian coordinate intervals is O(√(ln N/N)) almost surely eventually (these are fixed bounded-VC families). Since N>R^{32} here, this error is O(R^{−16}√ln R) as R grows (the function sqrt(ln N/N) decreases for N large). By (S), every true normalized ε_R-thick slab on the **original finite stock empirical law** has mass fraction o(1/R), and every Cartesian interval of length O(h_R) has empirical mass at most O(R^{−9})+o(R^{−9}). Thus every original k-heavy ball retains at least 3k/4 original labels in F<−2ε_R, and the empirical one-coordinate local mass control holds uniformly at the quantization scale.

Draw m=ceil(K R ln R) labels **with replacement** from the original finite stock. The relative VC argument of Section 7, applied to this empirical probability, gives with high probability at least m/(2R) chosen labels in every one of the true inner balls having at least 3k/4 original labels. Independently of that event by a union bound, the probability any pair of chosen labels has first Cartesian coordinate gap≤h_R is O(m² R^{−9})=o(1), using the uniform empirical local mass bound. This also excludes repeated labels from the sampling-with-replacement step. Select a realization satisfying both. Quantize these distinct actual labels to the h_R grid; they remain distinct, bit O(logR) and normalized power error≤ε_R/2. Each original heavy ball has true quantized inner ball F<−ε_R with ≥m/(2R) labels, and any of its hits maps back to an original inside label. A strong net at k'=floor(m/(2R)) therefore costs at least the original τ_k(P_N)≥cR lnR=Ω(m). Again this is A at critical size and O(log m) coordinate bit. No conditioning assumption on a rare hard event is needed: we worked on a path where the uniform law-to-empirical concentration properties hold independently of which hard thresholds are subsequently selected.

One of the two regimes occurs infinitely often along the hard sequence (or both), which completes C⇒A and hence (1).

## Scope and consequence for the revised conjectures

All implications refer to true ordinary spatial balls and labeled strong nets. The forward law has strictly positive, not necessarily optimal, leading coefficients; the inverse recovers a critical Θ(ln n) finite lower with positive constant, not the sharp maximal coefficient. No current proof of A is implied. Nevertheless this equivalence ties the remaining uniformly-anticoncentrated fixed-law conjecture directly to the free C2 polynomial-precision issue, rather than treating it as a vague intuition about curvature. A counterexample to the proposed universal slab-anticoncentration zero principle can in fact be converted to a short-bit finite lower (even if only iid persistent hardness was observed); conversely short-bit hard stocks can be recursively regularized by truly physical unisolvent benign stages into a fixed law with uniform polynomial slab bounds. The separated-chart dimension-budget theorem 80 is consistent with this: no such positive-coefficient law can remain within those analytic separated carriers under the forward uniform anticoncentration/Frostman conditions.

## Independent physical/template and schedule control

check.js generates exact rational normalized sphere/plane power coefficients, arbitrary actual parent centers and four widely separated parent radii, compares all five template evaluations to the exact restricted actual power, verifies the norm and unisolvent inequalities, and directly evaluates true normalized powers inside the selected excluded child. It includes offsets centered at a parent, actual planes and nonzero-a powers. A separate exact integer exponent schedule uses sparse synthetic size exponents for benign/hard branching, verifies the logarithmic budget and final critical-radius crossing coverage; these synthetic sizes are not asserted to be real hard stocks. Finally actual rational normalized powers and dyadic-grid label quantizations verify the strict inner and projection sign directions. These controls certify the new physical and arithmetic mechanisms but do not establish the conditional input A or replace the probability proofs. Exact replay: {"assertions":327613,"normalizedPowers":135,"parentRestrictedTests":2160,"templateEvaluations":54000,"actualSelectedChildPointExclusions":97200,"planePowers":4,"spherePowers":131,"offsetCentered":2716,"slabCrossingTests":21074,"benignLevels":7788,"hardLevels":4,"hardRatioChecks":4,"quantizationInner":2310,"quantizationProjection":4620,"quantizationPowerChecks":9240}.
