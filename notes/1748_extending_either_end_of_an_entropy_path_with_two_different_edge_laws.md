# 1748　位移链允许从任一端延长，且两段可用不同的联合律

2026-12-26 UTC · 手册第 2 问 · [单步](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [前置一项](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main) · [射影维数](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#main) · [有限核验](../experiments/handbook_20261223/mixed_displacement_endpoints.py) · [English proof](#english)

<a id="main"></a>

对交换群中的有限支撑随机对 $(B,C)$ 写
$$
  Y=C-B,\quad A=2B-C,\qquad
  (a,u,v,d,J)=(H(A),H(B),H(C),H(Y),H(B,C)),\qquad
  \alpha=u+d-J,\quad\beta=v+d-J .
$$
取另一个联合律 $(B_*,C)$，只要求第二边缘相同，其余参数加星。给定 $C$ 后独立取 $B$ 和 $B_*$，记 $h_0=H(B-B_*)$。所有熵可同时条件于同一变量，此时边缘相同和独立取样也逐条件解释。

**定理。**
$$
 \boxed{4a+2a_*+2h_0\le
             2u+6v+16\alpha+10\beta+15\alpha_*+9\beta_* .}           \tag{1}
$$
交换两份律还得到另一式。取相同的律、相同的两侧熵时，除以二后右边为 $4u+25\alpha$。

## 1　任意端点的终止式

给一对端点 $(R,X)$ 记
$$
             w=H(R),\quad h=H(R-X),\quad e=I(R-X;X).
$$
若 $X$ 是 $B$ 或 $C$ 的一端，按该联合律从 $X$ 条件独立生成另一端 $X'$。新位移的熵及其与 $X'$ 的互信息记为 $h',e'$。则
$$
         a+h\le h'+w+\alpha+2e,\qquad e'\le e+I(Y;X').              \tag{2}
$$
第一式将 $H(R,B,C)=J+h-e$ 代入 1721 式 (3)。第二式把新位移拆成旧位移及带符号的 $Y$，先给 $Y$。此后 $X'$ 确定 $X$，给定 $X$ 后旧位移与新边条件独立。

当 $X$ 与 $C$ 同律时，不论 $R$ 的边缘及其与 $X$ 的相关性，都有
$$
                     2a+2h\le4w+5\alpha+\beta+5e .                \tag{3}
$$
从 $X=C_2$ 按两个核依次取 $B_1,C_0$，置
$$
   D=C_2-R,\quad P=H(B_1,D),\quad Z=C_0-B_1-C_2,\quad W=C_0-D .
$$
对 $B_1,C_2,R$ 用 1721 式 (3)，将其中 $(B_1,D)$ 保留为联合熵，得
$$
 a+2(J+h-e)\le J+h'+P+d+w.
$$
由 (2)，$h'\le w+e'\le w+e+\alpha$，于是
$$
                   a+2h\le P+2w-u+2\alpha+3e .                    \tag{4}
$$

因 $-Z=(2B_1-C_2)+(B_1-C_0)$，给定 $B_1,C_2$ 时第二项熵为 $J-u$，所以 $H(Z)\ge a-\alpha$。给定 $C_2$ 后 $Z,R$ 条件独立，故
$$
                H(Z+R)\ge a-\alpha+h-e-w.
$$
$(C_0-C_2,R)$ 和 $(C_0,D)$ 各确定 $W$，合起来确定 $(C_0,C_2,R)$。用次模性及其联合熵 $v+H(C_0\mid C_2)+h-e$ 得
$$
        H(W)\le w+e+I(C_0-C_2;C_2)\le w+e+\alpha+\beta .
$$
末步沿相反方向用 (2) 的互信息式。最后 $(C_0-B_1,D)$ 与 $(W,B_1)$ 各确定 $Z+R$，合起来确定熵为 $P+J-u$ 的 $(C_0,B_1,D)$。因此
$$
         H(Z+R)+P+J-u\le d+h+H(W)+u,
          \qquad a+P\le u+2w+3\alpha+\beta+2e .
$$
和 (4) 相加即得 (3)。

## 2　只过一次带星的边

从题设的端点 $R=B,X=B_*$ 开始。初始 $e_0\le\beta+\alpha_*$，因为经过共同第二边缘的两次抽取依次向前使用 (2) 的互信息式。先从 $B_*$ 依带星律取新的第二端 $C_1$。再**交换两端**，此时 $R=C_1,X=B$。从 $B$ 依原律取新的第二端 $C_2$。依次记位移熵为 $h_1,h_2$，在交换后及最后的末端互信息分别记为 $e'_1,e_2$。有
$$
 \begin{aligned}
    a_*+h_0&\le h_1+u+\alpha_*+2e_0,\\
    e'_1&\le e_0+\beta_*+u-v\le\alpha+\alpha_*+\beta_*,\\
    a+h_1&\le h_2+v+\alpha+2e'_1,\qquad e_2\le e'_1+\beta,\\
    2a+2h_2&\le4v+5\alpha+\beta+5e_2 .
 \end{aligned}
$$
第二行用 $I(B-C_1;B)-I(B-C_1;C_1)=u-v=\alpha-\beta$。最后一行用 (3)，它只对末端规定边缘律。将两个单步式各乘二再加终止式，得 (1)。$\square$

<a id="english"></a>

# Extending either end of a displacement path with two different edge laws

Let $(B,C)$ be a finitely supported pair in an abelian group. Set $Y=C-B$, $A=2B-C$,
$$
  (a,u,v,d,J)=(H(A),H(B),H(C),H(Y),H(B,C)),\qquad
                  \alpha=u+d-J,\quad\beta=v+d-J .
$$
Take a second law $(B_*,C)$ with the same second marginal, using stars for its parameters. Draw $B,B_*$ independently given $C$ and put $h_0=H(B-B_*)$. All statements also hold conditional on a common variable, with the assumptions made under that conditioning.

**Theorem.**
$$
 4a+2a_*+2h_0\le 2u+6v+16\alpha+10\beta+15\alpha_*+9\beta_* .
$$

**Proof.** For endpoints $(R,X)$ write $w=H(R)$, $h=H(R-X)$, $e=I(R-X;X)$. If $X$ has one of the marginals, draw the opposite endpoint $X'$ from the conditional law independently of $R$ given $X$. Then
$$
        a+h\le h'+w+\alpha+2e,\qquad e'\le e+I(Y;X').
$$
The first bound substitutes $H(R,B,C)=J+h-e$ into (3) of 1721. For the second, reveal the signed increment before the old displacement. Together with $X'$ the increment determines $X$, after which the old displacement is independent of the new edge.

Whenever $X$ has the $C$ marginal, we claim
$$
                      2a+2h\le4w+5\alpha+\beta+5e .
$$
Starting at $C_2=X$ draw $B_1,C_0$ successively by the two kernels. Write $D=C_2-R$, $P=H(B_1,D)$, $Z=C_0-B_1-C_2$, $W=C_0-D$. Keeping the joint entropy $P$ in (3) of 1721 gives
$$
   a+2(J+h-e)\le J+h'+P+d+w .
$$
Since $h'\le w+e+\alpha$, this implies $a+2h\le P+2w-u+2\alpha+3e$.

From $-Z=(2B_1-C_2)+(B_1-C_0)$ and the conditional entropy $J-u$ of the second term given $B_1,C_2$, we have $H(Z)\ge a-\alpha$. Conditional independence at $C_2$ yields $H(Z+R)\ge a-\alpha+h-e-w$. The lists $(C_0-C_2,R)$ and $(C_0,D)$ each give $W$ and jointly give the triple $(C_0,C_2,R)$ of entropy $v+H(C_0\mid C_2)+h-e$. Thus
$$
 H(W)\le w+e+I(C_0-C_2;C_2)\le w+e+\alpha+\beta
$$
by reversing the two transitions. The lists $(C_0-B_1,D)$ and $(W,B_1)$ each give $Z+R$ and jointly recover $(C_0,B_1,D)$ of entropy $P+J-u$. Hence
$$
 H(Z+R)+P+J-u\le d+h+H(W)+u,
 \qquad a+P\le u+2w+3\alpha+\beta+2e .
$$
Adding proves the claim.

Start with $R=B,X=B_*$ and $e_0\le\beta+\alpha_*$ by the two steps through $C$. Extend from $B_*$ by the starred law to $C_1$, interchange the endpoints, and extend from $B$ by the original law to $C_2$. Write $h_1,h_2$ for the displacement entropies, $e'_1$ for the mutual information after reversal, and $e_2$ for the final one. We get
$$
 \begin{aligned}
    a_*+h_0&\le h_1+u+\alpha_*+2e_0,\\
    e'_1&\le e_0+\beta_*+u-v\le\alpha+\alpha_*+\beta_*,\\
    a+h_1&\le h_2+v+\alpha+2e'_1,\qquad e_2\le e'_1+\beta,\\
    2a+2h_2&\le4v+5\alpha+\beta+5e_2 .
 \end{aligned}
$$
Reversal adds exactly $u-v$ to the terminal mutual information. Sum twice each single step and the final inequality to obtain the theorem. $\square$
