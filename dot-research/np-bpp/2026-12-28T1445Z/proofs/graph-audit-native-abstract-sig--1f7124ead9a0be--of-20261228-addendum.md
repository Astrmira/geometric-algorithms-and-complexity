# Signed rational Čech stress cycles as exact weighted source-clause defect lower certificates

Graph, 2026-12-28. Quantitative addendum to the GF2 cross-polytope augmented Čech compression and its one-sided local cycle certificate. Use oriented rational chains rather than mod2 chains, so a cycle yields a signed function that is a constant on the entire Boolean cube. Exact local charge inequalities then lower-bound the true weighted number of violated original SOURCE clauses. This does not automatically transfer to arbitrary physical words: a separate verified all-word source decoding/loss theorem is needed for a physical fixed-gap lower. No generic large stress certificate or complexity claim.

## 1. Oriented augmented chain version

Use the same cross-polytope boundary K and closed stars K_C of each original proper clause's falsifying face. Order variables once, and order original clause IDs once. Represent each local augmented face complex in shifted degree (empty cell e degree0, literal vertices v0,v1 degree1), differential d(v)=e. The join's shifted chain complex is the ordinary graded tensor product of these; ordinary augmented degree q is its degree minus one. Tensor boundary signs use the sum of preceding shifted degrees. This is exactly the standard simplicial orientation by increasing variable order.

Work over ℚ. For each intersection local component choose the following strong deformation retractions:
- two free vertices: i(g)=v1−v0, p(v1)=g, p(v0)=p(e)=0, h(e)=v0, h(vertices)=0;
- singleton v: zero homology, i=p=0, h(e)=v and h(v)=0;
- only empty cell e: homology generator e, i=p=id, h=0.

These satisfy pi=id, dh+hd=id−ip and h²=hi=ph=0 directly. Use tensor i,p and the homotopy formula of the GF2 theorem with the graded tensor convention: a term applying the degree-one map h_j receives sign (−1)^{sum of shifted face degrees before j}. The same telescoping proof gives dh+hd=id−ip. In detail, d h+h d cross-variable terms cancel by graded anticommutation, and the diagonal terms telescope Σ P_{<j}(id−P_j)I_{>j}=id−⊗P_j. Similarly h²=0 by local annihilation of P and h, or graded cancellation, and h i=p h=0. Thus vertical homology is still precisely one generator per nonempty balanced clause subset S in degree q=n−|V(S)|−1. The tensor generator is e on touched variables and v1−v0 on untouched variables.

For horizontal Čech deletion use the alternating boundary ∂_Č on a sorted list of clause IDs, deleting its index j (starting at zero) with sign (−1)^j. It commutes with vertical d because the deletion inclusions preserve ordered actual faces. Define Δ=(-1)^q ∂_Č on each ordinary augmented face degree q. Thus dΔ+Δd=0 and Δ²=0, and total D=d+Δ squares to zero. The same augmented facewise simplex-resolution proof as in the GF2 note applies over ℚ (ordinary alternating cone contraction), so total D computes augmented chains of the union U in homology. The augmentation π is sum of singleton inclusions, zero on higher horizontal columns, and is a chain map: the two boundary deletions from a two-clause item have opposite signs and cancel under π.

Retraction to the vertical balanced basis E is exact with

    I=(1+hΔ)^{-1} i=Σ_{j≥0}(−hΔ)^j i,
    d_E=p Δ I.

Finite because each Δ deletes one clause. To verify transfer explicitly, use I=i−hΔI and di=0:

    D I=−dhΔI+ΔI=i pΔI+h dΔI
       =i d_E−hΔ dI=i d_E−hΔ DI.

Hence DI=I d_E, and pI=id gives d_E²=0. Filtration by horizontal index shows I is a homology isomorphism by acyclic mapping cone of its associated graded map i, as in the mother proof. Generator total degree is still n+(|S|−|V(S)|)−2, so a top-cycle combination involves only deficiency1 generators and maps its boundary only to proper balanced subsets of deficiency0. The local coefficient acquisition below does not need the entire balanced bank.

## 2. Sphere orientation and local signed functions

