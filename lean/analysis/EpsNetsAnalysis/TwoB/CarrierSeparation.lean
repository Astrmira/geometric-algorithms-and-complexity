module

public import EpsNetsAnalysis.TwoB.CarrierContact
public import EpsNetsAnalysis.TwoB.SmoothArc

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Patch Upper
open scoped ContDiff

variable {F : ℝ → ℝ} {u v l h δ ρ : ℝ}

def chartX (u : ℝ) (t : ℝ) := u*X t
def chartY (v : ℝ) (F : ℝ → ℝ) (t : ℝ) := v*lifted F t

theorem linear.restrict {x y : ℝ → ℝ} {A : Set ℝ} {P Q : Ell → Prop}
    (c : linear x y A Q) (w : ∀ E, P E → Q E) : linear x y A P := by
  obtain ⟨B,q⟩ := c
  refine ⟨B,fun ε e S a b => ?_⟩
  obtain ⟨N,s,f,j⟩ := q ε e S a b
  exact ⟨N,s,f,fun E g => j E (w E g)⟩

theorem every_start (a : universal F)
    (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v) (p : 0 < ρ) (d : 0 < δ) :
    ¬ linear (chartX u) (chartY v F) (Set.Icc 0 δ) (Near l h u v ρ) := by
  rintro ⟨B,g⟩
  let T := ack (1600000*B) 3
  let ε := 1/((T:ℝ)+2)
  have ep : 0 < ε := by unfold ε; positivity
  have eu : ε < 1 := by unfold ε; rw [div_lt_one (by positivity)]; linarith [Nat.cast_nonneg (α := ℝ) T]
  have z : 1600000*B+1 < invAck (1/ε) := by
    apply invAck_gt.mpr
    change (T : ℝ) < 1/ε
    rw [show ε = 1/((T:ℝ)+2) from rfl,one_div,one_div,inv_inv]
    linarith
  obtain ⟨S,m,_,w,q⟩ := a.failure hu hv lo hi p d ep eu
  have s : lies (chartX u) (chartY v F) (Set.Icc 0 δ) S := by
    intro x f
    obtain ⟨t,b,l,e⟩ := w x f
    exact ⟨t,⟨b.le,l.le⟩,e⟩
  obtain ⟨N,n,f,j⟩ := g ε ep S m s
  have k : StrongNet (query l h u v ρ false) ε S N :=
    ⟨n,fun E r => j E.val E.property false r.le⟩
  have c := q.lower k
  have t : (1600000:ℝ)*B+1 < invAck (1/ε) := by exact_mod_cast z
  linarith only [c,t,(le_div_iff₀ ep).mp f]

theorem piece_analytic (k t : ℝ) : AnalyticAt ℝ (piece k) t := by
  unfold piece
  exact AnalyticAt.div (by fun_prop)
    (show AnalyticAt ℝ denom t by unfold denom; fun_prop) (dpos t).ne'

theorem not_analytic (a : universal F) : ¬ AnalyticAt ℝ F 0 := by
  intro e
  obtain ⟨r,p,d⟩ := Metric.mem_nhds_iff.mp e.eventually_analyticAt
  have w : AnalyticOnNhd ℝ F (Set.Icc 0 (r/2)) := by
    intro t h
    refine d ?_
    rw [Metric.mem_ball,Real.dist_eq,sub_zero,abs_of_nonneg h.1]
    exact h.2.trans_lt (by linarith)
  have x : AnalyticOnNhd ℝ (chartX 1) (Set.Icc 0 (r/2)) := by
    intro t _
    unfold chartX
    rw [piece_x]
    exact analyticAt_const.mul (piece_analytic _ _)
  have y : AnalyticOnNhd ℝ (chartY 1 F) (Set.Icc 0 (r/2)) := by
    intro t h
    unfold chartY lifted
    rw [piece_y]
    exact analyticAt_const.mul ((piece_analytic _ _).add (w t h))
  exact every_start (l := 1/2) (h := 2) a zero_lt_one zero_lt_one (by norm_num)
    (by norm_num) zero_lt_one (show 0 < r/2 by positivity)
    ((analytic_linear x y).restrict (fun _ _ => trivial))

/-- 光滑且处处严格弯曲的同一参数弧，在任意短的起始段上都容纳反例。
    轴比目标改变时只对固定参数弧作对角缩放。 -/
theorem separation :
    ∃ (F : ℝ → ℝ) (t : ℝ), flat F ∧ arc F t ∧ ¬AnalyticAt ℝ F 0 ∧
      ∀ u v l h ρ δ : ℝ, 0 < u → 0 < v → l*v < u → u < h*v →
        0 < ρ → 0 < δ →
        ¬ linear (chartX u) (chartY v F) (Set.Icc 0 (min δ t)) (Near l h u v ρ) := by
  obtain ⟨F,q,w⟩ := smooth_patterns
  obtain ⟨t,r⟩ := curved q
  exact ⟨F,t,q,r,not_analytic w,fun _ _ _ _ _ _ hu hv lo hi p d =>
    every_start w hu hv lo hi p (lt_min d r.1)⟩

def reference (hu : 0 < u) (hv : 0 < v) : Ell :=
  ⟨0,0,u*Real.sqrt 2,v*Real.sqrt 2,mul_pos hu (by positivity),mul_pos hv (by positivity)⟩

/-- 归一化曲线在起点与预先指定的参考椭圆有无限阶接触。 -/
theorem reference_contact (a : flat F) (hu : 0 < u) (hv : 0 < v) :
    flatAt (level (chartX u) (chartY v F) (reference hu hv)) 0 := by
  have q : flat (level (chartX u) (chartY v F) (reference hu hv)) := by
    refine ⟨?_,?_⟩
    · have x := smooth_x
      have y := smooth_lifted a
      unfold level radialSq chartX chartY
      fun_prop
    intro t h
    simp only [level,radialSq,chartX,chartY,lifted,reference,a.2 t h,add_zero,sub_zero,
      mul_div_mul_left _ _ hu.ne',mul_div_mul_left _ _ hv.ne',div_pow,Real.sq_sqrt (by norm_num : (0:ℝ)≤2)]
    linarith only [circle t]
  intro k
  rw [iteratedDeriv_eq_iterate]
  exact q.all_zero k

end
end EpsNets3D.TwoB.Carrier
