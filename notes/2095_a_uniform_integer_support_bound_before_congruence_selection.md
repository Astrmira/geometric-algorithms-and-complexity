# 2095　在整数表筛选前，任意平移也受同一增长率限制

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) · [2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md) · [有限核验](../experiments/handbook_20261223/critical_rotation_and_support_weights.py)

<a id="main"></a>

下文引用中，B 指[笔记 2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md)、C 指[笔记 2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md)。

这里直接处理整数列及候选平移的取值数。输入是[笔记 2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md) 中选择同余类**以前**的完整薄层记录。平移可依赖整条记录，可以不按回归公式生成，不要求其模长或坐标有先验上界。我们把[笔记 2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) 的支撑不等式推广到这一步，并给出不依赖完整表长度的误差。

<a id="s1"></a>

## 1　整数命题

沿用 B、C 的 $\Sigma,\rho,w,\sigma_i,K_h,L_h$，$\sigma_i=A^2 i^2$。设 $n$ 为全长，$h\le5n/7$ 是正前缀长度，$\mathcal A$ 是 $n\times3$ 整数矩阵的有限集。行除以 $\sigma_i$ 后记作 $\widetilde X$。写 $G=\widetilde X^\top\widetilde X$，$G_h$ 为前 $h$ 行的 Gram 矩阵。作如下假设，常数统一。
$$
 \begin{gathered}
 |\mathcal A|\ge c n^{-2} K_n^3(\det\Sigma)^{n/2},\qquad
  |\widetilde X_{ij}|\le C\sqrt{A+i},\\
 G_{jj}=n+O(1),\qquad {\bf1}^\top G{\bf1}=n{\bf1}^\top\Sigma{\bf1}+O(1),
 \qquad G_h=h\Sigma+O(h^{3/4}).
 \end{gathered}                                                       \tag{1}
$$
若要同时用多个前缀，最后一条在相应前缀上都成立。这里不要求矩阵的原始列和单射。

每条记录 $X$ 至少配 $M$ 个不同的整数平移 $U\in\mathbb Z^h$，按零延伸到长 $n$。下文基数均在全体记录和所配平移上计算。三列编号 $0,1,2$，平方项在列 $l$。定义
$$
 \begin{aligned}
 H_d &= \ln M-\ln L_h,& P_d &=\ln|\{U\}|-\ln L_h ,\\
 Y_{dj}&=\ln|\{X_j-U\}|-\ln K_n+\tfrac12\ln n,\\
 Y_{dl}'&=\ln|\{\,2X_l+D'-U:D'\in\{0,1\}^n\,\}|-n\ln2-\ln K_n+\tfrac12\ln n .
 \end{aligned}                                                       \tag{2}
$$
$D'$ 的所有值均可取，不改变已配的平移集合。实际方格计数中普通列 $2X_l+D'-2U$ 的值数恰为 $2^n|\{X_l-U\}|$。

