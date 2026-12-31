# An unrestricted three-dimensional open neighborhood with exact three-trace transversal 11

The preceding two packets proved sharp maximum transversal 11 on the restricted common-origin eight-radial-pair model and a positive arbitrary-coordinate perturbation radius preserving two specified safe fives of its actual sixteen-point sharp witness. This addendum strengthens the latter to an exact value throughout an explicitly quantified unrestricted neighborhood: every distinct sixteen-site stock in the componentwise cube below has maximum safe-set size exactly five, hence minimum exact-three-ball-trace transversal exactly eleven. No pairing is required of any perturbed stock. This is a local open set of exact outcomes, not a proof that the free maximum H(16,3) is eleven.

## Original physical stock and negative guard

Use the sixteen integer positions in sharp8.txt, identical to the previous paired-ray files, scaled by their maximum absolute coordinate L=11005365421582, so max_i ||p_i||_infinity=1. The previous robust packet abc-c5-radial-pair-robust contains exact certificates for two five-subsets S_0=(2,5,9,10,14) and S_1=(0,2,7,8,10). Its ten dual-XX.json shards give 180 exact nonnegative cone combinations, independently verified by its dual_verify.py, establishing that neither five-subset contains any ordinary-ball three-trace throughout a closed componentwise perturbation cube of rational radius epsilon_dual from dual-header.json, approximately 1.6782852709354447e-5. The identical dual-header.json is present here to specify the dependency; verification of that bound is in the preceding packet, not merely assumed from a number.

## Strict positive trace margins

Write a normalized homogeneous ordinary ball score

    f_i=A·p_i+B-C||p_i||^2,   C>0,
    max(|A_1|,|A_2|,|A_3|,|B|,|C|)<=1.

For a designated triple T, sign_i=+1 when i in T and -1 otherwise. If m_T=min_i sign_i f_i is strictly positive then the actual ordinary ball with center A/(2C) and squared radius ||A/(2C)||^2+B/C realizes this triple. The squared radius is positive from any selected score. If every coordinate of every point is perturbed by at most epsilon<=1, a score moves by at most E epsilon with E=6+2 max_i ||p_i||_1, by the explicit affine and quadratic estimate proved earlier. Hence the same fixed physical ball realizes the same strict triple despite arbitrary site perturbation whenever epsilon<=m_T/(2E). The factor two leaves strict margin even on the boundary of the perturbation cube.

The original sharp stock's full literal ordinary three-trace catalogue contains 156 triples (the preceding sharp packet independently established this by both exact score rays and signed circuits). We construct one explicit rational normalized strict score for every one of those 156 triples. Numerical linear programming was used solely to suggest bounded score coefficients maximizing a strict margin; the returned decimal coefficients were interpreted as exact fractions, adjusted when necessary to have C>0 and rescaled to unit infinity norm. Every resulting coefficient and every margin is checked directly over rational arithmetic in verify.py; no optimality of the numerical search is claimed or needed. In particular a rational score with a sufficiently positive margin is accepted regardless of how it was discovered. The optional script discover.py describes this discovery step; it is not required for certificate verification.

The six score-XX.json shards contain all 156 exact normalized score vectors, their exact positive margins and protected radii. The standard-library verifier independently checks every one of the 2,496 original signed scores as well as the corresponding actual physical squared distances of each reconstructed rational ordinary ball (2,496 explicit selected/excluded checks). It also computes each margin and its radius m_T/(2E) again, from the actual points and coefficients rather than trusting the stored values.

## Full coverage throughout the same open neighborhood

The minimum protection radius over all 156 witnesses is the following exact fraction (also in score-header.json):

    epsilon_cover = 176643597182689734688870038272896427576087
                    /287967280895305501058345490000000000000000000

approximately 6.13415512462025e-7 in normalized coordinate units. For this stock, exhaustive verification of all 8,008 six-subsets confirms each contains at least one of the 156 actually witnessed triples; the minimum over six-subsets of the maximum witness protection radius among its triples is precisely the displayed epsilon_cover for the certificate choices. One limiting six-subset is (0,2,3,9,10,13). This is a bound furnished by the supplied witnesses, not a claim about the largest possible geometric neighborhood or exact optimal score margins.

Take epsilon=min(epsilon_cover,epsilon_dual)=epsilon_cover. Since all 156 balls remain valid throughout this whole closed componentwise epsilon cube, all six-subsets remain covered by exact three-traces, so no safe six exists. Simultaneously the two exact-negative-guard certificates from the previous packet preserve their safe fives throughout the larger epsilon_dual cube, so at least one safe five exists. Thus each such perturbed stock has maximum safe-set size exactly five and minimum transversal size 16-5=11. The verifier also checks that the minimum original pairwise infinity distance exceeds 2 epsilon, ensuring all arbitrary perturbed sixteen labels in the cube remain distinct. This is a full-dimensional open family in ordinary R^3, with no common-origin or ray incidence assumptions on the perturbations. We do not need or claim absence of new true triples outside the original catalogue.

## Exact physical controls and reproduction

Run python verify.py from this packet directory. It uses only Python standard library exact fractions, validates all 156 score witnesses, all 8,008 six-subsets, and the epsilon arithmetic and distinctness condition. It then constructs two rational arbitrary-coordinate perturbations inside the closed protected cube. The first two original pair supporting lines are skew in each actual perturbed stock, established by a nonzero exact scalar triple determinant, so the old common-origin paired representation is not retained for those pairs. An independent exact score-ray catalogue and the support-minimal signed circuit oracle are both computed on each perturbed stock; all 156 earlier true traces remain and both protected five-subsets still contain none. Every six-subset is physically covered. The exact reproducible output replay.json records actual perturbed coordinates and counts. The proof of the negative guard is verified separately using the cited preceding packet, with the identical source integer stock and exact dual header.

Manifest pins all supplied sources, data shards and the generated replay output. This is an explicit unrestricted open-neighborhood exact-value result; it does not exclude other sixteen-point stocks from having no safe five and hence does not settle the free H(16,3).
