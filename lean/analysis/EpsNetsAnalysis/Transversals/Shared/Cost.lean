module

public import EpsNetsAnalysis.Transversals.Shared.Local

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def rest (R : I → J → Prop) (row : J → V) (v : V) (S : Finset I)
    (i : I) (j : {j // row j = v ∧ ¬ ∃ i ∈ S,R i j}) := R i j.val

def cost (R : I → J → Prop) (row : J → V) (v : V) (S : Finset I) : ℝ :=
  opt (rest R row v S)

def cheap (R : I → J → Prop) (row : J → V) (K : ℝ) :=
  ∀ v, ∃ S : Finset I, (S.card:ℝ) ≤ K ∧ ∀ j,row j = v → ∃ i ∈ S,R i j

variable {v : V} {S : Finset I}

omit [DecidableEq I] [Fintype I] [Fintype J] [Fintype V] in
theorem cap (h : cheap R row K) (v : V) (S : Finset I) : cost R row v S ≤ K := by
  obtain ⟨T,l,g⟩ := h v
  have u : Cover (rest R row v S) T := fun j => g _ j.property.1
  exact (Nat.cast_le.mpr u.opt_le).trans l

omit [DecidableEq I] [Fintype J] [Fintype V] in
theorem minimize (h : Solvable R) (v : V) (S : Finset I) :
    ∃ T : Finset I, Cover (rest R row v S) T ∧ (T.card:ℝ)=cost R row v S := by
  have r : Solvable (rest R row v S) := fun j => h j.val
  obtain ⟨T,l,g⟩ := r.attains
  exact ⟨T,l,by rw [cost,g]⟩

omit [Fintype J] in
theorem complete (h : Solvable R) (row : J → V) (S : Finset I) :
    (opt R:ℝ) ≤ S.card + ∑ v,cost R row v S := by
  choose T g e using fun v => minimize (row:=row) h v S
  have a : Cover R (S ∪ univ.biUnion T) := by
    intro j
    by_cases m : ∃ i ∈ S,R i j
    · obtain ⟨i,l,q⟩ := m
      exact ⟨i,mem_union_left _ l,q⟩
    obtain ⟨i,l,q⟩ := g (row j) ⟨j,rfl,m⟩
    exact ⟨i,mem_union_right _ (mem_biUnion.mpr ⟨_,mem_univ _,l⟩),q⟩
  simp_rw [←e]
  exact_mod_cast a.opt_le.trans ((card_union_le ..).trans (Nat.add_le_add_left card_biUnion_le _))

def kept (f : Ω → Finset I) (x : Word Ω m) (y : Fin m → Bool) :=
  (chosen y).biUnion (f ∘ x)

def library (R : I → J → Prop) (row : J → V) (v : V) (f : Ω → Finset I) :=
  (needed row v).image (agenda R f)

def missing (H : Finset (Finset Ω)) (x : Word Ω m) (y : Fin m → Bool) :=
  (H.image (panel x)).filter (fun S => Disjoint S (chosen y))

variable {f : Ω → Finset I} {j : J} {x : Word Ω m} {y : Fin m → Bool}

omit [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] in
theorem in_panel {k : Fin m} : k ∈ panel x (agenda R f j) ↔ ∃ i ∈ f (x k), R i j := by
  simp [panel_in,agenda]

omit [Fintype I] [Fintype V] in
theorem missing_mem (h : row j = v) (a : ¬∃ i ∈ kept f x y,R i j) :
    panel x (agenda R f j) ∈ missing (library R row v f) x y := by
  refine mem_filter.mpr ⟨mem_image_of_mem _ (mem_image_of_mem _ (mem_filter.mpr
    ⟨mem_univ _,h⟩)),disjoint_left.mpr ?_⟩
  intro k b c
  obtain ⟨i,l,q⟩ := in_panel.mp b
  exact a ⟨i,mem_biUnion.mpr ⟨k,c,l⟩,q⟩

end
end EpsNets3D.Transversals.Shared
