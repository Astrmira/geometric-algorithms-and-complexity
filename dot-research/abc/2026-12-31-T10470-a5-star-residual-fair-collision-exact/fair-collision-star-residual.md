# Star mixtures dominate tree transports; sharp residual (n−1)×n law and T=4

This theorem concerns a special residual transportation problem. It is independent of A5 actual geometry and is not the false general fair collision Conjecture C. See fair-collision-counterexample.md. For n≥3 assume n−1 rows of sum 1 and n fixed column margins m_i=1−t_i with t_i>0, Σt_i=1. Thus 0<m_i<1. Define

    D_i = Σ_{j<k, j,k≠i} t_j t_k,   L_i=2D_i>0.

## 1. Exact fixed-margin fair value, a structural reduction

Every vertex of the transportation polytope has acyclic support, by alternating perturbation on any positive cycle. Its support is connected: a proper nonempty component containing column set S would require an integer number of rows equal to Σ_{i∈S} m_i=|S|−Σ_{i∈S} t_i, strictly between |S|−1 and |S|. All rows and columns have positive sums. Each row has degree at least two (no column can take a whole row). A connected acyclic graph on 2n−1 vertices has 2n−2 edges, so every row has degree exactly two. Contracting the row vertices gives a genuine labelled tree on the n columns. For an edge incident to i, let B be the component away from i after its removal. The corresponding row contributes mass t(B)=Σ_{j∈B} t_j to column i: the opposite component contains |B|−1 complete internal rows, and its total column mass is |B|−t(B). This also establishes the converse: every tree gives a feasible residual table whose two positive entries on each edge row sum to 1, whose column-i masses sum to 1−t_i, and whose energy is

    e_i(tree) = Σ_{B incident branch at i} t(B)^2
              = m_i² − 2 H_i(tree),
    H_i(tree)=Σ_{B<C} t(B)t(C).

For the star centered at i, H_i=D_i; every other coordinate is a leaf with H=0.

**Claim:** every tree satisfies Σ_i H_i(tree)/D_i≥1. If it is not a star, choose adjacent internal vertices u,v (the connected subtree of internal vertices has ≥2 vertices). On removing uv, masses of sides are A=a+R and B=b+S, where a=t_u,b=t_v and R,S>0 are total branch masses excluding uv at u,v respectively. Let X,Y be pairwise products of these branches at u,v, so 0≤X≤R²/2, 0≤Y≤S²/2. Then H_u=X+BR and H_v=Y+AS. Moving every branch of v other than the edge vu to u, making v a leaf, preserves the tree, branch masses of every other vertex, and the original margins (each new edge uses the just-proved tree-to-table rule). Change of weighted loss is

    Δ₁=(Y+bS)/D_u − (Y+AS)/D_v.

The reverse operation, making u a leaf by moving its branches to v, changes it by

    Δ₂=(X+aR)/D_v − (X+BR)/D_u.

Their positive rescaling gives the exact identity

    (D_u D_v/S)Δ₁ + (D_u D_v/R)Δ₂
    = (D_u−D_v)(X/R−Y/S) − R D_u − S D_v < 0.

Indeed if D_u≥D_v the first term ≤(D_u−D_v)R/2, while if D_v≥D_u it is bounded by (D_v−D_u)S/2. Therefore one of the two moves strictly lowers the weighted loss, and reduces number of internal vertices by 1. Induction to a star, whose weighted loss equals 1, proves the claim.

Let Q=Σ_i H_i/D_i≥1 for a tree. The mixture of stars with probabilities p_i=(H_i/D_i)/Q has expected energy m_i²−2p_i D_i≥m_i²−2H_i, coordinatewise. Thus every vertex is dominated by a star mixture. For any feasible table, coordinatewise convexity of the squares and vertex decomposition gives such a dominating star mixture. Equivalently, the weighted sum Σ e_i/L_i is bounded by Σ m_i²/L_i−1 for every table, and by coordinatewise column caps. Both inequalities continue under arbitrary probability mixtures.

An energy level e is achievable by a star mixture iff e≤min_i m_i² and Σ_i (m_i²−e)/L_i≥1: choose nonnegative probabilities of total one each bounded by the corresponding capacity (m_i²−e)/L_i. These are exactly the upper constraints already proved. Consequently the exact maximal fair value at these fixed margins is

    min { min_i m_i², [Σ_i m_i²/L_i−1]/[Σ_i 1/L_i] }.

This proof does not assume equal margins. It is a complete fixed-margin formula.

## 2. Uniform positive-deficit margins maximize the value, all n≥3

Define q=1/n and

    e0=((n−1)^3+n−1)/n³ = 1−3q+4q²−2q³.

Uniform deficits t_i=q achieve e0 by mixing the n stars equally; this is also the Euclidean uniform transport energy per column. We prove that no positive-deficit margins can exceed it. If some m_i²≤e0 there is nothing to prove. Otherwise t_i<1−√e0 for all i. It suffices to establish

    J(t)=Σ_i [(1−t_i)²−e0]/L_i ≤1.

For n=3, multiplying the weighted quotient by 2t₁t₂t₃ proves the optimal value before the minimum operation is σ₂+σ₃≤1/3+1/27=e0; see fair-collision-small-T.md.

For n≥5, let D=Σt_i², U=q(1−q), A=e0−D, L(x)=1−D−2x+2x², and F(x)=1−(A+x²)/L(x). Here L(t_i)=L_i. Cauchy gives D≥q; the restriction above and e0≥(1−3q/2)² imply max t_i<3q/2 and D≤3q/2. Throughout 0≤x≤max t_i, L(x)>0 and L'<0. Show the strong concavity bound

    F''(x) ≤ −2/L(q).

