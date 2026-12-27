# 1783　末端换一种配对，再从另一端返回一次

2026-12-27 UTC · 手册第 2 问 · [两端延长](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main) · [应用](1784_a_dimension_exponent_of_3242_over_15921_for_projective_integer_images.md#main) · [核验](../experiments/handbook_20261223/two_readings_and_a_second_terminal_coupling.py) · [English proof](#english)

<a id="main"></a>

在交换群中取有限支撑的配对 $(B,C)$，记
$$
 Y=C-B,\quad A=2B-C,\qquad
 (a,u,v,d,J)=(H(A),H(B),H(C),H(Y),H(B,C)),
 \quad \alpha=u+d-J,\quad\beta=v+d-J .
$$
另取配对 $(B,C_1)$、$(B_2,C)$，共用同名边缘。相应参数加下标 $1,2$。可同时条件于同一变量，边缘和条件抽取都逐条件解释。

## 1　终止时仍保留一次延长

给端点 $(R,X)$ 记 $w_R=H(R),\ h=H(R-X),\ e=I(R-X;X)$。从 $X=C$ 按原配对条件独立取 $B$，新位移熵为 $h'$。则
$$
          2a+2h\le h'+3w_R+2\alpha+2\alpha_1+\beta_1+4e .          \tag{1}
$$

**证明。** 写 $D=C-R,\ P=H(B,D)$。沿 [1748 第 1 节](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main)，在 [1721 式 (3)](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) 里保留 $P$，用 $H(R,B,C)=J+h-e$ 得
$$
                      a+2h\le h'+P+w_R-u+\alpha+2e .
$$
从 $B$ 用配对 $1$ 条件独立取 $C_1$。置 $Z=C_1-B-C,\ W=C_1-D$。因 $-Z=A+(B-C_1)$，给定 $B,C$ 后第二项熵为 $J_1-u$，有 $H(Z)\ge a-\alpha_1$。给定 $C$ 后 $Z,R$ 独立，故 $H(Z+R)\ge a-\alpha_1+h-e-w_R$。

$(C_1-C,R),(C_1,D)$ 各确定 $W$，合起来恢复 $C_1,C,R$。于是
$$
 H(W)\le w_R+e+I(C_1-C;C_1)\le w_R+e+\alpha+\beta_1.
$$
这里用 $H(C_1,C,R)=H(C_1,C)+h-e$，互信息按 $C,B,C_1$ 的顺序用 1748 式 (2)。最后 $(C_1-B,D),(W,B)$ 共用 $Z+R$，一起恢复熵为 $P+J_1-u$ 的 $(C_1,B,D)$。因此
$$
 H(Z+R)+P+J_1-u\le d_1+h+H(W)+u,\qquad
 a+P\le u+2w_R+2\alpha_1+\alpha+\beta_1+2e.
$$
相加即得 (1)。$\square$

**两个用法。** 由 1748 式 (2)，$h'\le w_R+e+\alpha$。于是
$$
               2a+2h\le4w_R+3\alpha+2\alpha_1+\beta_1+5e.         \tag{2}
$$
若两端边缘都是 $C$ 的律，另可在 (1) 中选配对 $1$ 为原律，保留 $h'$。交换延长后的两个端点，互信息至多 $e+\alpha+v-u$。对交换后的 $(B,R)$ 用原律的 (2)，有
$$
 2a+2h'\le4u+5\alpha+\beta+5(e+\alpha+v-u).
$$
代回得
$$
             4h\le11v-u-6a+18\alpha+3\beta+13e.                    \tag{3}
$$

## 2　两次抽取的位移

给定 $C$ 独立取 $B,B'$，记
$$
     H_*=H(B-B'),\qquad f=I(B-B';B').
$$
给定 $C$ 另按两种核独立取 $B,B_2$。设
$$
 \begin{gathered}
 a=M+w,\quad u,v\le M,\quad J-d\ge M-c,\\
 \alpha_1\le c-r_1,\quad \beta_1\le c+\chi,\quad
 \alpha_2\le c+\chi,\quad\beta_2\le c-r_2,\\
 a_2\ge a-\chi,\qquad H(B-B_2)\ge H_*-\chi .
 \end{gathered}
$$
**定理。** 令 $Z_0=\max(0,r_1-\chi/2)$。则
$$
 \begin{aligned}
 H_*&\le M-3w+12c+\tfrac{13}2 f-Z_0,\\
 4H_*&\le4M-14w+121c+41\chi-21r_2 .                               \tag{4}
 \end{aligned}
$$

从 $(B,B')$ 开始，用原律延长第二端，交换两端，再用原律延长第二端。两次之后的位移熵记为 $h_2$，交换后、最后的互信息分别记为 $e_1,e_2$。参数都取当前末端。由 1748 式 (2)，
$$
 e_1\le f+\beta+u-v=f+\alpha,\quad e_2\le f+\alpha+\beta,\qquad
 H_*\le h_2-2w+4c+4f .
$$
对 $h_2$ 用 (2)，末次可以选原配对或配对 $1$。前者 $2\alpha+\beta\le3c$，后者 $2\alpha_1+\beta_1\le3c-2r_1+\chi$。取小即得第一式。

再从 $(B,B_2)$ 开始，仅第一次延长改用配对 $2$。记初始互信息为 $e_0$，沿用 $e_1,e_2,h_2$ 表示这次的量。则
$$
 \begin{aligned}
 e_0&\le\beta+\alpha_2\le 2c+\chi,\\
 e_1&\le e_0+\beta_2+u-v\le 3c+\chi-r_2,\qquad
 e_2\le4c+\chi-r_2,\\
 H_*&\le h_2-2w+2\chi+\alpha_2+\alpha+2e_0+2e_1
      \le h_2-2w+12c+7\chi-2r_2 .
 \end{aligned}
$$
最后两端都是 $C$ 的律，对 $h_2$ 用 (3)，由 $J-d\ge M-c$ 得 $18\alpha-u\le18c-M$。代入上式即得第二式。$\square$

---

<a id="english"></a>

# A second terminal coupling and a return along the displacement path

For a finitely supported pair $(B,C)$ in an abelian group let
$$
 Y=C-B,\quad A=2B-C,\qquad
 (a,u,v,d,J)=(H(A),H(B),H(C),H(Y),H(B,C)),
 \quad \alpha=u+d-J,\quad\beta=v+d-J .
$$
Use two additional couplings $(B,C_1),(B_2,C)$ with the indicated common marginals. Index their parameters by $1,2$. The argument also works conditionally throughout.

For endpoints $(R,X)$ put $w_R=H(R),\ h=H(R-X),\ e=I(R-X;X)$. Starting at $X=C$, draw $B$ conditionally independently using the original law, and denote the new displacement entropy by $h'$. Then
$$
          2a+2h\le h'+3w_R+2\alpha+2\alpha_1+\beta_1+4e .          \tag{1}
$$
Indeed with $D=C-R,\ P=H(B,D)$, retaining the joint entropy $P$ in [1721, (3)](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english) gives
$$
                    a+2h\le h'+P+w_R-u+\alpha+2e .
$$
Draw $C_1$ from $B$ using coupling $1$, independently given $B$. Write $Z=C_1-B-C,\ W=C_1-D$. Since $-Z=A+(B-C_1)$ and the last term has entropy $J_1-u$ given $B,C$, we have $H(Z)\ge a-\alpha_1$. Conditional independence given $C$ gives $H(Z+R)\ge a-\alpha_1+h-e-w_R$.

The lists $(C_1-C,R),(C_1,D)$ share $W$ and have joint entropy $H(C_1,C)+h-e$. Hence
$$
 H(W)\le w_R+e+I(C_1-C;C_1)\le w_R+e+\alpha+\beta_1
$$
by [1748, (2)](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#english) along $C,B,C_1$. Finally $(C_1-B,D),(W,B)$ share $Z+R$ and have joint entropy $P+J_1-u$. This yields $a+P\le u+2w_R+2\alpha_1+\alpha+\beta_1+2e$, proving (1).

Using $h'\le w_R+e+\alpha$ gives
$$
               2a+2h\le4w_R+3\alpha+2\alpha_1+\beta_1+5e .         \tag{2}
$$
If both endpoints have the law of $C$, take coupling $1$ equal to the original law in (1). Exchange the extended endpoints. Their terminal mutual information is at most $e+\alpha+v-u$. Apply (2) with the original law to $(B,R)$ to obtain $2a+2h'\le4u+5\alpha+\beta+5(e+\alpha+v-u)$. Thus
$$
             4h\le11v-u-6a+18\alpha+3\beta+13e .                   \tag{3}
$$

**Theorem.** Draw $B,B'$ independently given $C$, and put $H_*=H(B-B'),\ f=I(B-B';B')$. Also draw $B,B_2$ independently given $C$ using the two indicated kernels. Suppose
$$
 \begin{gathered}
 a=M+w,\quad u,v\le M,\quad J-d\ge M-c,\\
 \alpha_1\le c-r_1,\quad \beta_1\le c+\chi,\quad
 \alpha_2\le c+\chi,\quad\beta_2\le c-r_2,\\
 a_2\ge a-\chi,\qquad H(B-B_2)\ge H_*-\chi .
 \end{gathered}
$$
With $Z_0=\max(0,r_1-\chi/2)$,
$$
 \begin{aligned}
 H_*&\le M-3w+12c+\tfrac{13}2 f-Z_0,\\
 4H_*&\le4M-14w+121c+41\chi-21r_2 .
 \end{aligned}
$$

**Proof.** From $(B,B')$ extend the second endpoint, interchange endpoints, and extend the second endpoint once more, using the original law. Write $e_1,e_2$ for terminal mutual information after interchange and at the end, and $h_2$ for the last displacement entropy. By 1748, (2),
$$
 e_1\le f+\beta+u-v=f+\alpha,\quad e_2\le f+\alpha+\beta,\qquad
 H_*\le h_2-2w+4c+4f .
$$
Apply (2) to $h_2$, taking the better of $2\alpha+\beta\le3c$ and $2\alpha_1+\beta_1\le3c-2r_1+\chi$. This proves the first bound.

Starting instead at $(B,B_2)$ use coupling $2$ for the first extension only. With the analogous notation and initial mutual information $e_0$,
$$
 \begin{aligned}
 e_0&\le\beta+\alpha_2\le2c+\chi,\quad
 e_1\le e_0+\beta_2+u-v\le3c+\chi-r_2,\quad e_2\le4c+\chi-r_2,\\
 H_*&\le h_2-2w+2\chi+\alpha_2+\alpha+2e_0+2e_1
      \le h_2-2w+12c+7\chi-2r_2 .
 \end{aligned}
$$
Both final marginals are those of $C$. Use (3) with $18\alpha-u\le18c-M$ from $J-d\ge M-c$ to get the second bound. $\square$
