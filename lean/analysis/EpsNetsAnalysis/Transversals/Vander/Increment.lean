module

public import EpsNetsAnalysis.Transversals.Vander.Corner

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def front (P : ℝ[X]) (a : ℝ) := P.comp (C a+X)-C (P.eval a)
def back (P : ℝ[X]) (a : ℝ) := C (P.eval a)-P.comp (C a-X)

theorem front_eval (P : ℝ[X]) (a x : ℝ) : (front P a).eval x=P.eval (a+x)-P.eval a := by
  simp [front,eval_comp]

theorem back_eval (P : ℝ[X]) (a x : ℝ) : (back P a).eval x=P.eval a-P.eval (a-x) := by
  simp [back,eval_comp]

theorem front_growth (h : P.natDegree ≤ b)
    (m : StrictMonoOn (fun x => P.eval x) (Set.Icc a d)) :
    Growth b (front P a) (d-a) := by
  refine ⟨?_,by rw [front_eval,add_zero,sub_self],?_⟩
  · apply (natDegree_sub_le ..).trans
    apply max_le _ (by simp)
    rw [natDegree_comp]
    have y : (C a+X : ℝ[X]).natDegree ≤ 1 :=
      (natDegree_add_le ..).trans (by simp)
    simpa using Nat.mul_le_mul h y
  intro x u y v z
  dsimp only
  rw [front_eval,front_eval]
  exact sub_lt_sub_right (m (show a+x ∈ Set.Icc a d by
    constructor <;> linarith [u.1,u.2]) (show a+y ∈ Set.Icc a d by
    constructor <;> linarith [v.1,v.2]) (by linarith)) _

theorem back_growth (h : P.natDegree ≤ b)
    (m : StrictMonoOn (fun x => P.eval x) (Set.Icc a d)) :
    Growth b (back P d) (d-a) := by
  refine ⟨?_,by rw [back_eval,sub_zero,sub_self],?_⟩
  · apply (natDegree_sub_le ..).trans
    apply max_le (by simp)
    rw [natDegree_comp]
    have y : (C d-X : ℝ[X]).natDegree ≤ 1 :=
      (natDegree_sub_le ..).trans (by simp)
    simpa using Nat.mul_le_mul h y
  intro x u y v z
  dsimp only
  rw [back_eval,back_eval]
  exact sub_lt_sub_left (m (show d-y ∈ Set.Icc a d by
    constructor <;> linarith [v.1,v.2]) (show d-x ∈ Set.Icc a d by
    constructor <;> linarith [u.1,u.2]) (by linarith)) _

end
end EpsNets3D.Transversals.Vander
