# 2011　两端一起微分，消元矩阵也能随投影系数变化

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端多项式](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) · [共同变化体](2010_reading_cones_control_the_differentials_of_all_tests.md#two) · [物理轴](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#shear) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　两个方向都用原物理坐标

在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造中取任意两条未读行。令 $t=d-k,\ m=t+1,\ e=k-2$。用 [2003 第 2 节](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#shear) 的物理坐标
$$
           y=La+Bz+p g+q h,\qquad
          G=p_1g,\quad H=(q_2-rq_1)h,\quad r=p_2/p_1 .
$$
$G,H$ 均正，$w_1=p_1g+q_1h\asymp G$，可令 $|q_1h|\le\eta G$，$\eta$ 为预定小常数。置
$$
       v=(a,z)^\top,\qquad \Lambda=[L\ B],\qquad
                   w=y-\Lambda v=(w_1,rw_1+H)^\top .
$$
这里 $v$ 表示两个列向量上下拼合，长 $m+e=d-1$。用 $\Lambda$ 的全部分量作自变量，包含 $B$。$g,h$ 在微分计算中仅用于说明实际尺度。所求的第一个有理读数是 $Z_x(\Lambda)=y_1-\Lambda_1 v$。

**定理。** 在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的两端分支中，允许另加费用指数
$$
                              P>\max(t,2e+1)
$$
的子表。对未读到绝对量级的长组序列，可以取一份 [2010](2010_reading_cones_control_the_differentials_of_all_tests.md#two) 的有界共同变化体 $\mathcal K$，对 $(\Lambda,r)$ 用预选函数的对数微分约束，另固定一个标量 $r$，即加上 $dr=0$。每个保留标号有两个数 $\rho_0,\rho_1$，不一定相等，但
$$
                         |\rho_i-r|\asymp H/G\qquad(i=0,1).          \tag{1}
$$
对所有 $X=[X_L\ X_B]\in\mathcal K$，置 $(A,D)^\top=Xv$，同时有
$$
        \boxed{\quad |D-\rho_0 A|,\ |D-\rho_1 A|\lesssim H .\quad}    \tag{2}
$$
特别地，这里 $A,D$ 允许含 $X_B z$。$\rho_i$ 只用于证明，不要求作为编码坐标给出。体内各方向是整份目标公用的，两数的选择则随标号。

另设指定了固定多套预选有理函数，每套至多 $b$ 个且 $b+1<P$，允许依赖已选的离散方案。给定任意固定大常数 $M$，可以读出一行，或对每一套函数都再要求如下性质。在 $\mathcal K$ 中令这一套的微分为零所得的体 $\mathcal K'$ 满足
$$
             W_x=\max_{X\in\mathcal K'}|X_1v|>M G,\qquad
                        |\rho_0-\rho_1|\,W_x\lesssim H .             \tag{3}
$$
这里的 $M$ 可以在分割深度以前选定。每一次读出均按共同正单位及固定倍数理解。

<a id="coefficients"></a>

## 2　两次展开都在固定的物理方向上进行

用 [2003 第 3 节](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 的消元多项式 $Q(a,Y,B)$，取
$$
              F(a,Y,B)=\partial_{Y_2}^{n-1}Q/(n-1)! ,
                        \qquad b_*=A_*/H^{n-1},
$$
其中 $A_*$ 为原缩放项最大值，$n$ 为匹配的反对角线阶数。对 $Y_0=La,\ Y_1=y-Bz$，记 $N_l$ 为 $F$ 关于 $Y$ 在 $Y_l$ 处的梯度行。用一套共同的固定线性基
$$
                        b_1=(1,r)^\top,\qquad b_2=(0,1)^\top .
$$
把 $r$ 作为一个公共参数，施加 $dr=0$ 后两方向在微分时不变。

先按 $Q(a,La+p X+q Z,B)$ 的缩放系数作 [1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 的比较，未读到长度时，所有 $i+j=n$ 的缩放项模与 $A_*$ 可比。还可要求每个总阶 $j>n$ 的缩放项至多为 $\epsilon A_*$，$\epsilon>0$ 任意预定充分小。否则用已知的 $h/g$ 及该项和一个总阶 $n$ 项比较即可读长度，均为零端所需的读数。平移到另一端并用二项式公式后，所有总阶 $n$ 的缩放项只差 $O(\epsilon A_*)$，其余各阶均为 $O(A_*)$。因此 [2003 式 (2)](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 在两端都适用，给出
$$
                  |N_l b_1|\asymp b_*/G,\qquad
                  |N_l b_2|\asymp b_*/H\qquad(l=0,1).              \tag{4}
$$
取 $\rho_l=-(N_l)_1/(N_l)_2$ 即得 (1)。

将 $F$ 在两端物理轴上作 Taylor 展开，记系数为 $c^{(l)}_{ij}$，**沿 $b_1,b_2$ 两方向**。每项都有
$$
                         |c^{(l)}_{ij}|G^i H^j\lesssim b_* .         \tag{5}
$$
由 $\partial_{b_1}=p_1^{-1}\partial_X$ 及 $\partial_{b_2}=(q_2-rq_1)^{-1}(\partial_Z-(q_1/p_1)\partial_X)$ 直接展开，$|q_1|h\le\eta p_1g$ 保证各项的损失均有固定界。包括常数项，所有比较不依赖方向之间的夹角。

<a id="translate"></a>

## 3　比较两份 Taylor 表的微分

在零端，全部 $c^{(0)}_{ij}$ 都只用 $(a,L,B,r)$。在标号端，全部 $c^{(1)}_{ij}$ 都只用 $(x,B,r)$，其中 $x=(a,z,y)$ 为原标号。对前者用 [2010 第 2 节](2010_reading_cones_control_the_differentials_of_all_tests.md#two) 的投影测试，对后者用该节 $2e+1$ 个参数的测试。加入坐标函数及 $dr=0$ 后，就得到有界共同变化体 $\mathcal K$。对体内任一变化，
$$
                     |dc^{(l)}_{ij}(X)|\le |c^{(l)}_{ij}|
                                      \qquad(l=0,1).                \tag{6}
$$
每个端点的方向是固定物理轴及 $r$ 给出的，只在估计 (5) 时才回到 $p,q$。不用把 $p,q$ 给出。

写 $w=w_1 b_1+w_2 b_2$，实际 $w_2=H$。作为 $(\Lambda,r)$ 的函数，它的微分在所取变化上满足 $dw_1=-A,\ dw_2=-D+rA$。恒等地有
$$
                    c^{(1)}_{00}=\sum_{i,j} c^{(0)}_{ij} w_1^i w_2^j .
$$
右侧只微分系数时，所得和由 (5)、(6) 控制在 $O(b_*)$。左侧也是 $O(b_*)$。微分右侧的位移幂，合计正好为 $-N_1(A,D)^\top$。于是 $|N_1(A,D)^\top|\lesssim b_*$。由标号端回到零端，使用 $-w$，同得 $|N_0(A,D)^\top|\lesssim b_*$。以 (4) 的第二项相除即证 (2)。这个比较允许 $Q$ 对 $B$ 有任意有界次数的依赖。那些显式偏导已经包括在系数的微分中。

最后在 [2010 第 3 节](2010_reading_cones_control_the_differentials_of_all_tests.md#test) 中取给定的一套函数，另加 $r$。若 $W_x\le M G$，因 $|Z_x|\asymp G$ 即可用 [2009](2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) 读第一行。对全部指定方案都作这项检查，未读分支中 $W_x>MG$。在相应体内取 $|A|=W_x$ 的方向，两式 (2) 相减就得 (3) 的末项。所有次数和比较的倍数可按固定参数及 $M$ 决定。配色和取子组的次序如 [1978 第 2 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select)。$\square$

**同时性的范围。** 若要求在全部工作组上同时使用 (6)，只需一次两端的选锥。固定的 $r$ 在后续读数的公共参数个数中确实计一次。这里没有固定 $B$ 的 $2e$ 个坐标。它们只在构造共同体时影响标号端子表的增长指数。

---

<a id="english"></a>

## Differentiating both endpoints while the elimination matrix varies

In Note 1978 take an unread pair, $t=d-k,m=t+1,e=k-2$. Use the physical coordinates of Note 2003. We have $y=La+Bz+pg+qh$, $G=p_1g$, $r=p_2/p_1$, $H=(q_2-rq_1)h$, all scales positive, $|q_1|h\le\eta G$. Stack $a,z$ into $v$ of length $d-1$ and put $\Lambda=[L\ B]$. Then $w=y-\Lambda v=(w_1,rw_1+H)^\top$ with $w_1\asymp G$.

**Theorem.** At additional sublist exponent $P>\max(t,2e+1)$, on a long sequence in the unread branch there is a common bounded body $\mathcal K$ of variations in $(\Lambda,r)$ given by logarithmic constraints of Note 2010 and $dr=0$. Each retained label admits two numbers $\rho_l$ satisfying (1) so that (2) holds simultaneously for every $X=[X_L\ X_B]$ in the body, with $(A,D)^\top=Xv$. In particular $X_B$ is allowed to vary. For any fixed collection of preselected rational lists of at most $b$ functions each with $b+1<P$, and fixed large $M$, one can read a row or require (3) for every list, where $\mathcal K'$ imposes its vanishing differentials.

**Proof.** Take the elimination test $Q(a,Y,B)$ and $F=\partial_{Y_2}^{n-1}Q/(n-1)!$, $b_*=A_*/H^{n-1}$ from Note 2003, with $A_*$ the largest scaled coefficient magnitude and $n$ the matched order. At $Y_0=La,\ Y_1=y-Bz$ let $N_l$ be the gradient rows of $F$. Use the same directions $b_1=(1,r)^\top$ and $b_2=(0,1)^\top$ at both ends.

In the expansion of $Q(a,La+pX+qZ,B)$ every scaled term of order $n$ is comparable in modulus to $A_*$. Require all higher scaled terms to have modulus at most $\epsilon A_*$ for a sufficiently small fixed $\epsilon$. Otherwise compare to order $n$ using the available ratio $h/g$ to read a length. Translating changes the scaled order $n$ terms by $O(\epsilon A_*)$ and leaves all scaled terms $O(A_*)$. Thus the derivative calculation of Note 2003 gives $|N_l b_1|\asymp b_*/G$ and $|N_l b_2|\asymp b_*/H$ at both ends. Set $\rho_l=-(N_l)_1/(N_l)_2$, giving (1). All Taylor coefficients $c^{(l)}_{ij}$ of $F$ at these endpoints along $b_1,b_2$ satisfy (5) by the same expansion, using $\partial_{b_1}=p_1^{-1}\partial_X$ and $\partial_{b_2}=(q_2-rq_1)^{-1}(\partial_Z-(q_1/p_1)\partial_X)$. No angle bound is needed.

The first coefficients use only $a,L,B,r$. The second use only the input label and $B,r$. Apply the projection and parameter batches of Note 2010. Add coordinate functions and $dr=0$. This yields the common bounded body and (6). Only the slope parameter is held fixed. Write $w=w_1 b_1+w_2 b_2$, so $w_2=H$ at the actual point, $dw_1=-A$, $dw_2=-D+rA$. Differentiate the identity $c^{(1)}_{00}=\sum c^{(0)}_{ij}w_1^i w_2^j$. The left derivative and the terms differentiating the coefficients on the right are $O(b_*)$ by (5) and (6). The terms differentiating the displacement sum to $-N_1(A,D)^\top$. Reversing the translation gives the same bound for $N_0$. Divide by the second gradient component to obtain (2). Arbitrary bounded-degree dependence of $Q$ on $B$ is included in the coefficient differentials.

For the last assertion supply $r$ and the specified list in Note 2010, Section 3. If $W_x\le M G$, the value $Z_x=y_1-\Lambda_1v$ is readable by Note 2009 since $|Z_x|\asymp G$. Otherwise maximize $|A|$ on $\mathcal K'$ and subtract (2) to get the slope bound of (3). Use the color and group selections of Note 1978. The $2e$ coordinates of $B$ enter the exponent for constructing the common body, while the later reading counts only the supplied list and the one fixed slope. $\square$
