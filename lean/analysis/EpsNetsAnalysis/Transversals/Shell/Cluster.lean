module

public import EpsNetsAnalysis.Transversals.Shell.Merit
public import EpsNetsAnalysis.Transversals.Occurrences.Largest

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


structure Rare (X S : Finset I) (Y g : I → ℝ) (b : ℕ) (ξ : ℤ)
    (t a : ℝ) (ι : ℤ) (σ τ : Bool) (K K₀ : ℝ) (i : ℕ) (p : I) : Prop
    extends Aligned X S Y g b ξ t a ι σ τ i p where
  fall : event X Y b ι σ K i p
  quiet : ¬small X Y σ (rough b ι) (deep b ι) K₀ a i

theorem block_width (Z : Finset I) (i : ℕ)
    (v : ∀ x ∈ Z,Aligned X S Y g b ξ t a ι σ τ i x) :
    ((Z.image (thin τ g i)).card:ℝ) ≤ 256 := by
  have a := branching Z g (label τ ((i:ℤ)+5) t) (i:=(i:ℤ)-3) (n:=8) (j:=(i:ℤ)+5)
    (s:=τ) (by omega) (fun p m => (v p m).hor)
  exact_mod_cast a

theorem cluster {w r : ℝ} (e : 0 < D) (d : 0 < w) (u : 0 < r)
    (y : ∀ p ∈ A,f p < D)
    (h : ∀ p ∈ A,Rare X S Y g b ξ t a ι σ τ K K₀ (f p) p)
    (c : r/w ≤ (A.card:ℝ)) :
    ∃ k ∈ keys X Y g b ι σ τ K D,∃ T : Finset I,T ⊆ A ∧
      r/(w*D*256) ≤ T.card ∧ ∀ p ∈ T,Special X S Y g b ξ t a ι σ τ K K₀ k p := by
  have z : A.image f ⊆ range D := by
    intro l m
    obtain ⟨p,v,rfl⟩ := mem_image.mp m
    exact mem_range.mpr (y p v)
  obtain ⟨p,l,q⟩ := Occurrences.largest d u (show (0:ℝ) < D by positivity)
    (Nat.cast_le.mpr ((card_le_card z).trans_eq (card_range D))) c
  let W := Cross.part A f p
  have m (x) (s : x ∈ W) : Rare X S Y g b ξ t a ι σ τ K K₀ (f p) x := by
    obtain ⟨o,j⟩ := Cross.mem.mp s
    rw [←j];exact h _ o
  have k := block_width W (f p) (fun _ s => (m _ s).toAligned)
  obtain ⟨j,z,c₀⟩ := Occurrences.largest (by positivity : 0 < w*D) u
    (by norm_num : (0:ℝ)<256) k q
  refine ⟨_,activated (τ:=τ) (g:=g) (y p l) (m j z).member (m j z).fall,
    _,(Cross.sub _ _).trans (Cross.sub _ _),c₀,?_⟩
  intro x v
  obtain ⟨a',b'⟩ := Cross.mem.mp v
  have o := m x a'
  refine ⟨o.toAligned,pool_in.mpr ⟨o.member,?_,o.fall⟩,o.quiet⟩
  change stamp Y g b ι σ τ (f p) x=stamp Y g b ι σ τ (f p) j
  exact Prod.ext rfl (Prod.ext (o.vert.trans (m j z).vert.symm) b')

end
end EpsNets3D.Transversals.Shell
