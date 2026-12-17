# 392　共同凸函数变形下的分层匹配，紧阶是一次对数

2026-12-17 · [English proof](#english) · [固定窗口](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) · [方向分离](379_reduction_to_linear_matchings_and_separated_directions.md#main)

<a id="main"></a>

## 1　横向参数没有位数或跨度限制

$n$ 个标号各有一个实参数 $u$，允许重值。取同一个凸函数 $\phi$，在包含所有参数的开区间上取有限实值。取 $0<\kappa\le 1/2$。给有限批正闭区间 $[A_b,B_b]$，$A_{b+1}\ge 2B_b$。每个区间放一个匹配，匹配内的元组两两没有公共标号。要求每份元组能选出三个标号，参数为 $a<c<d$，满足
$$
       \kappa\le\lambda=\frac{c-a}{d-a}\le1-\kappa,\qquad
       (1-\lambda)\phi(a)+\lambda\phi(d)-\phi(c)\in[A_b,B_b].
                                                                    \tag{1}
$$
不用规定元组长度，也不用要求不同区间的元组至多共用一项。

**定理 1。** 这些匹配的总大小为
$$
                  \boxed{O\left(n\log(2n)\log(2/\kappa)\right).}   \tag{2}
$$
$\kappa$ 固定时这个阶可达。即使要求 [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) 的所有条件，任意固定长度 $\ell\ge3$、任意预定的斜率分离倍数，在整数列的标准格点上也能做到 $\Omega_\ell(n\log n)$。下界的变形可直接取 $\phi(u)=\exp(u/m)$，$m$ 为每列标号数。

**应用。** 允许实际坐标和参数不同。若每个元组内 $u$ 是 $x$ 的非常数仿射函数，且 $y-\phi(u)$ 在元组内对 $x$ 仿射，则实际三点误差就是 (1) 的左式，参数逆序也无妨。只需每份元组有一个合格三点组。各元组的仿射函数可各不相同。共同凹函数可把高度取负。用 375 的斜率上界还可以完全去掉 $\kappa$，见下节定理 3。

<a id="cut"></a>

## 2　任意分隔点两侧只看端点

只在出现的参数上取 $\phi$ 的值，用相邻参数间的直线插值替代 $\phi$。除去一个仿射函数，所得函数等于非负线性组合
$$
                \sum_t \mu_t(u-t)_+,\qquad \mu_t\ge0 ,
$$
其中 $\mu_t$ 是相邻斜率的增量。写
$$
               D(a,d)=\sum_{a<t<d}\mu_t\min(t-a,d-t).
$$
(1) 中的误差 $e$ 等于把核换成 $\min((1-\lambda)(t-a),\lambda(d-t))$，从而
$$
                          \kappa D(a,d)\le e\le D(a,d).            \tag{3}
$$

**引理 2。** 固定分隔点 $o$，对 $a\le o\le d$，先设 $L=o-a\le R=d-o$。取
$$
 F_o(a)=\sum_{a<t<o}\mu_t(t-a)
                 +L\!\sum_{o\le t\le o+L/2}\mu_t,\qquad
 H_o(d)=D(o,d).
$$
则
$$
                   \tfrac13(F_o(a)+H_o(d))\le D(a,d)
                            \le 3(F_o(a)+H_o(d)).                \tag{4}
$$
另一种次序左右反射即可。两项各自只依赖一个端点和分隔点。

**证明。** $a<t<o$ 上核恰为 $t-a$。在 $t=o+v$、$0\le v\le L/2$ 上，$\min(L+v,R-v)$ 在 $L/2$ 和 $3L/2$ 之间。其余 $v>L/2$ 时，$L+v\le3v$。故 $D\le3(F_o+H_o)$。反向有 $F_o\le2D$ 及 $H_o\le D$，得到 (4)。$L=0$ 也成立。$\square$

按参数排序，平分标号表，两半之间任选 $o$，相等参数可分在两侧。只数所选三点组的两端分属不同半的元组。把元组交给 (4) 中值较大的那一端，记该值为 $h$。由 (3)–(4)，
$$
                              \kappa h/3\le e\le6h .
$$
对固定标号、固定左右次序和固定角色，$h$ 不变，且已交给它的元组至多每个区间一个。因此共有 $O(\log(2/\kappa))$ 份。两端在同一半时，只把三个见证标号递归传下去，仍然满足匹配条件。每层有 $n$ 个标号，至多 $\lceil\log_2 n\rceil$ 层，得到 (2)。$\square$

<a id="sum"></a>

## 3　有斜率上界时不必要求三点间距均衡

**定理 3。** 在 [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) 的匹配和误差条件下，保留其中的斜率上界，但不需要固定窗口。给每个标号 $v$ 另赋 $q$ 个实参数 $u_{vj}$。给 $q$ 个凸函数 $\phi_j$。假定每个元组内都可选一个三点组，使

1. 每个 $u_{vj}$ 在这三点上是实际横坐标 $x_v$ 的仿射函数，允许常值；
2. 在这三点上 $y_v-\sum_{j=1}^q\phi_j(u_{vj})$ 也是 $x_v$ 的仿射函数。

参数表和凸函数在全部元组上共用，各仿射式可随元组变化。则
$$
                  \boxed{\text{总匹配大小}=O(qn\log(2n)).}         \tag{5}
$$
特别地 $q=1$ 时，允许窗口间距比无界，甚至不必指定窗口。每份元组也可各自将第二项中的求和整体变号。

**证明。** 对所选三点按实际横坐标写 $x_0<x_1<x_2$，$\lambda=(x_1-x_0)/(x_2-x_0)$，$\theta=\min(\lambda,1-\lambda)$。记总竖直内插误差为 $e$，各凸函数的非负误差为 $e_j$。仿射部分消失，故 $e=\sum_j e_j\ge A_b$。斜率条件使任意两条割线斜率相差至多 $400 B_b/w'$，$w'$ 为整份元组的横向跨度。分别把中点到弦的竖直差写成左段、右段的横距乘以斜率差，得
$$
            e\le400 B_b\theta .
$$
当 $e_j>0$ 时相应参数非常值，同一三点在该参数上的较小横距比例仍是 $\theta$。用 (3) 得
$$
                e_j\le D_j\le e_j/\theta\le400 B_b .             \tag{6}
$$
这里 $D_j$ 只用该参数的两个端点和对应凸函数。

把每份元组的单位费用按 $e_j/e$ 分给各参数。在每个参数自己的排序树中用引理 2，把第 $j$ 份给较大的端点量 $h$。由 (4)、(6)，
$$
       h\le1200 B_b,\qquad e_j/e\le\min(1,6h/A_b).
$$
固定树结点、标号和角色。首次收到正费用的区间记为 $b_0$。以后第 $k$ 个区间的下端至少 $2^k B_{b_0}\ge2^k h/1200$。每区间至多收到一次，故这个标号在此结点、此角色的费用和至多
$$
                   1+\sum_{k\ge1}\min(1,7200\,2^{-k})=O(1).
$$
对所有标号、层数和参数求和得 (5)。$\square$

<a id="lower"></a>

## 4　指数函数已经排除线性上界

取 $\ell$ 列，$x=j\in\{0,\ldots,\ell-1\}$，每列取 $u=0,\ldots,m-1$，并置
$$
                       y=M u+\exp(u/m).
$$
选步长 $s=(4\ell)^b$，$b\ge0$ 且 $(\ell-1)s\le m/2$。在同一步长中取全部
$$
               u_j=c+js,\qquad 0\le c<m-(\ell-1)s .
$$
这里 $c$ 为整数。每层至少 $m/2$ 份元组且同层无重用。不同步长的序列至多相交一次。

在 $0\le u<m$ 上，指数项二阶导数在 $1/m^2$ 和 $\mathrm e/m^2$ 之间。与二次函数比较，任取 $i<j<k$，误差在
$$
 \left[\frac{(j-i)(k-j)s^2}{2m^2},
       \frac{\mathrm e (j-i)(k-j)s^2}{2m^2}\right].
$$
全部误差可放入 $[A_s,B_s]=[s^2/(2m^2),\mathrm e\,\ell^2s^2/(2m^2)]$。下一层下端超过本层上端两倍。斜率相对于首尾割线的偏差至多 $\mathrm e(\ell-1)s^2/m^2$，满足 $200 B_s/(\ell-1)$。不同步长的斜率区间分别在 $Ms+[0,\mathrm e s/m]$ 内。取充分大 $M$ 可满足任意指定的分离倍数。第一组三个相邻列给 $\lambda=1/2$。固定 $\ell$ 时共 $\Theta_\ell(\log m)$ 层，令 $m=\lfloor n/\ell\rfloor$ 即得下界。$\square$

还可令 $\phi(u)=u^2$，直接取 $[s^2,\ell^2s^2]$。固定步长的每一层已单独含有线性多个元组。指数变形的曲率在整列只变常数倍，换步长仍使误差按 $s^2$ 变动。因此只按曲率翻倍次数来估计层数会漏掉一整次对数。

本篇没有从一般平面输入推出少量共同凸参数。上界 (2)、(5) 是子类结果。下界对 [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) 的极值量直接有效，不能反推一般弱网下界。

<a id="english"></a>

## English proof

Give each of $n$ labels a real parameter $u$, allowing ties, and use a common real-valued convex function $\phi$ on an open interval containing the parameters. Take positive closed intervals $[A_b,B_b]$ with $A_{b+1}\ge2B_b$. Each interval carries a matching of tuples, disjoint in labels within that interval. Each tuple has a witness triple $a<c<d$ of parameters satisfying
$$
 \kappa\le\lambda=(c-a)/(d-a)\le1-\kappa,\qquad
 e=(1-\lambda)\phi(a)+\lambda\phi(d)-\phi(c)\in[A_b,B_b].
$$
Here $0<\kappa\le1/2$. No restriction on tuple length or intersections between intervals is needed.

**Theorem 1.** The total matching size is $O(n\log(2n)\log(2/\kappa))$. For fixed $\kappa$ this is tight even under all the conditions of [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) for any fixed length $\ell\ge3$ and prescribed slope separation. The error is also the actual vertical error whenever $u$ is nonconstant affine in $x$ and $y-\phi(u)$ is affine in $x$ on the witness triple. The affine formulas may vary. Theorem 3 below removes the spacing condition under the slope bound of 375.

Interpolate $\phi$ linearly at the distinct parameters. Up to an affine function it is $\sum_t\mu_t(u-t)_+$ with nonnegative slope increments $\mu_t$. Write
$$
               D(a,d)=\sum_{a<t<d}\mu_t\min(t-a,d-t).
$$
Replacing the kernel by $\min((1-\lambda)(t-a),\lambda(d-t))$ gives $e$, so $\kappa D\le e\le D$.

**Lemma 2.** For a fixed separator $o$ with $L=o-a\le R=d-o$ and $L\ge0$, put
$$
 F_o(a)=\sum_{a<t<o}\mu_t(t-a)+L\sum_{o\le t\le o+L/2}\mu_t,
 \qquad H_o(d)=D(o,d).
$$
Then $(F_o+H_o)/3\le D(a,d)\le3(F_o+H_o)$. Reflect if $R<L$. Indeed, on $a<t<o$ the kernel equals $t-a$. For $t=o+v$ with $0\le v\le L/2$, the kernel lies between $L/2$ and $3L/2$. For $v>L/2$, use $L+v\le3v$. This proves the upper bound, and $F_o\le2D$, $H_o\le D$ give the reverse. This includes $L=0$.

Split the sorted labels into equal halves up to rounding, with a separator $o$ between them, breaking ties arbitrarily. For a witness with endpoints in opposite halves charge the larger endpoint value $h$ of Lemma 2. Then $\kappa h/3\le e\le6h$. For a fixed label, orientation and role, $h$ is fixed, so only $O(\log(2/\kappa))$ intervals can contribute and at most one tuple per interval. For endpoints in the same half, recurse with just their witness triple. Disjointness persists. The tree has $O(\log(2n))$ levels, proving Theorem 1. $\square$

**Theorem 3.** Retain the matching, error and slope hypotheses of [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main), without requiring fixed windows. Give each label $v$ a table of $q$ real parameters $u_{vj}$ and take $q$ convex functions $\phi_j$, all shared across tuples. Suppose each tuple has a triple on which every $u_{vj}$ is affine in $x_v$, possibly constant, and $y_v-\sum_j\phi_j(u_{vj})$ is affine in $x_v$. The affine functions can depend on the tuple. One may reverse the overall sign of the sum separately per tuple. Then the total size is
$$
                              O(qn\log(2n)).
$$
No spacing restriction remains.

Indeed, take $x_0<x_1<x_2$ on the triple, $\lambda=(x_1-x_0)/(x_2-x_0)$ and $\theta=\min(\lambda,1-\lambda)$. The total error $e=\sum_j e_j\ge A_b$ is the sum of the nonnegative convexity errors. The pairwise slopes differ by at most $400B_b/w'$ for tuple span $w'$. Expressing the error from each endpoint as a horizontal distance times a slope difference gives $e\le400B_b\theta$. For $e_j>0$ the nonconstant affine coordinate preserves the smaller relative gap, so
$$
                     e_j\le D_j\le e_j/\theta\le400B_b .
$$
Allocate the unit cost in fractions $e_j/e$. In the ordering tree for parameter $j$ charge its share to the larger endpoint term $h$ in Lemma 2. Then $h\le1200B_b$ and $e_j/e\le\min(1,6h/A_b)$. Fix a tree node, label and role. If the first positive charge is in interval $b_0$, the lower endpoint $k$ intervals later is at least $2^k B_{b_0}\ge2^k h/1200$. At most one charge per interval is possible. Thus their sum is at most $1+\sum_{k\ge1}\min(1,7200\,2^{-k})=O(1)$. Sum over nodes, labels and parameters. $\square$

**Sharpness.** Use $\ell$ columns $x=j$ for $0\le j<\ell$, with $u=0,\ldots,m-1$ in each column and $y=Mu+\exp(u/m)$. For each step $s=(4\ell)^b$, $b$ a nonnegative integer and $(\ell-1)s\le m/2$, use all progressions $u_j=c+js$ with $0\le c<m-(\ell-1)s$ integral. Each layer is a matching of at least $m/2$ tuples. Two different steps share at most one label per tuple pair.

The second derivative of the exponential term lies in $[1/m^2,\mathrm e/m^2]$. Comparison with quadratics bounds each error for $i<j<k$ between $(j-i)(k-j)s^2/(2m^2)$ and $\mathrm e$ times this. Use the interval $[s^2/(2m^2),\mathrm e\,\ell^2s^2/(2m^2)]$. Successive intervals are separated by more than a factor of two. Slopes differ from the end-to-end slope by at most $\mathrm e(\ell-1)s^2/m^2$, meeting the bound $200 B_s/(\ell-1)$. Slope intervals lie in $Ms+[0,\mathrm e s/m]$, so sufficiently large $M$ achieves any prescribed separation. Three consecutive columns give $\lambda=1/2$. With $m=\lfloor n/\ell\rfloor$ there are $\Theta_\ell(\log m)$ layers. One can equally use $u^2$ with intervals $[s^2,\ell^2s^2]$. Curvature varies by only a constant factor in the exponential example, but the step contributes a factor $s^2$ to the error.

The upper bounds require a common representation. The lower bound applies directly to the extremal quantity in 379. The implication there does not transfer it to a lower bound for general weak nets.
