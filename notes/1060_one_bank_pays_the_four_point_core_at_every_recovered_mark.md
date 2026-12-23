# 1060　每个可恢复标记都能负担所在带格的整份四角名单

2026-12-23 UTC · [两个外侧](1056_charging_the_compressed_bands_by_their_two_outer_sides.md#outer) · [指定端的恢复](1057_synchronizing_the_original_sides_by_spatial_marks.md#recovery) · [原单端计费](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md#band) · [标记转移](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) · [English proof](#english)

<a id="main"></a>

## 1　单侧证据

取 1056 的合并带格 $Q$。两张正厚外侧称为岸，另两边厚度为零。令 $K_Q$ 为四个尖端的凸包。用 1058 的权和记号，把非真标签中实际遇 $K_Q$ 或有原边进入 $Q^\circ$ 的记为 $I_Q$。在带格的两岸列有限的记录，每项 $v$ 有指定的岸 $F(v)$。要求如下。

* 大表及以下两种小表的期望长度均为 $O(N)$。
* 保住 $S$ 只降半数 $B$ 时，每项有常数概率在小表中报出所用岸的两个空间尖端，以及沿两条零边朝带内的真实交线、方向。无需报出另一岸。带格可以已经分开。
* 只删半数 $G$ 时，每项有常数概率连同整个 $Q$ 保留。两种小表都要求在固定的大小样本间，成功项向小表项的映射重数有常数界。

**定理 1。** 对绝对常数 $c>0$，有
$$
           \boxed{\displaystyle
                 \mathbb E\sum_{Q}\sum_{v\ {\rm 属于}\ Q}
                                 e^{c\omega(I_Q)}=O(N).}          \tag{1}
$$
常数允许依赖表长系数、成功率和重数界。可给每岸一项，再给该岸上的每个 1057 标点、每个可选端各一项。选择不需要预定整格的记录数上限。

<a id="tree"></a>

## 2　三条线段够用

写 $a,b$ 为本岸尖端，$c,d$ 为另一岸尖端，零边是 $ac,bd$。核心是用连通树
$$
                               ac,\quad ab,\quad bd
$$
判定分离。没有用 $cd$。纯标记的实际原边不进 $Q^\circ$。除至多常数个定义标签外，每个遇到四角凸包的纯标记都在 $Q$ 内给出完整平面截面，严格分离生成点。理由见 1056 第 3 节，四点共面时取相对内部。因此它必遇这三条线段之一。

在只降真的小表中，给定 $R_0,S,B'$ 及表项。从 $a$ 到 $b$ 读相对内部真横穿。若当前项被大表使用，所有非定义横穿均未恢复成真面，否则在 $Q^\circ$ 里略移两异侧点即有矛盾。沿 $ac$ 从 $a$ 朝给定方向读，**不要求知道 $c$**。只在两张定义三角形的实际公共段上读。记录中规定保住两张定义面。第三张大真面不能在 $ac$ 的开部横穿，理由相同。故纯标记在 $ac$ 上的横穿数不超过从 $a$ 开始、遇到第一张补回的真面或原段终点以前的失败数。$bd$ 同理。若交段为框边，则无实际输入。端点接触各另加常数。

对每一次读取，固定位置次序后，$S\setminus B'$ 中每个未定标签独立以 $1/3$ 的概率补回，且每条直段上至多一次。碰到已知真面可提前停。沿 $ab$ 也可使用同一失败上界。偶合的定义支撑可跳过常数个成功，或直接按相对内部横穿列入。三批读取不要求独立。以 Hölder 合并三项，给每个小名字一个统一指数矩的上界，能同时覆盖用到它的所有大项。按成功率和重数求和，即得 (1) 中纯标记数的版本。特别地，没有把一条零边无条件的几何尾乘以它事后收到的标点数。

再只删纯标记，保留 $Q$ 及该项。给定小表的 $Q$ 和不变的 $R$，整份名单固定。按 619 第 2 节的小表二项下尾转移，给原数乘 $p$ 也有逐项指数矩，得 (1)。$\square$

对定理所列的三种记录，第一次恢复时在 1057 引理 2 的证据上保住外端原始条格的四条支撑及零边关联面。新格若成非条格，仍列此岸记录，两个端点上局部的真实方向可从邻边读或按局部入射常数次枚举。第二次恢复时整个带格不变，标记来源可另行保留。若同一可选端由许多标点给出，按端点去重，只取一份来源。联合保持任意固定数目的这些要求也只涉及常数张标签。

<a id="column"></a>

## 3　同一标记的整列和一根横线

令 $J_v$ 为所标位置的完整闭列。对每个可选端 $v$，令 $f_v$ 为该端读到的蓝线，对其余记录取空集。只要求恢复坐标的记录若还要用 $J_v$，就另要求第一次能报出 $J_v$，第二次能恢复该位置；对 1057 所列实际标点和可选端均成立。每岸的默认项可取一个尖端。则
$$
 \mathbb E\sum_{Q,v}\exp\!\left[
       c\left(\omega(I_Q)+\omega(J_v)+\omega(f_v)\right)\right]=O(N).  \tag{2}
$$
整列在第一种小表中保住两端的真支撑，按 $ab$ 的恢复检验读纯标记。在第二种小表中它随 $Q$ 恢复，故可转移。只在端点或整列自身所属的支撑上相遇的例外有常数个。横线用 1058 的真交段间隙检验；每根横线只有两个可选端，同一条记录的两个方向不重复。亦可从小表的指定端沿真实交线向外读，此时不必恢复另一端。合并得 (2)。

这个结论对一项真实起点有用。它并不允许在一根任意的长折线表上，事后从未列入的全部换面点中挑最坏一点。

<a id="english"></a>

## English proof

Use compressed bands with marks admitting two recoveries. Under demotion one only needs the two tips of the marked bank and the two directions of the real zero sides. Under pure deletion keep the whole band and the mark. Both recoveries have constant probability and bounded multiplicity, and the expected table sizes are $O(N)$. These certificates hold for bank records, the marks of Note 1057 and eligible crease ends.

If the known tips are $a,b$ and the unknown tips are $c,d$, use the tree $ac,ab,bd$. Every nondefining pure contact with the core separates two generators and has a complete plane section. Hence it hits this tree. In the demoted table read along $ab$ and along the actual pair segments from $a,b$ in the two specified directions. On an adopted record there can be no restored transverse hit in the open portion used. Stop at the first success. The number of failures has a uniform geometric tail even though the two far endpoints are unknown. Combine the three bounds without independence. Restore the unmarked count by the independent pure-deletion experiment, which preserves the band and its list. This proves (1) per mark, including its multiplicity, rather than multiplying an unconditional gap bound by an adaptive number of marks.

The whole marked fibre is recoverable by keeping both endpoint supports. Its pure contacts use the same transverse test and the second thinning transfers the original count. A selected crossbar uses a real pair interval. This gives (2).
