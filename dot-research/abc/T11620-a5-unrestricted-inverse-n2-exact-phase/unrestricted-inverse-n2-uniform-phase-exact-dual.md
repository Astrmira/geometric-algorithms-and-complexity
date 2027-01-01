# Unrestricted exact phases at every a=m/(2m+1): complementary-price overflow and three-way residual dual

**New unrestricted global exact A5 theorem for an infinite inverse family.** This extends inverse-depth-two-n2-half-column-fair-dual.md to all actual full margins, with no pure-core/range/fragmentation/PSD assumption in the upper. Combined with the existing exact variational geometry bridge, this settles original leading normalized geometric value at every q+m/(2m+1), q≥1,m≥2.

## 1. Statement and dependencies

For every integer m≥2 put

    b=1/(2m+1), a=m b=(1−b)/2, A=a−b, A_s=1−2b,
    K=2a²+b², E0=aK, β=2b−3K<0.

Then

    D(q+a)=E(q+a)=q+E0          for all integers q≥1.
    C(q+a)=(q+a)/(q+E0).

The exact unrestricted variational equivalence previously proved means this is the true normalized leading geometry on every integer sequence at ratio μ=q+a and every fixed h, not merely an abstract relaxation. The upper proves even the larger full fair-only class. The uniform Euclidean pattern has actual energy q+E0 and legitimate spectral domination by one-type symmetry; E0<a², so these are new nontrivial unsaturated ratios. The case q=0 is also an abstract fair-only statement, where the original geometry may require μ>1.

We import the independently proved low residual dual from inverse-depth-two-n2-half-column-fair-dual.md. All new margin ranges and elimination of physical pure-core are proved here.

## 2. Complete antisymmetric price and row inequality

On [0,1/2] retain

    p_s(s)=s(s²+A_s s−2a²) for 0≤s≤1/3,
    p_m(s)=−p_s(1−2s)/2   for 1/3<s≤1/2.

Use the small branch at exactly 1/3. Extend by exact antisymmetry

    p(s)=−p(1−s) for 1/2≤s≤1.

Thus p(1)=p(0)=p(1/2)=0, and on 1/2<s<2/3 it is p_s(2s−1)/2; on 2/3≤s≤1 it is −p_s(1−s). At exactly 2/3 use the latter, consistent with the actual small branch at 1/3. These genuine branch jumps will not be smoothed.

The prior half-column proof establishes Σ_row p≤0 whenever all row entries≤1/2. Suppose a row has a unique larger entry s>1/2; remaining mass t=1−s<1/2. We show any partition of t has price≤p(t), so the high entry cancels it.

- t≤1/3: all small and superadditivity of p_s on feasible sums yields the claim.
- 1/3<t<1/2: if all small their price≤0≤p_m(t). Otherwise there is at most one medium P≤t and all remaining small (mass t−P<1/3). Their price≤p_m(P)+p_s(t−P). The derivative of this expression in P∈(1/3,t] is p_s'(1−2P)−p_s'(t−P)≥0, because p_s' is increasing on [0,1/3] and 1−2P≥t−P follows from P+t≤1. Hence its value≤p_m(t).

This proves RowPrice for EVERY row-one partition including actual pure units and arbitrary high fragments.

The exact complement identity has an important further consequence. For ANY two fragments s,t∈[0,1] with s+t≥1, the triple (1−s,1−t,s+t−1) is a row-one partition. RowPrice and antisymmetry therefore give

    p(s)+p(t)≥p(s+t−1).

For any c>0 put g(s)=p(s)−c s². Since 1+(s+t−1)²−s²−t²=2(1−s)(1−t)≥0, we get

    g(s)+g(t) ≥ g(1)+g(s+t−1).                         (Overflow)

This is the key arithmetic consolidation inequality. It holds for any pair with overflow, not only a nominated pure unit or two large fragments, and includes exact branch endpoints.

## 3. Universal unit-price coefficient and high margins

Set

    c_* = −β(1−a)/(1−E0)>0.

The following identities after b=1/(5+z), z≥0, have positive coefficients and denominators:

    c_* = (z+6)(3z²+20z+34)/(3z³+48z²+250z+428),
    c_*−2a² = (3z⁵+64z⁴+536z³+2192z²+4356z+3352) /
                   [2(z+5)²(3z³+48z²+250z+428)],
    A_s−c_* = 2(2z³+25z²+102z+132) /
                   [(z+5)(3z³+48z²+250z+428)],
    −β−c_* = (z+4)²(z+8)(3z²+20z+34) /
                   [2(z+5)²(3z³+48z²+250z+428)],
    4a²−c_* = (4z⁴+73z³+502z²+1534z+1748) /
                   [(z+5)²(3z³+48z²+250z+428)].

