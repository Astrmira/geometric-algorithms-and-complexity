# Robust unrestricted-coordinate neighborhoods of the common-origin paired-ray guard

The previous paired-ray theorem proves that every ordinary-ball stock of eight inner/outer pairs along rays from one origin has a safe five, with sharp maximum three-trace transversal 11 in that restricted class. This packet strengthens the exclusion to a genuinely open neighborhood under arbitrary independent three-dimensional site perturbations, when some natural nondegeneracy conditions hold. The perturbations need not continue to lie on concurrent rays or preserve the pairing geometry. This is an open local family result, not a proof of free H(16,3).

All signs are strict for a realized ball trace. We write the homogeneous score as

    f(p)=A·p+B-C||p||^2, C>=0,

where actual ordinary balls have C>0 after any positive rescaling. A nonzero weak sign witness is a nonzero real score coefficient vector with C>=0 and the designated selected/unselected scores merely nonnegative/nonpositive. For the robust conclusion we exclude even these weak scores.

## 1. Conditions for the robust paired-ray theorem

Take O=0 and present each pair as v_i, t_i v_i, where v_i is a nonzero inner position and t_i>1. Its physical product is W_i=t_i ||v_i||^2. Sort the pairs by W_i. For the first version take the six lowest-product inner labels and the two highest-product outer labels. Let Q be a three-subset of those first six such that a balanced affine dependence lambda on those six labels supplies the missing strict triple, as in the preceding packet. We impose the following checkable conditions:

1. The two product blocks have a strict gap G=min W_high-max W_low>0.
2. On the six-label bank, sum lambda=0 and sum lambda p=0, every positive coefficient is on Q and every negative coefficient is outside Q (zero coefficients are unrestricted), and Delta=sum lambda ||p||^2>0. This is the orientation for which Q is a forbidden ball trace.
3. The support of lambda affinely spans R^3.
4. Every one of the nine mixed three-subsets of the five S=Q plus the two high-product outer labels uses three linearly independent ray directions v_i.

The analogous reversed version uses the six highest-product outer labels for the balanced bank, Q therein, and the two lowest-product inner labels. The same four conditions apply with the gap between these chosen low/high blocks. The reversed orientation of the missing triple is still fixed by positive Delta, not by swapping the sign of the ball score. The five labels always belong to different pairs, and no partner of a selected label is another selected label.

The balanced dependence conditions are natural and generically obtainable on a six-label bank: if every four of the six original positions are affinely independent, every nonzero affine dependence has at least five nonzero coefficients. The affine nullspace has dimension two. The connectedness argument of the preceding packet gives a balanced dependence with each sign at most three. If it has one zero coordinate, the support-five sign pattern is 2:3 or 3:2. A small perturbation within the nullspace can make the zero coordinate have the minority sign, since that coordinate is not the zero functional on the nullspace: represent its point affinely by four other points to give a dependence nonzero there. Hence some open subset of the nullspace has sign pattern 3:3. If the six lifted score rows have rank five, the linear functional sum lambda ||p||^2 does not vanish identically on the affine nullspace. It cannot vanish on the whole open subset; choose a balanced dependence there with nonzero value, and reverse lambda if necessary to get Delta>0. Such a dependence uses all six, in particular spans R^3. This is generic within the paired family, but the actual certificate below is exact and does not rely on a generic assumption.

## 2. No nonzero weak witnesses under these conditions

For a pair v and t v (t>1), the weighted difference using the inner/outer physical coefficients 1,t is

    t f(v) - f(t v)=(t-1)(B+C t||v||^2)=(t-1)(B+C W).

If the inner label is selected and the outer is excluded, weak signs require B+C W>=0. If the outer is selected and inner excluded, weak signs require B+C W<=0. A mixed triple inside S has at least one selected inner label from the low-product block and one selected outer label from the high-product block; their unselected partners are outside the triple. Since there is a strict product gap and C>=0, these inequalities force C=0 and then B=0. On every active pair, the weak opposite signs of the two sites now force A·v=0. For the three active pair directions this implies A=0 by linear independence. Hence no nonzero weak score exists.

For the unique all-one-orientation triple Q, the affine dependence gives

    sum lambda_i f(p_i)=-C Delta.

