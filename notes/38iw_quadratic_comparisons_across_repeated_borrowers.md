# 38iw　同一参考跨组复用时的二次式、根距与分离变量

[38iv](38iv_two_independent_orders_and_vanishing_relative_slopes.md) 允许两轮排列独立指定，那里没有任何跨组复用。本篇直接处理同名的多次借用。在 [38if](38if_repeated_late_references_force_large_cross_losses.md) 的按幅度归一化之外，改按**纵中心差**归一化，会精确消去根式。所得二次式的较大根不只按次序排列，其间距还能一致分成早、晚两项的乘积。

## 1　输入与只用列系数的二次式

固定同色晚参考 \(w\)。按 \(w\) 的本次原私弦顺序排列不同借用者 \(i=1,\ldots,m_w\)。用 \(L=L_w^0\)、\(z=X-L\)，设每对 \(i,w\) 的三根减去 \(L\) 后为
\[
               -u_i<0<a_i<b_i,\qquad
   u_i,a_i\le\delta b_i,\qquad b_i<a_k\quad(i<k),\quad
                    \delta=\theta/(1-\theta).                    \tag{1}
\]
这里 \(u_i>0\)，与从目标锚点读的 \(u\) 不同。前一项小量约束来自 [38hi (4)](38hi_shape_secants_for_separated_real_ellipse_returns.md)，后一项来自不同用途的原开弦不交且第二、三根严格在各自弦内。还可用来自不同交错组的较早参考作 \(i\)，只需每次都取 \(w\) 的不同弦。下文常数与表和次数无关，\(\theta\) 充分小。

定义
\[
 \lambda_i=\sigma(C_w-C_i)>0,\quad
 S_i=\sigma(s_{iw}-\kappa_w)\asymp \Psi_w(b_i),\qquad
 T_i(X)=\frac{(\gamma_w-\gamma_i)X^2+(B_w-B_i)X+J_w-J_i}
                  {\lambda_i}.
\]
由 [38hi (2)](38hi_shape_secants_for_separated_real_ellipse_returns.md)，有 \(0<S_i/S_k\le C\delta\) 对每个 \(i<k\) 成立。对这些下标记
\[
 \begin{split}
 G_i(z)&=(Q_w-Q_i)(X,f_w(X))/\lambda_i
             =T_i(X)+\sigma f_w(X),\\
 D_{ik}(z)&=G_i(z)-G_k(z)=T_i(X)-T_k(X).
 \end{split}                                                       \tag{2}
\]
因此 \(D_{ik}\) 是开口向下的严格二次式，二次项系数为 \(S_i-S_k\)。若从实际横坐标读，两根可直接用 \(T_i-T_k\) 求得。无需输入数据行、横锚或上弧高度。以下写 \(v_{ik}\) 表示其中较大根减去 \(L\) 后的相对坐标。

## 2　每个旧借用者都定位到同一枚第二根附近

对每个 \(i<k\)，
\[
 \boxed{\qquad
      b_i<v_{ik}<a_k,\qquad
      \frac{a_k-v_{ik}}{a_k-b_i}
        \asymp
        \frac{\Psi_w(a_k)}{\Psi_w(b_k)}
                     \frac{a_k}{a_k+u_k}\ \lesssim\ \delta .
            \qquad}                                               \tag{3}
\]
特别地，如果 \(k\) 的保留间隙是 \((x_k,y_k)\)，全部较大根 \(L+v_{ik}\) 都在这一间隙内。这里不声称根在 \(w\) 的本次私弦内。(1) 未给本次私弦左标到本次第二根的相对距离下界。

