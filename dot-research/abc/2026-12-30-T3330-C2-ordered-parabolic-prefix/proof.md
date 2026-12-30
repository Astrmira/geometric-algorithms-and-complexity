# Ordered parabolic epigraph prefixes have the full logarithmic strong-net lower bound

This is a sharp obstruction to a possible shortcut in the unresolved C2 bare-first-moment rank-one parabolic-height problem. The earlier ordered planar halfplane-prefix theorem gives linear nets. Replacing its planar halfplane by the three-feature parabolic-cylinder base is a fundamentally different problem: arbitrary external prefixes already admit the full Pach–Tardos logarithmic lower bound.

## 1. Statement

Let \(P\) be an arbitrary totally ordered finite stock of N planar labels \((T,Q)\). Permit queries of the form
\[
         \{(T,Q)\in P:\ b Q-(T-a)^2>0\}
                           \ \cap\ \{\text{a chosen initial prefix of }P\},
                  \qquad b>0.                          \tag{1}
\]
For absolute threshold r the maximum possible strong net size of this family has order
\[
                     \Theta(\min\{N,R(1+\ln R)\}),
                                   \qquad R=N/r,       \tag{2}
\]
for all integer \(1\le r\le N\). The lower bound uses finite strict planar score banks and one fixed label order per stock. Before optional cloning, the hard critical stocks and all scores have rational coordinate/parameter bit length \(O((\log N)^2)\). This is valid even though the coefficient of \(T^2\) is fixed at −1 and the coefficient of Q is positive.

The general upper bound is ordinary bounded-VC ε-net theory: a parabolic epigraph is an affine halfspace after the lift \((T,Q)\mapsto(T,Q,T^2)\), and the independent initial prefix is a threshold on the fixed order coordinate. The intersections have a fixed VC dimension, e.g. the product of the two polynomial trace-count bounds is polynomial on every subsample. We prove the matching lower bound by transferring the entire dyadic rectangle stabbing table into this family.

## 2. Exact dyadic rectangle table

