module

public import EpsNetsAnalysis.Transversals.Polar16.Reinforce
public import EpsNetsAnalysis.Transversals.Polar16.Split
public import EpsNetsAnalysis.Transversals.Polar16.Light

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


def labels (d m : ℕ) := (2*d^150+1)^m

variable [Fintype A] [Fintype B] [Fintype J] [Fintype W]

omit [Fintype B] in
theorem distribute (D : W → B × Piece A → ℝ)
    (p : 0 < s) (c : Fintype.card W ≤ h*s)
    (l : h+labels d (Fintype.card (Piece A)) ≤ Fintype.card J)
    (u : ∀ w i,|D w i| ≤ 1) :
    ∃ (f : W → B → J) (g : B → J → Piece A → ℝ),
      (∀ w b i,g b (f w b) i = approximation d (D w) (b,i)) ∧
      (∀ b j i,|g b j i| ≤ (d:ℝ)^150) ∧
      ∀ b j,(univ.filter fun w => f w b=j).card ≤ s := by
  let K := Piece A → ↥(digits d)
  have k : Fintype.card K=labels d (Fintype.card (Piece A)) := by
    rw [Fintype.card_fun,Fintype.card_coe,digits_size];rfl
  have z : 0 ∈ digits d := by
    rw [digits,mem_Icc]
    exact ⟨neg_nonpos.mpr (by positivity),by positivity⟩
  let _ : Nonempty K := ⟨fun _ => ⟨0,z⟩⟩
  let name (b : B) (w : W) (i : Piece A) : ↥(digits d) :=
    ⟨⌊(d:ℝ)^150*D w (b,i)⌋,inside_digits d (u _ _)⟩
  choose f g t a using fun b => adapt (J:=J) (name b) p c (by rwa [k])
  refine ⟨fun w b => f b w,fun b j i => ((g b j i).val:ℝ),?_,?_,a⟩
  · intro w b i
    dsimp only
    rw [t]
    rfl
  intro b j i
  have v := mem_Icc.mp (g b j i).property
  dsimp only
  rw [abs_le]
  constructor
  · exact_mod_cast v.1
  exact_mod_cast v.2

theorem dense [Nonempty W] (p : 0 < r) (t : 4*r ≤ d) (n : 0 < s)
    (c : Fintype.card W ≤ h*s)
    (l : h+labels d (Fintype.card (Piece A)) ≤ Fintype.card J)
    (u : d ≤ r*m) (g : Fintype.card (B × Piece A) = (r-1)*m)
    (b : (r-1)*m ≤ d)
    (a : r*((1+8*r)^m * Fintype.card W) ≤ kiss (Space d)) :
    ∃ D : Layout A B (Fin 0) J W,Ready D s d := by
  obtain ⟨P,k,hp⟩ := directions (I:=B × Piece A) (W:=W) (d:=d) (Fin m) p
    (by simpa using u) (by simpa only [Fintype.card_fin] using g) (by simpa using a)
  obtain ⟨f,v,q,w,y⟩ := distribute P n c l k
  let D : Layout A B (Fin 0) J W := ⟨f,fun _ => 0,v⟩
  have j (x : W) : D.line x=pair 0 (approximation d (P x)) := by
    funext i
    rcases i with i|⟨o,i⟩
    · rfl
    exact q x o i
  refine ⟨D,?_,?_,fun _ i => Fin.elim0 i,w⟩
  · intro x z m
    rw [j,j,margin_pair,show margin (0 : Fin 0 → ℝ) 0 = 0 by simp [margin,dot],zero_add]
    exact reinforce p t (g.le.trans b) (k _) (k _) (hp _ _ m)
  exact fun i o => Nat.cast_le.mpr (y i.1 o)

end
end EpsNets3D.Transversals.Polar16
