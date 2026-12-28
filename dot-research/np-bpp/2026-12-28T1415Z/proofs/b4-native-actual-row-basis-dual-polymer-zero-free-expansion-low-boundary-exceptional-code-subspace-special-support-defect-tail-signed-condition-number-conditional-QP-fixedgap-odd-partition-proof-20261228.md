# Conditional actual row-basis dual polymer partition algorithm with sparse exceptional-code support

Continuation of exact row-basis low-boundary acquisition and triangulated-disk method obstruction. Distinct from normal-overlap polymer: polymers are connected subsets of an independent set of actual parity ROW generators, activity by its odd material boundary. Provides a rigorous measured conditional partition decision solver for the native exact YES/fixed legal gap NO promise, with explicit global expansion and (when exceptions exist) signed condition-number hypotheses. Positive dual argument supplies a noncancelling upper-bound NO test without signed conditioning. No generic expansion, no generic small exceptional rank or partition condition number. No new raw.

## 1. Verified generator decomposition and measured conditions

Actual proper square cubic A over GF(2), N divisible3, full homogeneous odd K=ker A, d2=dim K, dual C=rowspan A. Choose fixed independent actual row basis B. The exact code weight polynomial F_C(w)=sum_{c∈C} w^|c| is the actual rowset sum over unique B representation. For actual selected-word odd objective Q3=(3W-N)/2, the previous exact partition identity is

    Z(t)=sum_(h∈K) exp(-t Q3(h))
        = P(t) F_C(-z),
    u=3t/4, z=tanh(u)>0,
    P(t)=2^d2 exp(-tN/4)(cosh u)^N.                     (1)

SIGN -z essential. Positive F_C(z) only bounds absolute value.

