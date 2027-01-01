# Biased holdout split: sharp first-order removal cost and exact finite hypergeometric envelopes

This is a refinement of the general degenerate/cyclic violator-space linear expectation theorem (packet 289, EXT-001). The biased Bernoulli split and the leading total-cost coefficient argument were proposed in the 2027-01-01 09:15 UTC independent background research report, then independently checked here. We add the exact finite total and unsampled hypergeometric envelopes, and the unsampled-cost sharp first-order regime. No separate published open-question resolution or priority claim is asserted for this refinement.

## 1. Setup and statements
A violator space (H,V) has consistency G intersect V(G)=empty and locality: if F subset G and G is disjoint from V(F), then V(G)=V(F). Every finite subset has a basis of at most delta labels. We assume delta>=1 (dimension zero is trivial), r>=1, 0<=k<=r. In the iid case with measurable violation mass, draw r independent sample POSITIONS, allow deleting any at most k positions, and let Z_mu be the maximum population mass of the survivor violation set. In the finite case sample a uniform r-subset R of an n-label ground set and define
 Z=max_{|D|<=k} |V(R-D)|,
 Z'=max_{|D|<=k} |V(R-D) minus R|.
For 0<theta<1 define
 L=delta ln(1/theta)+k ln(1/(1-theta)).
Then the iid exact bound for 0<=epsilon<=1 is

 Pr(Z_mu>=epsilon) <= min(1, exp(L) Pr(Bin(r,(1-theta)epsilon)<=k)).       (1)

The finite total analogue has the following EXACT binomial-mixture-of-hypergeometrics envelope. Put s=n-r, and M~Bin(r,1-theta). For every integer h in [0,n],

 Pr(Z>=h) <= min(1, exp(L) E_M[
    1_{h<=M+s} Pr(Hypergeom(M+s,h,M)<=k)]).                             (2)

Here Hypergeom(N,U,m) counts marked labels in a uniform m-subset of N labels of which U are marked. Empty populations with zero draw are interpreted deterministically. The exact finite UNSAMPLED envelope for 0<=h<=s is

 Pr(Z'>=h) <= min(1, exp(L) E_M[
    Pr(Hypergeom(M+s,min(M+s,k+h),s)>=h)]).                             (3)

For h>s the left side of (3) is zero. The inner probability is exactly one when min(M+s,k+h)=M+s (assuming h<=s). Unlike (1), the finite envelopes do not substitute a binomial CDF for a hypergeometric CDF.

A common Chernoff consequence for the iid Z_mu and finite Z/n is

 E[Z_mu], E[Z/n] <= min(1,
   [k+sqrt(2k(L+1))+2(L+1)]/[r(1-theta)]).                             (4)

In particular if k->infinity and 1<=delta=o(k), with k<=r (and r<=n for finite), the sharp worst-case first-order costs over arbitrary violator spaces and arbitrary adaptive deletions are (1+o(1))k/r for iid mass and (1+o(1))kn/r for finite total count. The bound has no uniqueness-of-basis condition, no regularity condition, and does not suppose a scalar objective.

For finite UNSAMPLED count put a=k(n-r)/r. In addition to delta=o(k), k->infinity, assume

    a / [delta ln(1+k/delta)+delta+1] -> infinity.                     (5)

Then the sharp worst-case first-order value of E Z' is (1+o(1))a. This includes sampling fractions bounded strictly below one, and many larger fractions. It is not claimed for arbitrary near-census sampling. In the special regime r-k<delta, k/r->1 and trivial Z'<=s is itself sharp in the order-statistic example, including when (5) fails.

## 2. The Bernoulli split witness
After seeing the full original sample and an arbitrary witnessing deletion, color each sample position independently train with probability theta and holdout otherwise. Let W be the survivor violation set. Choose one surviving sample position for each distinct value in a basis of the survivors, using at most delta positions B. Let D_W be ALL sampled positions whose values belong to W. Consistency implies every such position was deleted, so |D_W|<=k and B is disjoint from D_W. This remains true with repeated iid values.

The event B all train and D_W all holdout has conditional probability at least theta^delta(1-theta)^k=exp(-L), even though the witness and basis can depend arbitrarily on the full original sample. On that event the train value set contains the basis and is disjoint from W. Locality gives V(train)=W, and the holdout contains at most k violated positions. In the finite case its unsampled violations outside train AND holdout equal W minus R. Thus, conditional on any sample having a witness for a tested threshold, the split succeeds with probability at least exp(-L).

This reasoning needs no measurable selection of a basis beyond measurability of the finite-union success events, as in packet 289. Pointwise existence of an appropriate index subset is enough. We now bound the forward probability of split success, with no witness choices made before the random train/holdout experiment.

