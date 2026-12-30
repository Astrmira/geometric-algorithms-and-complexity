# Actual defect moment-curve separation, signed polynomial threshold certificates, and joint ancestry/activation quasipolynomial acquisition
2026-12-27 | B4 | Pure mathematics | Conditional deterministic threshold theorem

A positive mean gain is not necessary to construct a low-defect word from an independently activatable component distribution. This proof replaces the scalar mean by exact low-degree moments of the whole **actual integer physical defect**. A finite signed polynomial LP separates those moments from the convex hull of defect counts that are too large. Exact conditional expectation then produces a threshold-valid word. A joint ancestor-tree interval version acquires this certificate even before choosing an actual component orientation, and its runtime is strict quasipolynomial at logarithmic degrees/depths.

This is not an assertion that the required moment separation or rare lower-tail probability holds on arbitrary source instances. The exact oracle failure has a precise moment-geometry interpretation, not a source-NO interpretation.

Mother constructions: the actual mixed binary/ternary component contraction and ancestry-meeting CE, the direct nonlinear row payoff decision tree, and independent component-union activation. We use the actual returned/verified graph partition framework but prove the moment theorem independently below.

## 1. Actual product law and exact joint false-row products

Fix a Boolean source incumbent w on actual truth variables. Each physical source clause has arity at most three (binary/ternary suffices), and each clause counts unit defect. Let m be the number of physical counted clauses, including multiplicities. If some private/fixed rows are removed by a previously verified safe retraction, use exactly its retained physical defect objective with the guaranteed backfill. Fixed true rows contribute no defect; fixed false positions can be dropped from an actual retained row. We use a polynomial-size integer range 0,...,m for defect. Arbitrary very large encoded row weights would require a separate threshold-constraint acquisition argument; they are not needed here.

Let the actual truth variables be partitioned into verified components, and let X_C independently activate each component with rational probability p (or fixed rational component-specific probabilities in this fixed-partition section). The actual word flips all variables in activated components, nothing else. Let D be its total number of false physical rows.

For each row r, its actual false-row indicator I_r is a conjunction of required component activation bits, or identically zero: a currently true literal must have its component activated, and a currently false literal must have its component inactive, to make the row false. If the same component receives contradictory requirements, the row cannot become false. This uses actual distinct physical occurrences; no rowwise independence assumption is made.

For a tuple R=(r_1,...,r_j) of physical rows (repetition allowed), their indicator product is therefore the conjunction of ALL their actual activation requirements. If contradictory it is identically zero; otherwise its expectation is the product of p over distinct required-active components and 1-p over distinct required-inactive components. Repetition of a row or component does not duplicate its bit factor. Exact probabilities are elementary rational products. Conditional on any already assigned activation bits, contradicting requirements give probability zero and satisfied fixed requirements are removed; the remaining product is exact.

Let Z=D/m (m>0). For a degree bound d acquire its exact normalized moments
\[
 \mu_j=\mathbb E[Z^j]
 =m^{-j}\sum_{r_1,\ldots,r_j}\mathbb E[I_{r_1}\cdots I_{r_j}],
 \qquad j=1,\ldots,d,\quad \mu_0=1.
\]
This is the ordered-tuple expansion of D^j, hence exact even with repeated rows/indicators. There are m^j terms; each conjunction uses at most 3j literal/component requirements. The computation takes \(m^{O(d)}\) rational operations and polynomial bit complexity at each term. The same procedure computes every conditional moment after any prefix of activation-bit assignments.

## 2. Signed moment LP: exact degree-d threshold certificate and its convex-hull dual

Let r be an integer target defect threshold with 0<=r<m (if r>=m the goal is trivial). Seek a signed polynomial
\[
 P(x)=\sum_{j=0}^d a_j x^j
\]
whose value is nonpositive at every bad INTEGER count beyond r, but whose expectation under the actual activation law is positive. Normalize the coefficients by their L1 sum. This is the exact rational LP
\[
 \begin{array}{ll}
 \text{maximize}&\displaystyle\sum_{j=0}^d a_j\mu_j\\
 \text{subject to}&\displaystyle\sum_{j=0}^d a_j(k/m)^j\le0\quad(k=r+1,\ldots,m),\\
 &\displaystyle\sum_{j=0}^d |a_j|\le1.
 \end{array}
\]
Implement the last constraint with a_j=a_j^+-a_j^-, a_j^+,a_j^->=0, sum(a_j^++a_j^-)<=1. Compactness gives an optimum; standard rational LP gives exact feasibility, optimal sign and a rational certificate of polynomial bit length. The constraint is only at the actual bad integer support; no continuous sign restriction on the entire interval [r/m,1] is required, which allows stronger polynomial witnesses. A strict positive optimum is the certificate. All coefficients may have either sign.

