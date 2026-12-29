# Cubic-key ranges with one or finitely many thin height ordinates: logarithmic-in-height-budget strong nets

This is an original-label strong-net lemma for the near-curve/near-tangent regime of C2. It exploits the *unique bounded component* of a cubic sublevel, rather than paying independently for all height bins. It also applies when the base score comes from a curve with at most three independent nonconstant affine coordinate functions, after a bounded-format analytic partition.

## 1. Statement and quantization at the actual margin

Let the labels have real keys \(t_i\) and real heights \(z_i\) in an interval of length \(D\). Suppose the original query witnesses have scores
\[
                    S_i=p(t_i)+a z_i,\qquad \deg p\le3,\quad |a|\le A,
\]
and every label original score has absolute value at least \(\gamma>0\). Throughout use the convention that a hit has positive score: if the original convention is negative for a hit, replace the polynomial and all height coefficients simultaneously by their negatives. This preserves every original trace, the degree and the coefficient bound, and does not enlarge the given query family. The polynomial coefficients may otherwise vary arbitrarily among tests. Include any prescribed subfamily of these sign traces.

**Theorem.** For fixed \(A\), the original strong-net cost at absolute threshold \(k\) on \(n\) labels is
\[
                             O((n/k)\ln(2+D/\gamma)).              \tag{1}
\]
Labels can coincide in key and height, and the real query margin is the one used for the original scores. The result holds with any fixed number \(q\) of height coordinates \(z_i\in\mathbb R^q\), if their ranges have width \(O(D)\) and the query height-coefficient vector is bounded; the hidden constant then depends on \(q\). This is a special-model theorem, not a deduction that every stock of ten moving quadratic constraints has this form.

When \(A=0\) the height is irrelevant. Otherwise bin the heights into intervals of length at most \(\gamma/(4A)\), with representative heights \(h\). The score change is at most \(\gamma/4\); every original sign and a fixed fraction of its margin survive. The number of bins is
\[
                               M=O(1+D/\gamma).
\]
Keep the original label identities and use the representative heights only in the auxiliary range graph. The multiheight proof is identical: bin each coordinate at sufficiently small fixed multiple of \(\gamma\), so \(M=O((1+D/\gamma)^q)\), and a query produces scalar level offsets \(a\cdot h\) on the resulting bins. Thus it suffices to prove a shallow pair bound for any two such bins.

## 2. Exact two-hit traces in one or two height layers

Fix an arbitrary restriction of the labels to at most two bins, with any repeated keys retained and ordered consistently among equal keys. Consider an exact two-hit trace.

For a scalar height query with \(a\ne0\), use the continuous cubic
\[
                           f(t)=-p(t)/|a|
\]
and thresholds \(u_h=\operatorname{sign}(a)h\) on the bins. Hits are exactly the strict sublevels \(f(t)<u_h\). The order of the two levels is reversed for \(a<0\). For \(a=0\) use \(f=-p\) and threshold zero on either bin. In the vector-height version use \(f=-p\) and thresholds \(u_h=a\cdot h\). They may coincide or appear in either order; the argument below counts both possibilities.

A real polynomial of degree at most three has at most one bounded component in any strict sublevel set. Other components, if present, are rays. More precisely:

* A genuine cubic has at most one strict local minimum and at most one strict local maximum. A bounded sublevel interval, when present, contains the local minimum. If the threshold equals that minimum the bounded interval is empty. If the threshold equals the maximum, the strict sublevel components can meet at just the excluded critical point and remain separated. Above a merging threshold, the resulting component is a ray, and there is no additional bounded interval. Degenerate stationary inflections and monotone cubics have no bounded interval.
* A quadratic of positive leading coefficient has only a possible bounded interval around its unique minimum. A quadratic of negative leading coefficient has only rays, the full line, or an empty sublevel set. Constants and linears are immediate.

In particular, whenever both of two nested sublevel sets have bounded components, those components are nested in the same order, because both contain the same unique strict local minimum. This proves the nesting statement even at all critical-value equalities. Original physical score strictification is not needed for this combinatorial observation.

**One layer.** If one of the two selected labels lies in a ray of the strict sublevel, an extreme label in the key ordering must be one of the selected labels. Otherwise both lie in the same bounded interval, and since there are exactly two selected labels they are adjacent in the layer's key ordering. Repeated labels at a common key are consecutive; if a strict interval contains that key it contains the entire class, so the same argument applies to labels, not only to distinct point positions. There are only \(O(n_i)\) possible pairs.

