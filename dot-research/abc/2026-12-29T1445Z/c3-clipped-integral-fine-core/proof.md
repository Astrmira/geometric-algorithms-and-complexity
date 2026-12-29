# Explicit cutoff safety in the Chapter 12 integrated proof: late fine-cell ranks, clipped domains, and boundary windows

This note addresses an audit of the rectangularly clipped version of the main integrated separable-sum theorem in `paper/geometric-transversals/chapters/12-separation.tex`. Both coordinate logarithmic spread bounds are assumed for the application of that theorem (after gap compression); no new one-axis upper estimate is inferred here. The issue is whether adding arbitrary query-specific interval cutoffs \(X\in I,\ Y\in J\) invalidates the late-interior step's inference of true-hit weight from fine-cell populations and monotone ranks. An arbitrary fine-cell witness satisfying the uncut polynomial inequality need **not** satisfy the cutoffs. We give the necessary branch trim and the precise containment/slack check, together with controls showing why those safeguards matter.

## 1. Initial product-domain trimming, full sections and root origin

Take one monotonicity product of a clipped query after the usual bounded-degree monotone decomposition, and reflect coordinates so the axial summand \(p\) decreases and the angular summand \(q\) increases. Denote the actually supplied intervals there by \(I_0=[u_0,v_0]\), \(J_0=[c_0,d_0]\); open or mixed endpoints can be represented with finite label ranks. For the packing calculation we may use strictly perturbed cutoff endpoints within adjacent label gaps so that the finite signs are unchanged. Constant-function cases have bounded unions of rectangles, as in the main proof.

The accepted sets on each axial section are
\[
                     \{Y\in J_0:q(Y)<-p(X)\}.
\]
There are three possibilities along the \(X\)-monotone interval:

* no accepted section, if \(-p(X)\le q(c_0)\) (up to the chosen finite endpoint convention);
* a full angular section, if \(-p(X)>q(d_0)\);
* a nontrivial boundary in \(J_0\), otherwise.

Because \(p\) is monotone, their dividing \(X\) values produce only boundedly many pieces. Pay for full accepted sections by the planar rectangle nets; ignore empty sections. Retain the interval of \(X\) on which the continuous branch \(F_{\rm abs}(X)=q^{-1}(-p(X))\) is inside the actual angular cutoff. Denote this **trimmed** axial product by \([u,v]\subseteq I_0\). Replace its angular upper endpoint if necessary by \(d=F_{\rm abs}(v)\le d_0\). This does not discard any hits there, since \(F_{\rm abs}\) increases and every accepted \(Y\) is below it. Take \(c=c_0\) or the corresponding trimmed monotonicity endpoint. We have
\[
       u_0\le u\le X\le v\le v_0,\qquad
                           c_0\le c\le F_{\rm abs}(X)\le d\le d_0.
       \tag{1}
\]
This harmless preliminary trim is the actual product interval on which the rest of the main proof works. It is essential to do it before inferring a clipped witness from slack against a polynomial boundary. If \(F_{\rm abs}\) is constant on a component, it is a rectangle case. Equality or critical-value rows/columns have the corresponding bounded univariate/rectangle treatment.

