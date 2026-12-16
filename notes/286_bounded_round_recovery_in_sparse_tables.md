# 286　稀疏关联表中固定轮数的双点恢复

2026-12-17 · [English proof](#english) · [二叉树抽样](285_sampling_blocks_by_binary_interpolation_trees.md) · [有序窄带和平面弱网](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md)

<a id="main"></a>

## 1　恢复定理

沿用[第 285 篇](285_sampling_blocks_by_binary_interpolation_trees.md#lemma)的规则。种子是预先告知的标号。每轮把已知标号中含有两种颜色的行全部补齐，使用轮初的已知集。写 $C_j(A)$ 为以 $A$ 作种子，做 $j$ 轮后的已知集，$C_0(A)=A$。每行由不同标号构成，行可重复。

**定理 1。** 设
$$
     a_*=\frac{\sqrt{17}-3}{4},\qquad
     a_*<a<\frac13,\qquad p=1+a .
$$
在 $N=rm$ 个标号上有 $J$ 行，每行 $m$ 项，$r\to\infty$。记 $D=J/r$。假设
$$
       r^{a-o(1)}\le m,D\le r^{O(1)},\qquad
       \max_{\text{行、颜色}}\#\{\text{该行的该色标号}\}\le r^{o(1)} .
$$
设 $0<\gamma=o(1)$，$\gamma^{-1}\le r^{o(1)}$。对每个标号集 $W$，要求
$$
  \#\{L:|L\cap W|\ge(1-\gamma)m\}
              \le 2J\left(\frac{|W|}{N}\right)^p .                  \tag{1}
$$
任取若干行作为允许操作的行，以下的闭包只用这些行。存在仅依赖 $a$ 的 $\sigma>0$ 和固定轮数 $T$，用至多 $r^{a-\sigma}$ 个种子，就能使允许的行中除 $o(J)$ 行外，每行至少 $(1-\gamma)m$ 个标号已知。

条件 (1) 控制近乎整行落在一批标号中的次数。允许多行共享两个甚至更多标号。证明中既不要求表来自直线排列，也不要求各标号的度数相近。

<a id="powers"></a>

## 2　指数的选择

取有限下降序列
$$
                  1>b_0>b_1>\cdots>b_s=0 ,
$$
其中 $b_0>1-a$。对每对相邻值写 $c=b_{i-1}$、$b=b_i$。取值足够密，使
$$
                      1-b<p(1-c).                                  \tag{2}
$$
固定足够大的 $t$，$l=2^t$。还可使每对相邻值满足以下两式之一，且均有固定正余量：
$$
 \begin{aligned}
          &1-b-a<a,                                                 \tag{3}\\
 \text{或}\quad &pc-3a<0,\qquad
            1-b+(pc-3a)(1-1/l)<a.                                  \tag{4}
 \end{aligned}
$$
事实上，在 $c=b$ 及 $l\to\infty$ 的极限，$b>1-2a$ 用 (3)。在 $b\le1-2a$ 时，(4) 第二个左端减右端为
$$
          1-4a+ab\le1-3a-2a^2<0.
$$
且 $pb-3a\le1-4a-2a^2<0$。紧性和连续性给出上述有限选择。在 $b=1-2a$ 处用 (4)。

## 3　按可恢复的块大小分组

置 $z_s=2$，倒推 $z_{i-1}=2z_i+4$。取足够大的固定整数 $H$，具体要求见第 4 节。令 $t_s=1$，$t_{i-1}=t_i+H+5$。取
$$
                   \lambda=\frac{\gamma}{100(s+1)},\qquad
                   d=\lfloor D\lambda^4\rfloor .
$$
则 $d=D r^{-o(1)}$ 且趋于无穷。所有次数、层数、重复的固定倍数都与 $r$ 无关。

开始时全部标号尚未分块。按 $i=0,\ldots,s$ 处理。每次只要某个至多 $z_i$ 个种子的集合 $A$ 能让 $C_{t_i}(A)$ 含至少 $m r^{b_i}$ 个尚未分块的标号，就把它在未分块部分的全部标号取成一块，记录 $A$ 并移走该块。末层 $i=s$ 的门槛取 $m/2$。种子可以在任何位置，闭包始终用原来允许的整行。只从可分块的标号中移走，闭包的规则和表不变。第 $i$ 层有至多 $r^{1-b_i}$ 个两两不交的块，末层多一个因子二。

第零层的块全部支付，耗费 $O(r^{1-b_0})$ 个种子。任何在这些块的并中有两色标号的行再一轮即恢复。余下的行在这一层至多有 $r^{o(1)}<\lambda m$ 个标号。

以下在每层分配行。已经分配或计入例外的行不再参加分配。进入第 $i\ge1$ 层时记层初未分块标号为 $V$。余下每行都在 $V$ 内有至少 $(1-s\lambda)m$ 个标号。在本层开始时，上层的停止条件保证对任意 $|A|\le z_{i-1}$ 有
$$
               |C_{t_{i-1}}(A)\cap V|<m r^c.                       \tag{5}
$$
于是这样的闭包完整包含的余下行数至多为
$$
                        h=2J r^{-p(1-c)}=2D r^{pc-a},              \tag{6}
$$
只要对 (1) 取 $W=C_{t_{i-1}}(A)\cap V$。此估计用层初的 $V$，本层已经拿走的块仍属于它。

如果一行在某个本层块中有两个异色标号，该块的种子再用一轮就能恢复整行。由 (6) 和 (2)，所有这类行合计至多
$$
                    2r^{1-b}h=o(J).
$$
把它们计入例外。其余行与每个本层块的交只含一种颜色。把在本层块的并中有至少 $\lambda m$ 个标号的行分配给本层，记为 $\mathcal A$。未分配的行只损失不到 $\lambda m$ 个标号，归纳条件保持。

末层完成后没有未分配的行。否则某行尚有至少 $(1-(s+1)\lambda)m$ 个标号未分块。用该行的两个异色标号作种子，一轮就可取出一个大小至少为 $m/2$ 的新块，矛盾。

<a id="branching"></a>

## 4　多色交叠不能截断分支

处理分给本层的 $\mathcal A$。使用 (3) 时可直接抽块，见下节。使用 (4) 时，需要从一个标号出发递归选行。若两行的交有两种颜色，已知其中一行就能推出另一行。这类交叠在二叉树计数中可能造成同一条边有过多填法。下面证明可在足够多的行上避开它们。

对 $\mathcal A$ 的任一子族 $\mathcal F$，若一行 $L\in\mathcal F$ 满足下列条件，就称它对 $\mathcal F$ 可用。至少 $\lambda m$ 个 $v\in L$ 各有至少 $d$ 个选择 $L'\in\mathcal F$，其中 $v\in L'$ 且 $L'\cap L$ 只含 $v$ 的颜色。

**断言。** 对 $\mathcal F$ 不可用的行少于 $\lambda J$，对一切充分大的 $r$ 成立。

反设有至少 $\lambda J$ 行不可用。在这些行上反复清理。删除当前度数不足 $2d$ 的标号及其关联，一行损失至少 $\lambda m$ 个标号即移出。每个标号只删一次，故移出的行数至多
$$
                     \frac{2dN}{\lambda m}\le2\lambda^3 J .
$$
终局还有行。每个留下的原行中，除去已删的标号和有至少 $d$ 个单色交选择的标号，至少有 $(1-2\lambda)m$ 个标号。每个这样的标号通向至少 $d$ 个留下的、与该行有多色交的行。这里可以把行本身计入，移到它不需要操作。整行已知时，一轮即可恢复这些邻行。

从任一留下的行出发，记 $M_j$ 为至多 $j$ 步这种转移可达的行数。取这些行中上述标号的并为 $W_j$。由 (1) 和每个标号通向的行数，
$$
          |W_j|\ge N(M_j/(2J))^{1/p},\qquad
          M_{j+1}\ge d|W_j|/m .
$$
所以
$$
             M_{j+1}/J\ge(d/D)(M_j/(2J))^{1/p}.                    \tag{7}
$$
第一步已有 $M_1\ge d$，故 $M_1/J\ge r^{-1-o(1)}$。由 (7) 及 $d/D=r^{-o(1)}$，固定 $H$ 步后有 $M_H/J\ge r^{-1/p^{H-1}-o(1)}$。取 $H$ 使 $1/p^{H-1}<p(1-b_0)$。起始行两个异色种子经 $H+1$ 轮即可恢复全部这些行，违反 (6)。断言得证。

<a id="recovery"></a>

## 5　支付种子

**情形 (3)。** $\mathcal A$ 中每行在本层块内的标号至少有 $\lambda m$ 个，每色至多 $r^{o(1)}$ 个，每块在该行只贡献一种颜色。可按颜色分为两批，每批接触至少 $m r^{-o(1)}$ 个块。两批的块不相交。以独立均匀抽样及并界可选
$$
                     O(1+r^{1-b+o(1)}/m)
$$
个块，同时命中每行的两批。确实，对 $O(r^{1-b})$ 个块有放回均匀抽取，每批命中概率至少为所占比例，再乘 $O(\log(2J))$ 的重复因子。支付这些块的种子，经 $t_i+1$ 轮即可恢复本层分配的整行。种子数由 (3) 具有所需的幂次余量。

**情形 (4)。** 令 $\mathcal F_1=\mathcal A$，对 $j=2,\ldots,t$，取 $\mathcal F_{j-1}$ 中对它自身可用的行为 $\mathcal F_j$。共损失至多 $(t-1)\lambda J$ 行。以在 $\mathcal F_t$ 中度数至少 $d$ 的标号为目标。其余标号共至多 $dN$ 次关联，故另除去至多 $dN/(\gamma m)=o(J)$ 行，每行至少 $(1-\gamma)m$ 个标号为目标。

对每个目标 $u$ 用[抽样引理](285_sampling_blocks_by_binary_interpolation_trees.md#lemma)。根预定 $d$ 个含 $u$ 的 $\mathcal F_t$ 行作选择。在高度 $j>1$ 的行内，从可用性给出的标号中选两个有序、颜色彼此不同且都不同于输入颜色的标号。每个标号预定 $d$ 个单色交的 $\mathcal F_{j-1}$ 行作孩子。高度一处从本层块内的该行标号中同样选两个，孩子就是相应块。每次至少有 $m^2 r^{-o(1)}$ 种选法，因为 $\lambda=r^{-o(1)}$，每色至多 $r^{o(1)}$ 个。预定的行选择只依赖父行与连接标号。这样有 $(dm^2)^{l-1}r^{-o(1)}$ 个以上的不同证明。

相邻对象的交只有一种颜色，因此连接标号至多 $r^{o(1)}$ 种。给定一个结点的任意两个邻居，两邻居各可由至多 $z_i$ 个种子在 $t_i$ 轮内得到。若邻居是行，取它的两个异色种子即可。若是根的额外邻居，取 $u$。这两个邻居在该结点行中给出两种颜色，所以再一轮即可恢复该行。用 (6) 得候选行数至多 $h$。由此引理所有条件满足，且
$$
                     q=\frac{h}{dm^2}\le r^{pc-3a+o(1)} .
$$
取固定的小 $\delta>0$，抽样引理给出的用块数至多
$$
               O\left(1+r^{1-b+(pc-3a)(1-1/l)+\delta+o(1)}\right).
$$
由 (4) 可取 $\delta$ 使指数严格小于 $a$。每块支付至多 $z_i$ 个种子，$t_i+t$ 轮后目标全部恢复。

所有层的种子同时使用。层数固定，例外行总数 $o(J)$。把各处固定的幂次余量稍缩小，即得 $\sigma$。$\square$

**使用条件。** 表上的操作只给出固定深度的推导顺序。将其用于有误差的数据时，仍须控制每步误差和系数的算术复杂度，见[第 287 篇](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md)。

<a id="english"></a>

## Bounded-round recovery in sparse incidence tables

**Theorem.** Put $a_*=(\sqrt{17}-3)/4$, fix $a_*<a<1/3$, and set $p=1+a$. There are $N=rm$ colored labels and $J$ rows, each containing $m$ distinct labels. Repeated rows count separately. Suppose $r\to\infty$, $D=J/r$,
$$
 r^{a-o(1)}\le m,D\le r^{O(1)}
$$
and each color occurs at most $r^{o(1)}$ times in each row. For $\gamma=o(1)$ with $1/\gamma=r^{o(1)}$, assume for all label sets $W$ that
$$
          \#\{L:|L\cap W|\ge(1-\gamma)m\}
                    \le 2J(|W|/N)^p.                               \tag{8}
$$
Designate any subfamily of rows as allowed. A round fills all allowed rows with two previously known labels of different colors. For some $\sigma>0$ and integer $T$ depending only on $a$, at most $r^{a-\sigma}$ initial labels suffice to recover in $T$ rounds at least $(1-\gamma)m$ labels in each allowed row except for $o(J)$ rows.

**Choice of powers.** Fix $1>b_0>\cdots>b_s=0$ with $b_0>1-a$. For every consecutive pair $c=b_{i-1},b=b_i$ require $1-b<p(1-c)$. For a fixed large $t$ and $l=2^t$ require in addition either
$$
         1-b-a<a                                                    \tag{9}
$$
or
$$
         pc-3a<0,\qquad 1-b+(pc-3a)(1-1/l)<a.                      \tag{10}
$$
To see this is possible, first take $c=b$ and let $l\to\infty$. Above $b=1-2a$ use (9). At and below this value, $pb-3a\le1-4a-2a^2<0$, and the difference of the second left and right sides in (10) is $1-4a+ab\le1-3a-2a^2<0$. Compactness permits a sufficiently fine finite subdivision and a fixed depth with slack in all the required inequalities.

**Blocks.** Write $C_j(A)$ for recovery in $j$ rounds from $A$ using all allowed rows. Set $z_s=2$, $z_{i-1}=2z_i+4$, $t_s=1$, $t_{i-1}=t_i+H+5$, where $H$ is chosen below. Put $\lambda=\gamma/(100(s+1))$ and $d=\lfloor D\lambda^4\rfloor=D r^{-o(1)}$.

Process stages $0,\ldots,s$. Whenever $|A|\le z_i$ seeds recover at least $mr^{b_i}$ as yet unassigned labels in $t_i$ rounds, take all those unassigned labels in $C_{t_i}(A)$ as one block and record its seeds. The final stage uses threshold $m/2$. The closures always refer to the original allowed table and the seeds can be anywhere. At stage $i$ there are at most $2r^{1-b_i}$ disjoint blocks. Pay for all stage-zero blocks, using $O(r^{1-b_0})$ seeds. Recover every allowed row with two colors in their union in one further round. Every other row loses fewer than $\lambda m$ labels to this stage.

At the start of stage $i\ge1$, write $V$ for the labels still unassigned to blocks. Each row still under consideration has at least $(1-s\lambda)m$ labels in $V$. By the preceding stopping rule, every $|A|\le z_{i-1}$ satisfies $|C_{t_{i-1}}(A)\cap V|<mr^c$. By (8) this closure fully contains at most
$$
                        h=2Jr^{-p(1-c)}=2D r^{pc-a}               \tag{11}
$$
of these rows. We use the same stage-start set $V$ throughout the stage.

Any row meeting a single new block in two colors is recovered by its seeds in one extra round. Count such rows as exceptions, at most $2r^{1-b}h=o(J)$ by the first inequality on the subdivision. Of the remaining rows, assign to this stage the family $\mathcal A$ having at least $\lambda m$ labels in the union of the current blocks. Rows passed on lose fewer than $\lambda m$ labels, maintaining the invariant. None can remain after the last stage, since two differently colored seeds of a remaining row would recover at least $m/2$ unassigned labels.

**Branching.** For $\mathcal F\subseteq\mathcal A$, call a row $L\in\mathcal F$ usable if at least $\lambda m$ labels $v$ of $L$ each have at least $d$ choices $L'\in\mathcal F$ through $v$ with $L'\cap L$ containing only the color of $v$. Fewer than $\lambda J$ rows can fail this test for any $\mathcal F$.

Indeed, otherwise start with the failing rows and delete labels of current degree less than $2d$, dropping rows as soon as they lose $\lambda m$ labels. At most $2dN/(\lambda m)\le2\lambda^3J$ rows drop. In each surviving original row all but at most $2\lambda m$ labels survive and have fewer than $d$ one-color choices. Each such label leads to at least $d$ surviving rows with a multicolor intersection, possibly counting the row itself. Knowing a row recovers these neighbors in one round.

Let $M_j$ count rows reachable by at most $j$ such moves from one surviving row, and $W_j$ be the union of their indicated labels. By (8), $|W_j|\ge N(M_j/(2J))^{1/p}$, and $M_{j+1}m\ge d|W_j|$. Thus
$$
                 M_{j+1}/J\ge(d/D)(M_j/(2J))^{1/p}.
$$
Since $M_1\ge d$, at fixed $H$ this gives $M_H/J\ge r^{-1/p^{H-1}-o(1)}$. Take $1/p^{H-1}<p(1-b_0)$. Two seeds of the initial row and $H+1$ rounds then violate (11). This proves the test.

**Seed count.** Under (9), split the colors of each row of $\mathcal A$ on the current blocks into two classes each meeting at least $mr^{-o(1)}$ blocks. This is possible by the multiplicity bound. No block meets both classes of a row. Uniform random draws with replacement and a union bound over $O(J)$ classes suffice to hit all of them using $O(1+r^{1-b+o(1)}/m)$ blocks. Recover the assigned rows by paying for these blocks and taking one further round.

Under (10), put $\mathcal F_1=\mathcal A$ and let $\mathcal F_j$ for $2\le j\le t$ be the rows usable in $\mathcal F_{j-1}$. The total loss is at most $(t-1)\lambda J$. Target every label of degree at least $d$ in $\mathcal F_t$. The other labels give at most $dN$ incidences, so outside at most $dN/(\gamma m)=o(J)$ further rows at least $(1-\gamma)m$ labels per row are targets.

Apply the [sampling lemma](285_sampling_blocks_by_binary_interpolation_trees.md#english) to each target $u$. Give the root $d$ choices in $\mathcal F_t$ through $u$. At a row of height $j>1$, select two ordered labels from the usable set, of different colors and both different from the input color. For each, fix $d$ choices of child rows in $\mathcal F_{j-1}$ meeting the parent in only that color. At height one choose the two labels from the row on the current blocks, and take their blocks as children. At each step there are at least $m^2r^{-o(1)}$ choices of the two labels. The row choices are fixed given the parent and connector. The resulting distinct proofs number at least $(dm^2)^{l-1}r^{-o(1)}$.

Each adjacent intersection has one color, hence at most $r^{o(1)}$ labels. Any two neighbors of an internal node can each be recovered with at most $z_i$ seeds in $t_i$ rounds. For a row use two seeds, for the extra root neighbor use $u$. They give two colors in the node row, so (11) bounds the choices of that row by $h$. The sampling parameter satisfies $q=h/(dm^2)\le r^{pc-3a+o(1)}$. For any fixed small $\delta>0$, simultaneous recovery needs at most
$$
                 O(1+r^{1-b+(pc-3a)(1-1/l)+\delta+o(1)})
$$
blocks. This uses at most $z_i$ seeds per block and $t_i+t$ rounds. By (10) the exponent is strictly below $a$ for small enough $\delta$.

Use the union of the seeds from all stages. There are only constantly many stages and $o(J)$ exceptions in all. The fixed positive margins give $\sigma$ and the maximum number of rounds gives $T$. $\square$
