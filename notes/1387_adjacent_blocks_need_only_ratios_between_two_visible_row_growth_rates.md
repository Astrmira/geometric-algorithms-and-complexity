# 1387　相邻分块只需猜测夹在两个行增长率之间的比例

2026-12-24 UTC · 手册第 2 问 · [有序抽取和对角占优](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="main"></a>

## 1　直接用原列的系数

用齐次列 $v=(1,x)$ 及一组可逆线性坐标 $F_0,\ldots,F_{D-1}$，要求各组中这 $D$ 个值为正，且每个相邻比值 $S_j=F_j/F_{j-1}$ 在相邻组之间严格增大超过 $H$ 倍。$H$ 只需对固定 $D$ 足够大。记 $b=\lceil D/2\rceil$。按行序每两行配为一块，若 $D$ 奇数，可在任一端留一单项。

每块有一个能在整组中任取的标记 $A_l$。每行有一个固定参考 $B_j$。两行块中标记在两个参考间，单行块中任选次序。各个槽位使用不同的组，并且前一块中的全部槽位早于后一块。每个块切口另放一列固定参考 $Z_l$，晚于左块、早于右块。下标 $j$ 是切口右块第一行。定义
$$
             T_l(A_l,A_{l+1})=
              \frac{F_{j-1}(A_l)}{F_j(A_{l+1})}S_j(Z_l).            \tag{1}
$$

**引理。** 令 $c_1=1$，$c_{l+1}=c_l t_l$。对每个切口只要求
$$
               C^{-1}T_l\le t_l\le CT_l                             \tag{2}
$$
其中 $C\ge1$ 固定，$H$ 对 $C,D$ 充分大。那么全部满足 (2) 的选择都有
$$
                 \frac{\sum_l c_l A_l}{\sum_l c_l}
                         \in\operatorname{conv}\{B_j:0\le j<D\}.   \tag{3}
$$
这里齐次列的第一坐标等于一。$Z_l$ 只用于见证 (2)，不必进入右端的凸包。

**证明。** 对每行 $i$ 用目标 $w_i=c_l F_i(A_l)$，其中 $i$ 属第 $l$ 块。块内比值 $w_i/w_{i-1}$ 正好是本块标记的实际行比值。块间比值 $w_j/w_{j-1}$ 在 $S_j(Z_l)$ 的 $C$ 倍内。故用 $w_i$ 除各行后，每个标记在本块两行或单行取最大值，每个参考在自己的行唯一取最大值。离开峰值每步至少衰减 $H/C$ 倍。记 $X=\sum_l c_l A_l$，则 $1\le F_i(X)/w_i\le 1+bC/H$。再用 $F_i(X)$ 除各行并把参考列对角元化为一，所得矩阵为 $I+E$ 且 $\|E\|_\infty<1/4$，这里取绝对行和范数。其逆送全一向量到正向量。因此 $X$ 在全部参考列的正锥中，仿射归一后即 (3)。$\square$

<a id="range"></a>

## 2　只需控制切口两行的跨组变化

写 $A=A_l,\ B=A_{l+1}$。因 $S_j(A)<S_j(Z_l)<S_j(B)$，
$$
                  \frac{F_j(A)}{F_j(B)}<T_l<
                  \frac{F_{j-1}(A)}{F_{j-1}(B)}.                    \tag{4}
$$
更一般地，对 $a\le j-1<j\le b'$，右端可换成 $F_a(A)/F_a(B)$，左端可换成 $F_{b'}(A)/F_{b'}(B)$。若这两端都在 $[1/L,L]$，则 $O(1+\log L)$ 个固定二次幂足以给出 (2) 中一个 $C=2$ 的值。选到哪个幂可逐个元组不同。

若已知两行的近似读数 $V_i\asymp c'_i F_i$，在切口预选到 $V_j/V_{j-1}$ 在中间组的一个实际值，便可直接代入 (1)，两份未知单位自动抵消。选定近似读数时，(2) 的 $C$ 只依赖两份比较因子。若中间组的比值只知闭区间，可以在两个中间组之间取门槛，证明中相应地允许把 $S_j(Z_l)$ 换成在两端块上有充分分离余量的数。此时 (4) 和对角占优证明不变。

**相对权重的另一种界。** 若两行都在 $[1/L,L]$ 的变化内，且希望同一个 $t_l$ 对所有标记组合都可用，通常还需要对各组内变动作约束。下文仅要求每个元组有一个成功的系数向量。把所有二次幂组合的像合成一个保留重数的表，再在表上取强网，就不需这个额外条件。

<a id="english"></a>

## English proof

In $D$ ordered positive rows with adjacent ratios $S_j=F_j/F_{j-1}$ growing by factors greater than $H$ between groups, pair consecutive rows, leaving one singleton at either end if $D$ is odd. Use one variable mark $A_l$ per block and a fixed reference $B_j$ per row, all in distinct groups in block order. In a pair put the mark between the references. Use a spare fixed column $Z_l$ strictly between blocks at each cut, whose right row index is denoted by $j$.

Put $T_l=F_{j-1}(A_l)S_j(Z_l)/F_j(A_{l+1})$. Take $c_1=1$, $c_{l+1}=c_l t_l$ with $T_l/C\le t_l\le C T_l$. Then for $H$ sufficiently large in terms of $D,C$, (3) holds with the same references for all choices. Indeed, put $w_i=c_lF_i(A_l)$ on block $l$. The within-block target ratio equals the ratio at its mark, and a cut ratio agrees with that at $Z_l$ up to factor $C$. In rows normalized by $w_i$, each mark peaks on its own block and each reference at its own row, with decay at least $H/C$ per step away. Thus for $X=\sum c_l A_l$, $1\le F_i(X)/w_i\le1+\lceil D/2\rceil C/H$. Divide each row by its value on $X$ and scale the reference columns to unit diagonal. The matrix differs from the identity by less than $1/4$ in maximum absolute row sum. Its inverse maps the all-ones vector into the positive orthant. Homogeneous normalization gives (3).

For the left and right marks $A,B$, the quantity $T_l$ lies strictly between $F_j(A)/F_j(B)$ and $F_{j-1}(A)/F_{j-1}(B)$. These cross-group ratios decrease with the row index. Thus bounding them at any two enclosing row indices by $[1/L,L]$ allows one of $O(1+\log L)$ dyadic choices. The choice may vary with the tuple. If both rows have readings up to fixed factors and separate unknown units, substitute the readings and a ratio in an intermediate group into (1). The units cancel, leaving only a bounded factor. $\square$
