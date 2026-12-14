module

public import EpsNetsAnalysis.Transversals.Cross.Dense
public import EpsNetsAnalysis.Transversals.Cross.Steady

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}

open TimeGrid
variable {F : ℕ → I → α} {H : ℕ → I → β} {N : ℕ}

variable {U : ℕ → I → γ} {V : ℕ → I → ζ} {z z' : I → ℝ}


structure Mesh (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (U : ℕ → I → γ) (V : ℕ → I → ζ) : Prop where
  coarse : Grid X F H
  vertical : ∀ i,∀ ⦃x y⦄,U i x = U i y → F i x = F i y
  horizontal : ∀ i,∀ ⦃x y⦄,V i x = V i y → H i x = H i y
  width : ∀ i,∀ x ∈ X,((part X (H i) x).image (V i)).card ≤ 256

theorem Mesh.meet (r : Mesh X F H U V) (i : ℕ) (x : I) :
    part X (box U H i i) x = part X (pair (U i) (box F H i i)) x := by
  ext y
  rw [mem,inside,box_eq,box_eq]
  exact ⟨fun ⟨m,a,b⟩ => ⟨m,a,r.vertical i a,b⟩,fun ⟨m,a,b⟩ => ⟨m,a,b.2⟩⟩

theorem Mesh.vert (r : Mesh X F H U V) (K : ℝ) (i : ℕ) :
    Most X K X.card (fun x => qty X (F i) x ≤ exp K*qty X (U i) x →
      qty X (box F H i i) x ≤ exp (2*K)*qty X (box U H i i) x) :=
  conditional K (fun _ _ _ _ a => r.vertical i a) (fun _ _ _ _ h => (box_eq.mp h).1)
    (fun x _ => r.meet i x)

theorem Mesh.hor (r : Mesh X F H U V) (K : ℝ) (i : ℕ) :
    Most X K (X.card*256) (fun x =>
      qty X (box U H i i) x ≤ exp K*qty X (box U V i i) x) := by
  apply split_limit
  · intro x _ y _ h
    obtain ⟨a,b⟩ := box_eq.mp h
    exact box_eq.mpr ⟨a,r.horizontal i b⟩
  intro x m
  have d :
      ((part X (box U H i i) x).image (box U V i i)).card ≤ 256 := by
    apply le_trans _ (r.width i x m)
    apply le_trans _ (card_image_le (s:=(part X (H i) x).image (V i)) (f:=Prod.mk (U i x)))
    apply card_le_card
    intro t h
    obtain ⟨y,a,rfl⟩ := mem_image.mp h
    obtain ⟨b,c,g⟩ := inside.mp a
    exact mem_image.mpr ⟨_,mem_image_of_mem (V i) (mem.mpr ⟨b,g⟩ : y ∈ part X (H i) x),
      by simp [box,pair,c]⟩
  convert (Nat.cast_le.mpr d : (_:ℝ) ≤ (↑(256:ℕ):ℝ)) using 1
  · congr 3
    exact Subsingleton.elim _ _

end
end EpsNets3D.Transversals.Cross
