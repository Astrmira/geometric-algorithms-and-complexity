# Entropy-adaptive exact ranking landmarks, including physical distance ties

This is a finite geometric retrieval consequence of the linear occupied-volume entropy budget of packet 92. It makes an exact rank guarantee for every external query in fixed-dimensional Euclidean space, with arbitrary deterministic tie IDs and repeated physical positions. It does not claim a production ANN speedup, fixed latency, or a fast exact range-reporting implementation.

## 1. Lexicographic ball ranges and the same entropy bound

Let a finite set of labels \(X=\{1,\ldots,N\}\) have actual positions \(p_i\in\mathbb R^d\) (positions need not be distinct) and fixed distinct total-order IDs, identified with their integer ranks. For real \(q\in\mathbb R^d, r\ge0\), and cutoff ID \(z\), use the real lexicographic ball trace
\[
 B_{\rm lex}(q,r,z)=
 \{i: |p_i-q|<r\}\ \cup\
 \{i: |p_i-q|=r,\ i\le z\}.
 \tag{1}
\]
The cutoff can be the integer preceding a label's ID, including zero. At fixed q the lexicographic distance order is \((|p_i-q|,i)\), so every nonempty prefix of that total order is precisely a range (1).

The lexicographic range family has bounded VC dimension depending only on d. On any n labels, the three signs of the sphere power
\(|p_i|^2-2q\cdot p_i+|q|^2-r^2\)
give faces of an arrangement of n affine hyperplanes in parameter dimension d+1, with \(O_d(n^{d+1})\) possibilities including equalities. Multiplication by the at most n+1 different ID-cutoff prefixes gives polynomial shatter growth \(O_d(n^{d+2})\), hence finite VC dimension. Restricting the radius to be physically nonnegative can only reduce the possibilities.

