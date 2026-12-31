# C7: exact freely prescribed clocks for the three-letter length-eight envelope, and rank-corrected hierarchical gluing

## What is proved

For **every** seven strictly increasing real times, there are three degree-at-most-three real polynomials whose strict upper-envelope word on the **entire real axis** is
\[
                     A\,B\,A\,C\,A\,C\,B\,C
\]
and whose consecutive switches occur at exactly those given times. Each switch is a transverse tie between just the adjacent winners. Rational times give rational coefficients by a closed formula. This is stronger than fitting eight ordered samples, allowing additional switches, or realizing the word at just one clock.

We prove a second statement: full-row-rank switch systems permit exact clock-preserving hierarchical composition of cubic envelopes. Binary \(ABAB\) and the ternary word above both satisfy the hypotheses, including control at both infinite tails. There are consequently \(n\)-letter whole-axis cubic words of length
\[
                  1+3(n-1)+\left\lfloor(n-1)/2\right\rfloor
\]
for **every prescribed set of switches** of that length minus one. More generally the construction applies to the ternary/binary hierarchy test described below, not just the displayed length family. We do not claim a new unrestricted extremal length, that all DS3 words are realizable, or a superlinear family. The prior pairwise-inflection theorem and the restricted sampled construction do not establish a joint bank with arbitrary exact clocks; here the polynomial bank is explicit.

## Three cubics and a secant line

Write the seven times as \(b_1<b_2<c_1<c_2<c_3<v<w\). Take
\[
 P(t)=(t-b_1)(t-b_2),\quad Q(t)=\prod_{i=1}^3(t-c_i),\quad
 H(t)=Q(t)/P(t).
\]
Let \(L\) be the affine line interpolating \(H\) at \(v,w\). Set
\[
                  f_A=0,\qquad f_B=P L,\qquad f_C=Q .
\]

