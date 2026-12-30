# Actual Petrank source witness partition, two exact polymer expansions, and verified zero-free disk fixed-gap algorithm
Frozen 2026-12-27. Cross-domain statistical mechanics/information theory route on the actual source recovered from the RAL/Petrank image. A measured or rigorously certified complex zero-free radius is sufficient; there is no universal radius theorem here. No source target assumed. This is separate from the earlier nonnegative witness resampling certificate (whose existence with unbiased variables is equivalent to SAT).

## 1. Exact actual source partition and fixed-gap entropy separation
Let a proper OR3 source have n active truth roots (remove unused roots) and m physical rows. Each source variable occurs at most a fixed d, particularly the balanced exact5 Feige-type source. Draw actual truth bits independently uniformly, and independently choose one of the three actual literal occurrences in each row with probability 1/3. Define f as the number of physically selected witnesses whose actual literal is false. Let k_r(x) in {0,1,2,3} be number of true literals on row r under actual word x. For real t>=0 the partition is

    Z(t) = E[t^f]
         = 2^(-n) sum_(x in {0,1}^n) product_r [k_r(x)+(3-k_r(x))t]/3.

This is an exact polynomial with nonnegative coefficients, degree <=m, Z(1)=1. At t=0 its nonzero coefficient is exactly the total probability of an actual satisfying truth/witness draw; Z(0)>0 iff the physical source is satisfiable. It is a weighted truth count, not the unweighted number of source solutions. The earlier exact Petrank backfill converts any actual source assignment and best witness choices (f actual unsat rows) into legal W=N/3, D=12 f L on the verified lift image, with no independence assumption on the physical native bits.

For a fixed source gap delta>0, YES has at least one actual satisfying source word and one valid witness per row, so Z(t0)>=2^(-n)3^(-m) for any 0<t0<=1. Gap-NO means EVERY actual word leaves at least delta m source clauses false; every witness choice on those rows is false, so f>=delta m pointwise, and Z(t0)<=t0^(delta m). Since n<=3m, choose integer M with M delta>=7 and rational t0=2^(-M) (constant for fixed delta). Then YES has Z(t0)>2^(-5m) and gap-NO Z(t0)<=2^(-7m). The logarithmic gap exceeds 2m ln 2; an additive approximation to ln Z(t0) of error 1/4 suffices, threshold -6m ln2, for every nonempty physical formula (trivial empty source handled directly). No multiplicative counting of exponentially small probability by Monte Carlo is assumed. The distinction is on the explicit fixed-gap source or its verified image reduction, not arbitrary exact NO versus YES.

## 2. Exact witness inclusion-exclusion polymer model
For each actual occurrence e=(r,j), let E_e be the event its own witness is chosen and its literal false. Let z=t-1, and first allow general independent two-state root probabilities and independent actual one-hot witness probabilities q_e (positive rational). Then

    P(z)=Z(1+z)=E product_e (1+z 1[E_e]).

Expand over subsets of ACTUAL occurrence IDs. A set of events can all occur iff it contains at most one occurrence of each physical clause and, at every root, all selected occurrences have the same literal sign. This follows from one-hot actual witness and single actual root truth. For such a set, its joint probability is exactly the product of its witness q factors and ONE probability of falsifying the chosen sign per involved root, not one probability per occurrence (same-sign events share a root variable).

Define a polymer as a nonempty subset S of the actual occurrences of a SINGLE root, all of the same sign. Proper source means these occurrences are in distinct physical rows. Its monomial weight is

    w_S(z)=p_(that sign false) (product_(e in S) q_e) z^|S|.

Two polymers are compatible iff their roots are distinct AND their sets of touched actual row IDs disjoint. Each feasible occurrence subset corresponds uniquely to such a collection by its actual root partition; the joint probability is exactly product of polymer activities. Thus

    P(z)=sum_(I compatible polymer family) product_(S in I) w_S(z).

This is the ordinary independence polynomial of an explicit incompatibility graph with monomial weights; no lopsided oracle or imaginary independence of same-sign occurrences needed in this identity. All polymers are generated mechanically from physical bounded-occurrence source parser. For maxocc d fixed, <=2^d polymers/root; each actual physical occurrence belongs to <=2^(d-1) polymers and each polymer touches <=d rows of size3. The incompat graph has O(n) vertices and maximum degree bounded solely in d, e.g. 2^d+3d 2^(d-1). At d5 these are absolute constants. Degree of each monomial between 1 and d. P(0)=1, degree <=m. Same identity for the strict uniform law of §1. For general biased laws Z(0)>0 still exact SAT if all variable/witness states positive, but the gap lower must use their actual smallest state probabilities, not the uniform entropy bound; the algorithm below uses uniform for simplicity.

