# C2: a linear group-code allowance in the weighted overlap-tail theorem

This strengthens the allowable group-code exponent in the direct corollary c2_weighted_tail_radial_mass_concentration. The weighted geometric theorem and all its actual-mark premises are unchanged. The proof improves only the information clock: there is no need to pay an amplified error recurrence across all O(log N) levels.

## 1. Improved quantitative statement

Use the notation and premises (A)–(C) of c2_weighted_overlap_tail_balanced_radial_groups. In particular actual rows have size k in [a ln N,b ln N], their law satisfies the exponential intersection tail with parameters a,b,ell,C, and the fixed aggregate atom bound is 1/(ck), where 0<c<=1. The colors may be chosen at arbitrarily small fixed error eta, with c independent of eta and the number of colors m_c. Strict pair-exclusive affine separation, robust projected heights, and common sign transfer outside eta m_c colors remain prerequisites.

There is a constant kappa>0 depending only on the fixed tail and sign-transfer constants, not on c, such that premise (B) can be replaced by
\[
       H(J\mid Pmark,G)\le \kappa c\ln N+o(\ln N) .               \tag{1}
\]
Here the entropy must be bounded for the normalized law on the candidate subclass. For example it follows uniformly for any conditioning if there are at most N^{kappa c+o(1)} feasible group keys per marked label (or per marked label and color). For each fixed c there remain positive constants eta, gamma chosen in the appropriate order so that the qualifying subclass has original law mass <N^{-gamma} for all sufficiently large N.