Thus c_*>2a², c_*<A_s, c_*<−β, and c_*<4a². For every s∈[0,1],

    p(s)+c_*s(1−s)≥0,                                  (UnitPrice)

as follows. Small s: divide by s if positive and obtain s²+(A_s−c_*)s+c_*−2a²≥0. Medium and s≥2/3: p(s)≥0. For 1/2<s<2/3, p(s)=p_s(2s−1)/2≥−a²(2s−1)≥−a²/3, whereas s(1−s)≥2/9 and c_*>2a². This proves UnitPrice in every branch.

For a full column of ANY margin M≥q+1 use c=c_*; summing UnitPrice yields

    Σ g(s)≥−c_* M
          ≥−c_*(q+1)+β(M−q−1)
          =β(M−q−a)−c_*(q+E0).                         (FullHigh)

The second inequality uses c_*<−β; the last c_*(1−E0)=−β(1−a). This covers arbitrarily oversized columns.

## 4. Residual active-list lemma for every r in (sqrt(E0),1)

For every such r there exists c≥c_* and L the small lower envelope

    L=L(c)=min_{0≤s≤1/3}[s²+(A_s−c)s−2a²],

so h(s)=g(s)−L s is nonnegative for actual small s≤1/3, and

    H_target=β(r−a)−c E0−L r ≤0.                       (Target)

We prove a stronger residual bound useful for FULL columns: for any active list of pieces strictly above 1/3 with total≤r, after the eventual consolidation of Section 5 (at most one high s>1/2, at most one other medium, or two mediums one of which is a half), its h sum is at least H_target. For r below the later threshold there is at most one active piece by total mass.

### 4.1. Low range sqrt(E0)<r≤1/2

The prior half-column theorem defines

    c=[p_m(r)−β(r−a)]/(r²−E0)>A_s>c_*,

with rL−β(r−a)+cE0≥0, so Target holds and h(r)=H_target. This is the previously certified Small inequality for all r in this interval. Any active list of total≤r contains at most one medium P. Its h_m(P) is concave on [1/3,r] with the medium limiting value at 1/3 nonnegative and h(r)≤0, so h_m(P)≥h(r). The empty active list also meets Target. This uses exactly the previous low proof irrespective of original full-column pattern.

### 4.2. Middle bridge 1/2<r≤R0, where R0<4/7

Define

    L_* = −2a²,
    R0=(−β a−c_* E0)/(L_*−β).

The denominator is positive: L_*−β=3K−2b−2a²=(1−2b)²>0. Direct substitution b=1/(5+z) gives

    R0−1/2=(2z⁴+29z³+168z²+462z+500) /
          [2(z+3)²(3z³+48z²+250z+428)]>0,
    4/7−R0=(3z⁵+52z⁴+362z³+1184z²+1584z+352) /
          [14(z+3)²(3z³+48z²+250z+428)]>0.

Thus the bridge lies strictly below 2/3. Here choose high-branch unsplit coefficient

    p_h(r)=p_s(2r−1)/2,
    c=[p_h(r)−β(r−a)]/(r²−E0), 
    L0=−2a²−(c−A_s)²/4 ≤ L(c).