Each weighted term on the left is nonnegative under the weak prescribed signs. Since Delta>0 and C>=0, we must have C=0, and every nonzero lambda_i gives f(p_i)=0. The affine span assumption now implies A=B=0. Again no nonzero weak score exists. The conclusion applies to all ten triples inside S.

Consequently a positive robust neighborhood exists by compactness alone: normalize the entire nonzero coefficient vector (A,B,C) to have infinity norm 1, keep C>=0, and suppose arbitrarily small site perturbations permitted a strict triple trace. Take a sequence of such perturbations and a convergent subsequence of normalized scores, with a nonzero weak witness in the limit. With only ten fixed triple choices some one triple occurs infinitely often, contradicting the preceding argument. This is a qualitative robust upper bound without claiming a numerical radius.

## 3. Explicit rational analytic perturbation radius

Here and in the checker perturb each coordinate of each site by at most epsilon<=1 (infinity norm of a site's perturbation). Normalize the whole score coefficient vector as above, so each coordinate of A and B,C has magnitude at most one and C>=0. Define fixed original-stock bounds M1=max_i ||p_i||_1 and M2=max_i ||p_i||^2. Moving a point by epsilon in each coordinate changes its score by at most

    E=(6+2 M1) epsilon.

Indeed the affine change is at most 3 epsilon and the quadratic change at most 2 M1 epsilon+3 epsilon^2. Consequently under a true perturbed trace the original signed score is strictly greater than -E at every label.

Write kappa=max_i (1+t_i)/(t_i-1), Wmax=max_i W_i. For a selected low-product inner label and high-product outer label, the weighted comparison with score errors gives

    B+C W_low > -kappa E,
    B+C W_high < kappa E.

Subtracting gives C <= K_C E, with K_C=2 kappa/G. The two inequalities also give |B|<=K_B E, K_B=kappa+K_C Wmax. For any active pair, the two opposite original score inequalities give upper/lower bounds on A·v, each of absolute size at most (1+K_B+K_C M2)E; dividing the outer score by t_i>=1 cannot increase this bound. Let L_D be the largest infinity operator norm of the inverse of the 3-by-3 matrix of the three ray vectors among all nine mixed triples. Then

    ||A||_infinity <= L_D (1+K_B+K_C M2) E.

These are rational quantities if the original points are rational. Put K_mix equal to the maximum of K_C,K_B and L_D(1+K_B+K_C M2).

For Q, the strict perturbed signs imply lambda_i f(p_i)>-|lambda_i|E at every support label. Sum and use the dependence identity:

    -C Delta > -||lambda||_1 E.

Thus C <= L_1 E, L_1=||lambda||_1/Delta. Also each support term lambda_i f(p_i) is bounded above by ||lambda||_1 E, since the sum is nonpositive and every other term is bounded below by its corresponding -|lambda|E. Hence each original support score has absolute size at most L_2 E, where L_2=||lambda||_1/min_{lambda_i!=0}|lambda_i|. Choose any four affinely independent support labels, form the matrix of rows (p_i,1), and write L_A for its inverse infinity norm. Since |A·p_i+B|<=|f(p_i)|+C M2, we get

    max(||A||_infinity, |B|) <= L_A (L_2+L_1 M2) E.

Put K_Q=max(L_1,L_A(L_2+L_1 M2)). An explicit sufficient perturbation radius protecting every triple of S is

    epsilon_0 = min(1, 1/[2 (6+2 M1) max(K_mix,K_Q)]).

At this radius, any purported perturbed trace contradicts score normalization, since all its coefficients would have magnitude at most 1/2. All score signs and C sign were retained. This proves a quantitative open neighborhood of the safe five in the **full** three-dimensional coordinate space, not just within the radial-pair submanifold.

## 4. Sharp stock analytic certificate and stronger exact cone-dual radius

Use the earlier literal sixteen-point sharp radial-pair stock (sharp8.txt), scaled about the origin by its largest absolute original coordinate so that max_i ||p_i||_infinity=1. Exact balanced dependencies and ray/affine inverses are computed in verify.py, using the solver-free rational nullspace routine from paired.py. The two protected five-sets (zero-based physical labels) are

    S_0=(2,5,9,10,14),
    S_1=(0,2,7,8,10).

They are obtained from the low-six near and high-six far balanced banks respectively. Each has a strict product block gap, the correct positive-Delta missing-triple dependence with support of affine rank four, and nine mixed triples with invertible 3-by-3 ray row matrices. The individual analytic radii are approximately 1.2494181044314917e-9 and 4.886796260006082e-9 in the normalized coordinate units. Taking their minimum gives a strictly positive common radius. These values are evaluated from exact fractions and both symbolic proof and literal rational checks are supplied. verify.py evaluates this bound, and repeated true physical trace-catalogue checks on independently perturbed stocks verify both protected sets.

For a substantially stronger coordinate margin on this particular sharp stock, we supply independent **exact nonnegative cone combination certificates** for every one of the twenty triples (ten per S) and every one of the nine normalization faces of the allowed homogeneous score domain. In the coefficient order (A_1,A_2,A_3,B,C), the signed score row for label i is

    r_i=sign_i (p_i,1,-||p_i||^2)

where sign_i=+1 for a selected label, -1 otherwise. Include the additional row r_16=(0,0,0,0,1) for the nonnegative coefficient C. For each face w_j=sigma with j=0,..,4, sigma in {-1,+1} for j<4 and only sigma=+1 for j=4, we provide indices and nonnegative rational weights x_i satisfying identically

    sum x_i r_i = -sigma e_j.

At most five rows are used per face. This was discovered by a small numerical linear program, then every support and weight was reconstructed over exact fractions and verified. The optional discovery code is dual.py; it is not used by the standard-library verifier or required for accepting the result.

Dotting the identity with any normalized score on that face gives -1. Under a strict perturbed trace, every original signed physical row evaluates to greater than -E, and the added C row evaluates nonnegatively. Thus the right side -1 would be strictly greater than -E times the total **physical-row** weights. If w_max is the maximum physical-row weight sum over all 180 certificates, any epsilon <= 1/[2(6+2M1)w_max] excludes every normalization face (the right side would exceed -1/2). The exact supplied certificate yields w_max approximately 3132.636610312442 and common radius

    epsilon_dual = 1.6782852709354447e-5 approximately,

again in coordinates scaled to max absolute component 1. The exact rational value is in dual-header.json and is independently verified from every exact positive combination. The dual bound is more than four orders of magnitude larger than the elementary analytic bound on this stock. It is a sufficient lower bound on the true robustness radius, not a claimed maximal radius. It protects both S_0 and S_1 from every arbitrary coordinate perturbation inside the specified closed componentwise cube. It does not assert that the entire actual triple catalogue stays unchanged.

dual_verify.py uses only standard-library rational arithmetic; it checks every support, equality, nonnegative weight, face coverage, and the exact max weight and resulting radius. It independently evaluates the analytic bound's conditions by make() from verify.py and tests two explicit rational arbitrary perturbations within epsilon_dual/2, comparing the full true-ball trace catalogue to the independent signed-circuit oracle. The perturbations make the supporting lines of the first two original pairs skew, as proved by a nonzero exact scalar triple determinant; thus these actual controls are no longer on a common-origin collection of the original pair rays. Both protected safe fives remain. The full reproducible output is dual-replay.json.

## Reproduction and scope

The immutable original integer sharp stock is provided; it is identical to the preceding paired-ray packet. Run python dual_verify.py (standard library only) for the exact dual verification and independent physical perturbation catalogue controls. The original proof-checker verify.py is optional and checks the analytic certificate with additional small perturbation controls. Its make() function is used by the dual verifier. The ten dual-XX.json shards each contain exact weights for two triple certificates; dual-header.json states the required cube bound and inventories shards. No numerical optimization is needed for the source acceptance. The manifest pins exact files and generated output.

The quantified result is a nonempty open subset of the unrestricted sixteen-point configuration space with safe fives, distinguished from the exact radial-pair family. The sharp value 11 was proved previously only for the radial-pair class; we do not infer any global upper for H(16,3) or characterize all perturbations of arbitrary paired stocks. The analytic conditions and the specific robust radius are exactly the stated sufficient certificates.
