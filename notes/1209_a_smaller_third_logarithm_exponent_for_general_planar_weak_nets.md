# 1209　一般平面弱网下界的三重对数幂降至 $\log_2 3-2/3$

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [前一下界](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [标记](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#main) · [时刻表](1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md#clock) · [English proof](#english)

<a id="main"></a>

## 1　结论

记 $f_2(R)$ 为平面上有限非空点集对全体凸集的弱 $1/R$ 网最坏大小，刺点可以在输入外。以下对数以二为底。置
$$
 X=\log\log R,\qquad T=\log X,\qquad \eta=\log 3-2/3=0.91829\ldots
$$
**定理。** 对所有充分大的实数 $R$，
$$
 \boxed{\displaystyle
 f_2(R)=\Omega\left(\frac{R(\log R)^4}{X^2\log T}
             \left(\frac{\log\log T}{T}\right)^{\eta}\right).}      \tag{1}
$$
相同下界适用于分数刺穿数至多 $R$ 的有限凸多边形族的最大刺穿数。与 [931](931_variable_digit_widths_and_a_dense_low_coordinate.md) 相比，净改进因子为 $(T/\log\log T)^{1-\eta}$。这仍远离手册第 2 问的紧阶，本文只处理平面下界。

## 2　把三条私有轴增加的段数换成记录数

按 [1208](1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md) 选参数和时刻。用 [1207](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md) 的记录，拼接时在最低位只给 $z$ 一个自由数字 $0\le z_*<M$，第 $i$ 层权为 $M Q_{[i-1]}$，最高处与 931 一样依次加三个奇进制 $\lambda$ 数字，只分别计入 $a,b,c$，符号为负、正、正。两码 $F,I$ 先读 $z_*$，逐层按 1207 解码，最后读三个高位，故各自单射。仍有 $J=a-t\le0$。

令 $K=\prod_i K_i$。由 1207 式 (1) 及 1208 式 (1)，总记录数 $S$ 满足
$$
 S=M\lambda^3\prod_i S_i
       \asymp M\lambda^3\frac{K^4}{3^k A^2},\qquad
 \log B,\ \log S,\ \log K=o(X).                                  \tag{2}
$$
这里 $3(w_i+1)/N_i=1+O(1/N_i)$ 且下界为正绝对常数，$s_i/(N_iZ_i)=1+O(1/N_i)$ 也如此，故乘积的损失有界。

<a id="bank"></a>

## 3　同一普通坐标的位置表

对指数 $e$ 的速度 $2^e$，第 $j$ 组的平移 $U$ 预留 $[e-U-b_j,e-U+b_j)$ 的整数位置。取所有记录和所有段的并。

* $a,b,c,2a-t,2b-t,2c-t$ 中任一槽，首段至多 $2b_0\lambda K$ 位。第 $j<k$ 组用 $2b_j\lambda K P_{j-1}m_j/A_j$ 位作上界。由 1208 式 (2) 求和为 $O(b_0\lambda K)$。最后一组同理，末层的 $m_k$ 换成 $(1+2L/s_k)m_kL^2\le 4l_k$，故仍为 $O(b_0\lambda K)$。
* $z$ 不含最高三个数字。暂除去 $z_*$ 再除以 $M$，原位至多 $K$ 个值，第 $1\le j<k$ 组至多
$$
                 K\,2^{-j}\prod_{i\le j}(1+1/N_i)
$$
  个值。末组至多 $K\,2^{-k}L^3\prod_{i\le k}(1+1/N_i)$ 个值。这里用 1207 式 (3)，分别按前缀求和，**不把两种重量的字母表逐层并在一起**。总共 $O(K)$ 个值；恢复 $z_*$ 和任意段宽，每值全部预留在一段长度至多 $2M$ 的区间中。
* $t$ 的计数把前六槽中的 $\lambda K$ 换成 $A$，末层多一个因子 $L$。含 $t-h'$，$0\le h'\le32\lceil S^{1/16}\rceil$ 的全部修正，最多 $O(b_0 A L(1+S^{1/16}))=O(MK)$ 位。确实 $K\ge A^2$，$A\ge\sqrt X$，$L=O(T^{1/3})$，$S=O(M^4 K^4)$。

所以共用位置表只需 $W=\lceil C MK\rceil$ 位，位置绝对值 $O(B)$。每记录、每速度自己的预留两两分离。不同槽共用位置表，每个普通坐标只在相应方向中使用其指定的速度。

## 4　几何代入

取整数 $\lfloor X/2\rfloor\le n\le\lceil 2X\rceil$，$h=2^n$，$p=4n+\lceil\log S\rceil$，$q=2^p$，有 $X\le p\le12X$，$q/2<h^4 S\le q$。按 [929 §5](929_multiscale_binary_clocks_for_planar_weak_nets.md) 取 $C' h$ 个普通坐标、$S$ 个时钟和粗底 $H=2^{C'' B}$。1208 式 (4) 给每方向正比例整列。两码互异、$J\le0$、各指数 $O(B)$、$\lceil S^{1/16}\rceil=o(B)$ 和上节的修正库存满足 [687](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main)。由 [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) 和 [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge)，两次粗筛丢弃的方向每个至多标记一项，余下至多四组。在每组中用两码及十六位斜率修正，1208 式 (3) 和最小间距给每自由刺点合计 $O(q)$ 项。此处区间界可逐尺度更换记录。标记计数用所有半列凸包，仍能在有限次严格比较的余量内取一般位置。

若标号总数为 $N(n)$，半列测试的分数证书总价为 $R_n=2N(n)/q$，普通刺穿价为 $\Omega(N(n))$。由
$$
                 \log R_n=1+C' hW+p(S-1)
$$
及 (2)，相邻对数比至多二，扫描两端夹住 $\log R$。选 $R_n\le R<R_{n+1}$，在不交凸盒中放 $\lfloor R/R_n\rfloor$ 份，得 $f_2(R)\gtrsim Rq$ 和 $\log R\asymp hW$，分数总价至多 $R$。因此
$$
 \frac{q}{(\log R)^4}
 \gtrsim\frac{S}{(MK)^4}
 \asymp\frac{1}{3^k b_0^3 A^2}
 \asymp\frac{L^2}{3^k b_0 X^2}
 \asymp\frac{(2^k)^{-\eta}}{b_0 X^2}.
$$
用 $2^k=O(T/\log b_0)$ 和 $b_0\asymp\log T$ 即得 (1)。$\square$

<a id="english"></a>

## English proof

For $X=\log_2\log_2 R$, $T=\log_2 X$ and $\eta=\log_2 3-2/3$, the planar weak net number for all convex sets satisfies (1). The construction also gives convex polygons with fractional piercing number at most $R$ and the same lower bound on the integral number.

Use the menus and clocks of 1207–1208, a free bottom digit of length $M$ on $z$ and the three top odd private digits of 931. Both signed codes are injective. The fixed-weight count gives $S\asymp M\lambda^3 K^4/(3^k A^2)$ since the reciprocal branching factors sum to a constant. The six ordinary and squared roles together cost $O(b_0\lambda K)$ bits. On the last level the factor $m_kL^2$ is at most $2l_k$. On $z$ count prefixes separately: after deleting the free bottom digit their costs are $O(2^{-j}K)$ before the last group, and $O(2^{-k}L^3 K)$ on the last. Restoring the bottom digit and all widths costs $O(M)$ per value. The corrected $t$ slots fit by the last estimate of §3. All roles thus fit in $O(MK)$ common bit positions.

The interval sum, spacing and coverage estimates in 1208 give the hypotheses of the geometric transfer in 929 §5. This yields a piercing lower bound $\Omega(Rq)$ for $q\asymp h^4 S$ and $\log R\asymp hMK$, with fractional certificate of cost at most $R$. Since $A\asymp X/(b_0 L)$ and $L\asymp2^{k/3}$, the quotient $S/(MK)^4$ is comparable to $(2^k)^{-\eta}/(b_0 X^2)$. The level count in 1208 gives (1).
