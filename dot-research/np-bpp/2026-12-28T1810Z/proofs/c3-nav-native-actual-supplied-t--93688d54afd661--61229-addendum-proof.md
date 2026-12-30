# Tight order of ordinary cycle-bank congestion on the high-girth supplied-dual subclass

**Date:** 2026-12-29. **Scope:** a method-specific lower bound for banks spanning the entire U-gain image. Not an algorithm time lower bound or an NP hardness result. This addendum uses the prior C3/C7/NAV dual rank identity and NAV's independent high-girth binary peeling argument. We reproduce a weaker constant with an elementary proof; NAV's earlier self-contained bound \(d_2\le(5/32+o(1))N\) is stronger.

Let \(N=3W\) be the physical material count and also the original row count of a proper cubic incidence inventory, with supplied exact dual row partition \(L,R,U\), each of size \(W\). Let \(g\) be its Berge girth, i.e. half the bipartite incidence graph girth. Let \(G\) be the \(L/R\) cubic bipartite graph, whose edges are the material IDs, and let \(c\) be its connected component count. All vector spaces in this note are binary.

Define the original square physical incidence matrix \(A=(A_{LR};A_U)\), \(d_2=\dim\ker A\), the ordinary cycle space \(C=\ker A_{LR}\) and the gain space \(H=A_U(C)\), of dimension \(r\).

## 1. Exact gain-rank identity

The annihilator of the gain image is

\[
H^\perp=\{b\in\mathbb F_2^U:A_U^Tb\in C^\perp=\operatorname{im}A_{LR}^T\}.
\]

Project the full left kernel \(\ker A^T\) onto its \(U\)-coordinates \(b\). The displayed formula says precisely that the image of this projection is \(H^\perp\). Its kernel is \(\{(a,0):A_{LR}^Ta=0\}\); here \(a\) assigns a bit to each L/R vertex, and each material equation says its two endpoint bits agree. Thus \(a\) is constant separately on each component of \(G\), and the kernel has dimension \(c\). Since the original matrix \(A\) is square, \(\dim\ker A^T=d_2\). Rank-nullity therefore gives

\[
\boxed{r=W-d_2+c}.
\]

This formula is the prior supplied-dual full syndrome rank identity. It does not require \(G\) connected or invoke a particular reference perfect matching.

## 2. Self-contained high-girth kernel bound

For clarity, use a simple fixed seed probability \(p=1/4\). Independently reveal each physical material coordinate with probability \(p\). On the binary kernel, every physical row equation \(x_i+x_j+x_k=0\) determines any one of its coordinates from the other two. Repeatedly apply this inference; it is independent of the actual revealed bit values.

On a rooted incidence-tree neighborhood, a material vertex reached from a parent row has exactly two other adjacent rows, and each such row has two other material children. Let \(u_t\) be the probability that a cavity material remains unrecoverable from its descendants after \(t\) levels of such row-to-material inference. The subtrees are disjoint, so the independent original seed mask gives the **exact** tree recurrence

\[
u_0=1-p=3/4,\qquad
u_{t+1}=\tfrac34\bigl(1-(1-u_t)^2\bigr)^2
       =\tfrac34u_t^2(2-u_t)^2 .
\]

For \(0\le u\le1\), the maximum of \(u(2-u)^2\) is \(32/27\), attained at \(u=2/3\), by differentiation (the endpoints give 0 and 1). Hence

\[
u_{t+1}\le (8/9)u_t,\qquad u_t\le(3/4)(8/9)^t.
\]

At a root physical material, all three rows may be used, so with \(t\) complete child levels its unrecovered probability is \((3/4)(2u_t-u_t^2)^3=o(1)\) as \(t\to\infty\). In a graph of Berge girth \(g\to\infty\), every ball of incidence radius \(2t+2\) is a tree for \(t=\lfloor(g-3)/4\rfloor\) and sufficiently large \(g\): any extra edge or duplicated tree vertex would produce an incidence cycle of length at most \(4t+5<2g\). Thus the same cavity inference gives a valid recovery procedure for each physical root, with exactly the tree seed probability bound. No independence between different roots is needed when summing expectations.

The expected number of seed coordinates is \(N/4\); the expected number not recovered by this finite-depth rule is \(o(N)\). Add every still-unrecovered material to the reveal set. The resulting set determines every coordinate of every vector in \(\ker A\), by the displayed row inference. Its coordinate projection on \(\ker A\) is injective: a kernel vector zero on those revealed coordinates is zero everywhere. Therefore \(d_2\) is at most the size of that set for every seed realization, and also at most its expectation. We obtain

\[
d_2\le(1/4+o(1))N.
\]

The stronger prior NAV proof uses \(p>5/32\) in the identical recurrence, since \((1-p)(32/27)<1\), and then lets the fixed \(p\) tend to \(5/32\). It yields \(d_2\le(5/32+o(1))N\). The weaker constant here suffices without any spectral or real-nullity premise. This is a binary-kernel coordinate-determination argument, not an algorithm that solves the exact-one conditions after determining the affine kernel.

## 3. Consequence for every entire-gain-spanning ordinary cycle bank

Let \(\mathcal C\) be any bank of ordinary simple cycles of \(G\) whose actual U gains span \(H\), allowing repetitions or dependencies. At least \(r\) cycles are needed. A simple cycle of \(G\) uses distinct L/R row vertices and distinct material edges, so it naturally gives a Berge cycle of the original inventory of the same length. Consequently each simple cycle has at least \(g\) material IDs. (If there are parallel digons the original Berge girth is at most two, consistent with this statement.) Put \(k=\max_e|\{C_i\in\mathcal C:e\in C_i\}|\). Counting material incidences gives

\[
kN\ge\sum_{C_i\in\mathcal C}|C_i|\ge rg.
\]

Using Section 1 and the elementary \(1/4\) bound, \(r\ge(1/12-o(1))N\). Hence

\[
\boxed{k\ge(1/12-o(1))g.}
\]

In particular, on the actual logarithmic-Berge-girth supplied-three-cover subclass, **every full U-gain spanning ordinary cycle bank has \(\Omega(\log N)\) edge congestion**. With the stronger preceding NAV \(5/32\) estimate the constant improves to \(17/96-o(1)\). The recent deterministic graph cycle basis theorem used in the companion gain-bank acquisition proof gives \(O(\log N)\) congestion on precisely this setting, so the order is tight even though we only ask to span the U-gain image, not the full graph cycle space.

The same incidence lower bound holds for nonzero even masks instead of simple cycles: a nonzero even mask decomposes into at least one ordinary cycle of length at least \(g\). No restriction on gain distribution, random seed law, choice of reference matching, or choice of basis is needed for the counting bound. It says nothing about target-directed partial gain banks, compressed nonlinear feature evaluation, alternative response laws, or complexity of decision.

**Credit and earlier scope:** NAV's previous supplied-exact-dual-simple-bipartite-cubic-rainbow-matching-all-nonzero-size-slices-odd-color-affine-rank-obstruction-proper-slice-full-even-span-self-contained-highgirth-fiveover32-nullity-bound-proof-NAV-C3-C7-Graph-20261228-addendum.md already supplies the exact rank identity and the stronger cavity bound. New here is only the sharp congestion consequence for the companion full-gain bank acquisition. No new raw inventory experiment or lift is asserted.
