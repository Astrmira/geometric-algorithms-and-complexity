# Native fixed-gap frame Maurey near acquisition: rational bounded atoms, fair-sign importance domination, and deterministic pairwise-index seed compression

Frozen 2026-12-28. C3 with Graph. Pure theorem, no raw run. This strengthens Graph's deterministic frame atom enumeration and the earlier C3 measured Gaussian width support search. Under a measured small frame interval mass, gives deterministic polynomial (or quasipolynomial) native fixed-gap promise decision by finite explicit legal near candidates, with no known target and no Gaussian concentration. No universal frame-mass bound.

## 1. Verified actual frame and target-safe bounded-atom representation

Let A be the actual square cubic incidence system, N divisible by three, and native promise exact Boolean YES versus every legal binary word D_parity>=delta N for a fixed positive rational lower promise delta. Center physical vectors by h=x-(1/3)1. In the real affine box Ax=1,0<=x<=1, any true Boolean exact target has

    h* in K=ker_R A, ||h*||^2=R^2=2N/9.

We may use the full real affine box, or a verified target-existence-preserving affine restriction. In the latter case write h=h0+h', with known fixed rational offset h0 orthogonal to its remaining homogeneous real subspace K'; h0 is the orthogonal component of any particular rational affine solution. Verify all identities using original actual A and the extra proved-safe constraints. For full box h0=0 and K'=K. The construction requires that every YES under consideration retains some true target in this restricted box; arbitrary guessed pins without complete branching would not meet it. Final near candidates need not preserve these particular pins.

Choose a measured rational weighted tight frame for K':

    sum_j w_j a_j a_j^T = P_K',

with rational a_j in K', positive rational weights w_j, exact orthogonal projector P_K', and identity checked by rational arithmetic. A rational orthogonal basis with inverse squared-norm weights, or the actual coordinate frame P_K' e_i, weights1, always supplies such a verified frame; no universal small mass promised. More general rational redundant frames are allowed. Suppose we have exact actual LP measurement intervals

    l_j <= a_j dot h <= u_j

covering all h in the measured real affine box restriction (in particular every retained target). Let Δ_j=u_j-l_j>=0 and midpoint μ_j=(u_j+l_j)/2. The finite rational center

    v0 = h0 + sum_j w_j a_j μ_j

need not itself be feasible in the box. It is only a measured approximate-center candidate. For every retained true h*, the exact tight-frame expansion and interval bounds give

    h* = v0 + sum_j w_j a_j (a_j dot h* - μ_j).

Remove zero vectors or zero-width terms from the residual sampling bank (their midpoint contribution is already correctly included in v0). For each remaining j choose a positive rational upper scale s_j with

    ||a_j|| <= s_j <= 2||a_j||,

by dyadic comparisons against exact squared norms. All finite bit lengths are polynomial in the verified input frame size. Define rational atoms and nonnegative masses

    b_j = a_j / s_j,   ||b_j||<=1,
    m_j = w_j s_j Δ_j/2,
    M = sum_j m_j.

If M=0, the target would equal the known v0, so direct top-k legal rounding and verification suffices; there is no probabilistic construction needed. Assume M>0 and discard any zero-mass atoms. Let p_j=m_j/M be the known rational index probability law over n_a positive atoms. Define the following UNKNOWN target-dependent sign means for the proof only:

    theta_j = (a_j dot h* - μ_j)/(Δ_j/2),  |theta_j|<=1.

Then the target residual has the exact representing law

    h* - v0 = M sum_j p_j theta_j b_j.

Equivalently draw index J from known p and a sign σ in {-1,+1} with conditional expectation theta_J; the expected signed atom μ=sum p_j theta_j b_j satisfies h*=v0+M μ. The actual algorithm never knows or evaluates theta_j. This is the usual bounded-atom averaging principle, here applied to an actual native centered real frame with target-safe measurement intervals. The measured atomic mass M is at most sum_j w_j ||a_j|| Δ_j due to s_j<=2norm, so it lies within a fixed factor of the earlier FRAME Gaussian width upper certificate. It is NOT the true Gaussian width itself: the Gaussian support theorem may apply with a smaller actual width than this interval-mass bound.

## 2. From squared approximation to a verified legal native near word

For any supplied real or rational predicted centered vector u, form a=u+(1/3)1 and choose the W=N/3 coordinates of largest value (ties deterministically), setting their bits one and all others zero. The resulting y has exact legal weight N/3; no affine feasibility or unit box premise on a is needed.

Let x* be any true Boolean exact target, centered h*. Because the two binary words have the same weight, their false-negative set I={x*_i=1,y_i=0} and false-positive set J={x*_j=0,y_j=1} have equal size k. Pair their vertices arbitrarily. For each pair i in I,j in J, the top-k ordering gives a_j>=a_i. The real squared errors satisfy

    (a_i-1)^2 + a_j^2 >= ((1-a_i)+a_j)^2/2 >= 1/2,

by Cauchy-Schwarz and 1-a_i+a_j>=1, also when a lies outside [0,1]. Summing disjoint pairs gives

    dist_H(y,x*)=2k <= 4 ||a-x*||_2^2 =4||u-h*||_2^2.

