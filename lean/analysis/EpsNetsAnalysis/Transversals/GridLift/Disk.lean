module

public import EpsNetsAnalysis.Transversals.GridLift.Distance
public import EpsNetsAnalysis.Transversals.GridLift.Spread

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

open Hyp Nav

namespace Disk


def rad (p : ℤ × ℤ) := sq p (0,0)

def D (B : ℕ) : ℤ := 8*((B:ℤ)+1)^2

def lift (B : ℕ) (p : ℤ × ℤ) : Code where
  den := D B ^ 2-rad p
  time := D B ^ 2+rad p
  x := 2*D B*p.1
  y := 2*D B*p.2
  z := 0

theorem D_pos (B : ℕ) : 0 < D B := by unfold D;positivity

theorem D_room (B : ℕ) : 8*(B:ℤ)^2 < D B := by
  unfold D
  linarith [Int.natCast_nonneg B]

theorem rad_le (h : Box P B) (i : Fin n) : rad (P i) < D B := by
  have z : |(0:ℤ)| ≤ (B:ℤ) := by simp
  exact (bounded_sq (h.x i) (h.y i) z z).trans_lt (D_room _)

theorem correct (h : Box P B) (i : Fin n) : (lift B (P i)).Correct := by
  have z := D_pos B
  have t := rad_le h i
  have y : 0 ≤ rad (P i) := nonneg_sq _ _
  have b : D B ≤ D B ^ 2 := by nlinarith
  refine ⟨sub_pos.mpr (t.trans_le b),add_pos_of_pos_of_nonneg (by positivity) y,?_⟩
  simp only [Code.dot,lift,rad,Lattice.sq]
  ring

theorem size (h : Box P B) (i : Fin n) : (lift B (P i)).Size (2 * D B ^ 2) := by
  have p := D_pos B
  have t := rad_le h i
  have u : 0 ≤ rad (P i) := nonneg_sq _ _
  have a : (B:ℤ) ≤ D B := by unfold D; nlinarith [Int.natCast_nonneg B]
  have c : D B ≤ D B ^ 2 := by nlinarith
  have r : ∀ z : ℤ, |z| ≤ (B:ℤ) → |2*D B*z| ≤ 2*D B^2 := by
    intro z hz
    rw [abs_mul,abs_of_pos (show 0 < 2*D B by positivity)]
    nlinarith only [mul_le_mul_of_nonneg_left (hz.trans a) p.le]
  simp only [Code.Size,lift]
  exact ⟨abs_le.mpr ⟨by omega,by omega⟩,abs_le.mpr ⟨by omega,by omega⟩,
    r _ (h.x i),r _ (h.y i),by simp; positivity⟩

def xy (a : Code) : ℝ × Space 2 :=
  ((a.time:ℝ)/a.den,WithLp.toLp 2 ![(a.x:ℝ)/a.den,(a.y:ℝ)/a.den])

theorem xy_form (B : ℕ) (p q : ℤ × ℤ) :
    form (xy (lift B p)) (xy (lift B q)) = form (lift B p).vec (lift B q).vec := by
  simp [form,inner_sum,Fin.sum_univ_succ,xy,Code.vec,lift]

theorem valid (h : Box P B) (i : Fin n) :
    Surface (xy (lift B (P i))) ∧ RationalForm (xy (lift B (P i))) := by
  let a := lift B (P i)
  have l := Code.on_surface (correct h i)
  refine ⟨⟨l.1,?_⟩,⟨(a.time:ℚ)/a.den,by simp [a,xy]⟩,?_⟩
  · rw [← real_inner_self_eq_norm_sq,pow_two,← form,xy_form]
    exact l.refl
  intro j
  fin_cases j
  · exact ⟨(a.x:ℚ)/a.den,by simp [a,xy]⟩
  · exact ⟨(a.y:ℚ)/a.den,by simp [a,xy]⟩

end Disk

end
end EpsNets3D.Transversals.GridLift
