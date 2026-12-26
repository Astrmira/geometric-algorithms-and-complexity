# 1733　反向两步链给出两行确定后移位熵的下界

2026-12-26 UTC · 手册第 2 问 · [位移估计](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#main) · [几何上界](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) · [有限核对](../experiments/handbook_20261223/opposite_walks_and_intersecting_strips.py) · [English proof](#english)

<a id="main"></a>

取有限支撑的整数对 $(B,C)$，用二进熵。设
$$
     Y=C-B,\quad A=2B-C,\quad
     H(B),H(C)\le M,\qquad H(Y)\le l,\qquad J=H(B,C),\quad c=M+l-J .
$$
给定 $C$，独立再取一次 $B'$，置
$$
     X=C-B',\qquad A'=2B'-C,\qquad U=H(X,Y),\qquad L=H(Y\mid A,A') .
$$
注意 $A'-A=2(Y-X)$。固定 $A,A'$ 后只剩一个共同移位。

**定理。** 有
$$
            \boxed{L+2U\ \ge\ 6l-M+4(H(A)-M)-40c.}                 \tag{1}
$$
若给定另一有限变量 $p$ 后按上述规则取样，所有熵可一致改成条件于 $p$ 的熵。$M,l$ 可以是逐个 $p$ 的上界再取平均。

## 1　从哪一侧开始

记 $a=H(A),u=H(B),v=H(C),d=H(Y)$。用交替链 $B,C,B',\ldots$，记 $h_i^B$ 为走 $i$ 步后末点减起点的熵，$e_i^B$ 为这个位移与末点的互信息。从 $C$ 一侧开始同理定义 $h_i^C,e_i^C$。简写
$$
              h=h_2^B=H(Y-X),\qquad e=e_2^B .
$$
从 $C$ 开始，[1731，第 1 节](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#main) 在 $k=3$ 的中间估计为
$$
       h_3^C-2e_3^C\le M-3(a-M)+25c,\qquad e_3^C\le3c .
$$
三步链反向起点换侧，路径概率保持，位移变号。因此 $h_3^B=h_3^C$。由 [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) 的一步式，
$$
   a-M\le h_3^B-h+c+2e
    \quad\Longrightarrow\quad
                   h-2e\le M-4(a-M)+32c .                          \tag{2}
$$
这里不需要两个两步位移有相同分布。

## 2　保留端点的信息

令 $F=H(B,C,B')=2J-v$，$Z=C-X-Y$。$(B,X)$ 和 $(B',Y)$ 分别确定 $Z$，合起来确定整个三元组。故
$$
              H(Z)+F\le H(B,X)+H(B',Y)\le 2u+2d .
$$
又 $A=Z-(Y-X), A'=Z+(Y-X)$，而 $(A,A',Y)$ 恢复整个三元组，在整数中能从 $2(Y-X)$ 唯一读出 $Y-X$。因此
$$
        L=F-H(A,A')\ge2F-2u-2d-h\ge2l-4c-h .                       \tag{3}
$$
另一方面，$(X,Y)$ 和 $B'$ 合起来也恢复三元组，且位移是移位串的函数。于是
$$
       U=F-u+I((X,Y);B')\ge 2J-v-u+e\ge2l-2c+e.                    \tag{4}
$$
将 (3) 加上两倍 (4) 后用 (2)，即得 (1)。条件版逐个证明再平均即可。$\square$

<a id="english"></a>

# A two-step walk from the other side and uncertainty in a common shift

Take a finitely supported integer pair $(B,C)$ with binary entropies. Put
$$
     Y=C-B,\quad A=2B-C,\quad
     H(B),H(C)\le M,\quad H(Y)\le l,\quad J=H(B,C),\quad c=M+l-J .
$$
Resample $B'$ independently given $C$ and set
$$
     X=C-B',\qquad A'=2B'-C,\qquad U=H(X,Y),\qquad L=H(Y\mid A,A') .
$$
Since $A'-A=2(Y-X)$, fixing $A,A'$ leaves just one common shift.

**Theorem.** One has
$$
                  L+2U\ge6l-M+4(H(A)-M)-40c .                     \tag{1}
$$
This holds throughout with entropies conditional on an extra finite variable $p$ when sampling as above given $p$. The bounds $M,l$ may be averaged over $p$.

**Proof.** Write $a=H(A),u=H(B),v=H(C),d=H(Y)$. For the alternating chain $B,C,B',\ldots$ denote the entropy of the displacement after $i$ steps by $h_i^B$ and its mutual information with the endpoint by $e_i^B$. Use $h_i^C,e_i^C$ for a start on the $C$ side. Put $h=h_2^B=H(Y-X)$ and $e=e_2^B$.

For the start on the $C$ side use the intermediate estimate at $k=3$ of [1731](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#english),
$$
       h_3^C-2e_3^C\le M-3(a-M)+25c,\qquad e_3^C\le3c .
$$
Reversing a three-step path exchanges starting sides, preserves probabilities and negates displacement. Thus $h_3^B=h_3^C$. By the one-step estimate of [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english),
$$
     a-M\le h_3^B-h+c+2e\quad\Longrightarrow\quad
                   h-2e\le M-4(a-M)+32c .                          \tag{2}
$$
No identification of the two two-step displacement laws is needed.

Let $F=H(B,C,B')=2J-v$ and $Z=C-X-Y$. The lists $(B,X)$ and $(B',Y)$ each determine $Z$ and together determine the triple, so
$$
              H(Z)+F\le H(B,X)+H(B',Y)\le2u+2d .
$$
We have $A=Z-(Y-X), A'=Z+(Y-X)$, and $(A,A',Y)$ recovers the triple since $2(Y-X)$ uniquely determines $Y-X$ in the integers. Hence
$$
        L=F-H(A,A')\ge2F-2u-2d-h\ge2l-4c-h .                       \tag{3}
$$
The shifts and $B'$ also recover the triple, and the displacement is a function of the shifts, so
$$
       U=F-u+I((X,Y);B')\ge 2J-v-u+e\ge2l-2c+e.                    \tag{4}
$$
Add (3) to twice (4) and use (2) to prove (1). The conditional version follows by averaging. $\square$
