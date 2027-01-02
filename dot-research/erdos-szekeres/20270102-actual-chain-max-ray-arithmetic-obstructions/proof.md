# Actual chain-max chamber rays: minimal nonbinary ray, exponential coordinate growth, and unbounded genuine cross-role gcd

## Setting and meaning

For one weighted increasing role with two strict stage orders, sort roots by its input score. Its output-rank permutation is p. The full role chain table L(i,j) selects maximum weights of increasing chains with first input rank≥i and last output rank≤j. The **chain-max selection chambers** are the nonnegative polyhedral cones choosing one maximizer for every rectangle. At a strictly positive weight vector, the minimal face span is determined by all actual maximizing-chain ties, i.e. homogeneous equations given by differences of incidence vectors of maximizing chains. It has dimension one (a positive extreme ray of each containing selection cone) exactly when these tied difference rows have rank n−1. We use primitive integer positive rays, normalized by coordinate gcd one.

The following shows that the arithmetic obstructions identified in the preceding trilinear relative-face minimizer theorem are genuine and unbounded, within actual planar score geometry. In particular one cannot prove weighted count merely by assuming binary rays or by a universal small denominator bound.

## 1. First actual nonbinary positive ray occurs at four roots

Take the output rank permutation p=(3,1,2,0), zero-based, input labels 0,1,2,3. It is realized by actual role0 stage scores (a,c)=(0,3),(10,1),(20,2),(30,0), with d=-a-c. Set positive weights (w0,w1,w2,w3)=(2,1,1,1) for this one role (subscripts here are root labels).

The whole rectangle has a largest singleton weight w0 equal to the increasing two-root chain weight w1+w2. For the rectangle starting at root1 and ending at its output rank1, only root1 and root3 compete, so their unit weights tie. For the rectangle starting at root2 and ending at its output rank2, root2 and root3 tie. Thus three actual maximizing-chain equalities

    w0=w1+w2, w1=w3, w2=w3

are independent and their common positive solution ray is the displayed primitive (2,1,1,1). This is a genuine extreme ray with strictly positive root weights, not an abstract arbitrary signed system.

For fewer than four roots every positive extreme ray is all-unit up to scaling. A simple argument for n≤3: if a maximizing-chain tie has unequal cardinalities with positive weights, at n=3 it must be a singleton versus a two-root chain of the other two roots (nested positive chains cannot tie, and three-root chain cannot compete with a strict superset). Its singleton weight equals the sum of the two other positive weights. No other independent tie of competing singletons involving that singleton can hold; the two comparable roots cannot tie as maximizing singletons in any rectangle containing both, since their two-root chain is strictly better. Therefore such an unequal-cardinality tie cannot give rank n−1 at n=3. Otherwise all nontrivial maximizing ties reduce to equality of root weights (two equal-length chains of size two share a root at n=3). A full-rank positive ray from these equalities has all coordinates equal. The exact exhaustive census below independently confirms this minimality.

## 2. Exponentially large primitive coordinates in arbitrary actual roles

For every m≥1 take n=2m+2, with increasing input rank, and output permutation consisting of:

- first, the singleton maximum rank n−1;
- next, m blocks of two increasing consecutive output ranks, with blocks decreasing in rank ranges, specifically block j=1..m has ranks 2(m−j)+1,2(m−j)+2;
- last, the singleton minimum rank 0.

Across different blocks the roots are role-incomparable, while the two members of each pair block form an increasing chain. Assign weights

    (2^m, 2^{m−1},2^{m−1}, 2^{m−2},2^{m−2}, ..., 1,1, 1).

The initial singleton ties the total weight of the first pair block in the whole rectangle. For either member of a pair block j<m, choose the rectangle with input cutoff at that member and output upper cutoff at that member's own rank. This includes that member but not its sibling (the sibling is either earlier input or higher output), includes all later blocks, and excludes all earlier blocks. Its singleton weight equals the total of the next pair block, while all further blocks have smaller or equal total. These are actual maximizing ties. At the last pair block the same rectangles tie each member to the final singleton. The ensuing n−1 equations recursively force all weights to be the displayed multiples of the final singleton, proving rank n−1 and a primitive extreme ray.

This is readily realized with a_i=10n i, c_i=p_i, d_i=-a_i-c_i. All three stages are strict. If required, arbitrary small generic rational perturbation removes three-collinearity without changing either role order or its exact chain ties. Thus largest primitive coordinate can be 2^m=2^{(n−2)/2}. No universal bound on primitive coordinates can be inferred from small examples.

## 3. Unbounded coordinate-product gcd for TWO roles of ONE actual stock

For every integer k≥2 construct an actual stage stock of n=2k+2 labeled roots as follows, with C=1000k.

High group H_j, j=0,...,k:
    a=10j,
    c=C+100k when j=0, and c=C+k−j when j≥1.

Low group L_i, i=1,...,k:
    a=10(k+i+1), c=i.

One final sentinel s:
    a=10(2k+2), c=-100k.

In every case d=-a-c, so these are actual planar coordinates (a,b=-d). All three stage orders are strict. The increasing-a input order of role0 is H_0,...,H_k, L_1,...,L_k, s. Its c output order first has k+1 decreasing high ranks, then an increasing block of k low ranks, then the minimum sentinel. More precisely the output permutation is

    (2k+1,2k,...,k+1, 1,2,...,k, 0).

