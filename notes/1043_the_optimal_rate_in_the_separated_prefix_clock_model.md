# 1043　第 931 篇的时刻表，在分离位置和前缀规则内达到紧阶

2026-12-23 UTC · [达到例](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [任意分层](1041_grouping_irregular_prefix_steps_by_their_product.md#main) · [模型和位置预算](1042_capacity_and_concentration_in_clocks_with_separated_marker_digits.md#main) · [English proof](#english)

<a id="main"></a>

## 1　匹配的是编码率

用 1042 的四槽、分离、段间距、集中度及偏移覆盖规则。$X$ 为所要求的最少时刻位数，$T=\log_2 X$。记 $S$ 为记录条数，$W$ 为普通位置数。只要求第一高度码 $F$ 单射。

**定理 1。** 在这些规则下
$$
        \boxed{\displaystyle
            \frac{S}{W^4}\ \lesssim\
             \frac{\log\log T}{X^2 T\log T}.}                       \tag{1}
$$
第 931 篇的表给出同阶下界，且同时满足第二高度码单射。上界允许重新选层数、每层的标记数、段宽和辅助平移，允许 $z$ 槽为相关表和使用带借位的整数。它仍依赖 1042 的四条规则。

**证明。** 令 $P$ 为最大私有表大小，$A$ 为各层标记数乘积，取 $D=W/(AP)$。由 1042，
$$
           D\gtrsim \log T,\qquad D A\gtrsim X,\qquad
                      N_i\lesssim D A_{i-1}.
$$
固定私有三元组，$F=z+s_k+\beta+\gamma-\alpha$。第零段及每个前缀的零辅助平移要求 $z-s_i$ 本身在普通位置表中。这里使用中心位置，整数半开区间的段长至少是一。由 1041，每个私有三元组最多允许
$$
                   C W A\min\{1,\log(2+D)/\log(2+A)\}
$$
条记录。乘上至多 $P^3$ 组，再除以 $W^4$，得
$$
 \frac{S}{W^4}
    \lesssim \frac1{D^3 A^2}
           \min\!\left(1,\frac{\log(2+D)}{\log(2+A)}\right)
    \lesssim \frac1{X^2D}
           \min\!\left(1,\frac{\log(2+D)}{\log(2+A)}\right).
$$
若 $A<\sqrt X$，则 $D\gtrsim\sqrt X$，已足够。否则 $\log(2+A)\ge T/2$，用 $\log(2+D)/D$ 递减即得 (1)。

对下界调用 931 式 (5)、§5、§6 以及 1042 §3 的规则核对。原记号 $W=O(MK)$，$A\asymp X/b_0$，$b_0\asymp\log T$，$2^k=O(T/\log b_0)$，故
$$
          S/W^4\gtrsim 1/(2^k b_0^3 A^2)
                   \gtrsim\frac{\log\log T}{X^2 T\log T}.
$$
这里所需的 $X$ 可独立给定，取原构造的整段表后保留至少 $\lceil X\rceil$ 个时刻位，仍在该文允许的截短范围内。$\square$

<a id="consequence"></a>

## 2　对手册第 2 问能推出什么

按 929 和 931 的转移，$q\asymp h^4 S$，$\log R\asymp h W$，$X\asymp\log\log R$。因此 (1) 和 931 合起来确定了这套规则下 $q/(\log R)^4$ 的阶。原转移取得 $\Omega(Rq)$ 的下界。对这些半列测试族，取全部标号也只要 $O(Rq)$ 个点。

这不是一般平面弱网上界。即使对原点集，若把测试族扩大到所有重凸集，取全部标号仍适用，但换用没有这种来源的点集并不受此限制。尤其不能据此说第 2 问已有紧阶。

**具体可改的条件。** 只改变第 931 篇中的二进位长、让各层共用相关词表或换成不等大的进制，若仍保留四条规则，就不能渐近提高 (1)。若要取得更高编码率，可以针对普通槽投影过稀、不同描述的预留区间有大重叠、用较短的空档容纳许多标记、放弃零辅助前缀、或更换两倍段宽独立偏移来构造。每项均须另证几何转移所需的覆盖和刺点费用。

<a id="english"></a>

## English proof

Under the four rules in Note 1042 choose $D=W/(AP)$. That note gives $D\gtrsim\log T$, $DA\gtrsim X$ and $N_i\lesssim D A_{i-1}$. For each fixed private triple the first height code is the positive translation output up to an additive constant. All negative prefixes occur in the position table by the zero auxiliary choices. Note 1041 bounds the number of records for the triple by $O(WA)$ times the logarithmic factor in that note. There are at most $P^3$ triples. Dividing by $W^4$ gives the bound with prefactor $1/(D^3A^2)$. For $A<\sqrt X$ use $D\gtrsim\sqrt X$. Otherwise use $\log(2+A)\ge T/2$ and monotonicity of $\log(2+D)/D$. Note 931 attains the rate under the same rules. This matches a coding rate for one lower-bound method. The gap for unrestricted planar weak nets remains open.