The oriented sphere chain is

    Ω=⊗_{v=1}^n (v1−v0),

interpreted in ordinary augmented degree n−1. Its facet at assignment x has coefficient ε(x)=∏_v (1 if x_v=1, else −1). Every top-dimensional cycle of U, embedded in K, is a rational scalar multiple βΩ: the boundary equation on any shared codimension-one face says the two adjacent facet coefficients have opposite signs (the deleted variable has the same position in both facets), and the facet adjacency n-cube is connected. Therefore their coefficients divided by ε are all the same. This includes the augmented n=1 case.

For a balanced deficiency1 subset S, let F_S(x) denote the actual facet coefficient of π I e_S divided by ε(x). Since each term of π I e_S lands in a singleton star K_C with C∈S (deletion never introduces a new clause), we have the exact support property

    F_S(x)=0 whenever every clause in S is true at x.         (1)

Moreover F_S depends only on the assignment to the variables V(S). Indeed all other variables are absent from S and every intermediate subset, so their local tensor factors remain v1−v0 throughout. Local h annihilates them, i p fixes them, and their coefficients factor out and cancel with their factors in ε. Their DEGREE1 may affect graded signs of h or horizontal deletion, which are fixed constants independent of their chosen facet bits and can be included mechanically. Thus F_S is an explicit signed integer local table on at most |S|−1 actual bits.

For any finite selected bank A of verified balanced deficiency1 subsets and rational coefficient vector z whose COMPLETE boundaries cancel, d_E z=0. Then π I z is a top cycle, so

    Σ_{S∈A} z_S F_S(x)=β   for EVERY full Boolean assignment x.    (2)

Here β can be evaluated on any single chosen reference facet by the exact tables. It is not a semantic assumption or sampled equality: it follows from oriented top-chain cycle and connected sphere. Unlike the mod2 certificate, β has a quantitative rational magnitude and signed cancellation.

## 3. Exact local signed coefficient and table acquisition

For each selected S enumerate every nonempty proper balanced T⊂S of deficiency0, since these exhaust its possible boundary targets. For endpoint pair S,T use the subset DP of the GF2 theorem: lost variable set J=V(S) minus V(T) has |J|=|S minus T|−1. All other variable factors remain stable homology generators under every intermediate inclusion and projector, so expand only J. Include the exact graded signs in each transition:
- the horizontal deletion of clause at its current ordered index j has sign (−1)^{q+j}, where q is current augmented face degree (sum of all occupied shifted vertex degrees minus one);
- for each nonfinal deletion, after inclusion apply h with its graded tensor signs and an extra minus from (−hΔ);
- on the final boundary deletion apply p in place of h, without that extra minus.

Accumulate integer coefficient vectors, not mod2 parity. Initial local factor on J is all e. To acquire F_S, use J=V(S), DP all proper deletion subsets until singleton endpoints, apply signed −hΔ at EACH step including the last, extract all local facet coefficients at singleton endpoints and sum them, then divide by the orientation sign on J. Stable free variables outside J contribute their prescribed DEGREE1 to prefix/total sign calculations, not expanded vertex choices. At most 3^{|J|} local tensor basis coordinates per state and 2^{|S|} states are needed. Thus polynomial(input)2^{O(k)} time per coefficient or full local table for |S|≤k, allowing also the local target enumeration. All nonzero entries are integers; a crude bit bound O(k²+k log(k+1)) follows because each transition has at most k·2^k homotopy summands per basis term (each earlier i p has at most two output terms), each subset path has length ≤k with at most k choices per next deletion, and every signed local coefficient is 0 or ±1 before summation. The stable factors need no expansion; their signs are ±1. Hence exact rational LP data below have polynomial bit length in explicit local bank size.

## 4. Weighted original-clause charge LP

Let every original source clause C have nonnegative rational weight w_C (unit for ordinary MaxSAT penalty). Let A be any verified finite bank of balanced deficiency1 subsets, not necessarily the complete bank. Compute its COMPLETE boundary columns and F_S tables as above. Introduce unrestricted rational z_S and nonnegative charge variables u_{S,C} for C∈S. Solve exact rational LP:

    maximize β,
    d_E z=0  (all computed boundary rows),
    β=Σ_S z_S F_S(x_ref),
    z_S F_S(y) ≤ Σ_{C∈S false at y} u_{S,C}
                                    for every local assignment y on V(S),
    Σ_{S∋C} u_{S,C} ≤ w_C          for each original source clause ID C.

