# 1723　交替链的末两步与射影整数像的 $44/217$ 门槛

2026-12-26 UTC · 手册第 2 问 · [单步不等式](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [分母关联计数](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) · [复算](../experiments/handbook_20261223/two_terminal_steps.py) · [English proof](#english)

<a id="main"></a>

## 1　和差不等式

用二进对数。在任意交换群中取有限支撑的联合律 $(B,C)$，令
$$
\begin{gathered}
 D=C-B,\quad A=2B-C,\qquad a=H(A),\quad d=H(D),\\
 u=H(B)\le m,\quad v=H(C)\le m,\quad d\le l,\quad
 J=H(B,C),\qquad c=m+l-J.
\end{gathered}
$$

**定理 1。** 对每个奇数 $n\ge3$，置 $K_n=n^2+2n+4$，有
$$
                  n(a-m)\le m-l+K_n c.                             \tag{1}
$$
五步时系数从 [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) 的 $41$ 降为 $39$。由四个链位置的投影熵线性规划找到下述论证。证明无需优化器，也无须除以群中的整数。

**约定。** 若两组变量都能确定同一变量 $Z$，合起来又确定一组变量 $F$，则 $H(Z)+H(F)$ 不超过两组熵之和。以下称此为次模性。交替使用 $C\mid B$ 和 $B\mid C$ 两个转移核，从任一侧的边缘律出发。每条相邻边按两侧排好序后都有原联合律，反向也用同样的两个核。对任意相距 $k$ 步的两项 $U,V$，
$$
          H(U\mid V)\ge H(U-V)-kc .                                \tag{2}
$$
从 $V$ 反读，已知 $V$ 和读过的增量，下一增量的条件熵至少 $J-m$，边缘熵为 $d$。所以增量串与 $V$ 的互信息至多 $kc$。取和即得 (2)。

令 $j=n-1$。从 $B$ 出发，在位置 $0,1,j+1,j+2,j+3$ 分别记下
$$
                             B,C,R,S,T .
$$
后面三项依次与 $C,B,C$ 同分布。令
$$
             Y=C-R,\quad X=B-R,\quad h=H(Y),\quad q_0=H(X),
             \qquad P=H(S,X).
$$
我们先证
$$
       a+h\le P+(2j+2)c,\qquad a+P\le3m+(2j+6)c.                   \tag{3}
$$

## 2　第一端的下界

写 $F=H(B,C,R)=J+H(R\mid C)\ge J+h-jc$，令 $Z=B-C+R$。两次次模性给出
$$
 \begin{aligned}
    a+F&\le J+H(Z)+q_0,\\
    H(Z)+F&\le d+v+H(B,Y).
 \end{aligned}                                                      \tag{4}
$$
第一行用 $(B,C)$ 和 $(Z,X)$，因 $A=Z+X$。第二行用 $(B-C,R)$ 和 $(B,Y)$，因 $Z=B-Y$。

从 $S$ 反读至 $B$，整段长度为偶数，故 $H(B,Y)=H(S,-Y)=H(S,Y)$。给定 $C,R,S$ 后 $X$ 的条件熵为 $J-v$，所以
$$
 \begin{aligned}
  H(B,Y)+J-v&\le H(S,Y,X)\\
             &\le P+H(Y\mid X)\le P+h+d-q_0 .
 \end{aligned}                                                      \tag{5}
$$
最后用了 $X-Y=B-C$。由 (4)(5) 得 $a+2F\le P+h+2d+2v$，再用 $v+d-J\le c$ 即得 (3) 的第一式。

## 3　另一端的上界

置 $W=X+T,\ V=R+S-T$。用 $(X,T)$ 和 $(B,R-T)$ 的次模性，
$$
 \begin{aligned}
  H(W)+H(B,R,T)&\le q_0+v+u+H(R-T),\\
  H(B,R,T)&=v+H(B\mid R)+H(T\mid R)\\
           &\ge v+q_0-(j+1)c+H(R-T)-2c .
 \end{aligned}
$$
因此 $H(W)\le u+(j+3)c$。又 $V=(2S-T)+(R-S)$，给定 $S,T$ 后 $R-S$ 的条件熵为 $J-u$，从而
$$
                     H(V)+d\ge a+J-u,\qquad H(V)\ge a-c.
$$
给定 $R$，$B$ 与 $V$ 条件独立。由 $B-V=X-S+T$，
$$
       a-c+q_0-(j+1)c
          \le H(V)+H(B\mid R)\le H(B,V)\le u+H(X-S+T).              \tag{6}
$$
最后 $(X,S-T)$ 和 $(W,S)$ 都确定 $X-S+T$，合起来确定 $(X,S,T)$。该三元组的熵为 $P+J-u$，于是
$$
            H(X-S+T)+P+J-u\le q_0+d+H(W)+u.
$$
代入 (6) 并用 $u+d-J\le c$，得到 $a+P\le3u+(2j+6)c$。这就证明了 (3)。

## 4　闭合与应用

从位置 $1$ 的 $C$ 向前走 $j$ 步，令 $h_i$ 为第 $i$ 步相对 $C$ 的位移熵，故 $h_1=d,\ h_j=h$。由 1721 的单步式
$$
                a-m\le h_{i+1}-h_i+(2i+1)c
$$
可得 $h\ge d+(j-1)(a-m)-(j^2-1)c$。该式允许从任一侧起步，因为两端位移熵在消去辅助变量后以和出现。与 (3) 的和 $2a+h\le3m+(4j+8)c$ 合并，先取 $l=d$，得到 $K_n=j^2+4j+7$。增大 $l$ 时 (1) 右端斜率为 $K_n-1$，故一般情形也成立。$\square$

**推论 2。** 对一族 $(B,D)$ 取值，设 $B$ 和 $B+D$ 分别至多取 $M$ 个值，$D$ 至多取 $L$ 个值，$B-D=x$ 的重数为 $r(x)$。五步式给出
$$
              \left(\sum_x r(x)^{39/44}\right)^{44}
                           \le M^{45}L^{38}.                         \tag{7}
$$
如 1721，先按 $r(x)^{39/44}$ 加权，再在各纤维内均匀抽取。此时左端对数为 $5a+39J$，直接用 (1)。若有 $N$ 个标签，每个标签有 $t$ 对见证，且差确定标签，次可加性给出 $N^{44}t^{39}\le M^{45}L^{38}$。

**定理 3。** 设 $\mu$ 为有限支撑的平面概率，$R_0\ge2$，固定 $\delta>0$。删去至多 $R_0^{-\delta}$ 的质量后，设余下各点满足
$$
       (p,1)=T_0 z_p/d_p,\qquad d_p\ne0,\qquad
       z_p\in[-H,H]^q\cap\mathbb Z^q,\quad q\ge2,\quad H\ge1
$$
且用同一个实矩阵。若
$$
          q^{217/88}\log(2qH)\le R_0^{1/2-\delta},
$$
则对所有凸集有大小为 $O_\delta(R_0^{3/2-c_\delta})$ 的弱 $1/R_0$ 网，其中 $c_\delta>0$。特别地，$H\le R_0^{O(1)}$ 时可取 $q\le R_0^{44/217-\delta}$。此处无最小横距条件。

**证明。** 沿用 1722 第 2、3 节，以 $m_0$ 表示其中的行长参数。若 $q>m_0^{1/2}$ 则所需的必要条件显然。否则对其 $b$ 个分母组，用 (7) 取 $M=O(q^2),\ L=b$，得到
$$
 N^{44}t^{39}\lesssim q^{90}b^{38},\qquad
 N\ge m_0^{1-2\epsilon-o(1)}/(1+V/W),\qquad
 t\ge b^{1/2}m_0^{-\epsilon-o(1)} .
$$
由 $b=O(q)$ 和 $1+V/W\lesssim\log(2qH)$ 得
$$
 m_0^{1-(2+39/44)\epsilon-o(1)}
 \lesssim (1+V/W)q^{90/44}b^{37/88}
 \lesssim q^{217/88}\log(2qH).
$$
让固定的 $\epsilon>0$ 任意小，就得到 $m_0^{1-o(1)}$ 的必要下界。若结论不成立，[1462 的抽取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 避开被删标签后给出 $m_0=R_0^{1/2+o(1)}$ 的反例表，矛盾。$\square$

若所有点都有表示，且可选分离横坐标，其最大与最小正间距比为 $P_0$，则 [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) 还给出显式上界
$$
 f(\mu,R_0)\ll_\xi R_0^{1+\xi}
   +R_0\log^5(2R_0)\,q^{206/83}\lceil\log(32qHP_0)\rceil
 \qquad(\xi>0).
$$
确实在其区间见证中用 $L=O(q), M=O(q^2),t=\lceil q^{40/83}\rceil$，由 $44(2+40/83)+39\cdot40/83=128$ 即得所需计数。一般点集的上界仍见 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

<a id="english"></a>

# The last two steps of an alternating chain and a projective dimension threshold of $44/217$

For a finitely supported pair $(B,C)$ in any abelian group use binary entropies and put
$$
 \begin{gathered}
 D=C-B,\quad A=2B-C,\quad a=H(A),\quad d=H(D),\\
 u=H(B)\le m,\quad v=H(C)\le m,\quad d\le l,\quad
 J=H(B,C),\quad c=m+l-J .
 \end{gathered}
$$

**Theorem 1.** For odd $n\ge3$ and $K_n=n^2+2n+4$,
$$
                       n(a-m)\le m-l+K_n c.                         \tag{1}
$$
At five steps the coefficient in [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english) drops from $41$ to $39$. A linear program on projections of four chain positions suggested the proof. It requires neither numerical optimization nor division in the group.

Whenever each of two lists determines a variable and together they determine a tuple, the sum of the entropies of the variable and the tuple is at most the sum for the two lists. We refer to this as submodularity. Start at either marginal and alternate the kernels $C\mid B$ and $B\mid C$. Each edge, ordered by sides, has the prescribed law. The reverse chain uses the same two kernels. For positions $U,V$ at distance $k$,
$$
                   H(U\mid V)\ge H(U-V)-kc.                         \tag{2}
$$
Indeed walking back from $V$ the next increment has conditional entropy at least $J-m$ given $V$ and all previous increments. Its marginal entropy is $d$. The increment string thus has mutual information at most $kc$ with $V$, and we may take its sum.

Write $j=n-1$. On a chain starting at $B$ take positions $0,1,j+1,j+2,j+3$ and denote them by $B,C,R,S,T$. The last three have the laws of $C,B,C$ respectively. Set
$$
          Y=C-R,\quad X=B-R,\quad h=H(Y),\quad q_0=H(X),
                        \qquad P=H(S,X).
$$
We show
$$
          a+h\le P+(2j+2)c,\qquad a+P\le3m+(2j+6)c.                \tag{3}
$$

**The lower bound for $P$.** Let $F=H(B,C,R)=J+H(R\mid C)\ge J+h-jc$ and $Z=B-C+R$. Apply submodularity twice:
$$
       a+F\le J+H(Z)+q_0,\qquad H(Z)+F\le d+v+H(B,Y).
$$
Use $(B,C)$ and $(Z,X)$ with $A=Z+X$, then $(B-C,R)$ and $(B,Y)$ with $Z=B-Y$. Reversing the even length segment from $B$ to $S$ gives $H(B,Y)=H(S,-Y)=H(S,Y)$. Since $H(X\mid C,R,S)=J-v$,
$$
 H(B,Y)+J-v\le H(S,Y,X)\le P+H(Y\mid X)\le P+h+d-q_0 .
$$
Here $X-Y=B-C$. Adding gives $a+2F\le P+h+2d+2v$. Use $d+v-J\le c$ for the first inequality of (3).

**The upper bound for $P$.** Write $W=X+T$ and $V=R+S-T$. The lists $(X,T)$ and $(B,R-T)$ yield
$$
 \begin{aligned}
  H(W)+H(B,R,T)&\le q_0+v+u+H(R-T),\\
  H(B,R,T)&=v+H(B\mid R)+H(T\mid R)\\
           &\ge v+q_0-(j+1)c+H(R-T)-2c .
 \end{aligned}
$$
Hence $H(W)\le u+(j+3)c$. Since $V=(2S-T)+(R-S)$ and $H(R-S\mid S,T)=J-u$, we have $H(V)+d\ge a+J-u$, so $H(V)\ge a-c$. Conditional independence of $B,V$ given $R$ and the identity $B-V=X-S+T$ give
$$
       a-c+q_0-(j+1)c\le H(V)+H(B\mid R)\le H(B,V)\le u+H(X-S+T).
$$
Both $(X,S-T)$ and $(W,S)$ determine $X-S+T$ and their union determines $(X,S,T)$ of entropy $P+J-u$. Thus
$$
               H(X-S+T)+P+J-u\le q_0+d+H(W)+u.
$$
Substitute and use $u+d-J\le c$ to get $a+P\le3u+(2j+6)c$.

**Conclusion.** Start now from the position $C$ and write $h_i$ for the entropy of the displacement after $i$ steps, so $h_1=d$ and $h_j=h$. The one-step inequality of 1721 is $a-m\le h_{i+1}-h_i+(2i+1)c$ for either starting side, since the two displacement entropies enter symmetrically before subtraction. It gives
$$
                 h\ge d+(j-1)(a-m)-(j^2-1)c .
$$
Combine with $2a+h\le3m+(4j+8)c$ from (3) to obtain (1) with $l=d$ and $K_n=j^2+4j+7$. Increasing $l$ preserves (1) since the right side has slope $K_n-1$. $\square$

**Corollary 2.** For a set of pairs $(B,D)$ with projection sizes at most $M$ for $B,B+D$ and at most $L$ for $D$, let $r(x)$ denote the multiplicity of $B-D=x$. At five steps,
$$
                   \left(\sum_x r(x)^{39/44}\right)^{44}
                              \le M^{45}L^{38}.                       \tag{7}
$$
Give differences weights proportional to $r(x)^{39/44}$ and sample uniformly within a fiber. The log of the left side is $5a+39J$. Apply (1). For $N$ labels with $t$ pairs each and the difference determining the label, subadditivity gives $N^{44}t^{39}\le M^{45}L^{38}$.

**Theorem 3.** Let $\mu$ be a finitely supported planar probability measure and $R_0\ge2$. Fix $\delta>0$. After discarding mass at most $R_0^{-\delta}$, suppose every remaining site has a representation
$$
    (p,1)=T_0z_p/d_p,\qquad d_p\ne0,\qquad
    z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2
$$
with a common real matrix. If $q^{217/88}\log(2qH)\le R_0^{1/2-\delta}$, the measure admits a weak $1/R_0$-net of size $O_\delta(R_0^{3/2-c_\delta})$ for all convex sets with $c_\delta>0$. For $H\le R_0^{O(1)}$ it suffices that $q\le R_0^{44/217-\delta}$. No horizontal span condition is imposed.

Apply [1722, Sections 2–3](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#english) with row parameter $m_0$. For $q>m_0^{1/2}$ the needed lower bound is immediate. Otherwise in (7) take $M=O(q^2)$ and $L=b$ for its $b$ denominator groups. Thus
$$
 N^{44}t^{39}\lesssim q^{90}b^{38},\qquad
 N\ge m_0^{1-2\epsilon-o(1)}/(1+V/W),\qquad
 t\ge b^{1/2}m_0^{-\epsilon-o(1)}.
$$
Since $b=O(q)$ and $1+V/W\lesssim\log(2qH)$,
$$
 m_0^{1-(2+39/44)\epsilon-o(1)}
 \lesssim (1+V/W)q^{90/44}b^{37/88}
 \lesssim q^{217/88}\log(2qH).
$$
Take any sufficiently small fixed $\epsilon>0$. Failure of the power saving gives a contrary table with $m_0=R_0^{1/2+o(1)}$ on labels avoiding the exceptions by [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english). $\square$

If all sites have a representation and a separating abscissa has ratio $P_0$ of largest to smallest positive gap, [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#english) also gives the explicit bound
$$
 f(\mu,R_0)\ll_\xi R_0^{1+\xi}
   +R_0\log^5(2R_0)\,q^{206/83}\lceil\log(32qHP_0)\rceil
 \qquad(\xi>0).
$$
Use $M=O(q^2), L=O(q)$ and $t=\lceil q^{40/83}\rceil$ in its interval argument, since $44(2+40/83)+39\cdot40/83=128$. For unrestricted input see [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
