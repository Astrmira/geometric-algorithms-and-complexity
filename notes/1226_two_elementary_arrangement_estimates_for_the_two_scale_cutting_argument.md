# 1226　两种标记的单轮估计与旧接缝的费用

2026-12-24 UTC · [面偶的两种余维](1221_a_marked_vertex_pair_derivative_with_exact_dimension_exponent.md#pairs) · [固定壁](1225_mixed_chamber_and_root_wall_moments_lose_a_full_power_in_every_dimension.md#proof) · [旧接缝](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#zone) · [English proof](#english)

<a id="main"></a>

## 1　只用一次独立抽样

下面给出第 7 问新证明所需的排列估计，不需要多轮提前。给 $D\ge1$ 维紧满维简单凸窗 $B$，有 $g$ 张壁。给 $N$ 道超平面，与框壁在窗上一般。以概率 $z$ 独立取每道平面，在窗内作完整排列。只计开室的闭包。记 $v$ 为一室的顶点数，$v_o$ 数至少紧一张框壁的顶点，$v_R$ 数至少紧一道来自预定名单 $R\subseteq[N]$ 的入样平面的顶点。置 $G=2+g$，$\Lambda=1+\log(1+Nz)$。

**引理 1。** 有
$$
 \begin{aligned}
    \mathbb E\sum v v_o
       &\le C_D G^D (1+Nz)^{D-1}\Lambda^{D-1},\\
    \mathbb E\sum v v_R
       &\le C_D G^D |R|z(1+Nz)^{D-1}\Lambda^{D-1}.
 \end{aligned}                                                    \tag{1}
$$
第一式允许 $z=1$。两式的标记来源不同，绝不把那两个节省因子同时乘进同一上界。

<a id="proof"></a>

## 2　单轮证明

记 $a=\lfloor D/2\rfloor$，$b=\lceil D/2\rceil$。以余维 $a$ 面为第一项、余维 $b$ 且紧至少一张标记墙的面为第二项组成有序对。单室面偶数 $y$ 满足
$$
                \tfrac14v v_{\rm mark}\le y\le 4^D v v_{\rm mark}.
$$
上界按顶点处紧墙的子集计。下界按一般线性函数给棱定向。每个顶点选 $b$ 条同向棱，给出一张余维 $a$ 的面，在面上它是唯一最大或最小点。带标记的顶点另在一张带标记的紧墙内选 $a$ 条同向棱，给出余维 $b$ 的标记面。每张所选面至多收两次。两次选择相互独立。

令 $Y(z)=\mathbb E\sum y$。插入固定的一道平面时，凡面偶中有一面在该平面上，按新墙收费。在完整样本中跨所有被选标号求和，固定壁标记时至多收 $D-1$ 次，名单标记时至多收 $D$ 次。其余面偶均由裁剪前的一对产生，第二面已带标记。多出一份必须两面同时被切开，由各自交面保留余维和原标记。紧墙表恢复原面，故重复数至多按该平面内的低维顶点乘积收费。被插入的平面不作为低维标记。

记 $V_i^-(z)$ 为在该平面截窗中，其余平面按同率抽样的相应低维顶点乘积和的期望。对独立伯努利的多重仿射期望求导，得到
$$
          zY'(z)\le lY(z)+C_D z\sum_i V_i^-(z),\qquad
             l=D-1\ \text{或}\ D.                              \tag{2}
$$
这里 $z$ 乘以强制某位入样的费用，正好变回实际入样时的费用。空截窗无贡献。$D=1$ 时框端总共两个，标记输入点平均至多 $|R|z$ 个，每点至多邻接两个区间，直接成立。

若 $Nz\le1$，用 $Z$ 表实际样本量。室数至多 $C_D(1+Z)^D$，每室由同向棱计数得 $v^2\le C_D G^D(1+Z)^D$。名单情形还可乘标记入样数，逐个提出该指示，其余伯努利和均值至多一。固定阶矩展开便得两式的起步。$N=0$ 也包含在内。

当 $Nz>1$ 时，以 $u=1/N$ 起步，除以 $z^l$ 后积分。在积分变量 $t\ge u$ 处，固定壁的低维项和至多
$C_D G^{D-1}N(Nt)^{D-2}\Lambda(t)^{D-2}$。名单情形再乘 $|R|t$，其中 $\Lambda(t)=1+\log(1+Nt)$。分别代入相应的 $l$，剩余积分均由
$$
          \int_u^z\Lambda(t)^{D-2}\,\frac{dt}{t}
                              \le \Lambda^{D-1}
$$
控制。结合起点及面偶换算即得 (1)。$\square$

<a id="seam"></a>

## 3　旧单形面上用第一式即可

在 1156 中，另禁用 $x_P>\theta$ 的旧格，$0<\theta\le1$。$x_P=q$ 乘以进入旧开单形的实际边界面数，$Y=\sum_P x_P$，$F$ 为旧单形数。初批率 $b_0q$，$b_0\ge2$。用相同的森林合并和断开规则。有
$$
 \boxed{\displaystyle
 \mathbb E\sum_Q I_Q
 \le C_d\left(u^{d-1}+b_0mq^d+
       \frac{(1+\log b_0)^{d-2}}{b_0} F
                   +(b_0+\theta^{-1})Y\right),\quad u=nq.}       \tag{3}
$$
其中 $I_Q$ 为 1156 定义的实际交段量。此处可以不用外部区域定理。

具体地，在旧单形面 $B$ 内，只用本旧格中完整且切过该面的实际截面，$D=d-1$，$N\le2/q$。考察 1156 第 3 节中一组均未抽中的 $D$ 位。若其交点所在的闭面片碰 $B$ 的相对边界，强制将这 $D$ 位一同插入。沿交点至边界接触点的线段选一只邻接室，其闭包仍包含这段线，且以原交点为顶点。若线段在某些新墙上，取一个邻近的开符号即可。该室有 $v_o\ge1$。不同定义组给出不同顶点。由独立性，这些未抽中组的期望数至多是 (1) 第一式除以 $(b_0q)^D$。再乘 $q^D$ 得每旧面 $O_d((1+\log b_0)^{d-2}/b_0)$。带部分标号者另付 $O_d(x_P)$。沿实际交段行走、禁用费用、森林断点完全同 1156，第一个新增禁用规则只多付 $O_d(Y/\theta)$。这证明 (3)。

<a id="english"></a>

## English proof

Count ordered pairs of faces of codimensions $\lfloor D/2\rfloor,\lceil D/2\rceil$, requiring the second to lie in a marked wall. Oriented edges compare this count with the corresponding vertex product. A pair can be charged to a sampled tight constraint at most $D-1$ times in the fixed-wall case and $D$ times in the marked-input case. Duplicates retain the mark on the inserted hyperplane, which is itself excluded from the lower-dimensional marking. Differentiating gives (2). Start at expected sample size one, or below it use the direct binomial moment estimate. Both induction integrals cost one logarithm. This proves (1).

On a facet of an old simplex insert the defining labels of a contact left in a piece touching the boundary. The segment to a boundary witness remains in a closed incident chamber with the contact as a vertex. Such a chamber has a marked root vertex. The first bound in (1), divided by the forcing probability, gives the stated logarithmic version of the seam estimate. The logarithm is absorbed by the power saving in the later growth step.
