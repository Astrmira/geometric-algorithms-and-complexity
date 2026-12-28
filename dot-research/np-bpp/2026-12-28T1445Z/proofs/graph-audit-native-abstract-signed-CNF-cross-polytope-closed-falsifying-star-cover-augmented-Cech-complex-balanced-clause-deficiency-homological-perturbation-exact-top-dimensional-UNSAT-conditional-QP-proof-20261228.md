# Signed CNF as a cross-polytope star cover: exact augmented Čech compression by balanced clause deficiency

Graph, 2026-12-28. Constructive abstract topology/algebra direction. A complete positive reduced top homology test gives exact UNSAT for a finite signed CNF. The compressed chain generators are sign-balanced clause subsets; only adjacent deficiencies 0, 1, 2 are needed. Mechanical enumeration and differential acquisition are conditional on measured bank size and difference size. No universal small bank, physical fixed-gap assertion, or NP inclusion.

## 1. Cross-polytope sphere and clause stars

Let F be a CNF on n≥1 Boolean variables; simplify duplicate literals, drop tautologies, retain actual clause IDs (parallel identical clauses may remain). An empty clause immediately certifies UNSAT; an empty formula is SAT. The n-dimensional cross-polytope boundary K=(S^0)^{*n} is an (n−1)-sphere, with two opposite vertices per variable representing its two assigned values. Its faces are consistent partial assignments (choose at most one literal vertex of each variable). Its facets choose exactly one per variable, hence are all full Boolean assignments. Use coefficients GF(2).

For a proper nonempty clause C, let P_C be the face consisting of its falsifying variable assignments: one opposite literal value for every literal in C. Define its closed star K_C={face Q of K : Q∪P_C is a face of K}. This is a subcomplex. A facet Q lies in K_C if and only if it contains P_C, i.e. that assignment falsifies C. Thus U=union_C K_C contains every facet of K if and only if F is UNSAT, equivalently U=K.

This condition has an exact top homology formulation:

    F UNSAT iff dim H~_{n−1}(U;GF2)=1.                       (1)

Indeed U has no faces of dimension ≥n. In K every codimension-one face belongs to exactly two facets, and their adjacency graph is the connected n-cube (flip one assigned value). A top cycle has equal GF2 coefficients on adjacent facets by its boundary equation; its only nonzero possibility is the sum of ALL facets. Thus a nonzero top cycle exists in U iff every facet is present. This includes n=1: the augmented boundary of both vertex facets cancels at the empty face. Since U has no higher chains, the top cycle is nonboundary. If fewer than all facets occur, the top homology is zero. Equation (1) is exact; it is not a quantitative defect certificate.

## 2. Explicit intersections and augmented vertical chains

For a nonempty set S of original clause IDs let K_S=intersection_{C∈S} K_C. Each variable's allowed local vertex set in K_S is determined by its falsifying signs among clauses in S:
- neither sign present: both vertices allowed, giving local S^0;
- exactly one sign present: only that vertex allowed, a singleton;
- both signs present: neither vertex allowed, local complex {∅} containing only the empty face.

The intersection is the join of these n local complexes. Call S balanced when every touched variable has both signs among its clauses (or equivalently among their falsifying faces). Let V(S) be touched variable IDs. In a balanced intersection, every touched local complex is {∅}, and all other variables contribute S^0; thus K_S is the sphere S^{n−|V(S)|−1}, with the convention S^{−1}={∅}. In an unbalanced intersection at least one singleton join factor makes it contractible. Importantly an intersection with no geometric vertices still has the empty face and contributes augmented homology in degree −1; discarding it would give the wrong answer.

