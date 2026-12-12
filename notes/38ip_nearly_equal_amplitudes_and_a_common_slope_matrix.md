# 38ip　幅度接近时的长窗估计与共同斜率矩阵

处理 [38io §5](38io_right_end_order_and_curvature_amplitudes.md) 的第三类。固定目标 \(j\) 和该类的一条有序子列 \(E\)。沿序 \(A_v\) 递增而 \(q_v\) 递减。记 \(T_v=q_v-L\)，其中 \(L=L_j^0\)。这里 \(T_v\) 可以远大于 \(d_j\)。沿用同篇 \(H,V,A,\lambda,\Phi,\Psi\)，\(T_2(X)=f_j(L)+f'_j(L)(X-L)-\kappa_j(X-L)^2\)。

## 1　在实际私弦右端取得误差尺度

对任意 \(w<l\) 记 \(\Delta B=B_l-B_w\)，其中 \(B\) 表示任意一个带下标的量。则
\[
 \boxed{\qquad
   0<\Delta A\lesssim V_l/T_l,\qquad
       |\Delta\lambda|\lesssim V_l/(T_l\Psi(T_l)).
       \qquad}                                                     \tag{1}
\]
另有 \(\Delta V\asymp V_l,\ 0<\Delta H\lesssim V_l t_l\)。后两项由 \(A\) 递增及 \(u_l\ge Mt_w\) 直接给出。

**证明。** 先在 38io §3 的推导中把 \(\tau d_j\) 改为 \(\tau b_l\)，其他不变，因 \(p_l-L\le t_l\ll b_l<T_l\)。用 \(P_l(b_l)=\lambda_l\Phi(b_l)\)，\(P_w(b_w)=\lambda_w\Phi(b_w)\)，可把 38io (6) 的相对误差加强为 \(O(t_l/b_l)\)。特别地 \(b_w-b_l\lesssim t_l\)。也可从 38io (6) 的原版本直接得 \(b_w\le2b_l\)，以下仅需这个较弱结论。为避免与共同探针 \(P_v\) 混淆，上述 \(P_v(t)\) 专指 38io §3 的二次式。

令 \(U=T_l,\ T=T_w\)。在 \(z=U,T\) 都有
\[
     c\Psi(z)\le\widehat\Phi(z)/z^2\le C\Psi(z),\qquad
     \widehat\Phi(z)=\Phi(z)-\sigma(f_w-f_j)(L+z).
\]
确实 \(A_w\lesssim\lambda_w\Psi(b_w)\lesssim\lambda_w\Psi(U)\)，故由 (3) 的展开（指 38io）及下弧因子的正下界，\(|f_w-f_j|\lesssim\lambda_w z^2\Psi(z)\)。缩小近圆窗即可。

若 \(\Delta\lambda\le0\)，在 \(U\) 处 \(F_{wl}<0\) 直接给
\[
  \Delta A+|\Delta\lambda|\widehat\Phi(U)/U^2
                      <\Delta V/U-\Delta H/U^2\le V_l/U .
\]
若 \(\Delta\lambda>0\)，在 \(T\) 处 \(F_{wl}>0\)，则
\[
 \Delta\lambda\widehat\Phi(T)/T^2
               <\Delta A-\Delta V/T+\Delta H/T^2\le\Delta A .
\]
取 \(z=\tau U\)，固定小 \(\tau\) 后有 \(p_l<L+z<q_l\)。由
\(\widehat\Phi(z)/z^2\le C(\Psi(z)+A_w)\le C'(\tau+\lambda_w)\Psi(T)\)
可令此上界至多为 \(\widehat\Phi(T)/(2T^2)\)。再用 \(F_{wl}(L+z)<0\)，得到 \(\Delta A\le V_l/z+\Delta A/2\)。这证明 (1)。

## 2　任意外来读数的统一上界

令 \(U_E=\min_{v\in E} T_v,\ t_E=\max_{v\in E}t_v,\ S_E=\max_{v\in E}V_v\)。对图窗内**任意** \(P=(X,Y)\) 及 \(z=X-L\)，有
\[
 \begin{split}
    Q_l(P)-Q_w(P)
         &=\Delta H-\Delta V z+\Delta A z^2
                         +\sigma\Delta\lambda(Y-T_2(X)),\\
   \operatorname{osc}_{v\in E}Q_v(P)
         &\le C S_E\left(t_E+|z|+\frac{z^2}{U_E}
                  +\frac{|Y-T_2(X)|}{U_E\Psi(U_E)}\right)
                       =:\mathcal R_E(P).                         \tag{2}
 \end{split}
\]
这是隐式系数的精确恒等式和 (1)，没有要求 \(P\) 属于任何特定目标。对 [38im (6)](38im_obstruction_to_first_probe_compression.md) 的三个振幅，直接代入 \(P=(t,f_w(t))\) 即可，其中此处的 \(w\) 指接收端前置参考。38il 的升序共同矩阵读取也只要代入 \(P=(P_w,f_w(P_w))\)。若供给、接收间隙都属于本类，\(V\) 随位置递增，故可全部用这种升序读取。

## 3　与选择哪个探针无关的斜率差

对每个晚参考 \(a\) 固定全局最早独占横标 \(P_a\)。定义
\[
    M_{av}= -\left.\frac{d}{dX}Q_v(X,f_a(X))\right|_{X=P_a}.
\]
对角为零。按 \(1,\gamma_v,B_v,C_v\) 展开可知整张矩阵秩至多四。取任意 \(a\in E\) 和任意 \(w<l\) 属于 \(E\)，都有
\[
 \boxed{\qquad
       M_{al}-M_{aw}
        =V_l-V_w+O\left(V_l\,t_E/U_E\right).
       \qquad}                                                     \tag{3}
\]
特别地每行都给出同一严格顺序，且 \(M_{wl}\asymp -M_{lw}\asymp V_l\)。同一行可比较此前、此后以及跨越本名的列。

**证明。** 在 (2) 第一式沿 \(f_a\) 求导。令 \(z_a=P_a-L\in(u_a,t_a)\)。误差至多为
\[
       2|\Delta A|t_E+
       |\Delta\lambda|\,|f_a'(P_a)-T_2'(P_a)|.
\]
Taylor 余项给 \(|f_j'(P_a)-T_2'(P_a)|\lesssim t_E\Psi(t_E)\)。
另一方面，将 \(N_a=(f_j-f_a)(f_j-f_a^-)\) 求导，利用 \(N_a''\asymp A_a\)、\(z_a\le t_a\) 和 \(V_a\asymp A_a t_a\)，得 \(|f_a'-f_j'|(P_a)\lesssim A_a t_a\)。由 \(A\) 递增，最后一名 \(e\) 满足 \(A_a\le A_e\lesssim\lambda_e\Psi(b_e)\lesssim\Psi(U_E)\)。代入 (1) 即 (3)。若 \(a\) 还有别的独占标记在 \(j,a\) 的前两根之间，这些标记全都适用同一估计。

## 4　同名观察下的可累积误差

对固定名字 \(a\)，选它被读入的一个间隙 \(x\)，记其批次为 \(E_x\)。此处对一目标每一保留间隙只建一批。令
\[
    \mathcal I_x=[t_{E_x},U_{E_x}].
\]
这些区间的原点是各自的 \(L_j^0\)，不能直接断言它们按实际横轴分离。可是对任一 \(a\in E_x\)，
\[
   [\,t_{E_x},U_{E_x}/2\,]\ \subset
          (p_{a,j}-P_a,\ q_{a,j}-P_a).
                                                                    \tag{4}
\]
左端由 \(p_{a,j}<L+t_a\) 且 \(P_a>L\)；右端用 \(P_a-L\le t_{E_x}\le\theta U_{E_x}\)。因此对同名 \(a\) 的各次用途，(4) 左侧是**同一长度轴**上的两两不交区间。在任意一个固定正尺度处，所有覆盖该尺度的批次的被读名单两两不交。若每批用 \(k\) 个名字，则同一尺度至多有 \(s/k\) 批。这只控制一次截面，尺度数仍可任意大。

(3) 强于单一批次内部有低秩表达。它要求不同批次中的同一行复用同一组真实读数，并在各自的全部探针上同时满足误差。尚未证明这一要求和 (4) 能把全部批次数界为 \(O(s)\)。
