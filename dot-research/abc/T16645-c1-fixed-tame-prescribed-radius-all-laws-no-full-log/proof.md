# C1: every fixed law loses the full logarithmic leading term for fixed tame prescribed-radius 2-parameter ball families

This is the fixed-law completion of the physical exceptional-image theorem 362. The key is to distinguish actual labels on the exceptional curve from labels approaching it. All labels *on* the curve are easy. This gives a stronger conclusion than the leading-mass inequality in 362 and does not require absolute continuity, doubling, non-atomicity, or any dimensional hypothesis on the data law.

## 1. Statement

Use the setting of 362: fixed compact allowed centers Sigma in an extendible C² embedded tame surface, one fixed positive C² definable radius r(c) at each center, in a single o-minimal structure. Let Y be its compact exceptional physical data image from 362, of dimension at most one, with the uniform sublog off-Y finite-stock bound. If Sigma itself is nondefinable, Y can instead be covered by a fixed definable set of dimension <=1 as specified in 362. Nets select actual data labels. Open, closed and repeated labels are allowed.

For any sequence of N-label physical stocks P_N with empirical laws mu_N weakly converging to mu, and any integer thresholds k_N such that R_N=N/k_N tends to infinity,

    limsup tau(P_N,k_N;Sigma,r)/(R_N ln R_N)
       <= mu(Y) - liminf mu_N(Y).                            (1)

The right side is nonnegative by Portmanteau since Y is compact. In particular if mu_N(Y) converges to mu(Y), then the left side is zero. For one fixed iid sequence from any Borel probability law mu on R³, this convergence holds almost surely, simultaneously with weak empirical convergence. Thus

    tau(P_N,k;Sigma,r)=o(R ln R)

almost surely along **every sequence of N,k with R=N/k tending to infinity**, for this fixed law and fixed center/radius family. The statement is not uniform over changing data laws or changing query families.

There is also a population version: for every fixed Borel probability law mu, the minimum number of selected support points hitting all allowed physical balls of mu-mass at least 1/R is o(R ln R) as R tends to infinity. This uses the ordinary finite-VC uniform law to transfer the empirical theorem. It does not imply O(R), a rate uniform over mu, or a finite arbitrary-stock sublog theorem on all of R³. No new assumption about support location is made.

## 2. On any fixed tame curve set, true ball traces have linear strong nets

Let D be a fixed definable subset of R³ of dimension <=1. By finite definable cell decomposition it is a finite disjoint union of singleton cells and one-dimensional cells with a definable interval parameter order (e.g. graph cells over an interval). For any family of actual Euclidean balls, with arbitrary centers and radii allowed here, the inverse image of a ball on each curve cell is a uniformly definable one-dimensional subset indexed by the four ball parameters. Uniform finite component counts in the fixed o-minimal structure give a single integer L bounding the number of interval or singleton components of each such inverse image (strict or closed endpoints). Thus, on a finite stock of that cell sorted by its definable parameter, a ball's actual included labels are a union of at most L consecutive intervals of ranks. Repeated sites can be ordered arbitrarily inside identical parameter values; since a physical ball includes or excludes all coincident labels together, the same rank-interval bound holds. The conclusion remains true for any unknown substock of a cell, because intersecting one ordered interval with a subset keeps contiguity in the induced rank order.

For C cells (including singleton cells), every ball containing >=k original labels distributed among them contains at least q=ceil(k/(C max{L,1})) labels in one of the at most C max{L,1} contiguous rank components. In each nonempty cell choose every q-th label in its sorted list (ranks q,2q,..., including the last multiple of q). Any consecutive component of at least q labels contains such a multiple; hence this is a strong net. Its size <=N/q<=C max{L,1} N/k. Cells with fewer than q labels need no selected label, and singleton-cell repeated labels are handled by the same ordering. This proves O_D(R) without any geometry-specific radius or label general position assumptions.

Apply this to Y, or a fixed definable dimension-one set covering Y if the allowed center locus is not itself definable. In either case the labels actually on Y admit O(R) strong nets for the unrestricted ordinary balls. This is much stronger than treating every label in a neighborhood of Y with the logarithmic unrestricted bound.

## 3. Improved deterministic weak-limit inequality

Take a sequence of N,k as in §1; if the normalized size has positive limsup then along a subsequence approaching it k tends to infinity (since tau<=N and k/ln R would otherwise tend to zero). For any fixed 0<eta<1/2 and delta>0 partition the labels into three actual sets:

    A = {p in Y};
    G = {dist(p,Y)>delta};
    B = {0<dist(p,Y)<=delta}.

Let their cardinalities be N_a,N_g,N_b. Choose absolute thresholds

    k_a=ceil(eta k),  k_g=ceil(eta k),
    k_b=ceil((1-2eta)k).

Their sum is at most k+2, as the ceiling sum of three terms with integer total k. If a ball contains at least k labels but each of its three class counts falls below its allocated threshold, their sum is at most k-1, contradiction. Thus the union of nets for the three classes hits every original heavy actual trace.

