# 38hp　逐列支撑平面与三参数椭圆族的线性强网

[38ho](38ho_horizontal_projection_and_global_balanced_center_laws.md) 把一个中心坐标与轴比相连。本篇允许**每列自己的投影方向**，可同时耦合两个中心坐标。对某些方向，真实弧上会出现投影的临界点。关键是先按本列的临界点分侧，再用相邻两列的平面差控制晚列在其左锚外的误差。

## 1　有限点集判据

先把一个倍率二的轴比桶用共同的正对角变换归一到 \(1\le a_i/b_i\le2\)。以下坐标首先在这套单位中取。写
\[
 w_i=(1,\gamma_i,k_i,\gamma_i h_i),\qquad
                \gamma_i=b_i^2/a_i^2,\qquad 1/4\le\gamma_i\le1 ,
\]
其中 \(h_i,k_i\) 为水平、竖直中心，\(a_i,b_i\) 为半轴。此处 \(w_i\) 是齐次坐标，不表示分数权。绝对尺寸在判据中不出现。

**定理 1。** 设每列有非零向量 \(N_i=(a_i^0,b_i^0,B_i,C_i)\)，使 \(N_i\cdot w_i=0\)。对不同 \(\gamma\) 的两列，令 \(e_{ij}=N_i\cdot w_j\)。要求固定 \(R\ge1,\ K\ge0\) 满足
\[
 \begin{split}
   &e_{ij},e_{ji}\ge0,\qquad R^{-1}e_{ij}\le e_{ji}\le R e_{ij},\\
   &(|h_i-h_j|+|k_i-k_j|)
        (|B_i-B_j|+|C_i-C_j|)\le K(e_{ij}+e_{ji}).              \tag{1}
 \end{split}
\]
各平面向量的倍率是所选证据的一部分，允许两项余量同时为零。则任意有限数据上，原始与对偶带权强网的大小均为 \(O_{R,K}(1/\varepsilon)\)。每个桶可另选向量，常数统一时对全 \(c\)-胖族中满足此条件的输入有 \(O_{R,K}((1+\log c)/\varepsilon)\) 界。

对实际核只须在同色端部组三列用到的相邻对上有对应局部不等式。全对条件 (1) 是不必预知数据点的充分判据。它对删列和克隆保持。固定椭圆表时，(1) 中的绝对值可取四组符号不等式。排除零向量还可逐列问线性可行锥是否在该列非零，最后取一般正线性组合避开有限个真子空间。

## 2　变换和局部条件

采用 [38ho §5](38ho_horizontal_projection_and_global_balanced_center_laws.md) 的反设，抽取无四圈近正则表，再仅删行删列并作共同坐标变换。对严格化，只缩各椭圆的绝对尺寸，不变动其中心及轴比。要避免有限多个相切或重合，也可依次在严格余量内调整尺寸。对固定旧椭圆，新椭圆的切触尺度来自一个二次函数在旧椭圆周上的临界值；限制到圆周参数是二阶三角多项式，临界值有限，包括常函数的情形。

