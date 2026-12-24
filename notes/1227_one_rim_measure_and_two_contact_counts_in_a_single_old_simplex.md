# 1227　只保留一个边界量，分别数开室和框内截面顶点

2026-12-24 UTC · [两份输入](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#test) · [支撑分离](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#whole) · [标记乘积](1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#main) · [English proof](#english)

<a id="main"></a>

## 1　归纳只带两个数

固定 $d\ge3$。大单形 $W$ 内有 $F$ 只闭满维单形 $P$，其开部两两不交且闭并为 $W$。当前的 $n$ 张有标号的闭 $(d-1)$ 维单形 $T_i$ 均在 $W^\circ$ 内，顶点坐标相对旧划分代数独立。$H_i$ 是其支撑，$E$ 遍历各 $T_i$ 的 $d$ 张 $(d-2)$ 维边界面，保留母标号。$m$ 是有实际公共点的无序 $d$ 元组数或其上界。

令 $q>0,\ u=nq\ge1$。每只旧开单形的实际标号名单 $A_P$ 长度至多 $1/q$。只保留
$$
           F,\qquad Y=\sum_P x_P,\qquad
           x_P=q\#\{E:E\cap P^\circ\ne\varnothing\}
                     \le d.                                     \tag{1}
$$
放大 $s\ge2$ 倍，记 $p=sq,\ r=np,\ U=r^{d-1}+mp^d$。$B_s$ 可随固定的 $s,d$ 改变，不依赖于 $F,n,q,m$。若使用其他固定局部参数，会注明选择次序。

在各 $P$ 内用一份抽样支撑名单 $S_P$ 作完整排列。允许仅在指定的一部分旧格做这个实验。所需的概率假设为任意 $k\le d$ 个指定的不同标号同时在 $S_P$ 中的概率至多
$$
                   C_d (p\log(2s))^k                            \tag{2}
$$
（常数可依赖固定维数的抽样常数），且 $S_P\subseteq A_P$。不同旧格无须独立。

在一切有限结果固定后，取充分近的下一份一般输入 $T^+$，按 1159 式 (2) 使同标号的两道支撑在 $W$ 内不交。先平移再作更小的独立扰动即可。以下指示上界都可以先从当前输入给出，与最后采取哪一份充分近的 $T^+$ 无关。

<a id="visits"></a>

## 2　按边界面数开室

对每个 $E^+$ 数它遇到的开排列室，按所有 $P$ 和身份相加得 $A$。 有
$$
      p\,\mathbb EA
        \le C_d s^{d-2}\log^{d}(2s)Y+B_s r^{d-1}.                \tag{3}
$$
确实，在 $P^\circ\cap E^+$ 上逐道插入当前支撑，按 1155 引理 2，每组 $k\le d-2$ 位最多付一次，包括空组。母标号自己的支撑不切。若 $k\le d-3$，在每只旧格先选 $x_P/q$ 张实际边界面，再选至多 $q^{-k}$ 组，乘入 (2) 和 $p$ 后求和即可。若 $k=d-2$，在当前输入中这些等式与 $E$ 的仿射包至多给一个点，因而在全部旧开格中至多付一次。按 $O_d(n^{d-1})$ 种身份和 (2) 收入末项。混合闭接触退回当前开接触由紧性和相对一般保证。$d=3$ 的前一部分只有空组。

<a id="inner"></a>

## 3　按边界面数室内的截面顶点

对一只开部遇到 $E^+$ 的排列室的闭包 $C$，考虑 $C\cap E^+$ 的顶点。把至少有一个这种顶点在 $P^\circ$ 的 $(P,C,E^+)$ 称为内部情形，合计为 $A_{\rm int}$。则
$$
                    p\,\mathbb E A_{\rm int}\le B_s r^{d-1}.      \tag{4}
$$
若该点在 $E^+$ 的一张 $k$ 维面的相对开部，$0\le k\le d-2$，则还有 $k$ 张独立的当前支撑紧于它。它们不同于母标号，没有旧格紧壁。当前输入中相应的 $k$ 维面及 $k$ 张支撑也至多定出一个点。该点若不在旧闭格内，紧性排除近测试的相应接触。若在旧闭格内，则相对一般给出在旧开格内。每组身份在全部旧格中至多用一次，每点邻接室数至多 $2^k$。故乘权以后，
$$
   p\mathbb E A_{\rm int}\le
         C_d\sum_{k=0}^{d-2} p\, n^{k+1}(C_dp\log(2s))^k
                    \le B_s r^{d-1}.
$$
这里特别包括 $E^+$ 自身的顶点以及低维边界上的点。只排除 $d-2$ 道支撑交成的顶点会漏项。

在其余情形，截面全体顶点都在 $\partial P$。此时
$$
    C\cap E^+\subseteq K(C):=
          \operatorname{conv}\{\text{紧于至少一张 }P\text{ 壁的 } C\text{ 顶点}\}.                \tag{5}
$$
因为 $C$ 在一张旧壁上的面由该面上的室顶点生成。不能把截面顶点直接说成室顶点。

<a id="cap"></a>

## 4　在一只旧单形内直接单形化的费用

另设 $S_P$ 是在预定的 $A_P$ 子表上以率 $z\le C_dp\log(2s)$ 独立入样，后续可按成功概率至少 $1/2$ 的条件筛选。证明中也可以只数部分室、在每一室中只留下满足下一输入配额的单形。按旗标划分，或每只室至多用 $C_d v$ 只单形，要求计费的开单形在下一输入上每只至多遇 $1/p$ 个真实标号。则
$$
       \boxed{\displaystyle
       \mathbb E Y'\le C_d s^{d-1}\log^{C_d}(2s)Y+B_s U.}        \tag{6}
$$
这里 $Y'$ 为这些输出开单形的边界面到访数乘 $p$。只须逐个计算非负上界以后对成功条件付二倍，未筛选的结果无须有配额。

对 $v\le s$ 的室，(3) 乘 $C_ds$。对 $v>s$ 的室，每只开单形的到访质量至多 $d\min(1,sx_P)$，因为下一输入的开配额成立，且进入 $P^\circ$ 的下一边界面在当前输入中也进入 $P^\circ$。按以下三类计。

1. 有一个全在旧开格内的室顶点是实际 $d$ 重公共点。每组在所有旧格只付一次。对成功样本量有 $B_s$ 上界时，费用由 $B_smp^d$ 支付。即使未对样本大小截断，强制这 $d$ 位后，其余样本量的任意固定阶矩有只依赖 $s,d$ 的上界，因其均值至多 $C_ds\log(2s)$。按 $d$ 张紧墙枚举顶点即可。
2. 至少半数顶点紧于旧壁。用 $v\le4v_o^2/s$，再乘 $C_ds x_P$。由 1226 第一式及 $v_o^2\le vv_o$，按每格 $N\le1/q$ 得到主项。
3. 其余情形至少半数顶点是旧开格内的虚支撑交。预先标记实际边界面进入本格的那些标号。每个这样的顶点至少紧一张标记墙，因为沿缺席标号的支撑连到其在格内的实际部分时必出入真实边界。用 $v\le2vv_R/s$，每只输出单形只付常数。1226 第二式中 $|R|\le x_P/q$，得到同一主项。

这份估计没有用旧单形数 $F$。同一旧单形上若只对其中一部分排列室计数，上界仍然成立。$\square$

<a id="english"></a>

## English proof

Retain only the number of old simplices and their normalized physical rim visits. Insert sampled supporting hyperplanes on each test rim. Subsets of at most $d-3$ labels cost the first term of (3). A subset of $d-2$ labels gives a unique point with that rim, charged in at most one old simplex. More generally an interior vertex on a $k$-face of the rim uses $k$ sampled supports, including $k=0$. The same uniqueness gives (4). All other sections lie in the hull of the chamber vertices incident to the frame.

For (6), use (3) up to $v=s$. In larger chambers pay separately for actual intersections. When wall vertices dominate use the first estimate of Note 1226 and the parent rim cap $C_ds x_P$. Otherwise mark all labels with a rim in the parent. Each false interior vertex has a tight marked label. Use the second estimate and the quota cap. These are nonnegative upper bounds and can be integrated over the unconditioned sample before paying the success factor.
