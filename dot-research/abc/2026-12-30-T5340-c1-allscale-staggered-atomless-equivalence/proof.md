# C1/C3: a finite power-window witness is equivalent to a full-scale sample and a fixed atomless law

## Scope and theorem

All ranges in this note are **free open Euclidean balls in \(\mathbb R^3\)**. A strong net of a finite stock chooses stock labels, and a strong net of a law \(\mu\) chooses points in \(\operatorname{supp}\mu\). Denote the latter minimum by \(T_\epsilon(\mu)\), for balls of measure at least \(\epsilon>0\). Define
\[
 G(n,r)=\min\{n,(n/r)(1+\ln(n/r))\}.
\]
The following existence statements are equivalent; the positive constants can differ.

1. There are fixed \(0<a<b<1\) and \(c>0\) such that for every sufficiently large integer \(n\) some \(n\) distinct sites \(P_n\) have \(\tau_r(P_n)\ge c(n/r)\ln(n/r)\) simultaneously for all integers \(n^a\le r\le n^b\).
2. For every sufficiently large integer \(n\) there is one \(n\)-site stock \(P_n\) with \(\tau_r(P_n)\ge cG(n,r)\) simultaneously for **all** integers \(1\le r\le n\).
3. One bounded injective rational sequence has the lower bound in item 2 for every sufficiently long prefix.
4. One compactly supported atomless probability law has \(T_\epsilon(\mu)\ge c\epsilon^{-1}\ln(1/\epsilon)\) for all sufficiently small positive real \(\epsilon\).
5. One compactly supported atomless law has the following observation property. For iid observations, almost surely all sufficiently long prefixes satisfy item 2. In fact, for any fixed \(J\ge0\), there are \(D,c_J>0\) such that almost surely eventually every length-\(n\) contiguous block starting at any integer offset \(0\le i\le n^J\), after arbitrary deletion of at most \(D\ln n\) observations, obeys \(\tau_r\ge c_J G(m,r)\) for all \(1\le r\le m\), where \(m\) is its survivor size.

The existence of a constant-size menu attaining a fixed positive fraction of the pointwise optimum on a fixed nontrivial power window is also equivalent. In item 1 it is essential that stocks exist for every sufficiently large size; we have not extended the implication to an arbitrarily sparse unbounded sequence of sizes.

This gives an additional equivalence of the original C1 all-threshold problem, the fixed-power-window problem, the C3 constant-menu problem, and the fixed atomless law all-mass-scales problem. **None of these existence statements is established unconditionally by this reduction.** No restriction on coordinates or radius, common core, or prescribed support is preserved on the query side. In particular no assertion is made for prescribed unit balls, cylinder support, or a uniform coordinate bit budget.

The monograph's current \`docs/advances/samples.md\` C1/C3 section already establishes three finite-window formulations involving one stock, a constant menu, and a rational sequence. It explicitly leaves the full-threshold and fixed-law quantifiers for further checking. This note proves those two transfers by staggered clocks on Cantor trees and relative sampling. The known free-ball pointwise bound and the elementary VC upper bound make the displayed orders equivalent to a fixed positive fraction of the pointwise optimal order, where needed. The Cantor step is not the existing pointwise extremal construction.

## 1. Exact geometric substitution preserving *all* descendants

Fix an \(n\)-site finite stock with \(n\) distinct points. The family of different stock traces of open balls is finite, since its ground set is finite. Choose one actual open witness ball for each nonempty trace. For each witness shrink its radius very slightly if needed: all hit labels remain strictly inside, and every miss becomes strictly outside. This gives positive separation at each of the finitely many site-witness pairs.

Given a parent closed ball \(U\) of positive radius, a sufficiently small positive similarity followed by translation places every stock site and every chosen witness ball (including its closure) in \(\operatorname{int}U\). Choose disjoint closed child balls \(U_p\) of positive radius around the transformed sites, also in \(\operatorname{int}U\), whose diameters are at most half the parent diameter. Make them small enough that, for every witness, all child balls for hit sites are wholly inside that open witness, and all child balls for missed sites are wholly disjoint from its closure. This follows from the strict finite sign conditions.

Any further descendants placed in these child balls preserve the complete trace table. A witness at this node is wholly contained in the parent; if disjoint parent balls are used across a level, it excludes every label in every other parent, even after unlimited subsequent substitutions.

