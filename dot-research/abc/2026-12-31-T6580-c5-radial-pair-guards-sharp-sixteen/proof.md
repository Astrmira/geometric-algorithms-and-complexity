# Common-origin paired-ray guards: sharp sixteen-site maximum transversal 11, equal-product density, and a variable-radius five-ray template exclusion

This complements the earlier sharp dimension-dependent radial-ray packets. All labels are distinct. A safe five is a five-subset containing no strictly isolated ordinary Euclidean ball trace of size three of the full stock. More generally a safe k-set contains no such triple. Equivalently, the minimum three-trace transversal has size N-alpha, where alpha is the maximum safe-set size. The universal free sixteen-point H(16,3) remains 11 or 12; this packet proves exact bounds for special radial pairing families only.

## 1. Balanced affine dependence: missing triple among six actual R^3 labels

Let P be any six distinct points in R^3, and let h be any fixed height function on these sites. Consider ordinary affine-minus-h scores f(p)=a·p+b-h(p). The vector space of affine dependence coefficients lambda, defined by sum lambda_i=0 and sum lambda_i p_i=0, has dimension at least two: six unknown coefficients and at most four independent equations.

There exists a nonzero lambda with at most three positive and at most three negative entries. Indeed the unit sphere in the nonzero dependence space is connected (dimension at least one). If no balanced dependence existed, its sphere would be the union of the open set of vectors with >=4 positive entries and the open set with >=4 negative entries. These two are disjoint because there are only six labels; each is nonempty since sign reversal interchanges them. This contradicts connectedness. Every nonzero dependence has both signs because its coefficients sum to zero.

For this dependence the weighted score identity sum lambda_i f(p_i)=-sum lambda_i h(p_i) is a fixed scalar independent of a,b. If its value is nonpositive, selecting all positive coefficients and excluding all negative coefficients is impossible: strict signs would make the weighted sum strictly positive. If its value is nonnegative, the reverse selection is impossible for the same reason. In either case the impossible selected side has at most three labels and can be enlarged to exactly three using labels with zero coefficients, as the opposite side has at most three and the stock has size six. Thus at least one actual triple is not separable by any such affine-minus-h score. Taking h=||p||^2 gives an absent ordinary-ball triple. This standard elementary balanced argument is also valid for any seven points in R^4: the affine dependence space still has dimension >=2, and the two open sets with >=4 entries of the same sign are still disjoint since 4+4>7. In each case the absent selected side fits into an exact triple. The only assumption on h in this lemma is that it is one fixed function.

In the independent control code, two exact rational affine null vectors are constructed by Gaussian elimination, and a balanced nonzero vector on their span is obtained by enumerating all coordinate-zero roots of the one-parameter line and intermediate values, as well as its direction at infinity. All null equations, the fixed height scalar, and the resulting forbidden selected sign are verified exactly.

## 2. Radial pair scalar comparison

Fix O=0. A radial pair consists of two points on the same positive ray t u, with 0<a<b, and u a unit vector. Distinct pairs need not lie on distinct rays. The pair labels do not overlap. For a ball center c and squared radius rho^2, write R=||c||^2-rho^2. The difference of the two appropriately weighted scores is

    b f(a u) - a f(b u) = (b-a)(ab-R).

Hence a ball trace selecting the inner (near) label and excluding its paired far label requires R<ab. A trace selecting the outer (far) label and excluding its near partner requires R>ab. Both are strict, so equality cannot permit an opposed selection. Define W_j=a_j b_j for pair j. If a direction vector of arbitrary norm is used, its physical coefficients t give W_j=||u_j||^2 a_j b_j in the same physical units.

The argument extends to affine-minus-any-fixed-convex-height scores. In that case the threshold for a pair is the negative extrapolated secant-height intercept relative to h(O), namely

    W(a,b)=h(O)-[b h(a u)-a h(b u)]/(b-a),

and R=-f(O). The same weighted difference has sign W(a,b)-R. Nothing in the guard argument requires distinct or nondegenerate thresholds.

## 3. Any eight radial pairs have a safe five; exact sharpness in R^3

