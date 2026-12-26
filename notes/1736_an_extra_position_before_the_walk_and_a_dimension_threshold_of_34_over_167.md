# 1736　在链前多接一个位置，射影整数像的维数门槛提高到 $34/167$

2026-12-26 UTC · 手册第 2 问 · [交替链](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [两步](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) · [几何计数](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) · [有限核对](../experiments/handbook_20261223/preceding_position_and_displacement.py) · [English proof](#english)

<a id="main"></a>

## 1　任意步数的位移上界

设 $(B,C)$ 是交换群中的有限支撑随机对。取二进熵，
$$
 A=2B-C,\qquad a=H(A),\quad d=H(C-B),\quad u=H(B),\ v=H(C),
 \quad J=H(B,C),\quad M\ge\max(u,v),\quad c=M+d-J .
$$
交替使用 $C\mid B$ 和 $B\mid C$ 两个转移核。记 $h_i^B,h_i^C$ 分别为从两个边际出发走 $i$ 步的位移熵，$e_i^B,e_i^C$ 为位移与终点的互信息。沿用 [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) 的 $e_i\le ic$ 和
$$
                  a-M\le h_{i+1}-h_i+c+2e_i .                      \tag{1}
$$
反向走仍是同一对核，所以每一段长 $i$ 的位移与任一端点的互信息均至多 $ic$。

**定理 1。** 每个 $j\ge1$ 都有
$$
 \begin{split}
            h_j^C&\le M-(a-M)+(5j+6)c/2,\\
          j(a-M)&\le M-d+(j^2+5j/2+2)c .                            \tag{2}
 \end{split}
$$
特别地，四步时第一式的系数为 $13$，直接由 (1) 和 $h_5^C\le M+5c$ 只能给 $14$。第二式在四步时的系数为 $28$。奇数步可一并用 [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main)。

**证明。** 在连续的三个位置 $C_0,B_1,C_2$ 后再走 $j$ 步到 $R$。记
$$
     h=h_j^C,\qquad D=C_2-R,\qquad P=H(B_1,D),\qquad
     Z=C_0-B_1-C_2,\qquad W=C_0-D .
$$
先只在 $B_1,C_2,R$ 上用 1721 式 (3) 的两个次模不等式。这三个位置合计熵 $F\ge J+h-jc$。在包含 $(B_1,D)$ 的一项中保留联合熵 $P$，得
$$
               a+2F\le J+h_{j+1}^B+P+d+H(R).
$$
于是
$$
                    a+2h\le h_{j+1}^B+P+(2j+1)c .                 \tag{3}
$$

现在使用前置位置 $C_0$。由 $-Z=(2B_1-C_2)+(B_1-C_0)$ 及给定 $(B_1,C_2)$ 时第二项熵为 $J-u$，有 $H(Z)+d\ge a+J-u$，即 $H(Z)\ge a-c$。给定 $C_2$ 时 $R$ 与前三项独立，故
$$
           H(Z+R)\ge H(Z,R)-H(R)
                    \ge a-c+h-jc-H(R).                            \tag{4}
$$
另一方面，$(C_0-C_2,R)$ 和 $(C_0,D)$ 各确定 $W$，合起来确定 $(C_0,C_2,R)$。所以
$$
\begin{aligned}
 H(W)&\le h_2^C+H(R)+v+h-H(C_0,C_2,R)\\
     &\le H(R)+(j+2)c ,
\end{aligned}                                                       \tag{5}
$$
最后用 $H(C_0,C_2,R)=v+H(C_0\mid C_2)+H(R\mid C_2)$。

两个列表 $(C_0-B_1,D)$ 和 $(W,B_1)$ 都确定 $Z+R$，合起来确定 $(C_0,B_1,D)$。后者的熵为 $P+J-u$。因此
$$
              H(Z+R)+P+J-u\le d+h+H(W)+u .
$$
代 (4)、(5) 得 $a+P\le3M+(2j+4)c$。与 (3) 相加，用 $h_{j+1}^B\le M+(j+1)c$，得到 (2) 第一式。从 $C$ 出发将 (1) 加到 $j-1$，得到 $h\ge d+(j-1)(a-M)-(j^2-1)c$，即得第二式。$\square$

## 2　两行给定后的共同移位

取整数对，在 [1733](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) 的记号下，给定 $C$ 独立再取一次 $B'$。记 $Y=C-B,X=C-B',A'=2B'-C$，$L=H(Y\mid A,A')$，$U=H(X,Y)$。设 $l\ge d$，改取 $c=M+l-J$。则
$$
           L+2U\ge 6l-M+3(a-M)-29c .                               \tag{6}
$$
确实，(2) 在 $j=4$ 给 $h_4^C\le M-(a-M)+13c$。分别从 $C$ 开始对 $i=3$ 和从 $B$ 开始对 $i=2$ 用 (1)，以 $h_3^B=h_3^C$ 连接，得
$$
        h_2^B-2e_2^B\le h_4^C-2(a-M)+8c\le M-3(a-M)+21c .
$$
1733 式 (3)、(4) 给 $L+2U\ge6l-8c-h_2^B+2e_2^B$，即为 (6)。全部估计可逐个起点使用后平均。

## 3　弱网

**定理 2。** 在 [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#main) 的假设下，有序表要求
$$
                  q^{167/68}\log(2qH)\ge m^{1-o(1)}.                \tag{7}
$$
故对任意固定 $\delta>0$，平面有限支撑概率 $\mu$ 允许质量至多 $R^{-\delta}$ 的例外，其余点若有同一实矩阵表示
$$
 (p,1)=Tz_p/d_p,\quad d_p\ne0,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,
                \quad q\ge2,\quad H\ge1 ,
$$
且 $q^{167/68}\log(2qH)\le R^{1/2-\delta}$，则对全部凸集有大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$-网，$c_\delta>0$。多项式高度时可取 $q\le R^{34/167-\delta}$。指数比 $23/113$ 提高 $1/18871$。

在违反 (7) 的子列上按 1735 第 2、3 节取格心和起点。仍有 $n=m/\lceil\log(32mqH)\rceil\ge q^{167/68}m^\eta$，$K=n/q^2\ge m^\eta$，故所有分离条件不变。设 $w=\log K$，将 (6) 和 [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) 的上界合用，得
$$
\begin{aligned}
 6\log b-2\log q+3w-29(\log b-w-\log t)
       &\le 12\log t-\log b-2w+o(\log m),\\
                      34w+17\log t
       &\le 2\log q+22\log b+o(\log m) .
\end{aligned}
$$
用 $\log t\ge(\log b)/2-o(\log m)$ 和 $b\ll q$ 得 $68w\le31\log q+o(\log m)$，矛盾。由 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 如 1735 得弱网结论。这个门槛仍有射影整数表示条件。$\square$

<a id="english"></a>

# One more position before the walk and a dimension exponent of $34/167$

Let $(B,C)$ be a finite law in an abelian group, with binary entropies
$$
 A=2B-C,\qquad a=H(A),\quad d=H(C-B),\quad u=H(B),\ v=H(C),
 \quad J=H(B,C),\quad M\ge\max(u,v),\quad c=M+d-J .
$$
Alternate the kernels $C\mid B$ and $B\mid C$. Write $h_i^B,h_i^C$ for the entropies of the displacement after $i$ steps starting at the respective marginals and $e_i^B,e_i^C$ for mutual information between displacement and endpoint. From [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english) use $e_i\le ic$ and
$$
                  a-M\le h_{i+1}-h_i+c+2e_i .                      \tag{1}
$$
The reversed walk uses the same kernels, so the displacement on any segment of length $i$ has mutual information at most $ic$ with either endpoint.

**Theorem 1.** For every $j\ge1$,
$$
 \begin{split}
            h_j^C&\le M-(a-M)+(5j+6)c/2,\\
          j(a-M)&\le M-d+(j^2+5j/2+2)c .                            \tag{2}
 \end{split}
$$
At four steps the coefficient in the first inequality is $13$, compared with $14$ from (1) and $h_5^C\le M+5c$. The second has coefficient $28$ at four steps. For odd lengths one may also use [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english).

**Proof.** Start with three consecutive positions $C_0,B_1,C_2$ and walk $j$ further steps to $R$. Put
$$
     h=h_j^C,\qquad D=C_2-R,\qquad P=H(B_1,D),\qquad
     Z=C_0-B_1-C_2,\qquad W=C_0-D .
$$
First use the two submodular inequalities in 1721 (3) on $B_1,C_2,R$ alone, with joint entropy $F\ge J+h-jc$. Keep the joint entropy $P$ for the term involving $(B_1,D)$. This gives $a+2F\le J+h_{j+1}^B+P+d+H(R)$, so
$$
                    a+2h\le h_{j+1}^B+P+(2j+1)c .                 \tag{3}
$$

Now use the extra position $C_0$. Since $-Z=(2B_1-C_2)+(B_1-C_0)$ with the second summand having entropy $J-u$ given $(B_1,C_2)$, we have $H(Z)+d\ge a+J-u$, hence $H(Z)\ge a-c$. Conditional independence given $C_2$ gives
$$
           H(Z+R)\ge H(Z,R)-H(R)
                    \ge a-c+h-jc-H(R).                            \tag{4}
$$
Also $(C_0-C_2,R)$ and $(C_0,D)$ each determine $W$ and together determine $(C_0,C_2,R)$. Thus
$$
\begin{aligned}
 H(W)&\le h_2^C+H(R)+v+h-H(C_0,C_2,R)\\
     &\le H(R)+(j+2)c ,
\end{aligned}                                                       \tag{5}
$$
using $H(C_0,C_2,R)=v+H(C_0\mid C_2)+H(R\mid C_2)$.

The lists $(C_0-B_1,D)$ and $(W,B_1)$ each determine $Z+R$ and together determine $(C_0,B_1,D)$ of entropy $P+J-u$. Hence
$$
              H(Z+R)+P+J-u\le d+h+H(W)+u .
$$
By (4) and (5) we have $a+P\le3M+(2j+4)c$. Add (3) and use $h_{j+1}^B\le M+(j+1)c$ to prove the first inequality of (2). Starting at $C$ and summing (1) through $j-1$ gives $h\ge d+(j-1)(a-M)-(j^2-1)c$, proving the second. $\square$

**Two rows and a common shift.** For integers, as in [1733](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#english), take $B'$ independently given $C$. Write $Y=C-B,X=C-B',A'=2B'-C$, $L=H(Y\mid A,A')$, $U=H(X,Y)$. For $l\ge d$ now take $c=M+l-J$. Then
$$
             L+2U\ge6l-M+3(a-M)-29c .                              \tag{6}
$$
Indeed at $j=4$ we have $h_4^C\le M-(a-M)+13c$. Apply (1) at $i=3$ from $C$ and at $i=2$ from $B$, joined by $h_3^B=h_3^C$. Thus
$$
        h_2^B-2e_2^B\le h_4^C-2(a-M)+8c\le M-3(a-M)+21c .
$$
By (3) and (4) of 1733, $L+2U\ge6l-8c-h_2^B+2e_2^B$, giving (6). The estimates can be averaged over anchors.

**Theorem 2.** In the ordered table of [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#english) the necessary condition improves to
$$
                 q^{167/68}\log(2qH)\ge m^{1-o(1)} .                \tag{7}
$$
Consequently let $\mu$ be a finitely supported planar probability, allowing exceptional mass at most $R^{-\delta}$ for fixed $\delta>0$. Suppose the remaining sites have a common real matrix representation
$$
 (p,1)=Tz_p/d_p,\quad d_p\ne0,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,
                 \quad q\ge2,\quad H\ge1 .
$$
If $q^{167/68}\log(2qH)\le R^{1/2-\delta}$ then all convex sets admit a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$ with $c_\delta>0$. For polynomial height one can use $q\le R^{34/167-\delta}$, a gain of $1/18871$ over $23/113$.

On a subsequence violating (7) use the centers and anchors of 1735. We still have $n=m/\lceil\log(32mqH)\rceil\ge q^{167/68}m^\eta$, $K=n/q^2\ge m^\eta$, so the separation assumptions persist. Write $w=\log K$ and use (6) together with the upper bound of [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#english). This gives
$$
\begin{aligned}
 6\log b-2\log q+3w-29(\log b-w-\log t)
       &\le 12\log t-\log b-2w+o(\log m),\\
                      34w+17\log t
       &\le 2\log q+22\log b+o(\log m) .
\end{aligned}
$$
Using $\log t\ge(\log b)/2-o(\log m)$ and $b\ll q$ gives $68w\le31\log q+o(\log m)$, a contradiction. Apply [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) as in 1735 for the weak net assertion. This still requires the projective integer representation. $\square$
