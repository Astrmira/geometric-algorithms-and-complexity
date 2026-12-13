module

public import EpsNetsAnalysis.TwoB.SmoothJet

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Filter Topology Upper
open scoped ContDiff

variable {F : ℝ → ℝ}

def lifted (F : ℝ → ℝ) (s : ℝ) := Y s + F s

theorem smooth_x : ContDiff ℝ ∞ X := piece_x ▸ piece_smooth _
theorem smooth_y : ContDiff ℝ ∞ Y := by rw [piece_y]; exact piece_smooth _

theorem smooth_lifted (a : flat F) : ContDiff ℝ ∞ (lifted F) := smooth_y.add a.1

theorem lift_deriv (a : flat F) : deriv (lifted F) = fun s => deriv Y s + deriv F s :=
  funext fun s => deriv_fun_add ((contDiff_infty_iff_deriv.mp smooth_y).1 s) (a.differentiable s)

theorem lift_zero (a : flat F) : deriv (lifted F) 0 = -2 := by
  simp only [lift_deriv a,a.next.2 0 le_rfl,add_zero,piece_y,piece_zero]

theorem lift_two (a : flat F) : deriv (deriv (lifted F)) 0 = -4 := by
  have c := (contDiff_infty_iff_deriv.mp (contDiff_infty_iff_deriv.mp smooth_y).2).1
  rw [lift_deriv a,deriv_fun_add (c 0) (a.next.differentiable 0),a.next.next.2 0 le_rfl,
    add_zero,piece_y,piece_two]

def turn (F : ℝ → ℝ) (s : ℝ) := deriv X s * deriv (deriv (lifted F)) s -
    deriv (deriv X) s * deriv (lifted F) s

def arc (F : ℝ → ℝ) (t : ℝ) :=
  0 < t ∧ ContDiff ℝ ∞ X ∧ ContDiff ℝ ∞ (lifted F) ∧
    ∀ s ∈ Set.Icc 0 t, 0 < deriv X s ∧ deriv (lifted F) s < 0 ∧ turn F s < 0

theorem turn_zero (a : flat F) : turn F 0 = -16 := by
  rw [turn,lift_zero a,lift_two a,piece_x,piece_two,piece_zero]
  norm_num

theorem curved (a : flat F) : ∃ t, arc F t := by
  have x := (contDiff_infty_iff_deriv.mp smooth_x).2
  have y := (contDiff_infty_iff_deriv.mp (smooth_lifted a)).2
  have u := (contDiff_infty_iff_deriv.mp x).2.continuous
  have v := (contDiff_infty_iff_deriv.mp y).2.continuous
  have c : Continuous (turn F) := (x.continuous.mul v).sub (u.mul y.continuous)
  have m := x.continuous.continuousAt.eventually_const_lt
    (show 0 < deriv X 0 by rw [piece_x,piece_zero]; norm_num)
  have n := y.continuous.continuousAt.eventually_lt_const
    (show deriv (lifted F) 0 < 0 by rw [lift_zero a]; norm_num)
  have p := c.continuousAt.eventually_lt_const
    (show turn F 0 < 0 by rw [turn_zero a]; norm_num)
  obtain ⟨r,w,z⟩ := Metric.mem_nhds_iff.mp (m.and (n.and p))
  refine ⟨r/2,by positivity,smooth_x,smooth_lifted a,fun s e => z ?_⟩
  rw [Metric.mem_ball,Real.dist_eq,sub_zero,abs_of_nonneg e.1]
  exact e.2.trans_lt (by linarith)

/-- 先固定光滑负转向的曲线段。所有输入可选在这条曲线任意短的起始段上。 -/
theorem arc_failure :
    ∃ (F : ℝ → ℝ) (t : ℝ), flat F ∧ arc F t ∧
      ∀ u v l h ρ δ ε : ℝ, 0 < u → 0 < v → l*v < u → u < h*v →
      0 < ρ → 0 < δ → 0 < ε → ε < 1 →
      ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧ (∀ p ∈ S, onGraph F u v (min δ t) p) ∧
        Defeats l h u v ρ ε S := by
  obtain ⟨F,a,z⟩ := smooth_patterns
  obtain ⟨t,d⟩ := curved a
  exact ⟨F,t,a,d,fun _ _ _ _ _ _ _ hu hv lo hi b x => z.failure hu hv lo hi b (lt_min x d.1)⟩

end
end EpsNets3D.TwoB.Patch