Suppose the sixteen labels are grouped into eight radial pairs about one origin, with arbitrary individual near/far distances and arbitrary directions. Sort their scalar thresholds W_1<=...<=W_8. Take the six near labels from the first six pairs. Section 1 guarantees some absent triple Q among those six, which is also absent on the full stock if a triple contained in that substock were to be a full trace. Form S from Q and the two far labels from pairs 7 and 8.

Every triple of S involving both orientations, if a true trace, would select a low-threshold near label and a high-threshold far label but exclude their respective partners. This imposes R<W_low<=W_high<R, impossible. There are only two far labels in S, and the only all-near triple is the excluded Q. Therefore S is safe. The reverse argument using the six far labels of pairs 3..8 and the two near labels of pairs 1,2 gives another safe five (orientation counts three-far/two-near instead of three-near/two-far). The upper bound works for affine-minus-one-fixed-height scores too by the weighted threshold identity and the balanced lemma. It is an actual restricted-class exclusion, not a generic H(16,3) upper.

**Sharpness for balls.** The supplied literal physical stock sharp8.txt has eight ray vectors and their positive coefficients in sharp8-parameters.txt. All sixteen integer coordinates are precisely the specified coefficient times that ray vector, all labels are distinct, and the two positive coefficients on each ray differ. Its exact ordinary triple catalogue has 156 traces, 234 safe fives, and zero safe sixes. Therefore the greatest possible minimum three-trace transversal in this eight-radial-pair model is exactly 16-5=11: Section 3 gives alpha>=5 for every stock, and this one has alpha=5 exactly.

sharp.py independently computes the full physical catalogue by compatible extreme score rays and by the support-minimal signed circuit alternative (12,068 exact circuits), confirms actual squared-distance comparisons for all 156 literal rational ball witnesses (2,496 individual selected/excluded distances), and exhaustively checks the 8,008 six-subsets each has a literal three-trace. It also reconstructs all 234 safe five masks. These are independently verifiable numerical certificates for a geometric existence result, not a numerical optimum claim.

We additionally give actual generally unequal-product rational controls and explicit balanced-dependence witnesses in verify.py. The variable-product control has 133 true three-traces, 532 safe fives, and the two sorted-guard safe fives exactly certified by balanced affine dependencies.

## 4. Equal-product radial pairs: quantitative actual safe-five lower bound

If there are m>=6 disjoint pairs of common product W, then every strict trace involving both selected near/far orientations from different pairs, with opposite partners outside the selection, is impossible regardless of ray directions or the actual individual radii. Among the m near labels, every six-subset has an absent triple by Section 1, and similarly among the m far labels. Let a_near and a_far count those absent triples in the two restrictions (counting only absent traces of the side-restricted stock also suffices).

For each such absent near triple, select any two far labels from pairs not used by the triple. Mixed triples are impossible by the strict opposite inequalities in R, and the selected near-only triple is absent. Hence every one is a safe five of the full stock. Its label orientation identifies the three underlying near labels, so these predicted safe fives are all distinct; the reverse side produces disjoint choices with three far labels. Thus at least

    (a_near+a_far) binom(m-3,2)

safe fives exist. Elementary double counting of six-sets gives a_side>=ceil(binom(m,3)/20). In particular m=6 already forces a safe five, in fact at least 6 distinct safe fives.

For m=8, improve a_side>=4. Any two labels fail to meet all the absent triples because their unselected six-label complement contains an absent triple. If at most two absent triples exist, a two-label hitting set exists. If exactly three exist and any two intersect, their common label plus one label of the third is a two-label hitting set. Three pairwise disjoint triples would need nine labels, impossible on eight. So at least four absent triples occur on each side, giving **at least 2*4*10=80 distinct safe fives** in every sixteen-label equal-product radial-pair stock.

The exact replay control with common product 1 uses eight distinct rational unit ray directions, positive inner parameters below 1, and outer parameters their reciprocals. It has 115 actual ordinary three-traces and 783 safe fives. There are at least 24 absent triples on the near side and 38 on the far side when catalogue absence on the full stock is used, and the mixed-guard construction directly verifies all 620 corresponding five-sets on this stock. Here full-stock absent side triples can be used directly too; the universal lower bound was proved even using absence on the side restrictions. The replay compares all literal true traces with the independent signed-circuit oracle, not an abstract common threshold.

