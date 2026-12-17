# 430　大块只用四个叶位，小块按满子树的数目计费

2026-12-18 · [English proof](#english) · [末步时间分段](429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main) · [概率递推](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message) · [复算](../experiments/verify_time_slab_recovery.py)

<a id="main"></a>

## 1　只改变叶子的递推初值

固定 $1/4<a<1/2$ 及 $V>0$。使用 [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#main) 的模型及其支撑假设，$0\le v\le V$，只在入叶边另有 [428 引理 2](428_squared_intersections_with_earlier_interpolated_labels.md#kernel) 的条件。树高从叶位开始算，入根另有边。

**定理 1。** 可选固定 $H\ge2$ 和 $\delta>0$，使每个 $v$ 都能选 $h\in\{2,H\}$，同时对所有指定 $k\ge1$ 个叶位的掩码得到
$$
              c_{\rm root}+k(a-v)\ge4\delta k .                   \tag{1}
$$
这里在入叶边以 428 式 (4) 的上确界及均值作初值，在其余边用 424 式 (1)、(2)。$c_{\rm root}$ 是删去 $o(1)$ 总概率后固定各指定块号所能保证的上确界指数。故块数至多 $r^{v+\delta}$ 时仍能使用 424 第 3 节的抽样。

在固定掩码内，每条入叶边按自己的叶位作一次删除，保持各结果逐点和至多一。内部传递和不同掩码的合并原样用 424 的证明。下文可随时放宽上界，特别是可以在所有边只用较弱的公共参数。

<a id="large"></a>

## 2　当 $0\le v\le1$，四叶树有绝对余量

取 $h=2$。可用 $a_0=1/4$ 替代 $a$。的确，若 $w^{1/5}\le\lambda\le1$，则 $\lambda\ge w^{a/(1+a)}$ 且 $w\le\lambda$，所以 423 的密度上界在改用 $a_0$ 后仍成立。度数、行长、$D/T$ 的下界也足够。以下以 $a_0$ 计算，最终还可把 $k(a-a_0)$ 加回来。

在 $0\le x\le1$ 上写 $T(x)=x-\lambda_*(x)$，$F(x)=x-T(T(x))$。这里 $T(x)$ 是 [423 的函数](423_weighted_transitions_across_a_geometric_incidence_table.md#main)。有
$$
  T(x)=\min\{4x/5,\,x/2+1/4\},\qquad
  F(x)=
   \begin{cases}9x/25,&x\le5/6,\\
                  3x/5-1/5,&x\ge5/6.
   \end{cases}                                                     \tag{2}
$$
这是因为 $T(1)=3/4<5/6$。指定叶子的剩余指数为 $z=\max(0,T(v)-1/4)$，即上确界指数取 $v-z$，平均指数取 $v$。记一棵子树的费用为 $c+k(a_0-v)$。单叶费用为 $1/4-z$。

高度一有两种非空类型。用 $P$ 表示两叶中指定一个，$B$ 表示都指定。分别记费用 $C_P,C_B$ 和剩余指数 $z_P,z_B$。由 424 的合并式，令 $G=\max(0,v-3/4)$，则
$$
 \begin{aligned}
 z_P&=\min(16z/25,z-G), & C_P&=1/4-z_P,\\
 z_B&=v-F(v),           & C_B&=1/2-2z+F(v).
 \end{aligned}                                                     \tag{3}
$$
这里 $0\le G\le z$ 且 $G\le F(v)$。对 $P$ 用了给定上方行和一个满孩子的支撑界。若丢掉该界，第一行会少一项。

对 $v\le5/6$ 有 $z_P\le(16/25)(5/12)=4/15$。对 $v\ge5/6$ 有 $z=v/2$，故
$$
           z_P=\min(8v/25,\,3/4-v/2)\le12/41,
$$
两项交于 $75/82$。于是统一有 $C_P\ge-7/164$。$C_B$ 在 $[0,5/16]$ 至少为 $1/2$，其后两段分别等于 $1-31v/25$ 与 $3/10-2v/5$。所以
$$
          C_B\ge-1/10,\qquad C_B\ge7/100\quad(v\le3/4).
$$

令 $0$ 表示空孩子，左右对称。根处只有五种情况。

* $P0$ 的费用为 $1/4-16z_P/25$，$PP$ 为 $1/2-41z_P/25$。两者都至少 $1/50$。
* $B0$、$BP$ 的费用均至少 $C_B+\min(0,C_P)+F(z_B)$。当 $v\le3/4$，仅前两项就至少 $7/100-7/164>1/50$。当 $v\ge3/4$，因 $z_B=T(T(v))\ge12/25$，费用至少 $-1/10-7/164+108/625>1/50$。
* $BB$ 的费用为 $2C_B+F(v)$。当 $v\le3/4$，至少 $14/100$。否则至少 $-1/5+27/100$。

故这一段的每个非空掩码都至少有 $1/50$ 余量。

<a id="small"></a>

## 3　当 $1<v\le V$，只用上确界

此时用真实的 $a$。每个指定叶子由 428 至少省 $2a$。每个满内部结点及每个有满孩子的非满结点，均由支撑界至少省 $G=v-1+a$。

若根不满，取极大满子树，共 $b$ 棵。它们的满内部结点共 $k-b$ 个。其上方的 $b$ 个父结点互异且不满，故至少 $k$ 个内部结点省 $G$。费用总计至少
$$
                   k(a-v+2a+G)=k(4a-1).
$$
若根满，$k=2^H$，只有 $k-1$ 个内部结点，上式须减 $G$。取 $H\ge2$ 使 $2^H(4a-1)\ge2(V+1)$，仍余至少 $k(4a-1)/2$。

综上，取 $0<\delta\le\min(1/1000,(4a-1)/16)$ 就有 (1)。$H$ 在 $a$ 下降到 $1/4$ 时可以增长，未在端点使用无穷深度的插值。$\square$

<a id="english"></a>

## English proof

### 1. Change only the initial values

Fix $1/4<a<1/2$ and $V>0$. Use the model and support assumptions of Note 424 with $0\le v\le V$. Require the extra hypotheses of Note 428, Lemma 2, only on the edges into leaves. Height counts from the leaves. There is a separate edge into the root.

**Theorem 1.** There are constants $H\ge2$ and $\delta>0$ such that for every $v$ we may choose $h\in\{2,H\}$ with
$$
                    c_{\rm root}+k(a-v)\ge4\delta k               \tag{1}
$$
for every mask specifying $k\ge1$ leaves. Initialize the leaf supremum and mean by Note 428, (4), and use (1) and (2) of Note 424 elsewhere. The exponent $c_{\rm root}$ bounds the supremum for prescribed block identities after deleting total mass $o(1)$. Thus if there are at most $r^{v+\delta}$ blocks the sampling in Note 424, Section 3, applies.

For a fixed mask prune each prescribed leaf edge separately, retaining the pointwise sum bound. Use the proof in Note 424 for the internal steps and the union over masks. We may weaken the exponents at any step.

### 2. Four leaves suffice for $0\le v\le1$

Use $h=2$ and $a_0=1/4$ in place of $a$. Indeed $w^{1/5}\le\lambda\le1$ implies $\lambda\ge w^{a/(1+a)}$ and $w\le\lambda$, so the density bound remains valid. The lower bounds on the two degree parameters and on $D/T$ suffice as well. At the end we can add $k(a-a_0)$ back to the cost.

For $0\le x\le1$ write $T(x)=x-\lambda_*(x)$ as in Note 423 and $F(x)=x-T(T(x))$. Since $T(1)=3/4<5/6$,
$$
  T(x)=\min\{4x/5,\,x/2+1/4\},\qquad
  F(x)=
   \begin{cases}9x/25,&x\le5/6,\\
                  3x/5-1/5,&x\ge5/6.
   \end{cases}                                                     \tag{2}
$$
The prescribed leaf has remaining exponent $z=\max(0,T(v)-1/4)$, supremum exponent $v-z$ and mean exponent $v$. The cost of a subtree is $c+k(a_0-v)$, hence $1/4-z$ for a single prescribed leaf.

At height one let $P$ prescribe one of the two leaves and $B$ both. Write $C_P,C_B$ for the costs and $z_P,z_B$ for the remaining exponents. Set $G=\max(0,v-3/4)$. Combining as in Note 424 gives
$$
 \begin{aligned}
 z_P&=\min(16z/25,z-G), & C_P&=1/4-z_P,\\
 z_B&=v-F(v),           & C_B&=1/2-2z+F(v).
 \end{aligned}                                                     \tag{3}
$$
Here $0\le G\le z$ and $G\le F(v)$. The term $z-G$ uses the support cap with one full child and a prescribed parent.

For $v\le5/6$ we have $z_P\le(16/25)(5/12)=4/15$. For $v\ge5/6$ we have $z=v/2$ and
$$
             z_P=\min(8v/25,3/4-v/2)\le12/41
$$
with equality at $75/82$. Thus $C_P\ge-7/164$. The cost $C_B$ is at least $1/2$ on $[0,5/16]$, then equals $1-31v/25$ up to $5/6$ and $3/10-2v/5$ thereafter. In particular $C_B\ge-1/10$, and $C_B\ge7/100$ for $v\le3/4$.

Write $0$ for an empty child. Up to symmetry the root has five cases.

* The costs for $P0$ and $PP$ are $1/4-16z_P/25$ and $1/2-41z_P/25$ respectively, both at least $1/50$.
* For $B0$ and $BP$ the cost is at least $C_B+\min(0,C_P)+F(z_B)$. Up to $v=3/4$ the first two terms alone give $7/100-7/164>1/50$. For $v\ge3/4$, $z_B=T(T(v))\ge12/25$ gives at least $-1/10-7/164+108/625>1/50$.
* For $BB$ the cost is $2C_B+F(v)$, at least $14/100$ up to $v=3/4$ and at least $-1/5+27/100$ thereafter.

This proves a uniform margin of $1/50$.

### 3. Supremum bounds suffice for $1<v\le V$

Use the actual $a$. Each prescribed leaf saves $2a$ by Note 428. Each full internal node and each nonfull node with a full child saves at least $G=v-1+a$ by the support bound.

If the root is nonfull, the $b$ maximal full subtrees have $k-b$ full internal nodes and $b$ distinct nonfull parents. Thus at least $k$ internal nodes save $G$, for a cost of at least $k(a-v+2a+G)=k(4a-1)$. If the root is full, $k=2^H$ and we must subtract $G$ as there are only $k-1$ internal nodes. Choose $H\ge2$ with $2^H(4a-1)\ge2(V+1)$. This leaves at least $k(4a-1)/2$.

Taking $0<\delta\le\min(1/1000,(4a-1)/16)$ proves (1). Height may grow as $a$ decreases to $1/4$. Every invocation uses finite depth. $\square$
