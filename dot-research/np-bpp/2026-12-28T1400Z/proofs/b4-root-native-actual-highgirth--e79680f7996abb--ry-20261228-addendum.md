# Rank-jump sharpened dyadic high-girth transport boundary and weighted atom-rank mass

A concise strengthening of the preceding high-girth dyadic pseudo-moment + telescoping tracked-pin robust transport method limitation. Same physical setting and exact local tree laws; improves the dependence on atom rank by using at most rank-many critical thresholds rather than counting all nonzero vectors. This gives a precise growing-rank regime and a per-certificate weighted-rank obstruction. No new raw run, no finite tuning, no assertion about other proof systems.

## 1. Good cutoff recognized by a rank jump, not all concrete vector weights

Use exactly the preceding local pseudo-moments m_local, local consistency error epsilon_g, k=floor(g^(1/3)), R=floor((g-1)/(8k)), compressed threshold L=floor(R/k). Choose dyadic theta uniformly from powers of two between sqrt(k) and k/4 with integer exponent endpoints, J=Theta(log g). Define m_theta(u)=m_local(u) when concrete support weight |u|<=theta, and zero otherwise. Average over cutoffs to obtain m on all concrete characters. Material and actual row means remain exactly -1/3 and +1 as before, since theta_min exceeds three. All unary affine predicate expectations lie in [0,1] exactly.

Let W be any concrete normal form subspace of rank r>=2, with arbitrary support weights (no dense-support cap). For t>=0 put

    d_W(t)=dim span{ u in W : |supp u|<=t }.

This monotone integer function has at most r jumps, counting multiplicity, at the successive minimum weight thresholds. A cutoff theta is GOOD if d_W(theta)=d_W(theta/r). Indeed then the span of all low vectors <=theta has a basis of at most r vectors of weights <=theta/r, so their total material support union has size <=theta. All vectors in that span are XORs of basis vectors, hence have weight <=theta; the set of low vectors is EXACTLY the subspace. This is the same needed property as in the earlier proof, now without examining all 2^r-1 nonzero vector weight intervals.

A bad cutoff requires some rank-jump weight w with theta/r < w <= theta, i.e. w <= theta < r*w. There are at most r such jump weights, and each interval contains at most ceil(log2 r)+1 dyadic cutoffs. Thus the bad fraction is at most

    b_r = min(1, r*(ceil(log2 r)+1)/J).

On a good cutoff all low Fourier terms in any phase indicator on W sum to a nonnegative scalar times the indicator restricted to that low subspace. Its basis support union <=theta<=k/4, so the already audited approximate local law lemma gives evaluation >=-epsilon_g (term absolute coefficient sum <=1). On a bad cutoff the trivial evaluation bound -1 holds. Thus for EVERY concrete rank-r affine phase predicate,

    E_m I >= -delta_r,
    delta_r = epsilon_g + b_r,       r>=2.

For unary rank1 and constant rank0 predicates set delta_1=delta_0=0 exactly, because |m(u)|<=1 (and constant moment1). Identically zero predicates also exact. This improves the earlier factor 2^r*(log r+1)/J to r*(log r+1)/J in the approximate positivity error. No actual label enumeration or weight data needed for proof; rank filtration handles all dense concrete representatives. A chosen chart phase atom has true concrete rank equal to its chart rank because independent chart basis representatives are linearly independent before projection.

## 2. Tracked pin compensation with rank-specific positivity errors

Use the preceding robust direct transport LP theorem: all stages start from the full odd equations, then only tracked unary pins whose own lifted indicator penalty is explicitly compensated. Normalize total physical row charges B_r<=1. At every stage the scaled chart coefficient identity is

    gamma_t Qlin|chart_t = beta_t + sum_j lambda_(t,j) I_(t,j),

