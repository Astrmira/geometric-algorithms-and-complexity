# Greedy actual collision hubs: near-coset quotient compression with polynomial branch count

NAV, frozen 2026-12-28. Motivated by the root actual paired N40320 high-collision-hub result. This is a purely structural target-free quotient acquisition theorem under an existential near-coset or small-rank compression premise, NOT exact hidden stabilizer recovery, not a universal favorable quotient and not a guarantee on downstream factor width/cycle excess. No raw rerun or new raw inventory.

## 1. Actual collision hub, all phases, and complete ternary relation update

Let \(V\) be the normal space of a verified target-covering actual affine odd chart over GF(2). Let \(S\subseteq V\) be its distinct actual normal labels with the zero vector adjoined if absent. Count distinct labels, not physical multiplicities (the actual physical material map and offsets are retained separately). In any current quotient by previously pinned directions, use the actual projected set of normal labels again, including zero.

For nonzero \(h\) in the current quotient space define
\[
m(h)=\tfrac12|S\cap(S+h)|.
\]
This integer counts unordered pairs \(\{a,a+h\}\) of present distinct labels. Translation by a nonzero binary vector is a fixed-point-free involution; these pairs are disjoint for fixed \(h\). Quotienting by \(\langle h\rangle\) identifies exactly these pairs of present labels, with no larger equivalence class in a single rank-one step. Thus its new distinct label count is precisely
\[
n'=n-m(h).
\]
If \(h\) itself is a label, the pair \(\{0,h\}\) is included and its merged label is zero. The zero convention avoids a lost-label off-by-one. Every direction with positive collision count is the difference of two actual present labels (one may be zero). We can mechanically enumerate all such pair differences and compute the counts by integer hashing/comparison in polynomial time in the actual dictionary/rank. Choose a direction of maximum count by a fixed deterministic tie rule. It need not itself be an original material normal.

Branch on both evaluations \(h(t)=0,1\), reducing the affine chart rank by one because \(h\) is nonzero in the current quotient normal space. The quotient labels and their collisions are identical in both branches; actual offsets/material readout constants are recomputed separately in each branch. One may therefore acquire the entire structural direction sequence once, without a target and without evaluating branch-specific feasibility. Every true target is preserved in its own branch. If only the zero label remains there is no more direction.

For the complete-ternary factor backend used in the actual paired study, suppose additionally the dependency kernel on the original distinct NONZERO label columns is spanned by the actual ternary row-plane relations. More precisely, let \(E=\mathbb F_2^{S\setminus\{0\}}\) with its actual label-coordinate basis and \(N:E\to V\) the normal map. Suppose \(\ker N\) is spanned by the coefficient triples of the actual rank-two rows, as independently checkable by exact rank and rowspace. This full dependency property is preserved by a greedy collision pin even for a virtual \(h\) not itself an actual material label.

In fact take \(h=a+b\) for two present labels; write \(w=e_a+e_b\), omitting a term if its label is zero. Let \(E'\) have the nonzero quotient-label basis, and \(P:E\to E'\) send each old basis label to its nonzero quotient label or to zero. It is surjective. Since \(Nw=h\), the kernel of \(N\) followed by quotienting by \(\langle h\rangle\) is \(\ker N+\langle w\rangle\). Also \(Pw=0\) because the two present labels merge. If \(N'\) is the quotient-label normal map, \(N'P\) is that composite, so
\[
\ker N'=P(\ker N+\langle w\rangle)=P(\ker N).
\]
The image of an original ternary row relation is either zero (its rank-two plane was hit, with two labels identified and one zero) or the coefficient triple of its actual nondegenerate quotient row. Thus the remaining actual quotient ternary row relations still span the entire quotient dependency kernel. This holds for every such pair-difference rank-one pin, and inductively for the greedy sequence. It does NOT assert that an arbitrary virtual direction not realized as an actual present pair difference would preserve this simple update. All actual original row truth tables, including unary/constant scopes and offsets, must still be reconstructed/evaluated after each branch. In particular label compression alone says nothing about small final factor width.