**定理 1.** 以 B 中该相位的 $\alpha,\lambda_j,\zeta$ 为权，
$$
 H_d\le\alpha P_d+\sum_j\lambda_jY_{dj}
                     +\zeta(Y_{dl}'-Y_{dl})+O(h^{3/4}).              \tag{3}
$$
另有两个正常数 $\delta,c_1$ 使
$$
 H_d\le(\alpha+\delta) P_d+\sum_j\lambda_jY_{dj}
                    +\zeta(Y_{dl}'-Y_{dl})-c_1 h+O(h^{3/4}).         \tag{4}
$$
常数可依赖 (1) 的常数，与 $n,h,M$ 无关。关键是不能在 $O(h^{3/4})$ 中混入 $O(\ln n)$。

<a id="s2"></a>

## 2　从连续投影到整数求和

在 B 中固定切点的联合高斯参考律 $(X,U)$，先只取标量。记其四维密度为 $\varphi$。定义五个整数系数读数
$$
 T_- = U,\qquad T_j=U-X_j\quad(j=0,1,2),\qquad
 T'=U-2X_l .
$$
用 $\theta_-=\alpha,\theta_j=\lambda_j-\zeta\mathbf1_{j=l},\theta'=\zeta$。零权项省略。记 $\varphi_i$ 为各自的参考边缘密度，
$$
 K(x)=\frac{\varphi(x,u)}{\prod_i\varphi_i(T_i(x,u))^{\theta_i}},\qquad
                   p=4-\sum_i\theta_i=3-\alpha .
$$
此处 $K(x)$ 表示核函数，$K_h$ 继续表示 C 中的计数尺度。由 B 中 $M e_4=e_4$ 和 $\operatorname{tr}M-1=\alpha<1$，右端与 $u$ 无关，且 $K(x)=C_2 e^{-x^\top Qx/2}$，$Q$ 正定。

对任意非负可积函数有
$$
       \int_{\mathbb R^4} K(x)\prod_i g_i(T_i(x,u))^{\theta_i}\,dx\,du
                   \le\prod_i\left(\int_{\mathbb R}g_i\right)^{\theta_i}. \tag{5}
$$
确实，先取 $g_i/\varphi_i$ 有正的上下界，以被积式归一化后的概率对照 $\varphi$ 用 B 的 (5)。对任一边缘 $\nu$ 有
$\int\ln(g_i/\varphi_i)d\nu-D(\nu\Vert\varphi_i)\le\ln\int g_i$，由相对熵非负即得。相加消去整体密度，得到 (5)。一般函数逐步截断，用 Fatou 引理。

**一维格点引理。** 若 $\sigma\ge 4$，则对任意非负有限支撑整数序列有
$$
 \sum_{x\in\mathbb Z^3,\ u\in\mathbb Z} K(x/\sigma)
       \prod_i g_i(T_i(x,u))^{\theta_i}
 \ \le\ \sigma^p\exp(C/\sqrt\sigma)\prod_i\left(\sum_{\mathbb Z}g_i\right)^{\theta_i}.
                                                                         \tag{6}
$$

**证明。** 用整格上的双射 $z_-=u,\ z_j=u-x_j$，第五个读数成为 $2z_l-z_-$。置 $m=\lfloor\sqrt\sigma\rfloor$。在整个求和中把 $z_-$ 换成 $z_-+a$ 再对 $-m\le a\le m$ 取平均，和不变。对每个格点取实变量 $t_i\in[z_i,z_i+1)$，置 $x(t)_j=t_--t_j$。平均中核的三个输入与 $x(t)/\sigma$ 各相差 $O(\sigma^{-1/2})$。对 $\varepsilon=\sigma^{-1/2}$ 在 $Q$ 范数中配方，核至多为
$$
              e^{C\varepsilon}\,K\big(\sqrt{1-\varepsilon}\,x(t)/\sigma\big).
$$
这是对所有格点的一致估计，包括尾部。

只有负号和第五个读数随 $a$ 变化。由于 $\alpha+\zeta<1$，Hölder 不等式把两项乘积的平均限制在各自平均值的相应幂的乘积以内。对这两个序列用连续函数
$$
             \bar g(t)=\frac1{2m+1}\sum_{|v-t|\le m+2}g(v).
$$
负号处取 $t=t_-$，第五项取 $t=2t_l-t_-$。两个平均都被覆盖，且 $\int\bar g=(2m+4)\sum g/(2m+1)$。另三项在单位格上常值延拓。每个单位格积分后相加，用 (5) 和共同尺度 $\sigma/\sqrt{1-\varepsilon}$ 换元即得 (6)。这里把整个整数和先平移后平均很重要，直接把第五个读数按单位格粗分会在每一维损失固定倍数。证毕。

**所有坐标可一起使用。** 对 $\mathbb Z^h$ 上任意非负有限支撑函数，每次固定其余坐标，沿当前坐标用 (6)。所得各个边缘和仍是其余坐标读数的非负函数。归纳给出同一式，核换成 $\prod_{i=1}^h K(x_i/\sigma_i)$，右端前因子换成
$$
         \exp\left(p\sum_{i=1}^h\ln\sigma_i+O(\ln(2h))\right),
$$
因为 $\sum_i \sigma_i^{-1/2}=O(\ln(2h))$。并未假定整数平移或其坐标相互独立。

<a id="s3"></a>

## 3　固定尾部后仍有足够的熵

以下所有离散熵用自然对数，写成 $\mathsf H$。令 $X$ 在 $\mathcal A$ 上均匀，前缀记 $B$，其余 $d=n-h$ 行记 $T$。所需的两个估计为
$$
 \begin{aligned}
 \mathsf H(B\mid T)&\ge 3\ln K_h+\tfrac h2\ln\det\Sigma-O(h^{3/4}),\\
 \mathsf H(T_j)&\ge\ln(K_n/K_h)-\tfrac12\ln n-O(h^{3/4}).
 \end{aligned}                                                        \tag{7}
$$

**四个和三个薄条件。** 在 $\mathbb R^b$ 中，$b=2$ 或 $3$。取 $d$ 个独立高斯行，协方差固定正定、均值任意，可以逐行不同。考察各列的模方及列和的模方，合计 $b+1$ 个变量。其联合密度在 $d$ 充分大时至多 $C d^{-(b+1)/2}$。为证此言，单行的特征函数在频率 $t$ 对应的对称矩阵为
$\operatorname{diag}(t_1,\ldots,t_b)+t_{b+1}{\bf1}{\bf1}^\top$。该线性映射单射，白化后矩阵至少有一个特征值的绝对值 $\ge c\|t\|$。对独立标准正态逐坐标配方得特征函数模至多 $(1+c'\|t\|^2)^{-1/4}$，均值引出的线性项只会使该上界变小。独立相乘再作 Fourier 反演，积分由极坐标或 Beta 积分给出所需的幂。最后一项也允许先给各行的列和加一个已知实数再平方，因为二次部分不变。

**尾部数。** 将尾部整数点加单位盒再按 $\sigma_i$ 归一。由 (1)，内积因加盒只变动 $O(1)$。四个薄条件从全长减去前缀后，宽度为 $O(1+h^{3/4})$，中心为长 $d$ 高斯的相应均值。$\Sigma^{-1}$ 在恒等矩阵与全一矩阵的线性张成中，故高斯密度倒数的额外因子至多 $\exp(O(h^{3/4}))$。用 $b=3$ 的密度界，尾部总数至多
$$
 C d^{-2}(K_n/K_h)^3 (\det\Sigma)^{d/2}\exp(O(h^{3/4})).
$$
宽度的固定次幂已吸收。由 (1) 减去这个上界的对数，$d\asymp n$ 给出 (7) 第一式。

**固定一列。** 固定 $T_j$ 的一个可用值。在参考高斯分布下给定这一列，再数其余两列。条件协方差为固定正定矩阵，其行列式是 $\det\Sigma$，因为被固定的坐标方差为一。条件高斯密度是三列密度与该单列密度的比值，后者模方也有 $O(1+h^{3/4})$ 的误差。余下两个模方及三列和模方给三个薄条件，适用 $b=2$ 的密度界。固定列时尾部其余两列的候选数至多
$$
 C d^{-3/2}(K_n/K_h)^2(\det\Sigma)^{d/2}\exp(O(h^{3/4})).
$$
前缀的粗计数上界为 $K_h^3(\det\Sigma)^{h/2}\exp(O(h^{3/4}))$，由 (1) 前缀的 Gram 条件直接用高斯密度及加盒给出。相乘再除以 $|\mathcal A|$，得单个尾列的最大概率至多
$C n^{1/2}(K_h/K_n)\exp(O(h^{3/4}))$。熵至少为最大概率倒数的对数，得到 (7) 第二式。对有界的小维数可增大常数。

<a id="s4"></a>

## 4　合并熵与取值数

每条记录任选 $M$ 个平移，给定记录后均匀取一个。记 $W_i=T_i(B,U)$ 为五项前缀读数。给定任一有正概率的尾部，用第二节的格点不等式，函数 $g_i$ 取 $W_i$ 在该条件下的边缘质量函数。对联合概率使用对数和不等式，再平均尾部，有
$$
 \mathsf H(B,U\mid T)-\sum_i\theta_i\mathsf H(W_i\mid T)
 \le p\sum_{j\le h}\ln\sigma_j-
       \mathbb E\sum_{j\le h}\ln K(\widetilde X_{j,*})+O(\ln(2h)).   \tag{8}
$$
核的对数只有常数和输入的二次式。由 (1)，期望项与单行参考高斯值的 $h$ 倍相差 $O(h^{3/4})$。参考律下 $-\mathbb E\ln K$ 正是四维联合微分熵减去各项边缘微分熵的带权和。

现在左端用 $\mathsf H(B,U\mid T)=\mathsf H(B\mid T)+\ln M$ 和 (7)。在右端分配尺度项，参考律的条件平移对应 $\ln L_h+hH$，负号边缘对应 $\ln L_h+hP$，三列对应 $\ln K_h+hY_j$，第五项对应 $\ln K_h+h(Y_l'+\ln 2)$。由 B 的切点等式，参考速率相消，得到
$$
 H_d\le \alpha(\mathsf H(U\mid T)-\ln L_h)
     +\sum_j\theta_j(\mathsf H(X_{j,\le h}-U\mid T)-\ln K_h)
     +\zeta(\mathsf H(2X_{l,\le h}-U\mid T)-\ln K_h-h\ln2)
     +O(h^{3/4}).                                                     \tag{9}
$$
这里 $U$ 在前缀以外为零，熵中用其前 $h$ 项。用 (7) 第二式和条件熵单调性，
$$
 \ln|\{X_j-U\}|\ge\mathsf H(T_j)+\mathsf H(X_{j,\le h}-U\mid T).
$$
平方项取 $D'$ 的前缀为零，尾部取独立均匀二进串。尾部 $2T_l+D'_{>h}$ 同时决定尾列和该串。因此平方项的对数值数至少为
$$
 \mathsf H(T_l)+(n-h)\ln2+\mathsf H(2X_{l,\le h}-U\mid T).
$$
代回 (9) 即为 (3)。这一步没有把输入尾部和前缀假设成独立。

<a id="s5"></a>

## 5　严格余量和层数

把 B 的标量高斯支撑中 $\alpha$ 增到 $\alpha+\delta$，其他权不变。原切点是该高斯差值
$$
                  H-\alpha P-\sum_j\theta_jY_j-\zeta Y_l'
$$
的严格局部最大点，值为零。确实 B 第 3 节的测地线计算给出严格性。非竖直方向有 $-(1-\alpha)\ln s$ 的严格凸性，竖直方向至少有一个正权的有限端点不同于 $b$。在切点周围取小闭球，$P>0.3$，边界上原差值严格小于零。取 $\delta>0$ 充分小，新差值在闭球内部达到最大，其值至多 $-0.3\delta$。还能保持 $\alpha+\delta+\zeta<1$。

在这一内点重建参考高斯。对 $b,v$ 的一阶驻点方程仍恰给出 $M e_4=e_4$，其余特征值之和为 $\alpha+\delta<1$。这里使用五项固定权的光滑表达式，不必要求新的点满足平方接触等式。故第二至四节逐字适用，(9) 多出至少 $0.3\delta h$ 的扣减，给出 (4)。三个相位可取统一的充分小 $\delta$。定理 1 证毕。

**一个离散预算的推论。** 用 B 第一节的状态。改成一步使用一份 (1)、(2) 的候选表，允许 $h,n$ 随步改变，并要求
$$
 \begin{aligned}
 P_d+t_{\rm all}-t_-&\le D+O(1+h^{3/4}),\\
 Y_{dj}+t_{\rm all}-t_j&\le D-s_j+O(1+h^{3/4}),\\
 Y_{dl}'+t_{\rm all}-t_l&\le D-s_l+O(1+h^{3/4}),\\
 0\le x&\le t_{\rm all}+H_d+O(1+h^{3/4}).
 \end{aligned}
$$
则 $g$ 步后
$$
       \|s^{(g)}\|_1\le C(1+\|s^{(0)}\|_1)\Lambda^g(1-10^{-4})^b .
$$
先用 (4) 得 $0\le C(1+D+h^{3/4})-c_1h$，故 $h=O(1+D)$。再用 (3) 得 $x\le f_l s+C(1+D)^{3/4}$。在 B 的覆盖轨道里，将初始倍数增至至少四，每次用原矩阵更新后把整向量乘 $1+C'(1+D_{\rm cover})^{-1/4}$。因首分量至少为 $1.09D_{\rm cover}$，取固定的大 $C'$ 即可覆盖真实更新。覆盖状态的总和每步至少乘 $2.09$，故所有额外倍数之积有界。矩阵乘法是齐次的，B 的势函数损失仍成立。

**范围。** 该推论约束的是用原始大表及其取值数作预算的方案。实际构造最后保留的一个同余类通常达不到 (1) 的大小下界。不能将这里的估计直接套到筛选后的矩阵，更不能由此宣称任意离散钟表都已最优。若候选表规模下界额外乘 $e^{-\Delta}$，(7) 的两处误差各增加至多 $\Delta$，(3)、(4) 的误差增加 $O(\Delta)$。这个量明确给出了经过强筛选时论证的损失。
