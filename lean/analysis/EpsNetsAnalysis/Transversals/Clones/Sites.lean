module

public import EpsNetsAnalysis.Transversals.Clones.Local

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def node (f : I → ℚ) (i : V I) := if i.1 then T (f i.2) else U (f i.2)

def margin (u v : Space 2) := 2*inner ℝ u v - ‖u‖^2

def Annulus (ρ : ℝ) (z : V I → Space 2) : Prop :=
  ∀ i j, ‖z i‖ < ρ * ‖z j‖

variable {f : I → ℚ}

omit [Fintype I] in
theorem entry (e : Function.Injective f) (g : ∀ i j, Close ρ (f i) (f j)) :
    Eucl (node f) = Table I := by
  funext u v
  rcases u with ⟨a,i⟩
  rcases v with ⟨b,j⟩
  have h := g i j
  cases a <;> cases b <;> simp [Eucl,node,Table]
  · exact h.uu
  · rw [forward h.pos (g j i).pos];simp only [Ne,Rat.cast_inj,e.eq_iff]
  · exact h.back.not_gt
  · exact h.tt

omit [Fintype I] in
theorem annulus (h : 1 < ρ) (g : ∀ i j, Close ρ (f i) (f j)) : Annulus ρ (node f) := by
  have r : 0 < ρ := by linarith
  have w (v) : 1/(4*ρ) < ‖node f v‖^2 ∧ ‖node f v‖^2 < ρ/4 := by
    obtain ⟨b,i⟩ := v
    have a := g i i
    have o := P_pos a.pos
    cases b
    · change 1/(4*ρ) < ‖U (f i)‖^2 ∧ ‖U (f i)‖^2 < ρ/4
      rw [U_norm a.pos]
      constructor
      · exact one_div_lt_one_div_of_lt o a.high
      rw [div_lt_div_iff₀ o (by norm_num)]
      nlinarith [a.low]
    change 1/(4*ρ) < ‖T (f i)‖^2 ∧ ‖T (f i)‖^2 < ρ/4
    rw [T_norm]
    constructor
    · rw [div_lt_div_iff₀ (by positivity) (by norm_num)]
      nlinarith [a.low]
    linarith [a.high]
  intro i j
  have t := mul_lt_mul_of_pos_left (w j).1 (sq_pos_of_pos r)
  rw [show ρ^2*(1/(4*ρ)) = ρ/4 by field_simp] at t
  nlinarith [(w i).2,mul_nonneg r.le (norm_nonneg (node f j))]

omit [Fintype I] in
theorem table_inj {v : V I → Space 2} (h : Eucl v = Table I) :
    Function.Injective v := by
  rintro ⟨b,i⟩ ⟨c,j⟩ e
  have q (a) : Table I (b,i) a ↔ Table I (c,j) a := by rw [←h,Eucl,Eucl,e]
  have k (a) : Table I a (b,i) ↔ Table I a (c,j) := by rw [←h,Eucl,Eucl,e]
  have g := q (false,i)
  have s := q (true,i)
  have u := k (false,i)
  cases b <;> cases c <;> simp [Table] at g s u ⊢ <;> first | exact u | exact s.symm

end
end EpsNets3D.Transversals.Clone