先说明 (1) 的变化。交换物理坐标后 \(w_i'=P w_i/\gamma_i\)，\(P\) 同时对换第一、二和第三、四分量。取 \(N'_i=P N_i\)，则 \(e'_{ij}=e_{ij}/\gamma_j\)，首行只将 \(R\) 至多乘四，次行仍成立。做 \(x'=p x+t,\ y'=q y+u\)，允许符号反射，写成
\[
   w'=(1,(q/p)^2\gamma,qk+u,(q/p)^2(p\gamma h+t\gamma))=A w .
\]
令 \(N'=A^{-\mathsf T}N\)，所有余量不变，\(B'=B/q,\ C'=p C/q^2\)。从归一桶到近圆窗的两轴缩放量之比有绝对上下界，故 \(K\) 至多乘绝对常数。以后用变换后的单位，省略撇号。

在 [38hn](38hn_two_endpoint_scales_and_joint_cut_prices.md) 的真实上弧模型，系数 \(C\) 在本篇专指平面方向，椭圆隐式式的纵向一次项仍为 \(-2k\)。三交对 \(j,l\) 设
\[
       s=-\frac{\Delta\gamma}{2\Delta k},\qquad
       U=\frac{\Delta(\gamma h)}{\Delta\gamma},\qquad
       r_{jl;v}=\frac{e_{v v'}}{|\Delta\gamma|}\quad
            (\{v,v'\}=\{j,l\}).
\]
\(r_{jl;v}\) 是非负余量，另用 \(x_1<x_2<x_3\) 记三个交点横标。由 38hi，\(s\asymp1,\ \operatorname{sgn}\Delta\gamma=\sigma\)，所以
\[
 r_{jl;j}\asymp_R r_{jl;l},\qquad
 |B_j-B_l|+|C_j-C_l|\le K_*r_{jl;v}\quad(v=j,l),                \tag{2}
\]
其中 \(K_*=O(K(1+R))\)。这一步利用了 \(|\Delta k|\asymp|\Delta\gamma|\)，无需中心横距的正下界。

## 3　一个固定在本列的数

用 [38hk §3](38hk_terminal_slopes_and_balanced_shape_laws.md) 的守卫和染色法，但**每列先分片**。先按水平中心分左右，再在每侧按
\[
                         B_v-C_v f'_v(x)
\]
的符号分成至多两段。打平点可分配给任一相邻片。因 \(f'_v\) 严格递减，每片内符号一致。若 \(B_v=C_v=0\)，给这些列单独颜色；它们在含三列的组中不能居中，因为 \(b_v^0\ne0\) 而两位伙伴的 \(\gamma-\gamma_v\) 符号相反，违反 (1)。在每片内部留首尾守卫、确定 \(L_v,R_v\)，再分首端、末端和中段。若末端反射，\(C_v\) 与 \(f'_v\) 同时反号，上式不变。下文 \(\mu\in\{+1,-1\}\) 表示该片共同符号。

沿用 38hn 中 \(A_v=p_v-L_v,\ Z_v=q_v-L_v,\ d_v=R_v-L_v,\ D_v=|L_v-h_v|\)，\(\Psi_v(t)=t(D_v+t)\)。写
\[
 \begin{split}
 m_v&=(B_v-C_v f'_v(L_v))/(2\kappa_v),\\
 P_v&= b_v^0-B_v/(2\kappa_v)+C_v U_v^0,\qquad
 U_v^0=L_v+f'_v(L_v)/(2\kappa_v),\\
 F_v(t)&=\Psi_v(t)(|m_v|+|C_v|t).
 \end{split}                                                    \tag{3}
\]
\(F_v\) 在正半轴严格递增，\(F_v(dt)\ge d F_v(t)\) 对 \(d\ge1\)。在一对 \(j<l\) 的两端令
\[
 Y_{jl;v}=m_v+C_vH_{jl;v},\qquad \lambda_{jl;v}=\rho_{jl;v}/s .
\]
由 38hn (2)、38ho (6)，有
\[
  b_v^0-\frac{B_v}{2s}+C_v U
          =P_v+\sigma\lambda_{jl;v}Y_{jl;v}.
\]
左侧恰为 \(N_v\cdot (w_l-w_j)/\Delta\gamma\)，故
\[
 \begin{split}
      r_{jl;j}&=\sigma P_j+\lambda_{jl;j}Y_{jl;j},\\
     -r_{jl;l}&=\sigma P_l+\lambda_{jl;l}Y_{jl;l}.               \tag{4}
 \end{split}
\]
各列自己的 \(P_v\) 与伙伴无关。下文证明任意三列 \(i<j<l\) 必有 \(v\in\{j,l\}\) 满足
\[
                       c F_v(A_v)\le |P_v|\le C F_v(Z_v),       \tag{5}
\]
且所用 \(P_v\) 严格非零。常数容许依赖 \(R,K\)。

## 4　两端符号的区别

记 \(z_2=x_2-L_v>0,\ e=x_3-L_v\)。在任意端点有 \(\lambda_{jl;v}\asymp\Psi_v(e)\)。早列 \(v=j\) 有
\[
     \mu Y_{jl;j}\asymp |m_j|+|C_j| z_2.                        \tag{6}
\]
若 \(\mu C_j\ge0\)，这由 38hn (5) 直接得到。若 \(\mu C_j<0\)，函数 \(\mu(B_j-C_j f'_j(x))\) 在整片非负且以至少 \(c|C_j|\) 的速度下降。故 \(|m_j|\ge c|C_j|d_j\)，而 \(|H_{jl;j}|\le C\theta d_j\)，取 \(\theta\) 充分小即可。晚列总有
\[
     |Y_{jl;l}|\le C(|m_l|+|C_l|Z_l),\qquad
              0<\lambda_{jl;l}\le C\Psi_l(Z_l).                  \tag{7}
\]

**若 \(\mu=-1\)**，对中间列 \(j\) 用 (4) 两次。由 (6)、\(e\ge z_2\ge A_j\) 和 \(r_{jl;j}\ge0\)，有
\[
     \sigma P_j\ge-\lambda_{jl;j}Y_{jl;j}\ge c F_j(A_j),
                 \qquad \sigma P_j>0 .
\]
另一边由 \(-r_{ij;j}\le0\) 和 (7)，\(\sigma P_j\le C F_j(Z_j)\)。这给出 (5)。

**若 \(\mu=+1\)**，先推晚列的上界。对中间列从 (4) 消去 \(P_j\)，得到
\[
  r_{jl;j}+r_{ij;j}=
        \lambda_{jl;j}Y_{jl;j}-\lambda_{ij;j}Y_{ij;j}.           \tag{8}
\]
在 \(j,l\) 两列上，\(x_3-L_j\le Z_l/(1-\theta)\)，且
\(D_j\le C(D_l+Z_l)\)，后者由 38hk §2 在前两根间比较斜率。又 \(Z_j\le\theta d_j\le C\theta Z_l\)。故 (6)–(8) 给
\[
      r_{jl;j}\le C\Psi_l(Z_l)(|m_j|+|C_j| Z_l).
\]
在两根间取 \(\xi\) 使 \(f'_j(\xi)=f'_l(\xi)\)。因 \(|L_j-\xi|+|L_l-\xi|\le C Z_l\)，导数和曲率均有界，(2) 给
\[
      |m_j|+|C_j|Z_l\le C(|m_l|+|C_l| Z_l+K_*r_{jl;j}).
\]
由于 \(\Psi_l(Z_l)\le C\theta\)，取 \(\theta\) 对 \(K_*\) 充分小即可吸收最后一项。由 (2)、(4)、(7)，
\[
             r_{jl;l}\le C_R F_l(Z_l),\qquad |P_l|\le C_R' F_l(Z_l).
                                                                    \tag{9}
\]

### 晚列的下界

仍设 \(\mu=+1\)。若 \(C_l\le0\)，如 (6) 的下降情形（\(C_l=0\) 时直接代入）有 \(Y_{jl;l}\ge c(m_l+|C_l|z_2)\)。若 \(C_l>0\)，要防止第一根在 \(L_l\) 之前太远。写 \(a=L_l-x_1>0\)，取上述 \(\xi\)。由近圆紧窗上两列的二阶导数一致接近，
\[
  |f'_l(x_1)-f'_j(x_1)|\le\eta(a+z_2)
\]
其中 \(\eta>0\) 可预定充分小。因 \(x_1\in[L_j,R_j]\)，有 \(B_j-C_j f'_j(x_1)\ge0\)。代入 (2)，再在 \([x_1,L_l]\) 对 \(f_l''\) 积分，得
\[
 m_l\ge (1-O(\theta+\eta)) C_l a-O(\eta)C_l z_2
                         -C K_*r_{jl;l}.
\]
这里 \(a\le C\theta\)，故积分中 \(-f_l''/(2\kappa_l)=1+O(\theta)\)。38hn (4) 又给
\[
 H_{jl;l}\ge(z_2-a)/2-O(\theta)(z_2+a).
\]
保留 \(m_l/4\)，余下 \(3m_l/4\) 用上述下界，有
\[
 Y_{jl;l}\ge c(m_l+|C_l|z_2)-C K_*r_{jl;l}.
\]
在 (4) 中，误差还要乘 \(\lambda_{jl;l}\le C\theta\)，故可由非负的 \(r_{jl;l}\) 吸收。于是
\[
 -\sigma P_l
      \ge r_{jl;l}/2+c\lambda_{jl;l}(m_l+|C_l|z_2)
      \ge c' F_l(A_l),\qquad -\sigma P_l>0.
\]
结合 (9) 完成 (5)。允许两平面之间的余量全为零。证明没有把迟列的 \(H_{jl;l}\) 本身当成正数。

## 5　计数及结论

给每列每片每端按 (5) 用 \(F_v^{-1}\) 给出的两个端点及其间二倍细分放 \(O_{R,K}(1)\) 刀，如 38hn §2。若 \(P_v=0\) 不放刀。非首列满足 \(Z_v\ge (1-\theta)A_v/\theta\)，故 (5) 给出的那列必触刀。对同色两两内交的弦，按 38hk §3 取三条私行弦。各列的守卫都取自相应的片，三交上限只需它们在同一横中心侧，额外分片不影响该上限。中段同色组已由 38hg 定理 2 排除。删去触刀弦后不再有这种大交叉族，38hk 的弦计数给 \(O_{R,K}(n+m)\) 无四圈关联，与任意大最小度矛盾。按 38ho §5 的加权及分桶论证，定理 1 得证。

## 6　可直接检查的族

**任意固定方向的多项式关系。** 令
\[
           \alpha\gamma_i h_i+\beta k_i=F(\gamma_i),
                 \qquad (\alpha,\beta)\ne(0,0).
\]
若 \(F\) 是次数至多 \(d\) 的实多项式，则常数只依赖 \(d\)，与系数、方向、实际中心和绝对尺寸无关。先按 \(F''\) 的符号分成 \(O(1+d)\) 段，分段端点分配给相邻任一侧。凸段用
\[
 N_i=(\gamma_i F'(\gamma_i)-F(\gamma_i),-F'(\gamma_i),\beta,\alpha).
\]
凹段整体取负。余量正是 \(F(\gamma_j)-F(\gamma_i)-F'(\gamma_i)(\gamma_j-\gamma_i)\) 或其相反数，且 (1) 次行左端为零。沿每条参数区间，两端余量的比等于
\[
        \frac{\int_0^1 (1-t) Q(t)\,dt}{\int_0^1 t Q(t)\,dt},
    \quad Q(t)=|F''((1-t)\gamma_i+t\gamma_j)|.
\]
若不恒零，\(Q\) 是非负的至多 \(d-2\) 次多项式。将积分总量归一为 1，在固定次数空间中这是紧集（多项式的 \(L^1\) 范数与系数范数等价），两个积分都是严格正的连续函数，故有统一比值界。若 \(F\) 仿射，两项同为零。有限分族按列分别用无四圈界后求和。归一轴比桶时此类关系只改变方向系数及多项式系数，次数不增。该例允许仅给有限割线条件，所用只是一次项方向固定以及一维余量的平衡。

**真实弯曲的二维参数点集。** 设 \(p_i=(\gamma_i,k_i,\gamma_i h_i)\) 满足 \(|h_i|\le H\)，且落在某个函数 \(G\) 的同一等值面上。在其凸包上假设
\[
           0<\lambda I\preceq\nabla^2G\preceq\Lambda I .
\]
取后三个分量为 \(-\nabla G(p_i)\)，首分量使 \(N_i\cdot w_i=0\)，若点集只有一个点直接用定理中的平面即可。不同点时，沿弦积分给
\[
   \tfrac12\lambda\|p_i-p_j\|^2\le e_{ij}\le
                          \tfrac12\Lambda\|p_i-p_j\|^2 .
\]
梯度差至多 \(\Lambda\|p_i-p_j\|\)，且由 \(\gamma\ge1/4\)，
\(|\Delta k|+|\Delta h|\le C(1+H)\|p_i-p_j\|\)。于是 (1) 成立，常数只依赖 \(H,\Lambda/\lambda\)。例如 \(p_i\) 在固定单位球面上时，\(H\le4\)，可取统一常数。此时没有要求中心的任一坐标是轴比的单值函数。

## 7　仍须处理的自由列

(1) 已消去每列的绝对尺寸。一般输入对固定 \(i\) 的其他三维点 \(p_j\) 可以把 \(p_i\) 严格包在凸包内部，即使所有 \(\gamma\) 互异也做得到，此时连非零支撑平面都没有。即使全体在凸位置，余量的双向比和方向变化也未必可控。因此不能把定理 1 用作一般 2b 的结论。后文只需对实际相邻对寻找局部证据；收紧这一要求需要进一步证明。