## 3. iid exact CDF
Condition on the Bernoulli mask and the train values. The violation set of train is then fixed, and the M holdout positions are independent with original law. If the train violation mass is at least epsilon, the probability of at most k holdout violations is at most Pr(Bin(M,epsilon)<=k), by monotonicity in Bernoulli probability. Ignore the threshold indicator to upper bound the joint success event. Average over the mask M~Bin(r,1-theta); independent thinning gives exactly Pr(Bin(r,(1-theta)epsilon)<=k). Divide by exp(-L) from section 2. This proves (1) for arbitrary iid position deletion, even with atoms.

## 4. finite exact envelopes, including the unknown-population extremum
Under the uniform sampling-with-mask experiment, conditional on the train sample and M=m, the holdout is uniform of size m in the remaining stock of size N'=m+s. This follows by symmetry of the uniform original r-subset and independent labels of the mask. By consistency W=V(train) is entirely in that remaining stock; its cardinality u is fixed under this conditioning.

For total threshold |W|>=h one needs h<=N'. The probability of <=k holdout marks X in Hypergeom(N',u,m) decreases with u; this follows by using nested marked populations on the same sampled subset. Its maximum for u>=h is at u=h, yielding (2) after mask averaging.

For the unsampled threshold h, let Y=u-X be the number of marked labels left in the complementary s-subset. We must have X<=k and Y>=h. If u<=k+h, this joint event is simply Y>=h, hence its probability increases with u in that range. If u>=k+h, it is simply X<=k, whose probability decreases with u. Therefore the exact WORST unknown population size is u*=min(N',k+h); for N'<k+h all u lie in the first range. At u* the event is Y>=h (also equal to X<=k when u*=k+h). The probability is Pr(Hypergeom(N',u*,s)>=h). This bound depends only on m,s,k,h, not on the train violation set. The split factor from section 2 gives (3).

When m>=k+1 and k+h<=m+s, this inner upper-tail event can equally be read as a negative-hypergeometric tail: in a uniformly random sequence of m holdout and s unsampled labels, at least h unsampled labels precede the (k+1)-st holdout label. Indeed the first k+h positions contain at most k holdout labels iff that event occurs. This is merely an alternative interpretation of the same exact envelope.

## 5. common Chernoff bound and sharp total coefficient
For an iid threshold epsilon, the RHS of (1) is exponentially small once u=r(1-theta)epsilon exceeds k, with
 Pr(Bin(r,(1-theta)epsilon)<=k) <= exp(-(u-k)^2/(2u)).
The same bound applies to finite total threshold Z/n>=epsilon: conditional on train, whenever u_train=|W|>=epsilon*n, the marked proportion in N'=m+s is >=epsilon. For a uniform draw without replacement from a nonempty population the exponential moment of its number X of marks at any real t is at most (1-p+p exp(t))^m, where p=u_train/N'. This follows from the elementary symmetric mean inequality applied to the positive population weights exp(t) for marks and 1 otherwise (the t=0 case is identical). For t<0 use p>=epsilon to bound it by (1-epsilon+epsilon exp(t))^m. Bound the threshold event by the exponential Markov inequality and average over the independent mask. The resulting exponential moment is exactly the binomial moment with probability (1-theta)epsilon and r trials. Thus the same lower-tail Chernoff expression holds; the exact binomial CDF is not asserted in this finite argument.

For t>=0, putting u=k+sqrt(2kt)+2t gives (u-k)^2>=2ut. Hence the upper tail for u at t=L+z is at most exp(-z), all z>=0 (thresholds above the feasible range are trivial). Stochastic domination by the resulting expression with z an independent exponential variable of mean one, and Jensen's inequality for the square root, give (4). This also applies to real finite thresholds epsilon since the marked cardinality is an integer.

Now choose theta=delta/(delta+k) for positive delta,k. The exponent is
 L=delta ln(1+k/delta)+k ln(1+delta/k)
   <= delta ln(1+k/delta)+delta.
If delta=o(k), then L=o(k), theta=o(1). Formula (4) gives upper (1+o(1))k/r or (1+o(1))kn/r. The cap at one preserves this assertion when k/r approaches one. The finite and iid lower examples are the delta-smallest-order violator space from packet 289. In the continuous uniform ordered case delete the k smallest positions; if r>=delta+k, mass equals the (delta+k)-th sample order statistic and has mean (delta+k)/(r+1). If r<delta+k, all but a finite set of constraints are violated (mass one). In the finite case when r>=delta+k, total lower expectation is k+(delta+k)(n-r)/(r+1); when r<delta+k, every absent constraint violates so the total is n-r+k. These give the matching leading coefficients uniformly in the stated parameter regime. There is no restriction r<=n/2.

## 6. sharp unsampled coefficient under (5)
We use the same theta and L. For the nontrivial case s=n-r>0 put a=k s/r. Let
 v=sqrt((L+3 ln(2r))/(2r)), m0=(1-theta-v)r, a0=k s/m0.
All statements below concern large parameters, so m0>=r/2 because L=o(k)<=o(r), v->0 and theta->0. Hoeffding's inequality for M~Bin(r,1-theta) gives
 exp(L) Pr(M<m0)<=(2r)^(-3).
We need no integer rounding of m0. On the good mask m=M>=m0 use the inner envelope of (3). A nonvacuous threshold h=a0 q with q>1 and h<=s forces k<m0<=m; thus h+k<=m+s and the marked size in that envelope is exactly h+k. For an integer threshold use h=ceil(a0 q) or equivalently q=h/a0; all estimates below are nondecreasing in the threshold and apply with rounding. Put b0=min(k,a0).

The conditional hypergeometric mean of holdout marks is mu_X=m(h+k)/(m+s), and of unsampled marks is mu_Y=s(h+k)/(m+s). The gap both ways is
    mu_X-k = h-mu_Y = (m/(m+s))(h-k s/m). 
Since k s/m<=a0, the following two cases bound the exact inner success probability:
- If s<=m, h-mu_Y >= (h-a0)/2. The upper-tail Chernoff inequality for Y (using the same without-replacement exponential moment) gives exponent (h-mu_Y)^2/(2h) >= a0(q-1)^2/(8q).
- If s>m, write lambda=m/s<1. Then mu_X-k >= (lambda/2)(h-a0) >= k(q-1)/2 since lambda*a0>=k. Moreover mu_X<=lambda*h+k<=2k(q+1) from m0>=r/2. The lower-tail Chernoff exponent (mu_X-k)^2/(2mu_X) is at least k(q-1)^2/[16(q+1)] >= k(q-1)^2/(32q).

Both cases give inner probability <=exp(-b0(q-1)^2/(32q)). The hypergeometric Chernoff inequalities used here are the standard binomial-moment versions; they include degenerate all-marked or no-marked populations by their deterministic limits.

Consequently, for q>1,
 Pr(Z'>=a0 q) <= min(1, exp(L-b0(q-1)^2/(32q))) + (2r)^(-3)
within its feasible range, with the integer rounding just noted. In integrating the bad-mask term stop at Z'<=s; its contribution divided by a0 is <=(2r)^(-3) m0/k=o(1). The good-mask integral divided by a0 is at most
 1 + O(sqrt((L+1)/b0)+(L+1)/b0).
For example choose q=1+sqrt(64(L+z)/b0)+64(L+z)/b0; direct substitution makes b0(q-1)^2/(32q)>=L+z, and the same exponential domination and Jensen argument as above proves the bound. Condition (5) implies L+1=o(b0), and a0/a->1. The upper is therefore (1+o(1))a.

The order-statistic lower when r>=delta+k is exactly (delta+k)s/(r+1) UNSAMPLED violators in expectation, matching the new upper. If r<delta+k it gives all s unsampled labels, and k/r->1 gives the same leading equivalence using the trivial upper. When s=0 the unsampled value is zero. The proof intentionally does not claim the sharp outside-only coefficient for all extremely small s. In the near-census regime the behavior of the maximum over arbitrary removal rules may differ sharply from the total count; the exact envelope (3) remains valid without (5).

## 7. Related primary sources and scope
The external open question tracked in EXT-001 is the general violator-space polynomial removal dependence explicitly stated in Clarkson, Gärtner, Lengler and Szedlák, *Random Sampling with Removal*, Discrete & Computational Geometry 64, 700–733 (2020), pp. 730–731, DOI 10.1007/s00454-020-00193-0; see https://www.research-collection.ethz.ch/server/api/core/bitstreams/11383510-92f5-4f3e-a414-ba29f85ffc9b/content#page=32 . Their regular nondegenerate tail results are sharper in their own class, in particular match the Campi/Garatti chance-constrained bounds stated there. The general linear order was addressed independently by packet 289; this packet strengthens coefficients/tails and does not claim that separate external paper posed precisely the new coefficient question.

Bernd Gärtner's *Sampling with Removal in LP-type Problems*, JoCG 6(2), 93–112 (2015), DOI 10.20382/jocg.v6i2a6, discusses a different sampling extreme r=n-1 and the dependence on varying dimension in section 7.2. That distinction is one reason to separate outside-only and all-label violation counts. Related scenario/compression work, e.g. Romao et al., *On the exact feasibility of convex scenario programs with discarded constraints* (IEEE TAC, DOI 10.1109/TAC.2022.3165320), concerns a particular optimized convex-program cascade and additional hypotheses, not arbitrary adaptive removal in a general possibly cyclic violator space. The cited Hanneke–Kontorovich stable-compression framework (COLT 2021, https://proceedings.mlr.press/v132/hanneke21a.html) is related background. Targeted searches did not identify this exact general-space biased-split statement; this is not an exhaustive bibliographic priority assertion.

No unrestricted C1–C3 strong-net claim is made by this abstract optimization result. The independent replay checks exact finite conditional extrema, exact finite and atomic iid CDF inequalities, and true degenerate/cyclic violator-space controls.
