# 2302　读法之间的短多项式恒等式可以逐层换成目标恒等式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2301](2301_rational_rank_with_all_surviving_target_directions.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　比较两份形式代入

用 [2301](2301_rational_rank_with_all_surviving_target_directions.md#s1) 的 $A,P_B$。将每条读法 $e$ 看成一个不定元 $X_e$。取 $d$ 次齐次多项式 $f$，系数为整数。代入 $A$ 是指将 $X_e$ 换成 $A_e\cdot Z$，$Z$ 是一组独立不定元。代入 $P_B$ 类似，使用其有理坐标和另一组独立不定元 $W$。

**定理。** 对每个固定 $d\ge1$ 存在 $L=m^{\rho-o(1)}$，使
$$
               \|f\|_1\le e^L,\quad f(AZ)\equiv0
                               \quad\Longrightarrow\quad
                                  f(P_B W)\equiv0.                 \tag{1}
$$
用的是多项式系数的一范数。允许多种次数一起出现时，按次数拆开即可。若 $d=d(m)$ 满足 $d\ln(2b+2)=o(\ln m)$，同一结论仍成立。这里 $b$ 是原公共表长度。下面直接证明相应的张量结论，因而各槽甚至可以使用不同的读法表，只要它们都满足 [2301 式 (2)](2301_rational_rank_with_all_surviving_target_directions.md#s1) 的同一类条件。

<a id="s2"></a>

## 2　先用小商空间的关系，再加大位数

把 [2301](2301_rational_rank_with_all_surviving_target_directions.md#s1) 中 $L_h$ 的一组整行基取自定义它的有限集。取主元小式，在核空间的一组自由变量解上乘这个小式，得到整数列阵 $W_h$，其列为 $L_h^\perp$ 的有理基。记 $G_h$ 为各个 $c_{ei}$ 作用在 $W_h$ 上所得的整数矩阵，即 $P_h$ 的一份整数坐标。若 $M+\ln m=o(h)$，则
$$
                         \|G_h\|_{\max}\le \exp(4(b+1)h).          \tag{2}
$$
这是余子式展开。$h\le h'$ 时，定义关系的阈值 $e^{-J}$ 相同，故 $L_h\subseteq L_{h'}$。于是有同一个有理线性映射将所有 $G_h$ 的行送到相应的 $P_{h'}$ 行。这个映射的系数长度无需控制，留到最后才用。

令 $C=100(b+1)$，取 $h_j=B/C^{d-j}$，$1\le j\le d$。设整张量 $T$ 按有序 $d$ 元组编址，$\|T\|_1\le \exp(h_1/8)$，并且
$$
       \sum_{e_1,\ldots,e_d} T_{e_1\ldots e_d}
                            A_{e_1}\otimes\cdots\otimes A_{e_d}=0.   \tag{3}
$$
依次将各槽 $A$ 换成 $G_{h_j}$。在第 $j$ 步，固定其余槽的输出坐标，得到关于该槽 $A$ 的整关系，系数行的对数一范数至多
$$
           h_1/8 + d M + 4(b+1)\sum_{l<j} h_l
                              \le h_j/2 .
$$
最后一步用几何级数和 $dM=o(h_1)$。由 [2301 式 (2)](2301_rational_rank_with_all_surviving_target_directions.md#s1)，这根关系在 $G_{h_j}$ 上仍成立。因此可换完全部槽。再把各槽线性送到 $P_B$，得到 (3) 对所有 $A$ 同时换成 $P_B$ 也成立。若一开始每槽都用 $G_B$ 的整数坐标，第二步的关系可能已超过预算。

把多项式的每个单项式按某一顺序写成张量，随后对 $d!$ 个排列求和。其一范数至多为 $d!\|f\|_1$。对称张量和齐次多项式在有理数域上对应，同次单项式的系数为对应张量项之和。故从 $f(AZ)\equiv0$ 得到 (3)。换完再除以 $d!$ 就有 (1)，可取 $L=h_1/16$。伸长到所述 $d(m)$ 时，仍有 $h_1=m^{\rho-o(1)}$，且 $\ln(d!)=o(h_1)$。

<a id="s3"></a>

## 3　整数目标允许正幂次数

若目标系数本身为整数且绝对值至多 $e^M$，直接令 $P$ 为这些系数的矩阵。公共表只须一，短近零整系数只能是零。此时 (1) 可取
$$
           L=B/8,\qquad d M+\ln(d!)\le B/4 .
$$
证明在各槽直接用 $P$，替换一次增加的系数位数至多 $M$，无需改商。例如 [2294](2294_any_two_positions_recover_two_independent_letters.md#s1) 的有理横坐标情形在每个位置清分母，符合此条件。若 $M=m^{o(1)}$，对任意固定 $0<\epsilon<\rho$ 可取 $d=\lfloor m^{\rho-\epsilon}\rfloor$。

(1) 是对形式多项式的结论。它不要求真实的纵坐标没有短多项式关系，也不把一次相位同步直接乘起来。形式代入后若只在某一个实点为零，不能作为 (1) 的前提。
