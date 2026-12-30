# 2093　三列轮换的最优增长率与稳定性

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md) · [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md) · [2022](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md) · [2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md) · [有限核验](../experiments/handbook_20261223/critical_rotation_and_support_weights.py)

<a id="main"></a>

各处 $\ln$ 为自然对数。本文使用 v5.5 第六章下界中的三列前缀预算。把每一步的时间资源记成三个数，下一步可以任意选择更新哪一列。还允许把高斯回归改成几乎任意依赖全部输入的随机平移。

**结论。** 在下文精确定义的预算中，最优渐近增长倍数为
$$
  2.282168163521657 < \Lambda < 2.282168163521661 .
$$
按顺序循环三列达到该值。如果有 $b$ 次没有选最久未用的列，则同样步数下增长的上界额外乘 $(1-10^{-4})^b$，只差一个绝对常数。这个上界允许任意长周期及非周期排程。旧的相位表只说明一种排程可行。

该最优性仅限第一节的预算，不限制一般离散平移表或其他弱网构造。笔记 2094 给出回到点集计数的步骤。数值证书为[复算程序](../experiments/handbook_20261223/critical_rotation_and_support_weights.py)，只用 Python 标准库，不调用浮点优化器。

<a id="s1"></a>

## 1　一步可以做什么

采用 1766 的 $\beta=\beta_G$，其区间为
$$
 1.94007526274942999305 < \beta <1.94007526274942999306 .
$$
为固定参数，写 $r=1-\beta/3,\ k=5\beta/6-1,\ c_0=1-k$。令 $t_*$ 为 $[0.5414,0.5415]$ 中满足
$$
 t_*(2r-1+t_*)(5r-t_*)=(1-t_*)(2k-t_*)(3r-t_*)
$$
的根。令
$$
 d_*=\frac{2r-1+t_*}{\beta-1},\quad q_*=\frac{2r}{5r-t_*},\quad T_*=1-(1-d_*)q_*,
 \quad \rho=\frac{1-c_0T_*}{1+2c_0T_*},\quad w=\frac{(1-\rho)^2}{3}.
$$
$\Sigma$ 为对角元一、其余元为 $\rho$ 的三阶矩阵。

按上次成为特殊列的时间从近到远给三个正号列编号 $0,1,2$。其中一列是有平方项的列 $c$。其当前编号 $l$ 称为相位。各列历次作特殊列时的字长对数之和是状态 $s=(s_0,s_1,s_2)^\top\ge0$，$D=\sum_j s_j$。编号按时间，未要求 $s_j$ 递减。

取任意整数 $m\ge1$。令 $X=(X_0,X_1,X_2)$ 是三个 $m$ 维向量，联合律为中心高斯，协方差 $\Sigma\otimes I_m$。平移 $U$ 是任意 $m$ 维随机向量，可以使用三个输入的全部坐标和额外随机性。要求 $(X,U)$ 有密度、有限二阶矩，以下微分熵都有限。写
$$
 \begin{aligned}
 L(V)&=\frac{h(V)}m-\frac12\ln(2\pi\mathrm e),\\
 H&=\frac{h(U\mid X)}m-\frac12\ln(2\pi\mathrm e)-\frac14\ln w,
 &P&=L(U)-\frac14\ln w,\\
 Y_j&=L(X_j-U), &Y_l'&=L(X_l-U/2).
 \end{aligned}
