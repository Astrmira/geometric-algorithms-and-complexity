# The historical unequal-margin fair counterexample is incompatible with isotropic old transport

We study the fixed three-type margin pattern that refuted the historical fair collision Conjecture C: M/T=μ=8/5, types A,B,C with proportions π=(2/5,1/5,2/5) and normalized per-column margins m=(31/20,32/20,33/20). (Types B,C here mean the middle and upper margins, respectively.) Uniform-margin collision energy is e_uni=162/125. The old unconstrained fair mixture achieves e=16073/12400>e_uni; however requiring actual old-score overlap to support isotropic contrast yields the strict upper

    e≤e*=45841/35520 = 1.29056869369... < e_uni.

We prove this with a finite integer price certificate extending rigorously to all arbitrary real fragments; no pure-row assumption is used for the upper. The result concerns these fixed margin types and the required isotropic cross moments, not the general geometric conjectures A and B. It also gives an actual geometric obstruction for the broader collinear high-free subfamily below.

## 1. Exact row/column price inequalities for one lowest-margin type

In an arbitrary row-one normalized transport matrix multiply entries by 20. A fragment x belonging to any column of type A lies in [0,20]. Set W(0)=0 and give W at integers 1..20 the values

    −2673, −3366, −6039, −6732, −9405,
    −10098, −12771, −13464, −16137, 0,
     16137, 13464, 12771, 10098, 9405,
      6732, 6039, 3366, 2673, 0.

Interpolate W linearly between integers. The two needed inequalities are:

- For an arbitrary finite list of type A fragments in a row, s=Σ x_j≤20,

      Σ W(x_j) ≤ 163 s(20−s).

- For all fragments in any type A column, Σ x_j=31 and each x_j≤20,

      990 Σ x_j² − Σ W(x_j) ≤ 499653.

The integer certificates use elementary recurrence over unrestricted partition lengths. Put R(0)=0 and R(s)=max_{1≤x≤s}(W(x)+R(s−x)) for integer 1≤s≤20. It yields R(s)=W(s) throughout, and R(s)≤163s(20−s) (equality at s=0,11,20). Put D(0)=0 and D(s)=max_{1≤x≤min(20,s)}(990x²−W(x)+D(s−x)), 1≤s≤31. It yields D(31)=499653 (e.g. partition 20+9+1+1 or 20+11). These small exact recurrences certify all positive integer fragments, with any number of zero fragments immaterial.

To extend to real fragments, fix any finite number of fragments and intersect each product of interpolation unit intervals [k_j,k_j+1] with the row inequality Σx≤20 or the column equality Σx=31, respectively. Every vertex of each cell is integral: if sum is inactive all coordinates lie at interval endpoints; if active then at most one coordinate fails to be at an endpoint (otherwise move one up and one down, staying feasible), and the integral total and other integral coordinates force that last one integral too. In the row cell, 163s(20−s)−ΣW is concave (quadratic concave in a linear sum minus affine function), so its minimum occurs at a vertex. In the column cell, 990Σx²−ΣW is convex so its maximum occurs at a vertex. The integer inequalities therefore hold throughout all cells, for any number of fragments, including zeros and arbitrary real coordinates. There is no discretization approximation.

## 2. Aggregate certificate for isotropic transport

Consider any mixture of actual row-one M×T tables with the stated fixed margins. Define G=E[UᵀU] (the expected normalized score Gram). The asymptotic isotropic moment condition is

    G_ii=e+o(1) on every type A label;
    G_ij ≤ (m_i m_j/μ−e+o(1))/T   (i type A, j not type A),

with uniform errors, or with the corresponding aggregate limits only. We do not need individual diagonal conditions for the other types. Summing the column inequality over type A columns, then the row inequality over all rows, and dividing by 65200=163·20², gives the exact inequality for any table or mixture

    (990/163) Σ_{i∈A} G_ii
       ≤ |A|·499653/65200 + Σ_{i∈A,j∉A} G_ij.

Indeed the row cross term s(20−s)/400 is precisely the product of total normalized A mass and other mass in that row. Divide by T and take the limits. Using π_A=2/5, Σ_b π_b m_b=μ, gives

    (990/163) e
       ≤ 499653/65200 + m_A−π_A m_A²/μ − (1−π_A)e.

Thus e≤45841/35520, strictly less than 162/125 (the exact comparison is in the verifier). This excludes the historical fair counterexample when the off moments needed by an isotropic old contrast are imposed. It is not just a floating LP observation.

## 3. The bound is sharp for the abstract asymptotic isotropic transport model

The independent exact rational pattern stock in the verifier attains e* in the limiting moment sense. It uses one pure row per column plus residual fragments. Column patterns are specified as integer lists summing to 11,12,13, with rational frequencies per total T labels; row patterns list typed integer fragments summing to 20, with rational frequencies per T labels. They satisfy:

- per-type column frequencies π_a and residual row count μ−1;
- for every type and fragment size, column slot count equals row slot count;
- type diagonal squared energy per T is π_a e* including the pure rows;
- type ordered cross overlap totals per T (excluding diagonal, including equal-type pairs) are π_a π_b(m_a m_b/μ−e*).

