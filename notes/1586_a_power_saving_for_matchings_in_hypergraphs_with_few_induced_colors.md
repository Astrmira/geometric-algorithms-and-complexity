# 1586　每个点集只诱导线性多种颜色时，多份大匹配的幂次节省

2026-12-25 UTC · 手册第 2 问 · [单次抽样界](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#main) · [五元测试的来源](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

设 $h\ge2$，$C\ge2$ 固定。在 $n$ 个点的 $h$ 一致超图中，每条边带一种颜色，允许重边。任意点集 $S$ 完整包含的边至多出现 $C|S|$ 种颜色。设有 $m$ 种颜色各自含有一份 $d$ 边匹配。

**定理。** 写 $k=\lfloor C\rfloor+1,\ a=k/(hk-1)>1/h$。则
$$
                  m=O_{h,C}\left(\min\{n d^{-1/h},\,n^{2-a}/d\}\right).
$$
特别地，$d=\Omega(n)$ 时匹配数至多 $O(n^{1-a})$。五元边且 $4\le C<5$ 时 $a=5/24$，指数 $19/24<4/5$。这里数的是颜色，每色只取一份匹配。

更一般地，若每条边都与指定点集 $T$ 相交，诱导颜色数至多 $C|S\cap T|+C'|S\setminus T|$，其中 $C'\ge C$，则指数只用 $C$ 计算。见第 6 节。

## 2　怎样多用一次共同顶点

只抽一次点，等到某条边的全部点都被选中，得到第一项。现在从大的公共部分往小的公共部分依次取走成批的边。若一批边共用 $l$ 个点，另抽一张表，要求它包含其中预先指定的 $l-1$ 个点。再在独立抽取的 $k$ 张表中分别找一条边，只要求它在公共部分以外的点都入表。这样每成功一批只须补入一个点，得到的颜色数却超过 $C$。

不同批选出的颜色会重复。关键估计是按指定颜色条件化，先看其他 $k-1$ 张表，再一起看公共部分的表与该颜色所在的表。前一步每个独立随机位至多在 $m$ 批中出现，后一步同色匹配给出独立事件。两个二阶矩结合后，可以挑出足够多批且颜色互不重复。

<a id="english"></a>
# A power saving for large matchings with few induced colors

**Abstract.** Assume every vertex set in a colored uniform hypergraph induces at most a constant times its size in distinct colors. When every color contains a matching of linear size, we improve the exponent obtained by sampling vertices independently. The proof groups edges around common subsets, exposes independent samples on the remaining vertices, and bounds repetitions of colors by a second moment. The argument also gives a tradeoff for smaller matchings.

## 1. Statement

Let $h\ge2$ be an integer and $C\ge2$ a real constant. Allow parallel edges in an $h$-uniform hypergraph on $n$ vertices, with one color on each edge. Suppose
$$
       |\{\text{colors of edges contained in }S\}|\le C|S|
       \qquad(S\subseteq V).                                      \tag{1}
$$
Put $k=\lfloor C\rfloor+1$ and $a=k/(hk-1)$.

**Theorem 1.** If $m$ colors have a matching of size $d\ge1$ each, then
$$
                     m\ll_{h,C}\min\{n d^{-1/h},\,n^{2-a}/d\}.      \tag{2}
$$
In particular $a>1/h$. For $h=5$ and $4\le C<5$ the value is $5/24$. We will also obtain the more precise bound
$$
           m\ll_{h,C}n\max\{d^{-a},(n/d^k)^{1/(h(k-1)-1)}\}.
$$

**First bound.** Keep exactly one $d$-edge matching for each of the $m$ colors and no other edges. Sample vertices at rate $d^{-1/h}$. Independently within each matching, each edge survives with probability $1/d$. The expected number of colors seen is at least $(1-e^{-1})m$. Apply (1) in expectation. This is the sampling argument of [Note 1486](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#english).

For the second bound we use the following estimate. All implicit constants below depend only on $h,C$.

## 2. An estimate at a chosen sampling rate

**Lemma 2.** For $0<p\le1$ put $\mu=dp^h$. Suppose $\mu\le1$ and
$$
              d\mu^{k-1}\ge m,\qquad p^{-1}\mu^k\ge1.        \tag{3}
$$
Then $m\ll np$.

**Grouping the edges.** We may assume $m>4np$, and we may require $dp^{h-1}$ to exceed any fixed constant. Indeed if $dp^{h-1}\le B$, the second condition gives
$$
                         1\le p^{-1}\mu^{k}\le B^{k}p^{k-1}.
$$
Then $p$ is bounded below and (1) suffices.

Write $b_l=\lceil dp^l\rceil$. In order $l=h-1,\ldots,1$, as long as some $l$-set belongs to at least $b_l$ remaining edges, take exactly $b_l$ of them as a group, record the $l$-set as its center and remove the edges. The final remainder has fewer than $n b_1$ edges, at most half of $md$. Thus some $l$ accounts for $\gg md$ edges. Fix it and set
$$
             t=h-l,\quad b=b_l,\qquad
             L=\#\{\text{groups at this }l\}\asymp md/b.
$$
All edges within a group have different colors, since the center is nonempty. Removing the center from an edge gives its $t$-set of remaining vertices, called its petal. Within any one group a specified $j$-set belongs to at most $b_{l+j}$ petals when $1\le j<t$, by the earlier removal steps. A full petal occurs at most $Ch$ times by (1) and distinctness of colors within the group.

**Independent samples.** Split each group's edges into $k$ parts with sizes differing by at most one. We took $dp^{h-1}$ sufficiently large that every part has size $\asymp b$. Use $k$ independent vertex samples $S_g$ at rate $p$, one for each part index $1\le g\le k$, sharing the same samples across all groups. A part succeeds if a petal in it is contained in $S_g$.

For a fixed part the number $X$ of surviving petals has expectation $\asymp bp^t\asymp\mu$. Count ordered pairs by intersection size. Disjoint pairs contribute $O(\mu^2)$ to the second moment. For $1\le j<t$ the contribution is at most
$$
                  b{t\choose j} b_{l+j}p^{2t-j}\ll\mu^2 .
$$
Equal petals contribute $O(\mu)$. Hence $\mathbb P(X>0)\asymp\mu$ by Cauchy-Schwarz and the first moment.

**Sampling all but one center vertex.** In each center specify one vertex to be added later. Use one further independent sample $S_0$ at rate $p$. Call a group successful if all its parts succeed and its other $l-1$ center vertices belong to $S_0$. For the number $Z$ of such groups,
$$
                 \mathbb E Z\asymp Lp^{l-1}\mu^k
                         \asymp m D,\qquad
                 D=dp^{h-1}\mu^{k-1}=p^{-1}\mu^k\ge1 .                \tag{4}
$$

## 3. Controlling the number of times a color is used

We recall an elementary variance bound. For functions $Y_i$ of finitely many independent Bernoulli variables, if each variable is used by at most $q$ functions, then
$$
                     \operatorname{Var}\Big(\sum_iY_i\Big)
                        \le q\sum_i\operatorname{Var}Y_i.          \tag{5}
$$
Indeed expand centered functions in the orthonormal basis of products of the standardized centered variables, omitting deterministic variables. Each nonempty product has nonzero coefficient in at most $q$ expansions. Apply Cauchy-Schwarz to that coefficient in the sum and use Parseval.

For a fixed color $c$ and index $g$ consider just the groups having a $c$-edge in part $g$. There are at most $d$ such groups. Expose all samples except $S_g$ and $S_0$ and let $W$ count those groups in which all other parts succeeded. Thus $\mathbb E W\ll d\mu^{k-1}$. Each exposed sample bit is used by at most $m$ group indicators, since each vertex has degree at most $m$ and the groups use disjoint edge lists. By (5) and (3),
$$
                 \mathbb E W^2\le(\mathbb E W)^2+m\mathbb E W
                                      \ll (d\mu^{k-1})^2 .
$$
Among these $W$ groups count those whose $c$-petal in part $g$ survives in $S_g$ and whose required $l-1$ center vertices survive in $S_0$, writing $Y_{cg}$ for the count. These tests are independent across the groups, since all tested vertices lie in the respective disjoint edges of color $c$. Conditionally the count is binomial with parameters $W,p^{h-1}$, regardless of $l$. Consequently
$$
                \mathbb E Y_{cg}^2\le p^{h-1}\mathbb E W+
                           p^{2(h-1)}\mathbb E W^2\ll D^2 .             \tag{6}
$$

In every successful group choose one surviving petal in each part. Let $L_c$ count the successful groups using color $c$ in these choices. Since $L_c\le\sum_gY_{cg}$,
$$
                           \mathbb E\sum_c L_c^2\ll mD^2 .          \tag{7}
$$

## 4. Paying for the centers

Form a graph on the $Z$ successful groups, joining two if their chosen color sets meet. Write $U=\bigcup_{g=0}^k S_g$. In any independent set of size $w$ all $kw$ chosen colors occur on $U$ together with at most $w$ additional vertices, one from each of those centers. Thus
$$
                     kw\le C(|U|+w),\qquad w\ll |U|,
$$
as $k>C$. In a random order of the graph, vertices earlier than all their neighbors form an independent set of expected size $\sum_v1/(1+\deg v)$. By Cauchy-Schwarz and $\sum_v(1+\deg v)\le\sum_c L_c^2$ we get
$$
                         Z^2\ll |U|\sum_c L_c^2 .
$$
Taking square roots and expectations and using (4), (7) and $\mathbb E|U|\le (k+1)np$ gives $mD\ll\sqrt{np\,mD^2}$. This proves Lemma 2. $\square$

## 5. The tradeoff

Choose a fixed $A\ge1$ and put
$$
                 p=A\max\{d^{-a},(n/d^k)^{1/(h(k-1)-1)}\}.
$$
If $p\ge1$, (1) gives $m\ll np$. If $\mu>1$, then $d^{-1/h}<p$ and the first bound suffices. Otherwise
$$
          \frac{d\mu^{k-1}}{np}=\frac{d^k p^{h(k-1)-1}}n
                 \ge A^{h(k-1)-1},\qquad
          p^{-1}\mu^k=d^kp^{hk-1}\ge1 .
$$
Take $A$ large enough that the first expression exceeds the implicit constant of Lemma 2 by at least two. If there were more than the asserted constant multiple of $np$ colors, retain just $\lfloor C_* np\rfloor+1$ colors where $C_*$ is the constant of the lemma. Since $np\ge1$, this subfamily satisfies (3), contradicting the lemma. This proves the more precise estimate. Multiplying the maximum defining $p$ by $d$ gives a nondecreasing function of $d$, since $h(k-1)-1\ge k$. At $d=n$ it equals $n^{1-a}$, as $(k-1)/(h(k-1)-1)>a$. This gives (2). $\square$

The proof only uses the bound on induced colors and one matching per color. There is no assumption on the order of the colors, on codegrees in the input, or on how the matchings of different colors intersect.

## 6. A distinguished set meeting all edges

**Corollary 3.** Suppose $T$ meets every edge, $C'\ge C\ge2$, and (1) is replaced by
$$
      |\{\text{colors of edges contained in }S\}|
                        \le C|S\cap T|+C'|S\setminus T|.
$$
All bounds of Theorem 1 hold with the same $k,a$ computed from $C$. Constants may now depend on $C'$ as well.

**Proof.** During grouping consider only centers that meet $T$. This preserves the bound on every proper petal codegree, since every extension of an eligible center still meets $T$. The final remainder has fewer than $b_1$ edges at each vertex of $T$ and hence fewer than $nb_1$ edges in total, unless the hypergraph is empty, which is immediate. Use $C'$ for the bound on full petal multiplicity and for the first sampling estimate.

Specify the one center vertex to be added later in $T$. The other $l-1$ center vertices still use $S_0$. In Section 4 the only change is
$$
                          kw\le C'|U|+Cw .
$$
This gives the same bound on $w$ as $k>C$. All other estimates are unchanged. $\square$
