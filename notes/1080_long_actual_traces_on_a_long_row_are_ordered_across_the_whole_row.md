# 1080　长行上实际长截线的两端与交点

2026-12-23 UTC · [整行价格](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md#main) · [独立观察](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [提前分组](1076_localizing_long_rows_before_cutting_the_passive_traces.md#ends) · [三重交计数](1077_a_power_tail_for_true_stops_of_actual_through_pairs.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　三类例外可按任意小于一的幂求和

固定 1066 的一端。原极大行 $\rho$ 在真面 $T_h$ 上的真实图记为 $Q_\rho$，其左右两端为红侧，另外两边为蓝侧，$w_\rho$ 为内部红连线数。对 $i\notin R$，在 $Q_\rho$ 上取实际截线 $\gamma_{i\rho}=T_i\cap Q_\rho$，只谈遇行相对内部的非退化段。写 $l_{i\rho}$ 为它横穿的内部红连线数。内部红连线是在真实高度上的直段，不是整张竖墙。用 $\mu_i=p+{\bf1}_{i\in L}$。

对 $t\ge1$ 取下列量，上下端合计。

* $F_t$ 为 $w_\rho\ge t$ 的行中，实际原边 $\partial_{\rm rel}T_i$ 碰到 $Q_\rho$ 的 $(i,\rho)$ 的权 $\mu_i$ 之和。
* $D_t$ 为 $l_{i\rho}\ge t$ 且截线有一个端点在蓝侧的 $(i,\rho)$ 的权 $\mu_i$ 之和。
* $I_t$ 为同一行内两条实际截线相交且 $\min(l_{i\rho},l_{j\rho})\ge t$ 的无序对权积和。按行计，截线标号不同。

**定理 1。** 有
$$
 \boxed{\displaystyle
 \mathbb E(F_t+D_t+I_t)
  \le C N\frac{\mathcal A(2+t)[1+\log(2+t)]^2}{t}.}                \tag{1}
$$
因此对每个 $0<\delta<1$，在所有未设门槛的上述三表中，分别乘 $(1+w_\rho)^\delta$、$(1+l_{i\rho})^\delta$ 和 $(1+\min(l_{i\rho},l_{j\rho}))^\delta$ 后，合计期望 $O_\delta(N)$。这里没有声称所有非真标签在同一行上交错的次数有统一上界。

<a id="proof"></a>

## 2　先在行上认出活跃的定义面

**证明。** 对有界 $t$ 直接用 1058 的整行指数矩。其余用 1075 的观察表 $H$，先给被观察的非真标签逐个计一次，第二类至多乘二，第三类每对一次。恢复原权至多乘四。取 1077 同样深度 $k$ 的树，仍记 $B_k,Y_1,E_k$。

把未能由 1076 第 3 节某组好连线四边形容纳的长行列为第一类坏行，长指 $w_\rho\ge t$。包括完全没有好连线的行。它们的期望数至多
$$
                  C N\mathcal A(2+t)/t .                         \tag{2}
$$
每个余下的长行都在一只开叶室 $C$ 中，支撑 $T_h$ 以及两条蓝边各自的另一张真面都在 $C$ 活跃。这一点用到了整只围盘四边形，而非只在某处看见一条蓝边。

对被观察的非真截线，它与内部红连线的普通横穿 $x$ 在该墙的初始凸通道闭包内。$x$ 的两张定义面为 $T_i,T_h$。若 $i$ 是墙主，则 $x$ 在其原边上，违反闭层回避；$h$ 同样不能是墙主。沿通道走到生成边可用 1075 的零绕行论证。固定观察边及这两张定义面，横穿位置固定，同端局部重数有界。若 $l_{i\rho}\ge t$ 而无一处近横穿，所涉及的行数至多 $C E_k/t$。将这些行也列入坏行，(2) 仍成立。

给坏行按 1077 第三步支付。若 $a_\rho$ 是被观察到的行图接触标签数，三表在这一行合计至多 $C(1+a_\rho)^2$。用 $\mathbb E\sum_\rho e^{c a_\rho}=O(N)$ 在 $C_1[1+\log(2+t)]$ 截断，得到 (1) 所许费用。

<a id="vertices"></a>

## 3　好行上只数同室原边和活跃三重交

在余下的长行中，每一条被观察的长截线都有近横穿，故它的定义面 $T_i$ 在 $C$ 中活跃。

* 原边碰行时边标号自动活跃，无须本截线很长。每室所有有序活跃对只给 $O(s_C^2)$ 个实际原边面交。每点只在有界个行扇区内，故第一表费用 $O(B_k)$。
* 长截线到蓝侧时，定义它的两张面和相应蓝侧的另一张真面在同室活跃。
* 两长截线相交时，两张非真面以及支撑行的真面也在同室活跃。

后两类中的三重交都可沿其中一条长截线走到选定的近横穿，再去观察原边。行开部不遇其他真截痕；从蓝侧出发时该侧另一张真面本来就在三张定义面中。初始集 $A$ 没有非真标签。因而这些点在 881 的 $Y_0$ 内，局部重数有界。合计用 1077 式 (2) 即得 (1)。几何位置均取 611 的一般位置，原边命中的闭入射只取有界扇区。最后按二进门槛求和。$\square$

<a id="order"></a>

## 4　短截线能走多远

在无上述三类事件的观察表长行内，每条被观察的长截线都是红侧到红侧的整条弦。它穿过全部 $w_\rho$ 条内部红连线，且不同长截线的次序从一头到另一头不变。被观察的短截线没有原端，不能从红侧到红侧，因而至少碰一条蓝侧。若碰蓝侧的位置向左右分别还要横穿至少 $t$ 根红连线才能到达红侧，它就必须到达另一条蓝侧，且两蓝端相差不到 $t$ 道分隔。确实内部红连线把四边形切成按序排列的小格，一条直段不能穿过同一道分隔两次。

这里的次序结论针对抽出的观察标签。对原输入若直接删去所有有例外发生的行，不能由 (1) 推出其无权数量小。原输入可逐个按 (1) 的相应权和权积处理。

<a id="english"></a>

## English proof

On the true quadrilateral of a maximal row count the internal red connectors crossed by an actual nonreal trace. We bound three events: an actual rim meets a row of width at least $t$, a trace crossing at least $t$ connectors ends on a blue bank, or two such traces meet. Use one label weight in the first two counts and the product in the last. Their combined expected weight satisfies (1).

Observe the extra labels as in Note 1075. By Note 1076, except for the rows counted in (2), a long row lies in an active group quadrilateral. Its support and both blue neighbours are active in the same leaf. Each crossing of a trace with an internal connector has zero detour in its original wall. The closed layer excludes the wall owner. Rows with a long observed trace having no near crossing cost another $O(E_k/t)$ exceptions. Truncate the observed row counts logarithmically using Note 1077.

In any remaining row all long observed traces have active labels. A rim hitting the row gives an active edge-face incidence, with $O(B_k)$ possibilities. A blue endpoint of a long trace or a meeting of two long traces is an active triple. Travel along the trace to a near crossing and then to its observer. The row interior avoids other real faces, so the triple is in $Y_0$ of Note 881. This proves (1) and all indicated fractional moments. On an observed row with no events the long traces run in unchanged order from red side to red side. A short one sufficiently far from both ends of the row must go from blue side to blue side with displacement less than $t$.