## 3. Second exact expansion: Fourier-even root stars and smaller activity
Under the actual uniform truth and witness law, use spin variable s_v=+1/-1 for root truth, literal sign sigma_e=+1 for positive and -1 for negative, so actual literal truth ell_e=(1+sigma_e s_v)/2. The row factor in Z(t) is exactly

    t+(1-t) k_r/3 = a (1+u sum_(e in r) sigma_e s_v),
    a=(1+t)/2,   u=(1-t)/(3(1+t)).

Expand over all rows; each row contributes either its constant or one of its three actual incidence terms. Uniform independent spin averaging annihilates a term unless every root appears an EVEN number of times. The surviving expectation is one. Thus the exact identity (away from t=-1, then as polynomial by cancellation) is

    Z(t)=a^m H(u),
    H(u)=sum_{F subset of ACTUAL incidences:
                  every row degree<=1, every root degree even}
             u^|F| product_(e in F) sigma_e.

H(0)=1, degree <=m. At t=0, a=1/2,u=1/3; at t0>0, u0 is positive but strictly below 1/3. Each valid F again splits uniquely at actual roots. Now polymer S is a nonempty EVEN subset of a single root's actual incidences (not sign-uniform), monomial weight (product signs) u^|S|. Same incompat graph rule (distinct roots/disjoint actual row IDs); graph degree bounded by d, and minimum monomial degree is TWO. For balanced maxocc5 every polymer size is 2 or 4. This is a holographic/Fourier representation with exact cancellations, unlike model §2 whose weights are nonnegative coefficients times z. Both are exact same physical source partition, not a lift approximation.

Either P(z) at z0=t0-1 or H(u) at u0 may be used for the following analytic algorithm. The smaller Fourier activity needs a zero-free radius just above u0<1/3, rather than nearly one for the witness-polymer variable. It does not automatically imply such a radius; signs and graph interactions matter.

## 4. Exact connected-coefficient computation with bounded physical interaction degree
Let K be either polymer incompat graph from §§2–3, with M_p=O(n) actual polymer vertices and max degree D constant (d fixed). Each activity is c_i z^b_i, b_i>=1 integer bounded by d. Denote its independence polynomial by P(z), constant term1. We compute Taylor coefficients of log P through degree k exactly in M_p C^k poly(k,input bits,n) time for a constant C depending only D,d; no symbolic exponential over all source roots.

For a subset T of actual polymer vertices, P_T(z) is the independence polynomial on its induced incompat graph: enumerate all subsets I of T, retain independent I, sum their actual activity monomials. Formal logarithm ℓ_T=log P_T is defined with constant term0. Its coefficients through k computed from polynomial coefficients a_j (a_0=1) via P_T' = P_T (log P_T)':
    
    b_j = a_j - (1/j) sum_{i=1}^{j-1} i b_i a_{j-i}.

All formal rational; nonexistent polynomial terms a_j=0. For any S define
    L_S(z)=sum_{T subset S} (-1)^(|S|-|T|) ℓ_T(z)
through degree k. By ordinary Boolean-lattice Möbius inversion,
    log P(z) = sum_{S subset all polymers} L_S(z).
The crucial two eliminations are exact:
(a) if |S|>k, L_S has no coefficients through degree k. To prove, first use independent formal variables y_i in place of activities and expand log of the multivariate independence polynomial. Restrict to T by setting y outside T to zero. The alternating sum cancels every monomial not involving every i in S. Such a surviving monomial has total y-degree at least |S|, and substitution y_i=c_i z^b_i gives z-degree at least |S| (twice |S| for even-star model). Thus only small supports matter.
(b) if S is disconnected in physical incompat graph, P_T factors over the nonempty disconnected parts of S (for every T⊂S). Its log is a sum over those parts. The alternating sum over another nonempty part cancels each summand. Hence L_S is identically zero. This uses the exact physical incompat graph, not only the source incidence graph or an independence heuristic.

Enumerate all nonempty connected S of size <=k (or <=k/2 for Fourier) mechanically. Number <= M_p times D^{2k} poly(k) (replace D by max(2,D)): choose root and traverse any spanning tree of a connected set by a closed DFS walk of length 2(|S|-1) in actual adjacency graph; list all such walks and their visited sets, deduplicate exact vertex sets. Every connected S occurs, no source target. For each S, enumerating T⊂S and independent I⊂T takes at most 3^|S| or a crude 4^|S| operations times poly(k). Exact formal logarithms and sums then compute all coefficients through k. Thus complexity O(n exp(O(k)) poly(n,k,bits)).

For exact rational general activity coefficients with bit length L, bit complexity does not hide exponential denominators: products in degree<=k have denominators dividing the product of all actual activity denominators to power k; the formal log denominators further divide k! (or an appropriate common lcm). This common denominator has O(k M_p L+k log k) bits. Each coefficient is a sum over at most exp(O(k log(M_p+1))) monomial/series terms with at most k factors, so numerator bit lengths similarly polynomial in n,k,L. Local Möbius sums and global accumulation can use this bound. Arithmetic time remains the stated exponential in k only, polynomial in n and bit size. Uniform laws and Fourier ±1 are simpler. This is the standard connected-log principle proved directly on the actual source polymer polynomials.

