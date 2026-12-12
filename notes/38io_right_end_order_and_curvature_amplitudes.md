# 38io　同一目标的晚参考，右端顺序与曲率幅度

沿用 [38il](38il_common_private_probes_and_interval_localization.md)。给定一色，在同一目标 \(j\) 上取前后两个晚位置，依次记参考为 \(w,l\)。不要求在同一保留间隙。用它们**本次**原私弦的横标 \(p_w,q_w,p_l,q_l\)，有
\[
            p_w<p_l< R_j^0<\min(q_w,q_l).
\]
左部还包含充分的空挡，见 [38id (1)](38id_three_derivatives_and_reusable_reference_forests.md)。以下的“同侧”按反射后的轴侧理解，正侧为 \(\sigma=+1\)，负侧为 \(\sigma=-1\)。

## 1　结论

置 \(L=L_j^0\)，\(d_j=R_j^0-L\)，
\[
 \lambda_v=\sigma(C_v-C_j)>0,\quad
 A_v=\gamma_v-\gamma_j-\kappa_j(C_v-C_j)>0,\quad
 \kappa_j=-f_j''(L)/2,\qquad v=w,l .
\]
把 \(j,v\) 三个交点减去 \(L\)，依次写为 \(u_v<t_v<b_v\)。于是
\[
   t_w\le u_l/M,\quad t_l\le\theta d_j,\quad
   b_v>d_j,\quad L+b_v<q_v .
\]
\(M\) 可任意预定。存在绝对常数 \(C_0\)，对充分小的 \(\theta\) 和充分大的 \(M\)，同时有以下蕴含。

1. 若 \(q_w<q_l\)，则 \(\lambda_w<\lambda_l,\ A_w<A_l\)，且 \(d_l\ge(1-\theta)d_w/\theta\)。
2. 若 \(q_l<q_w\)，则 \(b_l<b_w\)，且
\[
      A_l\le(1+C_0 t_l/d_j)A_w,\qquad
      \lambda_l\le(1+C_0 t_l/d_j)\lambda_w.                       \tag{1}
\]
3. 若 \(A_l\le A_w\)，则 **\(\lambda_l<\lambda_w\)**，并且 \(L_l^0,R_l^0\) 均在 \((p_w,q_w)\) 内。同侧右方不能再有只命中 \(l\) 而不命中 \(w\) 的真行。特别地，\(d_l<\theta d_w\)，选中标记从最早至最晚的整段也在其中。

结论 3 包含幅度相等。仅知 \(q_l<q_w\) 时不能把本次右端当作同名的最后一次。结论 1 与 2 的重叠精度体现在从幅度反推顺序时，\(1<A_l/A_w\le 1+C_0 t_l/d_j\) 仍未判定。

## 2　交错时的严格顺序

若 \(q_w<q_l\)，则 \(w,l\) 自身也是一对两轮私弦。由 [38hi (1)–(3)](38hi_shape_secants_for_separated_real_ellipse_returns.md)，\(\sigma(C_l-C_w)>0\) 且 \(R_w^0<q_l\)，\(L_l^0<q_w\)，给出宽度关系。令 \(s_{ab}=(\gamma_b-\gamma_a)/(C_b-C_a)\)。对 \(j,w\) 与 \(w,l\) 分别在共同的 \(w\) 上读割线，有
\[
  0<\sigma(s_{jw}-\kappa_w)\le C\theta\Psi_w(d_w),\qquad
    \sigma(s_{wl}-\kappa_w)\ge c\Psi_w(d_w).
\]
因此 \(\sigma(s_{wl}-s_{jw})>0\)，再用 \(\sigma(s_{jw}-\kappa_j)>0\)，
\[
     A_l-A_w=(C_l-C_w)(s_{wl}-\kappa_j)>0.                        \tag{2}
\]
这里不要求 \(j,w,l\) 本来就在一个组里。

## 3　嵌套时的连续比较

