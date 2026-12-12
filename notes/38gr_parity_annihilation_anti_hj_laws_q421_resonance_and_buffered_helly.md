# 双参数奇偶湮灭与反 Hamilton–Jacobi 坍缩、\(\mathcal Q_{4,2,1}\) 精确共振切口及半凸弧双阈值 Helly 分段

承接 [38gp](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 与 [38gq](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md)，本文向横亘在完整开放问题 2b 面前的**三条核心战线**——**（第一路 / 战线 B）突破半正定二次矩天花板的反 Hamilton–Jacobi 内部嵌套层二元函数律**、**（第二路 / 战线 A）竖切四次极限核 \(\mathcal Q_{4,2,1}\) 的精确共振切口剥离与尾锚反序坍缩**、以及 **（第三路 / 关口 3 接应桥）[38av](38av_compact_semiconvex_data_and_query_arcs.md) 椭圆半凸数据弧四维空间 \(V_f\) 与一般深度一维上 \(k\)-层的双阈值缓冲 Helly 分段定理**——同时发起正面攻坚，建立三大严格定理：

1. **双自由参数奇偶湮灭三点泛函谱系与反 Hamilton–Jacobi 二元函数律的全平面免分块 \(O(1/\varepsilon)\) 坍缩（§1，第一路）**：
   * 在 [38gq 定理 1.1(2)](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 中已证：一旦三维超曲面违反一维 Hamilton–Jacobi 不等式 \(g_b+g_c^2\le 0\)（最典型的极小原型即常数–二次项凸碗 \(d_E=+b_E^2,\ b_E>0\)，其中 \(a_E,c_E\in\mathbb R\) 完全自由），族内必涌现**全实轴一致严格内包链** \(E_{z_\delta}\subsetneq E_{z_0}\)，使得任何开邻域上均不存在半正定二次矩支撑探针 \((S_D,t_D)\)。
   * 本文在正半轴三点 \(0<x_u<x_p<x_v\) 上构造出一组权重严格呈 \((+,-,+)\) 交替的**双自由参数精确湮灭三点线性泛函** \(\mathcal L_{b,d},\mathcal L_{a,c},\mathcal L_{a,d}\)，分别精确消去奇次对 \((x^3,x)\)、偶次对 \((x^2,1)\) 与中间对 \((x^2,x)\)，提取出严格单调递增正核函数 \(\Psi_{\mathrm{even}}(x_u,x_p,x_v)=\frac{x_u x_p x_v}{x_u+x_p+x_v}\)、\(\Phi_{\mathrm{odd}}(x_u,x_p,x_v)=x_u x_p+x_u x_v+x_p x_v\) 与 \(\Pi(x_u,x_p,x_v)=x_u x_p x_v\)。
   * 利用无四圈表 \(|D\cap H|\le 1\) 下的**四守卫内外嵌套配对**（外守卫 \(\{e_3,e_{k-1}\},\{e_4,e_k\}\) 与内守卫 \(\{e_1,e_{k-3}\},\{e_2,e_{k-2}\}\)）及偶次反射不变性，**首次正面击穿全实轴严格内包链障碍**：证明对 \(\mathbb R\) 上**任意凸函数** \(h:\mathbb R\to\mathbb R\)（无需多项式、无需可微、无需单调，全面涵盖 \(d_E=+b_E^2,+b_E^{2k},e^{b_E},|b_E|\)）及**任意单调非增函数** \(h\)（无需凸性），自由奇次参数 \((a_E,c_E)\in\mathbb R^2\) 完全无约束的三参数族 \(\mathcal P_3^{(b,d)}(h)=\{y<a x^3+b x^2+c x+h(b)\}\) 在全平面任意无四圈表上满足精确线性关联界
     \[
       I(S,\mathcal F)\ \le\ 110\,n + 125\,m
     \]
     （单调非增情形下 \(\le 55\,n+117\,m\)），并在全平面任意有限点集上无条件拥有**与 \(h\) 完全无关的绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网、对偶强 \(\varepsilon\)-网与一维上 \(k\)-层包络支配集**！同步导出全平面奇次单调非增律 \(a_E=\psi(c_E)\)（如 \(a_E=-c_E^3,-\sinh c_E\)）、右半平面任意凸律 \(a_E=h(c_E)\) 及任意非凸 S 形单调非减律 \(d_E=\psi(a_E)\)（如 \(d_E=\frac{a_E}{1+|a_E|}\)）的免分块 \(O(1/\varepsilon)\) 坍缩。
2. **竖切四次核 \(\mathcal Q_{4,2,1}\) 的精确共振切口 \(\tau_E^*=2^{-4/3}s_E^{-1/3}\) 全尺度外域单色剥离、\(\frac{343}{125}\) 倍带单色闭合与尾锚反序坍缩锁（§2，第二路）**：
   * 在 \(\mathcal Q_{4,2,1}=\{Y<-s^2 X^4+b X^2-s X+d:X>0,s>0\}\) 上发现**精确韦达共振半径** \(\tau_E^*:=2^{-4/3}s_E^{-1/3}\)（满足 \(16(\tau_E^*)^3=s_E^{-1}\)），通过两条显式五次多项式正性恒等式证明：
     1. **（外半轴 \(X\ge\tau_E^*\) 跨全无界尺度 \(s_E\in(0,\infty)\) 单色零交错）** 因 \((2+\eta)^2(1+(1+\eta)^3)-8(1+\eta)^2\equiv\eta(4+18\eta+19\eta^2+7\eta^3+\eta^4)>0\) 对**一切 \(\eta>0\)** 恒成立，全表外半轴真旗合为**单一颜色**即在任意无四圈表上实现两点私有弦全尺度零交错，无条件拥有绝对常数 \(O(1/\varepsilon)\) 原始强网；
     2. **（内半轴 \(0<X<\tau_E^*\) 在 \(\frac{343}{125}=2.744\) 倍尺度带上的单色零交错与 \(K\)-带 \(O(K/\varepsilon)\) 原始强网）** 因 \(8(1+\eta)^3-(2+\eta)^2(1+(1+\eta)^3)\equiv\eta(4-2\eta-11\eta^2-7\eta^3-\eta^4)>0\) 对一切 \(0<\eta\le\frac{2}{5}\) 恒成立，每一公比 \(\bigl(\frac{7}{5}\bigr)^3=2.744>2\) 的乘法尺度带在整个内半轴 \((0,\tau_E^*)\) 上**无需三倍内壳或公共左窗细分即单色零交错**；从而分布在任意 \(K\) 个宽乘法尺度带（如 \(K\) 个 \(2.744\) 倍带或 \(K\) 个 \(1097\) 倍带）并集内的 \(\mathcal Q_{4,2,1}\) 子族严格染为 \(O(K)\) 种零交错色，无条件拥有 **\(O(K/\varepsilon)\) 原始强 \(\varepsilon\)-网**！
   * 同时建立二阶差商核的无左端八倍窄带界 \(\frac{1}{8X_p X_w^2}<\Phi(X_u,X_p,X_w)<\frac{1}{X_p X_w^2}\)，证明按每列内域倒数第三真点 \(R_E^{(3)}\) 递增排序时，任何伪交点 \((p,D)\) 满足 \(R_{H_R}^{(3)}\ge R_D^{(3)}\) 的右真拥有者 \(H_R\) 必发生 \(32\) 倍上界击穿而被迫严格尺度反转，进而触发真四交替迫使 **\(s_{H_R}<\frac{1}{1097}s_D\)** 且最右真点跃过 \(10.31\tau_D\)。
3. **[38av] 椭圆半凸数据弧四维空间 \(V_f\) 的 \(\frac{3}{4}\) 紧 4-椭圆覆盖定理与一般深度双阈值缓冲 Helly 分段及浅层穿越计费锁（§3，第三路）**：
   * 打通从 \(\mathcal P_3\) 向完整单桶近圆椭圆（关口 3）的传递桥梁：证明在 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 归约出的一维半凸数据弧 \(\Gamma_f=\{(x,f(x)):x\in[0,1]\}\) 上，真实轴平行开椭圆族的覆盖判据精确落入包含常数 \(1\) 的四维线性函数空间 \(V_f=\operatorname{span}\{f(x),x^2,x,1\}\)（无需 Chebyshev 假设！），从而深层阈值 \(k>\frac{3}{4}m\) 下**恒存在至多 \(4\) 枚原真实椭圆**在整个数据弧上支配第 \(k\) 层分数包络并覆盖一切深度 \(\ge k\) 的重数据点（一般 \(D\) 维含常数函数空间在 \(k>\frac{D-1}{D}m\) 下为 \(\le D\) 个原成员）。
   * 针对一般深度 \(1\le k\le m\)，建立**双阈值缓冲 \((k,M_0)\) 自适应 Helly 贪心分段定理**：在每段左端取前 \(M_0\) 名（满足 \(k_{\mathrm{pool}}:=\lfloor\frac{D-1}{D}M_0\rfloor+1\le k\)）组成固定候选池，每当池外闯入全族前 \(k\) 名的入侵者达到 \(q_0:=k-k_{\mathrm{pool}}+1\) 条时切分，得到 \(T\) 次切分（\(T+1\) 段区间），严格证明：
     1. 全域存在大小 **\(|\mathcal N|\le D(T+1)\)**（\(D=4\) 时 \(\le 4(T+1)\)）的原成员子集在全定义域处处支配 \(g_{(k)}(x)\)；
     2. 每一次切分事件 \(t=1,\dots,T\) 在区间 \((x_t,x_{t+1}]\) 内强制消耗至少 **\(q_0(M_0-k+1)\)**（取 \(M_0\approx\frac{5}{4}k,\ D=4\) 时为 \(\Omega(k^2)\)）次位于浅层带 \(r\in[k,M_0]\) 上的排列轮廓向上穿越！

全部定理均由 [`experiments/ellipse_evidence/verify_parity_annihilation_q421_peeling_and_buffered_helly.py`](../experiments/ellipse_evidence/verify_parity_annihilation_q421_peeling_and_buffered_helly.py) 以 100% 精确有理算术（`fractions.Fraction` 与 `int`，含纯有理互素基底 Sturm 序列全实轴开胞腔零盲区认证）核验通过。

---

## 1. 双自由参数奇偶湮灭三点泛函谱系与反 Hamilton–Jacobi 二元函数律坍缩

在 [38gq 定理 1.1](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 中，我们证明了四维三次系数空间 \(\mathbb R^4\) 中的三维超曲面 \(d_E=\Psi(a_E,b_E,c_E)\) 能够用半正定二次矩探针 \((S_D,t_D)\in\mathbb S_+^2\times\mathbb R\) 支撑的充要条件是一维 Hamilton–Jacobi 偏微分不等式 \(\Psi_b+\Psi_c^2\le 0\)；一旦进入反 Hamilton–Jacobi 区域（例如最简凸抛物柱面 \(d_E=+b_E^2,\ b_E>0\)，此时 \(\Psi_b+\Psi_c^2=2b_E>0\)），显式单邻点 \(z_\delta=(a_0,b_0-\delta,c_0)\) 给出 \(f_{z_0}(x)-f_{z_\delta}(x)=\delta x^2+(2b_0\delta-\delta^2)>0\)（\(\forall x\in\mathbb R\)），即**族内存在无限连续严格内包链 \(E_{z_\delta}\subsetneq E_{z_0}\)**，彻底摧毁一切全局线性/半正定泛函暴露性。

本节揭示：在**无四圈关联表** \((S,\mathcal F)\) 上，由于 \(|S\cap E_{z_\delta}\cap E_{z_0}|\le 1\) 自动将严格内包小列的度数锁死在 \(\le 1\)，我们可以跳过四维系数空间的凸包暴露要求，直接在正半轴物理点三元组 \(0<x_u<x_p<x_v\) 上构造**双自由参数精确湮灭线性泛函**！

**引理 1.1（三次多项式的三大双自由参数精确湮灭三点恒等式）。** *对任意满足 \(0<x_u<x_p<x_v\) 的三个正实数及任意实三次多项式 \(g(x)=A x^3+B x^2+C x+D_0\in\mathbb R[x]_{\le 3}\)，记 Vandermonde 正积 \(\Delta(x_u,x_p,x_v):=(x_p-x_u)(x_v-x_u)(x_v-x_p)>0\)，定义以下三个三点线性泛函：*

1. **（奇次湮灭泛函 \(\mathcal L_{b,d}\)：消去 \(A x^3+C x\)）**
   \[
     \mathcal L_{b,d}[x_u,x_p,x_v](g)\ :=\ \frac{x_p x_v(x_v^2-x_p^2)\,g(x_u) \;-\; x_u x_v(x_v^2-x_u^2)\,g(x_p) \;+\; x_u x_p(x_p^2-x_u^2)\,g(x_v)}{(x_u+x_p+x_v)\,\Delta(x_u,x_p,x_v)};
   \]
2. **（偶次湮灭泛函 \(\mathcal L_{a,c}\)：消去 \(B x^2+D_0\)）**
   \[
     \mathcal L_{a,c}[x_u,x_p,x_v](g)\ :=\ \frac{(x_v^2-x_p^2)\,g(x_u) \;-\; (x_v^2-x_u^2)\,g(x_p) \;+\; (x_p^2-x_u^2)\,g(x_v)}{\Delta(x_u,x_p,x_v)};
   \]
3. **（中项湮灭泛函 \(\mathcal L_{a,d}\)：消去 \(B x^2+C x\)）**
   \[
     \mathcal L_{a,d}[x_u,x_p,x_v](g)\ :=\ \frac{x_p x_v(x_v-x_p)\,g(x_u) \;-\; x_u x_v(x_v-x_u)\,g(x_p) \;+\; x_u x_p(x_p-x_u)\,g(x_v)}{\Delta(x_u,x_p,x_v)}.
   \]

*则三个泛函在 \(g(x_u),g(x_p),g(x_v)\) 处的权重符号均严格为 \((+,-,+)\)，且恒成立以下精确代数恒等式：*
\[
  \begin{aligned}
    \mathcal L_{b,d}[x_u,x_p,x_v](g) &\ \equiv\ -\Psi_{\mathrm{even}}(x_u,x_p,x_v)\,B + D_0,
    &&\quad \Psi_{\mathrm{even}}(x_u,x_p,x_v) := \frac{x_u x_p x_v}{x_u+x_p+x_v} > 0, \\[4pt]
    \mathcal L_{a,c}[x_u,x_p,x_v](g) &\ \equiv\ +\Phi_{\mathrm{odd}}(x_u,x_p,x_v)\,A - C,
    &&\quad \Phi_{\mathrm{odd}}(x_u,x_p,x_v) := x_u x_p + x_u x_v + x_p x_v > 0, \\[4pt]
    \mathcal L_{a,d}[x_u,x_p,x_v](g) &\ \equiv\ +\Pi(x_u,x_p,x_v)\,A + D_0,
    &&\quad \Pi(x_u,x_p,x_v) := x_u x_p x_v > 0.
  \end{aligned}
\]
*此外，三个正核函数 \(\Psi_{\mathrm{even}},\Phi_{\mathrm{odd}},\Pi\) 在 \((0,\infty)^3\) 上关于每个变元（特别地关于左、右端点 \(x_u\) 与 \(x_v\)）均**严格单调递增**。*

**证明。** 由 \(0<x_u<x_p<x_v\) 知 \(0<x_u^2<x_p^2<x_v^2\)，故三个分子中 \(g(x_u),g(x_p),g(x_v)\) 的系数依次严格为正、负、正，分母严格为正。逐一核验单项式作用：
* 对 \(\mathcal L_{b,d}\)：分子对 \(g(x)=x^k\) 取值为 \(N_k:=x_p x_v(x_v^2-x_p^2)x_u^k - x_u x_v(x_v^2-x_u^2)x_p^k + x_u x_p(x_p^2-x_u^2)x_v^k\)。当 \(k=1\) 时 \(N_1=x_u x_p x_v[(x_v^2-x_p^2)-(x_v^2-x_u^2)+(x_p^2-x_u^2)]=0\)；当 \(k=3\) 时 \(N_3=x_u x_p x_v[x_u^2(x_v^2-x_p^2)-x_p^2(x_v^2-x_u^2)+x_v^2(x_p^2-x_u^2)]=0\)；当 \(k=2\) 时 \(N_2=x_u x_p x_v[x_u(x_v^2-x_p^2)-x_p(x_v^2-x_u^2)+x_v(x_p^2-x_u^2)]=-x_u x_p x_v\,\Delta(x_u,x_p,x_v)\)；当 \(k=0\) 时 \(N_0\) 是关于 \((x_u,x_p,x_v)\) 的 \(4\) 次齐次全反对称多项式，故必整除于 \(3\) 次反对称积 \(\Delta(x_u,x_p,x_v)\) 并商以 \(1\) 次对称线性式 \(c(x_u+x_p+x_v)\)，令 \(x_u=0\) 比对 \(x_p x_v(x_v^2-x_p^2)=c(x_p+x_v)x_p x_v(x_v-x_p)\) 得 \(c=1\)，除以分母即得 \(-\Psi_{\mathrm{even}}B+D_0\)。
* 对 \(\mathcal L_{a,c}\)：此即关于偶变量 \(Z=x^2\) 的二阶差商 \((x_v^2-x_u^2)\,g_Z[x_u^2,x_p^2,x_v^2]\) 乘以正因子，对 \(1\) 与 \(x^2\) 显然为零；对 \(g(x)=x\) 分子为 \(x_u(x_v^2-x_p^2)-x_p(x_v^2-x_u^2)+x_v(x_p^2-x_u^2)=-\Delta(x_u,x_p,x_v)\)；对 \(g(x)=x^3\) 分子为 \(5\) 次全反对称多项式，令 \(x_u=0\) 比对 \(x_v^3 x_p^2 - x_p^3 x_v^2 = x_p^2 x_v^2(x_v-x_p)=\Phi_{\mathrm{odd}}(0,x_p,x_v)\Delta(0,x_p,x_v)\) 且跨项满足对称齐次度 \(2\)（无平方项，因对单变量最高 \(3\) 次，除以 \(\Delta\) 中最高 \(2\) 次仅含各变量至多 \(1\) 次，唯一 \(2\) 次无平方对称多项式即 \(x_u x_p+x_u x_v+x_p x_v\)），除以 \(\Delta\) 即得 \(\Phi_{\mathrm{odd}}A-C\)。
* 对 \(\mathcal L_{a,d}\)：此即 \(x_u x_p x_v\) 乘以 \(\tilde h(x):=\frac{g(x)-D_0}{x}=A x^2+B x+C\) 在 \(x_u,x_p,x_v\) 上的标准二阶差商再加上 \(D_0\) 留数项，直接展开对 \(x,x^2\) 为零，对 \(1\) 为 \(+1\)，对 \(x^3\) 为 \(+x_u x_p x_v\)。
* 单调性：对 \(x_u,x_p,x_v>0\)，\(\Phi_{\mathrm{odd}}\) 与 \(\Pi\) 显然关于各变元严格递增；对 \(\Psi_{\mathrm{even}}\)，其倒数 \(\Psi_{\mathrm{even}}^{-1}=\frac{1}{x_p x_v}+\frac{1}{x_u x_v}+\frac{1}{x_u x_p}\) 关于各正变元严格递减，故 \(\Psi_{\mathrm{even}}\) 关于各正变元严格递增。证毕。\(\square\)

现在利用引理 1.1 正面攻克反 Hamilton–Jacobi 二元函数律家族！

**定理 1.2（反 Hamilton–Jacobi 常数–二次项任意凸律与单调律的全平面免分块 \(O(1/\varepsilon)\) 坍缩）。** *设 \(h:\mathbb R\to\mathbb R\) 为实轴上的函数，且满足以下两个条件之一：*
* **（I 类：任意凸函数，含全部反 Hamilton–Jacobi 递增凸碗）** *\(h\) 在 \(\mathbb R\) 上为凸函数（无需多项式、无需可微或有界导数、无需单调，例如 \(h(b)=+b^2,\ +b^{2k},\ e^b,\ |b|\)）；*
* **（II 类：任意单调非增函数，无需凸凹假设）** *\(h\) 在 \(\mathbb R\) 上单调非增（即 \(b_1<b_2\implies h(b_1)\ge h(b_2)\)）。*

*考虑奇次系数 \((a_E,c_E)\in\mathbb R^2\) 完全自由的三次下方域族*
\[
  \mathcal P_3^{(b,d)}(h)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2 : y < a x^3 + b x^2 + c x + h(b)\bigr\}\ :\ a,b,c\in\mathbb R\Bigr\}.
\]
*则：*
1. **（全平面无四圈表精确线性关联界）** *对全平面 \(\mathbb R^2\) 上任意 \(n\) 个点 \(S\) 与 \(m\) 枚列 \(\mathcal F\subseteq\mathcal P_3^{(b,d)}(h)\)，若 \((S,\mathcal F)\) 无四圈，则总真关联数满足*
   \[
     I(S,\mathcal F)\ \le\ \begin{cases}
       110\,n + 125\,m, & \text{若 }h\text{ 为任意凸函数（I 类）},\\[2pt]
       55\,n + 117\,m,  & \text{若 }h\text{ 单调非增（II 类）}.
     \end{cases}
   \]
2. **（原始、对偶与一维上 \(k\)-层绝对常数 \(O(1/\varepsilon)\) 强网）** *\(\mathcal P_3^{(b,d)}(h)\) 在全平面任意有限点集上的原始强 \(\varepsilon\)-网、对偶强 \(\varepsilon\)-网以及整条实轴 \(\mathbb R\) 上的一维上 \(k\)-层包络支配集大小均不超过绝对常数倍 \(C_0/\varepsilon\)（\(C_0\) 与函数 \(h\) 完全无关）！*

**证明。** 将平面点集按横坐标符号无损拆为三块：右开半平面 \(S_+:=S\cap\{x>0\}\)（\(n_+=|S_+|\)）、左开半平面 \(S_-:=S\cap\{x<0\}\)（\(n_-=|S_-|\)）与纵轴 \(S_0:=S\cap\{x=0\}\)（\(n_0=|S_0|\)，满足 \(n_++n_-+n_0=n\)）。
* 在纵轴 \(S_0\) 上，判定简化为 \(y<h(b_E)\)：若某列在 \(S_0\) 上含 \(\ge 2\) 个点，则拥有最大 \(h(b_E)\) 的列将与任何其他含 \(\ge 2\) 个 \(S_0\)-点的列共享最低的两个点而产生四圈 \(C_4\)！故至多只有 \(1\) 列在 \(S_0\) 上含 \(\ge 2\) 个点（至多 \(n_0\) 个点），其余 \(m-1\) 列各至多含 \(1\) 个点，即 \(I(S_0,\mathcal F)\le n_0+m\)。
* 在左开半平面 \(S_-\) 上，作保无四圈双射反射 \((x,y)\mapsto(\tilde x,y):=(-x,y)\in(0,\infty)\times\mathbb R\)。由于 \(x^2=(-\tilde x)^2=+\tilde x^2\) 与 \(1\) 均为**偶单项式**，原不等式精确化为
  \[
    y\ <\ (-a)\tilde x^3 + b\,\tilde x^2 + (-c)\tilde x + h(b),
  \]
  依然严格属于**同一个** \(\mathcal P_3^{(b,d)}(h)\)！因此左开半平面 \(S_-\) 的关联上界与右开半平面 \(S_+\) 完全同式。

下证右开半平面 \(S_+\subset(0,\infty)\times\mathbb R\) 上的关联界。在任何无四圈子表 \((S_+,\mathcal F_0)\)（\(m_0=|\mathcal F_0|\)）中，先剥除在 \(\mathcal F_0\) 中行度 \(\le 1\) 的点（损失 \(\le n_+\) 枚关联）；对剩余行度 \(\ge 2\) 的点，假若存在两点 \(p\ne q\) 具有相同横坐标 \(x_p=x_q\)（不妨设 \(y_p\le y_q\)），则包含上方点 \(q\) 的至少 \(2\) 列必然同时包含正下方点 \(p\)，构成四圈矛盾！故剩余 \(n_+'\le n_+\) 个点的正横坐标严格互异，按递增序排为 \(0<x_1<x_2<\cdots<x_{n_+'}\)。同时注意：若两异列满足 \(b_D=b_H\)，则 \(h(b_D)=h(b_H)\)，差多项式 \((f_D-f_H)(x)=(a_D-a_H)x^3+(c_D-c_H)x=x\bigl((a_D-a_H)x^2+(c_D-c_H)\bigr)\) 在 \((0,\infty)\) 上**至多有 \(1\) 个正实根**，绝不可能在任何 \(0<x_u<x_p<x_v\) 三点上呈现 \((+,-,+)\) 严格双变号！