For a rational finite stock its coordinates and child containers can be chosen rational; any real finite stock may first be approximated by distinct rational points while preserving the selected strict witnesses. For the law construction, rationality is not needed.

## 2. The Cantor forest: fixed power window implies every mass scale

Assume item 1, with its fixed \(a,b,c\). Choose rational (or real) protected endpoints
\[
 a<a'<b'<b,\qquad A_*=2-b',\qquad B_*=2-a'.
\]
Thus \(1<A_*<B_*<2\). Take a fixed positive power of two \(K\) sufficiently large that
\[
 1+1/K<B_*/A_* .
\]
Put \(w=1/K\), \(\ell=\log_2K\), and for each clock \(t=0,\ldots,K-1\) put \(L_t=K+t\). In clock \(t\), at generation \(j\ge0\) use
\[
 D_{t,j}=L_t2^j,\qquad n_{t,j}=2^{D_{t,j}},\qquad
 A_{t,j}=\sum_{0\le h<j}D_{t,h}=D_{t,j}-L_t.
\]
At sufficiently large generations place an item 1 stock of cardinality \(n_{t,j}\) in every parent of this tree. For finitely many initial generations below the hypothesis choose arbitrary stocks of that cardinality. Use the exact substitution of section 1 for every node. Root containers of the \(K\) trees are pairwise disjoint within one compact region. At every branching divide mass equally among the children, initially mass \(w\) per tree.

Formally in each tree take the product of the finite uniform child-choice measures along generations; map a sequence to the unique point in its nested containers, whose diameters go to zero. Combine the \(K\) resulting probability measures with weights \(w\). Its support is the finite union of the compact nested intersections. Every positive-mass cylinder consists of all its descendant limits, and its measure is exactly its designated mass. The singleton measure is zero because a point lies in a unique nested chain and the product of inverse child counts tends to zero. Thus the law is compactly supported and atomless.

### 2.1 A single clock stage

Write \(D=D_{t,j}\), \(L=L_t\), \(A=A_{t,j}=D-L\), \(n=2^D\). The number of generation-\(j\) parents in this tree is \(2^A\), each of measure \(w2^{-A}\), each child of measure \(w2^{-(A+D)}\). Let \(x=\log_2(1/\epsilon)\). Suppose
\[
 (2-b')D-L+\ell\ \le x\le\ (2-a')D-L+\ell.       \tag{1}
\]
With
\[
 s=\epsilon\,2^{A+D}/w,\qquad r=\lceil s\rceil
\]
we have \(n^{a'}\le s\le n^{b'}\). For large \(D\), item 1 applies at the rounded threshold \(r\), since \(n^a\le r\le n^b\). Every witness trace of at least \(r\) children has measure at least \(r w2^{-(A+D)}\ge\epsilon\), irrespective of the later finer geometry.