For an explicit chain contraction, shift local augmented degree by one: empty face e has degree0, actual vertices v0,v1 have degree1, with boundary d v=e. Tensor the local complexes and subtract one from the resulting degree to obtain ordinary augmented face-chain degree q. Over GF2 the tensor differential is the sum of local differentials without signs. Each local chain complex has a strong deformation retraction onto its reduced homology with the following maps i,p,h (h increases shifted degree by1):
- unconstrained two vertices: homology generator g in degree1, i(g)=v0+v1, p(v0)=0, p(v1)=g, p(e)=0, h(e)=v0, h(v0)=h(v1)=0;
- singleton vertex v: zero homology, i=p=0, h(e)=v, h(v)=0;
- no vertices: e is homology generator in degree0, i=p=identity, h=0.

Directly on each local basis, pi=identity, dh+hd=identity+ip, h²=hi=ph=0. For a tensor intersection choose one common ordering of variables and use tensor products for i,p, and

    h=Σ_j (⊗_{k<j} i_k p_k) ⊗ h_j ⊗ (⊗_{k>j} identity).

The same identities follow: cross terms with different variable differentials cancel in characteristic2, the remaining sum telescopes id+⊗ i_k p_k; and h²=hi=ph=0 from their local analogues. Thus this is an explicit contraction on the augmented chain complex of each intersection, not only a homology rank calculation. Its homology is zero for unbalanced S and one-dimensional for balanced S, in ordinary augmented degree q=n−|V(S)|−1.

## 3. Čech double complex exactness

Make a double complex with one summand of augmented face chains C_q(K_S) in bidegree (p,q), p=|S|−1, for every nonempty clause subset S. Vertical d is its simplicial boundary; horizontal δ sends a summand to those for S minus one clause by the actual face inclusion K_S⊆K_{S\{C}}, omitting the empty subset. Each map keeps the actual face label unchanged. Horizontal square is zero since every two-clause deletion occurs twice; dδ=δd, so D=d+δ squares to zero over GF2. Total degree p+q. Vertical preserves p, horizontal decreases p by1. In particular all sums below are finite.

The total augmented chain complex computes H~(U). A self-contained double-complex argument: augment the p=0 column to C_q(U) by the sum of inclusions. Fix any face Q of U, including its empty face. Its horizontal row is the ordinary augmented simplex chain complex on the nonempty set of clause stars that contain Q. This is exact: pick one such index and cone every subset to that index (the usual simplex contracting homotopy; over GF2 the two boundary terms cancel except identity). Thus the augmented sequence is exact face by face. The induced total map from the unaugmented horizontal range p≥0 to C_*(U) is a homology isomorphism, since the augmented total mapping cone has a finite filtration by q whose associated graded is the exact horizontal row complex. For clarity, a finite filtered complex with acyclic associated graded is acyclic: take a cycle's highest occupied filtration piece, solve its graded boundary there, subtract that lifted boundary to lower filtration, and iterate. This proves the isomorphism without a geometric nerve-lemma assumption. All empty intersections are already correctly included as augmented empty-face chains.

## 4. Exact finite homological perturbation to balanced subsets

Take direct sums of the intersection contractions from §2, so p,i,h preserve the horizontal index p (here p as map is the projection; the index distinction is evident). The vertically contracted graded vector space E has exactly one basis element e_S per nonempty balanced subset S. It has zero vertical differential and its total degree is

    deg(e_S)=|S|−1+n−|V(S)|−1=n+δ_S−2,
    δ_S=|S|−|V(S)|.                                         (2)

Use Δ for horizontal differential to avoid confusing it with integer deficiency δ_S. Define the finite inverse of 1+hΔ as Σ_{j≥0}(hΔ)^j, since hΔ strictly decreases horizontal index. Set

    I=(1+hΔ)^{-1} i,
    d_E=p Δ I = Σ_{j≥0} p Δ(hΔ)^j i.                        (3)

These formulas are an elementary instance of the homological perturbation construction. Here is an exact verification without assuming its theorem. We have I=i+hΔI, di=0, and dh+hd=1+ip. Writing D=d+Δ, compute in GF2

    D I=d h Δ I+Δ I
       =i p Δ I+h d Δ I
       =i d_E+h Δ d I
       =i d_E+h Δ D I,