In particular the earlier radial-mass concentration corollary needs only a prescribed accessible apex library of per-label multiplicity N^{kappa' xi+o(1)} for a fixed positive mark-loss xi, for some kappa'>0 independent of xi. The number of occupied radial annuli per chart must still have subpolynomial key count (e.g. O(log N) for log-bit stock apices), and the chart/parity/normalization palette is finite. The constants in the eventual radius-annulus count M, error exponent gamma and starting N can still depend extremely on xi. This does not assert the global C2 strong-net closure.

## 2. Preliminary tail and ties

Suppose original subclass mass is at least N^{-gamma}; condition on it. The law on rows is now pi', and
\[
 \pi'\{|I\cap A|\ge t\}\le N^{-1+\gamma}(\ln N)^C e^{-\ell t}
\tag{2}
\]
for every fixed actual original member A. The deterministic actual sampled marks are chosen as in the established weighted theorem, with simultaneous overlap error eta for every comparison ball. Thus any pair sharing fewer than ck/16 labels has strictly ordered, distinct robust heights within its group.

Set
\[
 d_*=\min\{1/10,\ell a/10^4\},\quad
 \delta=c d_*,\qquad \gamma\le\min\{\delta/4,c\eta\}.              \tag{3}
\]
The group-height tie-class mass is bounded by
\[
 N^{-1+\gamma}(\ln N)^C
                   e^{-\ell ck/16+O(1)}
              \le N^{-1-4\delta}.
\tag{4}
\]
As before, at any tree node of global probability p>N^{-1-\delta}, the relative tie atom is at most N^{-3\delta}=o(1). A weighted median split preserving ties gives both children mass in [0.4p,0.6p] for all sufficiently large N. At any active node the six-reference posterior comparison of the established theorem applies with
\[
 t_v=\max\!\left(1,\left\lceil
    \frac{(\ln(1/p_v)-(1-\gamma)\ln N+(C+5)\ln\ln N)_+}{\ell}
                       \right\rceil\right),
 \quad u_v=t_v/(ck)+\eta .                                      \tag{5}
\]
Indeed each fixed-reference bad-overlap mass is at most log^{-5} N, and throughout p_v>N^{-1-\delta} we have t_v/(ck)<= (\delta+\gamma)/(\ell ca)+o(1), small enough for the same robust-height and exclusive-comparison arguments. The conditional posterior side-disagreement rate is at most C_1(u_v+2eta+log^{-5} N), with absolute C_1. The only change below is which refinement depths must use its variable t_v.

## 3. First-phase cut: all early levels pay only constant-error entropy

Start separately from each group root J. Refine median nodes only while their global mass p_v>N^{-1+\gamma}. Carry each node forward unchanged once it reaches p_v<=N^{-1+\gamma}. This defines a well-defined finite cut V_start of the original forest; root groups already below that mass are immediately in the cut. The number of synchronous rounds, allowing stopped nodes to pass through unchanged, is at most C_0 ln N with an absolute constant C_0, because each refined child decreases global mass by a factor at most 0.6.

At every refining first-phase node,
\[
 \ln(1/p_v)-(1-\gamma)\ln N <0,\qquad
             t_v=O_\ell((C+5)\ln\ln N+1).
\]
For fixed c, eta and all sufficiently large N, (5) thus gives u_v<=2eta. The weighted six-reference comparison bounds the incremental conditional binary entropy of any such node by h(C_2 eta), after enlarging a fixed constant C_2 for the reference exceptions and taking eta small; h is natural-log binary entropy. Terminal nodes incur no bit. The usual conditional-entropy chain rule for this refinement (including the group in each index) gives
\[
 z_{\rm start}:=\frac{H(V_{\rm start}\mid Pmark,G)}{\ln N}
       \le \kappa c+C_0h(C_2\eta)+o(1).                         \tag{6}
\]
The entire first phase has no self-amplifying information-tail term. Crucially we are not conditioning on "row is early" and changing the law: V_start is a deterministic cut of the weighted forest and all probabilities remain global pi' probabilities.

## 4. Second-phase cut and a scaled recurrence

From V_start, continue refining until the original stop p_v<=N^{-1-\delta}. Any group already below the latter mass is simply carried forward. Every other starting node has p_v<=N^{-1+\gamma}. Therefore each nonterminal trajectory requires at most
\[
 D_2\le 1+\Big\lceil\frac{(\gamma+\delta)\ln N}
                                  {\ln(5/3)}\Big\rceil
        \le C_4 c\ln N+O(1),                                   \tag{7}
\]
where C_4 depends only on d_* (use gamma<=delta/4), not on c. We synchronize these second-phase rounds, carrying terminal nodes unchanged. Write V_d for this refinement sequence with V_0=V_start, Z_d=H(V_d|Pmark,G) and z_d=Z_d/ln N.

The information-tail estimate of the established weighted theorem is valid at each such cut for the same global law:
\[
 {\mathbb E}\big[(\ln(1/p_{V_d})-(1-\gamma)\ln N)_+\big]
       \le Z_d+\ln m_c+\gamma\ln N+1 .                          \tag{8}
\]
Indeed for every occurring (node,p) the joint atom gives p_node>=Pr(Pmark=p)Pr(V_d=node|Pmark=p); the mean positive surprisal excess of an N-valued label over ln N is <=1. Introducing G changes conditional entropy by at most ln m_c. Terminal nodes, if present, cause no entropy increment, so one may still use the whole-cut upper bound in (8).

Since k>=a ln N, averaging u_v in (5) over all active nodes and using gamma<=c eta shows
\[
 \overline{u}_d \le C_5 (z_d+c\eta)/c
\tag{9}
\]
for all sufficiently large N, with C_5 depending on ell,a,C but not c,eta,m_c. In fact the explicit remaining terms are O((ln m_c+ln ln N+1)/(c ln N)), which can be absorbed in eta for fixed c,eta,m_c. Add the reference comparison's eta and log^{-5} N terms to the right of (9) by increasing C_5. The average entropy increment is bounded by the binary entropy of the average posterior disagreement, by concavity, with zero contribution for terminal nodes.

Let y_d=z_d+c eta. In the small regime y_d/c<=xi_*, with xi_*>0 a fixed sufficiently small constant, the bound h(q)<=q ln(e/q) with q<=C_6 y_d/c gives, upon increasing a fixed C_7,
\[
    y_{d+1}\le y_d+
       \frac{C_7}{c\ln N}y_d \ln\frac{ec}{y_d}.                 \tag{10}
\]
C_7 and xi_* depend only on the fixed tail and geometry-comparison constants, not on c. Retaining c in the numerator inside the logarithm is important: the binary uncertainty corresponds to the ratio y_d/c, not to y_d itself.

Put omega_d=ln(ec/y_d). Equation (10) and ln(1+x)<=x give
\[
          \omega_{d+1}\ge(1-C_7/(c\ln N))\omega_d .
\tag{11}
\]
For sufficiently large N at fixed c, over all D_2<=C_4 c ln N+O(1) steps the multiplicative shrink factor is at least exp(-C_8), for a fixed C_8 depending on C_4,C_7 only. In particular it is bounded below independently of c, unlike the all-depth recurrence.

## 5. Choices and contradiction

Fix a positive kappa sufficiently small, depending only on the constants above, so that
\[
 e^{-C_8}\ln(e/(3\kappa))>
            \ln\!\big(e/\min\{\xi_*,d_*/4\}\big).
\tag{12}
\]
Now c is any desired fixed positive density (chosen before eta). Choose eta small enough that C_0 h(C_2 eta)<=kappa c/2 and eta<=kappa/4; shrink it for all previous fixed comparison requirements. Choose m_c and the mark groups with that eta and with the same density c, then gamma>0 obeying (3). For sufficiently large N, (1), (6), and the o(1) allowance yield y_0<=3kappa c. The induction under (10) is legitimate: (12) bounds all partial iterates in y_d/c<xi_* and gives at the second-phase endpoint
\[
                   z_{D_2}+c\eta<cd_*/4=\delta/4.              \tag{13}
\]
But every final node has global probability <=N^{-1-\delta}, so H(V_{D_2})>=(1+\delta)ln N. Observing one actual label and one color has entropy at most ln N+ln m_c. Consequently
\[
                 z_{D_2}\ge\delta-\ln m_c/\ln N,
\]
contradicting (13) at fixed m_c. This proves the improved linear allowance.

The phase split uses the global mass threshold N^{-1+gamma}, not group-conditional mass. Small initial groups need no first-phase levels, and even groups initially below N^{-1-delta} can remain leaves from the start; the final entropy lower bound handles all of them. No assertion about height coordinate bit complexity is needed. This is why the improvement works for arbitrary real heights under the fixed weighted group premises, just as the underlying theorem does.

## 6. Geometric use and current limit

In the earlier radial mass-concentration application, a failed annulus cover with mark loss xi yields, after discarding crowded annuli and splitting parity, pools of aggregate atom density c>=c_* xi for an absolute c_*>0 from the fixed geometric rounding losses. Color interval endpoint codes use N^{o(1)} possibilities per mark, and normalizing an angular coefficient adds a finite flag. Hence an apex stock library of membership N^{kappa c_* xi/2+o(1)} gives (1), with slack. The zero-angular branch is a planar halfplane trace count under the tail law and remains negligible for a sufficiently small such exponent (decrease kappa against ell a if needed).

This improves the previous double-exponentially small library allowance to a linear fraction of retained marked mass. It is not a solution for arbitrary row-selected apices: in the earlier precision-free local-to-comb extraction the guaranteed aggregate mass c_* can decrease superexponentially with inverse library exponent. The inequality "library exponent <=kappa c_*" is not established for that construction. A new mass-efficient group/apex assignment is still needed for the unrestricted strong-net problem.

The proof is a deterministic information-cut refinement of the already audited weighted theorem, not a new numerical geometry claim. Its actual mark, stratified sampling and physical radial projection interfaces are those in c2_weighted_overlap_tail_balanced_radial_groups, with its independent exact replay.

The companion exact replay uses BigInt mass thresholds on five compressed forests with log2 N from 64 to 1024, preserving total global mass while roots/cut nodes stop at different depths. The late rounds are 5, 10, 20, 40 and 80, below the exact 3/5 balance bounds 7, 14, 28, 55 and 109. Sixteen additional weighted finite forests have repeated heights, varied root masses, five marked colors and shared labels; the replay keeps ties intact, checks all conditional joint count partitions, and verifies the conditional-entropy telescoping identity as formal integer coefficients of log(weight), with no floating logarithms. These synthetic laws test bookkeeping only, not geometric overlap-tail realization.


## 7. Linear exceptional mass exponent as well

A small further refinement allows both the initial group exponent theta and the exceptional-mass exponent gamma to be linear in c. Choose kappa smaller by an absolute constant factor and suppose theta,gamma>=0 are fixed with theta+gamma<=kappa c (gamma>0 for a nontrivial exceptional statement). Replace (3)'s gamma<=c eta by gamma<=delta/4, which follows from this choice of kappa. Keep (5)–(8), including the first-phase threshold N^{-1+gamma}, unchanged.

For (9) and (10) instead set y_d=z_d+gamma+c eta. The explicit gamma contribution in (8) is now included in y/c, so the same scaled recurrence follows with constants independent of c. Its second-phase length still satisfies (7), because gamma<=delta/4. Initially y_0<=theta+gamma+C_0 h(C_2 eta)+c eta+o(1). First choose the new kappa small enough to satisfy (12) with room, then choose eta sufficiently small depending on c, before the mark count and group construction. Thus y_0<=3 kappa c. The same induction gives z_D<=y_D<delta/4 and contradiction. Hence the subclass law mass is <N^{-gamma} for every fixed theta,gamma with theta+gamma<=kappa c, under the same geometric premises. In particular when theta<=kappa c/2 one may take gamma=kappa c/2. The chart-trace zero-angular branch in applications may need a further fixed decrease of kappa against ell a. This refinement does not require new geometric or entropy bookkeeping controls.