Now apply the main proof's locating-an-origin grouping on this product, with its usual bounded corner rectangle and its two symmetric directions. The extra initial cutoffs have only replaced its endpoints by other arbitrary interval endpoints; normalization and interpolation are on those intervals. In a retained last-child group, the fixed origin \(o\) is the minimum sample abscissa in that child. Because this child is the last of at least two intersected children at the split of the marked interval (the one-rank case is handled at its leaf), its minimum is at least the starting endpoint of the marked interval: \(o\ge u\). All labels of the group have \(X'\ge o\). Put \(R_0=v-o\), \(s=F_{\rm abs}(o)\). If the branch is absent at \(o\), complete or empty sections were already separated; if some vertical portion is accepted at \(o\), pay for \(Y\le s\) by rectangles as the main proof does. The remaining marks have \(X>o,\ Y>s\) and the inequality takes the usual form
\[
       t=X-o>0,\quad
       G(t)=p(o)-p(o+t),\quad H(z)=q(s+z)-q(s),
       \quad F(t)=H^{-1}(G(t)),\quad 0<Y-s<F(t).            \tag{2}
\]
For every \(X=o+t\) inside the trimmed horizontal interval, (1) gives
\[
                             s+F(t)=F_{\rm abs}(X)\le d. \tag{3}
\]
Thus a future witness satisfying \(Y'>s\) and \(Y'-s<F(t')\) for an \(X'\in[o,v]\) is **automatically inside both actual angular cutoffs**, even if the fine vertical cell itself crosses \(c\) or \(d\). We will prove exactly these inequalities for all the relevant rank witnesses. There is no assumption that the entire fine vertical cell is inside \(J_0\).

## 2. Explicit axial fine-core containment and bounded exceptional time windows

On a dominant-term piece of (2), the main proof uses \(H_*=-\nu\log_2(X-o)\), \(A=-\nu\log_2 R_0\) for \(\nu>0\), and bounds
\[
               2^{-B}2^{\xi-H_*}\le F(t)\le 2^B2^{\xi-H_*}
               \tag{4}
\]
with fixed degree-dependent \(B\). The kept directional part away from the endpoint gives \(H_*-A\ge\text{a fixed positive constant}\). The bounded initial times have their original separate treatment. A late time \(i\) has
\[
                H_*-A\in[2^i,2^{i+1}].
\]
The fine horizontal cell containing a marked point has length \(2^{i-3}\) in this coordinate, with either of the shifted grids. Its entire span is consequently contained in the **fine core**
\[
           \left[A+\tfrac78\,2^i,\ A+\tfrac{17}{8}\,2^i\right].
               \tag{5}
\]
Indeed add or subtract one fine-cell length from the two time endpoints. In particular every candidate \(H_*'\) in this fine cell is strictly greater than \(A\), so \(t'=2^{-H_*'/\nu}<R_0\), i.e.
\[
                         X'=o+t'\le v,\qquad X'\ge o\ge u_0.
               \tag{6}
\]
The upper axial cutoff is therefore redundant **inside each participating fine horizontal cell**. The lower cutoff holds by the origin-group construction (also \(X'>o\)). A coarse cell of the much larger length \(2^{i+5}\) can cross \(A\), and generally does. It is used only for population denominators, never as the set of candidate hit witnesses. The argument bounds its entire population by saying that a sufficiently large fraction of it lies in a relevant fine intersection, and a fraction of that fine intersection truly hits. It does not demand that all coarse-cell sites satisfy the cut. This distinction is necessary.

For (4) and (3) at the witness, we also need the whole fine horizontal cell to stay in the chosen piece of (2). If a new cut endpoint or a dominant-term/monotonicity endpoint has \(H_*\)-coordinate \(H_0\), the only troublesome times are those for which \(H_0\) lies in the enlarged interval (5). For \(H_0>A\) their index must satisfy
\[
        \tfrac78\,2^i\le H_0-A\le\tfrac{17}{8}\,2^i .
\]
The ratio \(17/7<3\) shows there are at most three such integer times, independently of how huge the numeric scale is. Endpoints at or below \(A\) are never inside (5). Endpoints corresponding to \(X=o\) are at infinite \(H_*\) and are already the exceptional origin row, not a finite time. There are boundedly many endpoints per original query, including the new clipped branch-entry/exit cuts, so only boundedly many additional exceptional times.

These exceptional times are paid by the main proof's **single-time uniform window estimate**, rather than asserting that fine-cell signs cross the piece boundary safely. Explicitly, for each such time the horizontal span is contained in a bounded number of consecutive cells of length \(2^{i-3}\) within (5), all having \(H_*>A\) and belonging to the origin group. Use the grid-window groups of the original Locating an origin step. Through each label there are at most \(O(L)\) such single-time candidate strings in a fixed origin group (the horizontal logarithmic span bound controls the number of times); the bounded number of additional endpoint tests changes that occurrence budget by only a constant. The origin-group occurrence count is still the original \(N L^{O(1)}\) of this step. The marked pieces are ordered by \(Y\). On any shared group \(X\le v\), comparison against the actual clipped monotone query is a horizontal suffix, including its lower axial cutoff \(u_0\). Its threshold boundary may include the lower endpoint or be wholly full/empty, which changes the algebraic branch comparison at only boundedly many values. The additional angular intervals \(J_0\) are intervals in that very \(Y\) order: outside their overlap only one member can mark, and in the overlap the usual bounded-degree horizontal boundary comparisons apply. This is the original ordered-group hypothesis with actual clipped traces. Thus the uniform window theorem applies with one window length \(h=O(1)\). A query carrying a fixed fraction of \(r\) marks on its bounded exceptional-time list has one such window of depth \(\Omega_b(r)\); it is hit at \(O_b((N/r)(1+\ln L))\) cost by choosing the window parameter of order \(r/(1+\ln L)\) in the uniform estimate. In the full integrated budget this is \(O_b(N L(1+\ln L))\), within the published bound. In the original proof the exceptional-dominant times were already paid in this way, and arbitrary initial cutoffs add only boundedly many endpoints. No assumption that their heights are generic or sample coordinate values is needed.

For every nonexceptional late fine horizontal cell, (4) and (3) consequently hold throughout its candidate axial range. The coarse cell being wider does not change these facts.

## 3. Explicit late fine-cell rank-witness inequalities

Work on such a safe fine horizontal cell and in a fine vertical cell of side \(e_i\). The main proof chooses \(e_i\) so that on the whole participating fine horizontal cell
\[
                     2^{H_*'}e_i<2^{\xi-B-8}.             \tag{7}
\]
A retained deep interior mark has
\[
               0<Y-s< 2^{\xi-H_*-B-6}.                  \tag{8}
\]
The angular lower and upper cutoffs (1) must hold not just for the mark but for every rank-selected witness used to infer population depth. We verify this now.

**Fine cell above \(s\).** This is a cell lying strictly above the root's fine vertical cell, so every label in it has \(Y'>s\). In that cell the monotone-rank witness chosen by the main proof has \(H_*'\le H_*\). Since its ordinate differs from the original mark's by at most \(e_i\), (7),(8) imply
\[
 \begin{split}
 0<Y'-s &\le (Y-s)+e_i\\
        &<2^{\xi-B-H_*'}(2^{-6}+2^{-8})
                         <2^{\xi-B-H_*'}\le F(t').
 \end{split}
 \tag{11}
\]
In the first inequality we used that it is the same vertical fine cell; in the second, \(H_*'\le H_*\). Both \(t',H_*'\) lie in the safe piece/cell by Section 2. Then (3),(6) prove actual product inclusion
\[
                              (X',Y')\in I_0\times J_0.
\]
In particular even if one fine vertical cell extends past the original angular upper rank cut, no label there can satisfy the displayed witness inequalities while falling beyond that cutoff, since (11) puts it strictly below \(F_{\rm abs}(X')\le d_0\).

**Fine cell of \(s\).** Here the main proof uses witnesses with \(Y'\ge Y\); hence \(Y'>s\). Because \(Y'\) lies in the same fine cell as \(s\), \(0<Y'-s\le e_i\). By (7) throughout the whole fine horizontal cell, regardless of the ordering of the selected \(H_*'\),
\[
                       0<Y'-s\le e_i
                            <2^{\xi-B-H_*'-8}<F(t').      \tag{12}
\]
This again proves (1),(3),(6) for the actual labels selected. This case expressly covers a shifted fine cell straddling the actual lower angular cutoff \(c_0\): the labels counted by the **decreasing-\(Y\)** rank witness have \(Y'\ge Y>s\ge c_0\), not arbitrary positions in that cell's lower half.

The main rank step discards sites of rank strictly below its small mass fraction in increasing \(H_*\) or decreasing \(Y\). Thus it supplies at least that fraction of labels using respectively the conditions in (11) and (12); those conditions have just been verified against the actual clipped query one by one. It is legitimate to conclude the same true-hit fraction of the relevant fine intersection, which then bounds the full coarse population through the original population-loss estimates. No hypothetical hit outside either cutoff is counted. The fine-cell mass and four-corner entropy computations count actual labels, so they are unaffected by these arbitrary initial clipping intervals.

## 4. Other contained witnesses in the interior argument

The same cutoff reasoning applies to the two other uses of a constructed contained witness in the main proof.

* In the early interior construction the retained \(H_*\) interval is between first/last participating marked times in one piece (or one of the already clipped exceptional-window groups). Its \(X\) range stays in (1) by monotonicity of the conversion from \(H_*\), and its inequality additionally requires \(Y>s\). Its approximating root \(s'\) has the error prescribed in the main proof, \(2^{H_*}|s-s'|<2^{\xi-B-8}\); the retained test \(2^{H_*}(Y-s')<2^{\xi-B-4}\) therefore implies
\[
       0<Y-s<2^{\xi-B-H_*}(2^{-4}+2^{-8})<F(t).
\]
  Thus \(Y\le d\le d_0\), \(Y\ge c_0\). The contained early piece is not enlarged beyond the angular clip when replacing the moving origin by its representative.
* In the late special-minimizer step, the test picks sites in fine cells strictly above the query root's fine cell, and minimizes \(2^{H_*'}(Y'-s'')\) for its midpoint \(s''\). Both the interior mark and the minimizer lie in the same safe fine horizontal cell. If a genuine deep witness exists, (7),(8) bound its value, and hence the minimum, by \(2^{\xi-B}(2^{-6}+2^{-8})\). Adding the at most \(e_i\) error to translate \(s''\) back to \(s\) gives
\[
       2^{H_*'}(Y'-s)
                     <2^{\xi-B}(2^{-6}+2\cdot2^{-8})
                     <2^{\xi-B}.
\]
  Because the chosen cell is strictly above the root cell, \(Y'>s\), and (4) bounds it by the true upper branch. Thus the special minimizer is also an **actual clipped hit**, not only an uncut-polynomial hit.

These checks are all with actual full-domain query membership, rather than membership in a marking sub-band. The boundary grouping stage's algebraic comparisons use the actual product-domain overlap; in the common-root-path marking case both lower roots lie below marks, upper domain exits are bounded by their true branches as in (3), and axial piece endpoints are interval restrictions handled by the same exceptional-window grouping. Reflections and exchange of axes for the other directional case preserve (1)–(12), since this clipped-integral application has the original theorem's logarithmic-spread assumptions on both coordinates.

Consequently the interval-clipped version of the integrated theorem is valid with the initial branch trim and these safe-core domain checks. This argument covers bounded-degree polynomial and the cited bounded-positive-denominator rational extension; arbitrary query-specific interval cutoffs do not change the asymptotic bound because they introduce only boundedly many new trims and exceptional time endpoints. This is precisely the clipped corollary used in our angular-gap-compression and actual-axial-magnitude far-integral reductions. It does not supply a new one-axis near-boundary integrated theorem by itself: that would have to solve the distinct symmetric-direction grouping without the second coordinate's precision.

## 5. Independent exact control and two failures if the safeguards are omitted

The standalone `replay.js` supplies exact rational affine and quadratic examples with different original horizontal and angular interval restrictions, including a shifted fine vertical cell which **straddles the actual lower angular cutoff**. It explicitly trims away complete accepted sections, uses the exact branch upper boundary, checks both shifted horizontal grids against (5), and constructs above-root and same-root rank witnesses as in (11),(12), together with the late minimizing witness. It verifies every counted label lies within its actual originally supplied product cutoff and is a strict hit, not merely below the uncut polynomial.

There are 5 fixture query types, 2 nonempty complete-section trims, 150 safe fine cores, 3,420 candidate fine horizontal positions, 2,070 above-root and 3,420 same-root strict rank witnesses (5,490 total), and 300 minimizing-witness comparisons. In the last fixture the shifted fine vertical cells cross the actual lower cutoff on 30 cases, but all selected \(Y'\ge Y>s\) witnesses remain valid. The corresponding coarse horizontal cells cross the actual axial upper cutoff in 150 cases, while every actual fine-core witness stays on the allowed side. There are 70 explicit endpoint/enlarged-time-window checks, with at most the claimed constant count per endpoint.

Two deliberately invalid controls show why the trim and fine-core checks cannot be skipped:
* \(Y<X\), an angular upper cutoff \(d=2^{-20}\), and \(X=1/16\) form a complete accepted section. A shifted fine cell straddles \(d\); both a mark just below \(d\) and a proposed witness just above \(d\) satisfy the uncut polynomial inequality with enormous slack, but the latter is outside the actual clip. The preliminary full-section rectangle trim removes precisely this unsound inference.
* A coarse horizontal region allowing \(X>v\) can contain a polynomial-valid witness beyond the actual axial cutoff, even though a nearby mark has \(X<v\). The fine-core inequality (5), rather than mere dominance/slack, excludes such witnesses in the genuine argument.

All control arithmetic is exact rational BigInt or exact powers of two. The main integrated theorem's existing packing and entropy estimates are not rederived from these finite cases; this note supplies the missing domain-preservation details for its use with arbitrary clipped products.

