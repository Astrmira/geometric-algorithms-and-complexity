# 2277　成对换行后的分段斜率，前两段分别为四分之五和二分之五

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2274](2274_typical_point_counts_for_power_sized_input_batches.md) · [2275](2275_near_linear_dependence_on_the_input_exponent.md) · [2276](2276_pairing_consecutive_transitions_in_a_recovery_tree.md) · [有限核验](../experiments/handbook_20261223/paired_transitions_repeated_flags_and_path_masks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每次另给 $m^u$ 个输入

用 [2274](2274_typical_point_counts_for_power_sized_input_batches.md#s1) 的模型，$0\le u<1$。可以把该文典型整行数的指数 $r$ 以及典型点数指数 $1+r$ 中的 $r$ 改为
$$
       r_2(u)=
       \begin{cases}
          5u/4,&0\le u\le 2/5,\\
          (5u-1)/2,&2/5\le u\le3/5,\\
          1,&3/5\le u<1 .
       \end{cases}                                                 \tag{1}
$$
总覆盖也同时成立。另有一条接近零的估计，当 $0<u\le 2/5$ 时可进一步取
$$
            r\le u+\tfrac52u\,2^{-32/(75u)} .                      \tag{2}
$$

<a id="s2"></a>

## 2　按长度的奇偶计费

在 [2276 式 (1)](2276_pairing_consecutive_transitions_in_a_recovery_tree.md#s1) 的两步算法中，定义
$$
 B_2(x)=\max\left(0,\
     \sup_{h\ge1}\frac{d_h-2z_h/5}{2^h-1},\
     \sup_{h\ge1}\frac{d_h-2(z_h-z_*/3)/5}{4(2^h-1)}
                         \right).                                 \tag{3}
$$
则 (1) 中的指数还可改成 $\max\{x\in[0,1]:x-B_2(x)\le u\}$。按 [2275](2275_near_linear_dependence_on_the_input_exponent.md#s1) 的归纳，非满掩码的 $ak-c$ 仍至多为 $B_2(x)k+2z/5$。满掩码单独有 $ak-c=2$。区别只在连续一段增加的缺额改成 $d_h$，末端非空时其余量仍至多 $z_*/3$，顶端余量为 $z_h$。据此原有的覆盖数证明逐步适用。

置
$$
                  b(x)=\max(x/5,(3x-1)/5).
$$
则 $B_2(x)\le b(x)$。在 $0,1/2,1$ 之间各式分段仿射，只须查这三处。两种奇偶都按实际 $h$ 使用。

* $x=0$ 时 $d_h=0$。
* $x=1/2$ 时 $\ell=1/2,\ z_*=1$，$d_h=\lceil h/2\rceil/2$，奇数时 $z_h=1$、偶数时 $z_h=1/2$。第一个分式在 $h=1,2$ 均为 $1/10$，$h=3$ 为 $3/35$。$h\ge4$ 时只看 $d_h/(2^h-1)$ 即不超过 $1/10$。第二个分式在 $h=1$ 为 $7/120$，$h\ge2$ 用 $d_h/[4(2^h-1)]$ 即可。
* $x=1$ 时 $\ell=2/3,\ z_*=2/3$，$d_h\le2h/3$，奇数时 $z_h=2/3$、偶数时 $z_h=1/3$。第一个分式在 $h=1$ 为 $2/5$，$h=2$ 为 $13/45$。$h\ge3$ 时 $2h/[3(2^h-1)]\le2/5$。第二个分式至多 $h/[6(2^h-1)]$。

对 $x-b(x)$ 反解并在一截断即得 (1)。在 $x=1/2,1$，只指定高度一的一个叶位，再成对复制这份掩码。按 [2273 第 3 节](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s3) 可见新递推的渐近每叶缺额达到上述分段上界在这两个点的值。

<a id="s3"></a>

## 3　小 $u$ 的余项

$x\le1/2$ 时 $d_h\le(h+1)x/2$，$z_h\ge1-x$，故两分式的分子正部都至多
$$
       \tfrac x2\left(h+\tfrac95-\tfrac{8}{15x}\right)_+
                 \qquad(x>0).
$$
记 $a=8/(15x)$。用 $2^h-1\ge2^{h-1}$ 及
$\sup_{t\ge0} t\,2^{-t}=1/(e\ln2)$，得
$$
          B_2(x)\le \frac{2^{9/5}}{e\ln2}\,x\,2^{-a}
                       \le 2x\,2^{-8/(15x)} .
$$
由 (1) 先得 $x\le5u/4$，代回 $x\le u+B_2(x)$ 即得 (2)。