**Constructive threshold extraction.** If the LP returns a polynomial with \(\mathbb E P(Z)>0\), assign the independent component activation bits one at a time to maximize its conditional expectation. Each conditional polynomial moment is computed exactly from the tuple expansion of Section 1. The two conditional expectations average to the current value with weights p,1-p (or the particular component probabilities), so at least one positive-probability branch is no worse. If a bit has deterministic probability zero/one, take that branch. At the complete assignment the actual value P(D/m) is still strictly positive. By the verified polynomial sign constraints the actual integer D cannot exceed r. Evaluate all physical rows and return the actual word. This is a deterministic threshold algorithm with \(m^{O(d)}\) time (including one polynomial factor for activation bits), not merely a tail-existence statement.

There is a precise convex-hull interpretation. Let
\[
 Q_{\rm bad}=\operatorname{conv}\{(1,k/m,(k/m)^2,\ldots,(k/m)^d): k=r+1,\ldots,m\}.
\]
The LP has a strictly positive optimum if and only if the exact moment vector \(\mu=(1,\mu_1,\ldots,\mu_d)\) lies outside this bad integer moment-curve polytope. If inside, every valid polynomial has expectation <=0. Conversely if outside, finite-dimensional strict separation of a compact convex set gives a linear functional with value at mu exceeding its maximum on Q_bad. Subtract that maximum from the constant coefficient (all vectors have first coordinate one), then normalize its coefficient L1 sum; this gives the stated strict LP certificate. Equivalently a nonpositive exact optimum gives a probability law supported on bad counts matching these first d moments, obtained by the elementary convex-combination feasibility LP. That is a moment-geometry insufficiency witness, not an assertion that the true activation distribution avoids good words, and not a source NO proof.

Thus this is the complete degree-d SIGNED polynomial threshold certificate for the specified exact moments, not a handpicked moment inequality. Degree one includes ordinary mean tests; higher degree can certify a rare favorable lower tail even with an unfavorable mean.

## 3. Joint orientation and activation: actual ancestry interval moments

We now acquire the moment certificate before choosing an actual component partition in a verified orientation-bit schedule family. This is precisely the compressed binary-component / ternary event-bundle framework of the mother notes. For a fixed layer, every retained base-node edge has a layer controlled by one independent affine orientation bit. The actual chosen graph has indegree <=1; candidate indegree <=2, and two incoming candidates have exact opposite layer literals (same XOR component bit) by the verified schedule. Outdegree may be arbitrarily large. Its weak components partition actual variables and hence determine the activation law. Fix a rational common p (one may test a prescribed finite bank of p values). The joint distribution first chooses fair independent orientation bits t, then independently activates each actual weak component with probability p.

For each ordered physical row tuple R=(r_1,...,r_j), let q_R(t) be the exact conditional probability, under the subsequent activation law on the actual component partition at t, that ALL these rows are false. By Section 1 it is determined solely by the joint component partition of their at most 3j actual positions. We do not replace it by the product of separate row probabilities. Repeated position/base-node IDs must be identified as known equal.

Build the bounded joint predecessor decision tree from the direct physical payoff theorem, now exploring the joint ancestry of ALL these positions. At most L predecessor tests per starting base node, at most one independent orientation bit queried per test: with two candidate incoming edges their opposite literals determine the active predecessor by that bit; with one its presence is decided by its bit; with zero stop. Reuse already queried bits. Record observed vertices, completed roots or directed cycles, and unresolved depth-capped walks. The resulting decision tree has at most \(2^{3j L}\) disjoint exhaustive conjunction leaves, with exact dyadic probabilities. Paths may repeat vertices on cycles; a detected repeated segment identifies the actual directed cycle terminal. At every leaf, observed intersections or the same completed terminal certify same weak component, whereas different completed root/cycle terminals certify distinct components. These are actual true relations for every complete orientation extending that leaf. No relation is inferred from mere failure to meet at bounded depth.

Enumerate all partitions of the tuple's <=3j actual positions consistent with the certified same/different information. There are at most the Bell number \(B_{3j}\le(3j)^{3j}=2^{O(j\log(j+1))}\). At least one partition is possible because the leaf has a completion, and the actual joint component partition of every completion is among them. For each candidate partition, combine the FULL tuple's false-literal requirements on its shared component classes: oldtrue positions require activated classes, oldfalse require inactive. If contradictory assign probability zero; otherwise if u,v distinct classes require one/zero, its exact probability is \(p^u(1-p)^v\). Take the minimum and maximum over these admissible partitions, denoted q^-_{R,a}, q^+_{R,a} at leaf a. Every completion t through that leaf satisfies
\[
 q^-_{R,a}\le q_R(t)\le q^+_{R,a}.
\]
This is sound even if some admissible abstract partitions cannot occur in the true retained graph; this only widens the interval. It also handles contradictory requirements between different rows sharing a component, which a product-of-row-marginals shortcut would miss.

