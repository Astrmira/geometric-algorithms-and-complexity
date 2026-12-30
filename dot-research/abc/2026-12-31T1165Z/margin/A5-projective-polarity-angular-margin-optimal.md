# Polarity angular-margin extremum, dimension independent

This separate extension of A5-projective-polarity-fixed-K-cardinality-sharp determines the sharp leading angular margin for the base polarity incidence, and bounds the full cloned K=s incidence to a factor two in the leading constant. It does not require any bound on ambient dimension. Use the preceding notation v,r,a,P,H and write L=q^((s−2)/2), δ=r/v. The margin of a unit-vector inventory is min over distinct pairs of |u_i·u_j−1/2|; the prescribed sign must be preserved. Define the base inventory by the off-diagonal orthogonality sign P (orthogonal means miss), with self always covered. The full clone inventory is the earlier K=s construction.

**Theorem.** As q→∞ with fixed s≥3, the largest possible unit-vector angular margin of the base inventory is (1+o(1))/(4L). For the full clone inventory a margin of (1+o(1))/(8L) is attainable, while every realization has margin at most (1+o(1))/(4L). In particular its sharp exponent is q^(-(s−2)/2). The factor-two constant gap for the full clone inventory is open.

## 1. An upper bound in all dimensions

Consider any realization of the full clone inventory and restrict to exactly one label per base point, taking clone 0 at every absolute base. All added matching edges run from clone 0 to clone 1, so this induced inventory is precisely the base off-diagonal sign inventory. Thus the following argument applies to both models.

Let G be the Gram matrix of these v unit vectors, PSD with tr G=v, and let γ>0 be their common threshold margin (nonpositive margins make the bound trivial). Write B=G−J/2. Define the numbers of ordered distinct missed and covered pairs

    M = v r − a,
    C = v(v−1) − M,
    S = M(1−δ)+Cδ >0.

The centered polarity H=P−δJ annihilates the constant vector and has operator norm L, by P²=q^(s−2)I+λJ. For each off-diagonal miss, H_ij=1−δ and B_ij≤−γ; for each cover, H_ij=−δ and B_ij≥γ. The diagonal B_ii=1/2 contributes tr H /2=(a−r)/2. Therefore

    <H,G>=<H,B> ≤ (a−r)/2 − γ S.

We retain the lost constant eigenspace in bounding the spectral pairing. Put Q=I−J/v, the orthogonal projector onto the constant vector's orthogonal complement. Since H=QHQ and H≥−L Q in the quadratic-form order, PSD of G gives

    <H,G> ≥ −L tr(QG).

Also the sum of G entries is at least v + C(1/2+γ) − M (every missed dot is ≥−1). Hence

    tr(QG)=v−(1/v) 1ᵀG1
            ≤ (v−1)/2 + 3M/(2v) − Cγ/v.

Combining these gives the exact bound

    γ ≤ [ L (v(v−1)+3M) + (a−r)v ] /
          [ 2(v S + L C) ].

Replacing L throughout this expression by ceil L is independently valid by using H≥−ceil(L) Q in the same proof. No monotonicity assumption on a ratio is needed.

As q grows, δ~1/q, v~q^(s−1), r~q^(s−2)=L², a=O(q^(s−2)), M~vr, C~v², S~2vr, and L/r→0. Thus the displayed upper bound is (1+o(1)) L/(4r)=(1+o(1))/(4L). This is stronger by a factor two than ignoring the constant projection in the trace bound.

## 2. Lower margins by exact rational Gram matrices

Set m=ceil L. For the base inventory use

    G = (1/2+ε−2εδ)J + diag(1/2−ε+2ε P_ii) − 2ε H,
    ε = 1/(4m+4).

The diagonal is 1 and every off-diagonal entry is precisely 1/2±ε with the required sign. The scalar J coefficient is positive. The diagonal term minus the H perturbation has least eigenvalue at least 1/2−ε−2ε m=ε>0. Therefore G is positive definite, giving an actual shared unit stock and margin ε=(1+o(1))/(4L). Together with §1, this establishes the leading constant for the base inventory. Its integer price and LP value need not be the same as the full cloned stock; the base lower-margin result is about its literal sign table only.

For the full cloned K=s stock, retain D and the clone-matching adjacency M_clone from the earlier theorem. Choose

    ε = 1/(8m+8),
    G = (1/2+ε−2εδ)J + diag(1/2−ε+2ε P_{b(i),b(i)})
        − 2ε (DHDᵀ+M_clone).

The threshold signs, diagonal, and coverage are unchanged from the preceding stock formula. The perturbation norm is at most 2ε(2m+1). The least diagonal residual is therefore at least 1/2−ε−2ε(2m+1)=ε>0, improving the earlier convenient constant. All entries are rational and the full clone geometry has margin (1+o(1))/(8L). The exact K=s and W=v/q^(s−1) proofs remain unchanged because the incidence is identical.

## 3. Exact independent arithmetic replay

The companion integer replay checks the exact formula for M,C,vS and the ceil-L upper bound for 18 finite banks taken from the two independent earlier polarity replays. It also checks the strictly positive diagonal-dominance-in-operator-norm bound and upper/lower consistency for both new Gram constants, entirely by BigInt rational comparisons. The whole incidence and P² identities were separately checked in the previous package; this small replay is an additional sharp-constant control, not a new geometric search. No claim is made about a sharp finite-q optimum or a sharp dimension lower bound, or about arbitrary other sign inventories.