For role1=(c,d), the input order is s,L_1,...,L_k,H_k,...,H_1,H_0. The first k+1 roots have strictly decreasing d values (the sentinel has d=80k−20 and the low group decreases thereafter), all larger than the high group's d values. Among H_j with j≥1, d=-C-k-9j increases as j decreases; H_0 has still smaller d. Its output permutation is therefore EXACTLY the same displayed p.

For this p, the vector with weight k on the first k+1 singleton high roots, and weight 1 on each of the last k+1 roots, is a positive primitive extreme ray. Proof: all high roots are pairwise incomparable and incomparable to the low chain; in the full rectangle every high singleton ties the k-member low chain. Thus all high weights equal that chain sum. Each member of the low increasing block ties the final singleton in the rectangle starting at that member and with its own output upper cutoff: the earlier siblings are excluded by input and later siblings by output. These are all maximizing comparisons. The resulting (k+1)+k=2k+1 independent equations force the one-dimensional primitive ray.

Map these two role-specific rays back to the actual root labels of the single constructed stock. Role0 assigns weight k to H and 1 to low+sentinel; role1 assigns weight 1 to H and k to low+sentinel. Hence EVERY coordinate product of the two primitive rays is exactly k, and their coordinate-product gcd is k. The gcd is unbounded. This directly applies to the lattice denominator obstruction when the third role's span is unrestricted. It shows that no constant bound, nor a universal gcd=1 assertion, is valid even for two positive ray faces jointly arising on an actual additive planar stock. As above generic rational perturbation preserves all stage rank orders and the actual positive-ray ties.

For k=2 this gives a six-root example. Another independently found actual six-root stock is

    (a,b)=(34912,71374),(16233,76986),(10746,84409),
          (32166,79959),(93346,6059),(32851,67196).

Its role0 and role1 output-rank permutations, in their respective sorted input orders, are both (5,4,3,1,2,0), primitive rays in sorted order (2,2,2,1,1,1). In the same actual root label order these are respectively (1,2,2,2,1,1) and (2,1,1,1,2,2); their coordinate products all equal 2. The explicit parametric family proves the phenomenon unbounded, not just finite.

## 4. Exact exhaustive census of all positive rays through n=6

For each permutation, enumerate every rank rectangle and every inclusion-maximal increasing chain it admits. At positive weights, every weight-maximizing chain is inclusion-maximal (adding a positive member would otherwise improve it). Record all pairwise difference rows of indicator vectors of those chains, deduplicating up to sign. Every positive extreme ray has n−1 independent actual maximizing-chain equality rows, hence is among the one-dimensional nullspaces of some n−1 independent rows of this finite candidate list.

Conversely for each such row selection compute its null vector via signed exact integer minors, require all entries have the same strict sign, and divide by their gcd. Recompute the actual maximizing chains at this candidate weight vector, then accept the primitive ray iff the actual maximizing-chain tie rows have rank n−1. This last check avoids accepting inactive hypothetical ties. It is exhaustive for all strictly positive extreme rays of all role selection chambers (vertices with zero weights are intentionally outside this census).

All determinants for null vectors use exact integer Bareiss elimination. Rank tests on the {-1,0,1} row matrices are exact modulo the prime 1009: every possible square minor has order at most 6 and absolute value at most 6^3=216 by Hadamard, strictly below that prime. Thus a nonzero minor cannot vanish modulo the prime, and modular rank equals rational rank. The elimination multiplies the entire row by a nonzero pivot before subtracting a suitable multiple of the basis row, with residue arithmetic, preserving exact rank.

The full positive-ray census counts permutation/ray pairs (not just distinct coordinate vectors):

    n    permutations    positive rays    nonunit rays    max primitive coordinate
    2         2                 1               0                    1
    3         6                 2               0                    1
    4        24                 6               1                    2
    5       120                27              10                    3
    6       720               184             110                    4

Every positive primitive ray through this census has at least one coordinate equal to one. This last observation is ONLY a finite census, not a general theorem. The exponential family above also has ones, so it does not settle whether a general positive ray must have one.

A separate exact count of divisor multiplicities for n≤5 shows maximum number of even coordinates respectively 0,0,1,2 at n=2,3,4,5, and maximum multiples of 3 respectively 0,0,0,1; the largest values are at most 3. Consequently for ANY two positive primitive rays at n≤5 (even arbitrary separate role permutations), no prime can divide all coordinate products: to cover each coordinate with a factor divisible by that prime, the combined counts would have to be at least n, which these maxima exclude. Our actual two-role k=2 family at n=6 is therefore smallest in strictly positive-ray dimension for the pair-coordinate-product gcd obstruction.

These are exact enumerations of individual role permutations. Every individual permutation is realizable as two stages of an actual additive stock by spacing one score order sufficiently, so none of the individual census is a relaxation of single-role geometry. The simultaneous two-role family is proved separately by actual coordinates, not by arbitrary independent choices from the census.

## 5. Reproduction and limitation

Three checkers reproduce the exact positive-ray census, its small-size prime divisor support maxima, and both explicit arithmetic ray families. The family checker verifies the actual two-role order/chain maxima and coordinate products for k=2,...,40 (n≤82, gcd up to 40), and exponential single-role patterns for m=1,...,26 (n≤54, largest primitive value 67,108,864). Independence of their specified maximizing-chain tie equations is analytic as above.

These are arithmetic obstructions to a simplistic lattice-denominator proof of the direct weighted count. They are NOT low-ratio weighted counterexamples; no inequality violation V<Q is asserted. The genuine extremal minimum theorem remains correct, but possible denominator gcds cannot in general be bounded by a constant or set to one by assuming generic total unimodularity.