module

public import EpsNetsAnalysis.Transversals.Moments.Model

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

abbrev V (I : Type) := Bool × I

def Table (I : Type) (u t : V I) : Prop :=
  if t.1 then u.1 = true ∨ u.2 ≠ t.2 else u.1 = false

def X (w : V I → ℝ) := ∑ i,w (false,i)
def Z (w : V I → ℝ) := ∑ i,w (true,i)

theorem total (w : V I → ℝ) : ∑ v,w v = X w + Z w := by
  rw [Fintype.sum_prod_type,Fintype.sum_bool]
  exact add_comm _ _

theorem base (w : V I → ℝ) (i : I) : load (Table I) w (false,i) = X w := by
  rw [load,sum_filter,Fintype.sum_prod_type,Fintype.sum_bool]
  simp [Table,X]

theorem top (w : V I → ℝ) (i : I) :
    load (Table I) w (true,i) = X w+Z w-w (false,i) := by
  rw [←total,load]
  have e : univ.filter (fun u => Table I u (true,i)) = univ.erase (false,i) := by
    ext ⟨b,j⟩
    cases b <;> simp [Table]
  rw [e,sum_erase_eq_sub (mem_univ _)]

theorem feasible (w : V I → ℝ) (lo : ∀ u, 0 ≤ w u) (hi : ∀ u, w u ≤ 1)
    (y : 1 ≤ X w) (r : ∀ i, 1 ≤ X w + Z w - w (false,i)) : Feasible (Table I) w := by
  refine ⟨lo,hi,?_⟩
  rintro ⟨b,i⟩
  cases b
  · rwa [base]
  rw [top];exact r _

theorem solvable (I : Type) : Solvable (Table I) := by
  rintro ⟨b,i⟩
  exact ⟨(b,i),by cases b <;> simp [Table]⟩

end
end EpsNets3D.Transversals.Clone