Fix depth d≥1, grid side \(n_0=2^d\). Every level i=0,...,d contains aligned rectangles of horizontal width \(U_h=2^i\) and vertical height \(V=2^{d-i}\), with lower-left integer grid positions (u,w) multiples of the respective side lengths. A rectangle label R=(i,u,w) should be selected by grid query (s,t) exactly when
\[
                   u\le s<u+2^i,\qquad w\le t<w+V.
\]
This is the same table used in the original Pach–Tardos binary construction and in main notes 45 and 48, but below the geometric transfer is to ordered parabolic epigraphs, not 3D balls. For source concerning the underlying table see Pach–Tardos, *Tight lower bounds for the size of epsilon-nets*, [authors' PDF](https://math.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf#page=5).

Put \(K=n_0+1,\ M=4096K^2\). For a nonnegative integer s with at most d binary digits, let \(A_s=[s]_M\) mean its binary digits interpreted in base M. Write \(P_i=M^i\) and \(\theta_i=P_i/(16K)\). For rectangle R let \(U_v=w+V\) be its exclusive upper vertical endpoint, and take
\[
 m_R=\frac{\lfloor 256K\sqrt{K-U_v}\rfloor}{256K}.
\]
The radicand is at least one and at most K. Thus \(0\le(K-U_v)-m_R^2\le1/(128\sqrt K)\). This rational rounding may be performed by a single integer square root.

Map every actual rectangle label to the planar base point
\[
              T_R=A_u+\theta_i m_R,\qquad Q_R=\theta_i^2.      \tag{3}
\]
Order these labels by increasing w, with arbitrary fixed tie order. For grid query (s,t) choose the parabolic score and the order prefix
\[
        g_R=(K-t-\tfrac12)Q_R-(T_R-A_s)^2,\qquad w\le t.     \tag{4}
\]
Its Q coefficient is at least 3/2, so it is among (1). The constant thresholds and the order prefix are common to the whole query, not label-specific decisions.

Set \(x=(A_s-A_u)/\theta_i\), and divide the actual base score by the positive \(\theta_i^2\):
\[
                  g_R/\theta_i^2=K-t-\tfrac12-(m_R-x)^2.
                                                               \tag{5}
\]
If s is inside the aligned horizontal block, only the lower i binary digits can differ from u, so \(0\le A_s-A_u<P_i/(M-1)\). Therefore \(0\le x<16K/(M-1)<1/(128K)\). Formula (5) equals
\[
 U_v-t-\tfrac12+
  \big((K-U_v)-m_R^2\big)+2m_R x-x^2 .
\]
The total absolute error in the last three terms is less than 1/16, using \(m_R\le\sqrt K\) and the preceding rounding/coordinate bounds. The first term, evaluated at integer t, has magnitude at least 1/2. Hence this base score is strictly positive exactly when t<U_v.

If s is outside the aligned horizontal block, the first differing higher-order digit gives
\(|A_s-A_u|\ge P_i(1-1/(M-1))\), so \(|x|>15K\). Since \(m_R\le\sqrt K\le K\), \((m_R-x)^2>196K^2\) and (5) is strictly negative. All these normalized score margins are in fact greater than 1/4.

Combining (4)'s genuinely separate order prefix yields the exact original rectangle membership:
\[
           g_R>0,\quad w\le t
         \quad\Longleftrightarrow\quad
                   (s,t)\in R .                        \tag{6}
\]
All planar mapped rectangle labels are distinct: different i have different Q; at fixed i distinct u have separated horizontal base encodings exceeding the possible offsets; and for fixed i,u the distinct vertical starts give different \(K-U_v\) separated by at least one, so their rounded square roots remain distinct by the squared rounding bound. All coordinates and coefficients have bit length O(d²) since \(\log M=O(d+1)\) and the largest powers are at most \(M^{O(d)}\).

## 3. Self-contained parity path partition

We recall the combinatorial lower argument in the exact transferred table. Retain only rectangles whose horizontal and vertical block indices at their level are even. Their number is
\[
                              m=(d+3)2^d/4 .
\]
Each grid pair (s,t) specifies a path through one block per level. Encode state at level i by \((a,b)=(\lfloor s/2^i\rfloor,\lfloor t/2^{d-i}\rfloor)\). On moving from level i to i+1, the transition discards the last bit of a and appends one new bit to b: from a=2g or 2g+1 one moves to \((g,2b+e)\), e=0,1.

For any chosen subset S of the eligible labels, we construct \(2^{d-1}=n_0/2\) grid queries avoiding S, whose paths cover every unselected eligible label exactly once. At level 0, in each horizontal pair (2g,2g+1) choose its even state if that eligible label is unselected, otherwise choose the odd state. Keep its original s as the path label. The invariant at every intermediate level i<d is that for each vertical prefix b there is exactly one active path per adjacent horizontal pair; every eligible active label is unselected, and every eligible unselected label is active.

For a transition with i+1<d, consider two adjacent new horizontal indices \(2g,2g+1\) and any old prefix b. Their two predecessor switches each have one active input path by the invariant. Choose complementary new bits for the two switches. If the eligible target \((2g,2b)\) is unselected, send the path from the even switch to bit0 and the other to bit1. If it is selected, reverse those choices. In the bit1 prefix neither target is eligible; in the bit0 prefix exactly the even target is eligible. Thus the invariant holds in both new prefixes. At the last level d, there is only the one new horizontal index zero. Each old prefix b has its one active path; send it to bit0 exactly when the eligible target \((0,2b)\) is unselected, and otherwise to bit1. No eligible selected label is ever used.

At the end each active path determines one actual full grid point (s,t), with the recorded initial horizontal label and the constructed full vertical word. Distinct initial labels give distinct grid points. Their block incidence is exactly the traversed path, so the queries avoid S and their eligible hits partition the unselected labels. This argument also holds after arbitrarily deleting some eligible labels, viewing these as unselected in the full table and restricting all final traces to the retained labels.

Consequently on any retained substock \(\mathcal A\) of eligible labels, an r-net satisfies
\[
                        |S|\ge|\mathcal A|-(r-1)n_0/2.    \tag{7}
\]
Indeed otherwise one of the \(n_0/2\) disjoint remaining path traces has at least r retained labels. Via the strict exact transfer (6), this is an actual ordered-parabolic-prefix net lower bound.

## 4. All prescribed N,r

Write \(R=N/r\). For \(R\ge4\) take \(d=\lfloor\log_2(R/2)\rfloor\) and \(n_0=2^d\), so \(R/4<n_0\le R/2\). The eligible base stock has \(m=(d+3)n_0/4\) labels.

If \(m>N\), use any N of them. Equation (7) gives a net lower bound at least \(N-(r-1)n_0/2\ge3N/4\).

If \(m\le N\), replace each base label by \(t_0=\lfloor N/m\rfloor\) or \(t_0+1\) distinct sufficiently close planar base points, summing to N. Because all base scores have strict finite signs, they are retained by appropriately small perturbations. Assign each clone the same order group w as its original label, and place clones contiguously within that group (arbitrary tie order). All required prefixes w≤t remain exact. A proposed net of fewer than m/2 labels marks fewer than m/2 original base labels; the path partition gives a query avoiding those base labels and covering strictly more than \(m/n_0\) unselected labels. Its expanded trace has more than
\[
                         t_0m/n_0\ge N/(2n_0)\ge r
\]
labels. Thus every net has at least \(m/2=\Omega(R(1+\ln R))\) labels. For bounded R, the positive constant lower bound and bounded-VC upper give (2). All chosen clone perturbations may be rational with a sufficient finite bit budget, but no extra asymptotic precision claim after optional cloning is needed here.

## 5. Consequence for the bare-mean parabolic-height C2 approach

In the abstract one-height core \(A T+B Q+C T^2+D H-k\) with \(|D|\le1\) and mean \(|H|\) at most a constant times the margin, a natural idea is to decompose positive-height/positive-height-coefficient queries into a union over integer height suffixes of base halfspaces. Such suffixes have total label membership O(N) under the first moment bound. The preceding ordered planar halfplane-prefix linear proof might tempt one to infer linear nets for the parabolic 3D base with arbitrary external suffixes as well (reversing the order changes suffix to prefix).

The exact theorem here shows that **a uniform linear-net lemma for arbitrary ordered parabolic-base prefixes is false**; even the special epigraphs (1) have full logarithmic lower bound. Therefore the external-order restriction alone cannot close the C2 mean-height problem. Its actual moment bound, shared height coefficient and separation scale must be exploited further. This is not a counterexample to that mean-height problem: the independent prefix cut in (1) is an additional exact query predicate, and neither the first moment budget nor a single affine height coefficient/margin constraint has been imposed in this construction. The PT realization-independent mean-height obstruction in the prior packet remains consistent with this result. It rules out a shortcut through a substantially larger family, not the intended core conjecture. Likewise no claim about free C1 all-threshold samples follows.

## Exact replay

The replay builds every aligned block at depths 1 through 6 and checks the actual rational planar base score, order prefix and original dyadic membership for every grid query and label by one integer-cleared inequality. It verifies 2,054,352 strict base signs, 2,054,352 exact whole-table signs, 2,054,352 normalized margin inequalities, 36,408 explicit order-prefix membership checks, and 663,384 parity-restricted strict tests. Three further high-depth banks d=12,24,64 use 2,085 exact boundary/inside/outside checks without expanding the mother table. The independent path partition implementation exhausts every selected eligible subset at depths 1,2,3 and tests 200 varying-density selections at each depth 4,5,6,7. It verifies 40,452 actual final grid paths avoiding all selected labels and 160,520 exact eligible-label partition counts. This directly replays both the transfer and the lower-bound combinatorial mechanism.
