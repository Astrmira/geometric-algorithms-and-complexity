# 1264　用四点交比和首尾子式直接证明所需的向量子序列引理

2026-12-24 UTC · 手册第 2 问 · [正比例点组](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#mass) · [一般维上界](1263_unrestricted_weak_epsilon_nets_of_size_r_to_d_minus_one_times_a_subpower.md#main) · [English proof](#english)

<a id="main"></a>

## 1　实际使用的命题

[1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) 引用了 [Pór 定理 1.3](https://arxiv.org/pdf/1805.07197#page=2)。下面从有限 Ramsey 定理直接证明所需部分，还指明每一坐标可以取哪一个子式。不涉及该文的下三角附加条件或 Tverberg 划分结论。

**引理 1。** 令 $D\ge2$，$m\ge1$，$H>1$。任意足够长的 $\mathbb R^D$ 线性一般位置向量序列中，有 $m$ 项子序列和一个可逆线性变换，使这些项的所有坐标均正，且所有相邻坐标比 $u_j/u_{j-1}$ 在子序列中逐步增长超过 $H$ 倍。变换可使用子序列之前和之后各 $D-1$ 项作为锚。

<a id="proof"></a>

## 2　冻结外列，将四个中间位置降为一维

对 $D$ 元子序列按递增列行列式符号着色。另对每个 $D+2$ 元子序列，依次令 $j=1,\ldots,D-1$。前 $j-1$ 列记为 $L$，末 $D-1-j$ 列记为 $U$，中间四列记为 $a,b,c,e$，用
$$
                        [p,q]=\det(L,p,q,U).
$$
以全部以下比较的真假作为第二种颜色。
$$
                  [a,c][b,e]>H[a,b][c,e].                           \tag{1}
$$
用有限 Ramsey 定理两次，取任意预定长度的子序列，使第一种颜色和第二种颜色各自恒定。整体调整行列式定向，使递增行列式为正。

对固定 $j$，冻结首尾 $L,U$，留下至少 $2\lceil H\rceil+10$ 个中间位置。模去冻结列的张成空间，余列落在二维向量空间中，按序每对行列式为正。它们位于同一开半平面。事实上，以第一列作横轴正向，余列的极角都在 $(0,\pi)$，有限性允许把开半平面稍转包括第一列。逐列正归一后可写成 $(1,x)$，$x$ 严格递增，(1) 不受影响。其左侧除以 $[a,b][c,e]$ 等于
$$
     \left(1+\frac{x_c-x_b}{x_b-x_a}\right)
     \left(1+\frac{x_c-x_b}{x_e-x_c}\right).                        \tag{2}
$$
取最小相邻间距。它左右至少一侧尚有 $\lceil H\rceil+1$ 个相邻间距。用最小间距作四点的一端，较长一侧最远的相邻间距作另一端，中间至少跨 $\lceil H\rceil$ 个间距。于是 (2) 大于 $H$。由第二种颜色恒定，(1) 对所有递增 $D+2$ 元组和每个 $j$ 都成立。

<a id="basis"></a>

## 3　所有交比同时来自一套线性坐标

取首端锚 $l_1,\ldots,l_{D-1}$，尾端锚 $h_1,\ldots,h_{D-1}$，各按原序，中间至少留 $\max(m,D)$ 项。定义 $0\le j\le D-1$ 时
$$
                 u_j(x)=\det(l_1,\ldots,l_j,x,h_{j+1},\ldots,h_{D-1}).
$$
每一项在中间序列上均为正。对中间的 $x<y$ 和相邻坐标，用 $a=l_j,b=x,c=y,e=h_j$，外列为更早的首锚和更晚的尾锚。则 (1) 正是
$$
                u_j(y)u_{j-1}(x)>H u_j(x)u_{j-1}(y).
$$
坐标线性无关也可直接看出。取一个中间项 $x$，在列 $(x,l_1,\ldots,l_{D-1})$ 上考察各坐标。$u_{D-1}$ 消去全部首锚，$u_{j-1}$ 消去 $l_1,\ldots,l_{j-1}$ 而在 $l_j$ 非零。沿这些零逐个消元即得满秩。$\square$

因此 1259 及 1263 关于这一步的依赖可完全归结为有限 Ramsey 定理。求出外列后所有坐标都是行列式，不需要取渐近极限。

<a id="english"></a>

## English proof

Here is a direct proof of the part of [Pór's Theorem 1.3](https://arxiv.org/pdf/1805.07197#page=2) used in [1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main). We make no triangularity or Tverberg assertion. For $D\ge2$, $m\ge1$ and $H>1$, every sufficiently long sequence of vectors in linear general position in $\mathbb R^D$ has an $m$-term subsequence on which an invertible linear change gives positive coordinates, with every adjacent ratio $u_j/u_{j-1}$ growing by a factor greater than $H$ at each step.

Color increasing $D$-tuples by determinant sign. For each increasing $(D+2)$-tuple and each $1\le j<D$, take its first $j-1$ and last $D-1-j$ columns as $L,U$, leaving $a,b,c,e$ in the middle. Put $[p,q]=\det(L,p,q,U)$. Color by all truth values of $[a,c][b,e]>H[a,b][c,e]$. By two applications of finite Ramsey take an arbitrarily long prescribed subsequence homogeneous for both colorings. Orient all increasing determinants positively.

For fixed $j$ freeze the indicated first and last columns, leaving at least $2\lceil H\rceil+10$ middle terms. In the two-dimensional quotient by the frozen span every increasing pair has positive determinant. The vectors lie in a common open half-plane. Taking the first along the positive horizontal axis puts all others at angles strictly between zero and $\pi$, so a small turn includes the first. Normalize to $(1,x)$ with $x$ increasing. The comparison is unchanged by positive column scaling. Its ratio is (2). Choose a smallest adjacent gap. On at least one side there are $\lceil H\rceil+1$ or more further gaps. Use the smallest gap for one end pair and the farthest adjacent gap on this side for the other. The middle spans at least $\lceil H\rceil$ gaps. Thus (2) exceeds $H$. Homogeneity gives every comparison on every tuple.

Take $D-1$ left anchors $l_1,\ldots,l_{D-1}$ and $D-1$ right anchors $h_1,\ldots,h_{D-1}$, both in sequence order, leaving at least $m$ terms between them. Set
$$
                 u_j(x)=\det(l_1,\ldots,l_j,x,h_{j+1},\ldots,h_{D-1}),
                           \qquad 0\le j<D.
$$
All coordinates are positive on middle terms. For $x<y$ there, use $a=l_j,b=x,c=y,e=h_j$ with the earlier left and later right anchors frozen. The inequality reads $u_j(y)u_{j-1}(x)>H u_j(x)u_{j-1}(y)$. The forms are independent: $u_{D-1}$ vanishes at all left anchors but not at a middle term, and $u_{j-1}$ vanishes at $l_1,\ldots,l_{j-1}$ but not at $l_j$. This proves the required assertion using only finite Ramsey and linear algebra. $\square$
