# 2058　四列表逼近 $13/8$ 时被迫出现的熵与条件独立关系

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [换名表](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#certificate) · [整数证书](2057_moment_bounds_for_four_positions_and_the_entropy_of_the_shift.md#main) · [反复抽样](2059_information_from_repeated_shifts_near_thirteen_eighths.md#main) · [有限核验](../experiments/handbook_20261223/four_position_moments_and_stability.py) · [English proof](#english)

<a id="main"></a>

## 1　误差统一由一个差额控制

沿用 [2057](2057_moment_bounds_for_four_positions_and_the_entropy_of_the_shift.md#main) 的 $X,F,V,W,D,P,Q,R,k,h$，假设 $F$ 决定 $X$。设
$$
  u=h/24,\quad \Delta=4k-H(F)-39u,\qquad
  a=B+C-V,\quad b=B-A,\quad c=B+V-A,\quad T=B+C+Z-V.
$$
所有熵均为离散熵。$[L]$ 仍为三正号列及两次平移换名后的**平均**联合熵。

**定理。** 八个基本读数的边缘熵各是 $k+O(\Delta)$。下表每一项的误差都是 $O(\Delta)$，常数绝对，允许 $k/h$ 无界。
$$
\begin{array}{c|rrrrrr}
 L&V&AV&BV&BC&BCZ&BCV\\ \hline
 [L]&54u&k+48u&k+34u&2k-11u&3k-33u&2k+13u\\[2pt]
 L&BCZV&T&TV&TB&TBC&WT\\ \hline
 [L]&3k-9u&3k-15u&3k-9u&3k-13u&3k-11u&3k+9u\\[2pt]
 L&a&aW&b&c&Va&bCZ\\ \hline
 [L]&2k-13u&2k+31u&2k-28u&2k-2u&2k+13u&4k-39u
\end{array}                                                          \tag{1}
$$

以下互信息各自为 $O(\Delta)$，对正号列的任意排列均成立，无需先平均。
$$
\begin{array}{llll}
 I(V;AZ\mid BC),& I(W;XV\mid T),& I(A;BCZ\mid V),& I(A;V\mid BCZ),\\
 I(P;CZ),& I(D;T),& I(B;CZ\mid T),& I(b;CZVW),\\
 I(A;B),& I(A;P),& I(D;B),& I(D;P),\\
 I(a;Z),& I(a;Z\mid W),& I(B;C\mid a),& I(B;C\mid a,W).
\end{array}                                                          \tag{2}
$$

例如，给定 $B,C$ 后，多看 $A,Z$ 至多再提供 $O(\Delta)$ 的平移信息。另一个方向上，$T$ 已经保留了 $X,V$ 对第二次抽样 $W$ 的信息，误差也是 $O(\Delta)$。

## 2　如何复算线性结论

用 2057 第 1 组。它的 52 项之和加上
$$
   24(k-[A])+132(k-[B])+72(k-[D])+156(k-[P])
$$
恰为 $96\Delta$。各项非负，故每个基本读数的缺口，以及这 52 个不带乘子的平均条件熵或平均互信息，均为 $O(\Delta)$。

以下给出一个有限行空间检验。把平均熵作形式变量，用 2057 的整数行群和换名规则合并。把上述 52 项分别置零，再加
$$
 [\varnothing]=0,\qquad [A]=[D]=[B]=[P]=k,\qquad
 [F]=4k-39u,\quad [FV]=4k-15u,\quad [FVW]=4k+9u .
$$
把 $k,u$ 也作形式变量。所得有理行空间的秩为 57。表 (1) 每个差、表 (2) 各项的换名平均展开后，加入任意一行都不增加秩。[复算脚本](../experiments/handbook_20261223/four_position_moments_and_stability.py) 中的 face 逐行用非零主元消去，并检验余行为零。它还把 $[V]=54u$ 故意改成 $[V]=53u$，此时确有非零余行。

在实际联合律中，置零的每个输入行的绝对值为 $O(\Delta)$。所有消元系数是固定有理数，故输出误差仍为 $O(\Delta)$。互信息非负，换名组大小固定，于是 (2) 可逐项去掉平均。这一步对带符号的熵差不适用，所以 (1) 保留平均。

## 3　有限整数表不能在正平移熵处取等

若 $\Delta=0$，(2) 的第三行说 $\{A,D\}$ 与 $\{B,P\}$ 之间四对读数各自独立。对整数的每个坐标，
$$
                \operatorname{Var}(V)=\operatorname{Cov}(A+D,B-P)=0 .
$$
于是 $V$ 恒定。反过来，$V$ 恒定、四原位独立且各熵为 $k$、$F$ 决定 $X$ 时取等。正平移熵下的严格性没有给出与支撑无关的正间隔。

还有一个不涉及 $V$ 的推论。$b,C,Z$ 合起来确定 $F$，也由 $F$ 决定，故
$H(C,Z\mid C+Z)\le I(b;CZ)$。确实，给定 $C+Z$ 后再看 $b$，就知道 $C,Z$，且 $I(b;CZ\mid C+Z)\le I(b;CZ)$。由 (2) 可知任意两正号列的和在熵意义下只丢掉 $O(\Delta)$ 的信息。

---

<a id="english"></a>

# Entropy and conditional independence near the thirteen-eighths bound

## 1　One deficit controls all errors

Use $X,F,V,W,D,P,Q,R,k,h$ of [2057](2057_moment_bounds_for_four_positions_and_the_entropy_of_the_shift.md#english) and suppose $F$ determines $X$. Put
$$
  u=h/24,\quad \Delta=4k-H(F)-39u,\qquad
  a=B+C-V,\quad b=B-A,\quad c=B+V-A,\quad T=B+C+Z-V.
$$
All entropies are discrete. The brackets $[L]$ still denote **averaged** joint entropy under relabeling the three positive slots and the two shifts.

**Theorem.** Each of the eight basic readings has marginal entropy $k+O(\Delta)$. Every formula in the following table has error $O(\Delta)$ with absolute constants, even for unbounded $k/h$.
$$
\begin{array}{c|rrrrrr}
 L&V&AV&BV&BC&BCZ&BCV\\ \hline
 [L]&54u&k+48u&k+34u&2k-11u&3k-33u&2k+13u\\[2pt]
 L&BCZV&T&TV&TB&TBC&WT\\ \hline
 [L]&3k-9u&3k-15u&3k-9u&3k-13u&3k-11u&3k+9u\\[2pt]
 L&a&aW&b&c&Va&bCZ\\ \hline
 [L]&2k-13u&2k+31u&2k-28u&2k-2u&2k+13u&4k-39u
\end{array}                                                          \tag{1}
$$

Each mutual information below is $O(\Delta)$ for every permutation of the positive slots, without averaging.
$$
\begin{array}{llll}
 I(V;AZ\mid BC),& I(W;XV\mid T),& I(A;BCZ\mid V),& I(A;V\mid BCZ),\\
 I(P;CZ),& I(D;T),& I(B;CZ\mid T),& I(b;CZVW),\\
 I(A;B),& I(A;P),& I(D;B),& I(D;P),\\
 I(a;Z),& I(a;Z\mid W),& I(B;C\mid a),& I(B;C\mid a,W).
\end{array}                                                          \tag{2}
$$

For example, given $B,C$, the remaining $A,Z$ supply at most $O(\Delta)$ further information about the shift. Also $T$ retains the information in $X,V$ about the second draw $W$ up to $O(\Delta)$.

## 2　Checking the linear conclusions

Use row 1 of 2057. Its 52 terms plus
$$
   24(k-[A])+132(k-[B])+72(k-[D])+156(k-[P])
$$
sum to $96\Delta$. All are nonnegative. Each basic entropy deficit and each unweighted average conditional entropy or mutual information in the 52 terms is therefore $O(\Delta)$.

Here is a finite row-space check. Regard the averaged entropies as formal variables, merging them by integer row groups and relabeling as in 2057. Set each of the 52 terms to zero and adjoin
$$
 [\varnothing]=0,\qquad [A]=[D]=[B]=[P]=k,\qquad
 [F]=4k-39u,\quad [FV]=4k-15u,\quad [FVW]=4k+9u .
$$
Treat $k,u$ as formal variables too. The rational row space has rank 57. Adjoining any difference in (1), or the relabeling average of any expanded term in (2), leaves the rank unchanged. The function face in the [checker](../experiments/handbook_20261223/four_position_moments_and_stability.py) eliminates each row by nonzero pivots and checks for zero remainder. It also changes $[V]=54u$ to $[V]=53u$ as a negative control, producing a nonzero remainder.

For an actual law each input row set to zero has magnitude $O(\Delta)$. The elimination uses fixed rational coefficients, so the output errors remain $O(\Delta)$. Mutual information is nonnegative and the relabeling group has fixed size. We can thus remove the averaging in (2). The signed entropy differences in (1) retain their averages.

## 3　No finite integer equality at positive shift entropy

If $\Delta=0$, the third line of (2) gives pairwise independence across $\{A,D\}$ and $\{B,P\}$. In each integer coordinate,
$$
                \operatorname{Var}(V)=\operatorname{Cov}(A+D,B-P)=0 .
$$
Thus $V$ is constant. Conversely there is equality if $V$ is constant, the original four readings are independent with entropy $k$ each and $F$ determines $X$. Strictness at positive shift entropy does not establish a uniform positive gap.

One consequence involves only original columns. The tuple $b,C,Z$ determines $F$ and is determined by $F$. Thus $H(C,Z\mid C+Z)\le I(b;CZ)$. Indeed, given $C+Z$, observing $b$ recovers $C,Z$, and $I(b;CZ\mid C+Z)\le I(b;CZ)$. By (2) the sum of any two positive slots loses only $O(\Delta)$ information.
