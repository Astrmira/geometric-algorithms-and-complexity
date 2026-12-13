module

public import EpsNetsAnalysis.Transversals.Slots.Expansion

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I U : Type} [Fintype I] [Fintype U] {R : I → I → Prop} {W : U → U → Prop}
  {π : U → I} {i : I} {u v : U} {D M m n t k B : ℕ} {a : I → ℕ} {c : Bool}

def sosValue (R : I → I → Prop) (t : ℕ) (c : Bool) :=
  sInf {y : ℝ | ∃ E,Relax R t c E ∧ E cost=y}
def sosGap (R : I → I → Prop) (t : ℕ) (c : Bool) := (opt R:ℝ)/sosValue R t c

theorem lp_sos (g : 1 ≤ t) (s : Solvable R) (c : Bool) : lp R ≤ sosValue R t c := by
  obtain ⟨E,h,v⟩ := attained s t c
  apply le_csInf (show {y : ℝ | ∃ E,Relax R t c E ∧ E cost=y}.Nonempty from ⟨_,E,h,v⟩)
  rintro _ ⟨L,p,rfl⟩
  exact p.lp g

theorem Relax.sos_le {E : Exp I} (h : Relax R t c E) (g : 1 ≤ t) :
    sosValue R t c ≤ E cost := by
  apply csInf_le _ (show E cost ∈ {y : ℝ | ∃ E,Relax R t c E ∧ E cost=y} from ⟨E,h,rfl⟩)
  refine ⟨Nav.lp R,?_⟩
  rintro _ ⟨F,e,rfl⟩
  exact e.lp g

theorem gap_compare [Nonempty I] (g : 1 ≤ t) (s : Solvable R) (c : Bool) :
    sosGap R t c ≤ gap R := by
  exact div_le_div_of_nonneg_left (by positivity) (zero_lt_one.trans_le s.one) (lp_sos g s c)

theorem positive_gap [Nonempty I] (g : 1 ≤ t) (s : Solvable R) (c : Bool) :
    0 < sosGap R t c := div_pos (by exact_mod_cast s.pos)
      (zero_lt_one.trans_le (s.one.trans (lp_sos g s c)))

end
end EpsNets3D.Transversals.Rank
