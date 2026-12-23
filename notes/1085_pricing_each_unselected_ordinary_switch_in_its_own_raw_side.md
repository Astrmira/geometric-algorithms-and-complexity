# 1085　每一个未入选的普通换面也有端价，按原始正侧收费

2026-12-23 UTC · [原始格](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md) · [四位读数](1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md#price) · [闭接触](1061_arbitrary_pairs_of_marked_fibres_and_the_projection_of_entering_rims.md#nonband) · [本墙弦](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#chord) · [宽矩形](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许比原端表大的预算

用 1053 的原始墙分割 $\mathcal M$，**不先合并条格**。对原始凸格 $P$ 的一张正厚竖侧 $F$，取本端真实高度在侧面投影相对内部的普通换面 $q$。只取普通截痕开部横穿，两张真面均非墙主。允许两端各自取表。定义 $\ell_F$ 为侧面投影两端的上端点弦，$W_q$ 为该弦至 $q$ 的闭竖段，$\widehat q$ 为所在真交段在第三张真面处分段后含 $q$ 的那段。下端反向。

**定理 1。** 存在按 $(P,F,q)$ 取的非负价 $D_q\ge1$，使
$$
  \mathbb E\sum_q e^{cD_q}\le C X_0,\qquad
  X_0=r^2[1+\alpha(\lceil r\rceil+2)].                           \tag{1}
$$
价格同时支付 $\omega(\widehat q)$、$\omega(\ell_F)$、$\omega(W_q)$ 和非真片的原边在 $F$ 相对内部横穿的权；可另计墙主常数。这里 $\omega$ 只计非真标签。与 1065 相比，(1) 允许逆 Ackermann 因子，换面不必有选线见证。即使 $P$ 后来并入带格，仍在这一张原始正侧上使用。

<a id="recover"></a>

## 2　厚度端点不必在带格里找回

**证明。** 每项对应原边、真面定义对的零绕行横穿。正侧在生成边的初始通道闭包内，若沿同一支撑由数片墙拼成，在 $q$ 处取相邻的任一原始片的闭包。按实际高度和支撑入射只有常数重数。用 884 和 1074 第 2 节，期望表长为 $O(X_0)$。固定 $S$ 降半数 $B$、只删半数 $G$ 或依次做降真删纯时，原始墙只会保持或减少，初始集不变。各小表中给定留下的标号集后，初始概率仍有正的绝对下界，同一表长估计成立。这一步不枚举原始格的所有投影角。

每项另附 $\ell_F$ 两端。按 1054 的联合抽薄，保住 $F$ 的墙主、两张真定义面、侧的两投影端和相应上下端高的局部支撑即可同时找回三点和所属初始原始格。理由是 $P$ 只扩大。保留正侧及在两端限住投影和端高的支撑后，旧竖段仍在而两头不能向外移动。具体地，竖侧端由另一投影支撑限住，或由真上下平面收缩限住，若为接入处则保留接入墙和局部约束。上端点由支撑给出的上界和旧点仍在闭包确定。$q$ 的两条支撑均保留，投影仍在正侧开部。原始墙在保留其主人时不因末批其他片被删而重新出发。以上同样适用于未合并的条格，允许小表中已不再是条格。任意两份这样的要求只有常数个标签，给定两表一次成功恢复的重数由原横穿的局部扇区数控制。此处的名字**带着 $q$**，不同换面即使共用同一对端点也不会被折成一个小名字。

在这一只原始格上对三点使用 1054 的四位读数，按 1061 第 2、3 节的相对横穿论证。三点凸包的实际非真接触除有界个支撑关联外严格分开两生成点。一条非定义原边横穿侧的相对内部则进入 $P^\circ$，其有效竖平面分开弦的两端，或经过端点，后者由一般位置计常数。于是弦、竖段和原边费用有 (1) 的指数矩。没有对跨多个原始格的体取四位读数。

最后，单取保持 $S$ 的降真，在恢复的 $q$ 处沿两条真交射线读到首次补回的真面。按 1065 第 2 节，每向的未补回纯横穿数有一致指数矩。再作固定真面的删纯，真间隔不动，保住本项的局部支撑，用 619 的二项下尾转移。两种小表都按 $O(X_0)$ 计，可得 $\omega(\widehat q)$ 的同一估计。几项相加时减小指数常数即可。$\square$

<a id="average"></a>

## 3　任意宽矩形下图的二次费用

取 1084 的任意事后小格不交表。对每只 $K$ 和每一条内部红分隔 $e$，令 $s,t$ 为其在两条外蓝端上的普通换面。取分隔一侧固定的常规排。它沿本墙的整个行区间在同一张原始正侧上，非条格本来如此，带格则用 1056 第 2 节的外端原始条格。两蓝端的换面都在该正侧的投影开部，见 1057、1066 的长列条件。

应用 1065 第 3 节的追弦论证，
$$
                \omega(V_K)\le x_K+C(D_s+D_t).                 \tag{2}
$$
确实扣除原边和两道实际蓝端的接触后，每张遇下图的片横贯两条红侧，在两蓝端异号。沿本分隔向负端走，必碰到 $W_q$、$\ell_F$ 或先在正侧遇到实际原边。该论证使用的是本分隔上与 $K$ 的真上界紧邻的一侧；没有要求这道蓝线已入选。计入的 $D_s,D_t$ 均按同一原始侧的名字取。

对所有内部分隔求平均。任一端价只在有界个矩形入射中使用。由 (1) 和 1084 式 (1) 得
$$
 \boxed{\displaystyle
   \mathbb E\sum_{K\in\mathcal K}\omega(V_K)^2
       \le C X_0\,\frac{(1+\log W)^2}{W}.}                       \tag{3}
$$
对任意固定次幂用同一证明，把两处平方同时替成该幂即可。这一费用不要求矩形由插入树产生。

<a id="english"></a>

## English proof

List every ordinary true switch in the open projection of a positive side of a raw cell, before merging any bands. Each is a zero-detour crossing, with bounded incidence multiplicity. The large table and each of the three thinned tables have expected length $O(X_0)$ by Note 884. Attach both upper tips of this raw side to the name of the switch. Keeping the wall, its local endpoint supports, incident heights and the two defining faces retains these three points when raw cells expand. A raw strip is treated in its own right even if it was later merged into a band. The small name includes the switch, so different switches using the same tips are counted separately.

Apply the four tests of Note 1054 within this raw cell, with the relative-contact argument of Note 1061. They pay the tip chord, the vertical lift to the switch, and transverse rims at the side. The two one-sided restorations along the actual crease and pure deletion as in Note 1065 pay its true interval. This proves (1).

Every internal red separator of a complete rectangle uses one such side throughout its height. At the exterior blue ends it supplies two of the listed switches. Note 1065 then gives (2) without a selection requirement. Average over all internal separators. Each endpoint price has bounded multiplicity for rectangles disjoint in original units. Apply Note 1084 to the rim term to prove (3).
