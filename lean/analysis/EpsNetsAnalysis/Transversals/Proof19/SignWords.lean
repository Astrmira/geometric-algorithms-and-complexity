module

public import EpsNetsAnalysis.Transversals.Proof19.SignMany

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

def Sparse (w : Matrix I L) := ∀ i j, i ≠ j → 10*corr w i j < (L:ℤ)

theorem words (u : 400*h ≤ L) (c : Fintype.card I * Fintype.card I < 2^h) :
    ∃ w : Matrix I L, Sparse w := by
  obtain ⟨w,v⟩ := many (P:=I×I) Prod.fst (fun x => ({x.2}:Finset I).erase x.1)
    (fun _ => notMem_erase _ _) (fun _ => true) (by decide : 0 < 1)
    (fun _ => card_erase_le.trans (card_singleton _).le) (by simpa using u)
    (by simpa using c)
  refine ⟨w,fun i j g => ?_⟩
  have a := v (i,j)
  simpa [erase_eq_of_notMem,g,sgn] using a

def Resolved (w : Matrix I L) (R : I → J → Prop) := ∀ (i : I) (j : J),
  (R i j → 9*(L:ℤ) < 10*∑ a ∈ req R j, corr w i a) ∧
  (¬R i j → 10*∑ a ∈ req R j, corr w i a < (L:ℤ))

theorem projection {R : I → J → Prop} (p : 0 < k) (r : ∀ j, (req R j).card ≤ k)
    (u : 400*k*h ≤ L) (c : Fintype.card I * Fintype.card J < 2^h) :
    ∃ w : Matrix I L, Resolved w R := by
  obtain ⟨w,v⟩ := many (P:=I×J) Prod.fst (fun x => (req R x.2).erase x.1)
    (fun _ => notMem_erase _ _) (fun x => decide (¬R x.1 x.2)) p
    (fun x => card_erase_le.trans (r _)) u (by simpa using c)
  refine ⟨w,fun i j => ?_⟩
  have a := v (i,j)
  constructor
  · intro b
    simp [b,sgn,diag] at a
    have y := add_sum_erase (req R j) (fun j => corr w i j) (mem_req.mpr b)
    rw [diag] at y
    omega
  intro b
  have e := erase_eq_of_notMem (s:=req R j) (a:=i) (by simpa using b)
  simpa [b,sgn,e] using a

end
end EpsNets3D.Transversals.Hard.Signs
