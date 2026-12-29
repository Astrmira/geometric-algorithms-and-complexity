# C1/v5: a complete physical 24-site critical-window replay and a sharp nested-net separation

**Finite result, not an asymptotic C1 claim.** On the same 24 distinct sites of \(\mathbb R^3\), with integer coordinates of absolute value at most \(31\), the exact transversal numbers for **all** open Euclidean balls at integer thresholds in \([24^{1/3},24^{2/3}]\) are
\[
\begin{array}{c|rrrrrr}
 k&3&4&5&6&7&8\\\hline
 \tau_k&15&12&9&8&6&5\\
 \#\text{ minimum nets}&54&195&4&185&8&2 .
\end{array}
\]
This is the fixed-coordinate full-family experiment proposed by the v5 §allscales plan. Labels, every point and all counts are in `results.json`; indices start at zero. `replay.js` is dependency-free Node.js. Seed 16229 generates the configuration, with rejection only for failure of ordinary affine or lifted general position. This one instance is evidence neither of a growing sequence nor of an extremal value of \(H_3(24,k)\). It supplies lower bounds on these finite maxima, not upper bounds on them.

The two true sets of smallest nets at thresholds 7 and 8 have no nested pair. In fact every minimum 6-mark 7-net and minimum 5-mark 8-net share **at most three** labels. In moving from one to the other at least two of the five labels have to be newly selected (with a choice of both nets, two suffice). If one keeps an optimal 7-net, no five of its six marks suffice at 8. Keeping either optimal 8-net, the smallest containing 7-net has seven, not six, marks. In contrast there are **49** nested optimal pairs at the two dyadic thresholds 4 and 8; this example is not a dyadic nesting obstruction. Finite sample reuse is different from reusing or nesting the marked sets.

**Sharp nested price.** Over *all six integer thresholds on this instance*, the minimum of \(\max_k|S_k|/\tau_k\) over nested nets \(S_8\subseteq\cdots\subseteq S_3\) is \(7/6\). Below this ratio both \(S_7,S_8\) would have to be optimal, impossible. For the matching upper bound the following chain of marks works (read downwards, retaining previous marks):
- at 8: start with \(\{2,6,8,13,20\}\);
- at 7: add \(1,14\);
- at 6: add \(12,15\);
- at 5: add \(5\);
- at 4: add \(0,4,7\);
- at 3: add \(9,17,18\).

The resulting costs \(5,7,9,10,13,16\) also show the optimum *maximum additive* nesting overhead is exactly 1. These are claims about this fixed instance and window, not about the growth of this price in other configurations.

## Certification of the full trace family

Use ball coordinates \((z,b)\in\mathbb R^3\times\mathbb R\), with \(z\) the center and \(b=\rho^2-\|z\|^2\). The sign at \(p\) is that of \(\|p\|^2-2z\cdot p-b\). Any cell having a negative sign yields a physical ball of positive squared radius. The empty trace is also realized. All traces on arrangement faces can be made strict without losing any hits by slightly decreasing \(b\). Four lifted constraints have a unique intersection exactly when their four physical sites are affinely independent. We verified all \(\binom{24}4=10{,}626\) affine determinants nonzero and all \(\binom{24}5=42{,}504\) five-site lift determinants nonzero. The arrangement of the 24 site hyperplanes is simple and essential. A closure of any full-dimensional chamber has no affine line (its direction would be annihilated by all normals), so it is a pointed, nonempty polyhedron and has a vertex. At each such vertex the four on-sites admit all sixteen strict sign choices by arbitrarily small perturbations while all other signs persist. Enumerating these sixteen subsets plus the fixed interior for every physical circumsphere therefore enumerates the *entire* ball trace family. There are 12,951 distinct traces, equal to \(\sum_{i=0}^4\binom{24}i\), as an independent consistency check.