$$
用 $\widehat Y_l=\max(Y_l,Y_l')$，其他列用 $\widehat Y_j=Y_j$。这已将平方项与普通项分别计费后取较大者，允许 $Y_l'>Y_l$。

可取任意有限多种上述试验并给非负实权 $k_a$，还可取四个非负数 $t_-,t_0,t_1,t_2$，总和 $t_{\rm all}$。记 $a$ 为试验指标。要求
$$
 \begin{aligned}
 \sum_a k_aP_a+t_{\rm all}-t_-&\le D,\\
 \sum_a k_aY_{aj}+t_{\rm all}-t_j&\le D-s_j\qquad (j=0,1,2),\\
 \sum_a k_aY'_{al}+t_{\rm all}-t_l&\le D-s_l .
 \end{aligned}                                                       \tag{1}
$$
这里实际允许先对各试验相加再取较大值。可以添加的量为
$$
               0\le x\le t_{\rm all}+\sum_a k_a H_a .
$$
选列 $j$ 后加 $x$ 到 $s_j$，把该列移到首位，其他两列的相对顺序保持。相位随之更新。这个模型比旧参数表宽。旧表只用一种标量高斯试验，仅 $t_-$ 可以为正，且要求平方项本身不更贵。

**定理 1.** 对任意初始相位和非零状态，走 $g$ 步后
$$
                 \|s^{(g)}\|_1 \le C\,\Lambda^g(1-10^{-4})^b\|s^{(0)}\|_1, \tag{2}
$$
其中 $b$ 是所选编号不等于 $2$ 的步数。存在三相位循环，使每三步状态精确乘上 $\Lambda^3$。所以若增长倍数在指数意义达到上限，就必须有 $b=o(g)$。允许稀疏偏离，未断言逐步唯一性。

<a id="s2"></a>

## 2　临界数据

取标量高斯平移 $U=a^\top X+\sqrt v\,G$，其中 $G$ 是独立标准高斯，$v>0$。置
$$
 \mu=\Sigma a,\quad u=v+a^\top\mu,\quad y_j=1+u-2\mu_j,\quad
 y_l'=1+u/4-\mu_l.
$$
于是 $Y_j=\frac12\ln y_j,\ Y_l'=\frac12\ln y_l',\ H=\frac12\ln v-\frac14\ln w,\ P=\frac12\ln u-\frac14\ln w$，并且 $4(y_l-y_l')=3u-4\mu_l$。

三个相位分别取 $\tau_l,\kappa_l,t^{(l)},a^{(l)},v_l$，共 21 个未知量，另加 $\eta_0$，设 $\eta_1=\eta_2=0$。相位下标按模三计算。写
$$
 C_*=\tau_0\tau_1\tau_2,\quad \Lambda=C_*^{1/3},\quad
 d^{(l)}=\frac{(1,\,1/\tau_{l-1},\,\tau_l/C_*)^\top}{1-1/C_*},
 \quad D_l=\sum_j d_j^{(l)} .
$$
在一个相位内略写上标。定义支撑权重
$$
 \alpha=u\left(\frac{1-\sum_j a_j}{v}+2\eta\right),\qquad
 \lambda_j=y_j\left(\frac{a_j}{v}+4\eta\,\mathbf1_{j=0}\right),\qquad
 \zeta=8\eta\,y_0 .
$$
方程组为每相位七式及一个接触等式，
$$
 \begin{aligned}
 \kappa P&=D_l,&
 t^{(l)}+\kappa Y_j&=D_l-d_j^{(l)}\qquad(j=0,1,2),\\
 t^{(l)}+\kappa H&=\tau_l,& \sum_j\lambda_j&=1,\qquad
 H=\alpha P+\sum_j\lambda_jY_j,\\
 3u-4\mu_0&=0\qquad(l=0\text{ 时}).
 \end{aligned}                                                       \tag{3}
$$

**存在性和数值精度。** 附件程序中 CENTER 按 $(\tau_l,\kappa_l,t^{(l)},a_0,a_1,a_2,v_l)$ 排列三组，末项为 $\eta_0$。表中只列近似值，严格数据由 (3) 与中心的半径 $10^{-15}$ 闭盒指定。

|相位|$\tau_l$|$\kappa_l$|$t^{(l)}$|$v_l$|
|---|---:|---:|---:|---:|
|0|2.28212358796546|4.74698270929543|1.46958430744885|0.37327901399000|
|1|2.28220560803824|4.75868734496596|1.48208838332209|0.37102273688525|
|2|2.28217529531493|4.75863782118043|1.48207623851679|0.37102120230505|

设方程左端减右端为向量 $G$，中心 $x_*$，闭盒 $B$。以 $DG(B)$ 的区间中点取精确有理矩阵逆 $R$。逐项外舍入验证
$$
 \|RG(x_*)\|_\infty<5\cdot10^{-18},\qquad
 \sup_{x\in B}\|I-RDG(x)\|_\infty<2\cdot10^{-11}.
$$
因而 $x\mapsto x-RG(x)$ 是闭盒到自身的压缩映射，给出唯一的盒内实根。核验使用尺度 $10^{66}$ 的整数区间。对 $1\le z\le2$ 取 $y=(z-1)/(z+1)$，$\ln z$ 的前 78 项 $2\sum_{i=0}^{77} y^{2i+1}/(2i+1)$ 的余量在 $0$ 和 $2y^{157}/(157(1-y^2))$ 之间。其余输入先除以二的幂。程序还核验
$$
 0.78<\alpha<0.79,\quad 0.003<\lambda_j<0.70,\quad
 0\le\zeta<\lambda_l,\qquad
 3u-4\mu_l>0.4\quad(l=1,2).
$$
特别地，指定的标量试验不使平方更贵。这里的 $\alpha$ 只表示支撑权重，不表示弱网主幂。

<a id="s3"></a>

## 3　每一相位的支撑不等式

固定一相位，以下字母 $\alpha,\lambda_j,\zeta$ 都取自 (3)，在改变试验时保持不变。

**引理 2.** 第一节中的任一试验满足
$$
             H\le \alpha P+\sum_j\lambda_j Y_j+\zeta(Y_l'-Y_l).       \tag{4}
$$
这包括不满足原平方限制的试验。

**先看标量高斯参数的几何。** 取三向量 $p_j\in\mathbb R^3$ 的 Gram 矩阵为 $\Sigma$，$b=\sum_j a_jp_j$，$s=\sqrt v$。于是
$$
 u=s^2+\|b\|^2,\quad y_j=s^2+\|b-p_j\|^2,\quad
 4y_l'=s^2+\|b-2p_l\|^2 .
$$
原平方条件等价于 $\|b-2p_l/3\|^2+s^2\ge4/9$，在上半空间模型中恰为一个双曲半空间。将 (4) 右端减左端乘二，略去常数，得到
$$
 \sum_{p} \theta_p \ln\frac{s^2+\|b-p\|^2}{s} -(1-\alpha)\ln s ,
$$
其中 $p=0,p_0,p_1,p_2,2p_l$，对应权为 $\alpha,\lambda_0,\lambda_1,\lambda_2,\zeta$，并在 $p_l$ 处减去 $\zeta$。这些权都非负。各项沿上半空间的竖直测地线或以边界为圆心的半圆测地线都是凸的。直接验证时，竖线取 $s=e^t$，半圆取 $b=b_0+R\tanh(t)\,v_0,\ s=R/\cosh(t)$，其中 $\|v_0\|=1$。对数中的比值是 $A e^t+B e^{-t}$，两系数非负，且不同时为零。$-\ln s$ 同样凸。这样可以从切点找到全局支撑。下面的证明同时覆盖更高维和非高斯的扰动，不依赖双曲几何定理。

**一个投影不等式。** 设 $Z$ 相对标准高斯 $\gamma$ 有有限相对熵，$T_iT_i^\top=I$，$\theta_i\ge0$ 且 $\sum_i\theta_i T_i^\top T_i\preceq I$。则
$$
                 \sum_i\theta_i D(T_i Z\Vert\gamma_i)\le D(Z\Vert\gamma).   \tag{5}
$$
为便于核查，这里给出证明。相对密度 $f$ 先设上下有正的常数界且光滑，取标准高斯平滑
$f_t(x)=\mathbb E f(e^{-t}x+\sqrt{1-e^{-2t}}G)$。它与上述正交投影交换。投影后的对数密度梯度是给定该投影时 $T_i\nabla\ln f_t$ 的条件均值，条件律取 $f_t\,d\gamma$。平方范数取平均并用 Jensen 不等式，投影的加权相对 Fisher 信息之和至多为整体信息。由 $\partial_t f_t=\Delta f_t-x\cdot\nabla f_t$ 和高斯分部积分，
$$
 -\partial_t\int f_t\ln f_t\,d\gamma=\int\|\nabla\ln f_t\|^2 f_t\,d\gamma.
$$
从零到无穷积分即得 (5)，因为平滑后密度趋于一。一般情形截断 $f$ 至 $[1/n,n]$ 再归一化，原相对熵收敛。每次先施加任意小的正时间平滑，导数有界，平滑不增加相对熵。取趋于零的平滑时间，在左端用相对熵下半连续性即可。

**证明引理 2。** 仍用切点的 $b,v$，取前三槽为标准高斯坐标 $Z_{\rm in}$，使 $X_j=p_j^\top Z_{\rm in}$。各标量矩阵都张量乘 $I_m$。对任意实际的 $U$ 定义第四槽
$$
             Z_4=\frac{U-b^\top Z_{\rm in}}{\sqrt v},\qquad
             Z=(Z_{\rm in},Z_4).
$$
对上一段的五个 $p$，取
$$
 t_p=\frac{(b-p,\sqrt v)}{\sqrt{\|b-p\|^2+v}},\qquad
 M=\sum_p\theta_p t_pt_p^\top,\qquad T_p=t_p^\top\otimes I_m .
$$
关键是 $M e_4=e_4$。确实，在切点平方修正为零或 $y_l'=y_l$。故
$$
 \begin{aligned}
 \sum_p\frac{\theta_p}{\|b-p\|^2+v}
 &=\frac{\alpha}{u}+\sum_j\frac{\lambda_j}{y_j}-\frac{3\zeta}{4y_l}=\frac1v,\\
 \sum_p\frac{\theta_p p}{\|b-p\|^2+v}
 &=\sum_j\frac{\lambda_jp_j}{y_j}-\frac{\zeta p_l}{2y_l}=\frac b v .
 \end{aligned}
$$
这两式直接来自 (3) 前的权重定义。其余三个特征值非负，和为 $\operatorname{tr} M-1=\alpha<1$。故 $M\preceq I$。

把 (5) 代入。相对熵中的二阶矩修正完全抵消，因为 $I-M$ 在第四个方向为零，前三槽又是标准高斯。准确说，
$$
 \mathbb E\, Z^\top((I-M)\otimes I_m) Z
                   =m\,\operatorname{tr}(I-M).
$$
剩下的就是实际 $h(U\mid X)$ 相对切点的增加量至多为五项观测熵增加量的带权和。对 $2p_l$ 的观测把 $U-2X_l$ 改写成 $X_l-U/2$，比较时常数消去。切点满足 (3) 的最后一条熵等式与 $\zeta(Y'_l-Y_l)=0$，即得 (4)。证毕。

<a id="s4"></a>

## 4　任意选择顺序的比较

把 (4) 代入 (1)。因 $\sum_j\lambda_j=1$ 且 $\alpha\ge\lambda_j$，四个区间参数中 $t_-$ 恰被付清，其他参数每单位的价格为 $1+\alpha-\lambda_j\ge1$。因此
$$
             x\le f_l s,\qquad (f_l)_j=1+\alpha-\lambda_j .          \tag{6}
$$
程序给出对所有相位都成立的包围
$$
        f_l\in(1.09,1.11)\times(1.47,1.49)\times(1.77,1.79).
$$

先说明怎样取等。令 $A_l$ 表示选编号 2 时用 (6) 右端更新状态的矩阵，其三行是 $f_l+(0,0,1),(1,0,0),(0,1,0)$。在 $s=d^{(l)}$，用一份切点试验，权 $\kappa_l$，只取 $t_-=t^{(l)}$，有 $x=\tau_l$。由 $d^{(l)}$ 的公式，
$$
                A_ld^{(l)}=\tau_l d^{(l+1)}.
$$
同倍放大状态和权即能重复，三步后状态乘 $C_*$。

**线性势。** 设 $p_l$ 是行向量，满足
$$
                p_{l+1}A_l=\Lambda p_l,\qquad (p_0)_0=1 .
$$
具体取 $p_0$ 为 $A_2A_1A_0$ 对应 $C_*$ 的左向量。用第二、三列解两元线性方程，行列式严格为正。第一列的等式由正的右向量 $d^{(0)}$ 保证。再算 $p_2,p_1$。程序给出所有分量在 $(0.999,1.23)$ 内。

用 $B_{l,j}$ 表示选任意 $j$ 时按 (6) 右端更新并重新编号的矩阵。新相位 $l'$ 是 $l$ 在列表 $(j,0,\ldots,\widehat j,\ldots,2)$ 中的位置，从零计。将三种相位分别代入，逐分量有
$$
 p_{l'}B_{l,j}-\Lambda p_l
 \begin{cases}
 <(-0.17,0,0.23),&j=0,\\
 <(0.0001,-0.216,0.222),&j=1,\\
 =(0,0,0),&j=2 .
 \end{cases}                                                         \tag{7}
$$
其中列表的意思是先写 $j$，再按升序写其余两个数。

**比较轨道。** 以足够大的 $(1,1/2,1/4)^\top$ 的倍数逐坐标盖住初值，只需初始总量的四倍作倍数。沿给定的同一选择序列，始终用 (6) 的上界更新，保持逐坐标覆盖，因为矩阵非负。记覆盖状态为 $(a,b',c')^\top$。每步有
$$
             a\ge1.09(b'+c'),\qquad b'\ge c'\ge0.
$$
初值满足，更新后新首项至少是全部旧项之和的 $1.09$ 倍，另两项维持原顺序。若上一步没有选 0，包括初始时，还满足
$$
                  a\le5.4 b',\qquad c'\le b'/1.09 .
$$
这是因为此时新第二项为旧首项，且 $1.11+1.49+1.79+1<5.4$。

用 $V=p_ls$，上一步选了 0 时额外乘 $1.005$，初始不乘。以下逐步比较。

* 若选 2，(7) 给 $V_{\rm new}\le\Lambda V$。
* 若选 0，未加修正的差至多 $-(0.17-0.23/(2\cdot1.09))a$，而 $p_ls\le1.23(1+1/1.09)a$。足以支付新的 $1.005$ 和 $10^{-4}$ 的损失。
* 若选 1 且上一步未选 0，差至多 $(0.00054-0.216+0.222/1.09)b'$，而 $p_ls\le1.23\cdot7.4 b'$。若上一步选了 0，差至多 $0.0061a$，上一步已预留 $0.005\Lambda p_ls$。两种情形都有 $V_{\rm new}\le(1-10^{-4})\Lambda V$。

相乘得 (2)。这个证明不要求真实状态等于覆盖轨道，也不需要真实选择由状态唯一决定。证毕。

<a id="s5"></a>

## 5　结论的边界

定理 1 给的是固定联合高斯输入下的连续预算最优性。不能直接把任意离散表的取值数对数当成这些熵。尤其，带公共线性同余条件的整数表并非独立的高斯样本。笔记 2094 沿原来的整数计数方法只使用本模型给出的可行参数。定理 1 的上界不被用作任意离散表的上界，也不被用作平面弱网的上界。