Let \(S\subseteq\operatorname{supp}\mu\) meet all balls of measure at least \(\epsilon\). Within any parent of this tree, project its selected points to their child labels. These labels hit every base trace of size at least \(r\). Selection in other parents or other clocks cannot help because all these witness balls are confined to this parent. Thus each parent needs at least \(c(n/r)\ln(n/r)\) points. Summing over the pairwise disjoint parents of the stage,
\[
 |S|\ge c\,2^A(n/r)\ln(n/r)\ge \frac{cw}{2\epsilon}\ln(n/r).
\]
Here \(s>1\) and \(r\le2s\). Also \(\ln(n/r)\ge(1-b')D\ln 2-\ln2\), while (1) gives \(x\le 3D\) at all sufficiently large stages. Hence
\[
 |S|\ \ge\ \frac{cw(1-b')}{12\epsilon}\ln(1/\epsilon)       \tag{2}
\]
after enlarging the finite initial-stage cutoff. The bound does not require a single set \(S\) to be reused across thresholds.

### 2.2 Why the finite staggered clocks have no gaps

The numbers \(D_{t,j}=(K+t)2^j\) are in increasing order with \(t=0,\ldots,K-1\) within generation \(j\), followed by \(D_{0,j+1}\). Every consecutive ratio is at most \(1+1/K\): for the boundary between generations the ratio is \(2K/(2K-1)\). The active interval in \(x\) of stage \(D\) is \([A_*D-L+\ell,B_*D-L+\ell]\).

Let \(D<D'\) be consecutive clock values, with \(L,L'\in[K,2K-1]\). Then the previous right endpoint minus the next left endpoint is at least
\[
 [B_*- A_*(1+1/K)] D - (K-1).
\]
The coefficient is strictly positive by the choice of \(K\). Hence for all sufficiently large clock values the active closed intervals overlap consecutively, and their right endpoints tend to infinity. Their union covers all sufficiently large real \(x\). This is the main distinction from a single unstaggered recursive tree, which could leave a multiplicative gap on the log-mass axis when a generation ends.

For each sufficiently small \(\epsilon\), use the stage supplied by this covering, then apply (2). All parameters \(K,w,c,a',b'\) are fixed independently of \(\epsilon\). This proves item 4.

## 3. A fixed law with the full lower bound forces simultaneous empirical hardness

Assume item 4. We give the relative counting detail to make clear that no pointwise-in-\(r\) random-sample theorem is substituted for the simultaneous claim.

The trace number of balls on \(h\) indexed sites, including possible repeats, is polynomial \(O((1+h)^5)\), from the usual paraboloid lift to affine halfspaces in \(\mathbb R^4\). For iid points \(X_1,\ldots,X_n\) from any probability law, there are absolute \(c_0,C_0>0\) such that, for integers \(s\) above an absolute constant,
\[
 {\Pr}\bigl[\exists B:\ \mu(B)\ge 2s/n,\ \#\{i:X_i\in B\}<s\bigr]
 \le C_0(1+n)^5 e^{-c_0s}.                    \tag{3}
\]
(The event is empty if \(2s/n>1\).)

For a self-contained double-sample argument, an offending ball can be replaced by an open ball with rational center and rational radius, contained in it and of mass \(>7s/(4n)\). Indeed such inner balls converge pointwise on the original ball as their centers and radii approach its parameters, and do not add sample hits. Thus it suffices to consider the countable rational family with this strict mass threshold, for measurability. If an offending member exists, choose one in a fixed enumeration based on the original sample. In an independent \(n\)-point ghost sample its hit count is at least \(5s/4\) with probability at least \(1/2\), for a sufficiently large absolute \(s\), by the binomial lower tail estimate.

Condition now on the unordered pooled \(2n\) observations and choose a uniform split into two \(n\)-subsets. For a fixed pooled trace, if the first half count \(X<s\) and the second half count \(Y\ge5s/4\), then \(X/(X+Y)\le4/9\) and the pooled count \(h_B=X+Y\ge5s/4\). The number of its indices assigned to the first half is a hypergeometric draw of \(h_B\) positions from \(2n\) positions of which \(n\) have first-half label. Its mean is \(h_B/2\). The usual sampling-without-replacement Hoeffding bound gives probability at most \(\exp(-2h_B(1/18)^2)\le\exp(-5s/648)\). Taking a union over all pooled traces, then over pooled samples, and doubling for the ghost success probability proves (3).

Fix \(J\ge0\). For sufficiently large \(D\) depending only on \(J\), sum (3) over all integers \(s\ge s_0=\lceil D\ln n\rceil\) (at most \(n\)) and all the at most \(1+\lfloor n^J\rfloor\) possible contiguous block offsets in an iid infinite sequence. The failure probability is at most \(O((1+n)^{J+6}e^{-c_0s_0})\), summable in \(n\). No independence between blocks is used. By Borel–Cantelli, almost surely eventually *every* such block has the uniform count implication
\[
 \mu(B)\ge2s/n,\quad s\ge s_0
 \quad\Longrightarrow\quad \#\text{block observations in } B\ge s.      \tag{4}
\]
Atomlessness ensures all observed points are distinct almost surely, and they lie in the support almost surely.

Decrease \(\epsilon_0\) if necessary so item 4's lower bound holds for \(0<\epsilon\le\epsilon_0\le1/16\). Consider any permitted block, possibly after arbitrary deletion of at most \(D\ln n\le s_0\) observations, leaving stock of size \(m\). For \(s_0\le r\le \epsilon_0 n/4\), apply (4) with \(s=2r\). Every ball of mass at least \(4r/n\) has at least \(2r\) observations in the original block, and at least \(r\) in the surviving stock. A strong \(r\)-net of the survivor therefore is a strong \((4r/n)\)-net of the law. By item 4,
\[
 \tau_r\ge T_{4r/n}(\mu)
       \ge c\,\frac{n}{4r}\ln\frac{n}{4r}
       \ge c_1\,\frac mr(1+\ln(m/r)).
\]
The last inequality uses \(n/r\ge 4/\epsilon_0\ge64\), so subtracting \(\ln 4\) and adding a constant are harmless.

For smaller integers \(r<s_0\), monotonicity gives \(\tau_r\ge\tau_{s_0}\ge c_2 n\ge c_2 m\) for large \(n\), since \(s_0=O(\ln n)\). For larger integers \(r>\epsilon_0 n/4\), the benchmark \(G(m,r)\) is bounded by the fixed constant \((4/\epsilon_0)(1+\ln(4/\epsilon_0))\), and \(\tau_r\ge1\) because one free ball contains the entire finite stock. This proves item 5 in its strengthened form, and item 2 follows by selecting a realization. The constants of the strengthened property are allowed to depend on the offset exponent \(J\); we do not assert the exponential-offset robustness of the separate unconditional occupancy theorem in the monograph.

## 4. Rational sequence and menus

Item 2 immediately implies item 1 by restricting to any fixed power window. It also implies item 3: take full-scale stocks of cardinalities \(2^j\) for all sufficiently large integers \(j\). Place these finite stocks and all of their strict witness balls in pairwise disjoint compact regions of one bounded region, with distinct rational sites by section 1. Enumerate the whole stocks sequentially by increasing \(j\) (and put finitely many initial rational filler labels elsewhere if desired).

Every sufficiently long prefix of length \(n\) contains a complete earlier block of size \(M\ge c_0 n\), and all witnesses of that block remain isolated from other labels. If \(r\le M\), its internal lower bound implies
\[
 \tau_r(\text{prefix})\ge \tau_r(\text{block})\ge cG(M,r)\ge c'G(n,r).
\]
The last comparison follows from \(n/M\) uniformly bounded and \(M/r\ge1\). If \(r>M\), the benchmark for the prefix is again bounded, and \(\tau_r\ge1\). Item 3 implies item 2.

Finally if a constant \(K_0\)-size menu exists for each large \(n\) on any fixed window \([n^a,n^b]\), take its stocks of size \(\lfloor N/K_0\rfloor\) and isolate all of them using section 1, filling surplus labels away from all witnesses. In any narrower fixed power window \([N^{a'},N^{b'}]\) strictly inside \((a,b)\), all large \(N\) have \(r\) in the original component window. One component is expensive, the hitting cost of a full-stock net is at least that component's cost, and its benchmark is a constant fraction of the \(N\)-site order. This gives item 1 (the previous monograph equivalence preserves more exact endpoint detail). Conversely item 1 is already a one-element menu and item 2 works on every power window. This completes the stated equivalences.

## 5. Independent exact controls

\`replay.js\` separately tests both mechanisms, without constructing a hypothesized hard all-scale stock.

* Physical stock: all nonempty subsets of the four parity-sign vertices \((1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)\) have genuine sphere witnesses. For a proper subset of size \(s\) take center equal to the vertex sum \(v\) and squared radius \(\|v\|^2+2s-1\). The ball powers have opposite signs with a fixed gap; the full subset is witnessed by squared radius 4. The replay recursively substitutes this stock at four disjoint roots with heterogeneous finite depths. Integer-scaled child containers check the strict **whole closed ball** containment/disjointness inequalities, then every parent witness is checked against every leaf in the entire forest. Exact integer mass arithmetic verifies the child-mass formula, and every child-occupancy mask is checked against the all-subset transversal criterion. This is a genuine 3D finite isolation control, not an example of asymptotically hard stocks.
* Independent phase clock check: use \(a=1/3,b=2/3,a'=5/12,b'=7/12,K=16\), with the exact integer formulas above. For 112 clock intervals check adjacent overlap, every integer mass exponent of every interval satisfying the protected threshold window, and gap-free coverage of 49,884 consecutive integer exponents. Analytic interval overlap in section 2.2 covers all real exponents, not merely these integer controls. The clock replay does not try to instantiate the exponentially large stocks; its purpose is to independently test the phase and threshold algebra.

## Boundary of the result

The fixed-law lower bound means a single law at all sufficiently small positive mass thresholds with respect to **strong** support-restricted nets. It is stronger than separately achieving a single threshold and is not asserted for distributions merely chosen for each sample size. The proof uses the ability to isolate a finite family of full geometric witness balls inside any parent region by a similarity. That operation is not legal if every query ball must have unit radius, prescribed center locus, shared core, or if stock support and precision are prescribed. The result therefore pertains to the actual unrestricted free 3D C1 question, and identifies rather than solves the remaining existence difficulty.
