module

public import EpsNetsAnalysis.Transversals.Shell.Cluster

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}


def Chosen (X : Finset I) (G A₀ : J → Finset I) (Y g : I → ℝ) (b : ℕ)
    (z₀ : J → ℤ) (o a₀ : J → ℝ) (ι : ℤ) (σ τ : Bool) (K K₀ : ℝ) (k : Key) (j : J)
    (w : ℝ) :=
  ∃ Z : Finset I,Z ⊆ A₀ j ∧ w ≤ Z.card ∧
    ∀ p ∈ Z,Special X (G j) Y g b (z₀ j) (o j) (a₀ j) ι σ τ K K₀ k p

theorem Chosen.one {c : J} (h : Chosen X G A₀ Y g b z₀ o a₀ ι σ τ K K₀ k c w)
    (e : 0 < w) : ∃ p,Special X (G c) Y g b (z₀ c) (o c) (a₀ c) ι σ τ K K₀ k p := by
  obtain ⟨Z,_,v,m⟩ := h
  obtain ⟨p,c⟩ := card_pos.mp (Nat.cast_pos.mp (e.trans_le v))
  exact ⟨p,m _ c⟩

theorem dense [DecidableEq I] (e : 0 < b) (y : 0 < w)
    (v : ShortWindows.Placement X T G A₀ g X₀ Y₀ o times B D)
    (h : ∀ j ∈ T,Chosen X G A₀ Y g b z₀ o a₀ ι σ τ K K₀ k j (2^i/w)) :
    Adaptive.Dense (pool X Y g b ι σ τ K k) G T (length b) i w := by
  let U := pool X Y g b ι σ τ K k
  have s : Supports X₀ Y₀ B U (full U) G T := by
    intro j m x r
    have l := (mem_inter.mp r).1
    obtain ⟨p,u⟩ := (h j m).one (by positivity)
    exact v.valid _ m _ (pool_in.mp l).1 (below (across u.time (mates u.active l)))
  refine ⟨_,_,_,s.tree e (path ..),?_⟩
  intro j m
  obtain ⟨Z,f,c,l⟩ := h j m
  apply c.trans
  apply Nat.cast_le.mpr
  apply card_le_card
  intro x d
  have t := (l x d).active
  exact in_piece.mpr ⟨mem_inter.mpr ⟨t,t⟩,(v.place _ m _ (f d)).2.2.2⟩

theorem narrow {T' : Finset J} (v : ShortWindows.Placement X T G A₀ g X₀ Y₀ o times B D)
    (u : T' ⊆ T) {X' : Finset I} {A' : J → Finset I}
    (c : X' ⊆ X) (g₀ : ∀ j ∈ T',A' j ⊆ A₀ j) (q : ∀ j ∈ T',A' j ⊆ X') :
    ShortWindows.Placement X' T' G A' g X₀ Y₀ o times B D :=
  ⟨fun j m p r => ⟨q j m r,(v.place j (u m) p (g₀ j m r)).2⟩,
    fun j m x r => v.valid j (u m) x (c r)⟩

end
end EpsNets3D.Transversals.Shell
