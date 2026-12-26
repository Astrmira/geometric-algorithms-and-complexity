# 1753　四种配对的位移不等式与同一中心的两次调整

2026-12-26 UTC · 手册第 2 问 · [端点延长](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main) · [中心核](1744_resampling_a_displacement_from_the_two_strip_count.md#main) · [维数应用](1754_a_dimension_exponent_of_2332_over_11453_for_projective_integer_images.md#main) · [有限核验](../experiments/handbook_20261223/four_couplings_and_two_center_adjustments.py) · [English proof](#english)

<a id="main"></a>

## 1　只保留两个对角配对的条件熵

取有限支撑的交换群随机变量。给定四种配对律 $(B_i,C_j)$，$i,j\in\{0,1\}$，同名边缘相同。无需四者有共同实现。用二进熵，记
$$
 \begin{gathered}
 u_i=H(B_i),\quad v_j=H(C_j),\quad Y_{ij}=C_j-B_i,\quad
 a_{ij}=H(2B_i-C_j),\quad g_{ij}=H(B_i\mid Y_{ij}),\\
 \alpha_{ij}=u_i-g_{ij},\qquad \beta_{ij}=v_j-g_{ij}.
 \end{gathered}
$$
给定 $C_0$，按两种核独立抽取 $B_1,B_0$，置 $h_0=H(B_1-B_0)$。全部熵也可以条件于同一个起点 $P$，这时边缘与条件抽取都逐起点解释。

**定理 1。** 有
$$
 \boxed{2(a_{00}+a_{11}+a_{01}+h_0)+24g_{00}+7g_{11}
         \ \le\ 20u_0+19v_0+13\alpha_{10}+6\beta_{01}.}             \tag{1}
$$
沿两条非对角边只需知道一侧的互信息。调整后的两项边缘熵 $u_1,v_1$ 不另收费。

**证明。** 初始两端取 $R=B_1,X=B_0$，记 $e_0=I(R-X;X)$。从 $B_1$ 经 $C_0$ 到 $B_0$，由 [1748 式 (2)](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main) 得
$e_0\le\beta_{10}+\alpha_{00}$。从 $B_0$ 按 $00$ 配对独立重抽一个新的第二端，随后交换两端。此时 $R$ 的律为 $C_0$，$X$ 的律为 $B_1$。再从 $B_1$ 按 $11$ 配对取第二端。记交换后和最后的位移熵及位移与当前 $X$ 的互信息分别为 $h_i,e_i$，$i=1,2$。两次用同一单步式得到
$$
 \begin{aligned}
 a_{00}+h_0&\le h_1+u_1+\alpha_{00}+2e_0,\\
 e_1&\le e_0+\beta_{00}+u_1-v_0
                \le\alpha_{10}+\alpha_{00}+\beta_{00},\\
 a_{11}+h_1&\le h_2+v_0+\alpha_{11}+2e_1,\qquad e_2\le e_1+\beta_{11}.
 \end{aligned}
$$
交换时互信息的改变量是 $u_1-v_0$，因为两端连同位移中任意两项确定第三项。最后 $X$ 服从 $C_1$，用 1748 式 (3) 及 $01$ 配对终止，
$$
                  2a_{01}+2h_2\le4v_0+5\alpha_{01}+\beta_{01}+5e_2 .
$$
两个单步各乘二后加此式。代入互信息上界，右端为
$$
 2u_1+6v_0+15\alpha_{00}+9\beta_{00}+4\beta_{10}+9\alpha_{10}
               +2\alpha_{11}+5\beta_{11}+5\alpha_{01}+\beta_{01}.
$$
用 $\beta_{ij}-\alpha_{ij}=v_j-u_i$ 整理即得 (1)。$\square$

## 2　一个小格中的三个移位

下文用 $H_0,I_0$ 表示给定某公共变量的熵和互信息。取整数 $Y,T_1,T_2$，记 $W_i=Y+T_i$。设有非负数 $\kappa,p_0,\eta,\chi$ 满足
$$
 \begin{gathered}
 H_0(Y)\ge\kappa-\eta,\quad H_0(W_i)\le\kappa,\quad
 H_0(T_i)\le p_0+\chi,\quad
 H_0(T_i\mid Y,T_{3-i})\ge p_0\qquad(i=1,2).
 \end{gathered}                                                       \tag{2}
$$

**引理 2。** 有
$$
 H_0(2Y+T_2,Y+T_1+T_2)
           \le2p_0+5(\kappa-p_0)+2\eta+5\chi.                       \tag{3}
$$

先取 $B=Y,D=-W_2$，其和为 $-T_2$。用 [1744 式 (7)](1744_resampling_a_displacement_from_the_two_strip_count.md#main) 的第一式，即
$$
 H_0(B-D)\le 2H_0(B+D)-H_0(D)+4I_0(B;D)+I_0(B+D;D).
$$
有 $H_0(W_2)\ge p_0,\ I_0(Y;W_2)\le\kappa-p_0$。又
$$
 I_0(T_2;W_2)=H_0(T_2)+H_0(W_2)-H_0(Y,T_2)\le\chi+\eta .
$$
因此 $H_0(2Y+T_2)\le p_0+4(\kappa-p_0)+\eta+3\chi$。

写 $D'=Y+T_1+T_2$。列表 $(W_1,T_2),(W_2,T_1)$ 各确定 $D'$，合起来恢复 $(Y,T_1,T_2)$。于是
$$
 H_0(D')\le2\kappa+2(p_0+\chi)-H_0(Y,T_1,T_2)
                       \le\kappa+\eta+2\chi .
$$
相加得 (3)。$\square$

## 3　两次调整共用距离档

取 [1744 第 1 至 3 节](1744_resampling_a_displacement_from_the_two_strip_count.md#main) 的起点、行、中心及其全部计数条件。以下不等式允许 $o(\log m)$ 加性误差。仍令 $B=A+Y,C=A+2Y$，用 $H_P$ 表示给定 $P$ 的熵，记
$$
 (a,u,v,d,J)=(H_P(A),H_P(B),H_P(C),H_P(Y),H_P(B,C)).
$$
给定 $P,C$ 独立再取 $X$ 与 $Y$ 同条件律，记 $A'=C-2X$，
$h=H_P(Y-X)$，$L=H_P(Y\mid A,A')$。按 $P,A,A'$ 重抽的移位为 $\bar Y$，对应中心对为 $z,\bar z$。令 $T=\bar Y-Y$，$p_0=H(T\mid z)$，$\chi=I(T;z)$。令 $\sigma$ 为该文截断距离的平均负对数，$\kappa=2s-2\sigma$，$\eta=2s-d$。

**定理 3。** 设中心标号至多有 $2^l$ 种。则
$$
 \boxed{13a+2h+7(L-s)+43J
       \le 33u+25v+24d+19l+62\chi+35(\kappa-p_0)+14(2s-d).}          \tag{4}
$$

给定原中心 $z=z(P,A,Y)$ 后，先按原核抽 $z,\bar z$ 的距离档。给定 $z$ 和该档，按相应条件律独立取两份第二中心，记标号的改变量为 $T_1,T_2$。每份 $(z,T_i)$ 都有原二元律。将 $G$ 取为该档及 $z$ 所在的格，格边长为档的上端，最粗档允许常数倍放大。给定 $P,G$ 时两份 $W_i=Y+T_i$ 对应的中心都在格的常数倍扩张内。由 1744 第 3 节，
$$
 H(G)\le2\sigma,\qquad H_P(A\mid G)\ge a-\sigma,\qquad L\le s-\sigma .
$$
用 $H_0=H(\,\cdot\mid P,G)$。距离档只有 $O(\log m)$ 种，且给定 $P,A,Y$ 后中心已知，故
$$
 H_0(T_i\mid A,Y,T_{3-i})\ge p_0,\qquad
 H_0(T_1,T_2\mid A,Y)\ge 2p_0 .                                     \tag{5}
$$
球计数给 $H_0(W_i)\le\kappa$，而 $H_0(Y)\ge d-2\sigma$。所以 (2) 成立。两份调整量合起来与 $(P,A,Y)$ 的互信息至多 $2\chi$，只用一份时至多 $\chi$。

取
$$
        B_0=B,\quad B_1=B-T_1,\qquad C_0=C,\quad C_1=C+T_2 .
$$
这一次可以共用同一实现来给出四种配对律。式 (1) 的 $h_0$ 仍须在 $P,C_0$ 上**独立重抽**。按 1744 式 (4) 的条件化办法有
$$
 a_{11}\ge a-2\chi,\qquad a_{01}\ge a-\chi,\qquad h_0\ge h-\chi .
$$
确实 $2B_1-C_1=A-2T_1-T_2$，另两个量分别只用一次调整。对 $h_0$ 只在原来给定 $P,C$ 的两次独立抽取中调整一端，额外给出调整量就恢复旧位移。

两种非对角配对的位移为 $W_1,W_2$，熵均至多 $l$。$(B,T_1)$ 和 $(C,W_1)$ 各确定 $B_1$，合起来恢复 $(B,C,T_1)$。同理 $(C,T_2)$ 和 $(B,W_2)$ 都确定 $C_1$。于是
$$
         \alpha_{10}\le u+l-J+\chi,\qquad
         \beta_{01}\le v+l-J+\chi .                                  \tag{6}
$$

对 $11$ 配对，记 $D'=C_1-B_1$。给定 $A$，从 $(B_1,D')$ 可读出 $(C_1-A,D')=(2Y+T_2,D')$。反过来给定 $D',C_1-A$ 和 $A$ 也能恢复 $B_1$。直接将 $A$ 加入联合熵，利用给定 $A,Y$ 后 $(B_1,D')$ 恢复两个调整量，得
$$
 \begin{aligned}
 g_{11}&\ge H_0(B_1\mid D')\\
       &=H_0(A)+H_0(B_1,D'\mid A)-H_0(A\mid B_1,D')-H_0(D')\\
       &\ge a-\sigma+2p_0-H_0(2Y+T_2,D')\\
       &\ge a-s+L-5(\kappa-p_0)-2(2s-d)-5\chi .
 \end{aligned}
$$
第三行用 $H_0(A\mid B_1,D')=H_0(C_1-A\mid B_1,D')\le H_0(C_1-A\mid D')$。末行用 (3)。将这些下界、(6) 和 $g_{00}=J-d$ 代入 (1)，即得 (4)。$\square$

---

<a id="english"></a>

# A displacement inequality for four couplings and two adjustments at one center

## 1. The four couplings

Consider four finite-support laws $(B_i,C_j)$ in an abelian group, $i,j\in\{0,1\}$. Equally named marginals agree. A joint realization of all four laws is unnecessary. Write
$$
 \begin{gathered}
 u_i=H(B_i),\quad v_j=H(C_j),\quad Y_{ij}=C_j-B_i,\quad
 a_{ij}=H(2B_i-C_j),\quad g_{ij}=H(B_i\mid Y_{ij}),\\
 \alpha_{ij}=u_i-g_{ij},\qquad\beta_{ij}=v_j-g_{ij}.
 \end{gathered}
$$
Draw $B_1,B_0$ independently given $C_0$ using their respective kernels and put $h_0=H(B_1-B_0)$. One may condition throughout on a common anchor $P$, requiring agreement and sampling at each anchor.

**Theorem 1.**
$$
 2(a_{00}+a_{11}+a_{01}+h_0)+24g_{00}+7g_{11}
         \le20u_0+19v_0+13\alpha_{10}+6\beta_{01}.                   \tag{1}
$$

Start with $R=B_1,X=B_0$. By the information estimate in [1748 (2)](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#english) on the path through $C_0$, we have $e_0=I(R-X;X)\le\beta_{10}+\alpha_{00}$. Draw a fresh second endpoint from $B_0$ using law $00$, then switch endpoints. Now $R$ has law $C_0$ and $X$ has law $B_1$. Extend from $B_1$ by law $11$. Write $h_i,e_i$ for the displacement entropy and its information about the current $X$ after the switch and after the second extension, respectively. By the same one-step bound,
$$
 \begin{aligned}
 a_{00}+h_0&\le h_1+u_1+\alpha_{00}+2e_0,\\
 e_1&\le e_0+\beta_{00}+u_1-v_0\le\alpha_{10}+\alpha_{00}+\beta_{00},\\
 a_{11}+h_1&\le h_2+v_0+\alpha_{11}+2e_1,\qquad e_2\le e_1+\beta_{11}.
 \end{aligned}
$$
The switch changes the information by $u_1-v_0$ since the displacement and either endpoint determine the other. End at $C_1$ by applying 1748 (3) with law $01$,
$$
                  2a_{01}+2h_2\le4v_0+5\alpha_{01}+\beta_{01}+5e_2 .
$$
Add twice each step and the last bound. Substituting for the information terms gives the right side
$$
 2u_1+6v_0+15\alpha_{00}+9\beta_{00}+4\beta_{10}+9\alpha_{10}
               +2\alpha_{11}+5\beta_{11}+5\alpha_{01}+\beta_{01}.
$$
Using $\beta_{ij}-\alpha_{ij}=v_j-u_i$ gives (1). $\square$

## 2. Three shifts in one cell

Let $H_0,I_0$ include common conditioning. For integers $Y,T_1,T_2$ write $W_i=Y+T_i$. Suppose
$$
 H_0(Y)\ge\kappa-\eta,\quad H_0(W_i)\le\kappa,\quad
 H_0(T_i)\le p_0+\chi,\quad H_0(T_i\mid Y,T_{3-i})\ge p_0
                   \qquad(i=1,2).                                   \tag{2}
$$

**Lemma 2.**
$$
 H_0(2Y+T_2,Y+T_1+T_2)\le2p_0+5(\kappa-p_0)+2\eta+5\chi.            \tag{3}
$$

Set $B=Y,D=-W_2$. Use the first inequality of [1744 (7)](1744_resampling_a_displacement_from_the_two_strip_count.md#english),
$$
 H_0(B-D)\le 2H_0(B+D)-H_0(D)+4I_0(B;D)+I_0(B+D;D).
$$
Here $B+D=-T_2$, $H_0(W_2)\ge p_0$, $I_0(Y;W_2)\le\kappa-p_0$, and
$I_0(T_2;W_2)=H_0(T_2)+H_0(W_2)-H_0(Y,T_2)\le\chi+\eta$. Thus $H_0(2Y+T_2)\le p_0+4(\kappa-p_0)+\eta+3\chi$.

Both $(W_1,T_2)$ and $(W_2,T_1)$ determine $D'=Y+T_1+T_2$, and together they recover all three inputs. Hence
$$
 H_0(D')\le2\kappa+2(p_0+\chi)-H_0(Y,T_1,T_2)\le\kappa+\eta+2\chi .
$$
Adding proves (3). $\square$

## 3. Sharing the distance bin

Use the hypotheses, row sampling and center counts of [1744, Sections 1–3](1744_resampling_a_displacement_from_the_two_strip_count.md#english), allowing additive $o(\log m)$ in entropy estimates. Write $B=A+Y,C=A+2Y$, let $H_P$ condition on $P$, and put
$$
 (a,u,v,d,J)=(H_P(A),H_P(B),H_P(C),H_P(Y),H_P(B,C)).
$$
Given $P,C$, take an independent conditional copy $X$ of $Y$. Put $A'=C-2X$, $h=H_P(Y-X)$ and $L=H_P(Y\mid A,A')$. Resampling at $P,A,A'$ gives $\bar Y$ with center pair $z,\bar z$. Write $T=\bar Y-Y$, $p_0=H(T\mid z)$ and $\chi=I(T;z)$. With $\sigma$ the expected negative log truncated distance, set $\kappa=2s-2\sigma$ and $\eta=2s-d$.

**Theorem 3.** For at most $2^l$ center labels,
$$
 13a+2h+7(L-s)+43J
       \le 33u+25v+24d+19l+62\chi+35(\kappa-p_0)+14(2s-d).          \tag{4}
$$

Given $z=z(P,A,Y)$ alone, sample the dyadic distance bin from the original pair kernel. Given this bin and $z$, take two independent second centers from the corresponding conditional law. Call their label increments $T_1,T_2$. Each $(z,T_i)$ has the original pair law. Record in $G$ the bin and the cell of $z$ of side length the bin's upper endpoint. Both second centers lie in a fixed enlargement of this cell. By 1744, Section 3,
$$
 H(G)\le2\sigma,\qquad H_P(A\mid G)\ge a-\sigma,\qquad L\le s-\sigma .
$$
Let $H_0$ condition on $P,G$. There are $O(\log m)$ bins and $P,A,Y$ determine $z$. Hence
$$
 H_0(T_i\mid A,Y,T_{3-i})\ge p_0,\qquad
 H_0(T_1,T_2\mid A,Y)\ge 2p_0.                                      \tag{5}
$$
The ball bound gives $H_0(W_i)\le\kappa$, and $H_0(Y)\ge d-2\sigma$. Thus (2) holds. The adjustments together carry at most $2\chi$ information about $(P,A,Y)$, and either carries at most $\chi$.

Use the four pair laws induced by
$$
        B_0=B,\quad B_1=B-T_1,\qquad C_0=C,\quad C_1=C+T_2 .
$$
In (1) the computation of $h_0$ still uses independent draws at $P,C_0$. Conditioning on the relevant adjustments gives
$$
 a_{11}\ge a-2\chi,\qquad a_{01}\ge a-\chi,\qquad h_0\ge h-\chi .
$$
Indeed $2B_1-C_1=A-2T_1-T_2$. For $h_0$ adjust just one of the two independent draws given $P,C$. Revealing the adjustment recovers the old displacement.

The off-diagonal displacements $W_1,W_2$ have entropy at most $l$ given $P$. Both $(B,T_1)$ and $(C,W_1)$ determine $B_1$, and together they recover $(B,C,T_1)$. Likewise $(C,T_2)$ and $(B,W_2)$ determine $C_1$. Thus
$$
         \alpha_{10}\le u+l-J+\chi,\qquad
         \beta_{01}\le v+l-J+\chi .                                  \tag{6}
$$
For the remaining pair, $D'=C_1-B_1$ and $C_1-A=2Y+T_2$. Given $A,Y$, the pair $(B_1,D')$ recovers both adjustments. Therefore
$$
 \begin{aligned}
 g_{11}&\ge H_0(B_1\mid D')\\
       &=H_0(A)+H_0(B_1,D'\mid A)-H_0(A\mid B_1,D')-H_0(D')\\
       &\ge a-\sigma+2p_0-H_0(2Y+T_2,D')\\
       &\ge a-s+L-5(\kappa-p_0)-2(2s-d)-5\chi .
 \end{aligned}
$$
The third line uses $H_0(A\mid B_1,D')=H_0(C_1-A\mid B_1,D')\le H_0(C_1-A\mid D')$. The last uses (3). Substituting these bounds, (6) and $g_{00}=J-d$ into (1) proves (4). $\square$
