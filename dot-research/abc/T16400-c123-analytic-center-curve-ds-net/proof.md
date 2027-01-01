# Strong nets for arbitrary radii with a fixed compact real-analytic center curve: inverse-Ackermann excess
Status: proved ordinary physical 3D ball theorem, one-dimensional fixed center carrier. It is not a linear-net theorem for all analytic curves and not a statement about an open curve with an essential or flat endpoint singularity.

## Theorem
Let c:[a,b]→R³ extend real-analytically to an open interval containing [a,b]. For every finite distinct point stock P of size N and integer 1<=k<=N, put R=N/k. All balls with center in c([a,b]) and arbitrary positive radius, containing at least k stock labels, admit a strong net of size

    O_c(R [1 + ln(2 + alpha(2R²))]),                           (1)

where alpha denotes the ordinary inverse-Ackermann function in the Davenport–Schinzel bound below. Constants may depend on the fixed curve, but not the stock, k, or radii. This is o(R ln ln R) as R→infinity. If the affine span of the curve has dimension<=2 then the known 3D halfspace lift gives O(R) directly. No general equality or lower bound beyond linear claimed.

The method connects finite-dimensional real-analytic Chebyshev systems, the order-three Davenport–Schinzel lower envelope bound, and a sampled conflict-cell repair. The VC net is used only inside missed heavy conflicts. This is a one-dimensional complement to351's full-log local 2D center-surface theorem. A separate C∞ curve construction is not covered by these analyticity hypotheses.

## 1. Analytic curve → finitely many order-three envelope intervals
For p∈P define the complete real-valued function

    f_p(t)=||p||²-2 c(t)·p.

Ball membership is exactly f_p(t)<r²-||c(t)||² (open; closed uses <=). These functions lie in the fixed vector space V=span(1,c_1,c_2,c_3), dimension m<=4. Choose an independent basis v_1,...,v_m, with v_1=1.

For each j<=m the prefix Wronskian W(v_1,...,v_j) is analytic and not identically zero. Here is an elementary reason for the last claim. For independent analytic functions, their germs at any interior point are independent by the identity theorem. Constant linear row elimination of the Taylor coefficients gives a basis of their span with distinct first nonzero Taylor orders. The Wronskian of that basis has nonzero leading coefficient, as the determinant of the falling-factorial polynomials in those orders is the Vandermonde determinant of the distinct orders. Changing basis multiplies the Wronskian by a nonzero constant. This proves the claim without assuming polynomial curves.

Each nonzero analytic Wronskian has finitely many zeros on the compact [a,b] (extension to an open neighborhood matters). Split [a,b] at all these zeros. On every resulting open interval J all prefix Wronskians are nonzero. By the following elementary induction, any nonzero linear combination of the basis has at most m-1 distinct zeros on J. In dimension1 this follows from v_1 nonzero. In dimension j>1, divide a combination by v_1 and differentiate. The derivative basis consists of (v_i/v_1)' for i=2..j. Its prefix Wronskians equal the corresponding original Wronskian of one higher size divided by v_1 raised to that higher size. This is the Wronskian product rule followed by eliminating the first column of the basis beginning with 1. Thus its prefix Wronskians are nonzero; induction bounds its nonzero combinations by j-2 zeros. If the derivative vanishes identically the original quotient is a nonzero constant, otherwise Rolle bounds original zeros by j-1. This is the extended Chebyshev-system property needed here. In particular distinct nonidentical f_p-f_q have at most three zeros on each open J, with no dependence on p,q.

## 2. Finite strictification and perturbation
A finite stock has finitely many ball traces. Choose one actual witness (t,r) for each relevant heavy trace. Make its signs strict by shrinking an open ball by a sufficiently small amount, or expanding a closed ball by a small amount; its selected trace is preserved and radius remains positive. For the finitely many witnesses, choose tiny independent constants delta_p so replacing f_p by F_p=f_p+delta_p preserves all their strict signs under their original witness thresholds. We may simultaneously ensure no pair of these functions is identical, no pair crosses tangentially or meets at any partition endpoint, and no triple equality occurs in [a,b]. Indeed a nonconstant analytic difference derivative has finitely many zeros there; avoid its finitely many critical values when choosing the new additive constant, avoid a constant identity for constant differences, avoid the finitely many endpoint values, and sequentially avoid each existing pair's finitely many intersection values. All are finite forbidden constants. Perturbed differences are still in V and obey the same three-zero bound on each J.

We will hit all selected heavy traces after perturbation, which gives a true strong ball net on the original labels. Auxiliary repairs can cover arbitrary thresholds for the perturbed F_p, whether or not corresponding to a true radius, because the range F_p(t)<T is an affine halfspace of the points (p,||p||²+delta_p) in R⁴. The usual bounded-VC strong net for these labels has size at most C(w/k) ln(2+w/k) for w labels at threshold k<=w. The finite perturbation has not introduced a false geometric lower or changed an original trace.

At each finitely many partition endpoint t, one original stock point of minimum actual distance to c(t) hits every nonempty actual ball centered there; add these points, O_c(1). It remains to handle one open interval J, then unite finitely many nets.

## 3. Actual lower-envelope cells and fixed conflict certificates
On J all functions are defined throughout, and nonzero differences have at most three zeros. The lower envelope of any nonempty sample A⊂P has at most lambda_3(|A|) successive open intervals of single owner, because an alternating sequence of five occurrences of two labels would force four pair intersections. Adjacent owners differ; no tangencies or triple intersections by §2. Here lambda_3(m)=O(m alpha(m)), the standard Hart–Sharir order-three bound. See Pettie, "Sharp Bounds on Davenport–Schinzel Sequences of Every Order", primary https://arxiv.org/abs/1204.1086 , introductory statement/Table for lambda_3. Also trivial lambda_3(m)<=1+3 binom(m,2) from counting crossings.