By exact differentiation,

    F'' = −2/L + 4xL'/L² − 2(A+x²) k/L³,
    k=L'^2−2L=2+2D−12x(1−x).

For n≥6, k≥2−16q+27q²≥1/12 because 0<q≤1/6. For n=5, e0=68/125=.544 and x<.263 (since .737²<.544); thus k≥2.4−12·.263·.737>0. Also A≥1−4.5q+4q²−2q³≥61/250=.244 since that polynomial decreases on [0,1/5]. If x≥q then L(x)≤L(q) and the derivative bound follows directly.

For 0≤x<q, we need only A k≥(L(x)−L(q)) L(x)^2/L(q); this makes the last (negative) term compensate the difference between −2/L(x) and −2/L(q). Put z=x(1−x). Now

    [L(x)−L(q)]/k = 2(U−z)/(2+2D−12z).

It decreases in z, since 12U−(2+2D)<0 (U≤.16 and D≥0). Also L(x)^2 decreases. Hence sufficient is the condition at x=0,

    A ≥ 2U(1−D)^2 / [L(q)(2+2D)].

Writing s=1−D≥.7 and L(q)=s−2U, the function s²/(s−2U) increases on [.7,1] because s>4U. The right side is ≤.32/[.68·2]=4/17<61/250≤A. This proves the derivative bound for the entire interval (note q is within that interval because the t_i average q).

Taylor's upper quadratic bound around q and Σ(t_i−q)=0 give

    J(t) ≤ n F(q) − (Σ(t_i−q)^2)/L(q)
         = [1−3q+2q²]/L(q) − (D−q)/L(q)
         = 1.

This handles all n≥5 uniformly, without computer enumeration.

For n=4, use the following small exact symmetric-polynomial certificate. Set x_i=t_i, S=Σx_i, and L_i=2Σ_{j<k,j,k≠i} x_j x_k; e0=15/32. Clearing all positive denominators, J≤1 is equivalent to the nonnegativity of the homogeneous degree-eight symmetric polynomial

    Q=32∏_i L_i − Σ_i [32(S−x_i)^2−15S²]∏_{j≠i} L_j.

Denote by [a b c d] the AVERAGE monomial over distinct permutations of the exponent vector (a,b,c,d). Expanding Q and collecting these orbit averages gives positive terms

    2496[4310]+2304[4220]+4416[4211]+2880[5210]+960[5111],

and negative terms

    −4416[3320]−6528[3221]−1536[3311]−576[2222].

These exact coefficients are independently expanded by the verifier. Every negative mass is covered as follows (each arrow from a positive orbit to a negative orbit denotes the stated amount of its coefficient):

    [4310]→[3320] 2496; [4220]→[3320] 1920;
    [4211]→[3311] 1536; [4211]→[3221] 2880;
    [5210]→[3221] 2880; [5111]→[3221] 768;
    [4220]→[2222] 384; [5111]→[2222] 192.

For each arrow the positive exponent vector majorizes the negative vector (descending-prefix sums dominate, equal total). Muirhead's inequality gives the corresponding difference of orbit averages nonnegative on nonnegative x_i (it follows by expressing the majorized vector as a convex combination of permutations of the other and applying weighted AM–GM). Hence Q≥0. All positive and negative coefficient masses are exhausted. This completes the all-n positive-deficit result.

## 3. Consequence: original fair transport for T=4, every M≥T

For M=4q₀+a with q₀ integer, if a∈{0,1,2} the column cap equals the uniform value (divisible remainder), as proved in fair-collision-small-T.md. The only extra residue is M=4q₀+3 with uniform value q₀+15/32. Strict improvement forces every column margin >q₀+√(15/32)>q₀+2/3, hence by the sum each <q₀+1. At a transportation vertex the support has ≤M+T−1 positive edges, thus at most 3 nonpure rows. Each column can contain at most q₀ pure rows; so all four have exactly q₀ pure rows and there are exactly three nonpure residual rows. Their column sums m_i−q₀ lie strictly between 0 and 1 and sum 3. Section 2 for n=4 bounds the fair residual by 15/32.

For rigor at mixtures where pure-row labels vary, take the fixed-margin positive weighting 1/L_i from Section 1: every vertex's residual weighted energy ≤Σ_i (m_i−q₀)^2/L_i−1, and the pure part contributes q₀ Σ_i1/L_i independent of labels. Convexity bounds every table by this same weighted sum, and hence also every mixture. The n=4 bound rules out strict improvement. The uniform lower is attainable by symmetrizing the uniform extremal. We have proved full original fair-energy equality for T≤4 and M≥T. At M=8,T=5 it already fails by the explicit counterexample. The all-n residual theorem assumes every residual margin strictly in (0,1); no claim is made for arbitrary margin vectors in the broader M=n−1 model or for all residue classes of larger T.

## 4. Independent exact controls

The verifier independently expands the four-variable polynomial into 107 ordinary monomials, collects all nine orbit coefficients, and checks the exact integer coefficient flows and descending prefix inequalities. In addition it enumerates 54,741 genuine labelled trees by Prüfer sequences across 15 rational deficit stocks (n=3..7), explicitly verifying tree-induced row and column masses and the weighted loss inequality. For every nonstar tree it directly constructs both branch moves and checks that at least one strictly improves. These are separate finite controls, not the analytic proof or evidence that C holds beyond T≤4.