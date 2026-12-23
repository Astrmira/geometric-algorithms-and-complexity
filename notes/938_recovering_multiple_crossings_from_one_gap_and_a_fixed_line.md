# 938　沿固定直线读回一批交点，允许下沿在原端点跳变

2026-12-23 · [单向封口](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#collapse) · [一低一高的单对估计](704_reading_crossings_by_two_descents_or_a_first_closure.md#close) · [三态权重](770_deletion_certificates_for_posts_with_unknown_sources.md#restore) · [English proof](#english)

<a id="main"></a>

## 1　模型

在竖直平面中给定有限个非竖直闭线段。每个标签一段，各有不同的仿射延长线 $g_i$。可加入固定的外框和常驻真段。其余标签独立，真状态记为 $1$。非真状态 $a$ 有权 $0\le\mu_i(a)\le 2$，假设
$$
     \sum_{a\ne1}\Pr_i(a)\,\mu_i(a)\le D\Pr_i(1)                 \tag{1}
$$
对一个固定的 $D$ 成立。常驻真段无权。条件于 770 §3 的小表，$p+{\bf1}_G$ 满足此式，可取 $D=12$。以下固定起点 $x=0$、正向和紧接起点的一张真上支撑。要求没有意外重合、三线共点、过端点的其他线或接触起点的横穿。起步时指定上支撑的强制关联可用单侧极限。大表中被计非真线与起步高度无等号。

在一个正长度的前缀内，$L<U$ 分别连续凸、连续凹，均由真段给出，二者之间没有真段，且 $U$ 按所指定支撑起步。所有此类前缀在公共部分一致，因为起步间隙唯一，正厚的连续间隙不能分叉。以下各最大值均在得到全部状态后取，允许再缩短前缀。某条线在所用前缀上称为完整的，若它在闭间隙内的部分都在相应的实际线段上。不存在合格前缀时取零。

反复使用下列计数。若从一份状态中挑 $k$ 个非真标签改成真，凭新表和 $k$ 可唯一恢复所选标签集，则对所有可选的集合
$$
       \mathbb E\sum_{|J|=k}\prod_{i\in J}\mu_i\le D^k.            \tag{2}
$$
即使原来各非真状态不能解码，也只需对相应概率乘积求和，逐标签用 (1)。因此若某份名单的每个子集都可这样选，名单总权有统一指数矩。确实 $(1+\lambda t)\ge\exp(c t)$ 在 $0\le t\le2$ 上对适当 $c>0$ 成立，取 $\lambda D<1$ 后将 (2) 乘 $\lambda^k$ 求和。若名单由多个前缀产生，先为该份状态固定一份总权最大的名单。

<a id="line"></a>

## 2　给一条不必是真支撑的检验线

固定任意仿射线 $g$，不参与抽样。要求它与实际段的交横截、互异，不在端点上或起点处。对一份合格前缀，计完整的非真段 $j$，要求 $g_j$ 与 $g$ 的交点严格位于前缀开间隙中。取总权最大值 $D_g$。

**定理 1。** 有 $\mathbb E\exp(c D_g)\le C$，常数仅依赖 (1)。不要求检验线在起点低于上沿，不要求预知其第一次入隙位置。

**证明。** 按 $g_j(0)-U(0)$ 和 $g_j(0)-g(0)$ 的两个符号分四类。先取一类的任意非空子集改真。设该类起步在 $U$ 上方。若也在 $g$ 上方，取所选交点中最早者 $x_*$，否则取最晚者。于是对所有所选 $j$，
$$
                  g_j(x_*)\ge g(x_*)>L(x_*).
$$
由 $L$ 凸，在 $[0,x_*]$ 上所选线全高于 $L$。由完整性，新间隙为
$$
             \left(L,\ \min\{U,\min_j g_j\}\right).
$$
它正厚、连续，保持原上支撑起步。在 $x_*$ 检验线横穿新上沿，紧邻这里的上支撑就是选中的一张。指定横穿方向后这是唯一一次，因为检验线减去新上沿为凸函数。在任一可延长前缀上，凸函数严格从正到负、严格从负到正的横穿各至多一次。沿连续凸凹的间隙从起点追踪，读指定方向的第一次横穿即可。$x_*$ 在原前缀内部，严格不等式保证可多走一小段。

若该类在 $U$ 下方，取 $x_*$ 使所选线在该处全不高于检验线，即在 $g$ 下方起步者取最早，高于 $g$ 起步者取最晚。所选线在 $[0,x_*]$ 上全低于 $U$。新下沿为 $\max\{L,\max_j g_j\}$，同理从指定横穿方向读出一张。删除读到的标签再作同一检验，恢复整个子集。按 (2) 以及四类的凸性合并得证。$\square$

这里的 $g$ 也可以来自一个给定非真标签 $i$，只须先固定它的非真状态，其余标签仍独立。此断言不允许对所有 $i$ 直接取无代价的最大值。

<a id="mixed"></a>

## 3　用一次封口恢复整颗星

对非真 $i$ 要求 $g_i(0)<U(0)$。给一份合格前缀，只计满足下列要求的非真 $j$：

* $g_j(0)>U(0)$，且该段在本前缀上完整；
* $i,j$ 两实际段在前缀内部的开间隙中相交。

这里**不要求 $i$ 完整**。以 $d_i$ 记所有合格前缀中此类邻居的最大总权。起步不合格的 $i$ 取零。

**定理 2。** 有常数 $c,C>0$ 使
$$
            \mathbb E\sum_{i\ \rm 非真}
                  \mu_i\big(\exp(c d_i)-1\big)\le C .              \tag{3}
$$

**证明。** 固定一份原表、一个 $i$ 和达到最大值的一份前缀。从其邻居中任选 $k\ge1$ 张，与 $i$ 一起改真。设 $x_*$ 为所选邻居第一次遇 $i$ 的位置。此前各所选高线都高于 $i$，且高于 $L$，因为在自己的交点处高于 $L$。$g_i$ 从起点到 $x_*$ 严格低于 $U$。

先看 $i$ 确实在作用范围内连续提供下界的情形。直到 $x_*$ 以前，新上界为 $\min(U,\min_j g_j)$，下界是 $L$ 与存在的 $i$ 取大。此时正厚连续，第一次封口就在 $x_*$，最后的上、下支撑给出一张所选 $j$ 和 $i$。

若 $i$ 在正横标处才开始，因它在 $x_*$ 有实际点，直到该处不会先结束。开始时若不高于 $L$，上述连续情形仍成立。若高于 $L$，则第一次正厚连续间隙不能再延长的位置是**下沿向上跳变**，在该端点读出 $i$。此前高线给出的上界连续并保持正厚，因而不会掩盖这个事件。若 $i$ 在起点已有实际段并高于原下沿，初始下沿可以改变，指定的初始上沿不变。

两种情形都先辨出 $i$，暂时只取下 $i$。所选 $j$ 均从 $g_i$ 和 $U$ 上方开始，在原间隙内遇 $g_i$。把 $g_i$ 当作定理 1 的固定检验线，按上方起步、最早相遇的方向重复识别，恰读回这 $k$ 个邻居。注意这次读取并不需要知道改真以前的上下界。故
$$
 \mathbb E\sum_{i\ \rm 非真}\mu_i
     \sum_{\substack{J\subseteq\text{所选邻居表}\\ |J|=k}}
                        \prod_{j\in J}\mu_j\le D^{k+1}.
$$
解码不仅给出集合，还给出哪个是中心。乘 $\lambda^k$ 后从 $k=1$ 求和即 (3)。$\square$

<a id="chord"></a>

## 4　高于起止真高度之弦的混合交点

给定合格前缀 $[0,t]$，令 $\gamma$ 为 $(0,U(0)),(t,U(t))$ 之间的直弦。允许在其上方另有函数 $V$，满足 $\gamma\le V\le U$，且 $V$ 凹、两端取真值。计相交点严格在 $V,U$ 之间、一低一高的实际对。要求高者完整，且每个参与的低者从相交点往前直到首次遇 $U$ 前实际存在。后一个条件在低者的端点不进入闭层 $[V,U]$ 时自动成立。取这些交点的权积总和对所有允许选择的上确界 $Z$。

**推论 3。** $\mathbb E\exp(c\sqrt Z)\le C$。若另计两者都在起点低于 $U$ 的交点，且两者都有上述往前的实际延续，结论不变。

**证明。** 低者 $i$ 从 $g_i(0)<U(0)$ 开始，在交点高于 $\gamma$，故 $g_i(t)>U(t)$。在相交点以后 $g_i-V$ 为凸，已由负变正，只能保持严格正，直到穿过 $U$。所以在无端点的情形有要求的实际延续。

给出起步后，计一切从下方升过 $U$、升过处为实际段内点且间隙仍正厚的非真标签，合计权 $A$。在允许的前缀中取并。它们可以有不同的升过位置。若某张只在端点处相遇，可按所用一般位置排除。$A$ 有指数矩。确实，对所选子集取最早的升过点。到那里以前所有已加的段都低于 $U$，而且都不会在开始作用后提前结束。若下沿先发生一次向上跳变，识别造成跳变的所选标签。否则首次封口前的下支撑必是所选标签。重复恢复，用 (2) 即可。这个论证沿用 670 的先后重建，只增加了可辨认的真实线段起点。

双低交点的总价至多 $A^2$。设
$B=\sum_{i\ \rm 非真}\mu_i(\exp(c d_i)-1)$。
对升过者的权归一化，由 Jensen 不等式，混合交点价至多
$$
           \frac{A}{c}\log(1+B/A)
           \le C(1+A)(1+\log(1+B)).
$$
$A=0$ 时左端按零读。由 (3)，$\log(1+B)$ 有指数矩。取平方根后用两量之和控制，得到结论。$\square$

**使用限制。** 起点及所读直线在恢复前给定。推论 3 不含两张都在起点偏高的交点。定理 1 可管预先指定的其中一张，但逐份事后挑选检验线仍需另付选择费用。局部结果不自动给出空间中沿许多墙反复出现的交段总数。

<a id="english"></a>

## English proof

Use independent states satisfying (1), with a fixed initial upper support. In a positive continuous gap the two bounding functions are unique until continuity or positive thickness fails. A family of omitted labels whose arbitrary subsets can be decoded after promotion has a uniform exponential moment for its total weight. Multiply by the selected weights and sum over the old nontrue states to obtain (2).

For a fixed test line, group the crossing labels by the signs of their starting differences from the gap top and from the test line. Promote a subset of one group. For labels above the top choose the extreme crossing where every promoted line is at least as high as the test line. Concavity of the difference from the lower boundary keeps all of them above it up to this crossing. The new upper boundary is the minimum and crosses the test line in the prescribed direction exactly once. Read the responsible label, delete it and repeat. For labels below the top use the opposite extreme and the new lower boundary. This proves Theorem 1.

For (3), promote a low label and a nonempty subset of its high neighbors. Until the first chosen crossing the high lines stay above the low line and the original bottom, while the low line stays below the original top. If the low segment starts by interrupting the floor, the first jump identifies it. Otherwise the first closure identifies it as the final lower support. Remove it and use the fixed-line decoding to recover all the high neighbors. This gives the weighted factorial estimate with cost $D^{k+1}$ for $k$ neighbors, hence (3).

Above an endpoint chord, every participating low line must later cross the top. Its actual segment reaches this crossing if it has no endpoint in the closed layer. The total weight of such low labels has an exponential moment by the same jump-or-closure decoding. Two low labels cost at most the square of that weight. For mixed crossings, Jensen's inequality applied to (3) gives the square-root exponential moment of Corollary 3. The result does not count arbitrary pairs of initially high lines. $\square$
