# 38hn　同一对列的两个尺度与联合切点费用

[38hi](38hi_shape_secants_for_separated_real_ellipse_returns.md) 的割线定位靠后的第三个交点。[38hm](38hm_dense_terminal_obstruction_with_a_common_cut.md) 说明即使按列选许多末列割线也可能遗漏更便宜的横切点。这里加入一次项，定位前两个交点的平均位置。两种尺度分别落在早列、晚列自己的两次作证之间，允许逐对选择从哪一端付费。

## 1　固定几何设置

沿用 [38hk §2](38hk_terminal_slopes_and_balanced_shape_laws.md) 两个模型及其反射。按离选定端部由近及远的方向取横坐标。对一组同色的两轮私行，较早列 \(i\) 和较晚列 \(l\) 的三个交点 \(r_1<r_2<r_3\) 满足
\[
    L_i\le p_i<r_1<L_l\le p_l<r_2<q_i
                \le R_i<r_3<q_l\le R_l .                         \tag{1}
\]
各列 \(j\) 置 \(d_j=R_j-L_j,\ A_j=p_j-L_j,\ Z_j=q_j-L_j\le\theta d_j\)，\(\theta\) 是充分小的固定正数。除第一列外均有 \(Z_j\ge (1-\theta)A_j/\theta\)。下文 \(A_j\) 是距离，与基表的行真集无关。