On \(t\ge c_3\), \(H\) is strictly increasing and strictly convex. For monotonicity write \(H=(t-c_3)\prod_{i=1}^2 (t-c_i)/(t-b_i)\); the two ratios are positive and increasing there. For convexity divide to obtain \(H=t+\mathrm{const}+a/(t-b_1)-b/(t-b_2)\), where \(a,b>0\) and
\[
 \frac{a}{b}=\prod_{i=1}^3\frac{c_i-b_1}{c_i-b_2}>
                    \left(\frac{t-b_1}{t-b_2}\right)^3
                  \quad(t\ge c_3).
\]
Indeed \((x-b_1)/(x-b_2)\) strictly decreases for \(x>b_2\), with at least two of the \(c_i<t\) even at \(t=c_3\). This inequality is precisely \(H''>0\). As \(H'(t)\to1\), the positive secant slope \(k\) is strictly below 1. Strict convexity gives \(L(c_3)<H(c_3)=0\), whereas \(L(v)=H(v)>0\); thus the unique root \(b_3\) of \(L\) is in \((c_3,v)\).

Before \(c_3\), \(f_B\) is positive only on \((b_1,b_2)\), and \(f_C\) is positive only on \((c_1,c_2)\); those intervals are disjoint. Elsewhere before \(c_3\) the zero polynomial is strictly above both, away from the stated switches. After \(c_3\), \(f_C>0\), and \(P>0\). The secant is strictly above \(H\) on \((v,w)\) and below \(H\) outside \([v,w]\) on this right-hand interval, so \(B\) wins exactly on \((v,w)\), and \(C\) otherwise. All seven winning crossings are simple: the four early roots and \(c_3\) are simple, and the strict convexity gives \(H'(v)<k<H'(w)\). The cubic coefficients are \(0,k,1\) in increasing order, giving unique tail leaders. This proves the whole-axis statement, including absence of hidden winning switches.

## Full-rank switch correction over the rationals

For a primitive bank \(p_0,\dots,p_{k-1}\), with consecutive winners \(i_0,\dots,i_s\) and prescribed clocks \(\tau_1,\dots,\tau_s\), define the linear map
\[
 {\cal E}(r)_j=r_{i_{j-1}}(\tau_j)-r_{i_j}(\tau_j),
 \qquad r_i\in\mathbb R[t]_{\le3},\quad r_0=0.
\]
For the ternary template it has full row rank seven. Indeed in its homogeneous kernel \(r_B\) vanishes at \(b_1,b_2\), and \(r_C\) at \(c_1,c_2,c_3\). Hence \(r_B=P\,L_0\) for an affine \(L_0\), and \(r_C=k_0 Q\). The final equations fix \(L_0\) uniquely as the line through \(k_0 H(v),k_0 H(w)\). The kernel has dimension one in an eight-dimensional domain. For binary \(ABAB\) use \(p_A=0,\ p_B=\prod_{j=1}^3(t-\tau_j)\): the three evaluation constraints have rank three in the four-dimensional variable \(r_B\). Renaming letters and time reversal preserve these properties.

Consider general cubic primitives with (i) simple two-way winning switches and no other top ties, (ii) unique minimum and maximum cubic leading coefficients among their respective tail winners (equivalently the corresponding cubic-tail gaps are strict), and (iii) a surjective \({\cal E}\). Every primitive may have its own clocks. At its \(i\)-th child suppose a whole-axis cubic bank \(g_{ia}\) is already given, with the same strictness and unique-tail properties. Arrange its switches disjointly from the primitive clocks. At any primitive switch \(\tau_j\), let \(h_i(\tau_j)=\max_a g_{ia}(\tau_j)\). For the two switching children \(i=i_{j-1}\) and \(i'=i_j\), prescribe
\[
                {\cal E}(r)_j=h_{i'}(\tau_j)-h_i(\tau_j).
\]
Surjectivity gives one simultaneous correction by cubic polynomials \(r_i\), independent of the child labels \(a\). Define all new winners as genuine cubics
\[
             F_{ia}(t)=p_i(t)+\epsilon\bigl(r_i(t)+g_{ia}(t)\bigr).
\]
Within each child the comparisons are exactly unchanged. The specified equalities hold **at the original exact clocks**, for every \(\epsilon\).

For sufficiently small \(\epsilon>0\) this bank follows the primitive winner and that child's internal winner, at every real time. Outside small disjoint neighborhoods of the finitely many primitive switches, the primitive winner has a uniform positive gap after division by \(1+|t|^3\): on the compact middle interval this is continuity, and on each infinite tail it follows from the strict cubic leading gaps. The finitely many perturbations divided by the same weight are uniformly bounded. In a neighborhood of each old switch, the other children have a strict gap. The two active child banks have fixed unique internal winners there because no internal switch equals that clock. The old difference has derivative bounded away from zero; for small \(\epsilon\) the perturbed difference has the same derivative sign there and its root is **exactly** the old clock by the correction equation. No extra switch is created. An internal winning switch in an active child remains simple and at its exact original time by cancellation within that child; inactive-child events do not change the global winner. The unique tail leading gaps persist also between leaves within a winning child (after scaling by \(\epsilon\)). This proves the composition step and permits iteration from singleton leaves upward. Rational clocks and rational child banks give rational corrections by linear algebra, and sufficiently small positive rational \(\epsilon\) is enough. One need not solve a nonlinear limiting equation.

An equivalent language test: choose a tree partition of the alphabet. At each internal node restrict the target word to the leaves below that node, replace each remaining letter by its child, then compress consecutive equal children. Suppose each such word is one of the admitted arbitrary-clock primitives (for instance the binary or ternary template, up to relabeling or time reversal). Assign a visible change between **adjacent** global letters to their lowest common ancestor, at its prescribed global time. In the projected sequence a switch between visits separated by an interval when the node is inactive may instead be placed strictly inside that inactive time interval; make all such hidden clocks distinct from the finitely many other clocks. These choices preserve each projected chronological order because neighboring switches are separated by an actual visit. The top-down selection at all nonswitch times is exactly the target word; the polynomial gluing implements that selection. This holds even when the same child is entered multiple times with different internal winners. Hidden clocks here describe only a subordinate selector changing while inactive, not an extra switch of the final envelope.

## A sharp size formula for these two primitive budgets

In a hierarchy with \(t\) ternary nodes and \(b\) binary nodes, \(n=1+2t+b\). Every visible transition is a distinct local transition at its lowest common ancestor, so the total length is at most \(1+7t+3b\). Equality is realized: start with a single leaf and replace a leaf of the current word by the first letter of a fresh primitive at each of its occurrences except the last, at which the whole primitive word is inserted (with disjoint child labels). Local projections recover the old word and the new whole primitive. Each expansion adds exactly seven transitions for two new labels, or three for one. Maximizing \(t\) gives the displayed \(1+3(n-1)+\lfloor(n-1)/2\rfloor\). The construction works with any requested clocks, not merely for the numerical samples used in testing. For example seven letters give 22 runs at 21 arbitrary prescribed switches. This is only a sharp size formula **within the two-primitive transition charge**, not an upper bound for cubic envelopes or an improvement to any unrestricted extremal previously attained numerically. The three-letter primitive itself has eight runs, already above \(3n-2=7\) for the narrower single-burst sampled architecture.

## Independent exact control

Run `node check.mjs` with no packages. Native rational arithmetic constructs the actual leaf cubic coefficients, obtains corrections by Gaussian elimination and checks numerical rank over exact fractions. The acceptance step does **not** assume the construction is correct: for every expected winning interval and every competitor, an independent exact Sturm test rejects any interior zero and checks the strict sign. It further checks the precise two-way equality, strict third-party gap and derivative sign at each prescribed clock, including both unbounded tail intervals in the Sturm tests.

Fifty unrelated rational seven-clock schedules are checked directly. Six hierarchy sizes from three to eight labels realize respectively 8, 11, 15, 18, 22 and 25 exact whole-axis runs with 7 to 24 prescribed switches. An additional independent six-label interleaving has three truly hidden child transitions, a nonzero linear correction, and amplifies child scores by 65,536 to exercise the selection of a smaller valid scale. Its global 14 prescribed switching instants and 15 winners are checked exactly. The recorded replay includes 18 full-rank correction solves, 22 tried scales, and 3,273 exact sign/root/switch checks (including trials rejected before accepting a smaller scale). No assertions rely on fitting approximate crossing times.
