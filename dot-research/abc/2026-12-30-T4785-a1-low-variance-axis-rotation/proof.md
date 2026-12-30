# A1: exact fixed-dimensional covariance rotation with one low-variance axis

The preceding A1 rank-one theorem solved the case of one high-variance covariance axis for true strict greedy first-divergence comparisons. The opposite spectrum (one LOW-variance axis, all others equally high) admits an equally exact but geometrically different algorithm, without enumerating the exponentially many possible signs of all comparison normals.

## 1. Objective and theorem

Keep the real strict baseline graph/search model and normalized comparison normals a_i, so the first-divergence event is exactly ⋃_i {x:a_i·x>1} off ties and the Gaussian small-noise exponent is 1/(2 max_i a_i^TΣ a_i). Now prescribe spectrum λ_hi repeated d−1 times and λ_lo once, with λ_hi>λ_lo>0. Write
    Σ(e)=λ_hi I−Δ e e^T, Δ=λ_hi−λ_lo, ||e||=1.
The orientation objective to minimize is
    F(e)=max_i [λ_hi||a_i||²−Δ(a_i·e)²].
For any fixed d, rational actual comparison inputs and positive rational spectrum, the exact global minimum and a minimizing orientation can be computed by finite polynomial-bit-time real algebraic calculations: enumerate ≤d independent active comparison normals with signs, use the closest-point projection, and solve constant-degree univariate polynomial equations and finitely many breakpoints. This covers the other natural one-axis anisotropic spectrum, not arbitrary unequal spectra or the exact fixed-noise probability.

## 2. Threshold feasibility without enumerating every sign pattern

For threshold T put c_i=λ_hi||a_i||² and U(T)={i:c_i>T}. For active indices define
    b_i(T)=sqrt((c_i−T)/Δ)>0.
An orientation is feasible iff a unit vector e satisfies all unsigned lower projection inequalities
    |a_i·e|≥b_i(T) for i∈U(T).                       (1)
All other indices are automatically feasible. If U(T) is empty every unit direction works; if there are no comparisons the event is empty.

Otherwise the unit sphere meets (1) iff there is SOME x with 0<||x||≤1 satisfying (1). The backward implication is positive radial scaling to length one, which only increases absolute projections; the forward is immediate. This turns a spherical nonconvex constraint into existence in a union of signed convex polyhedra:
    P_s(T)={x:s_i a_i·x≥b_i(T) for i∈U(T)}, s_i∈{−1,+1}.
We do NOT explicitly enumerate these 2^{|U|} sign systems.

Suppose an orientation is feasible, and choose the signs of its actual active projections. Its signed polyhedron is nonempty, closed and convex. The point p minimizing ||p||² on it exists, is unique, and satisfies ||p||≤1. Because every threshold is positive, p≠0. The projection optimality/KKT condition for a finite halfspace polyhedron says that p is a nonnegative linear combination of the inward normals s_i a_i of its ACTIVE inequalities. This follows by taking the dual of the feasible tangent cone at p, or directly by separation if p did not belong to that conic hull. Conic Carathéodory then represents p by at most d linearly independent active signed normals: take a minimum-size nonnegative representation, and any dependence permits reducing one coefficient to zero without changing the represented vector. Let J be the corresponding nonempty set of k≤d independent unsigned vectors, and A_J the k×d matrix with those rows. Writing S for diagonal k signs, the selected equalities are A_J p=S b_J(T), while p is in the row span of A_J. Thus necessarily
    p=A_J^T (A_J A_J^T)^−1 S b_J(T).                 (2)

These formulas give a direct exact feasibility test. Enumerate every independent nonempty J⊂U(T) of size k≤d and every one of its 2^k sign choices. Evaluate (2) and test ||p||≤1 together with all actual unsigned inequalities (1), including those from indices not in J. If one passes, scale p to unit, giving a valid orientation. The projection argument proves such a candidate must exist whenever the original threshold is feasible. We need not additionally require the conic coefficients of a candidate to be nonnegative: that property was used to prove completeness, while any tested candidate meeting (1) and the radius constraint directly certifies feasibility. Lower-dimensional comparison spans and non-simple active systems are included.

## 3. Finite algebraic candidates for the globally optimal level

The nonempty normalized comparison list gives trivial objective bounds
    T_lo=λ_lo max_i ||a_i||² ≤ T* ≤ T_hi=max_i c_i.
An exact minimizer exists by continuity on the compact sphere. Let T* be its value. Test every breakpoint c_i lying in [T_lo,T_hi], as well as T_lo and T_hi, by §2. If one is optimal, the optimum is recovered there.

