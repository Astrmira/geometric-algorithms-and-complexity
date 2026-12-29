# 2046　每次用 h 个位置读数时，长度 2h−1 的线性颜色数判据

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [匹配抽样](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) · [五维计数](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [六列下界](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) · [有限核验](../experiments/handbook_20261223/rank_four_triple_interpolation_and_color_covers.py) · [English proof](#english)

<a id="main"></a>

## 1　只用单列的可区分性和小点集上的颜色数

固定 $h\ge2,\ 1\le j\le h$。设各行有 $q\ge2h-1$ 个位置，位置 $r$ 上的标号 $x_r$ 有至多 $M$ 种，跨位置可以另行编号。限定
$$
                  j\le r\le q-h+j
$$
的位置为可读位置。每行在每个可读位置有一种颜色 $c_r$。假定满足以下两条。

* 对每个可读位置 $r$，$(x_r,c_r)$ 确定整行。
* 取任意 $h$ 个位置 $I$，其中第 $j$ 个是 $r$。只看 $I$ 上的标号都落入给定标号集 $W$ 的行，所见不同 $c_r$ 至多 $C|W|$ 种。这里 $W$ 是分列标号的集合，不必限制其余位置。$C$ 固定。

**定理。** 行数满足
$$
          |\mathcal F|=O_{h,q,C}(M^{2-\delta}),\qquad
                         \delta=\frac1{3h+3}.                     \tag{1}
$$
只需以前 $2h-1$ 个位置取上述测试，不要求行在截短后仍互异。第一条假设本身就排除了同一标号和同一颜色上的重计。证明允许第二条右边改成 $C(|W|+M^{1-\delta})$。

<a id="sparse"></a>

## 2　先丢开高次数标号，再取匹配

令 $q=2h-1$，令 $a=\delta,\ b=h\delta$。每个可读位置的颜色数为 $O(M)$，每色至多 $M$ 行，故总行数 $O(M^2)$。将出现次数大于 $M^{1+a}$ 的标号称作高次数标号，它们合计有 $O(M^{1-a})$ 个。

固定 $I$ 和其中第 $j$ 个位置 $r$。对每种颜色 $c$，把该色每行在 $I$ 上的**非高次数标号**作为一个集合。若可取至少 $M^b$ 行，使这些集合两两不交，称该色在此次测试中具有大匹配。空集按行保留，每一份空集都可以参加匹配。

在 $W$ 中放入全部高次数标号，其余标号以 $p=M^{-a}$ 独立选入。大匹配中每一行被完整选中的概率至少 $p^h$，这些事件相互独立。故其颜色在样本上以至少 $1-\exp(-M^b p^h)=1-e^{-1}$ 的概率出现。另一方面 $\mathbb E|W|=O(M^{1-a})$。由第二条假设，大匹配颜色至多 $O(M^{1-a})$ 种。删去它们对应的行费 $O(M^{2-a})$。在全部固定次测试上作此删除。

对仍有行的每个颜色，非空集合的一份极大匹配的顶点并覆盖所有非空集合。空集对应行少于 $M^b$ 条，按颜色删去。将同一 $r,c$ 的各份覆盖合并为 $U_{r,c}$，满足
$$
          |U_{r,c}|=O(M^b),\qquad
          \deg(x)\le M^{1+a}\quad(x\in U_{r,c}).
$$
再删去 $x_r\in U_{r,c_r}$ 的行。由第一条假设，后两次删除合计只费 $O(M^{1+b})$。以上覆盖可以始终用初始行族中的匹配构造。

<a id="overlap"></a>

## 3　不同位置的覆盖必有一次相交

对幸存行记
$$
        D_r=\{t\ne r:x_t\in U_{r,c_r}\}.
$$
每组由 $r$、任意 $j-1$ 个早位置和 $h-j$ 个晚位置组成的测试都命中 $D_r$。因此必有一侧满足下列要求，按任意规则给 $r$ 指定其中一类。

* 左类要求 $j-1>0$，早位置中至多 $j-2$ 个不在 $D_r$。
* 右类要求 $h-j>0$，晚位置中至多 $h-j-1$ 个不在 $D_r$。

若两侧都不满足，就能同时在两侧补足一个不被覆盖的测试，矛盾。

**交叠引理。** 必有两个可读位置 $r,s$ 及第三个位置 $t$，使
$$
                       s\in D_r,\qquad t\in D_r\cap D_s .          \tag{2}
$$
确实有 $h$ 个可读位置，而 $(j-1)+(h-j)=h-1$。若右类有至少 $k+1$ 个，$k=h-j\ge1$，依次取 $p_1<\cdots<p_{k+1}$。令 $r=p_1$，从余下位置中取第一个在 $D_r$ 内的 $s=p_i$。这必存在，因为仅能漏 $k-1$ 个晚位置。在 $s$ 后，$D_r$ 至多再漏 $k+1-i$ 个位置。$s$ 后至少有 $k+1-i$ 个所选右类位置，加上末个可读位置以后的 $k$ 个位置。因此 $D_s$ 在 $s$ 后至少含 $k+2-i$ 个位置。至少一个也在 $D_r$ 内。左类超过 $j-1$ 个时反序同证。$\square$

<a id="sum"></a>

## 4　按共同标号求和

固定 (2) 的三个位置。对位置 $t$ 的一个非高次数标号 $x$，令 $d_r(x)=\#\{c:x\in U_{r,c}\}$，$d_s(x)$ 类同。取定 $x_t=x$，行数至多 $M^{1+a}$。另一方面先选 $c_r,c_s$ 再选 $U_{r,c_r}$ 中的 $x_s$，由 $(x_s,c_s)$ 即已定行。故这一部分的行数至多
$$
 \begin{aligned}
  &\sum_x\min\{M^{1+a},C_1 M^b d_r(x)d_s(x)\}\\
  &\quad\le C_2 M^{(1+a+b)/2}
        \left(\sum_x d_r(x)\sum_x d_s(x)\right)^{1/2}
   \ \le\ C_3 M^{3/2+(a+3b)/2}=C_3 M^{2-\delta}.
 \end{aligned}
$$
最后一步用每列 $O(M)$ 种颜色，每种覆盖 $O(M^b)$ 个标号。位置选择有界，加回已删行即得 (1)。$\square$

对于 $h=4$，$q=7$ 时指数为 $29/15$。在 [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) 的固定列模型中，颜色取水平的等宽分档，下一篇验证第二条。一般四维列的行列式是多线性的，不能直接套用整线性形式的计数。

---

<a id="english"></a>

# A linear color bound gives a power saving at length 2h−1

Fix $h\ge2$, $1\le j\le h$. Rows have $q\ge2h-1$ positions with at most $M$ labels per position. Label sets can be made disjoint by position. Each row has a color $c_r$ at every readable position $j\le r\le q-h+j$. Require that $(x_r,c_r)$ determines the row and that for every choice $I$ of $h$ positions with $r$ at rank $j$, the rows whose $I$-labels all belong to $W$ exhibit at most $C|W|$ colors at $r$. The other labels are unrestricted. We prove (1), even for the relaxed color bound $C(|W|+M^{1-\delta})$.

Use the first $2h-1$ positions, keeping row identities. Put $a=\delta$ and $b=h\delta$. There are $O(M)$ colors per readable position and at most $M$ rows per color, so at most $O(M^{1-a})$ labels have degree greater than $M^{1+a}$. Call these labels heavy. For each test $I$ and color, form a set for every row of this color using only its nonheavy labels in $I$. Empty sets retain their multiplicities. If at least $M^b$ such sets are pairwise disjoint, include all heavy labels and sample the rest independently with probability $p=M^{-a}$. Each matched row is included on $I$ independently with probability at least $p^h$. The color appears with probability at least $1-e^{-1}$. The expected sample size is $O(M^{1-a})$, so there are $O(M^{1-a})$ such colors. Discard their rows at cost $O(M^{2-a})$ over the bounded number of tests.

For each remaining color and test, discard fewer than $M^b$ empty sets and cover all nonempty sets by the vertices of a maximal matching. Union the covers for the same $r,c$ as $U_{r,c}$. Their sizes are $O(M^b)$ and their members have degree at most $M^{1+a}$. Discard rows with $x_r\in U_{r,c_r}$. The pair injectivity makes the total cost of empty sets and this deletion $O(M^{1+b})$.

For a remaining row let $D_r$ be the positions other than $r$ whose labels lie in $U_{r,c_r}$. It must meet every choice of $j-1$ earlier and $h-j$ later positions. Thus either $j-1>0$ and all but at most $j-2$ earlier positions belong to $D_r$, or $h-j>0$ and all but at most $h-j-1$ later positions do. Assign one applicable type.

Among the $h$ readable positions, either the first type occurs more than $j-1$ times or the second more than $h-j$ times. In the latter case put $k=h-j$ and select $k+1$ such positions $p_1<\cdots<p_{k+1}$. Take $r=p_1$ and the first following $s=p_i$ in $D_r$. At most $k+1-i$ omissions remain after $s$ for $D_r$. At least $k+1-i+k$ positions follow $s$, counting the selected later positions and the last $k$ unreadable positions. Thus $D_s$ contains at least $k+2-i$ later positions. At least one also belongs to $D_r$, proving (2). Reverse the order in the first case.

For fixed $r,s,t$ as in (2) and a nonheavy label $x$ in position $t$, let $d_r(x)$ count the colors whose covers contain $x$, and similarly for $s$. At most $M^{1+a}$ rows use $x$. Alternatively choose the two colors and then $x_s$ in $U_{r,c_r}$. The pair at $s$ identifies the row. This gives the second bound $O(M^b d_r(x)d_s(x))$. Sum their geometric mean over $x$ and apply Cauchy–Schwarz with $\sum_x d_r(x),\sum_x d_s(x)=O(M^{1+b})$. The resulting exponent is $3/2+(a+3b)/2=2-\delta$. This proves (1).

For $h=4$, length seven gives exponent $29/15$. The next note checks the hypotheses for the fixed-column construction of [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main). General four-dimensional determinants are multilinear and require a separate argument.