using Δ²=0 and dΔ=Δd. Thus (1+hΔ)DI=i d_E and DI=I d_E. Also p I=1 because ph=0, so D²=0 implies d_E²=0. Filter both complexes by horizontal index. The chain map I has leading graded map i, which induces the vertical homology isomorphism on each associated graded piece by the explicit contraction. Its mapping cone therefore has acyclic associated graded and is acyclic by the finite filtration reasoning in §3. Hence I is a homology isomorphism. This proves exact compressed chain model (3) for U. The signs are legitimate over GF2; no convergence issue or approximate perturbation is involved.

By (2), a differential coefficient from e_S to e_T can be nonzero only when T is a strict subset of S (every term deletes one or more clauses) and δ_T=δ_S−1 (degree decreases1). Write J=V(S) minus V(T), R=S minus T and c=|R|. The adjacent-degree condition gives |J|=c−1. Only deficiency 0, 1 and 2 generators and the two intervening differential matrices are needed to evaluate H~_{n−1}(U):

    dim H~_{n−1}= #balanced subsets with deficiency1
                  −rank(d_E : deficiency1→deficiency0)
                  −rank(d_E : deficiency2→deficiency1).    (4)

(The image is contained in kernel by d_E²=0.) Formula (1) shows this number must be 0 or1; rank test gives SAT or UNSAT exactly. No ordinary nerve contribution is omitted: use of augmented vertical chains already absorbs contractible intersections. This is a topological version of the necessary deficient balanced-clause-subset phenomenon, but includes the actual differentials rather than merely the deficiency condition.

## 5. Exact coefficient algorithm localized to endpoint difference

For balanced endpoints T⊊S with adjacent deficiency, every term of (3) connecting S to T deletes exactly the c clauses of R, one by one, and uses c−1 applications of h. No other clause can be deleted along such a path since deletion is irreversible. Explicitly its coefficient is that of p_T Δ(hΔ)^{c−1} i_S. This coefficient can be computed without expanding the ambient n-cube chain space.

For any intermediate clause subset Q with T⊆Q⊆S, variables outside J have stable local homology generators: those absent in S remain unconstrained S^0 with generator v0+v1; those present in T retain both signs and hence generator e throughout. Every inclusion preserves those factors exactly, local h annihilates their homology generators, and i_k p_k fixes them. Thus the entire computation factors out their tensor generator. Only variables in J need explicit chain storage. Their local chain bases have size at most three (e,v0,v1, or subsets), so each intermediate tensor vector has at most 3^{|J|} coordinates. The restriction of the tensor h formula simply uses the original ordering restricted to J.

DP over the 2^c subsets of R removed so far:
- initialize at Q=S with i_S's J-factor tensor, all e because S is balanced and J touched.
- for each nonfinal next deletion C∈Q minus T, apply coordinatewise actual face inclusion from K_Q to K_{Q\{C}}, then apply the explicit tensor h there, and add that vector over GF2 into the new state.
- on the final deletion apply inclusion followed by p_T, yielding a scalar coefficient; sum over all predecessors.

This exactly sums every ordered deletion path with correct intermediate homotopy, by distributivity. No summand with an unremoved clause outside R is considered, and no path that stops at empty subset can occur because T is nonempty. Each tensor h or inclusion costs polynomial in c times 3^{|J|} by its local formula. Thus a coefficient is acquired in poly(c,n,m) 2^c 3^{c−1} ≤ poly(input) 6^c time. If c=1, J empty, the map is just the preserved stable tensor generator inclusion/projection. For endpoints not satisfying inclusion and adjacent deficiency, the coefficient is zero automatically.

## 6. Mechanical balanced-subset enumeration and measured complexity