If T* is not a breakpoint, its active U(T*) is nonempty, because U being empty implies T*≥T_hi, itself a breakpoint. The minimizing point p of the appropriate signed polyhedron from §2 has norm≤1. If norm<1, scaling it to unit makes all the active lower inequalities STRICT, because every active b_i is positive and all projections have at least that magnitude. For inactive indices c_i<T* (not equal since T* is no breakpoint), so all comparisons have strictly smaller objective. F becomes strictly less than T*, contradiction. Therefore ||p||=1. In particular a formula (2) for some independent J and signs solves
    b_J(T)^T S (A_J A_J^T)^−1 S b_J(T)=1.             (3)

For each independent J, form the product over all 2^k independent sign choices of the left side minus one in (3), as a formal polynomial in the radicals b_j. It is invariant under each radical sign change and therefore polynomial in b_j²=(c_j−T)/Δ, yielding a rational univariate polynomial of degree at most 2^k≤2^d. It is not identically zero: as T→−∞, each radical b_j is real and asymptotic to √(−T/Δ), so every signed projection squared norm grows as a positive constant times −T (the full-row-rank map A_J^T(A_J A_J^T)^−1 is injective). Thus the product grows with strictly positive leading magnitude, including coincident c_j.

Enumerate these polynomial's real roots in the allowed [T_lo,T_hi] and, for each generating J with c_j>T throughout, every sign candidate (2). Check its actual norm and all (1) using exact positive square roots and real algebraic comparison. Keep feasible levels along with the separately tested breakpoints. Their minimum is the global optimum by the preceding argument. Every polynomial has constant degree and coefficient bit length polynomial in the rational inputs for fixed d, so ordinary exact real algebraic root isolation and arithmetic give polynomial bit complexity. There are O_d(n^d) independent-subset/sign branches and O(n) breakpoints; the root candidates use O_d(n^{d+1}) actual feasibility sign tests, the breakpoint routine conservatively O_d(n^{d+2}) such tests. No exponential sign enumeration or general unequal-spectrum optimizer is claimed.

## 4. Useful geometric and exact special cases

When all normalized comparison vectors have equal norm, the λ_hi term is constant and minimizing F reduces to maximizing min_i |a_i·e|. This chooses a unit direction with the greatest distance from the great-sphere hyperplanes normal to the comparison vectors (an absolute-margin rather than the centered convex inradius objective for the opposite one-high-axis spectrum). The projection-subset algorithm above handles unequal norms/margins without replacing them by equal ones.

For coordinate normals a_i=k_i e_i along d independent axes, the exact threshold test specializes to
    Σ_i max{0,(λ_hi−T/k_i²)/Δ} ≤1.
Indeed those are the independent lower bounds on e_i², whose sum is one; surplus can be put on any coordinate. The optimal level is the unique relevant piecewise-linear crossing of the sum at one; on the set I of strictly positive terms one obtains
    T=(|I| λ_hi−Δ)/(Σ_{i∈I} 1/k_i²),
with the neighboring breakpoint values checked if equality occurs. This is an independent exact water-fill control, with possible tight zero coordinate requirements. For an actual source-zero greedy query graph every such rational (or arbitrary rational) nonzero comparison normal arises from the true outgoing physical neighbor p_i=2a_i/||a_i||²; the source at baseline query zero is the strict stop winner.

## 5. Exact controls

The native replay realizes rational normals via actual Euclidean source-zero neighbor stocks. Its independent active-subset projection routine evaluates every unsigned lower-radius feasibility candidate using outward rational intervals for the exact square roots. It certifies either a feasible norm-at-most-one point or excludes every candidate by an upper projection below threshold or lower norm above one. On generic stocks rational bisection gives guaranteed global optimal-level enclosures; on coordinate-axis stocks an independent exact piecewise-linear calculation is checked against these enclosures. The formal sign-product computation is exercised on each active projection basis type, including the exact algebraic roots at several known axis optima. Degenerate active breakpoints and deficient-span stocks are treated within the same actual Euclidean comparison-normal model. These controls validate the geometric enumeration, and do not claim the bisection is full implementation of the analytic exact root-isolation routine.


Default exact native replay: {"asserts":3209518,"banks":32,"axisBanks":20,"rankDeficientBanks":4,"activeBases":799,"projectionCalls":1080,"candidatesChecked":35095,"feasibleCalls":605,"infeasibleCalls":367,"unknownCalls":108,"breakpointChecks":4,"polynomialBranches":32,"polynomialSignProducts":218,"axisPolynomialRoots":20,"actualNormals":135}. The 32 genuine normal banks have 20 independent coordinate-axis optimum calculations (including 4 exact active breakpoints and 4 rank-deficient geometric stocks) and 12 generic actual-normal stocks. All 20 exact axis optima are roots of the corresponding formally sign-multiplied projection-norm polynomial. The 108 uncertain rational-threshold checks trigger additional bisection checks, not a false feasibility conclusion. All 135 normal labels are checked against actual source-zero Euclidean nearest-neighbor comparisons. This separates the rigorous level-enclosure controls from the exact algebraic algorithm proven in the text.
