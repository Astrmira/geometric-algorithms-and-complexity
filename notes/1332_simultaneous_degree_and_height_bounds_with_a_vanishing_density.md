# 1332　允许密度下降时同时控制公共域次数与标架高度

2026-12-24 UTC · 手册第 2 问 · [固定密度](1331_polylogarithmic_logarithmic_height_in_extremal_real_point_line_arrangements.md#recur) · [变动密度下的公共域](1317_one_graph_and_one_field_simultaneously_for_all_real_realizations.md#main) · [小表的正则模型](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#count) · [高度传播](1330_polylogarithmic_height_amplification_from_a_single_orientation_of_cross_ratios.md#spread) · [English proof](#english)

<a id="main"></a>

## 1　一个绝对的密度指数

用 1331 的 $N,J,I,a,m$。记 $L=\log\log(2m),\ T=\lceil L\rceil$。假定两侧单射的实射影实现存在，且 $m$ 充分大，
$$
                    a\ge(\log(2m))^{2500}.
$$

**定理 1。** 存在绝对 $\gamma>0$。若指定关联数至少为 $I T^{-\gamma}$，则可以只按图取一张诱导子表 $G$，保留至少 $N/T,J/T,I/T$ 个点、线和指定关联。在 $G$ 的**每份**实单射实现上有一次共同换图，使点和线全部可在仅依赖 $T$ 的一个数域 $K_T$ 中表示，且
$$
       [K_T:\mathbb Q]\le\exp(\exp(\sqrt T)),\qquad
       \mathcal H(G)\le(\log(2m))^{59000}.                         \tag{1}
$$
这里 $\mathcal H$ 仍按两端度数加权之和除以边数。据此保留至少 $I/(2T)$ 次关联，就可使每个在用顶点的归一化坐标都由次数、系数位数为 $m^{o(1)}$ 的整系数多项式定义，且共用次数 $m^{o(1)}$ 的域。最后这次删选允许依赖实现。

<a id="bounds"></a>

## 2　证明中保留比第二次切分更小的损失

用 1317 在 $\eta=1/2$ 的域列。若定理不成立，便可取 $m\to\infty$、密度下界 $T^{-o(1)}$ 的失败序列。以下一切所需的 $T^{o(1)}$ 因子都沿这条序列使用。

先取 1325 的图，截度倍数 $B=T^{o(1)}$ 可取到足够大，因为截断损失为 $O(I/B^2+I/a)$。在 $xy\ge a^{-1/8}$ 的矩形内最大化 $e/(xy)^{3/5}$。这里 $x,y$ 为母侧比例，$e$ 为边数除以 $I$。目标值上界为 $C(xy)^{1/15}$。故所得 $G$ 的三个比例皆至少为 $T^{-o(1)}$，度数与两母标度只差 $T^{o(1)}$ 倍，满足 1325 式 (1)。取它的任一实现。在 $G$ 自身的母数上用 1317，得至少 $T^{-1/10}$ 倍自身关联尺度的一份公共域子表。它有至少 $T^{-1/10-o(1)}$ 的度数质量。用 1330 引理 2 把域传到全 $G$，其辅助参数取 $(\log(2m))^{2100}$。在以下回传中，总可以用这份表示取四个一般位置点作标架，保持域不变。

对 $G$ 及稍后的小表，按 1331 第 3 节做两方向切分，取
$$
        U=\lceil(\log(2m))^{2400}\rceil .
$$
这里 $m$ 是本层母值。以下单次递推只在本层所有损失为 $T^{o(1)}$、$T$ 至多为本层 $\log(2m)$ 的固定次幂、$a\ge(\log(2m))^{2500}$ 时使用。为防止损失累积，1305 式 (1) 中的冲突常数取**足够大的绝对常数**，因其指数误差项是实际关联数的倍数，此项至多占四分之一。其余损失为本层关联尺度的 $O(1/U)$，可忽略。所选图实际的两度标度写作 $M,b$，分别与 $m,a$ 只差 $T^{o(1)}$ 倍，且 $b\ge U$。

在 $O(M^2b^2/U^4)$ 张小表中丢弃低于平均的一半的表。剩余小表每张两侧至多 $C U^3$，关联数至少 $U^4 T^{-o(1)}$。由 1303，任一侧至少 $U^3 T^{-o(1)}$。因此以小表的实际侧数为母值，新尺度均为 $U T^{o(1)}$，密度至少为 $T^{-o(1)}$。这一步没有付出一次 $\log U$ 倍数。每张小表可再取 1325 的临界图，三个比例仍为 $T^{-o(1)}$。

设各小表已给一份局部标架，使边数至少 $U^4 T^{-o(1)}$ 的子表中，所有点线高度均至多 $W\ge1$。按 1331 第 3 节，每个达标原块保有至少 $U^2 b^2 T^{-o(1)}$ 次关联，舍弃低于所留平均一半的块。使用常数倍 $U^2 b,U b^2$ 的上界，截度选图仍只损失 $T^{o(1)}$ 倍。行交比高度为 $O(W)$。用 1330 定理 1，取 $S=U^{9/10}$，均值至多 $C U^{12}W$。去掉超过四倍上界的顶点，合计还保有至少 $M^2 b^2 T^{-o(1)}$ 次关联。每点所留线束交比高度至多 $C' U^{12}W$。转置后同样处理，得到至少 $T^{-o(1)}$ 度数质量的点线在同一标架中高度至多 $C'' U^{24}W$。用 1330 引理 2，在该层完整临界图上得到
$$
                         \mathcal H\le U^{24+o(1)}W .             \tag{2}
$$
这里 $2400\cdot 9/10=2160>2048$，故 $S$ 满足两次应用的下界。所有输入损失均为 $S^{o(1)}$。所有一行归一块、一点归一块的断言同 1331。若局部标架的域不同，只取四个低高度点重新定标架或直接在原域中计算不变交比即可。绝对高度与选用的扩域无关。

<a id="finish"></a>

## 3　两次递推与终点

首层 $m_0=m,\ U_0=\lceil(\log(2m))^{2400}\rceil$。下一层有 $m_1=U_0 T^{o(1)}$，其 $\log(2m_1)\sim2400L$，两个度标度都足以再用一次第 2 节。于是 $U_1=T^{2400+o(1)}$，终点小表有 $U_1^{3+o(1)}$ 个点和行、至少 $U_1^{4-o(1)}$ 次指定关联。

此时无需再把密度损失压到第三重对数。对每张终点小表使用 1307、1308 的精确版本，取得关联数 $U_1^{4-o(1)}$ 的子表，其归一坐标的绝对对数高度至多 $\exp(U_1^{o(1)})=\exp(T^{o(1)})$，从定义式到高度的转换见 1331 第 4 节。由于 $U_1=T^{2400+o(1)}$，最终保留比例至少为 $T^{-o(1)}$，足够回传。各层估计均一致，若有例外可逐项选出一列例外块。中间层由均值转到逐顶点时再按四倍均值截断。故 (2) 给
$$
       \mathcal H(G)\le
         U_0^{24+o(1)} U_1^{24+o(1)} \exp(T^{o(1)})
                   \le(\log(2m))^{57600+o(1)} .
$$
这已推出 (1) 和所需保留量，排除失败序列。最后用 1331 第 5 节的系数估计，并注意 $\exp(\sqrt T)=o(\log m)$，即得定理的删选部分。$\square$

同一论证仅做一次递推，则在密度至少 $(\log(2m))^{-o(1)}$ 时能得到 $\mathcal H\le\exp((\log(2m))^{o(1)})$。此时用 1317 的参数 $\lceil\log(2m)\rceil$ 保证域存在，未必能同时给出 $m^{o(1)}$ 的域次数。仅知绝对高度不能控制单个实嵌入上一个非零行列式到底有多小。

<a id="english"></a>

## English proof

With $I=(NJ)^{2/3}$, $a,m$ the smaller and larger degree scales, assume $a\ge(\log(2m))^{2500}$. Write $T=\lceil\log\log(2m)\rceil$. For an absolute $\gamma>0$, density at least $T^{-\gamma}$ suffices for a graph-selected induced subtable retaining fractions at least $1/T$ of both sides and the incidence scale, with (1) in every real realization. The field depends only on $T$.

Use the fields in 1317 with $\eta=1/2$. Failure would give a sequence with density at least $T^{-o(1)}$. Trim degrees at $T^{o(1)}$ times the scales and select the rectangle of 1325. The objective is bounded above by $C(xy)^{1/15}$, so all three retained fractions are at least $T^{-o(1)}$. In an arbitrary realization apply 1317 on this graph, then propagate from degree mass at least $T^{-1/10-o(1)}$ using 1330 with auxiliary scale $(\log(2m))^{2100}$. Thus a representation over $K_T$ exists. Subtable cross-ratios are intrinsic and absolute heights do not change on field extension.

Repeat Section 3 of 1331 with $U=\lceil(\log(2m))^{2400}\rceil$ and $S=U^{9/10}$. Use a large absolute conflict constant in 1305, since its exponential error is relative to the actual edge count. The remaining loss is $O(1/U)$ of the incidence scale. Retaining tables above half the average gives both sizes between $U^3 T^{-o(1)}$ and $C U^3$ and counts at least $U^4 T^{-o(1)}$. All critical selections lose factors at most $T^{o(1)}$. If one subtable of each retains at least $U^4 T^{-o(1)}$ edges below height $W$, the row and then pencil steps of 1331 using 1330 cost at most $C U^{12}$ each. Passing from means to individual bounds costs only a constant by discarding the upper tail. Propagation from mass $T^{-o(1)}$ gives (2).

Use this step twice. The second input has scales $U_0 T^{o(1)}$ and logarithm asymptotic to $2400\log\log(2m)$. The final small scale is $U_1=T^{2400+o(1)}$. Apply the exact versions of 1307 and 1308 in each terminal table to obtain $U_1^{4-o(1)}$ edges in height at most $\exp(U_1^{o(1)})$. This retains a fraction at least $T^{-o(1)}$. The two costs in (2) give a mean bounded by $(\log(2m))^{57600+o(1)}$. This contradicts failure. Discarding vertices above four times the bound and applying the coefficient estimate of 1331 proves the bit assertion since $\exp(\sqrt T)=o(\log m)$. $\square$
