# 2490　把局部导数表合起来，只需每端次幂份公式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md) · [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md) · [有限核验](../experiments/handbook_20261223/rescaled_flag_boxes_and_central_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从每个稠密子集取一批

固定一列 [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 的输入。给定任意 $m^{4-o(1)}$ 面旗，固定整数 $j\ge3$，在 [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md#s1) 先取 $\delta=1/j$，再取固定的 $k>j_0+j(j+1)$。合并各盒的保留旗，仍有 $m^{4-o(1)}$ 面。由 [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md#s2) 式 (3)，每端只要 $O(m^{1/j})$ 份整组公式就能同时读到所有指定导数，误差至多 $m^{-j}$。次数只看 $j,j_0$，所读的真实导数模至多 $m^{o(1)}$。让 $j$ 充分慢地趋于无穷，就在该子集中取出一批有 [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 所称双向表示的旗，仍有 $m^{4-o(1)}$ 面。

明确合并的量词。固定任意 $\eta>0$ 和整数 $A\ge1$，在**原图**内找一批旗，要求以下各项成立。

* 导数模、整组公式份数、各式次数均至多 $m^{\eta/3}$，两端精度均为 $m^{-A}$。
* 该批含至少 $m^{4-\eta/3}$ 面旗。

每取到一批就移出，直至再无可取者。批数至多 $m^{\eta/3+o(1)}$。余量至多 $m^{4-c}$，某个固定 $c>0$。否则沿子列余量为 $m^{4-o(1)}$，由上一段仍可取一批，矛盾。将各批公式顺次编号，每端总份数至多 $m^\eta$。最后对 $\eta\downarrow0,A\to\infty$ 作对角选择，余量至多 $o(|E|)$，得到 [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 的全部结论。$\square$

<a id="s2"></a>

## 2　同一导数是否依赖局部公式

若两套双向表示给出的旗值之差为 $m^{-\omega(1)}$，则对同一端求任意固定阶导数，除去 $o(|E|)$ 面旗，差仍为 $m^{-\omega(1)}$。事实上按两份公式的编号对分类，每个顶点只有 $m^{o(1)}$ 类。对差多项式照 [2489](2489_fixed_order_taylor_expansion_in_rescaled_flag_boxes.md#s2) 避根，导数界 (2) 中的二可换成中心模本身。求并即可。

所以，在允许略去 $o(|E|)$ 面旗、误差按 $m^{-\omega(1)}$ 计时，两个方向的微分都定义良好。加法、乘法也定义良好，读数按 $m^{o(1)}$ 控制，必要时统一缩放。普通乘积法则在每个所选的一元多项式上成立，因而传给旗读数。这里不需要任何一份多项式都有小系数。