An equal-product pair is exactly an inverse pair under the sphere inversion of squared radius W centered at O. Thus the m>=6 inclusion and m=8 density statements apply to inversion-paired finite stocks without any large-scale separation, interior-point hypothesis, or nonparallelity assumption. This does not claim ordinary ball catalogue invariance under inversion.

## 5. Variable-radius common-product plus one long ray: a new exact-dimensional exclusion

Let r>=5, k=r-1. On k disjoint radial pairs let every pair have equal product W but entirely arbitrary individual near/far distances. In addition, place four labels of radii d_1<d_2<d_3<d_4 on one special ray, with d_2*d_3=W, and omit the apex. Or place three labels d_1<d_2<d_3 with d_1*d_2=W, and include the apex O. Thus there are 2r+2 labels. As in the higher-dimensional template, the near group consists of all k inner short labels plus d_1,d_2 (or d_1 and O); the far group consists of the k outer short labels plus d_3,d_4 (or d_2,d_3). Each group has r+1 labels.

**Claim:** if this stock had no safe five, every within-group triple would have to be an actual ball trace. The proof uses only scalar threshold comparisons and thus does not assume equal near or equal far actual radii. In particular a singleton long label has its radius-product interval on the prescribed side of W. This follows from successive adjacent products. The two near long labels if both selected have upper threshold d_1 d_3<W; the two far long labels if both selected have lower threshold d_2 d_4>W. With apex, the near special pair (d_1,O) has R<0, and the far special pair has lower threshold d_1 d_3>W. To derive the pair thresholds, compare the more distant selected long label to the earlier excluded label, or the nearer selected label to the later excluded label, using the same weighted score difference.

For a requested within-group triple add two opposite-group labels to make a five-set. If the triple has three short labels, use an opposite short singleton from a fourth unused pair, and one opposite long singleton (not O). If it has two short labels and one special, use two opposite short singletons from the two other short pairs. If it has one short label and both specials, use two opposite short singletons from any two distinct unused short pairs. In each case no short pair is fully selected, opposite-oriented short labels cannot be mixed, and the long singleton or pair (or apex) is restricted to its indicated side as above. If S contains O, any triple selecting O requires R<0 and cannot contain a far singleton. Hence all the mixed-orientation triples are impossible; there are only two opposite-side labels. The designated within-group triple is the only possible three-trace contained in this five-set. No-safe-five would force it to be actual.

For R^3 and r>=5, each of the groups contains at least six labels. Section 1 gives an absent exact triple among any six of them, contradicting the claim. Thus this common-product, variable-radius long-ray family **always has a safe five in R^3**. The argument also applies in R^4 for r>=6 because the group then contains at least seven labels and Section 1 covers R^4 seven-point missing triples. These exclusions do not assume that the near or far layer is cospherical. They are stronger than the equal-radius-template Radon impossibility in the previous fixed-six-dimensional packet, but they retain the common product and the specified long-ray central threshold precisely. They do not imply that all five-ray twelve-site stocks have safe five; unequal product pairs and arbitrary long-ray parameters are not covered.

The two physical variable-radius controls in verify.py use four rational unit short rays with nonconstant near radii and respectively common products 6 and 2; the long ray has coefficients 1,2,3,4 or 1,2,3 with the apex. Their exact true three-catalogues have respectively 61 and 63 triples and 67 and 63 safe fives. Each group-side absent triple is supplied by a rational balanced dependence and then extended with the two specified opposite labels to a verified full-stock safe five. Independent score-ray and signed-circuit oracles agree completely.

## Reproduction

Python standard library only. Run from the packet directory:

    python verify.py
    python sharp.py

Both scripts use the supplied core.py and circuits.py. The exact 16-site sharp stock coordinates and ray factors are literal input text. All exact output catalogues, squared-distance witness checks, and exhaustive five/six-subset certificates are reproducible and their bytes/SHA are pinned in manifest.json. The larger outputs are regenerated from the source. Free H(16,3) remains unchanged.
