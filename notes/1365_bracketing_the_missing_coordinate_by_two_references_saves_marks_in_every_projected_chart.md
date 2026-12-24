# 1365　一行缺失时只需两个参考列夹住门槛

2026-12-24 UTC · 手册第 2 问 · [坐标对准](1363_aligning_a_preselected_projection_with_a_positive_order_in_full_dimension.md#main) · [分块和插值](1364_covering_consecutive_coordinates_by_singletons_and_pairs_with_a_prescribed_positive_sum.md#main) · [English proof](#english)

<a id="main"></a>

## 1　预选图中的标记数

沿用 1363 及 1364，$D=m+1$，组数足够多，$H\ge(100D)^4$。有一个只依赖 $D$ 的有限选单，选单中每个公式只读 $u$、组的预选比值界和至多
$$
                            \lceil m/2\rceil+1                       \tag{1}
$$
个标记。存在一种选法和相应的互异标记组，使**全部**标记元组给出的正组合同时落在至多 $D+1$ 个固定参考列的正锥中。列取自所给组，参考列与标记组不交。选单不读 $f$，也不读参考列。

**准备。** 记 $g$ 为缺失坐标，$F_j,T_j$ 为 1364 第 2 节的可见坐标与尺度。相邻可见行 $L,R=L+1$ 之间若缺失 $g$，写
$$
                P(v)=g(v)/F_L(v),\qquad Q(v)=F_R(v)/g(v).
$$
两者各在组间增长超过 $H$ 倍。预选的 $u_R/u_L$ 距 $(c_R/c_L)P Q$ 的相对误差小于 $1/20$。

<a id="ends"></a>

## 2　缺失位置在两端

若缺失第一行，使第一个可见下标自成单项块，按顺序取缺失行参考列 $b_*$、标记 $A$、首个可见参考列 $b_0$，其余位置尽量两两成块。每个可见参考列 $b_j$ 均晚于 $A$，因此
$$
    \frac{g(b_j)}{F_0(b_j)}
          <\frac{g(A)}{H F_0(A)},\qquad
    \frac{g(X)}{F_0(X)}\ge \frac{.98}{1.03}\frac{g(A)}{F_0(A)} .
$$
由 1364 式 (2)，在按 $X$ 归一的行中，$g(b_j)$ 比该列自己的可见峰值至多为 $2/H$。对 $b_*$，所有标记均在其后，所以
$$
              \frac{g(X)}{F_0(X)}
                        \le\frac{g(b_*)}{H F_0(b_*)}.
$$
在可见行中 $b_*$ 的最大归一分量在首行（或用 1364 的界放大两倍），故该列的可见分量均已足够小。1364 式 (3) 得证。末行缺失时反向排列所有组与坐标，同样成立。

<a id="interior"></a>

## 3　缺失位置在内部时的基本估计

在 $L$ 和 $R$ 间断块。令 $A_L,A_R$ 为两块的标记，允许其中一块为双项。取一列 $C$ 位于两块之间，暂用 $s_R=u_R(C)/u_L(C)$。于是
$$
          \tfrac12 P(C)Q(C)\le T_R/T_L\le 2 P(C)Q(C).
$$
对 $X$ 的全部标记按此切口分成两边。因左边标记不晚于 $A_L$，右边的都不早于 $A_R$，由 1364 式 (2)，
$$
 \begin{split}
  .98\max\{T_L P(A_L),\,T_R/Q(A_R)\}
         &\le g(X)\\
         &\le1.03\{T_L P(A_L)+T_R/Q(A_R)\}.
 \end{split} \tag{2}
$$
把 $C$ 给缺失行作参考。由于 $P(A_L)<P(C)/H,\ Q(A_R)>H Q(C)$，得
$$
                     g(X)\le 4 T_L P(C)/H.
$$
在所有可见行上，$C$ 的归一分量最大值至多为 $3 F_L(C)/T_L$，因为它本身定义两行的门槛。由此在 $C$ 列缺失行占优，非对角比例至多 $12/H$。

若所有左边的可见参考列 $b$ 都早于 $A_L$，则 $P(b)\le P(A_L)/H$。由 (2)，在 $b$ 列缺失分量不超过归一化 $F_L$ 分量的 $2/H$ 倍，因而也不超过该列自身峰值的 $2/H$ 倍。右边若参考列全晚于 $A_R$，用 $1/Q$ 同理。让两侧紧邻缺口的下标都自成单项就已足够，但有时可再省一个标记。

<a id="side"></a>

## 4　只需一边留单项

在切口附近预留如下互异的有序组。减、加号表示该侧的前、后备选位置，各预留三个组，以便从中选出单项或双项块所用的位置。
$$
       L^-,\quad p,\quad L^+,\quad
                 C^{(1)},C^{(2)},C^{(3)},\quad
       R^-,\quad q,\quad R^+ .
$$
在两个比较组各取一列 $p,q$，在三个候选组中各取一列 $C$，按
$$
              P(C)Q(C)\le P(p)Q(q)\quad\text{或}\quad
              P(C)Q(C)>P(p)Q(q)
$$
分组。至少两列同侧，记为 $C_0<C_1$。以下每种选择都同时适用于 $C_0,C_1$，只用来证明存在性。外围其他块在此窗口之外按序安排。

**第一侧。** 使用 $L^+,R^+$。令 $L$ 自成单项，参考在标记之前。$R$ 可与右邻组成一块，或自成一块。左侧参考已处理。每个右侧可见参考 $b$ 都晚于 $q$，而 $A_L$ 晚于 $p$，故
$$
            T_R/T_L\le 2P(p)Q(q)
                        \le 2P(A_L)Q(b)/H^2.
$$
由 (2)，$g(b)/g(X)$ 至多为 $F_R(b)/F_R(X)$ 的 $3/H^2$ 倍。这足够验证 1364 式 (3)。

**第二侧。** 使用 $L^-,R^-$。令 $R$ 自成单项，参考在标记之后，左边可成对。右侧参考已处理。每个左侧可见参考 $b$ 早于 $p$，$A_R$ 早于 $q$，故
$$
            T_R/T_L\ge P(p)Q(q)/2
                           \ge H^2 P(b)Q(A_R)/2.
$$
此时 $g(b)/g(X)$ 至多为 $F_L(b)/F_L(X)$ 的 $3/H^2$ 倍。两种情形中 $C$ 列的估计都没有改变。

因此在 $s_R$ 分别取 $C_0,C_1$ 的对应比值时，全部元组的结果都在可见参考列及相应 $C$ 的正锥中。预先用 $C_0$ 所在组的比值上界与 $C_1$ 所在组的比值下界取几何平均。这个数夹在两实际比值之间，故 1364 第 4 节表明所有元组均落在同一批至多 $m+2$ 列的正锥中。预选公式只需猜组的编号和块的布局。两个比较点 $p,q$ 不进入公式或参考凸包。

留一单项后，在它两边分别尽量配对。若其下标为 $i$，则一共用
$$
              1+\lceil i/2\rceil+\lceil(m-1-i)/2\rceil
                      \le \lceil m/2\rceil+1
$$
个标记。单项正在缺口一侧，配对不会跨越缺口。以上给出 (1)。$\square$

<a id="english"></a>

## English proof

Suppose one positive full coordinate $g$ is absent from the visible list of 1363. There is a finite menu using only the preselected visible chart and bounds and at most $\lceil m/2\rceil+1$ marks. For some choice every resulting sum belongs to the cone of at most $m+2$ fixed reference columns outside the marked groups.

If the missing coordinate is first, make the first visible row a singleton. Put the missing reference first, then its mark, then the first visible reference, and pair as many remaining rows as possible. The ratio $g/F_0$ drops by a factor greater than $H$ across each group. The first mark contributes at least $.98 T_0$ to $F_0(X)$, so on all visible references the normalized missing coordinate is below $2/H$ times the visible peak. At the missing reference $g/F_0$ is at least $H$ times the ratio for the sum, and the first visible coordinate dominates the other visible ones. The criterion of 1364 applies. Reverse for a last missing coordinate.

In the interior write $P=g/F_L,\ Q=F_R/g$ for the adjacent visible rows on the left and right. Put a block cut here. First use the visible ratio of a column $C$ between these blocks. Then $T_R/T_L$ lies within a factor two of $P(C)Q(C)$. Splitting the marked sum into its two sides gives (2). Consequently $g(X)\le4T_LP(C)/H$, so at $C$ the missing coordinate dominates all normalized visible coordinates. Any visible reference before the left mark has small normalized missing coordinate by comparison to $P(A_L)$, and similarly after the right mark by comparison to $1/Q(A_R)$.

Reserve the order of Section 4, with two potential block positions on each side, comparison columns $p,q$ between the two positions on their respective sides and three candidate central columns. Two central columns satisfy the same comparison of $P(C)Q(C)$ to $P(p)Q(q)$. If at most this threshold, use the later block positions on both sides and make the left row a singleton with its reference before its mark. For every right reference $b$ we have $T_R/T_L\le2P(A_L)Q(b)/H^2$, so (2) bounds its normalized missing coordinate by $3/H^2$ times the normalized right coordinate. Otherwise use the earlier block positions and a right singleton with its reference after its mark. For every left reference $b$ the inequality $T_R/T_L\ge H^2P(b)Q(A_R)/2$ gives the symmetric estimate.

The same choices work for both central columns. Apply the cone test at their actual ratios and interpolate at the geometric mean of the earlier upper and later lower preselected group bounds. This removes the dependence on the central columns. Pairing separately on either side of the singleton uses at most the count in (1). $\square$