椭圆用 \(Q_j=y^2+\gamma_j x^2-c_j x+C_j y+J_j\)，其中 \(c_j=2\gamma_j h_j\)。记 \(\Delta F=F_l-F_i\)，\(s=\Delta\gamma/\Delta C\)。在 \(v=i,l\) 两端分别取 \(L=L_v,\ \kappa_v=-f_v''(L)/2,\ D_v=|L-h_v|,\ \Psi_v(x)=x(D_v+x)\)。令
\[
 \rho_{il;v}=\sigma(s-\kappa_v),\qquad
 H_{il;v}=
 \frac{\Delta c-2L\Delta\gamma-f'_v(L)\Delta C}
      {2(\Delta\gamma-\kappa_v\Delta C)}.                         \tag{2}
\]
\(\sigma=\pm1\) 是反射后左右侧符号。三次函数 \(u_j x^3-3v_j x^2+c_j x+d_j^{\,0}\) 则用 \(s=\Delta v/\Delta u,\ \sigma=1,\ \kappa_v=L,\ \Psi_v(x)=x\)，其中下标 \(v\) 指端点，\(\Delta v\) 只指二次项参数之差。取
\[
 \rho_{il;v}=s-L,\qquad H_{il;v}=
 \frac{\Delta c-6L\Delta v+3L^2\Delta u}{6(\Delta v-L\Delta u)}. \tag{3}
\]
端点、系数和符号均按反射后的坐标代入。两式的分母严格为正，椭圆由 38hi (2)，三次由 \(\Delta u>0\) 和 \(s=(r_1+r_2+r_3)/3>L\)。

**引理 1。** 写 \(z_j=r_j-L,\ e=z_3,\ \delta=\max(|z_1|,|z_2|)\)。两个模型都有
\[
  \delta\le\frac{\theta}{1-\theta}e,\qquad
  \rho_{il;v}\asymp\Psi_v(e),\qquad
  \left|H_{il;v}-\frac{z_1+z_2}{2}\right|
                         \le C\,\frac{\delta^2}{e}.               \tag{4}
\]
常数统一，包括 \(L=h_v\)。

**证明。** 首式由 (1)，第二式由 38hi (2) 或三次韦达。椭圆上令 \(Q_l-Q_i=\Delta C(y-\pi(x))\)，则 \(\pi\) 的二次项系数是 \(-s\)，且在 \(r_1,r_2,r_3\) 同时插值 \(f_v\)。故
\[
 2(s-\kappa_v)H_{il;v}
      =\pi'(L)-f'_v(L)=f_v[r_1,r_2]-f'_v(L)+s(z_1+z_2).
\]
在两根之间积分 \(f'_v\) 的一次泰勒公式，因 \(|f_v'''(x)|\le C(D_v+\delta)\)，有
\[
 \left|f_v[r_1,r_2]-f'_v(L)+\kappa_v(z_1+z_2)\right|
                  \le C\delta^2(D_v+\delta).
\]
除以 \(2|s-\kappa_v|\) 即可。三次时约去首项系数差，直接有
\[
 H_{il;v}=\frac{z_1z_2+z_3(z_1+z_2)}{2(z_1+z_2+z_3)}.
\]
减去两根均值的分子为 \(-z_1^2-z_1z_2-z_2^2\)。证毕。

**推论 2。** 只用每列固定端点及系数便得到
\[
 \begin{split}
 c(p_l-L_i)&\le H_{il;i}\asymp r_2-L_i\le Z_i,\\
 |H_{il;l}|&\le C Z_l,\qquad
 c\Psi_l(A_l)\le\rho_{il;l}\le C\Psi_l(Z_l).
 \end{split}                                                     \tag{5}
\]
第一行在早列用 \(0<z_1<z_2\)。晚列可有 \(z_1<0\)，只取绝对上界，因 \(\delta\le\theta e/(1-\theta),\ e<Z_l\)。不将 \(H_{il;l}\) 当成正数。

## 2　从一端或另一端收费

用 [38hh 定理 1](38hh_multiscale_private_returns_and_fractional_cuts.md) 的一段基表及禁对，\(t\ge3\)，只看端部组。对每个侧别及端部单独作二分图。每组只须登记其第二列 \(i\) 到第三列 \(l\) 的边，也可登记所有早列非首位的对。相同有序列对去重。左端名字和右端名字分别是
\[
 (i,\lfloor\log_2 H_{il;i}\rfloor),\qquad
 (l,\lfloor\log_2\rho_{il;l}\rfloor).                             \tag{6}
\]
各顶点价格为本列权，边价格 \(w_iw_l\)。取顶点或直接买边，要求每边被覆盖，记分图最小总价之和为 \(M\)。可用任意包含所需边的名单建图，新增边的两项须能定义，使用上界时不须验证它们实际成组。

**定理 3。** 在 38hh 的固定基表参数下，\(\tau(\mathcal D)\le C(W+M)\)。每份图的最小价恰是下式最大值，
\[
 \max\sum_{il} x_{il},\qquad 0\le x_{il}\le w_iw_l,\qquad
      \sum_{il:\,b\in\partial(il)} x_{il}\le w_{\mathrm{col}(b)}
                            \quad\text{对每个档顶点 }b .         \tag{7}
\]

**证明。** 两端都可归结到一个递增函数 \(F\)，分别为恒等和 \(\Psi_l\)，满足 \(F(rx)\ge rF(x)\) 对 \(r\ge1\)。若某档中的量 \(Y\) 满足 \(cF(A)\le Y\le CF(Z)\) 且 \(2^k\le Y<2^{k+1}\)，则
\[
      A\le F^{-1}(2^{k+1}/c),\qquad Z\ge F^{-1}(2^k/C).
\]
两个右端由小到大相差至多固定倍数 \(2C/c\)（放宽为 \(c\le1\le C\)）。取 \((1-\theta)/\theta>2C/c\)，则 \([A,Z]\) 必含其中至少一点，否则它严格落在两点之间而比例过小。加回本列 \(L\) 给两刀。这里两列都非首位。购买一条边就直接按 38hh 买该无序对。中段按 38hg 定理 2 分色排除，38hh 给覆盖界。再把源点连左档、右档连汇点，容量取档价，图边从左到右容量取边价。割的源侧右档、汇侧左档及跨割图边给可行购买，任意购买也给不更贵的割。最大流最小割即 (7)。证毕。

因此只需排除一份**双端分档**的超线性流量便足够。与只对晚列的 \(\rho\) 计档不同，许多晚列档可共享一个早列档。反向不能把任意大流量当成困难覆盖的证据，(6) 已丢失同一组的其他列和在其他横标的交叠。

**例。** 在 38hm 给定的两轮表上，每列在第二轮只有一个连续块，第二标记及守卫都在该块内。若一组用到两列，第一轮、第二轮分别来自各自第一块、第二块。每枚椭圆都通过同一个圆弧点 \((x(b),y(b))\)，故 (1) 中必有 \(r_2=x(b)\)。每个早列的 \(H_{il;i}\) 与固定的 \(x(b)-L_i\) 同阶，故只买左档即为 \(O(W)\)。这说明即使末列的候选斜率检验在所有大子族都失败，新估计仍能使用。

## 3　中间列的支撑平面条件

考虑三列 \(j<i<l\)。若对每个中间列 \(i\) 有预定至多 \(P\) 对数 \((\alpha,\beta)\)，每份三列至少一对满足
\[
  c_k-c_i\le \alpha(C_k-C_i)+\beta(\gamma_k-\gamma_i)
                    \qquad(k=j,l),                              \tag{8}
\]
及
\[
 B=(\beta-2L_i)/2,\qquad
 A=\sigma(\alpha+2B\kappa_i-f_i'(L_i))/2\ge0 ,
\]
则本列 \(O(P)\) 刀足够。三次的 (8) 改用 \((u,v)\) 代替 \((C,\gamma)\)，且
\(B=(\beta-6L_i)/6,\ A=(\alpha+\beta L_i-3L_i^2)/6\ge0\)。

事实上，把 (8) 代入 (2) 或 (3)，得
\[
 H_{il;i}\le B+A/\rho_{il;i},\qquad
 H_{ji;i}\ge B+A/\rho_{ji;i}.
\]
由 38hi (3) 或韦达可选固定 \(\chi>0\)，使
\(\rho_{ji;i}\le\chi\Psi_i(d_i)\le\rho_{il;i}\)。于是
\[
    c A_i\le H_{il;i}\le B+\frac{A}{\chi\Psi_i(d_i)}
                      \le H_{ji;i}\le C Z_i .
\]
中间的候选数只依赖本列和所选平面。逐个用第 2 节的两刀即可。这里只需要相应颜色下出现过的伙伴。若换端反射，\(c_i\) 反号，必须重新按反射后自己的条件检查。没有假定任意系数点都有这样的支撑平面。
