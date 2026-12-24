# 1220　截面被支撑切开后，全部测试单形仍由原来的各级局部量支付

2026-12-24 UTC · [两份输入](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#test) · [局部表](1203_using_only_local_active_labels_and_paying_quadratically_for_new_flags_at_merged_seams.md#local) · [直线列](1205_only_the_line_column_can_still_amplify_an_unpaid_proper_flag.md#table) · [单形测试](1219_expected_visits_to_every_contained_test_simplex_with_no_facet_factor.md#main) · [English proof](#english)

<a id="main"></a>

## 1　受限排列的旗标数

用 1203 的旧单形 $P$、真实标号集 $A_P$、当前支撑表 $S_P$。选取充分近且相对一般的下一输入，满足 1159 式 (2)。记 $E^+$ 是母标号 $i$ 的边界面，$J$ 有 $j-1$ 位，$k=d-1-j$。在 $P^\circ$ 内，用 $S_P$ 的所有当前支撑切
$$
                G^+=E^+\cap\bigcap_{h\in J}H_h^+ .
$$
这里 $H_h^+$ 表示下一输入的支撑超平面。以下只取在 $\operatorname{aff}G^+$ 内有相对开部、进入 $P^\circ$ 的片，取闭包后均在其自身维数中作旗标划分。

**引理 1。** 全部片的单形数之和至多
$$
 C_d\sum_{\substack{B\subseteq S_P\setminus(J\cup\{i\})\\|B|\le k}}
  {\bf1}\big\{G(E,J\cup B)\cap P^\circ\ne\varnothing\big\}.       \tag{1}
$$
右端全是当前输入的指示量。常数与支撑表长度无关。

**证明。** 对非空相对开片，闭包是 $k$ 维简单多胞体。用相对一般的测试输入，当前支撑与旧格各面在测试仿射包内的限制，连同 $E^+$ 自身的边界，任一顶点恰紧 $k$ 道约束。这里旧格相对当前支撑一般，下一输入再相对这些有限数据一般。定义 $G^+$ 的各标号的当前支撑由 1159 式 (2) 排除。

取一顶点，以 $B$ 记它紧的当前支撑。其余紧约束来自 $P,E^+$ 的常数张边界，故每个 $B$ 至多对应 $C_d$ 个几何顶点。每个顶点至多有 $2^k$ 种相邻符号，每种至多 $k!$ 条完整旗标以此点起步。该点属于闭 $P$，按 1155 引理 2 的紧性与相对一般论证，必有右端相应的开命中。空 $B$ 和 $k=0$ 亦同。$\square$

<a id="transfer"></a>

## 2　把每只单形交给一只室

给定抽样结果和各窗的激活树。每个旧格内的开符号区至多有一只末轮开室作为归属。这是因为第一批在本格的分界全部已记录，合并只会删掉分界。沿后续路径每一道能把旧格和母窗共同开部切开的墙也已记录。故引理 1 中的每只测试单形都含在某一末室的闭包中。若某次开命中恰在一个分界上，可在相对开截面中微动到未碰墙的位置，仍在同一开输出内。点截面由相对一般排除这种接触。只需计算维数为 $k$ 的片。

假设某一类末室在严格内框中有有限支撑分布，对每个内含测试单形的开到访数期望均不超过 $M$，且规模、候选数在取极限过程中一致有界。则对这类室，(1) 乘 $M$ 是可用的条件期望上界。具体地，先按 1188 取候选、权重、内框、身份及类属的共同极限，再取同一份测试输入。将一只测试单形向其相对内点稍缩，该点可取在所属开室内。缩后紧集在充分靠后的每只对应内框开室中。固定缩量，开命中保持且权重收敛，得到上界 $M$。再令缩量趋于零，原单形上的任意开命中最终在缩后仍保持，故代价不变。开室退化的情形没有满维开输出。此论证没有要求把全部候选的分界组成一张更大的支撑表。

<a id="column"></a>

## 3　直线列省去一个幂

在 1205 的中段 $s^{1/2}<v\le s^{1+\kappa}$，以 1219 的分布替换原来的单一填充，取同一个
$$
              x=s^\zeta\max(1,v/s),\qquad
              \gamma=(a-1)\kappa+e,\quad a=\lfloor d/2\rfloor.
$$
仍令 $(a-1)\zeta+\eta(\kappa+\zeta)<e/2$ 且 $\eta(\kappa+\zeta)<\zeta/2$。于是
$$
          M\le C v x^{a-2+\eta}
                  \le C s^{1+(a-1)\kappa+e/2}.
$$
小段的旗标填充也满足后一个上界。所有直线仍用 1219 中的逐份直线界。

**定理 2。** 在 1205 式 (1) 中，前两行不变。对 $1\le j\le d-3$，末行可换成
$$
 \frac{\mathbb E Y'_j}{s^{d-1}}
 \le s^{-\xi}\sum_{i=j}^{d-3}Y_i+s^{(a-1)\kappa+2e}Y_*
       +(s^{-\kappa+e}+B_s\theta^2)F+B_sU .                    \tag{2}
$$
其中 $\xi>0$ 可调小。

**证明。** 排除 1203 两类失配，仍按 $B_s\theta^2F$ 粗计。其余情形 $J\subseteq A_P$ 且 $S_P\subseteq A_P$。引理 1 右端每个 $i'=j+|B|$ 项按 1205 式 (2) 联合抽样后、乘新权 $p^j$，至多为 $C_ds^{i'+e/2}Y_{i'}$。这与原来只计开室时相同。再乘 $M$，除以 $s^{d-1}$。$i'=d-2$ 时得 (2) 中的第二项，$i'\le d-3$ 时省幂，$i'=d-1$ 时仍为单点项。最大段以及真实交、总数的计算都未改变。$\square$

这把原来的 $a\kappa$ 损失降到 $(a-1)\kappa$。例如在六维是 $3\kappa$ 降至 $2\kappa$。与最大段的 $-\kappa$ 相加仍留正幂，(2) 单独不足以推出手册界。

<a id="english"></a>

## English proof

Trace the recorded supports on the next physical flag inside an old simplex. Each vertex of a closed full-dimensional trace piece has a subset $B$ of tight current supports. The remaining equations come from constantly many boundary facets. For each $B$ there are only constantly many vertices, incident sign pieces per vertex and flags per incident piece. The separating perturbation excludes defining labels. Compactness and transversality give the current open contact in (1).

Each open sign piece belongs to a single final chamber. After fixing the common limiting menus, shrink its test simplices slightly towards relative interior points inside that chamber. They then belong to the approximating chambers. Persistence of open hits first in the limit of the frames and then as the shrinkage vanishes gives the conditional estimate with multiplier $M$.

For medium chambers use Note 1219. The recorded-label calculation of Note 1205 now pays for all root test simplices before applying the expected test multiplier. At index $d-2$ this yields the coefficient in (2), saving a factor of order $s^\kappa$ up to the exponent slack. The size and line bounds are unchanged.