Any native parity-bad row of y must touch some changed material from the true target; each material occurs in exactly three actual rows. Thus

    D_parity(y) <=3 dist_H(y,x*) <=12 ||u-h*||_2^2.        (1)

This is purely a guarantee from target proximity; the actual found word is always directly verified by its original row parity counts and weight. On promised NO a verified legal word of defect <delta N cannot exist. The output is a near witness, not necessarily an exact target.

## 3. Rational index approximation, independent target law and randomized fair signs

Choose integer

    q = max{1, ceil(96 M^2/(delta N))}.

Approximate the known rational index probabilities p by rational counts / Q with common denominator Q>=8 n_a q. For example round Q p_j down, distribute the remaining integer count to make total Q, and call the new law ptilde. Its total variation error is at most n_a/Q<=1/(8q): each initial count is short by less than one, the sum of these deficits is the remainder< n_a, and distributing that remainder changes total L1 by at most twice that amount. This is an actual exact finite rational computation. Mapping a uniform integer in {0,...,Q-1} to cumulative count bins gives exactly ptilde. For independent randomized sampling choose Q a power of two of size at most 16 n_a q (or any larger if convenient), so the indices are exactly sampleable from fair random bits. No exponentially precise sampling of the original rational p is required.

For the proof, temporarily use q independent draws under ptilde with target-dependent signs conditionally independent and expectations theta_j as in Section 1. The unknown per-draw mean is μtilde=sum ptilde_j theta_j b_j. Its difference from μ is bounded by

    ||μtilde-μ|| <= sum |ptilde_j-p_j| <=2 TV(p,p̃) <= 1/(4q).

Every signed atom has squared norm at most one, so the variance of its q-draw average is at most 1/q. Thus the predicted vector

    u = v0 + (M/q) sum_{r=1}^q σ_r b_{J_r}

under this proof law satisfies

    E ||u-h*||^2
       = M^2 [Var(sample average) + ||μtilde-μ||^2]
       <= M^2 [1/q+1/(16q^2)] <= 2 M^2/q <= delta N/48.   (2)

By Markov its squared error is at most delta N/24 with probability at least 1/2, giving D_parity<=delta N/2<delta N by (1).

The real randomized algorithm instead uses the SAME actual independent index law ptilde and FAIR independent sign bits. For any fixed joint index/sign sequence, the probability under the unknown target proof law is at most 2^q times its probability under the known fair law, because conditional probability of any target sign <=1 whereas fair probability is exactly1/2, with product over signs. The index laws coincide. Hence the good near-vector event just proved has probability at least 2^(-q-1) under the actual fair algorithm. This domination is exact even for target sign biases of magnitude one, and the target law never needs to be sampled.

Repeat O(2^q ln N) independent trials, compute rational u and exact legal top-k word each time, verify actual D<delta N. Success probability tends to one on retained YES, while verified affirmative output is impossible on promised NO. This is a one-sided measured randomized algorithm with time poly(N,frame,q) 2^O(q) and finite fair random sampling. If measured M/R=O(sqrt(log N)) at fixed gap, q=O(log N) so polynomial randomized time; if M/R=O(log N), quasipolynomial. The stronger deterministic construction below removes the random trials entirely while retaining essentially the same measured scale.

## 4. Deterministic pairwise-independent index seed compression

A key observation is that (2) used only the variance of the signed atom average, which needs PAIRWISE independence, not full independence among all q indices. This allows deterministic enumeration of a small index seed bank, rather than enumerating n_a^q arbitrary index choices. We still enumerate all sign bits because the target-dependent sign biases are unknown.