若 \(q_l<q_w\)，则 \(f_l>f_w\) 于整个 \([p_l,q_l]\)。否则在 \(p_w,p_l\)、中间、\(q_l,q_w\) 得到四次零点计数，中间仅相切也按重数计。具体地，把 \(Q_l-Q_w\) 限制在 \(w\) 的上弧，其三阶导数为常数倍 \(f_w'''\)，在该轴侧内部严格定号，或差式本身是非零二次以内多项式。两者均不允许上述情形。取 \(X=L+b_l\)，因 \(p_l<X<q_l\) 且 \(f_j(X)=f_l(X)>f_w(X)\)，已过 \(j,w\) 第二根，故 \(b_l<b_w\)。三根以后不能再交的论证在下段给出共同轴侧。

写 \(D=|L-h_j|,\ \Psi(t)=t(D+t)\)，在 \(0\le t\le q_w-L\) 上设
\[
   \Phi(t)=-\sigma\big(f_j(L+t)-f_j(L)-t f_j'(L)+\kappa_j t^2\big).
\]
有
\[
   \Phi(t)\asymp t^2\Psi(t),\qquad
   N_v(t)=Q_v(L+t,f_j(L+t))
        =H_v-V_vt+A_vt^2-\lambda_v\Phi(t).                        \tag{3}
\]
正侧全段在 \(j\) 的轴侧。负侧在 \(j,w\) 前两根间取斜率相等点 \(\xi\)。近圆紧窗中 \(h_j-\xi\ge(h_w-\xi)/2\)，而 \(h_w-\xi\ge(1-\theta)d_w\)、\(q_w-\xi\le2\theta d_w\)，故 \(q_w<h_j\)。这也保证第三根以后到 \(q_w\) 不再交。沿本侧有 \(\Phi''(t)=2\sigma(\kappa_j(L+t)-\kappa_j)\asymp\Psi(t)\)，积分两次即得第一式。第二式直接由两枚椭圆的隐式系数展开，\(H,V\) 沿用 [38ii (1)–(2)](38ii_anchor_coordinates_and_localized_cancellation.md)。

先控制右端的幅度差。令
\[
 P_v(t)=H_v-V_vt+A_v t^2,\qquad
   H_v\asymp A_vu_vt_v,\quad V_v\asymp A_vt_v.
\]
对 \(T=q_w-L\)，有 \(P_v(T)=A_vT^2(1+O(t_v/T))\)，且 \(A_w\lesssim\lambda_w\Psi(T)\)。后者由 \(N_w(b_w)=0\)、\(T>b_w\) 及 (3) 得到。在 \(T\) 处 \(w\) 独占最高，故
\[
 0<F_{wl}(q_w)
     =P_l(T)-P_w(T)-(\lambda_l-\lambda_w)\widehat\Phi(T),
 \quad
 \widehat\Phi(t)=\Phi(t)-\sigma(f_w-f_j)(L+t).                    \tag{4}
\]
\(\widehat\Phi(T)\asymp\Phi(T)\)，因为 \(0<f_w-f_j\lesssim\lambda_w\Phi(T)\)，可将整个近圆窗取到 \(\lambda_w\) 一致充分小。若 \(A_l\le A_w\)，则 \(P_l(T)<P_w(T)\)。确实 \(P_l(T)/A_l\le T^2-c t_lT\)，\(P_w(T)/A_w\ge T^2-Ct_wT\)，只需先取小 \(\theta\)，再取大 \(M\)。故 (4) 立即给出 \(\lambda_l<\lambda_w\)。

**幅度上界。** 先设 \(\lambda_l\le\lambda_w\)。在 \(t=b_l\) 用 \(N_l=0<N_w\)，得
\[
        (A_l-A_w)b_l^2
         <(V_l-V_w)b_l+H_w-H_l
         \le C(A_l+A_w)t_l b_l .
\]
若 \(\lambda_l>\lambda_w\)，令 \(\Delta A=A_l-A_w,\ \Delta\lambda=\lambda_l-\lambda_w\)。由 (4)
\[
    0<\Delta\lambda\,\widehat\Phi(T)/T^2
       <\Delta A+C(A_l+A_w)t_l/T .                               \tag{5}
\]
另取固定小 \(\tau>0\)，令 \(z=\tau d_j\)，取 \(\theta\ll\tau\)，则 \(p_l<L+z<q_l\)。有
\[
   \frac{\widehat\Phi(z)}{z^2}
    \le C(\Psi(z)+A_w)
    \le C'(\tau+\lambda_w)\Psi(T)
    \le \frac12 \frac{\widehat\Phi(T)}{T^2}.
\]
第一步用 \(0<f_j-f_w\lesssim A_w z^2\)，第二步用 (3) 及 \(b_w<T\)。依次取小 \(\tau\)、近圆参数窗和 \(\theta\)。将 \(F_{wl}(L+z)<0\) 代入与 (4) 相同的恒等式，再用 (5)，得到
\[
     \Delta A\le C_\tau(A_l+A_w)t_l/d_j+\Delta A/2.
\]
两种情况都可吸收右侧的小项，得到 (1) 的第一式。把第一式送回 (5)，再用 \(A_w\lesssim\lambda_w\Psi(T)\)，得到第二式。这一步不能直接把 \(f_j-f_l\) 和 \(f_j-f_w\) 换成两枚隐式值后比较大小。

## 4　幅度不增时的同侧标记

由 §2–3，此时 \(q_l<q_w\) 且 \(\lambda_l<\lambda_w\)。若仍有 \(q_w\) 右方同侧 \(l\) 的一枚真行不属于 \(w\)，则 \(Q_l-Q_w\) 在两条上弧上，于 \(p_w,p_l,q_w\) 和该行的符号均依次为 \(+,-,+,-\)。正侧沿 \(w\) 计算，负侧沿 \(l\) 计算，确保所用上弧在四点的全跨度内都没有跨过水平切线。三阶导数符号为 \(-\sigma(C_l-C_w)>0\)，与四点三阶差商为负矛盾。若 \(R_l^0\ge q_w\)，则在其后的两枚右守卫中至少一枚不属于 \(w\)，因为原表无四圈。故 \(R_l^0<q_w\)。另一端已有 \(p_w<L_l^0\)，于是
\[
                [L_l^0,R_l^0]\subset(p_w,q_w),\qquad
                           d_l<\theta d_w .
\]
首锚以前的两枚左守卫没有被计入这个结论。右锚以后的非共真守卫仍受上面的右端约束。

## 5　三种长列序

沿 \(j\) 有足够多所选晚位置时，可以先固定任意长的子序列，落入以下三种情形之一。给每对位置按 \(A_l\le A_w\)、\(A_l>A_w\) 且 \(q_w<q_l\)、\(A_l>A_w\) 且 \(q_l<q_w\) 着三色，对固定长度用有限 Ramsey 定理即可。也可两次取单调子列，先对幅度取弱减或严格增，严格增时再对右端取单调。

* 第一类是严格嵌套。\(A\) 弱减，\(\lambda\) 严格减，所有后名的**整个锚段**都在每个前名当前的私弦内。
* 第二类是严格交错。\(A,\lambda\) 都严格增，各支撑宽度逐次增大至少 \((1-\theta)/\theta\) 倍，且全部参考弦本身就是一个交错组。
* 第三类仍是本次右端逆序，但 \(A\) 严格增。整批首末幅度之比至多 \(1+C_0\theta\)，且任意后名前名的 \(\lambda\) 比值至多 \(1+C_0\theta\)。更强的是，由 \(b_l<b_w\) 和 \(N_v(b_v)=0\)，
\[
     \frac{\lambda_l}{\lambda_w}
       =\frac{A_l}{A_w}
           \frac{\Phi(b_w)/b_w^2}{\Phi(b_l)/b_l^2}
                (1+O(t_l/d_j)).
\]
写 \(\Phi(t)/t^2=\int_0^1(1-u)\Phi''(ut)\,du\)，由曲率公式在 \([0,b_w]\) 上有
\((\Phi(t)/t^2)'\gtrsim D+t\)。正侧直接求导，负侧限制积分到 \(1/4\le u\le1/2\) 即有下界，因 \(b_w\le D\)。故 \(\Phi(b_w)/b_w^2\) 与 \(\Phi(b_l)/b_l^2\) 的比值介于 1 与 \(1+O(t_l/d_j)\) 之间，并且
\[
   \boxed{\quad 1< b_w/b_l\le 1+O(t_l/d_j),\qquad
        \lambda_l/\lambda_w=1+O(t_l/d_j).\quad}                   \tag{6}
\]
这里使用了 (1) 对每一对分别成立，误差不沿链相乘。于是第三类必须同时压近幅度、实际纵中心差和第三根，不能仅凭三次交替任意指定这三项。

这些子列可在每一间隙分别提取，损失的常数在抽样之前确定。上述切分没有给出三类各自的全表线性计数。
