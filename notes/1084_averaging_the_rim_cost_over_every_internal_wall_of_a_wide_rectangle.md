# 1084　在宽矩形的每道内部红墙上计一次入边尾费

2026-12-23 UTC · [小表读数](1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md#main) · [未知蓝端](1071_one_interior_crease_tests_both_unknown_blue_ends.md#main) · [恢复](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#tail) · [横穿总量](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#table) · [观察](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [English proof](#english)

<a id="main"></a>

## 1　不要求这些矩形来自一份次序

取 1066 的一端原曲面。令 $\mathcal K$ 是任意事后选择的完整矩形，要求所用原小格两两不交。上下端都可取，各守本端。每只 $K$ 有 $h_K\ge2$ 行、$w_K$ 列，宽度均在 $[W,2W)$，$W\ge2$。取
$$
 x_K=p\#\{i:\partial_{\rm rel} T_i\cap Y_K\ne\varnothing\},\qquad
 X_0=r^2[1+\alpha(\lceil r\rceil+2)] .
$$
$Y_K=[V_K,U]$。在各行内取非真面与真实行图的实际截线。只计两端分别在 $K$ 的两道外红侧而开部横贯该子行的弦，同一标签跨几行就按几行计。$f_K$ 为这些弦的权 $\mu_i$ 之和。

**定理 1。** 对任意固定 $d\ge0$，
$$
 \boxed{\displaystyle
 \mathbb E\sum_{K\in\mathcal K}(h_K+f_K)(1+x_K)^d
       \le C_d X_0\,\frac{(1+\log W)^d}{W}.}                     \tag{1}
$$
可在看完资料后取左边总量最大的表。这里没有 $K$ 高度上限，也没有给出两条外蓝端或在整个矩形上预留无冲突条件。

<a id="names"></a>

## 2　两种内部位置

在 $K$ 的每一条内部红分隔上取以下位置。

* 与每条内部蓝线的接点。每墙 $h_K-1$ 个。
* 每条计入 $f_K$ 的实际弦与本分隔的接点，仍在真上界上。每个带其非真标签权。给定真支撑、非真面和墙主原边，空间位置确定。原边恰为墙主时，非真片只能在自身边界接触竖平面，不能在横贯的开弦内部，故无此例外。

逐样本，每个位置在所有 $K$ 中合计至多用常数次。因为实际点、观察边及所贴的开隙固定，且它在矩形内部，相应原小格不重复。两类都是 884 零绕行横穿。第二类也成立，取 1075 的通道即可。故两类位置的总权期望均为 $O(X_0)$。具体地，第二类用 1075 的 $H$ 无权观察，真面及墙主本就在 $L$。给定 $H$ 用 884，树深取到 $2^k>1+|H|^2$，不再有近点。按 1074 第 2 节用二项尾。下文将同一无权上界用于小表。于是
$$
                \mathbb E\sum_{K}(h_K+f_K)\le C X_0/W.           \tag{2}
$$

<a id="tail"></a>

## 3　从一处横穿读两道外墙

对 $u\ge0$，只选 $x_K\ge u$ 的矩形。先在 1075 的观察表中计被观察到的实际弦，以后恢复权。原表选择可以预先依赖全部原资料，但不看辅助观察。若要取上确界，先在有限个候选中选一个最大者。

保持真面，按 1071 删半数纯标记。辅助观察集取成在**全部**输入标签上以概率 $p$ 独立抽取的 $W'$，这样 $L\cup W'$ 与 1075 的 $H$ 同分布。小表给出 $W'$，不给出删去的纯标记。实际弦的标号若是纯标记则同时保住它。于是小表中候选横穿的标号均可限于 $L_{\rm small}\cup W'$。给定这个并集，初始身份仍逐标签独立，概率至少 $1/4$，故 884 给小表候选总数期望 $O(X_0)$，而非横穿与候选矩形的乘积。

固定一个位置的实现，保住其所在两侧旧列、两道外墙所在旧列及相应的正侧和主人，使用 1066 定理 2。只需常数个纯标记，成功率有统一正下界。第二类位置要指出经过该处的行的一条内部蓝边，任选向内的一边。给定小表实际位置、行支撑和沿墙方向，这条普通蓝线可以读回。沿小表保住的那张常规片在墙上的真仿射边走至相邻换面，原片和上下真支撑都固定。或者直接在给定真面上沿墙走到首次真截痕；行内无真障碍。故每处只有常数种蓝线可用。第一类位置本身已给出蓝线。

以此蓝线为轴向两边微移读取，到任何一侧至多 $2W$ 个旧列。由 1067 第 1 节，每向只需看 $O(W)$ 个小格出入侧。已保住的两道外墙在所给方向的表中。给定候选横穿，至多有 $O(W^2)$ 份外墙对。两外墙及这条蓝线固定后，1071 定理 1 给出**某一只**兼容矩形 $x_K\ge u$ 的条件概率上界 $2e^{-u/8}$。该定理不以大表的具体两端或矩形被选中为条件。$W'$ 与补回试验独立。对每个小表取所有候选的并，再除以同时保留的正概率。在一次大小表实现间，一处被保住的位置至多付常数次，用的是原小格不相交，无需从小表重建整份选择。

每只矩形贡献至少 $c W$ 倍的行数和观察弦数。恢复非真标签权后得到
$$
  \mathbb E\sum_K (h_K+f_K){\bf1}_{x_K\ge u}
               \le C X_0 W e^{-u/8}.                            \tag{3}
$$
在 (2)、(3) 之间取小，于 $u=16\log W+O(1)$ 处分开积尾即得 (1)。$\square$

<a id="english"></a>

## English proof

Take any adaptively chosen family of complete rectangles using disjoint original units, of widths in $[W,2W)$ and height at least two. On each internal separator count the internal true creases and the actual nonreal roof chords spanning both red sides of their respective rows. Both kinds of positions are zero-detour crossings. Counting the second by independent observation, their total expected weight is $O(X_0)$ by Note 884. Every rectangle contributes at least a constant times $W(h_K+f_K)$.

For the tail keep the real set and delete half the pure marks. Generate the extra observations independently on all labels. Retain the original columns at the internal position and at the two outer carriers, their owners and any observed pure definer. This has constant probability. In the small data a position of the second kind recovers a neighbouring true crease by following its regular support in either direction to the next switch. It suffices to use one internal crease. Starting from that crease, Note 1067 gives $O(W)$ possible outer sides in each direction. Apply the two-unknown-end estimate of Note 1071 to each candidate pair. Conditional on the union of the smaller marked list and the independent observations the initial probability is still at least one quarter. Thus the candidate positions have expected number $O(X_0)$. Divide by the retained fraction and the $W$ positions per row or chord. Integrating the smaller of (2) and (3) proves (1). The choice may maximize the original weighted expression before the independent observations.