These are exact rational equalities, directly verified; all weights are nonnegative. To realize the pattern data by actual tables, take sufficiently large T along multiples of all denominators. Materialize each column pattern and row pattern with its prescribed frequency, and join slots of identical type and size by any bijection. A row and column may initially have multiple fragment edges between them; this is easily removed without altering any pattern. Select one duplicate edge in its fixed type-size bucket, then another edge in the same bucket whose row is not adjacent to the first column and whose column is not adjacent to the first row. Each row or column has bounded degree (≤20 or ≤13 for residuals), so only O(1) other bucket edges are forbidden. Every used bucket contains a positive fixed fraction of T edges and is sufficiently large. Swap their row endpoints. This reduces the total multiplicity excess Σ_{ij}(k_{ij}−1)_+ by at least 1 and creates no duplicate on either new pair. Iterate to a simple bipartite support. Thus the given patterns are actual real tables with row sums one and same fixed column margins; no abstract slot collision is substituted for a transportation entry.

Mix over all permutations independently within each type. This is permitted in the abstract mixture formulation; each table still has the same fixed margins. The exact diagonal average is e*. Cross-type averages are exactly (m_a m_b/μ−e*)/T. Within-type off averages equal (m_a²/μ−e*)/T multiplied by T_a/(T_a−1), with T_a=π_aT, hence have the required asymptotic moments uniformly. (This symmetry statement does not claim a physical finite number of old parts of order K² suffices.) The upper and lower therefore give the exact maximum e* for this specified limiting isotropic transport problem, not for merely fair transport.

## 4. Actual geometric consequence: any collinear high-free representation at these margins

Retain the sharp A5 physical unit-sphere association model, fixed h≥1, dominant part size M=K+h, δ=1/(2M−1), a=(M−1)δ, b=Mδ, c old parts. Let T=r+1 be the number of positively heightened smaller labels with exactly the above normalized margin m_i=M s_i/S and type proportions, M/T=8/5, N=K−T zero-height remainder. Permit arbitrary actual old contrasts and any actual free coordinates for the remainder. Assume only that all T high free vectors are collinear. They need NOT share a common norm, and the old centroid need NOT be zero. Then

    liminf c h²/(4Kr) ≥ (8/5)/e* =56832/45841
                      >100/81=(8/5)/e_uni.

Take a bounded-C subsequence where C=c h²/(4Kr) tends to its liminf; otherwise trivial. The mean height inequality gives S≤hδ/(2sqrt b)=O(1/K), thus s_i=O(1/K²) uniformly. Low labels have old scores zero because their nonnegative shifted old-score columns sum to zero. Their free mean has squared norm≤[a−(N−1)δ]/N=(h+T)δ/N, by their actual within dot inequalities. Its dot with every high free vector is ≤−δ−sqrt b s_i<0, by averaging the actual high-low inequalities. This forces all collinear high vectors to lie on one ray, none zero. Write z_i=t_i g, t_i>0, ||g||=1, and v=−g·mean(low)>0. Then

    t_i ≥ (δ+sqrt b s_i)/v,
    v²≤(h+T)δ/N.

In particular all t_i=Ω(√δ). The actual pair inequality Z_ij≤−δ−sqrt b(s_i+s_j)+(cM−1)s_i s_j=O(δ), for distinct highs, implies each t_i=O(√δ) by using another high label. Therefore their actual individual old norm squares are b−O(δ). The normalized score Gram now follows precisely from the physical rows: let Q be the actual nonnegative shifted score tables divided by sqrt b, with every column sum M s_i within each part. Then

    Σ_{ℓ,j} Q_{ℓji} Q_{ℓjk}=W_i·W_k+cM s_i s_k,
    Σ_{ℓ,j} (Σ_i Q_{ℓji}−S)^2=||Σ_i W_i||²=O(1).

The old norm lower and row square sum imply cM S²≥Tb−O(1) (the total old score square sum is at most total row square sum), hence S=Θ(1/K). Normalize Q by S and average over the c actual parts to form G. Let e_K=b/(cS²) and pass to a convergent subsequence e_K→e in (0,∞). The old unit norms give uniformly G_ii=e_K+o(1). More importantly the physical high pair inequality, and t_i t_k≥N δ/(h+T), give

    T G_ik ≤ T M p_i p_k − Tδ(1+N/(h+T))/(cS²)
            = m_i m_k/μ − [T/(h+T)] e_K.

This is precisely the needed asymptotic isotropic off upper. The actual normalized tables may have nonunit row sums, but have exact fixed column margins. They can be made row-one without changing the limiting aggregate moments: in each part shrink rows with positive excess Δ proportionally to row sum one, then fill nonnegative row/column deficits (totals equal M in each part). Sum of removed and added mass is each ΣΔ_+, whose full-bank total is O(K^(5/2)) by squared row-deviation identity after normalization S=Θ(1/K). Shrinking row square or A-vs-other product loses at most 2Δ+Δ² on any overfull row; filling such quantities changes at most twice the added mass (row entries and row sums after completion ≤1). Thus full-bank aggregate changes are O(K^(5/2))+O(K²)=o(cT). Apply the exact Section 2 inequality to the repaired row-one tables and take limits; e≤e*. Finally the true height bound gives limsup cS²≤C/(2μ), so e≥μ/C and C≥μ/e*. 

All statements refer to this specified nonuniform margin pattern and collinear high-free geometry, including nonconstant free lengths and small nonzero old centroid. Other margin patterns, noncollinear free arrangements, distributed spectral kernels, and the unrestricted geometric Conjectures A/B remain open.