**证明。** 在 \([0,\theta d_w]\) 上，设
\[
  H(z)=2\sigma(\kappa_w(L+z)-\kappa_w)\asymp\Psi_w(z),\qquad
                          G_i''(z)=2S_i-H(z).
\]
在 \([ -u_i,a_i]\) 上亦有
\[
            G_i''(z)=2S_i(1+O(\delta)),                          \tag{4}
\]
因为 \(|H(z)|\lesssim |z|(|L-h_w|+|z|)\)，负向只需绝对值界。两根插值给
\[
             -G_i(z)=S_i(1+O(\delta))(z+u_i)(a_i-z)
                               \qquad(0\le z\le a_i).             \tag{5}
\]
另一侧，在 \(b_i<z\le\theta d_w\) 一致有
\[
                  -G_i(z)\asymp \Psi_w(z)\,z(z-b_i).               \tag{6}
\]
为证 (6)，\(b_i\) 之后没有新的零点，\(G_i\) 为负。也可直接用三根插值，将绝对值写成
\[
     |f_w[L-u_i,L+a_i,L+b_i,L+z]|\,(z+u_i)(z-a_i)(z-b_i).
\]
三阶差商绝对值与 \(D+z\) 可比，\(D=|L-h_w|\)。具体地，令 \(f_w'''(X)=-c(X)(X-h_w)\)，其中 \(c(X)\) 有统一正上下界与有界导数。在包含四点的区间将 \(c(X)\) 换成 \(c(L)\)，三阶导数误差至多 \(C z(D+z)\)，故三阶差商误差至多其六分之一。替换后的原函数是四次以内多项式，三阶差商恰为
\[
           -\frac{c(L)}6\left(L-h_w+\frac{-u_i+a_i+b_i+z}{4}\right).
\]
正侧括号至少为 \(D+z/4\)；负侧用 \(z\le\theta d_w\le\theta D\) 得绝对值至少 \(D/2\)。由小 \(\theta\) 及紧窗吸收误差。代入 (1) 便得 (6)，逼近水平切点也适用。

在 \(b_i\) 处 \(D_{ik}>0\)，在 \(a_k\) 处 \(D_{ik}<0\)，所以较大根唯一落在二者之间。对 \(v=v_{ik}\) 令 (5) 和 (6) 对应的绝对值相等，得
\[
     \frac{a_k-v}{v-b_i}
         \asymp \frac{\Psi_w(v)}{\Psi_w(b_k)}\frac{v}{v+u_k}
                       \lesssim\delta .
\]
故 \(v=a_k(1+O(\delta))\)，并且 \(v-b_i=(a_k-b_i)(1+O(\delta))\)，得到 (3)。原横标处 \(x_k<L<L+a_k<y_k\)，于是所有较大根均在保留间隙内。

## 3　同一后次使用中，两个较大根的间距

任意 \(i<j<k\)，都有
\[
 \boxed{\quad
        v_{ij}<v_{ik}<v_{jk},\qquad
        v_{jk}-v_{ik}
             =(1+O(\delta))(S_j-S_i)
                          \frac{a_k^2}{S_k(a_k+u_k)} .
       \quad}                                                     \tag{7}
\]
特别地，哪怕两个根极靠近，误差仍相对它们的**差**计。不能只把两个 (3) 相减得到 (7)。

**证明。** 对 (4) 在前两根间积分，利用 \(G_l(-u_l)=G_l(a_l)=0\)，得
\[
 G_l(0)=O(S_l u_l a_l),\qquad
 G_l'(0)=S_l(u_l-a_l)+O(\delta S_l(u_l+a_l)).
\]
后一式也可将 \(S_l(z+u_l)(z-a_l)\) 扣去，余项在两根间导数某处为零，二阶导数为 \(O(\delta S_l)\)。对 \(l=i,j\) 有 \(u_l,a_l\le\delta a_k\)。因此在 \(z=a_k(1+O(\delta))\) 处，由二次式的**精确**展开
\[
 \begin{split}
  D_{ij}(z)&=-(S_j-S_i)a_k^2(1+O(\delta)),\\
  D_{ik}'(z)&=-S_k(a_k+u_k)(1+O(\delta)).
 \end{split}                                                       \tag{8}
\]
第一行用 \(S_i/S_j\le C\delta\)，故二次项系数差可吸收低阶项。第二行用 \(S_i/S_k\le C\delta\)，将 \(-2S_k a_k\) 与 \(-G_k'(0)\) 合并，得到 \(-S_k(a_k+u_k)\)。特别地没有除以可能极小的 \(a_k-u_k\)。

由 \(D_{jk}(v_{jk})=0\) 得 \(D_{ik}(v_{jk})=D_{ij}(v_{jk})\)，而 \(D_{ik}(v_{ik})=0\)。(3) 使两点间都适用 (8)。用中值定理即得 (7) 的正差公式。再由 \(v_{ij}<a_j\le\delta b_j<\delta a_k\) 得第一处严格顺序。

## 4　一个跨组的共同矩阵限制

选任意切口，把本名的用途分成早段和晚段。行取早段任意一对 \(i<j\)，列取晚段任意 \(k\)，记
\[
         M_{ij,k}=v_{jk}-v_{ik},\qquad
         A_{ij}=\sigma(s_{jw}-s_{iw}),\quad
         B_k=\frac{a_k^2}{S_k(a_k+u_k)} .
\]
(7) 给出所有条目同时满足 \(M_{ij,k}=(1+O(\delta))A_{ij}B_k>0\)。于是对任意两行 \(e,e'\) 和两列 \(k,l\)，
\[
          \frac{M_{e,k}M_{e',l}}{M_{e,l}M_{e',k}}=1+O(\delta).     \tag{9}
\]
同列中从任一固定最早名 \(i\) 读出 \(j<j'<k\)，还有
\[
         \frac{M_{ij,k}}{M_{ij',k}}
                 =(1+O(\delta))\frac{S_j-S_i}{S_{j'}-S_i}
                 \lesssim\delta .                               \tag{10}
\]
(9) 的输入全是三个名字隐式系数给出的二次式的较大根之差，既没有横锚也没有真实高度。这里说的是逐项相对误差，不是矩阵秩等于一，更不蕴含 38ig 的谱半径有界。

在 38ii 的任一色中，每个间隙指定一个晚参考。若每个名字免去最早的 \(h\) 次，总计至多免去 \(hs\) 次。对余下的每个间隙，最早这 \(h\) 名可作为全局固定的早段，在其所有余次上同时要求 (7)–(10)。也可在 38in 重新分组后直接以各次较早交错伙伴为借用者，此时所有二次式仅用参考集 \(S\) 的系数。不过取同一个 \(w\) 的两种借用者时，不得将同一条弦上的两人当成前后两次。

**剩余问题。** 至此可以在列系数上直接识别同一参考跨组的第二根次序、相对间距与比值约束。缺口是不同参考 \(w\) 的这些矩阵共享列系数后，能否统一限制有效次数。逐名只读 (9) 并不排除任意长的序列。

## 5　任意长的单名复用可以实现

给定 \(n\ge2\)、小 \(\theta>0\)，取 \(R>1000/\theta\)。先在无量纲坐标 \(s\) 上令
\[
           U_i=2^i,\quad A_i=R^{2i+1},\quad B_i=R A_i
                          \qquad(0\le i<n).
\]
取公共参考 \(w\) 为单位圆，\(X=X_*+\tau s,\ X_*=3/5\)。用 \(\pi_i\) 表示通过其上弧在 \(-U_i,A_i,B_i\) 三处的插值抛物线，设
\[
                 Q_i=Q_w-\varepsilon(Y-\pi_i(X)).
\]
所有目标可任意近单位圆。先取小 \(\tau\)，在圆上 \(f_w-\pi_i\) 除以 \(\tau^3\) 的极限为
\[
           -c_*(s+U_i)(s-A_i)(s-B_i),\qquad c_*>0 .
\]
全部列的 \(Y\) 系数相同，比较它们的先后只需比较这批扰动，公共参考的扰动视为零。取以下标记。

* 目标 \(i\) 取 \(-1.9U_i,-1.8U_i,-1.7U_i,-1.6U_i\) 以及 \(8A_i,B_i/2,2B_i/3,3B_i/4\)，内锚为 \(-1.7U_i,B_i/2\)，保留两标为 \(-1.6U_i,8A_i\)。
* 参考 \(w\) 取左守卫 \(-1/2,-1/4\)，左锚 \(0\)，对每个 \(i\) 取 \(A_i/2,2B_i\) 作为本次私弦端点，最后取右锚 \(RB_{n-1}\) 和其后的两枚相邻整数作右守卫。

在目标的正标记上，本名三次式严格为正，其他名字为负。在负标记上，本名正值至少为 \(0.6c_* U_i A_i B_i\)，后名为负，前名至多为 \(8c_*U_i A_{i-1}B_{i-1}\)，故也是本名最高。所有参考标记处目标三次式全负。有限个严格比较同时保留，每枚标记可选实际高度使仅一列为真。各列的两枚相应标记位于内锚段前 \(\theta\) 比例，每次三根的位置由插值直接确定。此例实现真实同名重复和任意多次间距约束，每行仍只有一个真关联。

[核验程序](../experiments/ellipse_evidence/verify_private_return_orders.py) 另用有理圆弧参数做两份九目标样本，一份在普通正侧，一份靠近水平切点。三根由有理插值严格给出，二次式较大根用整数平方根包围。数值检验中的常数仅用于这些具体样本。
