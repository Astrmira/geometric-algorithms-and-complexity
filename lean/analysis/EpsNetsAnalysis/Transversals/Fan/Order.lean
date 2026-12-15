module

public import EpsNetsAnalysis.Transversals.Occurrences.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}


def rank (U : Finset I) (V : I → ℝ) (p : I) := (U.filter fun x => V p < V x).card

theorem fewer (u : p ∈ U) (V : I → ℝ) : rank U V p < U.card := by
  apply card_lt_card
  exact ⟨filter_subset ..,fun m => lt_irrefl _ (mem_filter.mp (m u)).2⟩

theorem down (w : V p ≤ V q) (U : Finset I) : rank U V q ≤ rank U V p := by
  apply card_le_card
  intro x h
  obtain ⟨v,r⟩ := mem_filter.mp h
  exact mem_filter.mpr ⟨v,w.trans_lt r⟩

theorem strict (w : V p < V q) (u : q ∈ U) : rank U V q < rank U V p := by
  apply card_lt_card
  refine ⟨?_,fun m => lt_irrefl _ (mem_filter.mp (m (mem_filter.mpr ⟨u,w⟩))).2⟩
  intro x h
  obtain ⟨v,r⟩ := mem_filter.mp h
  exact mem_filter.mpr ⟨v,w.trans r⟩

def level (U : Finset I) (V : I → ℝ) (B k : ℕ) (p : I) := rank U V p/B^k

theorem leaf (U : Finset I) (V : I → ℝ) (B : ℕ) (p : I) : level U V B 0 p=rank U V p := by
  simp [level]

theorem mono (w : V p ≤ V q) (U : Finset I) (B k : ℕ) :
    level U V B k q ≤ level U V B k p := Nat.div_le_div_right (down w _)

theorem out (h : level U V B k p < level U V B k q) : V q < V p :=
  lt_of_not_ge fun w => h.not_ge (mono w _ _ _)

theorem equal (e : level U V B 0 p=level U V B 0 q) (w : p ∈ U) : V p ≤ V q := by
  rw [leaf,leaf] at e
  exact le_of_not_gt fun s => (strict s w).ne e

theorem parent (U : Finset I) (V : I → ℝ) (B k : ℕ) (p : I) :
    level U V B (k+1) p=level U V B k p/B := by
  rw [level,level,pow_succ,Nat.div_div_eq_div_mul]

theorem siblings (e : level U V B (k+1) p=level U V B (k+1) q) (u : 0 < B) :
    level U V B k p < level U V B k q+B := by
  rw [parent,parent] at e
  let x := level U V B k p
  let y := level U V B k q
  have t : x/B=y/B := e
  have q := Nat.div_add_mod x B
  rw [t] at q
  have a := Nat.div_add_mod y B
  have z := Nat.mod_lt x u
  change x < y+B
  omega

end
end EpsNets3D.Transversals.Fan