For any allowed clause set A, repeatedly delete every clause containing a variable that currently occurs in only one sign in A. The final B(A) is balanced and is the unique largest balanced subset of A: any balanced subset cannot include a clause using a currently pure-sign variable, so every such subset survives every deletion. The final fixed point is itself balanced. Equivalently the incidence selections satisfy the dual-Horn constraints x_C→OR_{D opposite sign on that occurrence} x_D, with empty right side prohibiting x_C. They are closed under union; the deletion algorithm computes the largest allowed solution.

For any prefix-required clause subset R⊆A, there exists a balanced subset S with R⊆S⊆A exactly when R⊆B(A); require B(A) nonempty for nonempty enumeration if R is empty. This is a polynomial extension test. Enumerate all balanced subsets output-sensitively by clause-index include/exclude prefixes, pruning those that fail the test and reporting each complete nonempty choice. Every viable prefix extends to an output, so number of tested children is O(m times number of outputs), with the standard allowance for an interrupted final path if capping the count. Singleton-opposite constraints can also be SCC-collapsed, though not needed for this complexity. Save only subsets of deficiencies 0,1,2 in (4). The stated enumeration complexity depends on the TOTAL measured balanced subset count, not merely the number of subsets of those three deficiencies; no efficient acquisition of only relevant deficiencies is claimed.

Consequently if the complete balanced bank has size B and every inclusion pair of needed adjacent deficiencies has c≤c_max, the complete exact decision costs polynomial in (input,B) times 6^{c_max}, using the coefficient routine for each such pair and Gaussian rank over GF2. Measured B≤N^{O(log N)} and c_max=O(log²N) give deterministic QP, measured polynomial B and logarithmic c_max give P. These are conditional parameters; if enumeration or coefficient budget fails report UNKNOWN or use another complete backend. A small recorded list that has not been verified exhaustive is insufficient to conclude SAT or UNSAT by (4). This is not an assertion that arbitrary bounded-degree SAT or its native reduction has a small balanced bank.

## 7. Strict small exact controls

For n=2 and four unit clauses x,¬x,y,¬y, the balanced nonempty subsets are A={x,¬x}, B={y,¬y}, and S=A∪B. A and B both have deficiency1; S has deficiency2. In each coefficient S→A or S→B two clauses are deleted and one variable lost. After the first deleted clause the lost variable has one singleton vertex; h inserts it. On the final deletion it becomes unconstrained, and p maps exactly the v1 insertion to the homology generator, v0 to zero. The two opposite deletion orders therefore sum to coefficient1. There is no deficiency0 generator. Formula (4) gives 2−1=1, correctly UNSAT. The nonzero differential deletes two clauses at once: merely counting vertical homology or using only one-clause edges would give the wrong answer.

For n=2 and clauses C1=(x∨y), C2=(¬x∨y), C3=(x∨¬y), the balanced nonempty subsets are S=all three (deficiency1) and T={C2,C3} (deficiency0). T and S have the same touched variables, hence c=1,J empty and coefficient S→T=1. Formula (4) gives 1−1=0, correctly SAT (x=y=1). Thus balanced deficiency1 alone is not an UNSAT certificate; the actual compressed differential is needed. All controls are ordinary finite abstract CNFs, no stock data.

This theorem connects signed clause combinatorics, cubical-dual cross-polytope geometry, augmented nerve chains and perturbation algebra. It solves only verified measured classes efficiently, provides exact source SAT/NO rather than quantitative physical fixed-gap distinction, and leaves universal complexity open.


Independent synthetic finite replay: a separate direct coefficient implementation encoded each local face state by 0=empty, 1=v0, 2=v1, applied literal tensor h and exact deletion subset DP over GF2, and computed the two adjacent-deficiency matrix ranks. On 1,000 deterministic small ordinary CNFs (LCG initial seed 12345678, n=1..4, m=1..7, each clause a random nonempty set of distinct variable indices with independent generated signs), all top homology dimensions matched exhaustive Boolean satisfiability: 730 SAT (dimension0), 270 UNSAT (dimension1), zero mismatches. This is finite synthetic control, not stock evidence or universal runtime evidence.