Normalize the physical data inside [-1,1]^d by a Euclidean similarity; all lexicographic ranks are unchanged. For \(R=N/k\ge2\), define \(E_R(X)=1+(dJ'\ln2-H_{J'}(\mu_X))_+\), with the occupied-volume entropy convention of 92: \(J'=\lfloor\log_2R/d\rfloor+c_d\) and \(\mu_X\) the uniform counting law on the original labels (all labels at one position contribute to its grid cell mass). There exists a subset of actual labels hitting every range (1) of cardinality at least k, of size at most
\[
 C_dR\min\{\ln(2R),E_R(X)\}.
 \tag{2}
\]
For \(R<2\) the generic bounded-VC finite net bound is O_d(1).

To prove (2), every argument of 92 for ordinary balls carries through without a perturbation of IDs. The entropy weak-ancestor budget, stopped-cube log-sum, and disjoint-cube packing depend only on the weighted physical positions. They do not use boundary ties. The inward-cell geometric guard property also holds if the specified hit x has physical distance **equal** to the query radius: shifting towards the center when the radius is large puts the entire neighboring cell closure strictly inside the *open* ball, and every selected guard in that cell satisfies (1) regardless of its ID. The near-center case in 88/90 is likewise strict. A radius-zero ball belongs to the small-radius family; it needs no inward argument. The residual local nets and stopping-cube nets use nothing beyond bounded VC and half-open cell containment. They may therefore be chosen for (1) directly on actual input labels, including distinct IDs at identical positions. Ball-radius packing and the two-part heavy-mass split remain valid for the real closed-ball positions underlying (1); the covered branch still hits the requested lexicographic trace.

Thus the same linear occupied-volume entropy bound of 92 applies. This robust extension is a property of the actual augmented range family, not a claim that perturbing tied points would preserve their ordering for every external query.

## 2. A one-landmark uniform exact rank certificate

Take any such k-threshold lexicographic strong net L of labels. For any real external query q, let \(\ell\in L\) be its nearest landmark in the exact lexicographic order \((|p_i-q|,i)\). The set of **strictly better** original labels than ℓ is exactly
\[
 B_{\rm lex}(q,|p_\ell-q|,\ell-1).
\]
It contains no landmark by the chosen lexicographic minimum. Since L hits every k-heavy range, this strict prefix has at most k−1 labels. Thus the full-stock exact rank of ℓ is at most k, for every q simultaneously, even with boundary ties or repeated positions. The ordinary open-ball strong net alone would not justify this deterministic-ID rank statement.

## 3. Multiple distinct landmarks in each heavy trace

Let \(1\le t\le k\le N\). There exists one subset L of distinct original labels such that every lexicographic range of cardinality at least k contains at least t labels from L. Its size is at most
\[
 \min\{N,\ C_d t R_*\min(\ln(2R_*),E_{R_*}(X))\},
 \qquad R_*=\frac{N}{k-t+1}.
 \tag{3}
\]
For R_*<2 interpret the bound on a net at ratios near one with its usual absolute constant.

Construction: repeatedly, up to t rounds, choose a lexicographic net on the still unselected original labels, with fixed absolute integer threshold \(k_*=k-t+1\), and add its labels to L. If fewer than k_* original labels remain, stop. For any original k-heavy range, whenever its previously selected count is below t, its remaining count is at least \(k-(t-1)=k_*\). Thus every such round adds at least one new label to it. If an early global stop occurs, at most k−t total labels are unselected, so all original k-heavy ranges already have at least t selected labels. This proves the required multiplicity and avoids duplicate sampling of the same landmark.

It remains to bound the cost of every round using the original entropy budget, rather than assume the remaining set retains the same entropy. Write \(\alpha\in[0,1)\) for the already removed fraction, \(\mu'\) for the normalized remaining-label law, and \(\mu_D\) for the normalized removed-label law when \(\alpha>0\). On any fixed depth j grid, entropy of the joint component/cell variable gives
\[
 H_j(\mu_X)\le H_{\rm Bern}(\alpha)+(1-\alpha)H_j(\mu')
                        +\alpha H_j(\mu_D).
\]
The removed-law grid entropy is at most \(dj\ln2+C_d\), by the fixed root box count. Rearranging,
\[
 (1-\alpha)(dj\ln2-H_j(\mu'))
 \le dj\ln2-H_j(\mu_X)+H_{\rm Bern}(\alpha)+\alpha C_d .
 \tag{4}
\]
The case \(\alpha=0\) is immediate. The remaining inverse threshold is \(R'=(1-\alpha)R_*\). If \(R'\ge2\), its required depth \(J'_{R'}\) is no greater than \(J'_{R_*}\). Original entropy deficit is nondecreasing in depth, so (4), taking positive parts and adding the standard 1, yields
\[
 (1-\alpha)E_{R'}(\mu')\le C_d E_{R_*}(X).
\]
Then (2) costs at most \(C_d R_* E_{R_*}(X)\) for that round. Independently its generic bounded-VC cost is \(O_d(R'\ln(2R'))\le O_d(R_*\ln(2R_*))\). If 1≤R'<2, its O_d(1) cost is absorbed as well. These bounds hold even if the original label-removal fraction is large and do not assume uniformity of the removed labels. Multiplying by at most t rounds, with the all-label alternative, proves (3).

In the useful regime \(t\le k/2\) one has \(R_*\le2R\) and \(E_{R_*}(X)\le E_R(X)+O_d(1)\): the grid depth increases by only a fixed number of levels, and each depth's entropy deficit grows by at most \(d\ln2\). Therefore
\[
 |L|\le \min\{N,C_d t R\min(\ln(2R),E_R(X))\}.
 \tag{5}
\]

## 4. Exact top-t candidate cutoff

For any external q, take its t-th nearest landmark \(\ell_t\) under the same exact lexicographic order. The original exact top-k prefix itself is a range (1), so by the multiplicity property it contains at least t distinct landmarks. Therefore
\[
 t\le {\rm rank}_X(\ell_t)\le k .
\]
The lower bound follows from the t−1 distinct preceding landmarks, the upper as just shown. The lexicographically inclusive physical cutoff
\[
 B_{\rm lex}(q,|p_{\ell_t}-q|,\ell_t)
\]
contains every original top-t label and at most k original labels. Exact ranking of that reported candidate set recovers the exact top-t result, including ID ties. All quantifiers are uniform over external queries, not just interpolation at stored data locations. The rank certificate is deterministic, so no recall-probability interpretation is needed.

This theorem supplies a possible landmark component: find the exact t-th closest landmark (potentially by an A1-style certified lazy/progressive comparison scheme), then range-report the physical cutoff and rank the candidates. The number of candidate **labels returned by that exact range-report operation** is bounded by k, while (5) bounds the number of landmarks. It does not bound the work of discovering those labels by a given data structure, the number of physical storage pages read, or the time of constructing the optimal nets. Exact general-dimensional range reporting and practical approximate-index throughput are separate engineering costs. In particular scanning all original positions to test the cutoff would destroy any putative retrieval acceleration. The theorem is not a complexity bound for HNSW, nor a new production benchmark.