The following exact expressions are positive over the WHOLE box r∈[1/2,4/7], b∈(0,1/5], using substitution r=(1/2+(4/7)y)/(1+y), b=1/(5+z), y,z≥0:

    r L0−β(r−a)+cE0 >0;                               (BridgeH)
    c−c_* >0;                                        (BridgeC)
    −[p_h'(r)−2c r−L0] >0;                            (BridgeD)
    4 A_s−2c >0.                                     (BridgeConvex)

Their exact polynomial certificates (derived by the independent symbolic verifier, see section 6) have nonnegative denominator coefficients and numerator coefficients positive except one term in BridgeC removed by a positive square. Each numerator has positive constant and relevant leading endpoint coefficient. These are explicit rational algebra, not numerical sampling.

Since L≥L0, BridgeH gives Target and h(r)=H_target. Every active list with total≤r<2/3 has at most one active entry. On [1/3,1/2] use medium concavity, with h_m(1/3)≥0. On [1/2,r] the high-branch function h_h(P) has derivative p_h'(P)−2cP−L, with c fixed by target r. Its second derivative is 4A_s+12(2P−1)−2c>0 by BridgeConvex. At P=r the derivative≤p_h'(r)−2cr−L0<0 by BridgeD, so h_h is decreasing on the entire interval. At 1/2 the medium/high branches agree. Hence h_h(P)≥h_h(r), and by medium concavity all medium P≥1/3 also have h_m(P)≥min(0,h_h(1/2))≥h_h(r). This proves the active bound throughout the middle bridge. No derivative of c(r) is used when varying a partition entry P.

### 4.3. Upper residual range R0≤r<1

Choose c=c_*. Since c_*<A_s, the minimum small envelope is L=L_*=-2a² (at s=0). By definition of R0 and slope L_*>β, Target holds. All medium pieces P∈(1/3,1/2] have h(P)=p_m(P)−c_*P²+2a²P≥0, since p_m≥0 and c_*<4a². It remains to bound at most one high piece P>1/2.

For P∈(1/2,R0] the exact inequality

    p_s(2P−1)/2−c_*P²−L_*P>0                         (EarlyH)

is certified by P=(1/2+R0 y)/(1+y), b=1/(5+z), all coefficients positive. For P≥R0, more generally for EVERY P∈[1/2,1], the following branchwise inequality holds:

    p(P)−c_* P²−β(P−a)+c_* E0≥0.                       (AllQ)

On [1/2,2/3) this is the exact polynomial inequality with p=p_h, certified with P=(1/2+(2/3)y)/(1+y); one negative transformed numerator term is cancelled by an explicit positive square. At the left-limit P=2/3 the same bound holds. On [2/3,1] use the actual branch p=−p_s(1−P); the transformed polynomial via P=(2/3+y)/(1+y) has nonnegative coefficients. At P=1 equality by c_* definition. Both endpoint conventions at the branch jump are thus covered.

If high P≤R0, h(P)≥0≥H_target. If P≥R0 and P≤r, AllQ gives

    h(P)≥β(P−a)−c_*E0−L_*P
        ≥β(r−a)−c_*E0−L_*r = H_target,

because β−L_*<0 and P≤r. Additional medium pieces have nonnegative h. This proves the required active-list bound in the entire upper residual interval.

## 5. Eliminate full integer core assumptions by finite overflow/medium consolidation

Take ANY actual full column of margin M=q+r with sqrt(E0)<r<1. Choose c,L from residual lemma. Initially replace all small pieces s≤1/3 by the lower bound L s, and retain active list of its other actual pieces. Thus the original price-energy total is bounded below by

    L M + Σ_active h(s).

The same form is maintained after each virtual consolidation: all transformations preserve original mass up to pieces explicitly dropped into the small baseline. No actual row reassignment occurs. We run the following finite local reductions on the active list:

(A) Whenever two NONUNIT active pieces s,t have sum≥1, use Overflow. Replace them by a unit and a remainder u=s+t−1. For the h sum the same inequality holds by cancellation of the linear L term. If u≤1/3 drop it from active list since h(u)≥0; otherwise retain it. The number of nonunit active pieces strictly decreases. Units already produced are retained and never merged further.

(B) Whenever there are at least two strict medium entries s,t∈(1/3,1/2), exploit concavity of h_m separately on this interval while preserving their sum. Shift to an endpoint configuration of their interval-feasible segment, achieving no larger total h and moving at least one coordinate to 1/3 or 1/2. If at 1/3 the medium limiting h_m is at least the small branch h_s≥0, so drop it from the active list, which only lowers the comparison.

Repeat until neither reduction applies. This terminates by lexicographic decrease of (nonunit active count, number of strict medium entries). An overflow operation decreases the first count, while a medium operation either decreases it or decreases the second. There is then at most one strict medium, at most one half, and at most one entry above 1/2. A half and high cannot coexist, nor can a high and strict medium sum≥1, by (A). Hence all surviving nonunit active pieces together have total <1 (or are absent), and there is at most one high plus one medium (or a half plus one medium).

Let k be the number of unit pieces after reduction. Because M=q+r<q+1, k≤q. UnitPrice at c_* implies it at all c≥c_* since s(1−s)≥0; thus

    h(s)=g(s)−L s≥s(−c−L)=s h(1).

In particular h(1)≤0: the same unit lower bound on all small g(s)/s gives L≥−c. If k≤q−1, the surviving nonunit total<1, so its h sum≥h(1), and total active h≥(k+1)h(1)≥q h(1). By Target this is ≥q h(1)+H_target.

If k=q, the surviving active total≤r. Apply the residual lemma of section 4 to this consolidated list to get its h sum≥H_target, hence again total active h≥q h(1)+H_target. This proof covers any actual full-column partition; the virtual units are merely a price comparison, not a presumed pure row core.

Together,

    Σ_col [p(s)−c s²]
       ≥ L(q+r)+q h(1)+H_target
       = β(r−a)−c(q+E0).                               (FullLow)

Here p(1)=0, h(1)=−c−L, and Target definition inserted. This is the desired column inequality for every margin q+sqrt(E0)<M<q+1. FullHigh covers remaining M≥q+1. No margin range is left out above the energy-cap threshold.

## 6. Exact symbolic positivity certificates

The independent exact verifier derives the following certificates from the displayed rational formulas, substituting y,z≥0 as above, and checks all numerator/denominator signs and endpoint leading coefficients. We record degrees/term counts and the two required positive-square repairs, sufficient to reproduce the infinite-parameter proof without any floating comparisons or finite m assumption.

- BridgeH with r=(1/2+(4/7)y)/(1+y), b=1/(5+z): numerator degree (7,8), 66 terms, all positive.
- BridgeC: same substitution, degree (3,6), 25 terms, single negative term −196 y z⁵. The numerator contains 21 y² z⁶ and 5145 z⁴; replace these three terms by 21 z⁴(yz−14/3)² +(14063/3) z⁴. (Indeed 5145−21·196/9=14063/3.) All remaining coefficients positive.
- BridgeD: same substitution, degree (6,8), 60 terms, all positive.
- BridgeConvex: same substitution, degree (3,4), 19 terms, all positive.
- EarlyH: P=(1/2+R0 y)/(1+y), b=1/(5+z), numerator degree (3,16), 67 terms, all positive.
- AllQ on high convex interval P∈[1/2,2/3] with P=(1/2+(2/3)y)/(1+y): numerator degree (3,5), 21 terms, sole negative term −36 y z⁴. Combine it with 9 y² z⁵ and 405 z³ as 9 z³(yz−2)²+369 z³. All remaining positive.
- AllQ on complementary late interval P∈[2/3,1] with P=(2/3+y)/(1+y): numerator degree (2,5), 18 terms, all positive. The limit y→∞ at P=1 is zero as checked directly; the inequality includes it.
- UnitPrice and R0 interval endpoint rational identities given explicitly in sections 3 and 4.2.

All denominator positivity follows also directly from Γ>0 on r≥1/2 (indeed E0<a²<1/4), positive parameters, 1−E0>0, and L_*−β=(1−2b)². The coefficient verifier independently checks denominator coefficients and the leading powers. The previous half-column packet supplies its own separate certificates on sqrt(E0)<r≤1/2.

## 7. Sum the actual full row/column inequalities

Suppose a legitimate finite-type fair-only bank at mean μ=q+a had common limiting full energy E>q+E0. Since row mass one, E≤μ<q+1. The single-column cap f(m_i)≥E forces every limiting full margin m_i≥q+sqrt(E−q)>q+sqrt(E0), using the monotone cap's floor-q branch. Thus each actual type eventually in the domain of FullLow or FullHigh, with chosen positive c:

- low residual branch up to 1/2, c continuous within;
- bridge branch 1/2 to R0, c positive continuous within, agrees at 1/2 with low branch since p(1/2)=0;
- upper branch fixed c_* beginning at R0.

The bridge proof in 4.2 is in fact valid up to the larger endpoint 4/7 (its algebra and the one-active-piece argument only need r≤4/7<2/3), whereas the fixed c_* upper proof starts at R0<4/7. Thus the branches overlap on a nontrivial interval. At a limiting margin exactly R0, use the bridge coefficient for ALL actual sufficiently close margins, even those slightly above R0; this avoids mixing coefficient limits within a type. At 1/2 the coefficients agree, and at q+1 use the fixed c_* coefficient on both sides. In every case coefficients for a fixed limiting type converge uniformly to one finite positive number. All limiting coefficients stay finite and bounded away from zero because every limiting margin is strictly above q+sqrt(E0). This also handles vanishing columnwise rounding errors without correlating coefficient choices with individual energies.

Apply to each actual full column:

    Σ_col p(s) ≥ β(m_i−μ)+c_i(E_col,i−[q+E0]).

Actual RowPrice gives total price≤0. Average over true table bank, divide by T and take limit:

    0≥β(μ−μ)+(E−q−E0) Σ_i π_i c_i>0,

contradiction. For actual exactly fixed type-margins within each bank, coefficients are common to that type. If columnwise margin rounding errors vanish, the preceding overlap rule gives uniform convergence to its limiting coefficient; since actual raw energy is bounded by its convergent margin, this uniform convergence also permits factoring the limiting coefficient from the average energy within each type. Thus the full unrestricted fair-only upper holds for all legitimate dominated-fair candidates.

Uniform Euclidean energy is achieved by q pure rows per column, residual stars of row degree n+1=3 with two unsplit pieces a and b, and m small fragments per split column, row count ratio a. With a single uniform type its symmetrized definite covariance is legitimate. Combining this lower with the upper gives exact D(q+a)=E(q+a)=q+E0 and the original geometry leading law.

This is a full unrestricted second family of depth-two arithmetic phases beyond n=1. It does not resolve arbitrary n≥3; indeed the fair-only technique cannot work for all n since the independent n≥4,m=2 strict fair-only symmetry breakers are already established.