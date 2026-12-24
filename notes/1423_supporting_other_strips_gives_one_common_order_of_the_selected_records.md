# 1423　让每对记录支撑其他细条，得到所有选权共用的叶序

2026-12-24 UTC · 手册第 2 问 · [权重截断](1406_horizontal_intervals_and_a_cap_on_the_total_weight_starting_at_one_label.md#cap) · [树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [English proof](#english)

<a id="main"></a>

## 1　用同一个四边形计费

沿用 1406 的粗带、基边 $pq$、同组概率 $\rho_i$、保留标号和三角形上限 $h$。每组都在同一细条内。对一个凸包 $K$，保留标号的选择先于随机分组，均在 $K$ 内且高于基线。把组内通过测试加强如下。

一对 $x_u<x_v$ 的保留标号通过，当且仅当其直线不低于 $p,q$ 和**其他所有细条内的全部保留标号**。这一步不要求同条其余标号在直线下方。

**引理。** 一组的 $m$ 个保留标号至多有 $4hm$ 对失败。

固定 $v$，在严格靠左的细条内的所有保留标号和 $p$ 中，取使到 $v$ 的斜率最小者 $w$。若直线 $uv$ 在任何一处左测试失败，则它在 $w$ 处失败，$u$ 在弦 $wv$ 下方、基线上方。因此 $u$ 属于 $\operatorname{conv}\{p,q,w,v\}\subseteq K$。这个集合至多用两个三角形覆盖，给出少于 $2h$ 个 $u$。固定 $u$ 时取从 $u$ 望向严格靠右的细条和 $q$ 的最大斜率。同理有少于 $2h$ 个 $v$。相加即得。

仍取 $D=\delta k/(8C_0r)\ge8$，改用 $h\le D/32$。当 $m\ge D$ 时有至少 $m^2/4$ 对通过。赋权 $D/m$ 再取期望，1406 的总权下界和起点上界完全保留。通过条件对分组实现无关，故即使两对从未在同次分组中出现，其正选权也保证能互相测试其他条的起点。

<a id="order"></a>

## 2　将坐标改为两端的函数值

在 1420 的每个短区间 $I=[l,r]$ 内，改用参数点
$$
                         (L_i(l),-L_i(r)).
$$
每个入选记录在整个 $I$ 上满足 $0\le L_i-b\le1.03H$，因为在起点上界为 $H/0.99$，且斜率偏差乘区间长至多为其百分之一。所以 1420 的格子数常数仍够用。同格的两条线在 $I$ 上相差至多格宽，原来的两个刺点仍有效。

若正选权起点 $i$ 在 $j$ 严格靠左的细条，则 $L_i(x_i)<L_j(x_i)$ 且 $L_i(x_j)>L_j(x_j)$。严格性来自无三点共线。因而 $L_i(l)<L_j(l)$ 且 $-L_i(r)<-L_j(r)$。参数点依细条次序在两坐标上同时增加。

把每个二进正方形的四个孩子按两个二进位的字典序排列。对每对坐标均递增的点，它们首次落在不同孩子时的次序就是坐标次序。若需合并多个根，可直接分别处理。得到以下加强。

**推论。** 在 1420 对平面弱网的应用中，只需处理预先排好孩子次序的树中，正选权记录依叶序读出时细条序号不下降的选择。这个叶序与凸包、基线、分组的随机实现均无关。

1422 的主链构造按批加入各序号，所给选择没有这种单调保证，故其下界没有传给这个加强模型。

<a id="english"></a>

## English proof

In the setting of Note 1406 fix the retained labels in the hull before choosing the random groups, each of which lies within one strip. Require the line of a retained pair $u,v$ in a group, ordered by abscissa, to pass above or through both base endpoints and all retained labels in other strips.

For fixed $v$ minimize the slope to $v$ among the left base endpoint $p$ and all retained labels in strictly earlier strips. If the line fails any left test, it fails at this minimizer $w$. Thus $u$ lies below the chord $wv$ and above the base $pq$, hence in the hull of $p,q,w,v$. Two triangles cover this hull inside the query, so there are fewer than $2h$ choices. For fixed $u$ maximize the slope to the right base endpoint and later strips. This bounds right failures as well. At most $4hm$ pairs fail in a group of $m$ retained labels.

Putting $D=\delta k/(8C_0r)\ge8$ and $h\le D/32$, there remain at least $m^2/4$ good pairs for $m\ge D$. Weight them by $D/m$ and average as before. The weight and start estimates are unchanged. Since the tests are independent of the random grouping, a pair with positive selected weight supports every selected start in another strip even when the two pairs never co-occur in a grouping.

On each short interval $I=[l,r]$ use the parameters $(L_i(l),-L_i(r))$ in the dyadic forest of Note 1420. The selected lines are between $b$ and $b+1.03H$ throughout $I$ by the same height and slope bounds. Lines in a common square differ by at most its side on $I$. Thus the same counts and guards apply. For selected starts in strictly increasing strips, the two supporting lines cross strictly between the starts by general position. Both displayed parameters are therefore strictly increasing. Order the four children of each square lexicographically by their two bits. At the first differing bit pair this respects the coordinate order. Within any root the positive selection is consequently nondecreasing in strip label in the fixed leaf order.

It suffices to solve the marking problem for such increasing selections. The unrestricted lower-bound selections of Note 1422 do not have this guarantee.