**Two layers, one selected label in each.** If a selected label lies in a ray, it is the unique extreme hit of its layer, since exactly one label from that layer is selected. Counting pairs with a layer extreme gives \(O(n_i+n_j)\) possibilities. Otherwise both selected labels belong to their respective bounded sublevel intervals. Order the two query thresholds as lower and higher. The lower bounded interval is contained in the higher bounded interval. Hence the selected key \(t_{\rm low}\), though it need not be a label of the higher layer, belongs to the higher bounded interval containing the sole higher-layer selected key \(t_{\rm high}\). If there were another higher-layer key between them, it would also be selected. Thus \(t_{\rm high}\) is the immediate predecessor or successor of \(t_{\rm low}\) among the higher-layer keys, or the unique higher-layer label at the same key. If a same-key tie has multiple higher-layer labels, they cannot give the supposed unique higher-layer hit. For each lower-layer label there are at most two candidate partners. Count this for both possible query threshold orders (including coincident thresholds, for which either assignment can be used). Again only \(O(n_i+n_j)\) exact two-hit pairs occur.

A trace with two selected labels in one layer of a two-layer restriction is already counted in the one-layer argument. We have therefore proved an \(O(n_i+n_j)\) count for the relevant exact pairs on every two-layer restriction and every further subsample, independent of the polynomial coefficients and the magnitude or ordering of the layer offsets.

## 3. Restore all bounded-depth shallow pairs by random half-sampling

For any fixed integer \(L\ge2\) and arbitrary restriction \(H\) of the entire binned stock, join two labels if some query trace on \(H\) has at most \(L\) labels and includes the pair. Fix a pair of bins \(i,j\), allowing \(i=j\), and count only pairs with endpoints in the designated bins. Restrict to the labels of these bins. Every such edge still has a witness trace of size \(r\le L\). Choose just one witness for each edge in advance.