Acquire a low-boundary exceptional subspace L⊆C by the previous target-free basis-support diagnostic: enumerate all dual codewords c of material weight<=k, compute unique B subset support, classify those with long witness (choose fixed cap; for raw k<g/2 exact forest gap). Span them, measured rank ell. Choose basis of L from those actual enumerated c, so every l∈L has material support size b=|l|<=k ell. Delete ell pivot coordinates of their preimages in B-index space, keeping residual actual basis rows B' with direct code complement:

    C = L ⊕ {partial S: S⊂B'},  partial S=XOR actual A_r, r∈S.

This is purely a dual generator basis decomposition, not dropping physical equations/words. Residual low-order locality from prior theorem is exact but DOES NOT imply the following required GLOBAL expansion.

Independent explicit hypothesis (E): for some measured fixed rational alpha>0 (can weaken to alpha<=1),

    |partial S| >= alpha |S|
         for EVERY nonempty connected row subset S⊂B'.          (E)

Connectivity taken in actual row adjacency graph (share material). Its degree<=Delta=6, and independent components have disjoint material neighborhoods. Thus (E) implies same lower for arbitrary subsets by additivity, and holds on any induced subset H⊆B'. A proof must supply (E) separately, not infer from short-witness acquisition or high girth alone. The strict topological disk obstruction illustrates nonlocality that can make this fail. Section 6 gives a measured mechanical verification regime and its limitation. No general verifier promised.

For target complexity n^{O(log n)}, assume k=O(log N), k ell=O(log^2 N), alpha fixed, and actual z sufficiently small fixed constant depending on alpha/Delta (specified below). The measured d2/N entropy condition for such t is explicit in §5; do not use universal real nullity as if d2 small. If L trivial no special exceptions and no signed condition number needed. When L nontrivial we can approximate F_C(z) relatively and F_C(-z) to ABSOLUTE error controlled by F_C(z); a signed relative guarantee requires separate measured

    kappa(z)=F_C(z)/F_C(-z) <= exp(O(log^2 N))              (K)

or a successful certified interval at the requested precision. F_C(-z)>0 by (1). This is additional conditioning, NOT generic or automatic from positive-z polymer bounds.

## 2. Ordinary row polymer disk zero-free bound and exact log coefficients

For an induced subset H of B', define

    F_H(w)=sum_(S⊂H) w^|partial S|.

Because independent row generators, F_H(0)=1. Degree<=N. Connected nonempty row subsets Cpoly⊆H form a polymer gas: any selected set splits into its connected components, independent boundaries disjoint; compatible components do not touch or intersect. Activity w^|partial Cpoly|. By (E), absolute activity <=|w|^(alpha |Cpoly|). All statements apply to complex w and signed real w.

Choose fixed radius R0>0 so

    R0^alpha * 2^(Delta+1) <= 1/(16 Delta).

For every H and every vertex v∈H, we prove F_H(w) nonzero on |w|<=R0 and

    |F_H(w)/F_(H\v)(w) -1| <=1/2.                       (2)

Induct on |H|, base empty=1. Exact deletion recurrence split on whether v selected and its unique connected component:

    F_H=F_(H\v)+sum_(Cpoly containing v) w^|partial Cpoly| F_(H\N[Cpoly]),

where N[Cpoly] closed neighborhood in H. By induction ratios for smaller induced sets, remove vertices N[Cpoly]\{v} sequentially from H\v. Each inverse ratio abs<=2 because its forward ratio within 1/2 of1. Thus abs F_(H\N[Cpoly])/F_(H\v)<=2^((Delta+1)|Cpoly|). Number of connected subsets of size s containing fixed v in maxdegree Delta graph <=(4Delta)^(s-1): each such subset has a rooted spanning tree, encode a chosen ordered rooted tree shape (<=4^(s-1), e.g. via depth-first up/down walk) and neighbor choice from <=Delta per child, overcount allowed. With rho=R0^alpha 2^(Delta+1), absolute total recursion correction at most

    sum_(s>=1) (4Delta)^(s-1) rho^s
         =rho/(1-4Delta rho)<=1/(12Delta)<1/2.

This proves (2) and nonzero, elementary disk bound rather than an assumed convergence regime. F_H has real coefficients, F_H(0)=1 and no zero on this real interval, hence F_H(±z)>0 for 0<z<=R0/2. Its analytic log branch at zero is real there. For any polynomial degree<=N with zeros outside R0 and value1 at0, standard factorization into (1-w/zero) terms gives its formal log coefficients magnitude <=N/(j R0^j). Therefore truncating log degree K0 at |w|<=R0/2 gives absolute log tail <=N 2^(-K0) (sum geometric; ignore 1/j). Taking K0>=ceil(log2(16N/eta)) for desired 0<eta<1/2 gives relative eta-scale accuracy by exponentiation. This is a uniform verified disk/remainder, including w=-z; no positive-real-only argument.

**Exact polynomial coefficients for the log in exp(O(K0/alpha)) poly(N) time.** For induced U define formal L_U(w)=log F_U(w) truncated at degree K0. For any subset S⊆H set local contribution

    G_S=sum_(T⊆S) (-1)^(|S|-|T|) L_T.

By Boolean subset Mobius inversion L_H=sum_(S⊆H) G_S. If S disconnected, F_T factors over components of S and L_T additive; mixed finite difference across at least two components cancels, so G_S=0. For degree<=K0 only |S|<=K0/alpha can contribute. To see this rigorously, expand L_T=∑_{j=1}^{K0} (-1)^{j+1}(F_T-1)^j/j formally truncated (nonempty terms degree≥1). Each product term comes from nonempty selected row subsets R_1,...,R_j⊆T. Its degree sum |partial R_i| >= alpha sum |R_i| >= alpha |union R_i| by (E) and boundary additivity over connected components. Mobius sum selects EXACTLY those terms whose union of row supports equals S (sum over all T between union and S of alternating signs =0 unless equal). Thus >K0/alpha support impossible. Enumerate connected S up to that size using rooted bounded-degree search, O(N const^(K0/alpha)); for each compute F_T coefficients through K0 for all T⊆S by enumerating all selected R⊆T and their exact parity boundary (at most 3^|S| combined enumerations). Formal rational log and alternating sum exact. Bit lengths polynomial in N,K0,1/alpha: coefficients of each F_T bounded by 2^|S|, formal products up to K0 and denominators j add at most polynomial bits, and sum over exponentially many *in K0* terms adds logarithm of that count. Thus total arithmetic exp(O(K0/alpha)) poly(N) for fixed Delta, alpha (not N^K0). This is an explicit algorithm, standard finite log Mobius/disk techniques credited. It avoids generic connected dual-codeword counting.

Evaluating these rational log coefficients at rational w and exponentiating with certified intervals obtains the stated relative accuracy for ordinary F_H(±z). The log magnitude itself O(N) by disk root bound (sum geometric), so exp range reduction/Taylor requires polynomial bits in N, log(1/eta). No numerical unverified optimizer.

## 3. Exact special-component expansion for one exceptional coset

For l∈L, b=|supp l|<=k ell, define

    F_l(w)=sum_(S⊂B') w^|l+partial S|, so F_C(w)=sum_(l∈L) F_l(w).

Let P_l be set of residual basis rows incident to any material in supp l, at most 3b actual rows. A connected row polymer Cpoly is SPECIAL if it touches P_l, ordinary otherwise. Even if its parity boundary cancels entirely on supp l, classify by actual incidence touching; this makes separation exact. Distinct polymer boundaries disjoint, so

    |l+partial S| = b + sum_components |partial Cpoly|
                        -2 sum_components |partial Cpoly ∩ supp l|.

For every compatible collection mathcal S of special polymers (each contains at least one seed row of P_l), fix them as the special components of selected rowset. All remaining ordinary components lie in induced H(mathcal S)=B' minus P_l and minus all N[Cpoly] of selected specials. Conversely any selected rowset there yields ordinary components touching neither P_l nor specials, so combined components valid. Thus exact identity for w nonzero

    F_l(w)=w^b sum_(mathcal S special compatible)
       [prod_(Cpoly∈mathcal S) w^(|partial Cpoly|-2|partial Cpoly∩supp l|)]
                        F_(H(mathcal S))(w).                  (3)

Individual special exponent may be negative, but total chosen exponent including b is nonnegative by actual support identity; w≠0 sufficient for algebra. H empty allowed. Empty special collection contributes w^b F_(B'\P_l)(w). All terms NONNEGATIVE for positive real w=z; signed w=-z terms can cancel and are not treated as probabilities.

**Exact tail bound RELATIVE TO THE POSITIVE PARTITION.** For compatible special collection of total row size s, (E) and disjoint boundaries imply its activity-product absolute value at w=±z at most z^(alpha s-2b), since total intersections with supp l<=b. Ordinary F_H(z) <= F_(H_empty)(z) as H subset H_empty=B'\P_l, positive weights. Also |F_H(-z)|<=F_H(z) trivially by coefficient nonnegativity.

Bound number of special collections of total size s: choose canonical smallest seed row per component (distinct because disjoint). Set of q roots chosen among <=3b seeds in <=2^(3b) ways. Sort root IDs, choose ordered positive component sizes summing s in <=2^s ways. For each root use rooted connected count <=(4Delta)^(size-1). Ignore compatibility and canonical-root conditions for bound, so number <=2^(3b)(8Delta)^s. Empty collection at s=0. Thus the omitted absolute contribution to (3) from total size s>T, relative to true POSITIVE F_l(z), is at most

    2^(3b) z^(-2b) sum_(s>T) (8Delta z^alpha)^s,                (4)

because F_l(z)>=z^b F_(H_empty)(z) by empty special. This proves the correct comparator for signed tails; NO relative-to-signed claim.

Impose additionally z<=1/2, 8Delta z^(alpha/2)<=1 and 8Delta z^alpha<=1/2 (fixed small threshold, can reduce R0). Then 2^(3b)<=z^(-3b) and geometric tail in (4) gives

    relative-to-positive tail <= 2 z^( alpha(T+1)/2 -5b ).

Choose T>= (2/alpha)(5b+log2(16/eta)) rounded upward, then tail <=eta/8. Enumerate all compatible special collections total size<=T exactly by the rooted-count construction, verifying true special condition, compatibility, canonical roots to avoid duplicates, with time exp(O(b+T)) poly N. For each ordinary induced H use §2 log approximator with relative error <=eta/8 at both signs. Retained signed term's absolute error <=eta/8 times its corresponding POSITIVE term: since actual ordinary F_H(-z)>0 and <=F_H(z). Sum retained errors bounded by eta/8 F_l(z). Add omitted tail. Thus exact computation with safe rational interval precision yields

    |Fhat_l(z)-F_l(z)| <= eta F_l(z),
    |Fhat_l(-z)-F_l(-z)| <= eta F_l(z),                    (5)

allowing slack for arithmetic evaluation. Sum over all l∈L (2^ell choices) to obtain

    |Fhat_C(z)-F_C(z)| <= eta F_C(z),
    |Fhat_C(-z)-F_C(-z)| <= eta F_C(z).                    (6)

This is a relative approximation to positive polynomial and ABSOLUTE controlled error to signed polynomial. It is not necessarily relative accuracy to F_C(-z). This sign distinction is fundamental.

Total cost given exact rational z is 2^ell exp(O_ alpha(b_max+log N+log(1/eta))) poly N using §§2--3, Delta fixed; b_max<=k ell. Acquisition cost N^{O(k)}. With k=O(logN), k ell=O(log^2 N), log(1/eta)=O(log^2 N), alpha fixed, this is deterministic exp(O(log^2 N))=N^{O(logN)}. If alpha shrinks unpredictably, the constants/exponents change; no such generic regime claimed.

## 4. Signed conditioning, exact rational approximation, and certified outputs

Equation (6) gives certified absolute error for signed F: from positive estimate get true upper U_bound=Fhat_C(z)/(1-eta)>=F_C(z) (or its interval-conservative upper). Then signed value belongs to interval Fhat_C(-z)±eta U_bound. F_C(-z)>0 by (1). If condition number kappa(z)<=exp(O(log^2N)) is separately satisfied, choose eta<=1/(16 kappa_upper) with that measured allowed precision: signed relative error small, sufficient for promise gap separation. No universal bound on kappa, and no assumption that large special sign cancellations are impossible. One can instead run a predeclared precision schedule ending eta=exp(-C log^2N) and accept only when certified interval distinguishes required promise; if not, UNKNOWN. On inputs with actual kappa within corresponding cap, success guaranteed. For L=0 there is no exceptional signed sum: actual F_C(-z)=F_B'(-z) and §2 directly yields relative error at required constant precision, NO condition number premise.

Even without any signed conditioning, positive polynomial approximation gives a rigorous upper on true partition since F_C(-z)<=F_C(z). If certified P(t) F_C(z)<1, logical exact YES impossible (Z>=1 on YES). On promised input this is a legitimate NO decision, but may fail to certify many NOs; don't interpret failure as YES. Signed interval when available distinguishes both promise classes.

About real parameters: t chosen rational as in §5 from actual d2, gap threshold rational, u=3t/4. Compute z=tanh u by certified exp Taylor/range reduction to rational z' with |z'-z|/z<=eta/(100 N). Since t>=2/(delta N), small t regime ensures z has inverse polynomial lower bound, so this requires polynomial bits in log N+log(1/eta); keep z' within the chosen small radius by a factor-two safety margin on actual z. For nonnegative coefficient polynomial of degree<=N, such perturbation changes F_C(z) relatively by O(eta/10), because each monomial ratio in [(1-rho)^N,(1+rho)^N]. Similarly signed absolute difference |F_C(-z')-F_C(-z)| <= sum_c |(z')^|c|-z^|c|| <=O(eta/10)F_C(z) by same monomial bound. Thus compute (6) at rational z' with tightened constant eta and absorb this certified perturbation, including positive U bound. P(t) similarly certified relative via exp(-t/4)^N, cosh(u)^N, and exact 2^d2; t small bounded and N explicit, approximate each base to relative O(eta/N) by Taylor then power. Polynomial bit sizes in N, log(1/eta); P may be exponentially small/large but binary exponent O(N) in this regime. Exponentiate truncated logs with certified interval via range reduction and rational Taylor as §2. Summing many signed terms use rational interval endpoints or sufficiently accurate fixed-point intervals; even exact rational endpoint sum bit growth linear in number of enumerated terms times its individual polynomial precision remains quasipolynomial (number terms is exp(O(log^2N))). No uncertified nonlinear numeric step.

## 5. Fixed-gap entropy application and measured GF(2) rate

On exact YES vs known fixed legal NO gap epsilon N, all odd Q3 on NO >=delta N, delta=epsilon/2 by earlier exact odd legal trimming D<=2Q3 (N divisible3); YES exact odd Q3=0. Choose rational t=(d2+2)/(delta N). Then YES Z(t)>=1, NO Z(t)<=2^d2 exp(-t delta N)<=exp(-2)<1/4. Thus estimate Z via (1),(6), condition number as above for signed if L≠0. A certified interval entirely above 1/2 implies YES under promise, entirely below 1/2 implies NO; otherwise UNKNOWN. With sufficiently accurate relative signed estimate (constant enough) partition classes separated. This is a conditional exact promise DECISION theorem, not an algorithm to produce an actual legal word. Exact odd partition positivity doesn't by itself prove arbitrary allword gap; the fixedgap lower is the promise direction used in entropy argument.

t small (so z within disk/tail radius) requires measured d2/N sufficiently small depending only on epsilon, alpha, Delta. In particular d2=O(N/g) for growing g would ensure, but no universal GF2 nullity bound of that order assumed: prior general O(N/g) pertains real nullity. A measured GF2 rank equality or exact-repeat source might supply it; otherwise this method can fail the temperature condition even if real dimension small. The saturated integer kernel mod2 exact-target chart changes dual generators, so formula (1) requires its own verified complete generator decomposition and cannot simply use raw actual rows. All assumptions explicit.

If only positive z upper bound useful, compute as §§2--3 without condition number, certified P F_C(z) upper. If <1 then no exact YES; on promise NO. No completeness even under measured expansion, because positive weight cancels signs ignored. In no-exception L=0 full basis expansion case, relative signed approximation always within disk and temperature, no extra sign condition. For L≠0, log kappa hypothesis or measured interval necessary for the above QP completeness guarantee.

## 6. Mechanical measured expansion verification and a raw obstacle

(E) is a GLOBAL premise, not implied by low-order acquisition. It is equivalent to |partial S|-alpha|S|>=0 for every S⊆B' by component boundary additivity. In a measured structural subclass it can be verified exactly without supplied proof: if at most u_bad actual material vertices have degree three in the residual actual row-basis incidence B', pick two of their incident basis rows per such material, put in a pin list of <=2u_bad row-subset indicator bits. Enumerate all assignments to these (these are test subsets of row generators, not physical target bits). For remaining row-subset bits, every material boundary parity term depends on <=2 free row bits; at original degree3 at most ONE remains because two fixed. For original degree2 with both remaining, no other fixed contribution (its full residual incidence degree2) so parity cost is |x_r-x_s| (submodular undirected cut cost). If one fixed it becomes a unary function, possibly flipped; degree1 unary, degree0 constant. Original degree3 now unary or constant, regardless parity of fixed bits. Thus objective |partial S|-alpha|S| under each test assignment is exactly sum of nonnegative pair cut costs plus arbitrary rational unary/constant terms, solvable by ordinary exact mincut (negative unary repaired by constant shift). Take minimum over 2^(2u_bad) assignments. If any negative witness, expansion fails; if all nonnegative, verified (E). Complexity exponential only measured u_bad. This is a correct conditional exact verifier, not a claim low u_bad or easy expansion generally.

In the relevant raw small d2+ell regime this particular verifier often has a rigorous count obstacle: B' has N-d2-ell rows and total residual incidences 3|B'|. Each of N materials contributes <=2 unless in the bad degree3 group. Hence

    u_bad >=3|B'|-2N = N-3(d2+ell).

So for d2+ell=o(N), this verifier's guessed row scope need not (indeed cannot have small bad count) be polylog; no generic small premise. Some other independently verified global expansion theorem/certificate may apply, but do not infer it from local forest degree gap or low-order exceptional acquisition. The prior triangulated-disk example also shows ell can be linear even after aliases grouped. These are honest method limitations, not proofs the underlying exact instances hard.

No raw stock run. Elementary polymer deletion induction and connected Möbius log evaluation credited; new scope is actual sparse independent row generator basis with exact low-boundary exception complement, explicit seed-touching special-tail treatment and signed-condition-number safeguard. Conditional deterministic N^{O(logN)} decision only under measured expansion, temperature, sparse-exception dimension/support and signed conditioning (unless L=0). No universal NP/QP/BPP claim.
