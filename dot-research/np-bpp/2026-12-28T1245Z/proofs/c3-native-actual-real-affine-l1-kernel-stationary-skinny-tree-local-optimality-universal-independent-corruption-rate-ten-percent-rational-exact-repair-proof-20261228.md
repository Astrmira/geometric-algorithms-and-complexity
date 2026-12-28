# Actual native real-affine l1 repair by skinny-tree sign-flow: universal constant-rate independent corruption, exact support certificate and explicit 10 percent bound

Frozen 2026-12-28. C3. Analytic extension of the prior nonbacktracking real-kernel sign-flow decoder, with classical LDPC skinny-tree local-optimality methods explicitly credited. No raw experiment. This theorem concerns a supplied independently corrupted reference to a true affine word, not acquisition of such a reference, and not arbitrary linear-size adversarial corruption.

## 1. Branching skinny trees and exact native stationary marginals

Let A be the actual square cubic binary incidence matrix, with distinct materials in each row, and g the incidence graph girth. Set K=ker_R A. Fix any nonzero h in K and L=||h||_1. The previously proved pair-flow construction on each actual row r gives symmetric nonnegative weights w^r_{uv} on distinct material pairs in that row with

    sum_{u in r, u!=v} w^r_{vu}=|h_v|.

For completeness this follows from equality of the positive and negative absolute sums in a zero-sum real row of length three: connect the two sign classes, and when one sign class has a unique entry, give its pair to each other nonzero entry the latter's magnitude. With two opposite nonzero entries use their common magnitude; all zero pairs get weight zero. This constructs the appropriate weights exactly even when some h coordinate vanishes.

Fix k>=1 with 4k<g. A physical skinny tree of depth k is formed from a material root by expanding all three of its incident rows, choosing exactly one of the two other materials in each such row; at every nonroot material at depth <k expand BOTH rows other than its incoming row, choosing exactly one other material in each. Leaves are at incidence distance 2k. All actual vertices in this rooted nonbacktracking tree through that depth are distinct, by 4k<g: a repeated vertex along distinct nonbacktracking root paths would imply a cycle of length at most 4k, and a repeat on one path also gives a shorter cycle. The number of material nodes is

    T_k = 1+3*(1+2+...+2^(k-1)) = 3*2^k-2.

There are at most N * 2^(T_k-1) possible actual skinny trees over all roots, since the root has N choices, every material-to-material parent edge is specified by its forward row plus binary choice of one of two partner materials, and the abstract branching shape is fixed. All choices continue to depth k, and each realized tree has exactly T_k-1 chosen partner edges. This is an upper count even if two descriptions happen to coincide.

Construct an h-dependent random skinny tree: choose root v with probability |h_v|/L; at each expanded row r containing parent v choose its child u with probability w^r_{vu}/|h_v|. All reached materials are nonzero. Conditional partner choices can be taken independent whenever branches are expanded, though only their marginal probabilities matter. Every material level has a fixed number of nodes independent of these choices.

