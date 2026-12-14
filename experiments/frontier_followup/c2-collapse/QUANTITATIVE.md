# Quantitative obstruction: Ω(m^{3/2}) bits for the whole table

This strengthens the [unrestricted product-table proof](CLOSURE.md) using at most three extra projected axes per block. Assume $b=o(m^{3/2})$ on an unbounded sequence, with $b\ge m$ by padding. Write $r=\lfloor m^2/b\rfloor$, so $\sqrt m=o(r)$ and $b=o(mr)$. We count joint bits; the same two one-sided transfers apply. We retain the definitions of [collapse](README.md) and [closure](CLOSURE.md). In this note $r$ is a scale index, not Euclidean radius.

## A fixed number of projected differences, even at height m/2

At any height $f\le m/2$ and fixed vertical prefix of length $f$, the line piercing probability in the [contraction argument](README.md) is at most $\exp(-a r)$ for some fixed $a>0$, by the same one-sided masked collinear theorem. Otherwise along a subsequence the pierced fraction $\alpha$ would have $\log(1/\alpha)=o(r)$, giving
$$
 b(\log m+\log(1/\alpha))=o(m^2)=o((m-f)^2)
$$
on the transposed contracted table, impossible by the [mask tradeoff](../c2-cross/SIGN.md) specialized to lines with denominator one, exactly as in the proof of collapse. The two-axis area bound is now $O(b^2\exp(-ar))$. Bounded-degree algebraic coordinates of height $\exp(O(b))$ are equally admissible.

For each block $B$ of height $f$ use as axes all differences between two children, and between two grandchildren, when available. Also include a maximum-volume basis of
$$
 \{x_K-x_L: K,L\subsetneq B\text{ disjoint descendant nodes}\}
$$
in its linear span. This is at most three more disjoint pairs. They are chosen from data alone at the fixed prefix, independent of the vertical suffix. Use the two-axis test for all pairs among this constant list, so by Markov and the triangle argument, outside probability $\exp(-c r)$ all listed range-normalized differences agree up to sign and translation to error $\varepsilon=\exp(-cr)$ (reduce $c>0$ as necessary). Choose any listed normalized difference as reference $b_s$.

The **unnormalized** disjoint differences for *every* pair of proper descendants are therefore of the form
$$
 F_s(x_K)-F_s(x_L)=a_{KL}+d_{KL} b_s+O(\varepsilon U(B)).
$$
Indeed each basis difference has range at most $4U(B)$. Any other displacement uses coefficients of magnitude at most one by volume replacement, and differences of squared norms add constants only. Nested pairs follow by a third disjoint row. Thus the additive fit needed in §3 holds on every proper descendant. The relative ordering of child and grandchild intervals is available separately from the listed normalized tests, so it does not require the normalization of an arbitrarily small unlisted direction.

## Contraction and the one-step variation budget

For a child $D$ the witness pair of §1 applied inside $B$ gives
$$
 U(D)\le 4U(B)L_D+O(\varepsilon U(B)),
$$
since the coefficient of any fitted difference is bounded by its range on $B$ plus $O(\varepsilon U(B))$ (reference span one). Thus $\sum_D U(D)\le5U(B)$ at every passing node. A union bound on a random path over all heights between $m/6$ and $m/2$ still loses only $O(m\exp(-cr))$.

Use exactly the §2 selection with windows now inside $[m/5,2m/5]$, $h=\lfloor\sqrt m\rfloor$, **replacing** its whole-window log-variation requirement by
$$
 \log(U_{v+1}/U_v)+ M_v=o(r)\qquad(v=f,j,l)
$$
at selected sites only. To see this, the deterministic one-step log variations total $O(b)$. The sum over positions of the *expected* severities $M_v$ is also $O(qb)$: conditional on a visited parent and $t$, a minimum child is taken with probability at least $1/q$, paying $M_v$ in that descent. Therefore positions where the left side exceeds $\sqrt{br/m}=o(r)$ have expected count $O(q\sqrt{bm/r})=o(m)$. With probability $1-o(1)$ only $o(m/h)$ windows have a band with $\ge h/4$ such losses. The growth, sibling and retrospective severity tests of §2 are unchanged, with $O(b)$ guesses and $O(\log b)$ successful trials for the right guess; each of the latter two tests loses at most $h/4$ positions per band. Thus the sites are available and grouping still costs $O_q((m/h)\log m)=o(m)$ bits.

## Transfer of the bend and final comparison

At such a site $C=I_v\subset B=I_{v+1}$, $\delta=e^{-M_v}=e^{-o(r)}$, $U(C)\ge e^{-o(r)}U(B)$. By contraction $L_C\ge e^{-o(r)}$. For a child $D$ of $C$ its witness row difference has fitted slope bounded by
$$
 (4U(C)+O(\varepsilon U(B)))/L_C,
$$
by restricting the fit to $C$. Its variation on $D$ is at least $\delta U(C)$, whence $L_D\ge\delta L_C/8$ eventually. Grandchild order in $B$ and this width lower bound give §3 exactly: $O(\varepsilon U(B))=o(\delta^2 U(C))$, so the same $g_v(t)=\delta^2U(C)/32$ and the same true two-sided bend follow. In particular,
$$
 W_v/g_v=\exp(o(r))=\exp(o(m)),\qquad
 g_v/W_{v'}\ge\mathrm{const}\cdot\exp(h/6)
$$
for successive selected sites, using the retained severity threshold $M_v\le D_v/3$. These estimates do **not** require a bound on the log change through a whole window.

Apply §4 at fixed $\kappa=1/1000$. Magnitude and mark counts have $O(b)$ logarithmic bins, still polynomial in $m$; the magnitude exceptions number $\exp(2\kappa m+o(m))$ versus depth at least $m/5$. The volume flags per path now cost $O(1+b/m)=o(m/h)$, still fewer than any fixed fraction of retained windows. All reveal intervals are disjoint and their aggregate failure is $\exp(-\Omega(m))$, negligible against the retained $\exp(-o(m))$ mass. This is the same contradiction, proving the stated lower bound.

This does not match the quadratic upper bound or address unrelated incidence tables.
