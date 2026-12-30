# 2180　共同短步长表上的实际横截紧阶

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [293](293_four_direction_indices_in_planar_weak_nets.md) · [298](298_sparse_boxes_and_rounding_a_linear_speed.md) · [2177](2177_selecting_one_label_between_two_inner_chord_endpoints.md) · [2178](2178_actual_piercing_for_popular_steps_with_comparable_gaps.md) · [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md) · [有限核验](../experiments/handbook_20261223/inner_chords_and_colors_for_rational_steps.py)

<a id="main"></a>

这是 [298 第三种紧阶](298_sparse_boxes_and_rounding_a_linear_speed.md#main) 中分组法的一个扩展。这里不要求源点放在基数有界的整数盒内，负责挑标号的表和负责计算高度的表也可以不同。

<a id="s1"></a>

## 1　同一张坐标表，逐点任意三次式

仍用 [2177 第一节](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s1) 的平面点、名次弦高条件和横截数 $\tau$。设 $q\ge2,\ R=2N/q$。给标号另配一张实向量表 $Z_p\in\mathbb R^d$。每行上的向量按名次成等差数列，步向量 $v=w/n$，$w\in\mathbb Z^d$，$n\in\mathbb Z_{>0}$，且 $d,n,\|w\|_\infty\le q^a$，$a>0$ 固定。

给全表一个实线性形式 $A$，每个标号各一个实齐次三次式 $D_p$。若
$$
                B_{pE}\asymp\left|\frac{D_p(v)}{A(v)}\right|>0       \tag{1}
$$
的常数一致，则
$$
             \boxed{\quad \tau\ll R\min\{q,d^4\ln(2q)\}.\quad}      \tag{2}
$$
允许有固定多份这样的说明，逐行选用。方向是否常见不影响 (2)。

**证明。** 小的 $q$ 取全表。对所有步向量，$|A(v)|$ 分布在 $O_a(d)$ 个形如 $[D,q^b D]$ 的区间，$b$ 只依赖 $a$。固定 $p$，同理 $|D_p(v)|$ 的非零读数只需 $O_a(d^3)$ 个这样的区间。这里可直接用 [1824 第三节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md)。为明确维数代价，也可每次用最小未覆盖值开一个比为 $M=\lceil q^{b-3a}\rceil$ 的区间，先处理整数输入 $w$。对含 $h\le d+d^3$ 项的实线性读数，若能开出 $2h$ 个区间，则其前 $2h$ 个起点的 $0,\ldots,M-1$ 倍之和全异。用带符号的单项式向量记录给出
$$
                  M^{2h}\le(1+4h M q^{3a})^h,
$$
取 $b$ 充分大即矛盾。恢复分母至多将区间比再乘 $q^{3a}$，把 $b$ 增大一即可。

按 $|A(v)|$ 的区间分行。固定一区间、一个标号，(1) 让 $B_{pE}$ 的二进档数至多 $O_a(d^3\ln(2q))$。这里**先**将同一区间里可能的分母同每一个分子区间相除，所得区间比仍至多 $q^{O_a(1)}$。无须把两者分成二进档再两两配对。用 [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md#s1) 在整个分母区间上同时取标号。由 [2177 式 (4)](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s2) 即得 (2)，其中 $\epsilon$ 可取只依赖弦高常数的固定小量。$\square$

<a id="s2"></a>

## 2　常见方向和紧阶

在 [2178](2178_actual_piercing_for_popular_steps_with_comparable_gaps.md#main) 的完整等差行上，另假设有一张维数 $d\le q^a$ 的 [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md) 步长表和一个固定实线性形式 $A$。要求对行 $E$ 的表内步向量 $v_E$ 和原来的源空间步向量 $v_i$ 有
$$
                       q^{-a}|A(v_E)|\le |(L_p v_i)_x|\le q^a |A(v_E)|                \tag{3}
$$
在所有行内标号上一致成立。则
$$
                    \tau\ll R\min\{q,s^4\ln(2s q)\}.               \tag{4}
$$
这里 $s=1+\ln N/(\delta\ln q)$ 仍由覆盖率给出，不要求 $d=O(s)$。

确实，第二份步长表只用来取余数和挑标号。分子、分母的实数读数直接在原来的源空间计数。若 $s>q$ 则全表已经满足要求。下设 $s\le q$，取 [2178 第二节](2178_actual_piercing_for_popular_steps_with_comparable_gaps.md#s2) 的表示，逐点计分母区间。

按 $|A(v_E)|$ 所在的 $[q^j,q^{j+1})$ 分行。每个标号经过的行只涉及 $O_a(s)$ 个类别，因为 [2178 式 (3)](2178_actual_piercing_for_popular_steps_with_comparable_gaps.md#s2) 的第一项来自 $O(s)$ 个比为 $q^{O(1)}$ 的区间。第二项同理来自 $O(s^3)$ 个这样的区间。故每个标号在每一类的高度表只需 $O_a(s^3\ln(2s q))$ 项。所有类别共用同一张表但可分别用 [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md#s1)，由 [2177 式 (4)](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s2) 得 (4)。

对固定的覆盖率下限、$a$ 和 $q\le R^A$，$A$ 在这里表示一个固定正指数，(4) 给出
$$
                    O\left(R\,\frac{\ln^4(2R)}{\ln^3\ln(4R)}\right). \tag{5}
$$
取 [293](293_four_direction_indices_in_planar_weak_nets.md#directions) 的完整格列，固定覆盖率 $1/2$。为满足 (3) 直接用全体 $11h+1$ 个格坐标，取第一线性投影的横向形式。方向是整数步，分量绝对值至多 $h^2$，$q=2h^4(1+\lfloor\log_2 h\rfloor)$，因而可取 $a=1$。有限多行上线性横速非零，二次扰动充分小时 (3) 成立。该构造的曲率行内比较可取二，见 [1826 第四节](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md)。其半行凸包已经给出与 (5) 相符的下界。给定足够大的预算，按 [293](293_four_direction_indices_in_planar_weak_nets.md) 的参数选取，$2N/q$ 可从下方逼近预算。因此实际横截的最大量级就是 (5)。

[2178](2178_actual_piercing_for_popular_steps_with_comparable_gaps.md) 不用第二张表。这里的锐化用到了 (3) 和全表步长的相容性。仅有逐行的有理表示时，不能直接套用第一节的余数取法。