A uniformly selected child node at the first material level is equivalent to choosing one of the root's three rows uniformly, then its child by this rule. Its oriented state (v,r,u) has law w^r_{vu}/(3L). On every succeeding level a uniformly selected node can be obtained by choosing its ancestral branch uniformly at each step (two choices at each nonroot material), because the abstract forward branching is regular. The transition is therefore exactly the previously proved stationary nonbacktracking transition, with law w^r_{uv}/(3L) preserved at every step. To verify, the total incoming weight through the other two rows at material v is 2|h_v|; multiply by the transition factor one-half and w^{r'}_{vu'}/|h_v| to recover w^{r'}_{vu'}. Thus at each level the uniformly selected node's material marginal is |h_v|/L, including the root by construction.

Let B be an arbitrary possible corruption support. If every actual physical skinny tree of depth k contains at most s<T_k/2 errors, taking expectation of its error count under the preceding h-dependent random tree gives

    T_k ||h_B||_1/||h||_1 <= s.

This is uniform for all nonzero real h in the actual kernel, so

    ||h_B||_1 <= (s/T_k) ||h||_1 < (1/2)||h||_1.            (1)

The branching certificate yields stronger independent-noise bounds than the prior path union bound and is not restricted to a global support-size bound; no inclusion between the arbitrary deterministic path and tree tests is asserted. The underlying tree distribution is used only for the mathematical proof and is not an input to the decoder; it is a direct real-kernel adaptation of skinny-tree local-optimality.

## 2. Universal constant-rate independent corruption by tree counting

Suppose B is sampled by independent Bernoulli marks on the actual materials, each probability at most eta<1/2. Error magnitudes on B may be arbitrary and chosen after observing the support. Graph and target are fixed before these choices. For any fixed skinny tree all its T_k material coordinates are distinct, hence its marks are independent. If all probabilities are bounded by eta, monotone coupling to iid Bernoulli eta bounds the upper-tail probability of at least T_k/2 errors. The elementary exponential-moment Chernoff bound is

    Pr[ errors>=T_k/2 ] <= [2 sqrt(eta(1-eta))]^T_k.
    
Indeed for iid Bernoulli eta, for any a>0 the bound exp(-a T_k/2)(1-eta+eta exp(a))^T_k holds; choose exp(a)=(1-eta)/eta. For eta=0 the event has probability zero directly. Multiplying by the number of actual skinny trees gives a union failure bound

    N 2^(T_k-1) [2 sqrt(eta(1-eta))]^T_k
      <= N [4 sqrt(eta(1-eta))]^T_k.                        (2)

This tends to zero whenever eta<(2-sqrt(3))/4, approximately 0.06699, and T_k grows faster than ln N. In particular on any actual logarithmic-girth family g>=c ln N for ANY fixed c>0, choose k=floor((g-1)/4): T_k=Omega(2^(g/4)) grows as a positive power of N, so (2) is superpolynomially small. This constant noise-rate condition is independent of the girth coefficient, unlike the earlier nonbacktracking path union bound.

With high probability all physical skinny trees have a strict correct majority; (1) then supplies a simultaneous strict nullspace property for every kernel vector and all corruption amplitudes. This is not just recovery of one fixed homogeneous direction.

## 3. Sharper explicit 10 percent bound by one-level exact exponential moment

The elementary tree counting bound can be improved without any new raw experiment, using the standard recursive minimum-cost skinny-tree calculation. Let a material have cost Z=+1 if uncorrupted and -1 if corrupted. A tree has strict correct majority if and only if its total cost is positive. For iid error rate p=1/10, define X_t to be the MINIMUM total cost of a skinny subtree of depth t rooted at a nonroot material with one incident row excluded as its incoming row. In a full degree-three tree of this depth, the recursion is

    X_0=Z,
    X_{t+1}=Z+min(X_t^(1),X_t^(2))+min(X_t^(3),X_t^(4)),

where the four subtrees are independent identically distributed and independent of Z. This follows because there are two forward rows, each with two candidate material children, and the full underlying local neighborhood is an actual tree. For the actual root there are three forward rows instead of two, giving

    R_k = Z + min(X_{k-1}^(1),X_{k-1}^(2))
            + min(X_{k-1}^(3),X_{k-1}^(4))
            + min(X_{k-1}^(5),X_{k-1}^(6)).

Its value is the minimum over every allowable skinny tree of depth k at that root. Independence of all child subtrees here follows from 4k<g and independent material marks; we do not assume independence of different root neighborhoods.

Take r=5/2>1 and M_t=E[r^(-X_t)]. Direct exact computation for Z gives

    m0=M_0=(9/10)*(2/5)+(1/10)*(5/2)=61/100.
    
The minimum of two independent copies of Z is -1 with probability 1-(9/10)^2=19/100, and +1 otherwise. Hence

    m1check=E[r^(-min(Z_1,Z_2))]
            =(81/100)*(2/5)+(19/100)*(5/2)=799/1000,
    M_1=m0*m1check^2.

For all subsequent depths, r^(-min(X,Y))=max(r^(-X),r^(-Y))<=r^(-X)+r^(-Y), so M_{t+1}<=4 m0 M_t^2. Put a_t=4 m0 M_t. Then a_{t+1}<=a_t^2, and the exact one-level starting value is

    a_1 = (2*m0*m1check)^2
        = (48739/50000)^2 <1.

Thus for t>=1, a_t<=a_1^(2^(t-1)). Root probability is bounded by

    Pr[R_k<=0] <= E[r^(-R_k)]
               <=m0*(2M_{k-1})^3
               <=(1/(8m0^2)) a_1^(3*2^(k-2)), for k>=2.   (3)

All constants are explicit rational numbers. This is just Markov's inequality using the nonnegative exponential cost, plus the exact first-level calculation and a conservative recursion afterward. Union over N roots, with 2^k=Omega(2^(g/4)), shows the event of any nonpositive skinny tree has probability tending to zero superpolynomially on any actual logarithmic-girth family. This also holds for independent nonidentical error probabilities at most 1/10 by coupling to iid 1/10, since decreasing marks can only increase every tree's minimum cost. In fact the sufficient girth condition for this probability bound is simply 2^k/ln N tending to infinity.

Therefore the supplied noisy-reference exact-repair theorem holds for **any constant independent corruption probability at most 10 percent** on these actual cubic high-girth graphs, with arbitrary amplitudes on the realized support, and with no dependence of this 10 percent rate on the girth coefficient. If the marks are iid 1/10, the number of errors is linear in N with high probability. The rate is a sufficient rigorous lower bound on correctable independent noise, not an optimal threshold or a uniform adversarial-error fraction.

## 4. Mechanical support test and exact actual affine decoder

For a specified potential error support B, maximize its occupancy (or minimize its +/-1 cost) over every actual skinny tree by a direct dynamic program on oriented (material, incoming row) states. Put s_v=1-2*1_B(v). A nonroot subtree value at depth zero is s_v; at depth t+1 it is

    F_{t+1}(v,r_in)=s_v + sum_{r incident to v, r!=r_in}
                            min_{u in r, u!=v} F_t(u,r).

The final root value uses all three incident rows. At each level these are O(N) states and constant-size operations; the girth premise ensures actual distinct subtrees, so this exactly checks every tree and not merely a relaxation. Positive minimum over roots certifies the strict local-majority condition and hence (1). The maximum occupancy supplies the quantitative theta=s/T_k directly. This known-support test is not an algorithm for recovering the true support.

For any supplied rational observation b=x*+e with Ax*=1 over R and e supported inside a set satisfying (1), for h nonzero in K the triangle inequality gives

    ||b-(x*+h)||_1 >= ||b-x*||_1-||h_B||_1+||h_{B^c}||_1
                     > ||b-x*||_1.

Therefore the ordinary rational LP minimize sum_i z_i subject to Ax=1, z_i>=x_i-b_i, z_i>=b_i-x_i has unique optimizer x*. This is deterministic polynomial time in the physical input and rational b; it does not require B, the true x*, or the stationary weights. When the true affine point is an exact binary word, the resulting actual row and bit verification gives native exact YES with weight N/3. If no Boolean exact optimizer is verified, global output is UNKNOWN. With arbitrary real amplitudes rather than rational inputs the mathematical uniqueness remains true, but ordinary exact finite bit complexity is asserted only on rational input. In the independent support regime these conclusions hold with the high probability proved in Sections 2–3 over the random support, uniformly over all allowed amplitudes conditional on it.

The previous robust-tail inequality remains available for any quantitative support bound theta<1/2 from (1): for b=x*+e+w with e supported on B, every affine LP optimum x_hat satisfies ||x_hat-x*||_1<=2||w_{B^c}||_1/(1-2theta), by comparing l1 objectives on B and its complement. Threshold rounding if x* is Boolean has Hamming error at most twice this bound, and a second independently certified sparse-support LP repair may recover exactly.

## 5. Provenance and restriction

Classical skinny-tree/local-optimality LDPC LP decoding is due to prior literature, notably Arora, Daskalakis and Steurer, *Message-passing algorithms and improved LP decoding*, STOC 2009 / IEEE Transactions on Information Theory 58(12), 2012; primary author PDF https://www.dsteurer.org/paper/lpdecoding.pdf (local optimality and skinny-tree decomposition; probabilistic analysis on trees in Section VII). The binary parity-code local optimality and recursive exponential-moment analysis are known principles and are explicitly credited, not claimed novel in general. The application here is the direct actual native **real** zero-sum kernel sign-flow and affine l1 recovery of arbitrary rational-amplitude corruption on the support, including exact-one Boolean words. The prior C3 stationary path proof was elementary; this note makes the branching local-majority application and explicit constants equally transparent. No assumption of a GF(2) codeword on the error support.

Nothing here provides an independent corrupted reference to an arbitrary exact YES target. A legal deterministic seed with D=2 may be Hamming distance N/3 from every exact target even on actual expanding logarithmic-girth instances, as separately proved, and does not meet the independent-noise premise. Nor is there an asserted arbitrary correlated error or all adversarial 10 percent recovery guarantee. This is a scoped exact repair result, not a general fixed-gap solver and not a QP/BPP proof.
