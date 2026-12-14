module

public import EpsNetsAnalysis.Transversals.Slice.Oval
public import EpsNetsAnalysis.Transversals.Precision.Ball

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {f g : I → ℝ}

def ball (B : ContinuousBall3 ℝ) : Curve :=
  ⟨B.cx,B.rSq-B.cy^2-B.cz^2,2*B.cy,B.cz-1,-1/4⟩

theorem ball_hit (B : ContinuousBall3 ℝ) (x y : ℝ) :
    (ball B).hit x y ↔ B.contains (x,y,y^2/2) := by
  simp only [ball,Curve.rad,Curve.hit,ContinuousBall3.contains]
  constructor <;> intro q <;> linarith

theorem ball_iff (B : ContinuousBall3 ℝ) {p : ℝ × ℝ × ℝ} (h : BinaryGrid.cylinder p) :
    B.contains p ↔ (ball B).hit p.1 p.2.1 := by
  rw [ball_hit]
  have m : p.2.1^2/2=p.2.2 := by unfold BinaryGrid.cylinder at h;linarith
  rw [m]

theorem ball_bound (h : 1 ≤ b) (B : ContinuousBall3 ℝ) (m : ballBits b B)
    (q : (ball B).hit x y) : |x| ≤ 2*base b ∧ |y| ≤ 2*base b := by
  have v := (ball_hit B x y).mp q
  have r : B.rSq ≤ base b := (le_abs_self _).trans (short_abs m.2.2.2)
  have p : base b ≤ base b^2 := by nlinarith [base_two h]
  simp only [ContinuousBall3.contains] at v
  have c := sq_nonneg (y^2/2-B.cz)
  exact ⟨locate m.1 (by linarith [sq_nonneg (y-B.cy)]),
    locate m.2.1 (by linarith [sq_nonneg (x-B.cx)])⟩

omit [Fintype I] [DecidableEq I] in
theorem ball_query (h : 1 ≤ b) (B : ContinuousBall3 ℝ) (m : ballBits b B) :
    Regular b (ball B) f g := by
  have t := base_two h
  have e : base b^2 ≤ base b^4 :=
    pow_le_pow_right₀ (by linarith) (by decide)
  have p : |(1:ℝ)| ≤ base b^4 := by rw [abs_one];nlinarith
  apply query h m.1 (fun _ _ => ball_bound h B m)
  · simpa [ball] using linear h m.2.1 p
  · change |B.cz-1| ≤ _
    apply (abs_sub _ _).trans
    rw [abs_one]
    nlinarith [short_abs m.2.2.1]
  norm_num [ball]


end
end EpsNets3D.Transversals.Slice