Define the interval functions on complete orientations
\[
 \underline\mu_j(t)=m^{-j}\sum_R q^-_{R,\mathrm{leaf}(t)},\quad
 \overline\mu_j(t)=m^{-j}\sum_R q^+_{R,\mathrm{leaf}(t)}.
\]
They bound the actual conditional moment \(\mu_j(t)=\mathbb E[Z^j\mid t]\). Set both moment-zero bounds to one. Taking exact expectations over the independent orientation bits gives rational interval endpoints
\[
 L_j=\mathbb E_t\underline\mu_j(t),\qquad
 U_j=\mathbb E_t\overline\mu_j(t).
\]
Every expectation is a finite sum of its disjoint leaf constants times \(2^{-\#\mathrm{demanded\ bits}}\). The true joint-orientation-and-activation moment \(\mu_j=\mathbb E_t\mu_j(t)\) lies in [L_j,U_j]. Bounds are within [0,1] thanks to normalized moments.

**Complexity.** For degree j there are m^j ordered tuples and at most \(2^{3jL}\) leaves each, with \(2^{O(j\log(j+1))}\) partition work per leaf. Thus the total construction and conditional-expectation computation, allowing polynomial factors for all actual graph/bit operations, is
\[
 N^{O(d)}\,2^{O(dL+d\log(d+1))}
\]
where N denotes input/schedule size. In particular for both d,L=O(log N) this is \(N^{O(\log N)}\), strict quasipolynomial, independent of huge actual outgoing degrees or binary component sizes. All leaf probabilities are products of rational p^u(1-p)^v with u+v<=3j; the weighted orientation expectations add only dyadic factors with exponent <=3jL, and the normalized moment multiplies by m^{-j}. A common denominator using those powers gives polynomial bit length in input bits, j,L,log m and the log of the number of terms. No uncontrolled approximate summation or high-dimensional numerical oracle is used.

This interval construction is distinct from having exact joint moments. If all relevant partitions are determined in the ancestry leaves (e.g. every actual predecessor path terminates/repeats within L, or all query endpoint connectivities are already certified), the corresponding lower and upper moments coincide exactly. Otherwise their measured widths must be respected.

## 4. Robust signed interval LP and exact two-stage CE

Use coefficient variables a_j^+,a_j^->=0, a_j=a_j^+-a_j^-, with sum(a_j^++a_j^-)<=1 as before. Solve
\[
 \begin{array}{ll}
 \text{maximize}&\displaystyle
    \sum_j a_j^+ L_j-\sum_j a_j^- U_j\\
 \text{subject to}&\displaystyle
    \sum_j(a_j^+-a_j^-)(k/m)^j\le0\quad(k=r+1,\ldots,m),\\
 &\displaystyle\sum_j(a_j^++a_j^-)\le1 .
 \end{array}
\]
If its optimum is strictly positive, then for the true joint moment, even without knowing it exactly, \(\mathbb E P(Z)\) is strictly positive. More importantly the proof gives an explicit pessimistic estimator of orientation:
\[
 F(t)=\sum_j a_j^+\underline\mu_j(t)
      -\sum_j a_j^-\overline\mu_j(t)
 \le\mathbb E[P(Z)\mid t].
\]
The direction of the upper/lower choices on NEGATIVE coefficients is essential. Its exact expectation is the positive robust LP objective. It is a signed sum of fixed actual ancestry-leaf indicator values. Assign independent orientation bits sequentially to maximize the conditional expectation of this FIXED F. Evaluate each leaf probability under the prefix (zero if contradicted, otherwise a power of one half for its still-unassigned queried bits). The two branch expectations average to the current value even for signed coefficients. Thus a complete orientation t with F(t)>0 is acquired. Its actual component partition has strictly positive conditional expectation of P(Z). Finally apply the exact activation-bit conditional expectation of Section 2 on this verified partition (recompute actual conditional moments, not ancestry intervals). The resulting actual physical word satisfies P(D/m)>0 and hence D<=r. Both stages are deterministic and use actual row checks.

The whole procedure is target-free apart from the requested defect threshold r and fixed law parameter p. It uses the joint row tuple requirements, not independent surrogate events. One may evaluate the two layers separately and choose a positive certificate in either actual retained partition family, or include a separate random layer bit as another orientation parameter with the corresponding verified predecessor map. A finite predeclared bank of rational activation p values can be tested; no generic favorable p is assumed.

**Interval geometric interpretation.** Let B be the measured box of moment vectors, with coordinate zero fixed to one and j-th coordinate in [L_j,U_j]. The robust LP is positive iff B and Q_bad from Section 2 are disjoint. Indeed its objective for a fixed signed a is the minimum of a dot mu over B: take lower endpoint for positive a_j and upper for negative. The split-variable formulation can always choose nonoverlapping a_j^+/a_j^- for a desired a; if both are positive cancel the common part, which leaves P unchanged and cannot decrease the robust objective or violate normalization. Thus no certificate is lost by the LP formulation. If B intersects Q_bad, no polynomial nonpositive on Q_bad has positive minimum over the box. If disjoint, strict separation of the two compact convex sets, adjustment of constant coordinate one, and L1 normalization gives the certificate. This says precisely what the measured intervals can certify; intersection may be due solely to loose ancestry uncertainty, not actual distribution support.

Robustness: if an actual polynomial normalized by sum |a_j|<=1 has true joint expectation eta>0 and the measured interval widths satisfy \(\sum |a_j|(U_j-L_j)<\eta\), the robust LP must certify it. In particular the sufficient measured condition max_j(U_j-L_j)<eta works. This is an absolute certificate-margin condition; merely saying local neighborhoods usually small, or moments approximately close without comparison to eta, is not enough. Widening intervals never produces a false threshold acceptance.

## 5. Fixed relative-gap rare-tail amplifier

One way higher moments give a strict qualitative advantage is a rare but sufficiently deep lower-defect tail. Consider ANY actual activation distribution (fixed partition, or joint orientation/activation) and target r with 0<=r<m. Suppose it has true probability at least q>0 of D<=r-Delta, where Delta>=epsilon m for some fixed epsilon>0. This is a hypothesis on a real distribution of actual words, not a local pseudo-marginal assertion. If the threshold is too small to admit such a separated good region, this relative-depth hypothesis cannot hold.

For an integer t>=0 take
\[
 \widetilde P_t(D)=(r+1/2-D)(m+1-D)^t.
\]
This has degree t+1 and is nonpositive at every bad integer D>=r+1. At D<=r-Delta it is >=(Delta+1/2)(m+1-r+Delta)^t. All other good integer counts contribute nonnegative values. At a bad D its absolute value is <=m(m-r)^t (since D>=r+1, m+1-D<=m-r and D-r-1/2<=m). Hence
\[
 \mathbb E \widetilde P_t(D)
 \ge q(\Delta+1/2)(m+1-r+\Delta)^t
       -(1-q)m(m-r)^t.
\]
For m-r>=1 the base ratio is
\[
 \frac{m+1-r+\Delta}{m-r}\ge1+\epsilon,
\]
and Delta+1/2>=epsilon m. Thus it suffices that
\[
 q\,\epsilon(1+\epsilon)^t>1-q .
\]
For fixed epsilon and q>=N^{-c} for a fixed constant c, take t=O(log N) (an explicit conservative choice is any integer with \(q\epsilon(1+\epsilon)^t>1\)). Then the expectation is strictly positive, and the polynomial can be rewritten in Z=D/m and normalized by its finite coefficient L1 sum without changing any sign. The degree-d exact moment LP must find a positive certificate with d=t+1, or the joint interval LP does when its measured uncertainty is sufficiently below the actual normalized margin as in Section 4.

This gives a **strict quasipolynomial conditional threshold algorithm from inverse-polynomial true lower-tail mass with fixed relative depth**, even when the mean D is above the desired threshold or most words are bad. It does not prove that every satisfiable source has such a distribution or such low ancestry uncertainty. For exact threshold r=0 with no relative-depth separation this amplifier has no generic logarithmic-degree guarantee; the constructive control below instead uses the actual moment shape.

## 6. Strict fixed actual physical control: every common-p mean is unfavorable, degree-five certificate succeeds

Take nine variables a,b,c,d,e,f,g,h,i. The following five layers contain three physical ternary rows each, with each variable appearing exactly once in every layer:
\[
\begin{array}{lll}
(a\vee b\vee c)&(\neg d\vee\neg e\vee\neg f)&(\neg g\vee\neg h\vee\neg i)\\
(\neg a\vee d\vee g)&(\neg b\vee e\vee h)&(\neg c\vee f\vee i)\\
(\neg a\vee e\vee i)&(\neg b\vee f\vee g)&(\neg c\vee d\vee h)\\
(\neg d\vee a\vee g)&(\neg e\vee b\vee h)&(\neg f\vee c\vee i)\\
(\neg g\vee a\vee d)&(\neg h\vee b\vee e)&(\neg i\vee c\vee f).
\end{array}
\]
All physical rows are distinct and proper; the source is connected and each variable has exactly two negative and three positive occurrences. At the all-zero current word the true-count histogram is c_0=1,c_1=12,c_2=0,c_3=2. Hence the current word has one defect. Use singleton components (a valid verified partition, not claiming a low mandatory-event cancellation charge). Uniform independent activation of each truth variable with common p gives the exact scalar expected gain
\[
 H(p)=(3p-3p^2+p^3)-12p(1-p)^2-2p^3
     =p(-9+21p-13p^2).
\]
The quadratic factor's maximum over the real line is -9+441/52=-27/52<0. Thus H(p)<0 for EVERY p>0 (H(0)=0), so no common-p mean certificate succeeds. Nevertheless the actual source has exact assignments, e.g. all ones except d=i=0, as directly checked from the physical rows.

Fix p=1/2, not selected by a mean optimization. The uniform 512-word law was exhaustively evaluated once on this predeclared analytic stock. Its physical defect histogram for D=0,...,6 is
\[
 [39,153,190,97,30,2,1],
\]
with no larger defect counts. The expectation of D is \(960/512=15/8>1\). The exact integer moment numerators for degrees 0 through 5 with denominator 512 are
\[
 [512,960,2352,6678,21276,74550].
\]
Thus the unfavorable mean is directly verified.

Use the explicit degree-five polynomial in the actual integer defect
\[
 \widetilde P(D)=\prod_{j=1}^{5}(j-D).
\]
At every bad integer D>=1 its value is zero for 1..5, strictly negative for D>=6 (five negative factors). At D=0 it is 120. Its exact expected numerator under the same fixed uniform law is
\[
 39\cdot120-1\cdot120=4560,
\]
with denominator 512, hence strictly positive. A normalized certificate for Z=D/15 is \(P(Z)=\prod_{j=1}^5(j-15Z)/1860480\); the denominator is the sum of absolute polynomial coefficients, \(\prod_{j=1}^5(j+15)=1860480\). Thus it is a true feasible signed degree-five LP witness for target r=0. Within the simple odd-prefix-root family the degree-one and degree-three expectations are unfavorable (degree-one numerator -448, degree-three numerator -54); the explicit degree-five is positive. No claim of being globally minimal among all possible polynomials is made, and the algebraic coefficient choice from measured moments is the intended certificate step, not testing new stocks.

The exact conditional-expectation execution for this fixed polynomial also yields an actual satisfying word, without using the known example word. In variable order a,b,c,d,e,f,g,h,i, tie choose zero, the two conditional expectation numerators (using the unnormalized \(\widetilde P\), common denominators respectively 256,128,64,32,16,8,4,2,1) are:
\[
 (2160,2400), (1440,960), (720,720), (240,480),
 (240,240), (0,240), (120,120), (120,0), (0,120).
\]
Choosing the greater branch gives bits [1,0,0,1,0,1,0,0,1], actual D=0 and polynomial value 120. This is a verified strict example where EVERY ordinary scalar common-p mean law is unfavorable, but an exact signed moment certificate and deterministic conditional expectation succeed. It is one fixed singleton distribution, not a universal statement about SAT or all singleton product laws.

## 7. Scope and precise remaining challenge

This theorem is designed for the fixed-gap target, not just minimization of expected defect. Its conditional logarithmic-degree/time result is useful if an actual source-image distribution has inverse-polynomial low-defect probability with a fixed relative safety margin, or otherwise exhibits a directly measured moment separation. The ancestor-tree step permits correlated actual component partitions with no fictitious row independence, and explicitly measures uncertainty when the graph is too difficult to resolve at the chosen depth.

There is no proof here of such tail mass on every actual YES reduction image, no generic small uncertainty bound, and no universal low-degree moment certificate. Exact LP nonpositivity means only that the available degree-d moments are compatible with a distribution on bad integer counts; robust LP nonpositivity is weaker still. Either can occur even when a true exact word exists. Conversely a positive certificate always gives an actual verifiable physical threshold word, not an acceptance based on a pseudo-moment.

This is a pure mathematical certificate and one fully enumerated predeclared analytic control. No other stock or seed was sampled or tuned. No NP inclusion or universal BPP/QP algorithm is asserted.
