# 1765　十九读数表的 $89/56$ 次矩界和删去位置后的两条界

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [十九读数表](1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md#main) · [一般乘积时钟](1764_mixed_diagonals_and_a_universal_moment_for_polynomial_product_clocks.md#main) · [记号和消元规则](1750_a_moment_bound_for_the_seven_step_table_using_two_offsets_of_the_translation.md#main) · [三个整数证书](../experiments/handbook_20261223/two_subtables_of_the_nineteen_readings.py) · [English proof](#english)

<a id="main"></a>

1756 的十九个读数满足
$$
              \sum_f u(f)^{89/56}\le K^4 .
$$
删去 $b-v$，剩余十八个仍有
$$
                 \sum_f u(f)^{30/19}\le K^4.                         \tag{1}
$$
这里每个位置各有一个大小至多 $K$ 的允许集，$u(f)$ 是保留的位置上单条记录能用的平移数的最大值。进一步删去 $b,b+\delta-v,z+2\delta,z+3\delta-v$，剩余十四个仍有 $88/57$ 次矩界。两个子表沿用 $F_0=b+c+z-a+3\delta$。这些删减仅用于证明必要条件，未改变 1756 中实现几何构造所需的读数。

## 1　不等容量的三条式子

令 $X=(A,B,C,Z,\delta)$，$F=B+C+Z-A+t\delta$，$h=H(V\mid X)$。随机量取有限秩自由阿贝尔群中的有限支撑分布。仍写 $E_J(i)=H(J+i\delta),\ L_J(i)=H(J+i\delta-V)$。

**全部位置。** 取 $t=3$。原记录对应 $(A,B,C,Z,V)=(a,b,z,c,v)$。有
$$
\begin{aligned}
56H(F)+89h\le{}&
10E_A(0)+24L_A(0)+22L_A(1)\\
&+7E_B(0)+18E_B(2)+3E_B(3)+L_B(0)+2L_B(1)+22L_B(2)+3L_B(4)\\
&+3E_C(0)+12E_C(1)+13E_C(2)+2L_C(0)+17L_C(2)+9L_C(3)\\
&+23E_Z(0)+16L_Z(0)+17L_Z(1).                                     \tag{*}
\end{aligned}
$$

**十八个位置。** 同样取 $t=3$，有
$$
\begin{aligned}
152H(F)+240h\le{}&
24E_A(0)+68L_A(0)+60L_A(1)\\
&+16E_B(0)+36E_B(2)+24E_B(3)+20L_B(1)+44L_B(2)+12L_B(4)\\
&+16E_C(0)+24E_C(1)+36E_C(2)+16L_C(0)+36L_C(2)+24L_C(3)\\
&+64E_Z(0)+44L_Z(0)+44L_Z(1).                                     \tag{2}
\end{aligned}
$$

**十四个位置。** 取 $t=0$，代入
$$
       (A,B,C,Z,V)=(2a,2b+5\delta,2z+\delta,2c,2v-\delta),
$$
故 $F=2F_0$。下标 $+$ 表示对 $B,C$ 取算术平均，$\pm i$ 表示对两个符号取算术平均。则
$$
\begin{aligned}
114H(F)+176h\le{}&
 20E_A(0)+94L_A(\pm1)+124E_+(\pm1)+104L_+(\pm2)\\
 &+42E_Z(0)+72L_Z(\pm1).                                          \tag{3}
\end{aligned}
$$
例如 $B-V\pm2\delta$ 对应 $b+2\delta-v,b+4\delta-v$ 的两倍，$C-V\pm2\delta$ 对应 $z-v,z+2\delta-v$ 的两倍。各个读数乘二保熵。

## 2　非负证书

先设 $X$ 由 $F$ 决定。给定 $X$，按 $V$ 的条件律独立抽取 $W$。用[整数表](../experiments/handbook_20261223/two_subtables_of_the_nineteen_readings.py) `FULL`、`ASYMMETRIC` 和 `SYMMETRIC`，分别对应 (*)、(2)、(3)。每行 `@` 后的六个整数是加在 $(A,B,C,Z,V,W)$ 上的 $\delta$ 的倍数，三个正号槽的倍数和减去负号槽倍数恰为 $t$。其余每三项 $n,S,J$ 使用 [1750](1750_a_moment_bound_for_the_seven_step_table_using_two_offsets_of_the_translation.md#main) 的字母表，$J$ 为一个字母时取 $nH(J\mid S)$，为两个字母时取 $nI(J_1;J_2\mid S)$。

在 (*)、(2) 中只对原来的 $V,W$ 交换取平均。在 (3) 中还独立对原来的 $B,C$ 交换和 $\delta\mapsto-\delta$ 取平均。每次先替换原变量，再作表中指定的加法。主码和条件平移熵都保持不变。按七列有理行空间合并联合熵，含主码的行空间按其在两抽样上的投影分类，非坐标直线另记。得到

| 式子 | 偏移组数 | 条件互信息 | 条件熵 | $H(F)$ | $H(F)+h$ | $H(F)+2h$ | 读数总权 |
|---|---:|---:|---:|---:|---:|---:|---:|
| (*) | 14 | 173 | 17 | 9 | $-41$ | $-24$ | 224 |
| (2) | 13 | 218 | 14 | 29 | $-122$ | $-59$ | 608 |
| (3) | 3 | 133 | 14 | 18 | $-88$ | $-44$ | 456 |

边缘系数恰为 (*)、(2)、(3) 右边，其余系数包括非坐标直线全为零。故每张表的非负项之和恰是对应式的右边减左边。

一般分布可对每个 $f$ 按 $X\mid F=f$ 独立选一个代表，保持主码分布和记录内的平移律。对这些选择取平均，左边平均值为原左边，右边平均值由熵的凹性至多为原右边。最后按 $u(f)$ 的相应次幂抽主码，固定极大记录后均匀抽平移。右边各项中的单个熵至多 $\log K$，故得到三条矩界。$\square$

<a id="english"></a>

## An $89/56$ moment for nineteen readings and two deletion bounds

[中文证明](#main) · [Nineteen readings](1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md#english)

Allow at most $K$ values per position in 1756. Let $u(f)$ be the maximum number of admissible translations of any single record of code $f$ for the positions retained, with empty maximum zero. We have $\sum_f u(f)^\beta\le K^4$ with the following choices.

* All positions give $\beta=89/56$.
* Deleting $b-v$ gives $\beta=30/19$.
* Further deleting $b,b+\delta-v,z+2\delta,z+3\delta-v$ gives $\beta=88/57$.

These deletions apply to necessary conditions on tables. The geometric realization still uses all the positions requested in 1756.

**Proof.** The exact weighted versions are (*), (2), (3) above. Here $X=(A,B,C,Z,\delta)$, $F=B+C+Z-A+t\delta$, $h=H(V\mid X)$, $E_J(i)=H(J+i\delta)$, $L_J(i)=H(J+i\delta-V)$. Use $(A,B,C,Z,V)=(a,b,z,c,v)$ and $t=3$ for the first two. For (3) use
$$
   (A,B,C,Z,V)=(2a,2b+5\delta,2z+\delta,2c,2v-\delta),\qquad t=0.
$$
The code doubles. The $+$ subscript averages $B,C$, and $\pm$ averages both signs. Each reading is twice a retained one, preserving entropy in a free abelian group.

First assume $F$ determines $X$ and draw $W$ independently from the law of $V$ given $X$. Use the [integer tables](../experiments/handbook_20261223/two_subtables_of_the_nineteen_readings.py) `FULL`, `ASYMMETRIC` and `SYMMETRIC` in that order. After `@` the six integers give the multiples of $\delta$ to add to $(A,B,C,Z,V,W)$ before using the alphabet of [1750](1750_a_moment_bound_for_the_seven_step_table_using_two_offsets_of_the_translation.md#english). The signed sum of the first four offsets equals $t$. Each triple $n,S,J$ gives $nH(J\mid S)$ for a single letter or $nI(J_1;J_2\mid S)$ for a pair. Average over interchanging the original two draws. For (3) also average independently over interchanging the original $B,C$ and changing the sign of the original $\delta$. Apply the specified offsets after each substitution.

Collect terms by rational row spaces on the seven variables. For spaces containing the code, project to the two draws, distinguishing the zero space, a coordinate axis, the plane and all other lines. The coefficients on the first three types are $(9,-41,-24),(29,-122,-59),(18,-88,-44)$ respectively. They multiply $H(F),H(F)+h,H(F)+2h$. All other terms except the displayed weighted marginals cancel, including every noncoordinate line. Thus each weighted difference is a sum of nonnegative terms.

For arbitrary records, independently choose a representative from the conditional law for each code, preserving the code law and the conditional translation law within each record. Averaging preserves the left side. Concavity bounds the average right side by the original one. Finally take code probabilities proportional to $u(f)^\beta$ and uniform conditional translations in a maximizing record. The total marginal weights are $224,608,456$, respectively, proving the three claims. $\square$
