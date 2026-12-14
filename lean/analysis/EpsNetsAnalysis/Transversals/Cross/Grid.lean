module

public import EpsNetsAnalysis.Transversals.Cross.Double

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


/-- 纵向从粗到细，横向从细到粗。不同位置可以有同一组标签。 -/
structure Grid (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β) : Prop where
  first : ∀ ⦃i j⦄,i ≤ j → ∀ ⦃x y⦄,F j x = F j y → F i x = F i y
  second : ∀ ⦃i j⦄,i ≤ j → ∀ ⦃x y⦄,H i x = H i y → H j x = H j y
  width : ∀ ⦃i j⦄,i ≤ j → ∀ x ∈ X,(((part X (H j) x).image (H i)).card:ℝ) ≤ exp ((j:ℝ)-i)

def box (F : ℕ → I → α) (H : ℕ → I → β) (i j : ℕ) := pair (F i) (H j)

def population (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β) (x : I) (i j : ℕ) :=
  ((part X (box F H i j) x).card:ℝ)

def field (N : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β) (x : I) (i j : ℕ) :=
  log N-log (population X F H x i j)

theorem box_eq : box F H i j x = box F H i j y ↔ F i x = F i y ∧ H j x = H j y := by
  simp [box,pair]

theorem Grid.rows (r : Grid X F H) (u : i ≤ j) (k : ℕ) :
    ∀ x ∈ X,∀ y ∈ X,box F H j k x = box F H j k y → box F H i k x = box F H i k y := by
  intro x _ y _ h
  obtain ⟨a,b⟩ := box_eq.mp h
  exact box_eq.mpr ⟨r.first u a,b⟩

theorem Grid.cols (r : Grid X F H) (u : k ≤ l) (i : ℕ) :
    ∀ x ∈ X,∀ y ∈ X,box F H i k x = box F H i k y → box F H i l x = box F H i l y := by
  intro x _ y _ h
  obtain ⟨a,b⟩ := box_eq.mp h
  exact box_eq.mpr ⟨a,r.second u b⟩

theorem Grid.number (r : Grid X F H) (u : k ≤ l) (i : ℕ) (x : I) (a : x ∈ X) :
    (((part X (box F H i l) x).image (box F H i k)).card:ℝ) ≤ exp ((l:ℝ)-k) := by
  apply le_trans _ (r.width u _ a)
  apply Nat.cast_le.mpr
  apply le_trans _ (card_image_le (s:=(part X (H l) x).image (H k)) (f:=Prod.mk (F i x)))
  apply card_le_card
  intro t h
  obtain ⟨y,m,rfl⟩ := mem_image.mp h
  obtain ⟨b,c,d⟩ := inside.mp m
  exact mem_image.mpr ⟨_,mem_image_of_mem (H k) (mem.mpr ⟨b,d⟩ : y ∈ part X (H l) x),
    by simp [box,pair,c]⟩

theorem Grid.meet (r : Grid X F H) (u : i ≤ j) (v : k ≤ l) (x : I) :
    part X (box F H j k) x = part X (pair (box F H j l) (box F H i k)) x := by
  ext y
  rw [mem,inside,box_eq,box_eq,box_eq]
  exact ⟨fun ⟨m,a,b⟩ => ⟨m,⟨a,r.second v b⟩,r.first u a,b⟩,
    fun ⟨m,c,d⟩ => ⟨m,c.1,d.2⟩⟩

end
end EpsNets3D.Transversals.Cross