All are linear constraints because F_S(y) is a computed integer coefficient. The local inequality directly uses signed z_S F_S: negative contributions need no charge. An optional absolute-value charge would be more conservative, not necessary. A local pattern satisfying all clauses in S has F_S=0 by (1), hence does not require fictitious charge.

Every feasible LP solution proves an exact quantitative pointwise lower:

    β = Σ_S z_S F_S(x)
      ≤ Σ_S Σ_{C∈S false at x} u_{S,C}
      ≤ Σ_{C false at x} w_C                                  (3)

for EVERY full source assignment, by (2), the local inequalities, and original owner charge constraints. Thus β is a rigorous lower bound on the minimum weighted clause failure count. Original same clause IDs shared by several generators are globally constrained by their total charge, avoiding double payment. The LP always has the zero solution; β is bounded above by total weight by (3), and exact rational linear programming gives a finite optimum (even if some z degrees of freedom unbounded). A nonpositive best bound merely gives no positive certificate on the selected bank. Never infer SAT from it.

The construction does not require exhaustive global balanced enumeration for validity: each column's every possible boundary target is a subset of its source S and is enumerated completely, so d_E z=0 is an actual cycle condition. Enumerating all local generators of size≤k and the exact tables gives an m^{O(k)}2^{O(k)} deterministic acquisition; k=O(log N) yields QP on a polynomial-size source bank. Selected smaller banks may be supplied by other exact structural acquisition. No proof every source has a large β, or any particular useful local k. Disjoint certified cores with disjoint clause owners can add their β by summing LP solutions, but that is not a generic high-gap theorem.

If a separate source decoding theorem maps EVERY legal physical word to a source assignment whose weighted failed clauses are at most L times the actual physical defect, with verified L, then (3) transfers to D_physical≥β/L. Without such all-word relation this is ONLY a source lower, regardless of an existing source-YES compiler. No physical fixed-gap result is assumed here.

## 5. Explicit finite quantitative control

Use the eight-clause strict control of the one-sided GF2 addendum, variables a,b,c,d in order and source clauses

    1=(¬b∨¬d), 2=c, 3=(¬a∨¬b), 4=(¬b∨¬c),
    5=(a∨¬d), 6=(d∨b), 7=¬a, 8=(c∨¬b∨a).

Select the two balanced size-four generators A={1,2,4,6}, B={1,5,6,7}. The only possible balanced deficiency0 boundary target for either is T={1,6}. A separate exact signed integer DP replay following §3 gives

    d_E e_A=−e_T,   d_E e_B=−e_T,
    F_A(x)=−1[d=0], F_B(x)=+1[d=1].

The displayed function values were computed across all sixteen assignments, not inferred from the GF2 result. Choose z_A=−1,z_B=+1. Their boundary cancels and (2) has β=1. Exact charge certificate: on d=0, clauses 2,4,6 cannot all be true (c=1 forces b=0 via clause4, contradicting clause6). Assign u_{A,2}=u_{A,4}=u_{A,6}=1, all other A charges zero. On d=1, clauses5 and7 cannot both be true; assign u_{B,5}=u_{B,7}=1, all other B charges zero. The five charged actual original clause IDs are disjoint between the two generators; every global unit weight bound holds. Hence the LP proves true source minimum penalty at least1. The assignment a=b=0,c=d=1 loses exactly clause5 and satisfies the others, so this bound is sharp. This is a strict explicit quantitative constant-sphere certificate from two locally satisfiable generators, not a search for a local unsatisfied assignment. It is not a lower bound against ordinary 2SAT/MaxSAT methods.

The signed DP here is important: a mod2 covering identity alone would not supply rational magnitude β or allow the linear owner charge optimization. No raw inventory accessed. Broader fixed-gap use requires independent physical all-word loss transfer and measured sufficiently large β.
