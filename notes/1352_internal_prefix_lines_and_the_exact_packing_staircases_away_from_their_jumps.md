# 1352　前缀直线实现内节点，确定两种装填阶梯在跳点外的精确值

2026-12-24 UTC · 手册第 2 问 · [二元切换](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#main) · [两种分支上界](1351_deterministic_branch_depth_and_the_two_integer_packing_bounds.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两个极值量

设 $P_0(M,L)$、$P_1(M,L)$、$P_2(M,L)$ 分别为下列任务在最坏 $M$ 条直线表上所需的最大装填数。量词依次为对直线表取最大、对预取排除表取最小、对 $x>0,y$ 及合格子族取最大。每条线的每种表各至多 $L$ 项，用 1351 的记号。

- 第 0 类要求异斜率共点，避开横表。
- 第 1 类要求正高、$|a_i-a_l|>128\max(d_i,d_l)$，避开全部三表。
- 第 2 类要求正长区间两两不交，避开全部三表。

**定理。** 对固定 $0<\xi<1$ 且 $1/\xi$ 非整数，令 $h=\lfloor1/\xi\rfloor$，$L=\lfloor M^\xi\rfloor$。当 $M$ 足够大，
$$
             P_0(M,L)=P_1(M,L)=2^h,\qquad
             P_2(M,L)=2^{h+1}-1.                                    \tag{1}
$$
第 1 类只避开横表亦同。事实上第 0 类和第 1 类可用同一批直线在同一横坐标、略不同纵坐标上达成下界。取 $1/(h+1)<\xi'<\xi$，用 1351 的 $m=M,\ u=\xi'\log M$ 即得所有上界。

<a id="construction"></a>

## 2　每个节点都有一条直线

固定整数 $h,L\ge1$。令
$$
 K=2^{2h+7}(L+1),\quad U=2K,\quad B=2^{10(U+K+1)}.
$$
按 $j=h-1,h-2,\ldots,0$ 的次序，符号 $A_v$ 贡献 $B^j2^v x$，$C_w$ 贡献 $B^j2^w$，$0\le v,w<U$。每个长为 $h$ 的字给出全部贡献之和。每个严格前缀（含空字）也给出一条直线，在其贡献之和上加
$$
                         (B^j/8)(x+1),                              \tag{2}
$$
其中 $j$ 是下一位。将纵坐标统一乘 8 就得到整数系数，档号整体平移不改变任意表的量词。乘后两参数的 $B$ 进位表示给出互异性。共 $\sum_{d=0}^h(2U)^d\le C_h L^h$ 条，余位任补。

独立均匀选 $k\in\{1,\ldots,K\}$、$v_j\in\{0,\ldots,K-1\}$，取
$$
           x=2^k,\qquad y_0=\sum_{j=0}^{h-1}B^j2^{v_j+k}.
$$
各位只取 $A_{v_j}$ 或 $C_{v_j+k}$。得到满二叉树，每个节点取上述相应直线。所有叶在 $(x,y_0)$ 相交且斜率互异。

**区间次序。** 取 $y=y_0+\delta,\ 0<\delta<1/16$。在下一位为 $j$ 的内节点，令 $a$ 为前缀斜率，$T=B^j2^{v_j}$，
$$
               V=\sum_{\ell<j}B^\ell2^{v_\ell}+\delta/x<B^j/16.
$$
该节点的区间正是
$$
                     [a+B^j/8,\ a+T+V-B^j/(8x)].
$$
$C$ 子树中各区间都含于 $[a,a+V]$，$A$ 子树中各区间都含于 $[a+T,a+T+V]$，因为余下的斜率和截距增量均非负。故内节点区间严格处于两子树之间，长度介于 $T/2$ 与 $2T$ 之间。归纳得全部 $2^{h+1}-1$ 个区间互不相交。

<a id="lists"></a>

## 3　同时避开排除表

固定深度 $d$ 的一个左右选择模式。给定 $k$，落到每个具体字的概率至多 $K^{-d}$，所有可能的字共至多 $(2K)^d$ 个。对 $k$ 平均，该节点碰到自身横表的概率至多 $2^d L/K$。这一步允许字中部分下标随 $k$ 改变。对内节点，给定 $k$ 及其前缀，$v_j$ 仍均匀，长度和高度的档号分别距 $\log_2(B^j)+v_j$ 和 $\log_2(B^j)+v_j+k$ 至多一。即使把相邻档一并算作失败，两表总失败概率至多 $6L/K$，统一适用于全部所取的 $\delta$。

由
$$
          \sum_{d=0}^h 2^d(2^d+6)L/K <1
$$
可固定一棵同时通过这些检查的树。最后令 $\delta$ 足够小，叶子的两种正高档号均低于所有有限表，且叶间斜率分离成立。令 $\delta=0$ 则叶子给出第 0 类。这样只需 $M\ge C_h L^h$ 即有三项下界，推出 (1)。$\square$

<a id="threshold"></a>

## 4　固定允许装填数时的幂

把允许装填数固定为整数 $s\ge1$。令 $L_s(M)$ 为相应最小表预算，按类别取
$$
  r=\begin{cases}
   \lfloor\log_2 s\rfloor+1 & \text{第 0、1 类},\\
   \lfloor\log_2(s+1)\rfloor & \text{第 2 类}.
  \end{cases}
$$
有
$$
       c_s M^{1/r}\le L_s(M)\le C_s M^{1/r}\log^4(2M).             \tag{3}
$$
下界在构造中取 $h=r$。上界在 1351 中取 $m=s+1,\ u=\log(2M)/r+1$，即可阻止 $s+1$ 项。上界中的对数在 [1361](1361_sharp_list_length_for_every_fixed_packing_limit_and_a_uniform_bound_without_the_coloring_loss.md#fixed) 已消去。这里没有确定每个跳点上乘法常数的作用。以上极值量限于逐线排除模型。

<a id="english"></a>

## English proof

Give each of $M$ lines at most $L$ excluded dyadic bins for each of $x,h_i,d_i$, in the notation of 1351. Maximize over inputs, minimize over lists, then maximize over points and allowed families. For distinct slopes through the point (testing only $x$), for positive heights with slope separation, and for disjoint positive-length intervals, the three answers at $L=\lfloor M^\xi\rfloor$ are $2^h,2^h,2^{h+1}-1$ for all sufficiently large $M$ when $0<\xi<1$, $h=\lfloor1/\xi\rfloor$ and $1/\xi$ is nonintegral. For the upper bounds apply 1351 with $m=M$ and $u=\xi'\log M$ for $1/(h+1)<\xi'<\xi$.

For the lower bounds take $K=2^{2h+7}(L+1), U=2K, B=2^{10(U+K+1)}$. Read the digits from $h-1$ down to zero. At digit $j$ choose $B^j2^v x$ or $B^j2^w$ for $0\le v,w<U$. Include the line of every full word, and for every proper prefix add to its line $(B^j/8)(x+1)$ at the next digit $j$. Scaling ordinates by eight gives distinct integer lines by base $B$ expansion. There are at most $C_hL^h$ lines.

Choose $k$ uniformly from $1,\ldots,K$ and independently choose each $v_j$ uniformly from $0,\ldots,K-1$. At $x=2^k$, $y_0=\sum_j B^j2^{v_j+k}$ use the full binary tree choosing the variable digit with index $v_j$ or the constant digit with index $v_j+k$. Its leaves concur with distinct slopes. Raise the ordinate by $0<\delta<1/16$. For an internal node with prefix slope $a$, put $T=B^j2^{v_j}$ and $V=\sum_{\ell<j}B^\ell2^{v_\ell}+\delta/x<B^j/16$. Its interval is $[a+B^j/8,a+T+V-B^j/(8x)]$. The constant and variable subtrees lie in $[a,a+V]$ and $[a+T,a+T+V]$, respectively, proving disjointness.

Conditional on $k$, a fixed left-right pattern of depth $d$ hits each word with probability at most $K^{-d}$. At most $(2K)^d$ words can occur. Averaging over $k$ bounds the probability of a horizontal exclusion by $2^dL/K$. At an internal node conditional on the prefix and $k$, $v_j$ remains uniform, and the two other bins are within one of $\log_2(B^j)+v_j$ and $\log_2(B^j)+v_j+k$. The additional failure probability is at most $6L/K$ uniformly over the small perturbation. Summing over all nodes gives less than one. Finally take $\delta$ sufficiently small to avoid all remaining leaf exclusions and to separate the leaf slopes. Use zero perturbation for concurrence. The same construction with $h=r$ gives the lower bound in (3), while 1351 with $m=s+1,u=\log(2M)/r+1$ gives its upper bound. $\square$
