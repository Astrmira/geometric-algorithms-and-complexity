# 2251　八步闭路给出双边有理逼近的显式门槛

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2250](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md) · [有限核验](../experiments/handbook_20261223/specified_states_closed_sums_and_denominators.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个闭路只用四个横坐标和四个斜率

取 [2250](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md#s1) 的 $F,X,S,u,v,r$，要求 $|F|\ge m^{4-c/32}$。所有数都可在看到早图后选择。先允许
$$
       X_p=x_0+\lambda\,A_p,\qquad S_i=s_0+\mu\,B_i,\qquad
       \lambda\mu\ne0,\quad A_p,B_i\in\mathbb Q,
$$
其中平移量、伸缩量是任意实数。记 $q_p,d_i$ 为 $A_p,B_i$ 的既约正分母。对点侧起步的每条八步闭游走 $W$，置
$$
       D_W=\operatorname{lcm}_{pi\in W}\operatorname{den}(A_p B_i).
$$
记 $D=\max_W D_W$，$D_0$ 为所有 $D_W$ 的最小公倍数。

**定理。** 必有
$$
     8r D\ \ge\ |\lambda\mu|,\qquad
     1+16rD_0/|\lambda\mu|\ \ge\ m^{c/2}.                            \tag{1}
$$
第一式还适用于除至多 $m^{8-c}$ 条外每条游走本身的 $D_W$。特别地，若 $q_p\le Q,\ d_i\le P$，就有
$$
                    \boxed{8r (QP)^4\ge|\lambda\mu|.}              \tag{2}
$$
若所有 $q_p$ 整除 $Q$，所有 $d_i$ 整除 $P$，则有更强的
$$
                    16r QP\ge (m^{c/2}-1)|\lambda\mu| .             \tag{3}
$$
若只有 $q_p$ 整除 $Q$，则 (2) 中可用 $QP^4$。式 (2) 对两边分别付四次，不需要按边付八次。

**证明。** 各项的平移部分相消，$Z(W)/(\lambda\mu)$ 是分母整除 $D_W$ 的有理数，绝对值至多 $8r/|\lambda\mu|$。由 [2250](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md#s1) 至多 $m^{8-c}$ 条为零。数所有可能的 $D_0^{-1}$ 格点，得第二式。单路上
$$
 D_W\mid
       \operatorname{lcm}_{p\in W} q_p
            \ \operatorname{lcm}_{i\in W} d_i .
$$
每种标号至多用四个，给出余下结论。

第二式的幂次还可稍增。若只知全部 $A_pB_i$ 属于某一组势差加上 $D_0^{-1}\mathbb Z$，则扣除这组势差，将给出的两端近似势按相应步长取整。取整后每条边的差值只有至多 $3+2rD_0/|\lambda\mu|$ 种。按 [2250](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md#s1) 第一条，每种至多 $m^{4-c}$ 面旗，因此
$$
                    3+2r D_0/|\lambda\mu|\ge m^{31c/32}.
$$
此处将相等的边差整体移到点势上即可。这一项要求边有共同的格距。

<a id="s2"></a>

## 2　直接用于真实坐标

若 $|X_p-x_p|,|S_i-s_i|\le\epsilon\le1/(4m)$，且 $X,S$ 为分母至多 $Q$ 的有理数，由 [2250 式 (2)](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md#s2) 可取 $r=C(\tau+\epsilon)$，所以
$$
                    \tau+\epsilon\gtrsim Q^{-8}.                    \tag{4}
$$
例如 $Q\to\infty$ 且 $Q^8\tau\to0$ 时，不允许 $\epsilon=o(Q^{-8})$。若两列的分母分别整除 $Q,P$，则
$$
                    \tau+\epsilon\gtrsim m^{31c/32}/(QP).
$$
这些结论允许只在参加 $F$ 的标号上逼近。每个点只需逼近横坐标，每条行只需逼近斜率。没有对纵坐标、截距或它们的分母作任何要求。若给的是等差表，步长分别为 $\lambda,\mu$，取 $Q=P=1$ 即可。一般误差较小时用 [2250 式 (2)](2250_many_distinct_tiny_sums_even_for_the_bilinear_coboundary.md#s2) 中带局部跨度的 $r$。

<a id="s3"></a>

## 3　每个地方都可以重新定中心

令 $A_p,B_i$ 落在同一数域 $K$ 中，给定实嵌入 $w_0$，在该嵌入下定义 $X,S$。各处绝对值延拓通常的无穷绝对值和 $|p|_p=p^{-1}$，$n_w$ 为当地次数，$d=[K:\mathbb Q]$。对每条八步闭游走和 $w\ne w_0$ 令
$$
        R_w(W)=
           \inf_{\alpha,\beta\in K_w}\max_{pi\in W}
                           |A_p-\alpha|_w\,|B_i-\beta|_w .
$$
则除至多 $m^{8-c}$ 条外，
$$
            \frac{8r}{|\lambda\mu|}\,
                   8^{d-1}\prod_{w\ne w_0}R_w(W)^{n_w}\ge1 .        \tag{5}
$$
事实上同一个非零数 $Z(W)/(\lambda\mu)$ 在每个地方都等于居中后八个乘积的交错和。无穷处取八倍最大值，有限处只取最大值，按乘积公式得到 (5)。对非零和，几乎全部有限处的 $R_w(W)$ 等于一，在该处所有输入都整且该和为单位。故下确界的乘积无收敛问题。

若给每个数分别用绝对对数高度 $h_0(A_p)\le H_X,\ h_0(B_i)\le H_S$，可将 (5) 中的乘积放大至
$$
                        \exp(4d(H_X+H_S)).
$$
取零中心，每处的最大值由各个不同坐标的 $\max(1,|\cdot|_w)$ 的积控制。若一整列共用的射影高度 $h_0([1:A_p\ (p\in F)])$ 至多 $H_X$，该列系数四就能改为一，另一列独立同理。以上只给出必要条件，未证明真实早图一定在此门槛内有逼近。
