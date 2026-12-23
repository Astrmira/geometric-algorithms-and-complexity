# 1023　两张完整红图册上，抬升费用对压缩比接近线性

2026-12-23 UTC · [连续中间面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [初始名单](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [单轮传递](1022_a_moment_preserving_contraction_round_with_an_arbitrary_number_of_handles.md#step) · [局部切割](1005_one_less_local_power_after_charging_the_real_common_points_globally.md#local) · [English proof](#english)

<a id="main"></a>

## 1　不要求有界亏格

取 985 的上图册，或翻转的下图册，允许将两者作为不交的抽象曲面一起计数。也可用 1020 中的红子曲面。初始规模 $M$，$H=1+P+\beta+z$，分别计入边界边数、第一 Betti 数和含全部初始严格峰的指定内点数。设
$$
      \Phi(x)=\exp\{C(1+\log\log(4+x))^2\},\qquad x\ge1 .
$$

**定理 1。** 对任意固定或随输入变化的 $K\ge1$，可仅用原角抬升下层，不超过真上界，不增加指定集以外的严格峰，末网大小为
$$
                         O(H+M/K).                                   \tag{1}
$$
按原配额切完全部抬出体并避开 $L$，四面体数的期望至多
$$
                 \boxed{C N K\,\Phi(K)},\qquad N=r^2+mp^3 .           \tag{2}
$$
这里 $m$ 为真实有公共点的输入三元组数。特别地，(2) 对任意 $\delta>0$ 为 $O_\delta(NK^{1+\delta})$。允许指定 $K$ 为 $n,r,m$ 的函数。该式只支付已抬出的正体积，不支付末网到真上界之间的空间。

<a id="iterate"></a>

## 2　每次重新平面化，把比分段开方

给定原网。无三角形时不操作。取 $S=H+M/K$，记第 $j$ 轮开始时规模为 $M_j$，$M_0=M$。当 $M_j/S$ 超过充分大的绝对常数 $C_1$ 时，取
$$
                   k_j=2^{\lfloor\log_2(c_0\sqrt{M_j/S})\rfloor},
$$
$c_0$ 来自 1022。按该篇作一次压缩。每轮的临时标记全部释放，下轮从新网投影、新名单重新选。峰、边界和拓扑不变，故可以反复使用。这里峰不变指峰的允许集合固定。

令 $x_j=M_j/S$。则 $x_{j+1}\le (2/c_0)\sqrt{x_j}$。在 $x_j>C_1$ 时，可令右侧至多 $x_j^{3/4}$。所以总轮数
$$
       J=O(1+\log\log(4+K)),\qquad x_0\le K .
$$
若做了末轮，$M_J\ge M_{J-1}/(2k_{J-1})\ge S$，增大 $C_1$ 即可。因此
$$
                     \prod_{j<J}k_j\le M/M_J\le K
$$
对 $J=0$ 时只取空积 $\le K$。停法给出 (1)。

<a id="moments"></a>

## 3　保留二次和三次两个矩

以 $L_{s,0}$ 表示最初 $1+c_T$ 的 $s$ 次和。对 $s=2,3$，由 1022 逐轮传递，所有抬出体在补切以前满足确定性界
$$
 \sum_\sigma(1+w_\sigma)^s+L_{s,J}
    \ \le\ (1+J)\,L_{s,0}\prod_{j<J}
                 \left[C k_j^{s-1}\log^s(2k_j)\right]
    \ \le\ L_{s,0} K^{s-1}\Phi(K).                                  \tag{3}
$$
可增大 $\Phi$ 中的绝对常数。实际上传递到第 $j$ 轮只用乘积的前缀，所有因子均可取大于一。第二个不等式用的是每个 $k_j\le K$ 和上节的轮数界。末网名单也满足 (3)。

对 $v\ge1$，$\log(1+v)\le\log(1+K)+v/K$。因此由 (3) 得
$$
        \sum_\sigma(1+w_\sigma)^2(1+\log(2+w_\sigma))
             \le C K\Phi(K)(L_{2,0}+L_{3,0})
$$
仍可增大一次绝对常数。用 1005，在所有抬出体合计只另付一次真实三重交的权积和。由 997 的指数矩，$\mathbb E(L_{2,0}+L_{3,0})=O(N)$，真实三重交项期望为 $O(mp^3)$。这给出 (2)。$\square$

<a id="limit"></a>

## 4　剩余体的区别

(3) 是**末网名单**的矩界。名单能控制下次用原角作仿射抬升的费用。若直接在末网三角形上接到真上界，真上界可有折棱，其内部可能高于三角形三角所定的平面。997 的向角追踪此时不保证有合适的角。并且 $P+\beta$ 本就可能与 $N$ 同阶。故即使固定 $K$ 时 (2) 是 $O(N)$，也不能据此断言完成三维分割。高维更未包含在这个论证中。

<a id="english"></a>

## English proof

No genus bound is needed. Let $M$ be the initial number of red triangles, $H$ the boundary, homology and peak budget plus one, and set $S=H+M/K$. While $x_j=M_j/S$ exceeds a large absolute constant, choose $k_j$ to be the largest power of two at most $c_0\sqrt{x_j}$. Apply Note 1022, release all marks, and start again on the smaller mesh with the transferred lists. The surface and allowed peaks are unchanged. Since $x_{j+1}\le(2/c_0)\sqrt{x_j}\le x_j^{3/4}$ while active, there are $O(1+\log\log(4+K))$ rounds. The last size is at least $S$ if any round is taken. Thus $\prod k_j\le K$ and stopping gives (1).

Carry the moments of orders two and three. Both the lifted pieces and the next lists obey the bounds of Note 1022. Multiplying the factors and summing over prefixes gives (3), where the products of the logarithmic factors are absorbed into $\Phi(K)$. With $v=1+w$, apply $\log(1+v)\le\log(1+K)+v/K$ to obtain the local quadratic logarithmic budget. Use Note 1005 across all the lifted volumes, charging actual triples once. The initial moments have expectation $O(N)$ by Note 997, which proves (2). The terminal lists pay for further affine lifts with original corners. They do not by themselves pay for the remaining piecewise affine roof.
