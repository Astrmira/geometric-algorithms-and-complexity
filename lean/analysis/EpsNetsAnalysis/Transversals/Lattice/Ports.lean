module

public import EpsNetsAnalysis.Transversals.Lattice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset

open NetGraph

variable {I V E : Type} {s t : I} {P : I → ℤ × ℤ}


/-- 端口由边号及左右端编号给出。归约的代价论证只需每个顶点有端口。 -/
structure Incidence (V E : Type) where
  left : E → V
  right : E → V
  covered : ∀ v, ∃ e, left e = v ∨ right e = v

namespace Incidence
variable {D : Incidence V E} {S : Finset V}

def independent (D : Incidence V E) (S : Finset V) : Prop :=
  ∀ e, D.left e ∈ S → D.right e ∉ S

abbrev Signal (E : Type) := E → Bool → Bool

def active (D : Incidence V E) (b : Signal E) (v : V) : Prop :=
  (∀ e, D.left e = v → b e false = true) ∧ (∀ e, D.right e = v → b e true = true)

def double (b : Signal E) (e : E) : Prop := b e false = true ∧ b e true = true

def signal (D : Incidence V E) (S : Finset V) : Signal E :=
  fun e side => if side then decide (D.right e ∈ S) else decide (D.left e ∈ S)

theorem active_iff (v : V) : D.active (D.signal S) v ↔ v ∈ S := by
  constructor
  · intro a
    obtain ⟨e,q|q⟩ := D.covered v
    · simpa [signal,q] using a.1 e q
    · simpa [signal,q] using a.2 e q
  intro m
  exact ⟨fun e q => by simp [signal,q,m],fun e q => by simp [signal,q,m]⟩

theorem no_double (a : D.independent S) (e : E) : ¬double (D.signal S) e := by
  simp only [double,signal,Bool.false_eq_true,ite_false,ite_true,decide_eq_true_eq]
  exact fun h => a e h.1 h.2

variable [Fintype V] [Fintype E]

def chosen (D : Incidence V E) (b : Signal E) := univ.filter (D.active b)

def penalties (b : Signal E) := univ.filter (double b)

omit [Fintype E] in
theorem exact_signal (D : Incidence V E) (S : Finset V) : D.chosen (D.signal S) = S := by
  ext v
  simp [chosen,active_iff]

omit [Fintype V] in
theorem penalty_zero (a : D.independent S) : penalties (D.signal S) = ∅ :=
  eq_empty_iff_forall_notMem.mpr fun e m => no_double a e (mem_filter.mp m).2

/-- 每条双亮边至多删除一个左端点即可得到独立集。 -/
theorem delete_left (D : Incidence V E) (b : Signal E) :
    ∃ S, D.independent S ∧ (D.chosen b).card ≤ S.card + (penalties b).card := by
  let W := (penalties b).image D.left
  let U := D.chosen b
  refine ⟨U \ W,?_,?_⟩
  · intro e x y
    have l := (mem_filter.mp (mem_sdiff.mp x).1).2
    have r := (mem_filter.mp (mem_sdiff.mp y).1).2
    have p : e ∈ penalties b := mem_filter.mpr ⟨mem_univ _,l.1 e rfl,r.2 e rfl⟩
    exact (mem_sdiff.mp x).2 (mem_image.mpr ⟨e,p,rfl⟩)
  have t : U ⊆ U \ W ∪ W := by
    intro v m
    by_cases a : v ∈ W
    · exact mem_union_right _ a
    exact mem_union_left _ (mem_sdiff.mpr ⟨m,a⟩)
  exact (card_le_card t).trans ((card_union_le _ _).trans (add_le_add le_rfl card_image_le))

end Incidence

end
end EpsNets3D.Transversals.Lattice