Independently keep each label of this two-bin restriction with probability \(1/2\). For the edge's chosen witness, the event of retaining both endpoints and deleting its other \(r-2\) hits has probability exactly \(2^{-r}\ge2^{-L}\). On this event the fixed original query now gives an exact two-hit trace on the sampled restriction, so the retained edge is one of the exact pairs counted in §2. Different edges' events need not be independent: linearity of expectation gives
\[
              2^{-L}|E_{ij}|\le\mathbb E[\#\text{ exact pairs of the sample}]
                                   =O(n_i+n_j).
\]
This restoration is performed for each *individual* preserved shallow pair, not merely for a sample of witness traces. Summing over bin pairs, including the diagonals, yields
\[
                           O_L(M\,|H|)                             \tag{2}
\]
edges on every restriction \(H\). The count continues to hold for repeated sample positions with their distinct label identities.

The VC dimension of the original cubic-height sign family is bounded by the dimension of its fixed affine feature vector \((1,t,t^2,t^3,z)\); adding a fixed number of heights preserves fixed VC dimension. The main chapter 11-paired.tex counting-pairs lemma states that a hereditary \(O_L(|H|P^c)\) shallow pair bound, with fixed exponent and fixed VC dimension, gives original strong-net cost \(O((n/k)\ln P)\). Applying it with \(P=2+M\) to (2) proves (1). Crucially we did **not** pay a separate net in each of the \(M\) data bins; their polynomial factor is in the shallow count and becomes logarithmic in the net.

If the true score is a physical spherical numerator and the height terms and polynomial replacement are obtained through an exact or margin-preserving physical chart, the same result applies unchanged, because every binned trace is the original trace on the original labels. The theorem needs no synthetic reconstruction of missing geometry.

## 4. Useful generalization: near a bounded-format curve in an affine three-flat

Suppose the original physical labels \(x_i\in S^3\) lie within \(D\) of a common bounded-format semialgebraic one-parameter curve lying in an affine three-flat in \(\mathbb R^4\). Use actual selected curve points \(g(t_i)\) with \(\|x_i-g(t_i)\|\le D\). A normalized original affine test is
\[
                   a\cdot g(t_i)+b+a\cdot(x_i-g(t_i)).
\]
Bin the four residual coordinates \(x_i-g(t_i)\) into \(O((2+D/\gamma)^4)\) vector bins. On each such bin the test is a common base function \(f(t)=-(a\cdot g(t)+b)\) compared with its constant bin level. As before the original signs survive.

An affine three-flat restriction gives at most four independent coordinate functions including the constant \(1\). We show a uniform bounded key subdivision so every base function on one piece has at most two interior critical points, or is constant. First use the bounded-format analytic decomposition of the semialgebraic coordinate functions into real-analytic intervals and singleton endpoints. On one interval take a maximal linearly independent basis \(1,h_1,\ldots,h_s\), \(s\le3\). Its derivatives \(h_1',\ldots,h_s'\) are linearly independent real-analytic functions (a vanishing combination of derivatives would give a constant combination of the \(h_j\)). Their first \(r\)-column Wronskians, \(1\le r\le s\), are not identically zero because each prefix is independent analytic. Subdivide at their zero sets. The number of analytic intervals and of Wronskian zeros is bounded uniformly by semialgebraic format, since derivatives to the fixed finite order and these Wronskians have bounded format. Zero-dimensional pieces are handled separately.

On a resulting open interval, put \(u_j=h_j'\); all prefix Wronskians are nonzero. A nonzero combination of the \(u_j\) has at most \(s-1\) distinct zeros. For clarity, this elementary property for \(s\le3\) follows directly from Rolle's theorem. For \(s=1\), \(u_1\) is nonvanishing. For \(s=2\), \(v_2'= (u_2/u_1)'\) is nonvanishing by the second prefix Wronskian, so a combination divided by \(u_1\) has at most one zero. For \(s=3\), write \(v_j=u_j/u_1\). The third prefix Wronskian is \(u_1^3 (v_2'v_3''-v_3'v_2'')\), so the derivative of \(v_3'/v_2'\) is nonvanishing. A divided combination \(c_1+c_2v_2+c_3v_3\) has derivative \(v_2'(c_2+c_3v_3'/v_2')\) with at most one zero unless it is constant, and hence has at most two zeros. This proves the assertion without a quantitative separation of Wronskians. The original geometric coefficients may move or nearly degenerate.

Therefore every nonconstant base function has at most two distinct interior critical points on that interval. Each strict sublevel, relative to this interval, has at most one component not incident to its domain endpoints; any such interior bounded component contains the unique interior strict local minimum. When present at two thresholds these components are nested. Components incident to a domain endpoint contain an extreme stock key if nonempty and selected, exactly the ray case of §2. The same shallow pair proof and the bounded subdivision give
\[
             O((n/k)\ln(2+D/\gamma))
\]
for original separated physical tests. This uses only the existence of the curve approximation; the data need not lie exactly on the curve or three-flat.

A curve within \(O(D)\) of a fixed affine three-flat also suffices: orthogonally project its parameterized points to that flat and enlarge the label residual to \(O(D)\). The same holds for a uniformly bounded number of such curve pieces, together with boundedly many diameter or two-plane pieces having their own logarithmic payment. Thus, to settle the remaining ten-equation bare first mean by this route, it would suffice to derive a bounded cover at residual \(\delta\) by \(O(\delta)\)-near affine-three-flat curves or two-planes and \(O(\sqrt\delta)\)-diameter pieces. Such a general extraction has **not** yet been proved here.

## 5. Independent exact controls

The replay enumerates 12,005 integer cubic-height score witnesses on 18 labeled keys (three height levels with repeated keys), producing 760 distinct strict traces. It verifies the extreme/nearest-neighbor containment for all exact pairs on 411 sampled one/two-level restrictions, with 2,764 distinct exact pair checks. Both signs of the height coefficient, zero height coefficient, repeated labels at keys and the strict cubic critical levels \(t^3-3t=-2,2\) are explicitly exercised, as are neighboring thresholds where ray/interval merging occurs.

On an independent nine-label two-level bank, all 512 half-samples are enumerated for every chosen witness of every depth-\(5\) shallow pair. All 36 such pairs have exactly \(2^{9-r}\) favorable samples for their individual trace of size \(r\), amounting to 1,392 exact recovered-pair controls and 36 exact probability checks against the \(2^{-L}\) bound.

Two independent actual rational unit-sphere banks use stereographic \(t=\sigma T\), \(y=\sigma^3 T^3\), and heights \(z=\sigma^3 h+\) sub-margin rational jitter, with \(\sigma=2^{-16},2^{-22}\), respectively. The real affine physical numerator is \(a+bt+cL+v y+d z\), \(L=t^2+y^2+z^2\). It is converted to its exact affine physical score and its original strict margin is checked. Dropping the explicitly small transverse-square error in \(L\) and quantizing the thin height gives the cubic score \(a+bt+ct^2+v y+d\sigma^3h\) with exactly the same real labels and signs; every such score is checked in rational arithmetic on the actual sphere. The two banks have 26 labels each, 810 real affine witnesses (786 nontrivial), 21,060 exact physical margin/sign comparisons and 1,071 exact sampled pair checks. These are realizable geometric controls of the thin-height model and its combinatorics, not numerical evidence for the as-yet-unresolved universal extraction from ten equations.

Dependencies: main 11-paired.tex (hereditary shallow-pair bound to logarithmic strong nets), original C2 real affine spherical separation model. This lemma is independent of the completed seven-equation virtual-precision theorem; it is designed to remove the height-bin loss in a possible ten-equation near-curve extraction.
