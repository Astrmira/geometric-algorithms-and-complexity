# 2281　按高度保留余量，小指数时的损失精确到常数倍

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2274](2274_typical_point_counts_for_power_sized_input_batches.md) · [2280](2280_using_segments_of_one_two_and_five_steps.md) · [有限核验](../experiments/handbook_20261223/paired_transitions_repeated_flags_and_path_masks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　与逐行读取的距离

在 [2274](2274_typical_point_counts_for_power_sized_input_batches.md#s1) 的模型中，固定 $0<u\le1/10$。该文总覆盖与典型点、行数界中的 $r$ 均可改为
$$
                              u+30u\,2^{-1/u}.                      \tag{1}
$$
逐行读取本身给出的下限为 $u$，见 [2275 第 2 节](2275_near_linear_dependence_on_the_input_exponent.md#s2)。这里并没有证明真实输入需要多出的指数。下面还证明，对 [2280](2280_using_segments_of_one_two_and_five_steps.md#s2) 的指定叶位递推本身，单位叶位的最坏损失确实为这个量级。

<a id="s2"></a>

## 2　不把末端余量一律按三分之一付掉

固定 $0<x\le1/3$。令
$$
     a=\frac{2x+B_2(x)}5,\qquad
     n_0=\frac{2(1-x)}{5a}-2,\qquad
     L(x)=2a\,2^{-n_0},\qquad
     t_n=\min\left(\frac25,\frac{a(n+2)}{1-x}\right) .
$$
这里的 $a$ 只表示每步平均费用。叶位初值取批点时写 $A=3$，批行时 $A=4$。对高度 $n$、指定 $k$ 个叶位的非满子树，按 [2280 式 (1)](2280_using_segments_of_one_two_and_five_steps.md#s2) 可得
$$
                        A k-c\le L(x) k+t_n z .                     \tag{2}
$$
满掩码仍有 $Ak-c=2$。

**证明。** 按高度归纳。无满孩子时，沿 [2273 第 2 节](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s2)，用 $t_{n-1}\le t_n\le2/5$ 即可，因为 $2t_n-2/3\le t_n/3$。若有连续 $h$ 个恰有一个满孩子的结点，末端高度 $j=n-h$，这段新增的缺额为 $D_h$。取尽量多的五步，余下至多四步成对计，因 $x\le1/3$ 有
$$
                   D_h\le ah+4x/5\le a(h+2).
$$
具体说，余数 $0,1,2,3,4$ 各自至多用 $0,x,x,2x,2x$，减去相应步数乘 $a\ge2x/5$ 即可。

末端为空时，除已按叶位支付的费用外共需至多 $a(h+2)\le a(n+2)$。若末端非空，$j\ge2$，且其余量至多 $1/3$。此时所需至多
$$
                a(h+2)+\frac{a(j+2)}{3(1-x)}
                      \le a(n+2).
$$
顶端 $z=z_h\ge 1-x$，故扣掉 $t_n z$ 后至多还需 $a(n-n_0)_+$。新增叶位为 $2^j(2^h-1)\ge2^{n-1}$ 个。由 $w\,2^{-w}\le1$ 对 $w\ge0$ 成立，这些叶位每个所付的 $L(x)$ 已足够。得 (2)。

<a id="s3"></a>

## 3　反解单批预测指数

由 [2277](2277_piecewise_exponents_from_paired_transitions.md#s3)，$B_2(x)/(2x)\le 2^{-8/(15x)}$。又
$$
  \sup_{x>0}\frac{2^{-8/(15x)}}x=\frac{15}{8e\ln2}<1 .
$$
因而 $n_0\ge1/x-4$，而 $a\le 11x/25$，所以
$$
                        L(x)\le15x\,2^{-1/x}.                      \tag{3}
$$
取 $L(0)=0$。和 [2273 式 (2)](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s1) 一样，固定任意小正容差，树高充分大后全部非空掩码都有 $c\ge(A-L(x)-\epsilon)k$，树高可对这里的 $x$ 一致选取。

重作 [2274 第 2 节](2274_typical_point_counts_for_power_sized_input_batches.md#s2) 时，邻级给出的 $x$ 必须满足 $x\le5u/4$。否则第 $i+1$ 级用 $m^{4-x+o(1)}$ 批就能覆盖 $P$ 的固定正比例，已经违反 [2277 式 (1)](2277_piecewise_exponents_from_paired_transitions.md#s1) 的总覆盖界。这里该级每份允许合并固定多批，仍只用 $m^{u+o(1)}$ 个额外输入。故 $x\le1/8$。再用 (2) 的树估计，只有 $x\le u+L(x)$ 才能保留，严格不等式的余量按 [2275 第 1 节](2275_near_linear_dependence_on_the_input_exponent.md#s1) 在闭区间上统一选取。由 (3)，当 $x\ge u$ 时
$$
      \frac1u-\frac1x\le15\frac{x}{u}\frac{2^{-1/x}}x
                \le15\cdot\frac54\cdot\frac8{256}<0.59 .
$$
于是 $x-u\le15\cdot(5/4)\cdot 2^{0.59}\,u\,2^{-1/u}<30u\,2^{-1/u}$，给出 (1)。

<a id="s4"></a>

## 4　只靠这张递推表还剩多少

取 $h=\lceil1/x+1\rceil$，在高度 $h$ 的树上只漏掉一片叶。连续段从空叶开始，$Ak-c=D_h$，$z_h\le1$。由于一步、两步、五步的每步费用都至少为 $2x/5$，有
$$
                    D_h-2z_h/5\ge 2x/5 .
$$
如 [2273 第 3 节](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s3) 反复复制整个掩码。新根的余量为原来的三分之一，$Ak-c-2z/5$ 每次恰好翻倍。故每个指定叶位的极限缺额至少为
$$
                   \frac{2x/5}{2^h-1}\ge \frac{x}{10}\,2^{-1/x}.
$$
与 (2)、(3) 合看，对小 $x$，这张递推表的渐近最坏缺额为 $\Theta(x\,2^{-1/x})$。
