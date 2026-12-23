# 1108　由未抽中的原边出口找回两道普通换面，不必列出整张墙的所有换面

2026-12-23 UTC · [原始格](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#selection) · [同格四位](1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md#price) · [一个端点](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#chord) · [任意换面](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#recover) · [三类出口](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#exit) · [English proof](#english)

<a id="main"></a>

## 1　以实际位置为索引

取 1066 的表，高度先向上。对所有输入标号 $i$，取三类空间点 $\xi$，每份索引权为 $p$。

1. $T_i$ 的原顶点。
2. $T_i$ 的原边与一张其他实际真面的交点。
3. $T_i$ 的原边与另一标号的标记原边的竖平面横交之点。

标号、原边及相应支撑带入索引。大表只用 $i\notin L$ 的记录。对 1106 的一只 $K$，分别在开层中、在它的真实上沿、在它一张外红侧相对开部用这三种记录。称这样的点为出口。它在行方向落在一个确定的原单位中，第三类取紧邻该侧的单位。对 $i\notin L$ 的位置，一般位置排除了横行分界上的投影。取该单位的两道蓝边，包括可能的原端。沿每一道蓝边有一个普通换面点 $q$ 可供使用。

具体地，在未合并条格的 $\mathcal M$ 中取出口所在的格 $P$，第二类取紧贴真实面下方的一格，第三类取 $K$ 内侧一格。用包含该位置上沿的常规原片，取它的任一正侧 $F$。在两道蓝边上均用这张正侧提供的换面点。若是带格内弦，仍在此取点，不走到带格远端。$F$ 在所用投影直线上沿同一真上沿从 $K$ 一道外蓝端直达另一道。确实非条格在同一排，带格内每条被合并的原始弦连接两道零边，在带格的整个排内跨过所有真折线。把一张常规片在这些弦上切开，各小片仍是四角普通的常规片。

对 $q$ 取 1085 的三点，记所在原始正侧两投影端的真上端点弦为 $\ell_F$，从它到 $q$ 的竖段为 $W_q$，$q$ 所在真交段被第三真面截断后的间隔为 $\widehat q$。仍用 $\omega$ 计非真面的闭接触权。定义
$$
                 D(q,F)=1+\omega(\widehat q)+\omega(W_q).
$$
在这批出口记录上，对同一个 $\xi$ 及各局部侧别、端向，取所有上述可用选择的价格之和 $D_\xi$，可计一项常数。**不按包含该位置的矩形数重复。**

**定理 1。** 有绝对常数 $c>0$ 使
$$
                  \boxed{\displaystyle
       \mathbb E\sum_\xi p\,e^{cD_\xi}=O(r^2).}                 \tag{1}
$$
可在 $D_\xi$ 中再加相应 $\omega(\ell_F)$ 及实际横穿 $F$ 相对内部的非真原边权。1085 的所有普通换面表有 $O(r^2\mathcal A(r))$ 预算，本篇只对由出口看到的角定价。

<a id="recover"></a>

## 2　恢复时仍然使用实际原边

对 1085 的三个删样表分别取同一份索引。第一类全部输入原顶点都列。第二类把全输入原边与小表真面相交。第三类把全输入原边与小表标记原边的竖平面相交。作为查询的 $i$ 不必在样本内，也不必给出它在大表中未标记的信息。每点只查在其空间位置到达的原始格，向上、向下分别取在其投影达到的常规片。允许再按入射复制常数次。三表各自的总期望权至多
$$
                      C p n\,\mathbb E(1+|L|)=O(r^2).          \tag{2}
$$
局部重数有常数界。第一类和第二类投影没有无关墙经过，第三类只到给定墙，且不在其他真实支撑上。也可以在小表枚举时排除查询标号已标的点，保留大表要求的 $i\notin L$ 时不会损失。格的位置是依**空间点**给定，不是沿同一投影数所有高度。

从一份大表入口出发，保住第二类的真面或第三类的墙主，以及该张常规原片的两墙、上界真面和两次相邻换面的真支撑。按 1085 第 2 节再保住 $F$ 的两端支撑。删纯、降真以及先降真再删纯都只需常数个标签，成功率有绝对正下界。确实旧原始格只扩大。两竖墙及两个相邻真面的半空间已经在本片支撑平面上限制出原来的闭四边形，故这张片不变。正侧开部的折点仍在开部。按原位置的局部一侧可读到它。带格中的这一步不需要合并关系保留。每个索引最多给出常数个原始片、正侧及换面，因此同一小索引在一次成功映射中的重数有绝对上界。

<a id="cost"></a>

## 3　只给这些索引用原来的两个检验

三点凸包、弦及竖段的非真命中按 1054、1085 的同格证明支付，另付原边横过正侧的前三位差异。在 1054 中每个名字附上出口索引及局部选择，期望表长按 (2) 除以 $p$ 计，最后同乘 $p$。三点可一起保住，所以不需要估计任意位置对的数量。

在真间隔上用 1065、1085 的单点恢复。固定标记表降真时，从读回的 $q$ 朝每头走到首次补回真面。沿交线不同横穿标号不同，对删样后的纯标记恢复为真面有固定正的条件概率，故实际纯标记数有指数尾。查询的单个标签若也在候选中可直接略去，再补一；检验前不条件于成功。固定真面只删纯时，间隔不变，沿用 619 的二项下尾转移。由同样的单名恢复和 (2)，$\omega(\widehat q)$ 的指数预算也是 $O(r^2)$。各位置至多常数项，缩小指数率即得 (1)。$\square$

<a id="english"></a>

## English proof

Use every input vertex, every actual input edge against the real faces, and every input edge against the vertical carriers of other marked edges. Charge weight $p$ per index. At a used position take the incident raw cell in space, on the specified local side. Its ordinary quadrilateral at the upper end supplies the switches on the two neighbouring blue lines. In a compressed band use the raw strip containing the position. Its internal wall extends across the whole run between the two zero sides.

Each smaller list can enumerate all query labels against the small supports. Its expected total weight is $O(r^2)$. No absence bit of a query is revealed. Keep the defining support of the position, the two walls, the roof plane, both neighbouring planes, and the end supports of the chosen raw side. The old quadrilateral is forced by these half-spaces on its plane. The raw cell only expands. Local multiplicity is bounded and retention has constant probability under each thinning. Apply the three-point and one-sided interval proofs of Note 1085 to these indexed names only, giving (1).