Describe possible cells by active label a and left/right endpoints, each either a fixed J endpoint or a crossing of a with an adjacent owner label. A fixed cell descriptor D determines its open interval I, an active a, and defining set B(D) of at most three stock labels (a and the neighboring labels; repeated neighboring label counted once). Include only genuine candidate descriptors: the neighboring labels are above a on I, below immediately across the respective non-domain endpoint, and no defining label conflicts within I. The conflict set W(D) consists of all labels p for which F_p(t)<F_a(t) somewhere on I. Strict inequalities at a finite interval endpoint imply one on nearby I by continuity, so using the closure instead gives the same W, except that at a fixed domain endpoint no neighboring witness is needed.

For a sample A, descriptor D occurs as an envelope cell if and only if B(D)⊂A and W(D) disjoint from A. Necessity is immediate. Conversely those conditions make a the unique active owner on I (isolated ties of sampled functions would require a crossing or forbidden tangency), and the defining neighbors force the exact two ends; domain endpoints require nothing further. Genericity forbids ambiguous third labels at a crossing. Thus no arbitrary subdivision or fictitious conflict certificate is counted. For independent probability p sampling, writing b(D)=|B|<=3, w(D)=|W|,

    Pr_p(D occurs)=p^b (1-p)^w.
    Pr_p(D occurs) <= 8 exp(-p w/2) Pr_(p/2)(D occurs).       (2)

The latter follows from (1-p)/(1-p/2)<=exp(-p/2). This is direct Bernoulli double sampling of the fixed descriptors; no independence between cells is needed.

## 4. Repair and expected price
If a selected heavy trace at t∈J misses a nonempty sample A, take an envelope cell whose closure contains t, active a. Its genuine threshold T lies at or below F_a(t); consequently all >=k labels in that trace are strictly below F_a(t) and belong to W(D), even at an interior crossing by strictness and continuity. For every realized cell with w>=k, purchase an ordinary bounded-VC net of size at most C(w/k) ln(2+w/k) in that conflict stock, at threshold k. These repairs hit every missed trace. If the initial sample is empty, instead purchase the global general halfspace VC net in the perturbed stock, cost O(R ln(2+R)).

Take p=m0/N (if m0>=N, select all labels instead). Let m0>=4R. With x=w/k>=1, elementary boundedness of x ln(2+x) exp(-x) gives

    x ln(2+x) exp(-p w/2) <= C exp(-p k/4).

Summing (2), expected total repair price for nonempty sample is bounded by

    C exp(-m0/(4R)) E_(p/2)[number of envelope intervals].

With M the p/2-sample cardinality (mean m0/2), the latter is O(m0 alpha(2m0)). To check the tail rather than silently substituting the expectation inside lambda_3: for M<=2m0 use the monotonic alpha bound lambda_3(M)<=C M alpha(2m0); for M>2m0 use 1+3M² and E[(1+M²)1_(M>2m0)]<=C(1+m0²)exp(-c m0) from the binomial mgf and its first two derivatives at t=ln2. This holds uniformly in N, even when N much larger than m0. Empty-sample expected cost is <=exp(-m0) C R ln(2+R)=O(R).

For sufficiently large R choose

    m0 = C0 R [1+ln(2+alpha(2R²))]

rounded up, with absolute C0>=8, so m0<=R² eventually (small bounded R use a general O(R lnR)=O(R) net). Then alpha(2m0)<=alpha(2R²). The exp(-m0/(4R)) factor cancels the alpha factor. Expected repair price O(m0), expected original sample size m0. There is a realization of total size O(m0), proving (1) on J, with all chosen labels from the stock. Unite the finitely many J nets and endpoint selections; constants depend only on the curve.

All real epsilon thresholds follow by k=ceil(epsilon N), including small k where selecting the stock is cheaper. The result uses complete analytic functions on a compact interval and dimension at most four; it does not transfer to arbitrary smooth curves with infinitely oscillatory affine projections. It is not contingent on any conjecture about whether a cubic envelope actually realizes the full lambda_3 bound (the C7 subquestion).

## 5. Provenance and scope
The DS envelope upper and general VC epsilon-net theorem are established inputs. Configuration double sampling is a direct lower-envelope instance of the Clarkson–Shor / Clarkson–Varadarajan union-complexity sampling approach; see "Epsilon Nets and Union Complexity", https://kam.mff.cuni.cz/~matousek/cla/varadarajan-epsnets.pdf . No priority claim for that method. The geometric point here is the fixed analytic center curve's reduction to finitely many order-three Chebyshev windows, including arbitrary radius and original-label ties, hence a sublog net bound independent of the curve's analytic oscillation count beyond a fixed multiplicative constant. This need not imply a linear bound in the nonplanar case. A separate fixed smooth curve can contain banks of arbitrary dyadic depth, so compact analyticity is a meaningful hypothesis.

## Native controls
The independent script uses actual cubic center curve c(t)=(t,t²,t³) on [0,1] and rational 3D stocks. Exact rational Sturm sequences isolate every pair-score crossing in disjoint dyadic intervals, verify adjacent owner-order swaps, and enumerate all substock samples. It then verifies every descriptor occurrence iff its <=3 defining labels are sampled and its conflicts absent, including exact probability numerators for p=1/2 and p/2=1/4; all native range prefixes are true balls with positive radii chosen strictly between actual squared distances. This checks the certificate and repair containment, not a numerical estimate of the asymptotic net constant. Nongeneric crossing banks are explicitly rejected in this control; perturbation of arbitrary analytic inputs is proved separately above.