nonnegative coefficients. Every selected tracked pin has a concrete unary lifted predicate equal to its actual defect; coefficient P_j assigned once. Total later charged prior-pin load C_j<=P_j by the joint LP. Transport witness telescope uses intersections of two affine unary predicates, hence concrete rank<=2; its per-row/per-pin approximation error is controlled by delta_2, not by maximum rank of the objective atoms. The exact row syndrome expectations vanish and affine unary defect expectations nonnegative as before. Sum the stage pseudo-inqualities with pin compensation. With rank r_(t,j) for each objective atom,

    sum_t beta_t <= sum_(t,j) lambda_(t,j) delta_(r_(t,j))
                     +2 delta_2 [sum_r B_r+sum_j C_j].          (1)

Selected unary terms in that error sum contribute zero, since their defect expectation is exact. This is the earlier telescoping derivation with rank-specific error: each transported witness step has expectation difference bounded by 2 E defect +4 delta_2, and 2*transport mass is the corresponding charge. No bound on witness length or concrete material support. If the chain has an optional final affine contradiction witness, its extra error is likewise 2 delta_2 times its charge by the exact telescope from constant +1 to -1; no new rank term.

The actual legal zero selected word test and full robust pointwise chain give sum gamma_t<=2 as before (Qlin=-N/2, every actual row defect1, row cap total<=N). Chart constant C_t<=N. Therefore with atom constant masses c_(t,j)=lambda_(t,j)*2^(-r_(t,j)),

    sum_(t,j) c_(t,j) <= N sum_t gamma_t <= 2N.              (2)

Importantly every tracked pin penalty is from a UNARY atom, so its lambda is twice its constant mass. The pin penalties are not double-counted. Hence

    sum_j C_j <= sum_j P_j <= 2 sum_(selected unary) c_(t,j) <= 4N.

This bound is independent of the largest selected atom rank. Combine with sum B_r<=N in (1). Defining w_(t,j)=c_(t,j)/N, sum w<=2, gives the exact rank-mass bound

    (sum beta_t)/N <= 10 delta_2
             + sum_(t,j) w_(t,j) 2^(r_(t,j)) delta_(r_(t,j)).       (3)

This is a measured limitation on the actual robust certificate objective after normalization, retaining the rank distribution of its constant mass instead of replacing all atoms by the largest rank. If no tracked pins, the prior pin-charge term is absent and telescoping error even smaller. It is still the particular max-row-charge legal-gap certificate LP, not an allword defect lower or general solver limitation.

## 3. Growing atom rank regime and exact asymptotic consequence

If every atom rank<=h(g), h>=2, then (3) implies

    (sum beta_t)/N <= 10 delta_2
         + 2^(h+1) [epsilon_g + h*(ceil(log2 h)+1)/J].

Here epsilon_g=O(k^2 2^(-Omega(g^(1/3)))) and J=Theta(log g) with the stated k,R,L. Thus whenever

    2^h * h * (log2 h + 1) = o(log g),

the robust max-charge lower returned by this certificate system is o(N), even arbitrary dense concrete XOR support and arbitrary many tracked unary pin stages. This condition implies h=O(log log g), so the exponentially decaying epsilon term after multiplication by 2^h also vanishes. A useful sufficient example is h <= (1-eta) log2 log2 g for any fixed eta>0 and sufficiently large g (then 2^h <= (log2 g)^(1-eta), h log h grows only polylogarithmically in log g). Fixed rank remains the simple special case.

Conversely a measured positive fixed fraction from this robust certificate would require the rank-weighted mass term in (3) nonnegligible; it is not enough merely to have some very large rank atom with vanishing contribution. For variable ranks the explicit bound is (3) with delta_r=min bad fraction and epsilon_g, not an assumed uniform asymptotic for every rank. If some r huge, 2^r epsilon_g term may itself dominate and the estimate becomes inconclusive. No claim necessary small atom bank enumeration or generic rank bound; this is a quantitative method boundary ONLY for the normalized actual-row witness-charge certificate. Dense representatives and previous virtual coordinate atoms allowed exactly as in preceding theorem; untracked affine restrictions, non-independent on-chart zero predicates with arbitrary multiplier mass, other proof systems or more detailed actual syndrome reasoning remain outside.

No new raw/growing experiment. Exact local law/TV proof in prior peer-audited note, the rank filtration improvement is standalone finite-dimensional support arithmetic, and constant-mass bound uses the already verified full-word legal x=0 test.
