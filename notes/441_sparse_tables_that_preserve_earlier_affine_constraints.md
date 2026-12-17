# 441　一份稀疏表同时保留许多行的早期仿射推论

2026-12-18 · [English proof](#english) · [平均重数](440_sharp_leading_term_for_ordered_affine_lifts.md#main) · [同时取不交表](442_common_disjoint_tables_for_whole_target_groups.md#main)

<a id="main"></a>

## 1　目标行的分组

取 $N=rm$ 个标号、$J=rD$ 条各有 $m$ 项的行，$r\to\infty$，所有规模至多是 $r$ 的固定次幂。每个标号有实横坐标 $x_u$，同行的横坐标互异。行按层给出，早期行指严格在目标层之前的行。写 $L=\log_2(2r)$。固定 $s>0$，设
$$
          m,D\ge r^s,\qquad
          \max_{i,u}d_i(u)\le Dr^{-s},\qquad
          \max_u\deg(u)\le DL^3 .                                  \tag{1}
$$
这里 $d_i$ 为层内行度数。取独立的行样本 $\mathcal B$ 和标号样本 $A$，各行、各标号分别独立入样，概率为
$$
                   \pi=L^{12}/D,\qquad p=L^{30}/m.
$$

给定一个目标层，每条入样早期行 $S$ 带一条未知仿射函数 $l_S(X)=a_S X+b_S$。仅要求在 $A$ 中的公共标号处函数值相等。称此齐次线性系统为该层的早期系统。对标号 $u$，任选一条经过它的入样早期行 $S(u)$，用 $l_{S(u)}(x_u)$ 表示它的高度。一次选定后，在所有解中共用同一个选择。

**定理 1。** 除期望 $O(J/L^6)$ 条目标行外，每条目标行可保留至少 $(1-3/L^2)m$ 个标号，选定各自的早期行，将保留项划分成大小至少 $m/L^{14}$ 的组。对早期系统的每个解，每一组的上述高度都是 $x$ 的仿射函数。组和选择不随解变化，仿射函数可随组及解变化。所有目标均使用同一份 $\mathcal B,A$，限于各自的早期部分即可。

该结论把 [434](434_affine_dependencies_on_sparse_earlier_layers.md#mainthm) 逐个三元组选取的推导换成同时给出整组高度的线性等式。下一篇让分组在许多不交样本上相同。

<a id="rank"></a>

## 2　同一个标号在所有时刻的新约束只需计一次

先固定 $\mathcal B$，同层随意排序。以每条行的两个系数为变量。每当标号 $u$ 再出现，把当前行在 $x_u$ 的值与其第一次出现的行的值相等写成一个线性方程。这些方程按出现顺序排列，在同一行内用固定次序。只接受来自 $A$ 的方程。

对每个标号 $u$，暂时忽略它自己的入样结果。若它的某个方程不在此前已接受的其他标号的方程张成中，称 $u$ 例外。事件独立于 $u$ 是否入样。若例外标号入样，其第一个这样的方程使秩增加，因其更早的自身方程已在其他标号的前序张成中。因此
$$
       p\,\mathbb E(\#\text{例外标号}\mid\mathcal B)\le2|\mathcal B|.
                                                                    \tag{2}
$$
取期望，例外标号期望数至多 $2N/L^{18}$。对每个非例外标号，在**每一层结束时**，所有已经出现的入样行在它上面都取相同值，这对该前缀系统的每一个解成立，包括标号不在 $A$ 中的情况。

由 (1) 和二项尾界，除概率小于 $r$ 任意固定负幂的事件外，入样行在各标号上的度数至多 $L^{16}$，每层内至多 $L^2$。下文只在此事件成立时计数，失败时按全部 $J$ 行计。丢弃例外标号在入样行中的出现，期望损失至多 $2N/L^2$。再丢弃每个标号在其首个入样层中的全部出现，至多损失 $N L^2$ 项。因此损失超过 $2m/L^2$ 的入样行期望至多 $O(rL^4)$ 条。

<a id="groups"></a>

## 3　从入样行传回全部目标

为每层的早期系统选一份一般解。对每个已有入样早期行的标号，取其首条入样行给出的高度，其余任取。可令每个有指定高度的行内三元组在所选解中共线当且仅当在每份解中都共线，只需避开有限个真子空间。对更早的入样行，保留项已经全部共线，由第 2 节保证。于是将入样行逆转层序，就具备 [440](440_sharp_leading_term_for_ordered_affine_lifts.md#main) 要求的前缀仿射条件。

在损失不超过 $2m/L^2$ 的入样行上，用该层自身的高度依次取出含至少 $m/L^{14}$ 项的共线组，直至不能继续。若余下至少 $m/L^2$ 项，留作一条行，否则该行已满足结论。余行可取 $q=\lfloor m/L^2\rfloor$，$B=\lceil m/L^{14}\rceil$。由 (1) 及 $\log N=O(L)$，440 定理 2 适用，$D_*\le NL^2$，余行总关联数为 $O(NL^4)$，所以这类行至多 $O(rL^6)$ 条。每个取出的组对所有解同时共线。

最后，对一条原目标行，定义失败为第 1 节所说的分组与选择不存在。这个事件只用到标号样本及严格早于本层的入样行，不依赖目标行是否入样。前两节和本节证明了失败且入样的行期望至多 $O(rL^6)$ 条。除以 $\pi$ 即得结论。$\square$

删去例外标号这一证明步骤可以使用全表。最后作独立性判断时，只检验所要求的早期表示是否存在，不把后续删项过程纳入事件。

<a id="english"></a>

## English proof

### 1. Grouping the entries of a target

There are $N=rm$ labels with real abscissae and $J=rD$ rows, each with $m$ entries at distinct abscissae. Rows are ordered in layers. Earlier rows are strictly before the target layer. Let $r\to\infty$, with all sizes polynomial in $r$, and write $L=\log_2(2r)$. For fixed $s>0$ assume
$$
    m,D\ge r^s,\qquad \max_{i,u}d_i(u)\le Dr^{-s},\qquad
                    \max_u\deg(u)\le DL^3 ,
$$
where $d_i$ counts incident rows of layer $i$. Take independent Bernoulli samples $\mathcal B$ of rows and $A$ of labels with respective probabilities $\pi=L^{12}/D$ and $p=L^{30}/m$.

For a target layer take one unknown affine function $l_S(X)=a_SX+b_S$ per sampled earlier row $S$. Equate their values at shared labels in $A$ only. To represent $u$, choose one sampled earlier row $S(u)$ containing it and use $l_{S(u)}(x_u)$ in every solution.

**Theorem 1.** The expected number of failing targets is $O(J/L^6)$. Each successful row admits choices as above and a partition of at least $(1-3/L^2)m$ of its entries into groups of size at least $m/L^{14}$. In every solution the represented heights on each group are affine in $x$. The choices and groups are fixed for all solutions. The same pair of samples works for all the successful targets, restricted to their respective earlier layers.

### 2. Prefix constraints

Condition on $\mathcal B$ and break ties arbitrarily. For each occurrence after the first of a label $u$, equate the current row value there to the first row value. Order the equations by occurrence, using a fixed order within each row. Accept only equations of labels in $A$.

Ignoring whether $u$ itself was sampled, call it exceptional if one of its equations lies outside the span of the preceding accepted equations from other labels. This event is independent of sampling $u$. When an exceptional label is sampled, its first such equation increases rank. Its own earlier equations are already in the earlier span from other labels. Hence
$$
                p\,\mathbb E(\#\text{ exceptional labels}\mid\mathcal B)
                        \le 2|\mathcal B|.
$$
In expectation at most $2N/L^{18}$ labels are exceptional. At every layer end, all sampled rows so far through any nonexceptional label agree there in every solution of the prefix system, even if the label is outside $A$.

By binomial tails, apart from a probability smaller than every fixed inverse power of $r$, sampled degrees are at most $L^{16}$ overall and $L^2$ within each layer. Charge all $J$ targets on failure of these bounds. On the good event, deleting exceptional labels from sampled rows costs at most $2N/L^2$ incidences in expectation. Delete all occurrences of each label in its first sampled layer, costing at most $NL^2$ further incidences. The expected number of sampled rows losing more than $2m/L^2$ entries is $O(rL^4)$.

### 3. Passing from sampled to arbitrary targets

Choose a generic solution of each earlier system and use the first sampled row to represent each available label. Elsewhere set the height arbitrarily. By avoiding finitely many proper subspaces, any triple with representatives is collinear in this solution exactly when it is collinear in every solution. On each earlier sampled row all retained entries are collinear by the prefix property. Reversing the order of sampled layers gives the required earlier affine coordinates of [440](440_sharp_leading_term_for_ordered_affine_lifts.md#english).

In each sampled row losing at most $2m/L^2$ entries, repeatedly remove collinear groups of size at least $m/L^{14}$ in the current coordinate until none remain. Keep a residual row if it has at least $m/L^2$ entries. Use $q=\lfloor m/L^2\rfloor$, $B=\lceil m/L^{14}\rceil$. The hypotheses of 440, Theorem 2 hold since $\log N=O(L)$ and $m\ge r^s$. Here $D_*\le NL^2$, so the total residual incidence count is $O(NL^4)$ and at most $O(rL^6)$ rows remain. Every removed group is collinear in every solution.

Failure of the required representation for any original target depends only on $A$ and on sampled earlier rows. In particular it is independent of the target's own sampling, even though the deletions used to prove existence can depend on the whole sample. The expected number of sampled failures is $O(rL^6)$. Divide by $\pi$. $\square$
