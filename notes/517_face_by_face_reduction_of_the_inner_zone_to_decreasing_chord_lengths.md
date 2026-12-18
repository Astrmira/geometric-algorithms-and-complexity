# 517　从固定视线转到整个内区，先消去长度可比的换线

2026-12-18 · [English proof](#english) · [Nivasch §§1.2–1.3](https://arxiv.org/pdf/1503.03462#page=4) · [固定方向的证明](510_linear_lower_envelopes_of_parabola_chords.md#reduction) · [跨面重复](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main)

<a id="main"></a>

## 1　逐面计数，不能只在接触区间上比较

设 $f$ 在开区间上严格凸，$n$ 条非竖直支撑 $\ell_j$ 各割出一条弦 $[a_j,b_j]$，$s_j=b_j-a_j>0$。端点互异，无三线共点。令 $t$ 沿图运行，略去端点，记
$$
    S(t)=\{j:a_j<t<b_j\},\qquad
    F_t=\{(x,z):z>f(x),\ z<\ell_j(x)\ (j\in S(t)),\
                                z>\ell_i(x)\ (i\notin S(t))\}.
$$
这是位于图上方、贴着 $(t,f(t))$ 的开凸面。同一名单只取一次，各选一个这样的 $t$。共至多 $2n+1$ 面。面内任一横坐标均属全部在场弦的公共开区间。上链取在场线的最小值，下链取其余线和 $f$ 的最大值。两者只在下链低于上链时计入。接触横坐标 $t$ 只决定名单，上链可以伸出产生这份名单的间隔。

**定理 1。** 给定 $K\ge2$。上述所有面的下链、左右两端，以及所有上链中长度比至多 $K$ 的换线，复杂度合计 $O_K(n)$。再付 $O(n)$，可以把其余上链切成若干连续串，每串沿横轴正向或反向读，全部换线发生在两条弦的左半段，且宽度每步下降超过 $K$ 倍。这里每串允许独立地反射横轴。

<a id="lower"></a>

## 2　下链用完整直线

在一处位于 $f$ 严格上方的下链换线，若换线横坐标 $x<t$，两条线都在 $x$ 处高于 $f$，故两条弦都包含 $x$。它们均不在场，必有 $b_j<t$。因此该换线就在全部 $b_j<t$ 的**完整直线**的上包络上。这一族随 $t$ 增大只加线。每次加线造成至多两个新相邻对，因为一条直线高于先前最大值的地方是一个区间。每处横穿下链所贴的上方角只属于一个面，故总计 $O(n)$。$x>t$ 时改用 $a_j>t$，从右向左扫。$x=t$ 不可能。与图接触总共只用 $2n$ 个端点。上链和下链交接处每个面至多两端。

<a id="anchor"></a>

## 3　先选公共竖线，再按加入或退出的次序读

固定一组都包含横坐标 $c$ 的弦。对 $t<c$，本组在场者是按左端点排序的前缀。对 $t>c$，反向读右端点也只加线。每个方向将这些在场者的完整直线作下包络。上链中由本组两条线产生的真换线一定在这份较小的包络上。每次加入至多产生两个新相邻对，故所有面中本组的这种换线共为组大小的一次量。这里也用到每个横穿的下方角只有一个。

沿某个面的上链从左往右，若从 $k$ 换到 $j$，由在换线处两段都在场以及严格凸性，
$$
                       a_j<a_k<x<b_j<b_k .                         \tag{1}
$$
所以沿链各弦中点严格递减。横坐标递增，每个面从左半段到右半段最多转一次。中点重合的临界位置也只需收常数笔。其余换线的两条弦同在左半段或同在右半段。

只看左半段。按较短宽度 $2^q\le s<2^{q+1}$ 分类，对长度比至多 $K$ 的一类取 $[2^q,2K\,2^q]$ 中的弦。以 $2^{q-2}$ 为步长放竖线，按每条线把经过它的上述弦组成一组。每次左半段换线，两弦在换线右侧还都延续至少 $2^{q-1}$，同过其中一线。每弦只入 $O(K)$ 个这样的组，又只参与 $O(1+\log K)$ 个宽度类。由公共竖线的界相加，得 $O_K(n)$。右半段反射后相同。没有按每个面重新付一次组大小。

最后，在左半段有 $s_k>b_k-x>b_j-x\ge s_j/2$。长度比大于 $K$ 即强制 $s_k>K s_j$。切断已经付过的换线和中点过渡，便得所称连续串。$\square$

<a id="record"></a>

## 4　余下的计数单位

每个非空串只需另付一次，余下逐一记内部标号
$$
           k\xrightarrow{\ y\ }j\xrightarrow{\ x\ }i,\qquad
           y<x,\qquad s_k>K s_j,\quad s_j>K s_i .
$$
两处换线与中间开边属于同一张 $F_t$ 的上链。若 $2\le f''\le 2M$ 且 $K=256 M^2$，令 $d=y-a_j$，由 [510 式 (6)](510_linear_lower_envelopes_of_parabola_chords.md#repeat) 仍有
$$
       y-a_k\le d/128,\qquad
       d<x-a_j\le (M/K)s_i\le(M/K^2)s_j .                         \tag{2}
$$
这里的未知量已经只剩这些记录在**不同名单**下出现的总次数。

<a id="english"></a>

## English proof

### Counting all faces incident to the curve

On an open interval let $f$ be strictly convex and let $n$ lines $\ell_j$ cut out chords on $[a_j,b_j]$ of lengths in projection $s_j=b_j-a_j>0$. Assume distinct endpoints and no three concurrent lines. For $t$ off the endpoints set
$$
    S(t)=\{j:a_j<t<b_j\},\qquad
    F_t=\{(x,z):z>f(x),\ z<\ell_j(x)\ (j\in S(t)),\
                                z>\ell_i(x)\ (i\notin S(t))\}.
$$
Choose one contact $t$ per distinct set, at most $2n+1$. Each region is convex and touches the graph. Its abscissas lie in the common domain of all active chords. Its ceiling may extend outside the gap that supplied the active set. This is the inner-zone distinction in [Nivasch](https://arxiv.org/pdf/1503.03462#page=4).

**Theorem.** For any fixed $K\ge2$, all floor complexities, ends of the faces and ceiling switches of width ratio at most $K$ sum to $O_K(n)$. With an additional linear cost the remaining switches split into runs that, after a possible horizontal reflection per run, take place in the left halves of both chords with widths dropping by a factor greater than $K$ at each step.

**Floors.** A floor crossing strictly above the graph at $x<t$ involves two inactive chords containing $x$. Both have right ends before $t$. Thus this crossing is on the upper envelope of all complete lines with $b_j<t$. The family grows by insertions, each creating at most two new adjacencies since the new line exceeds the old envelope on an interval. Each upper sector at a crossing belongs to only one face. For $x>t$ use $a_j>t$ in reverse time. Equality is impossible. Contacts with the graph use the original endpoints, and there are at most two extremes per face.

**Ceilings.** In a group containing a common abscissa $c$, the active lines for $t<c$ form a prefix ordered by left endpoints. For $t>c$ they form a prefix ordered by decreasing right endpoints. Both sweeps use insertions only. A ceiling switch within the group survives on the lower envelope of its active complete lines. Each insertion creates at most two new adjacencies and a crossing's lower sector belongs to only one face. The cost across all contacts is linear in the group size.

At a ceiling switch from $k$ to $j$ at $x$, strict convexity gives $a_j<a_k<x<b_j<b_k$. Midpoints decrease along the chain, whereas $x$ increases. Thus there is only one possible transition from left to right halves per face, including a constant allowance for equality.

Take left-half switches with shorter width in $[2^q,2^{q+1})$ and width ratio at most $K$. Group chords of width in $[2^q,2K\,2^q]$ by all grid abscissas of step $2^{q-2}$ they span. Both participants extend at least $2^{q-1}$ to the right of the crossing and share a grid abscissa. Each chord is in $O(K)$ groups per class and $O(1+\log K)$ classes. Apply the common-abscissa bound and reflect for right halves. Finally $s_k>b_k-x>b_j-x\ge s_j/2$ in the left halves, so the remaining switches have $s_k>K s_j$. This proves the theorem.

Each nonempty run now costs one plus its number of internal records $k\to j\to i$ at successive abscissas $y<x$. For $2\le f''\le 2M$, $K=256M^2$ and $d=y-a_j$, [510](510_linear_lower_envelopes_of_parabola_chords.md#repeat) still gives
$$
       y-a_k\le d/128,\qquad
       d<x-a_j\le (M/K)s_i\le(M/K^2)s_j .
$$
It remains to count such records across distinct active lists.