For A use §2's linear bound O(N_a/k_a) (empty when N_a<k_a). For G use 362's uniform off-Y sublog bound at fixed delta; its ratio R_g<=R/eta. Both contributions after division by R ln R tend to zero; bounded or oscillating subratios are treated by a fixed-threshold split as in T11540. For B use the established unrestricted sharp leading bound for actual R³ balls, main paper/geometric-transversals/chapters/09-switch.tex thm:profile b=1, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, as in 361/362. With the same closed/open/label perturbation conventions and R_b=N_b/k_b, this is at most (1+o(1))R_b ln R_b for R_b tending to infinity and bounded for bounded R_b. Since R_b<=R(N_b/N)/(1-2eta), the normalized total limsup is bounded by

    (1-2eta)^(-1) limsup [ mu_N({dist(p,Y)<=delta}) - mu_N(Y) ]
    <= (1-2eta)^(-1) [ mu({dist(p,Y)<=delta}) - liminf mu_N(Y) ].

The inequality uses the closed delta-neighborhood and Portmanteau, plus the elementary limsup difference inequality. Decrease delta to zero to obtain mu(Y), then eta to zero. This proves (1). If normalized limsup is zero initially the conclusion holds immediately; empty Y likewise follows from 362. The coefficient-one input for the bad set is the already known main geometric profile, not a new proof here.

Example of scope: a sequence of large finite hard stocks can cluster arbitrarily near a focal curve while containing no points exactly on it. Then mu(Y)=1 and liminf mu_N(Y)=0 are consistent with a full leading coefficient, so there is no contradiction with the localized finite lower constructions. In contrast, a fixed iid law cannot turn a fixed positive amount of mass into ever-closer but nonexact visits to a closed Y at infinitely shrinking scales, as the present bound makes precise.

## 4. Fixed iid laws, including atoms and purely singular laws

For any fixed probability law mu, the empirical measures of one iid sequence converge weakly to mu almost surely. Also the ordinary strong law applied to the measurable indicator of the fixed compact Y gives mu_N(Y)->mu(Y) almost surely, even if Y's boundary has positive mass and even if repeated sites occur. Intersect these two probability-one events. The deterministic theorem (1) applies on that single event to all threshold choices and subsequences with R tending to infinity. Hence the leading coefficient is zero simultaneously, no union bound over sequences or thresholds. This holds even for mu supported entirely on Y (then the stronger curve net is already linear), or for any mixture of exact atoms on Y with arbitrary accumulating nondefinable support off it.

Neither weak convergence alone nor a generic Lebesgue-null boundary argument would ensure this exact-mass equality for arbitrary changing stocks; the strong law on the exact set is essential. This distinguishes the fixed-law result from the finite-stock problem.

## 5. Population strong nets

Define the measure strong net as a finite subset of the support of the fixed law mu selecting one point in each allowed actual ball of mass >=1/R. For any fixed mu the usual VC uniform strong law for Euclidean ball ranges in R³ supplies, on the same iid sample after another probability-one intersection,

    sup over ordinary balls B |mu_N(B)-mu(B)| -> 0.

The family has fixed finite VC dimension and the standard separability/measurability of real ball ranges; open and closed ball families can both be included, using respectively inward/outward radius approximations when needed. This is the standard VC law, not an inference from mere weak convergence. Every iid sample point lies in supp mu almost surely (the complement is a countable union of open null neighborhoods in this separable space).

Suppose, contrapositively, that along some sequence of real R_j tending to infinity the minimum population net size were at least a fixed positive fraction of R_j ln R_j. Work on a sample realization having all the above convergence and the conclusion of §4. For each j choose a strictly increasing N_j large enough that N_j>=j R_j, and the uniform ball discrepancy <=1/(2R_j). Take k_j=ceil(N_j/(2R_j)); every ball of mass >=1/R_j then contains at least k_j empirical labels. The empirical ratio N_j/k_j is between R_j and 2R_j for large j, tending to infinity; indeed it is asymptotic to 2R_j. The empirical theorem gives an actual label net of size o((N_j/k_j)ln(N_j/k_j))=o(R_j ln R_j). Its distinct selected physical sites belong to supp mu and hit every measure-heavy ball by the uniform implication; multiplicities can only reduce cardinality when converted to a point subset. This contradicts the assumed lower population sizes. Therefore the measure strong net is o(R ln R) for every fixed mu.

No algorithmic cost or uniform convergence rate is inferred here. The sample may be arbitrarily large, and constants/rates in the theorem depend on the fixed law and fixed tame query family.

## 6. Interpretation

This is an actual fixed-family/fixed-law phase restriction: full logarithmic hardness of ordinary 3D balls can survive localized finite stocks under tame two-parameter center/radius restrictions only through points approaching the exceptional curve without residing on it. For a fixed data law that escape mechanism cannot carry positive limiting logarithmic coefficient. A fixed tame query surface can still realize arbitrarily hard finite tables near focal images (e.g. previous tangent near-axis constructions); no contradiction and no universal free-radius result. Three-parameter center families, genuinely wild non-tame fixed parameterizations, or changing surfaces/radius functions as R grows are outside this theorem. The proof uses the geometric singularity-rank and nesting theorem 362, not an assumption that all tame 2D range parameter families are easy.

Native controls verify actual curve traces and the rank-spacing hitting guarantee for rational polynomial and rational-circle sites, including repeated labels, and integer threshold split logic. They do not substitute for the analytical exceptional-image or iid proofs.