## 2. Conditional hidden small-rank compression: greedy bound without knowing the hidden subspace

Suppose there exists some hidden subspace \(H_*\subseteq V\) of rank \(k_*\) such that the image of the initial normal set \(S_0\) in \(V/H_*\) has at most \(B\) distinct labels (including zero). This is an existential structural premise; it is not inferred from the B2 promise. The greedy method does not know \(H_*\) or its basis.

At any current quotient by already chosen independent directions \(K\), the image \(U'=(H_*+K)/K\) of the hidden subspace has dimension at most \(k_*\). The current actual label set \(S\) occupies at most \(B\) cosets of \(U'\), since quotienting further by \(H_*+K\) is a further image of the initial quotient by \(H_*\). If their actual occupation sizes are \(n_1,\ldots,n_c\), \(c\le B\), then the number of unordered distinct label pairs within those cosets is
\[
\sum_{j=1}^c\binom{n_j}{2}\ge\sum_j(n_j-1)=n-c\ge n-B.
\]
Each such pair has a nonzero difference in \(U'\). There are at most \(2^{k_*}-1\) such directions. Thus, whenever \(n>B\) and \(k_*>0\), some actual pair-difference direction has collision count at least \((n-B)/(2^{k_*}-1)\). The greedy maximizer is at least as good. If \(n>2B\), each greedy step reduces \(n\) by at least the fraction \(1/[2(2^{k_*}-1)]\).

Iteration therefore reaches \(n\le2B\) in at most \(O(2^{k_*}\log(n_0/B+1))\) rank-one greedy steps (stop earlier if the measured count is already small). For \(k_*=0\) the initial count is at most \(B\). This is an existential-certificate approximation guarantee, not exact recovery of the hidden subspace. If \(k_*\le\log_2\log N+O(1)\) and the dictionary has size polynomial in actual \(N\), the sufficient branch rank budget is \(O(\log^2N)\), and hence its enumeration of both phases is quasipolynomial with the requested \(N^{O(\log N)}\) exponent. A general \(k_*=O(\log\log N)\) with a larger hidden constant gives \(2^{(\log N)^{O(1)}}\), not necessarily that sharper exponent. The residual chart/solver must separately meet its own measured complexity cap.

## 3. Stronger near-coset saturation theorem with logarithmic greedy pins

A different premise gives logarithmically many pin directions independently of the hidden subspace rank or a stabilizer-gap assumption.

Suppose there exists a hidden subspace \(U\subseteq V\) and a set \(T_0\) that is a union of exactly \(B\) distinct full \(U\)-cosets, with actual label-set errors
\[
D_0=|T_0\setminus S_0|,\qquad O_0=|S_0\setminus T_0|,\qquad b=D_0+O_0.
\]
These are distinct-label holes and extras relative to a hidden saturated bank; this \(b\) is NOT graph cyclomatic excess. Neither \(U,T_0,B,b\) is supplied to the greedy algorithm. The zero label may or may not be in \(T_0\); if not, its actual adjoined presence is simply an extra in \(O_0\).

At any current quotient \(\pi:V\to V/K\), write
\[
S=\pi(S_0),\quad G=\pi(S_0\cap T_0),\quad T=\pi(T_0),\quad U'=(U+K)/K .
\]
Then \(G\subseteq S\cap T\). The set \(T\) is invariant under translation by \(U'\) and a union of at most \(B\) of its cosets. Projection cannot increase these particular directed set errors:
\[
|T\setminus G|\le D_0,\qquad |S\setminus G|\le O_0.
\]
For the first inequality, any element of \(T\setminus G\) has a preimage in \(T_0\) but none in \(S_0\cap T_0\); hence it is covered by the image of the original missing set, of at most \(D_0\) points. The second similarly follows from the image of the original extra set. This argument remains valid even if arbitrary greedy pin directions lie OUTSIDE the hidden subspace and merge former cosets. It does not assume recovery of \(U\), orthogonality, or that every current label came from the good part uniquely.

If \(U'=0\), each original \(U\)-coset maps to one point, so \(|T|\le B\) and \(n=|S|\le B+O_0\). Otherwise choose any nonzero \(h\in U'\). Since \(T+h=T\), the sets \(G\) and \(G+h\) both lie in \(T\) and have the same cardinality. Thus
\[
|S\cap(S+h)|\ge |G\cap(G+h)|
\ge 2|G|-|T|
=|G|-|T\setminus G|
\ge n-O_0-D_0=n-b .
\]
If \(n>b\), this intersection is positive, so \(h\) is an actual candidate pair difference in \(S\). The measured greedy max direction therefore has \(m\ge\lceil(n-b)/2\rceil\), giving the exact integer recurrence
\[
n_{\rm new}-b\le\lfloor(n-b)/2\rfloor. \tag{1}
\]

Run the greedy structural pin sequence for at most
\[
t=\lceil\log_2(n_0+1)\rceil
\]
steps (or stop earlier at a singleton/zero rank). Under this hidden near-coset premise, at the end its actual distinct label count satisfies
\[
n_t\le \max\{B+O_0,b\}.
\]
Indeed if the hidden quotient has become zero at any stage, the count is already at most \(B+O_0\) and never increases thereafter. If the count reaches \(b\), it likewise never increases. Otherwise (1) applies at every step, and the positive integer excess over \(b\) halves with floor. After the displayed number of steps it is zero, because \(2^t>n_0\). This rigorously avoids a rounding or off-by-one claim near the stopping threshold. If greedy exhausts before \(t\), the singleton includes zero and already satisfies the meaningful nonempty-bank bound (the only zero bound case would have empty target and zero errors, incompatible with \(S_0\) containing zero).

The number of phase branches of the acquired structure is at most \(2^t\le2(n_0+1)\), polynomial in actual dictionary size. This is a genuine robust greedy structural guarantee without knowing the hidden error budget and without a translation-deficit separation gap. It does not say the selected directions lie in \(U\), nor that the exact hidden stabilizer is mechanically reconstructed. It differs in this respect from earlier exact/approximate stabilizer recovery and measured actual-direction overlap criteria.

If \(B+b=O(\log^2 N)\), the final actual normal rank is at most its distinct label count minus one (zero is included), giving direct residual phase enumeration in \(2^{O(\log^2N)}\) time after the polynomial branch count. More generally a measured efficient residual factor solver can be used on each branch, with Section 1 full relation update where appropriate. We do not infer small residual cycle excess or factor width merely from a large absolute collision count, and \(B\) here may itself be large. The premise can fail, especially if the hidden coset structure is sparse rather than near-saturated.

## 4. Scope and actual-chart interpretation

The theorem concerns actual signature LABEL support, not physical material Hamming errors. Material multiplicities and exact row offsets are not approximated or discarded by the pin: every branch is a genuine affine restriction, with its original physical rows reconstructed. For a final exact solution the actual full physical verifier remains required. For a complete target-covering chart, fully exhausted exact branches give exact infeasibility; if any required residual computation exceeds its stated cap, return UNKNOWN rather than claiming a universal decision.

A simple mathematical near-coset pattern is a full binary character normal core \(U\) plus many translated copies \(e_j+U\) with small numbers of holes and extra actual difference combinations. Such saturated projective/coset patterns can arise in verified character charts, and the root actual paired collision-hub reduction motivates inspecting this structure. No claim is made that the paired stock has this particular near-coset decomposition; its measured high-multiplicity hub and exact weighted factor backend are separate actual evidence. The guarantee above holds on any chart meeting the stated existential conditions, with no new raw sampling.

In particular the earlier fixed-rank collision shrink, stabilizer recovery, actual width/cycle-rank and weighted physical backfill theorems remain distinct. The present result only acquires a favorable normal-dictionary compression if a hidden small compression or near-coset saturation exists. It establishes no generic fixed-gap high-girth solver or NP inclusion.
