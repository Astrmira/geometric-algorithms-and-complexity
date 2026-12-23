# 1101　一个粗带内全部角度类型合计只用对数个横距区段

2026-12-23 UTC · 手册第 2 问 · [角窗和期望访问数](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#windows) · [固定原点](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#fixed) · [端点刺穿](1100_one_threshold_for_both_angular_lists_near_the_end_of_a_type.md#main) · [English proof](#english)

<a id="main"></a>

## 1　带内定理

采用 [1089 第 1 节](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#main) 的全部记号和假设，令粗带左右界为 $\ell,b$，要求两者有限。$Q$ 表示每个凸包指定的上方样本。仍假设 $2sh\le\delta k/8$，$h\le \eta k/r$ 及 $k/r\ge C_1$，其中 $\eta$ 充分小而 $C,C_1$ 充分大。取 $T=\lceil\log_2(2R)\rceil$。

**定理。** 全部这些凸包可用
$$
         O_{\delta,C_0}\left(R^{5/4}+\frac{U r T^2}{k^2}\right)      \tag{1}
$$
个点命中。相对于 1089，不用为细条数目的对数重复付费。

## 2　先定类型和首末点

按 1089 第 2、3 节保留合格点，左右各去 $\lceil\delta k/8\rceil$ 项。两侧窗口大小仍分别介于 $\delta k/16$ 与 $n$ 之间。采用 $17/16$ 倍率分档，去掉同一细条中任一方向跨档的细条。由于跨条单调，删除至多 $O_\delta(T)$ 条，剩余的左右档号有序对形成至多 $O_\delta(T)$ 个连续类型。此时固定每种类型的首末点 $A,Z$。在该类型内去掉首末两条所占的全部项。各次按条删除共损失 $O_\delta(T)k/(CT)$ 项。取 $C$ 充分大、$k$ 充分大，至此仍有至少 $\delta k/2$ 项。

此后首末点、基边、角窗均不重算。对带内样本分别以 $x-\ell$ 和 $b-x$ 作正坐标，用 1098 推论 3，指数 $1/4$，门槛 $\lceil\delta k/32\rceil$。无足够样本则原族为空。两网合计费用 $O_\delta(R^{5/4})$。对仍未命中的每个 $K$，可再去掉少于 $\delta k/16$ 项，使剩余点在两种坐标中各自只用 $O_\delta(T)$ 个二进档。此处用 $2(\lceil\delta k/32\rceil-1)<\delta k/16$。

<a id="split"></a>

## 3　把每一项分入端段或中段

令 $\lambda=1/1000$。对每个非空剩余类型，写 $a=x_A,z=x_Z,D=z-a$。先看左半部，令 $d=x-a\le D/2$，$L=a-\ell>0$，$w=\min(L,D/2)$。

* 若 $d\le\lambda w$，全部归为一个左端段。它符合 1100 式 (1) 的几何条件，因为 $x_p<\ell$。
* 否则若 $L\ge D/2$，则 $\lambda D/2<d\le D/2$，分成至多 $\lceil1/\lambda\rceil$ 个长不超过 $\lambda D/2$ 的区间。每一区间到两端距离至少为该长度上限。
* 否则 $d>\lambda L$。用**全带共用**的 $x-\ell$ 二进档，每档 $[V,2V)$ 再等分成 $\lceil2/\lambda\rceil$ 份。因
$$
                      d>\frac{\lambda}{1+\lambda}(x-\ell)
                              \ge\lambda V/2 ,
$$
每份内的起点横距跨度不超过 $\lambda V/2$，距两端各至少 $\lambda V/2$。在这部分用每个非空交的最小闭横区间。

右半部同做，使用 $b-x$。中点只放在一侧。后两类称为中段，均满足 [1095 式 (1)](1095_linear_piercing_across_all_widths_for_pairs_away_from_both_ends.md#main) 的几何条件。

**关键计数。** 第三类在所有类型合计仍只有 $O_\delta(T)$ 个非空区段。沿横坐标递增读这些点，类型的序号与公共细档的序号都单调。相邻不同二元组至少推进一个序号。故最多是两种序号个数之和。右侧同理。前两类每个类型只有常数段，故总段数至多 $C_2 T$，$C_2$ 只依赖固定参数。若给每个 $A$ 各自数距它的所有二进档，这个加法界不成立。

<a id="charge"></a>

## 4　分段后计算访问数

同一细条的点可能位于多个区段。保留那些所有剩余项只占一个区段的细条，删去其余。每个区段在该类型的剩余项中连续，因而删去的细条数至多 $C_2 T$。再增大 $C$ 以后仍至少有 $\delta k/4$ 项。上述 $C_2$ 可在选择 $C$ 前按 $\delta$ 固定，与 $s$ 无关。

记一段的点数为 $m$，它所占组数的期望为 $v$。组在单一细条内，所以 $\sum v\le C_0r$。恰如 1089，必有一段满足
$$
                m\ge c_\delta k/T,\qquad
                v\le8C_0 r m/(\delta k).
$$
取同组概率作 $\rho_i$，总和至多 $U$。先在每次实现里用平方和，再取期望，得此段同组点对总权至少 $(m^2/v-m)/2$。正反两种角窗检验合计至多删去 $6hm$ 对，每对权至多一。由 $\eta$ 充分小、$C_1$ 充分大，合格对总权至少
$$
                     c_{\delta,C_0}\frac{k^2}{Tr}.                 \tag{2}
$$
每个这样的点对均在同一细条，两个点都在该段，且所在细条严格介于类型两端。先分段再选期望，未按分组实现选择区段。

最后分别对左端、右端、中段三类凸包统一用 1100、1100 的反射和 1095。用的都是同一份权，每侧预定档号数 $O_\delta(T)$。各自将 (2) 作为门槛。无需按段号、类型或宽度再求和。加上两个横距网即为 (1)。$\square$

<a id="english"></a>

## English proof

Under the hypotheses of 1089, a bounded slab admits the piercing bound (1). Retain the regular points and joint classes of that proof with ratio $17/16$. Freeze the first and last points of each type and remove their strips. Apply 1098 on the two distances to the slab boundaries with exponent $1/4$ and threshold $\lceil\delta k/32\rceil$. After dropping fewer than $\delta k/16$ labels in each remaining hull, only $O_\delta(T)$ occupied bins on each side remain.

In the left half of a type put $D=z-a$, $L=a-\ell$, $d=x-a$. If $d\le\lambda\min(L,D/2)$ use the left-end theorem 1100. Otherwise if $L\ge D/2$ there are constantly many interior pieces. If $L<D/2$ then $d>\lambda(x-\ell)/(1+\lambda)$. A constant subdivision of each common bin of $x-\ell$ therefore gives interior pieces suitable for 1095. Type indices and common bin indices are both monotone. Their occupied pairs number at most the sum of the two counts. Reflect for the other half.

There are $O_\delta(T)$ pieces altogether. Delete strips containing a transition between pieces, so each group contributes to at most one piece. For sufficiently large $C$ a constant fraction of the labels remains. Allocate expected group visits among the pieces. Some piece has $m=\Omega_\delta(k/T)$ points and expected occupancy $O_{\delta,C_0}(rm/k)$. The sum of within-group probabilities over its pairs is at least $(m^2/v-m)/2$. Both window tests together remove weight at most $6hm$. This leaves (2). Apply 1100 at either end and 1095 in the interior. Each is a single application across all widths and types. The result follows.