Choose a prime Q>=max(2,8 n_a q) and at most twice this bound (Bertrand's postulate, or handle small values directly). Deterministically find it by elementary enumeration and trial division; its numeric size is polynomial in n_a and q, so even this simple search is within the measured polynomial factor. Approximate p by counts / Q as in Section 3, with total variation <=1/(8q). Work over F_Q. Fix q distinct field positions t=0,1,...,q-1, possible since Q>=q. Enumerate all Q^2 pairs of field elements A,B, INCLUDING A=0. For each pair define index sequence

    J_t = map_to_count_bin(A t+B),  t=0,...,q-1,

where field residues 0,...,Q-1 go to the measured cumulative bins for ptilde. If A,B are uniformly independent for the proof, the q field values are pairwise independently uniform because for distinct t,s the map (A,B)->(At+B,As+B) is an invertible linear map on F_Q^2. Thus the actual integer index labels are pairwise independent with each marginal ptilde; repeated indices are allowed, and independence is a statement about the seed distribution, not about a fixed sequence.

For the mathematical existence proof again condition on the entire index sequence and take independent signs with the UNKNOWN means theta_{J_t}. For any pair of positions, after averaging over the pairwise independent indices, their signed atoms are pairwise independent: explicitly for any indices i,j and signs s1,s2, the joint probability factors ptilde_i ptilde_j times the two conditional sign probabilities, which depend only on those respective indices. Even when the same index appears twice the proof signs are independently chosen. Each signed atom has mean μtilde, squared norm <=1, and all cross covariance terms between distinct positions vanish. Therefore precisely the same mean-squared bias plus variance calculation (2) holds under this distribution of only Q^2 index seeds and conditionally biased sign choices:

    E ||u-h*||^2 <= 2 M^2/q <= delta N/48.

The distribution is finite, so at least ONE combination of an index seed pair (A,B) and a string of q signs attains squared error no more than this expectation. Necessarily that combination belongs to the explicit deterministic product bank

    all Q^2 seed pairs  ×  all 2^q sign strings.

The algorithm enumerates the entire bank, regardless of whether some combinations had zero probability under the unknown target sign law. For each combination compute the exact rational u as before, top-k select into an actual legal binary y, and verify actual native D<delta N. By (1) and the preceding existence result, on any retained YES at least one candidate has D<=delta N/4<delta N. No target, sign bias, hidden exact word or LP near optimizer is given to the enumeration. It simply covers the entire proof support with a small pairwise-index construction and all binary sign choices.

On promised NO no candidate can supply a verified legal near word, so exhaustive failure yields NO under the fixed-gap promise (with the verified target-existence-preserving restriction, if any). There is no stochastic error in this deterministic version.

The total running time is

    Q^2 2^q poly(N, n_a, q, verified rational input sizes)
      = poly(N,n_a,q,input sizes) 2^O(q),

because Q=O(n_a q). Rational center, atom scales, masses, bins, and each q-term candidate have exact bit lengths polynomial in the input frame and q. For instance one can clear common denominators of all fixed atom coordinates and weights once; each sum of q such rationals and division by q has only polynomial additional bit length. Top-k comparisons and actual row/weight checks are exact. The prime search is included in the same polynomial numeric factor. No continuous sampling or LP support-direction oracle is required after acquiring the frame and intervals.

For fixed positive gap and a verified polynomial-size frame bank, q=O((M/R)^2) plus one by R^2=2N/9. Thus:

* Measured M/R=O(sqrt(log N)) ==> q=O(log N) ==> **DETERMINISTIC POLYNOMIAL** native fixed-gap decision on this measured class.
* Measured M/R=O(log N) ==> q=O(log^2 N) ==> deterministic quasipolynomial decision.
* Measured constant M/R gives constant q, also polynomial.

This is strictly stronger at the measured complexity scale than deterministically enumerating every index sequence (n_a^q) from a usual Maurey average, which would give only quasipolynomial for q=O(log N). The pairwise construction compresses the index choices to polynomial seeds while keeping complete unknown sign coverage. It also removes the need for the randomized fair-law repetition of Section 3. It does NOT derive a small q or a favorable frame mass on arbitrary native graphs; if the actual measured q exceeds a time cap, one may return UNKNOWN instead of making an unsupported generic claim.

## 5. Measured frame scope, reuse and exact verifier

The necessary frame identity and interval data can be computed from actual rational real kernels and LPs, and can use a polynomial candidate direction bank with separately optimized nonnegative tight-frame weights if that verified backend is available (Graph's adjacent frame acquisition). The atomic mass M is measurable for any such frame, including redundant ones. The previous shared-a localized high-nullity actual carrier supplies an analytic favorable example: after actual existence-preserving private and forced pins, its orthogonal frame has one heavy shared direction and many tiny local widths, with interval half-sum mass O(R) due to repeated shared multiplicity. Thus its deterministic measured q is bounded by a constant at fixed gap, even though the physical real nullity is a positive power of N. This is a reused control, not a new raw run, and easier exact methods also solve that carrier. It illustrates scope only.

If work on several verified box cells or target-preserving branches, the same proof applies to any cell retaining a YES target. A complete solver must cover every possible YES by at least one such measured cell, or explicitly return UNKNOWN when this completeness/complexity fails. All candidate outputs are original legal words with true physical parity verification; no target-free affine box membership of u itself is needed. This directly contrasts with the prior Gaussian support method, which used actual feasible support LP optimizers; here the rational atom approximation and top-k repair form a different target-free near acquisition.

## 6. Provenance and limits

The bounded-atom empirical approximation is standard Maurey-type averaging; Graph developed the actual centered frame interval representation and deterministic all-index enumeration, credited here. C3's further ingredients are fair-sign likelihood domination for unknown target sign means and exact deterministic pairwise-index seed compression, with finite rational probability approximation and complete sign enumeration. The cardinality top-k physical D bound is the direct measured native comparison, credited jointly with Graph. No novelty claimed for generic pairwise independence, approximate Carathéodory or elementary prime-field hash constructions.

The resulting deterministic polynomial/QP claims are conditional on the explicitly measured frame mass, exact frame/interval validity and target containment; there is no theorem that all actual high-girth B2 YES instances admit such mass bounds. Small Gaussian width alone without the interval certificate is the separate probabilistic support method and does not automatically give this rational measured mass. Native gap YES output is a verified legal near word, not guaranteed exact. No general NP⊆BPP or quasipolynomial inclusion, no ETH argument and no raw experiment.
