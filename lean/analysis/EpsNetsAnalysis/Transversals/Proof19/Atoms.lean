module

public import EpsNetsAnalysis.Transversals.Proof19.ClassSquares

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

def atom (i : I) (z : F) : I → F := fun j => if j = i then z else 0

omit [Fintype I] [Fintype F] in
theorem atom_box (i : I) (z : F) : InBox {i} (atom i z) := by
  intro j t;simp only [mem_singleton] at t;simp [atom,t]

omit [Fintype F] in
theorem atom_wt (i : I) (z : F) : wt (atom i z) ≤ 1 :=
  (card_le_card (box_le (atom_box i z))).trans_eq (card_singleton _)

omit [Fintype I] [Fintype F] in
theorem atom_add (i : I) (x y : F) : atom i (x+y) = atom i x + atom i y := by
  ext j;by_cases h : j = i <;> simp [atom,h]

omit [Fintype I] [Fintype F] in
theorem at_mask (a : I → F) (i : I) : mask {i} a = atom i (a i) := by
  ext j;by_cases h : j = i <;> simp [mask,atom,h]

theorem single (i : I) (D : (I → F) → ℝ) :
    block {i} D = avg (fun z => D (atom i z)) := by
  calc
    _ = avg (fun z => block {i} (fun a => D (a+atom i z))) := by
      have k (z : F) := translation (atom_box i z) D
      simp only [k,avg_const]
    _ = block {i} (fun a => avg fun z => D (a+atom i z)) :=
      switch fun z a => D (mask {i} a + atom i z)
    _ = _ := by
      have k (a : I → F) : avg (fun z => D (mask {i} a+atom i z)) =
          avg (fun z => D (atom i z)) := by
        simp only [at_mask,←atom_add]
        exact permute (Equiv.addLeft (a i)) (fun z => D (atom i z))
      simp only [block,k,avg_const]

theorem on_bit (D : (I → F) → ℝ) (i : I) :
    eval D (bit i) = avg (fun z => D (atom i z)) :=
  (eval_X _ D).trans (single _ D)

end
end EpsNets3D.Transversals.Hard.Code