The first implementation uses the explicit Gram-free circumcenter formula: for a supporting quadruple \(a,b,c,d\), take rows \(u=b-a,v=c-a,w=d-a\), determinant \(D=u\cdot(v\times w)\), and \(h=(\|b\|^2-\|a\|^2)(v\times w)+(\|c\|^2-\|a\|^2)(w\times u)+(\|d\|^2-\|a\|^2)(u\times v)\). Twice the center is \(h/D\). Every computation here is an integer exactly representable by the Number implementation: all inputs have absolute coordinates \(\le31\), \(|D|\le6\cdot62^3<2^{21}\), coordinate square-norm differences are at most \(3\cdot31^2\), and each component of a cross product is at most \(2\cdot62^2\). Individual summands, partial sums, and final power numerators are all below \(2^{36}\) in absolute value. The smallest absolute nonzero power numerator actually encountered was 272. The separate BigInt Bareiss determinant checker constructs homogeneous 4-by-4 affine and 5-by-5 lifted determinants directly, checks all 212,520 off-vertex side classifications across the 10,626 supports, and tests all 170,016 vertex-orthant results against the trace bank. The sizes of the full bank at each depth are listed in the output.

## Budget, exact independent search, and erasure

For an omitted subset \(T\), compute \(h(T)=\max\{|F|: F\subseteq T,\ F\text{ a ball trace}\}\). Initialize the Boolean cube with trace mask sizes, then take subset maxima along its 24 coordinate directions. A set \(S\) hits every actual heavy ball if and only if \(h(P\setminus S)<k\). Exhausting the \(2^{24}\) masks gives every exact \(\tau_k\), counts all minimizing nets, and allows exact intersections of their masks. To validate the specific separation independently, test all candidate mark sets of sizes 5 and 6 directly against the complete depth-7 bank (177,100 candidate sets), and sizes 4 and 5 against the depth-8 bank (53,130). A larger ball contains an exact-depth-\(k\) ball subtrace: preserve finite strict decisions while perturbing the center to make distances distinct, then shrink. Hence this second test suffices. It returns exactly the same optimal masks. Both 5-mark 8-nets and all eight 6-mark 7-nets appear explicitly in the JSON.

Deleting label \(p\) projects all original ball traces. For retained net \(S\), \(T=P\setminus S\) contains \(p\), and the exact largest missed trace **after** deleting \(p\) is
\[
                  \max\{h(T\setminus\{p\}),h(T)-1\}.
\]
Rows excluding \(p\) give the first term; deleting \(p\) from any maximum row of the original \(T\) loses at most one, and rows including \(p\) cannot exceed the second term after erasure. Exhausting every deletion gives all 24 profiles in the JSON. Both values 6 and 5 at thresholds 7 and 8 survive **every** single deletion. Their non-nesting need not survive: it persists precisely for deleted labels \(2,6,8,21,22\); the other 19 deletions allow a nested optimal pair. For each deletion all optima at these two thresholds are tested against the exact projection criterion.

## Strict geometric margins, precision and stability

A uniform (deliberately conservative) bound certifies that this result is not a tie effect. At each quadruple vertex \(y_0=(z,b)\), let \(A\) have four rows \((-2p_1,-2p_2,-2p_3,-1)\) for its on-sites. For any assignment \(\sigma\in\{-1,1\}^4\), choose \(y=y_0+2^{-56}A^{-1}\sigma\). Each on-site has signed power exactly \(2^{-56}\sigma_i\). Elsewhere the old absolute power is at least \(1/|D|>2^{-21}\). The cofactors of integer \(A\) have absolute value \(\le6\cdot62^3\), its nonzero determinant has absolute value at least one, and \(\|(-2p,-1)\|_1\le187\). Thus the perturbation changes any other power by at most \(2^{-56}\cdot187\cdot4\cdot6\cdot62^3<2^{-25}\), leaving an absolute margin at least \(2^{-56}\) everywhere. The exact denominator of these *parameters* divides \(2^{56}|\det A|\), less than \(2^{80}\) since \(|\det A|=8|D|<2^{24}\). Site coordinates themselves need only sign plus five magnitude bits; irrationality of the unsquared radius is not a restriction on a physical ball.

Cramer's bound on \(y_0\) gives \(\|y\|_\infty<2^{35}\): multiply \(4\cdot6\cdot62^3\) by the largest right-hand entry \(3\cdot31^2\) and allow the perturbation. Moving each individual coordinate of every site by at most \(2^{-96}\) changes squared power at any of these fixed witnesses by at most \(6(31+2^{35})2^{-96}+3\cdot2^{-192}<2^{-56}\). Every former nonempty trace survives these independent point motions, and the empty trace is available regardless. No new trace can appear because no arrangement of 24 affine hyperplanes in \(\mathbb R^4\) has more than the already attained 12,951 chambers, and finite open-ball decisions admit strict signs. Thus all reported values, all minimum-net masks and all single-deletion profiles persist in that explicit neighborhood.