**情形 A（单调非增区间：\(\mathcal F_{\mathrm{dec}}\subseteq\mathcal F\)，满足 \(b_1<b_2\implies h(b_1)\ge h(b_2)\)）。** 将 \(\mathcal F_{\mathrm{dec}}\)（记列数 \(m_1\)）按 \(b_1\le b_2\le\cdots\le b_{m_1}\) 排序。对每列 \(D\)，若真点数 \(\le 4\) 则全部剥除；若真点数 \(k\ge 5\)（真点 \(e_1<\cdots<e_k\)），剥除首尾各 **\(2\) 个**守卫 \(\{e_1,e_2\}\) 与 \(\{e_{k-1},e_k\}\)（全表损失 \(\le 4m_1\)），在 \([e_3,e_{k-2}]\) 画竖直秩线段；每行从最左真列 \(H_L\) 至最右真列 \(H_R\) 画水平秩线段。反设网格交点 \((p,D)\) 为伪交点（\(p\notin D\)，\(e_3\le p\le e_{k-2}\)，且存在左真拥有者 \(H_L\ni p\) 满足 \(b_{H_L}\le b_D\)）：由 \(|D\cap H_L|\le 1\)，在左对 \(\{e_1,e_2\}\) 与右对 \(\{e_{k-1},e_k\}\) 中可各取一点 \(u\in\{e_1,e_2\}\setminus H_L\) 与 \(v\in\{e_{k-1},e_k\}\setminus H_L\)，满足 \(0<x_u<x_p<x_v\) 且 \((f_D-f_{H_L})(x_u)>0,\ (f_D-f_{H_L})(x_p)<0,\ (f_D-f_{H_L})(x_v)>0\)。这首先排除 \(b_{H_L}=b_D\)，故严格有 \(b_{H_L}<b_D\)（从而 \(b_D-b_{H_L}>0\) 且单调非增给出 \(h(b_D)-h(b_{H_L})\le 0\)）。然而施用引理 1.1(1) 的 \(\mathcal L_{b,d}\) 却给出：
\[
  0\ <\ \mathcal L_{b,d}[x_u,x_p,x_v](f_D-f_{H_L})
  \ =\ -\Psi_{\mathrm{even}}(x_u,x_p,x_v)\,(b_D-b_{H_L}) + \bigl(h(b_D)-h(b_{H_L})\bigr)\ <\ 0,
\]
直接矛盾！故网格严格零伪交点，由 [Chalermsook–Orgo–Zarsav 定理 3](https://doi.org/10.4230/LIPIcs.GD.2025.21) 得 \(I(S_+,\mathcal F_{\mathrm{dec}})\le n_+ + 54(n_++m_1)+4m_1 = 55n_++58m_1\)。这直接给出 II 类的全平面界 \(55(n_++n_-)+116m+n_0+m\le 55n+117m\)。

**情形 B（单调非减且凸区间：\(\mathcal F_{\mathrm{inc}}\subseteq\mathcal F\)，\(h\) 在该区间上单调非减且凸）。** 将 \(\mathcal F_{\mathrm{inc}}\)（记列数 \(m_2\)）按 \(b_1\le b_2\le\cdots\le b_{m_2}\) 排序。对每列 \(D\)，剥除首尾各 **\(4\) 个**守卫 \(\{e_1,e_2,e_3,e_4\}\) 与 \(\{e_{k-3},e_{k-2},e_{k-1},e_k\}\)（全表损失 \(\le 8m_2\)），在 \([e_5,e_{k-4}]\)（当 \(k\ge 9\)）画竖直秩线段；每行从最左真列 \(H_L\) 至最右真列 \(H_R\) 画水平秩线段。反设网格交点 \((p,D)\) 为伪交点（\(p\notin D\)，\(e_5\le p\le e_{k-4}\)，且存在 \(H_L,H_R\ni p\) 满足 \(b_{H_L}\le b_D\le b_{H_R}\)）：
1. **对左真列 \(H_L\)（配对外侧大守卫）**：两对互不相交的外侧大守卫 \(\{e_3,e_{k-1}\}\) 与 \(\{e_4,e_k\}\) 均属于 \(D\)。由 \(|D\cap H_L|\le 1\)，其中至少有一对 \(\{u,v\}\subset D\setminus H_L\)，满足 \(x_{e_3}\le x_u<x_p<x_{e_{k-1}}\le x_v\)。施用 \(\mathcal L_{b,d}(f_D-f_{H_L})>0\) 排除 \(b_{H_L}=b_D\)，故严格有 \(b_{H_L}<b_D\)；除以 \(b_D-b_{H_L}>0\)，结合凸函数左导数割线不等式 \(\frac{h(b_D)-h(b_{H_L})}{b_D-b_{H_L}}\le h'_-(b_D)\) 与引理 1.1 中 \(\Psi_{\mathrm{even}}\) 的严格单调递增性，得：
   \[
     h'_-(b_D)\ \ge\ \frac{h(b_D)-h(b_{H_L})}{b_D-b_{H_L}}\ >\ \Psi_{\mathrm{even}}(x_u,x_p,x_v)\ \ge\ \Psi_{\mathrm{even}}(x_{e_3},\,x_p,\,x_{e_{k-1}}).
   \]
2. **对右真列 \(H_R\)（配对内侧小守卫）**：两对互不相交的内侧小守卫 \(\{e_1,e_{k-3}\}\) 与 \(\{e_2,e_{k-2}\}\) 中必有一对 \(\{u',v'\}\subset D\setminus H_R\)，满足 \(0<x_{u'}\le x_{e_2}<x_p<x_{v'}\le x_{e_{k-2}}\)。施用 \(\mathcal L_{b,d}(f_D-f_{H_R})>0\) 排除 \(b_{H_R}=b_D\)，故严格有 \(b_{H_R}>b_D\)；除以 \(b_D-b_{H_R}<0\)，结合凸函数右导数割线不等式 \(h'_+(b_D)\le\frac{h(b_{H_R})-h(b_D)}{b_{H_R}-b_D}\) 与 \(\Psi_{\mathrm{even}}\) 的严格单调递增性，得：
   \[
     h'_+(b_D)\ \le\ \frac{h(b_{H_R})-h(b_D)}{b_{H_R}-b_D}\ <\ \Psi_{\mathrm{even}}(x_{u'},x_p,x_{v'})\ \le\ \Psi_{\mathrm{even}}(x_{e_2},\,x_p,\,x_{e_{k-2}}).
   \]
3. **联立导出严格矛盾**：对任意凸函数恒有 \(h'_-(b_D)\le h'_+(b_D)\)，然而由 \(x_{e_2}<x_{e_3}\) 与 \(x_{e_{k-2}}<x_{e_{k-1}}\) 及 \(\Psi_{\mathrm{even}}\) 的严格单调递增性：
   \[
     \Psi_{\mathrm{even}}(x_{e_3},\,x_p,\,x_{e_{k-1}})\ <\ h'_-(b_D)\ \le\ h'_+(b_D)\ <\ \Psi_{\mathrm{even}}(x_{e_2},\,x_p,\,x_{e_{k-2}})\ <\ \Psi_{\mathrm{even}}(x_{e_3},\,x_p,\,x_{e_{k-1}}),
   \]
   矛盾！故情形 B 同样严格零伪交点，满足 \(I(S_+,\mathcal F_{\mathrm{inc}})\le 55n_++62m_2\)。

对 I 类任意凸函数 \(h:\mathbb R\to\mathbb R\)，存在分界点 \(b_*\in[-\infty,+\infty]\)（取 \(\inf\{b:h'_+(b)>0\}\)），使 \(h\) 在 \((-\infty,b_*]\cap\mathbb R\) 上单调非增（情形 A，列数 \(m_1\)）、在 \((b_*,\infty)\cap\mathbb R\) 上单调非减且凸（情形 B，列数 \(m_2\)，\(m_1+m_2=m\)）。相加得 \(I(S_+,\mathcal F)\le 110n_++62m\)，左半平面同理 \(\le 110n_-+62m\)，加纵轴 \(n_0+m\) 得 \(I(S,\mathcal F)\le 110n+125m\)。最后由 [38t](38t_regular_incidence_obstruction.md) 与 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的无四圈近正则高核等价定理（当最小度 \(d>235(1+B_0)\) 时直接违背 \(d n\le 110n+125 B_0 n\)），立得原始强网、对偶强网与一维上 \(k\)-层支配的统一绝对常数 \(O(1/\varepsilon)\) 上界。证毕。\(\square\)

完全对称地将引理 1.1(2)–(3) 的 \(\mathcal L_{a,c}\) 与 \(\mathcal L_{a,d}\) 代入上述二守卫/四守卫机器，立得姐妹推论：

**推论 1.3（奇次跨对律 \(a_E=\phi(c_E)\) 与首末单调律 \(d_E=\psi(a_E)\) 的免分块线性坍缩）。**
1. **（全平面任意单调非增奇次律 \(a_E=\psi(c_E)\)）** *若 \(\psi:\mathbb R\to\mathbb R\) 单调非增（无需凸凹或多项式，如 \(a_E=-c_E^3,-\sinh c_E,-e^{c_E}\)，注意反射 \(x\mapsto -x\) 将 \((a,c)\) 变为 \((-a,-c)\) 保持单调非增不变！），且 \((b_E,d_E)\in\mathbb R^2\) 完全自由，则全平面无四圈表满足 \(I(S,\mathcal F)\le 55n+117m\)，并拥有绝对常数 \(O(1/\varepsilon)\) 原始/对偶强网。*
2. **（半平面任意凸奇次律 \(a_E=h(c_E)\)）** *若 \(h:\mathbb R\to\mathbb R\) 为任意凸函数（\((b_E,d_E)\in\mathbb R^2\) 完全自由），则在右开半平面 \((0,\infty)\times\mathbb R\) 上无四圈表满足 \(I(S_+,\mathcal F)\le 110n_++62m\)（由 \(\mathcal L_{a,c}\) 对 \(h\) 非增段用二守卫、对 \(h\) 严格递增凸段用内小外大四守卫导出 \(\Phi_{\mathrm{odd}}(x_{e_3},x_p,x_{e_{k-1}})<\frac{1}{h'_+(c_D)}\le\frac{1}{h'_-(c_D)}<\Phi_{\mathrm{odd}}(x_{e_2},x_p,x_{e_{k-2}})\) 矛盾！）；对称地在左开半平面 \((-\infty,0)\times\mathbb R\) 上任意凹函数 \(a_E=\theta(c_E)\) 满足 \(I(S_-,\mathcal F)\le 110n_-+62m\)，均拥有绝对常数 \(O(1/\varepsilon)\) 强网。*
3. **（半平面任意非凸单调首末律 \(d_E=\psi(a_E)\)）** *在右开半平面 \((0,\infty)\times\mathbb R\) 上，对**任意单调非减**函数 \(\psi:\mathbb R\to\mathbb R\)（无需凸性，如非凸有理 S 形曲线 \(d_E=\frac{a_E}{1+|a_E|}\)、立方根 \(d_E=a_E^{1/3}\)，\((b_E,c_E)\in\mathbb R^2\) 完全自由），由 \(\mathcal L_{a,d}(f_D-f_H)=(x_u x_p x_v)(a_D-a_H)+(\psi(a_D)-\psi(a_H))>0\) 禁止一切 \(a_{H_R}\ge a_D\) 的右真列刺穿假洞，无四圈表满足 \(I(S_+,\mathcal F)\le 55n_++58m\) 并拥有绝对常数 \(O(1/\varepsilon)\) 强网（左开半平面上对任意单调非增 \(\psi\) 同理）。*

---

## 2. 竖切四次核 \(\mathcal Q_{4,2,1}\) 的精确共振切口剥离、宽带闭合与尾锚反序锁

转向第二路（战线 A）：考察椭圆凸二次形状律竖切极限核 \(\mathcal Q_{4,2,1}=\bigl\{E_{(s,b,d)}=\{(X,Y)\in(0,\infty)\times\mathbb R : Y < -s^2 X^4 + b X^2 - s X + d\} : s>0,\ b,d\in\mathbb R\bigr\}\)。对每列定义**精确韦达共振切点**
\[
  \tau_E^*\ :=\ 2^{-4/3}\,s_E^{-1/3}\ \approx\ 0.39685\,s_E^{-1/3}
  \qquad\Bigl(\text{即 }16\,(\tau_E^*)^3 = \frac{1}{s_E}\Bigr).
\]

**定理 2.1（精确共振切点 \(\tau_E^*\) 的全尺度外域单色零交错定理与 \(\frac{343}{125}\) 倍尺度带闭合定理）。** *在任意无四圈表 \((S,\mathcal F)\)（\(\mathcal F\subseteq\mathcal Q_{4,2,1}\)）上，将每列真点在共振点 \(\tau_E^*=2^{-4/3}s_E^{-1/3}\) 处二分：*

1. **（外半轴 \(X_q\ge\tau_E^*\) 跨全无界尺度 \(s_E\in(0,\infty)\) 的单色零交错）** *在全无界参数域 \(s_E\in(0,\infty)\) 上，外半轴子表 \(\mathcal I_{\ge\tau^*}:=\{(q,E):q\in E,\ X_q\ge\tau_E^*\}\) 中**任意两列的私有两点弦严格零交错**！因此外半轴查询族 \(\{E\cap\{X\ge\tau_E^*\}:E\in\mathcal Q_{4,2,1}\}\) 在全平面任意有限点集上无条件拥有**绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网**。*
2. **（内半轴 \(0<X_q<\tau_E^*\) 在 \(\frac{343}{125}=2.744\) 倍尺度带上的单色零交错与 \(K\)-带 \(O(K/\varepsilon)\) 原始强网）** *对任意基准尺度 \(S_0>0\)，在公比 \(\bigl(\frac{7}{5}\bigr)^3=\frac{343}{125}=2.744>2\) 的乘法尺度带 \(s_E\in[S_0,\ \frac{343}{125}S_0]\) 上，内半轴子表 \(\mathcal I_{<\tau^*}:=\{(q,E):q\in E,\ 0<X_q<\tau_E^*\}\) 中**任意两列的私有两点弦同样严格零交错**！因此，凡参数 \(s_E\) 落在任意 \(K\) 个宽乘法尺度带（无论是 \(K\) 个 \(2.744\) 倍带，还是 \(K\) 个 \(1097\) 倍带）并集内的 \(\mathcal Q_{4,2,1}\) 子族，无条件拥有 **\(O(K/\varepsilon)\) 原始强 \(\varepsilon\)-网**！*

**证明。** 任取两列 \(E_i,E_j\in\mathcal F\)。若 \(s_i=s_j\)，边界差关于 \(X^2\) 仿射，在 \((0,\infty)\) 上至多单交，绝无私有两点弦交错。下设 \(0<s_i<s_j\)，则 \(\tau_j^*<\tau_i^*\)，记 \(X_{\min}:=\tau_j^*>0\)，\(\tau_i^*=(1+\eta)X_{\min}\)，其中 \(\eta:=\bigl(\frac{s_j}{s_i}\bigr)^{1/3}-1>0\)。若两列的私有两点弦 \((l_i,u_i)\subset E_i\setminus E_j\) 与 \((l_j,u_j)\subset E_j\setminus E_i\) 交错（四个端点在原未截断函数上严格交替变号），则差四次式在 \((0,\infty)\) 上必有三个互异正实根 \(0<r_1<r_2<r_3\) 满足 [38go 定理 3.1(1)](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)：
\[
  (r_1+r_2)(r_1+r_3)(r_2+r_3)\ =\ \frac{1}{s_i+s_j}
  \ =\ \frac{1}{\frac{1}{16(1+\eta)^3 X_{\min}^3} + \frac{1}{16 X_{\min}^3}}
  \ =\ \frac{16(1+\eta)^3}{1+(1+\eta)^3}\,X_{\min}^3.
\]
1. **外半轴（\(l_i,u_i\ge\tau_i^*=(1+\eta)X_{\min}\) 且 \(l_j,u_j\ge\tau_j^*=X_{\min}\)）**：无论交错顺序为 \(l_i<l_j<u_i<u_j\) 还是 \(l_j<l_i<u_j<u_i\)，首先最小根满足 \(r_1>\min(l_i,l_j)\ge X_{\min}\)；其次较小尺度列 \(E_i\) 的左端点 \(l_i\) 至晚排在第二位，故第二根与第三根必然严格位于 \(l_i\) 右侧：\(r_3>r_2>l_i\ge(1+\eta)X_{\min}\)！于是 \(r_1+r_2>(2+\eta)X_{\min}\)，\(r_1+r_3>(2+\eta)X_{\min}\)，\(r_2+r_3>2(1+\eta)X_{\min}\)，三者相乘得
   \[
     (r_1+r_2)(r_1+r_3)(r_2+r_3)\ >\ 2(1+\eta)(2+\eta)^2\,X_{\min}^3.
   \]
   计算该下界与精确韦达值之差：因**五次多项式全正系数恒等式**
   \[
     (2+\eta)^2\bigl(1+(1+\eta)^3\bigr) - 8(1+\eta)^2
     \ \equiv\ \eta\,\bigl(4 + 18\eta + 19\eta^2 + 7\eta^3 + \eta^4\bigr)\ >\ 0
     \qquad(\forall\eta>0)
   \]
   对一切 \(\eta\in(0,\infty)\) 无条件成立，立得 \(2(1+\eta)(2+\eta)^2 > \frac{16(1+\eta)^3}{1+(1+\eta)^3}\)，矛盾！
2. **内半轴（\(l_i,u_i<\tau_i^*=(1+\eta)X_{\min}\) 且 \(l_j,u_j<\tau_j^*=X_{\min}\)，带跨度 \(1<\frac{s_j}{s_i}\le\frac{343}{125}\iff 0<\eta\le\frac{2}{5}\)）**：因当 \(X\to+\infty\) 时 \(G_i(X)-G_j(X)\to+\infty\)，四个私有端点的交替序只能是 `j, i, j, i`（即 \(0<l_j<r_1<l_i<r_2<u_j<r_3<u_i\)），故前两根满足 \(0<r_1<r_2<u_j<X_{\min}\)，第三根满足 \(r_3<u_i<(1+\eta)X_{\min}\)。于是 \(r_1+r_2<2X_{\min}\)，\(r_1+r_3<(2+\eta)X_{\min}\)，\(r_2+r_3<(2+\eta)X_{\min}\)，三者相乘得
   \[
     (r_1+r_2)(r_1+r_3)(r_2+r_3)\ <\ 2(2+\eta)^2\,X_{\min}^3.
   \]
   计算精确韦达值与该上界之差：由代数恒等式
   \[
     8(1+\eta)^3 - (2+\eta)^2\bigl(1+(1+\eta)^3\bigr)
     \ \equiv\ \eta\,\bigl(4 - 2\eta - 11\eta^2 - 7\eta^3 - \eta^4\bigr),
   \]
   当 \(0<\eta\le\frac{2}{5}\) 时，括号内 \(\ge 4 - \frac{4}{5} - \frac{44}{25} - \frac{56}{125} - \frac{16}{625} = \frac{604}{625} > 0\)，故 \(\frac{16(1+\eta)^3}{1+(1+\eta)^3} > 2(2+\eta)^2\)，同样矛盾！

由此，分布在 \(K\) 个 \(\frac{343}{125}\) 倍尺度带内的任何 \(\mathcal Q_{4,2,1}\) 子族，其全部真关联被划分为 **\(1\) 种全局外色 + \(K\) 种带内色 = \(K+1\) 种私有弦零交错颜色**（对 \(K\) 个 \(1097\) 倍带则为 \(7K+1\) 种颜色）；在 [38t](38t_regular_incidence_obstruction.md) 的无四圈平衡高核归约下，对占至少 \(\frac{1}{K_{\mathrm{col}}}md\) 枚真旗的主导色施 \(1/d\)-整迹抽样，由无交错外平面弦图边数上界 \(2n-3\) 立得最小度上界 \(d=O(K_{\mathrm{col}})\)，故拥有 \(O(K/\varepsilon)\) 原始强 \(\varepsilon\)-网。证毕。\(\square\)

进一步，针对跨任意多尺度的内域子表 \(\mathcal I_3=\{(q,E):q\in E,\ 0<X_q<\tau_E=\frac{1}{8}s_E^{-1/3}\}\)，我们建立不依赖左守卫位置的尾锚反序指数坍缩锁：

**命题 2.2（无左端八倍窄带界与尾锚 \(R_E^{(3)}\) 排序下的右拥有者 \(1097\) 倍反序坍缩锁）。**
1. **（无左端八倍窄带界）** *对一切 \(0<X_u<X_p<X_w\)，二阶差商核 \(\Phi(X_u,X_p,X_w)=\frac{1}{(X_u+X_p)(X_u+X_w)(X_p+X_w)}\) 恒满足与左端 \(X_u\) 完全无关的双边锁：*
   \[
     \frac{1}{8\,X_p\,X_w^2}\ <\ \Phi(X_u,X_p,X_w)\ <\ \frac{1}{X_p\,X_w^2}.
   \]
2. **（尾锚 \(R_E^{(3)}\) 排序的右拥有者指数坍缩）** *在无四圈表 \((S,\mathcal F)\) 的内域 \(\mathcal I_3\) 中（设已剥除度 \(\le 1\) 行使正横坐标严格递增），对每列 \(E\)（\(|I_3(E)|=k_E\ge 6\)）记其倒数第三个内域真点的横坐标为尾锚 \(R_E^{(3)}:=X_{e_{k_E-2}(E)}<\tau_E\)，并剥除每列在 \(\mathcal I_3\) 中的首 \(3\) 点与末 \(3\) 点得核心子表 \(\mathcal I_3^{\star}\)。若将所有列按尾锚 \(R_E^{(3)}\) 非减排序，则对列 \(D\) 在 \(\mathcal I_3^{\star}\) 竖段内的任意假洞 \(p\notin D\)（紧邻真隙 \(e_t(D)<p<e_{t+1}(D)\)）及行 \(p\) 在 \(\mathcal I_3^{\star}\) 中满足 \(R_{H_R}^{(3)}\ge R_D^{(3)}\) 的**任一右真拥有者** \(H_R\ni p\)：*
   * *必发生严格尺度反转 \(s_{H_R}<s_D\)（假若 \(s_{H_R}\ge s_D\)，则 \(32\) 倍余量直接矛盾）；*
   * *更强地，\((D,H_R)\) 必形成原未截断四次函数的真四交替 `D, H_R, D, H_R`，从而迫使 **\(s_{H_R} < \frac{1}{1097}\,s_D\)** 且 \(H_R\) 的最右内域真点严格跃过 \((8\sqrt{2}-1)\tau_D > 10.31\,\tau_D\)！*

**证明。** (1) 由 \(X_p<X_u+X_p<2X_p\)、\(X_w<X_u+X_w<2X_w\) 与 \(X_w<X_p+X_w<2X_w\) 相乘取倒数立得。(2) 因 \(p\) 在 \(D\) 的核心段 \([e_4(D),e_{k_D-3}(D)]\) 内，紧贴 \(p\) 右侧的 \(e_{t+1}(D)<e_{t+2}(D)\) 满足 \(X_p<X_{e_{t+2}(D)}\le X_{e_{k_D-2}(D)}=R_D^{(3)}\le R_{H_R}^{(3)}<\tau_{H_R}=\frac{1}{8}s_{H_R}^{-1/3}\)。由 \(|D\cap H_R|\le 1\)，在左守卫对 \(\{e_1(D),e_{t+1}(D)\}\) 与 \(\{e_2(D),e_{t+2}(D)\}\) 中取一对 \(\{u,v\}\subset D\setminus H_R\)（满足 \(X_u<X_p<X_v\le X_{e_{t+2}(D)}\le R_{H_R}^{(3)}\)）：
* 假若 \(s_{H_R}\ge s_D\)，由 \((s_D-s_{H_R})(\Phi(X_u,X_p,X_v)-(s_D+s_{H_R}))>0\) 知 \(s_{H_R}>s_D\) 且
  \[
    s_{H_R}\ >\ \frac{1}{2}\Phi(X_u,X_p,X_v)\ >\ \frac{1}{16\,X_p\,X_v^2}\ \ge\ \frac{1}{16\,X_p\,(R_{H_R}^{(3)})^2}\ >\ \frac{1}{16\,(R_{H_R}^{(3)})^3},
  \]
  但 \(R_{H_R}^{(3)}<\frac{1}{8}s_{H_R}^{-1/3}\implies s_{H_R}<\frac{1}{512\,(R_{H_R}^{(3)})^3}\)，产生 \(32\) 倍严格矛盾！故必有 \(s_{H_R}<s_D\)。
* 此时 \(H_R\) 在 \(R_{H_R}^{(3)}\ge R_D^{(3)}\ge X_v\) 右侧尚有最后两个内域真点 \(z_2<z_3\in I_3(H_R)\)（满足 \(X_v\le R_{H_R}^{(3)}<X_{z_2}<X_{z_3}<\tau_{H_R}\)）；由 \(|D\cap H_R|\le 1\)，\(\{z_2,z_3\}\) 中至少有一点 \(w_*\in E_{H_R}\setminus E_D\)。四点 \(0<X_u<X_p<X_v<X_{w_*}\) 满足 \(u,v\in E_D\setminus E_{H_R}\)（\(X_v<\tau_D\)）且 \(p,w_*\in E_{H_R}\setminus E_D\)（\(X_{w_*}<\tau_{H_R}\)），由 [38gq 定理 3.1(2)](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 立得 \(X_{w_*}>r_3>(8\sqrt{2}-1)\tau_D>10.31\tau_D\) 及 \(\frac{s_D}{s_{H_R}}>(8\sqrt{2}-1)^3>1097\)。证毕。\(\square\)

---

## 3. [38av] 椭圆半凸数据弧四维空间 \(V_f\) 的 4-覆盖定理与双阈值缓冲 Helly 分段

在第三路上，我们将 \(\mathcal P_3\) 的一维上 \(k\)-层 Helly–Carathéodory 工具无损推广至一般 \(D\) 维含常数函数空间，直接接通 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 完整单桶椭圆归约出的一维半凸数据弧，并给出任意深度 \(1\le k\le m\) 的自适应双阈值分段与浅层穿越计费定理。

**定理 3.1（一般 \(D\) 维含常数函数空间及 [38av] 椭圆半凸数据弧的紧致 Helly 覆盖与双阈值缓冲分段定理）。** *设 \(I\subseteq\mathbb R\) 为任意非空区间，\(V\subset C(I)\) 为包含常数函数 \(1\) 的 \(D\) 维（\(D\ge 2\)）实线性连续函数空间，\(\mathcal G=\{g_1,\dots,g_m\}\subset V\) 为 \(m\) 个函数，记 \(g_{(k)}(x)\) 为逐点第 \(k\) 大函数值。则：*

1. **（一般空间 \(\frac{D-1}{D}\) 紧阈值与 [38av] 半凸弧真实椭圆的 4-覆盖定理）** *凡整数 \(k>\frac{D-1}{D}m\)（即 \(D(m-k)<m\)），恒存在单条凸包虚拟函数 \(g_*\in\operatorname{conv}(\mathcal G)\) 及大小 **\(|\mathcal N|\le D\)** 的原子集 \(\mathcal N\subseteq\mathcal G\)，在整个 \(I\) 上处处满足 \(\max_{g\in\mathcal N}g(x)\ge g_*(x)\ge g_{(k)}(x)\)。特别地，对任意一维连续函数图 \(\Gamma_f=\{(x,f(x)):x\in I\}\)（如 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 的半凸数据弧，**无需 \(f\) 为多项式**）及任意 \(m\) 枚轴平行开椭圆 \(\mathcal E=\{E_1,\dots,E_m\}\)，定义 \(g_{E_i}(x):=-C_{E_i}f(x)-q_{E_i}x^2-B_{E_i}x-J_{E_i}\in V_f:=\operatorname{span}\{f(x),x^2,x,1\}\)（\(\dim V_f\le 4\)），则当 \(k>\frac{3}{4}m\) 时，**恒存在至多 \(4\) 枚原真实椭圆** \(\mathcal N\subseteq\mathcal E\) 在整个 \(I\) 上满足 \(\max_{E\in\mathcal N}g_E(x)\ge g_{(k)}(x)\)，从而命中 \(\Gamma_f\) 上一切被至少 \(k\) 枚椭圆包含的重数据点！*
2. **（任意深度 \(1\le k\le m\) 的双阈值缓冲 \((k,M_0)\) 自适应 Helly 分段与浅层穿越计费锁）** *设 \(1\le k\le m\)，任选缓冲池规模 \(M_0\in\{k,\dots,m\}\) 使得池内 Helly 门槛 \(k_{\mathrm{pool}}:=\bigl\lfloor\frac{D-1}{D}M_0\bigr\rfloor+1\le k\)，记单段入侵容限后的切分触发阈值为 \(q_0:=k-k_{\mathrm{pool}}+1\ge 1\)。设 \(\mathcal G\) 中任意两异函数在 \(I\) 上仅在孤立点处相等。从 \(I\) 左端起执行**双阈值缓冲贪心扫描**：在当前段左起点（或首个开胞腔）取排名前 \(M_0\) 的函数集作为固定候选池 \(\mathcal P_t\)（\(|\mathcal P_t|=M_0\)），向右推进直至首次遇到某点 \(x_{t+1}^+\) 使池外闯入全族前 \(k\) 名的函数集合 \(\mathcal A_t:=\{g\in\mathcal G\setminus\mathcal P_t : g(x_{t+1}^+)\ge g_{(k)}(x_{t+1}^+)\}\) 达到 \(|\mathcal A_t|\ge q_0\)，在此分界点 \(x_{t+1}\) 切开并以 \(x_{t+1}^+\) 的前 \(M_0\) 名开启下一段 \(\mathcal P_{t+1}\)。设共发生 \(T\ge 0\) 次切分，将 \(I\) 划分为 \(T+1\) 个闭子区间 \(I_0,I_1,\dots,I_T\)。则：*
   * **（分段 \(D\)-代表覆盖上界）** *每一段 \(I_t\) 上均存在候选池 \(\mathcal P_t\) 内的至多 \(D\) 个原函数支配全族 \(g_{(k)}(x)\)，故并集 \(\mathcal N=\bigcup_{t=0}^T\mathcal N_t\subseteq\mathcal G\) 满足 **\(|\mathcal N|\le D(T+1)\)**（在 \(\mathcal P_3\) 与 \(V_f\) 上为 \(\le 4(T+1)\)），且在整个 \(I\) 上处处满足 \(\max_{g\in\mathcal N}g(x)\ge g_{(k)}(x)\)！*
   * **（浅层带 \([k,M_0]\) 轮廓向上穿越二次计费锁）** *每一次切分事件 \(t\in\{1,\dots,T\}\) 在子区间 \((x_{t-1},x_t^+]\) 内，强制使至少 \(q_0\) 条池外入侵函数从严格低于第 \(M_0\) 层轮廓 \(g_{(M_0)}\) 连续爬升至不低于第 \(k\) 层轮廓 \(g_{(k)}\)，从而在浅层带 \(r\in\{k,k+1,\dots,M_0\}\) 的各层排列轮廓上合计产生至少*
     \[
       U_{\mathrm{shallow}}(I)\ \ge\ T\cdot q_0\,(M_0 - k + 1)
     \]
     *次净向上穿越！（特别地，当 \(D=4,\ k\ge 16\) 时，取 \(M_0=\bigl\lfloor\frac{9}{8}k\bigr\rfloor\)，则 \(k_{\mathrm{pool}}\le\frac{27}{32}k+1\)，\(q_0\ge\frac{5}{32}k-1=\Theta(k)\) 且 \(M_0-k+1\ge\frac{1}{8}k=\Theta(k)\)，即**每次切分强制消耗 \(\Omega(k^2)\) 个位于浅层带 \([k,\frac{9}{8}k]\) 上的轮廓穿越顶点**！）*

**证明。**
*第 1 步（一般 \(D\) 维含常数空间与椭圆半凸数据弧传递）。* 取 \(V\) 的一组含常数基 \(\{\phi_1(x),\dots,\phi_{D-1}(x),1\}\)（当 \(\dim V=D'<D\) 时结论对更小的 \(D'\) 更强）。将 [38gq 定理 2.1](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 证明中的矩向量 \((x^3,x^2,x,1)\) 替换为 \((\phi_1(x),\dots,\phi_{D-1}(x),1)\)：固定离散概率测度的 \(D-1\) 阶广义矩 \(\sum_r\mu_r\phi_j(x_r)=m_j\)（\(1\le j\le D-1\)）与 \(\sum_r\mu_r=1\) 恰有 \(D\) 条线性等式，故最大化 \(\sum_r\mu_r g_{(k)}(x_r)\) 的基本最优解至多支撑于 \(D\) 个点 \(Z\subset I\)；因 \(D(m-k)<m\)，鸽巢原理给出某个 \(g_{i^*}\) 在 \(Z\) 上处处 \(\ge g_{(k)}\)，由 Farkas 引理与紧致性聚点给出全区间 \(I\) 上的 \(g_*\in\operatorname{conv}(\mathcal G)\)；第二阶段固定 \(g_*\) 在 \(\phi_1,\dots,\phi_{D-1}\) 上的 \(D-1\) 个坐标加上 \(\sum_i\lambda_i=1\)（共 \(D\) 条等式）最大化常数项坐标，基本最优解恰支撑于 \(|\mathcal N|\le D\) 个原函数且常数项不降！对于曲线 \(\Gamma_f\) 上的轴平行开椭圆 \(E=\{y^2+q_E x^2+B_E x+C_E y+J_E<0\}\)，注意 \((x,f(x))\in E\iff g_E(x)>f(x)^2\)；若点 \((x_0,f(x_0))\) 被至少 \(k\) 枚椭圆包含，则至少 \(k\) 个 \(g_{E_i}(x_0)>f(x_0)^2\)，即 \(g_{(k)}(x_0)>f(x_0)^2\)，故 \(\max_{E\in\mathcal N}g_E(x_0)\ge g_{(k)}(x_0)>f(x_0)^2\implies\exists E\in\mathcal N\) 使 \((x_0,f(x_0))\in E\)！

*第 2 步（双阈值缓冲分段覆盖与浅层穿越计费）。* 在每一段 \(I_t\) 内部的任意无交点开胞腔点 \(x\) 处，池外闯入全族前 \(k\) 名的函数条数严格 \(<q_0=k-k_{\mathrm{pool}}+1\)（即至多 \(k-k_{\mathrm{pool}}\) 条）。由于全族在 \(x\) 处至少有 \(k\) 个函数值 \(\ge g_{(k)}(x)\)，扣除至多 \(k-k_{\mathrm{pool}}\) 个池外函数后，固定候选池 \(\mathcal P_t\) 中**至少有 \(k-(k-k_{\mathrm{pool}})=k_{\mathrm{pool}}\) 个函数在 \(x\) 处取值 \(\ge g_{(k)}(x)\)**！这意味着在整个开区间（及由连续性延拓的闭区间 \(I_t\)）上，候选池 \(\mathcal P_t\) 自身的第 \(k_{\mathrm{pool}}\) 大包络满足 \(g_{(k_{\mathrm{pool}})}^{\mathcal P_t}(x)\ge g_{(k)}(x)\)（\(\forall x\in I_t\)）。又因 \(k_{\mathrm{pool}}=\lfloor\frac{D-1}{D}M_0\rfloor+1>\frac{D-1}{D}|\mathcal P_t|\)，对子族 \(\mathcal P_t|_{I_t}\) 应用结论 (1)，立得 \(\mathcal N_t\subseteq\mathcal P_t\)（\(|\mathcal N_t|\le D\)）在 \(I_t\) 上处处支配 \(g_{(k_{\mathrm{pool}})}^{\mathcal P_t}\ge g_{(k)}\)，全区间并集大小 \(\le D(T+1)\)。

最后考察第 \(t\) 次切分（\(1\le t\le T\)）：记该段起点开胞腔代表点为 \(x_t^{\mathrm{start}}\)，触发切分的新开胞腔代表点为 \(x_t^+\)。对触发集 \(\mathcal A_t\subseteq\mathcal G\setminus\mathcal P_{t-1}\)（\(|\mathcal A_t|\ge q_0\)）中的每一函数 \(g\in\mathcal A_t\) 与浅层带中的每一整数层级 \(r\in\{k,k+1,\dots,M_0\}\)：
* 在起点 \(x_t^{\mathrm{start}}\) 处，因 \(g\notin\mathcal P_{t-1}\)（\(\mathcal P_{t-1}\) 为 \(x_t^{\mathrm{start}}\) 处严格前 \(M_0\) 名），必有 \(g(x_t^{\mathrm{start}}) < g_{(M_0)}(x_t^{\mathrm{start}})\le g_{(r)}(x_t^{\mathrm{start}})\)，即连续差函数 \(\delta_{g,r}(x):=g(x)-g_{(r)}(x)\) 在 \(x_t^{\mathrm{start}}\) 处严格为负；
* 在切分后点 \(x_t^+\) 处，因 \(g\in\mathcal A_t\)，必有 \(g(x_t^+)\ge g_{(k)}(x_t^+)\ge g_{(r)}(x_t^+)\)，即 \(\delta_{g,r}(x_t^+)\ge 0\)！

由介值定理，每一对 \((g,r)\in\mathcal A_t\times\{k,\dots,M_0\}\) 在区间 \((x_t^{\mathrm{start}},x_t^+]\) 内至少发生一次从 \(\delta_{g,r}<0\) 到 \(\delta_{g,r}=0\)（并在孤立交点条件下进入 \(\ge 0\)）的第 \(r\) 层轮廓向上穿越事件；不同区间 \((x_t^{\mathrm{start}},x_t^+]\) 互不重叠（因下一段起点即取在 \(x_t^+\)），对 \(t=1,\dots,T\) 求和即得总向上穿越次数 \(\ge T\cdot q_0(M_0-k+1)\)。证毕。\(\square\)

---

## 4. 精确有理算术验证总结

核验脚本 [`experiments/ellipse_evidence/verify_parity_annihilation_q421_peeling_and_buffered_helly.py`](../experiments/ellipse_evidence/verify_parity_annihilation_q421_peeling_and_buffered_helly.py) 全程以 100% 精确有理算术（`fractions.Fraction` 与 `int`）完成了三大模块的零误差检验：

1. **模块 1（引理 1.1、定理 1.2 & 推论 1.3）**：在 \(500\) 组随机有理三次多项式与正三点上 \(100\%\) 核验 \(\mathcal L_{b,d},\mathcal L_{a,c},\mathcal L_{a,d}\) 恒等式与正核单调性；在违反 Hamilton–Jacobi 条件的凸二次碗 \(d_E=+b_E^2\)（\(b_E>0\)，列度 \(9\sim 11\) 且每列含真实内部假洞）、奇次非增律 \(a_E=-c_E^3\) 与非凸有理 S 形单调律 \(d_E=\frac{a_E}{1+|a_E|}\) 的 \(220\) 点无四圈表上，逐格核验四守卫/二守卫横竖秩网格 \(100\%\) 零伪交点。
2. **模块 2（定理 2.1 & 命题 2.2）**：精确核验共振五次多项式正性恒等式、跨 \(10^{12}\) 倍 \(s\)-尺度的外半轴 \(X\ge 2^{-4/3}s_E^{-1/3}\) 零交错、\(\frac{343}{125}=2.744\) 倍尺度带内半轴 \(0<X<2^{-4/3}s_E^{-1/3}\) 单色零交错，以及无左端八倍窄带界与尾锚 \(R_E^{(3)}\) 排序右拥有者 \(32\) 倍反序击穿锁。
3. **模块 3（定理 3.1）**：在非多项式有理半凸数据弧 \(y=\frac{1}{2}x+\frac{x^2}{1+|x|}\) 上核验 \(16\) 枚真实近圆开椭圆（\(k=13>12\)）由 \(\le 4\) 枚原椭圆 \(100\%\) 覆盖全部重弧点；在 \(m=32,k=16<\frac{3}{4}m\) 的多峰有理三次族上，用纯有理互素基底 + Sturm 序列提取全实轴全部无交点开胞腔，零盲区认证双阈值缓冲 \((16,18)\) 贪心分段选出的 \(\le 4(T+1)\) 条原曲线在整条实轴 \(\mathbb R\) 上处处支配 \(f_{(16)}(x)\)，且浅层穿越次数严格达标。