## 5. Zero-free disk truncation theorem and fixed-gap runtime
Assume a verified radius R>0 for one of these actual P polynomials, such that it has no zero in |z|<=R. Let q=|z0|/R<1 for its desired argument z0 (witness z0=t0-1 or Fourier z0=u0). Its constant coefficient is 1; factor over complex as P(z)=product_(j=1)^{d_P}(1-z/zeta_j), d_P<=m (if constant, trivial), all |zeta_j|>R. The analytic log branch with log P(0)=0 has exact Taylor expansion. Truncating through degree k gives additive error at z0 at most

    d_P sum_{j>k} q^j/j
      <= m q^(k+1) / [(k+1)(1-q)].

This follows from geometric majorization of the log series for each factor. Along the actual real segment of interest P is positive: witness P(t-1)=E[t^f]>0 for 0<t<=1, Fourier H(u)=Z(t)/a^m>0 there; hence the log branch equals the real logarithm. In Fourier case add the actual known scalar m ln a to approximate ln Z; approximate ln a to O(1/m) absolute accuracy by ordinary rational log series, polynomial bit complexity. Real threshold ln2 similarly. Choose k for log approximation error <=1/8 (reserve remaining error for scalar/threshold). If radius ratio q<=1-gamma for a fixed gamma>0, k=O(log(n+1)) suffices. If gamma>=c/log(n+1) for fixed c>0, k=O(log²(n+1)) suffices. More generally k=O((log(m+1)+log(1/gamma)+log(1/epsilon))/gamma) suffices for constant or chosen epsilon. Evaluate exact rational truncated coefficients at rational z0 and control log scalar error. §1's threshold distinguishes the actual fixed-gap source.

Therefore, with a mechanically verified/guaranteed radius certificate satisfying q bounded away from one by a constant, this is a deterministic polynomial gap solver on that measured class, and with inverse-log slack a deterministic n^{O(log n)} gap solver on that class. It would transfer through the explicit verified RAL/Petrank reduction if the condition were proved for its whole input-image family. No such general zero-free radius is assumed/proved. If radius fails or cannot be certified, the algorithm returns UNKNOWN, not NO. This is not a general exact SAT solver: the log-gap comparison uses the actual fixed positive source gap. At t=0 a disk including its argument would already imply satisfiability, but this theorem deliberately uses t0>0 so NO cases have positive partition too.

## 6. A fully mechanical sufficient radius certificate (no complex root guessing)
For any actual polymer incompat graph and monomial activities c_i z^b_i, suppose real numbers 0<a_i<1 and R>0 satisfy

    |c_i| R^b_i <= a_i product_(j in N(i))(1-a_j)

for every actual polymer i. This is a valid closed-disk zero-free criterion. Proof by induction on induced subgraphs H: P_H=P_(H-i)+w_i P_(H-N[i]). For H-i remove the neighbors of i one at a time, each quotient of successive P values bounded in inverse magnitude by 1/(1-a_j), using the induction claim |P_K/P_(K-j)-1|<=a_j for smaller graphs. Hence

    |P_H/P_(H-i)-1| <= |w_i| prod_(j in N_H(i))(1-a_j)^(-1) <= a_i<1

on |z|<=R, proving every induced P_H nonzero and the ratio claim. Base empty graph P=1. All activity bounds hold simultaneously on complex disk regardless of signs. This is a direct independence-polynomial Dobrushin-type sufficient condition, not assumed necessary and not the earlier witness event resampling theorem.

A rational candidate a_i,R is verified by finite exact rational inequalities. Searching for a strict radius certificate is a convex log program: let b=ln R, constrain b_i b+ln|c_i|<=ln a_i+sum_N ln(1-a_j), with a_i in (0,1). Right-hand side concave in actual a_i. Maximize b or test a required b; use standard bounded-margin weak convex optimization with log evaluation (if a rational strict interior margin and variable bounds of polynomial display precision are promised). No claim of exact boundary feasibility from a floating optimizer: a returned rational point must pass exact checks. Zero activity polymers can be omitted. This is a target-free sufficient search, not a generic favorable radius theorem. The absolute-value criterion may lose cancellations in the true Fourier model. Further image-specific work may exploit actual signed cancellations, matching/Pfaffian identities, or stronger analytic continuation; no inference that uniform KP/Dobrushin automatically reaches z≈-1 or u≈1/3 on arbitrary balanced exact5.

Here the two exact polymer representations, finite coefficient algorithm, entropy gap and conditional zero-free radius theorem are all rigorous and separable. The open acquisition problem is to prove a sufficiently large true complex zero-free domain on a useful entire source family (or mechanically derive actual certificates often enough), not to estimate tiny probabilities by an unjustified sampling law.
