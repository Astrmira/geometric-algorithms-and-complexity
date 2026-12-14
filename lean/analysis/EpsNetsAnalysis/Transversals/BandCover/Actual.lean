module

public import EpsNetsAnalysis.Transversals.BandCover.Labels
public import EpsNetsAnalysis.Transversals.Grid.Fixed

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}


variable {R : J → α → Prop} {T : Finset α}

def traces (R : J → α → Prop) (T : Finset α) (j : J) : Finset T :=
  univ.filter fun x => R j x.val

theorem trace_in {j : J} {x : T} : x ∈ traces R T j ↔ R j x.val := by
  simp [traces]

theorem trace_card (R : J → α → Prop) (T : Finset α) (j : J) :
    (traces R T j).card = (T.filter (R j)).card := by
  have v : (traces R T j).image Subtype.val = T.filter (R j) := by
    ext x
    simp [trace_in,and_comm]
  rw [←v,card_image_of_injective _ Subtype.val_injective]

theorem compare (u : 0 < N) (p : 0 < r) (a : T.card=N) (R : J → α → Prop) :
    smallestStrongNet R ((r:ℝ)/N) T ≤ optimum (traces R T) r := by
  let B := {n : ℕ | ∃ V : Finset T,V.card=n ∧
    ∀ j,r ≤ (traces R T j).card → ∃ x ∈ V,x ∈ traces R T j}
  have h : B.Nonempty := by
    refine ⟨_,univ,rfl,fun j m => ?_⟩
    obtain ⟨x,e⟩ := card_pos.mp (p.trans_le m)
    exact ⟨x,mem_univ _,e⟩
  obtain ⟨V,k,f⟩ := Nat.sInf_mem h
  have e : StrongNetAtLeast R ((r:ℝ)/N) T (V.image Subtype.val) := by
    refine ⟨?_,?_⟩
    · intro x m
      obtain ⟨y,_,rfl⟩ := mem_image.mp m
      exact y.property
    intro j m
    rw [a,div_mul_cancel₀ _ (by positivity),←trace_card] at m
    obtain ⟨y,b,c⟩ := f j (Nat.cast_le.mp m)
    exact ⟨_,mem_image_of_mem _ b,trace_in.mp c⟩
  exact le_trans (Nat.sInf_le (show (V.image Subtype.val).card ∈
    {k | ∃ W,StrongNetAtLeast R ((r:ℝ)/N) T W ∧ W.card=k} from ⟨_,e,rfl⟩))
    (card_image_le.trans_eq k)

end
end EpsNets3D.Transversals.BandCover
