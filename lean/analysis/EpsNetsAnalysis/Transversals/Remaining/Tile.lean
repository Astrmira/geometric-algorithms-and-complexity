module

public import EpsNetsAnalysis.Transversals.Remaining.ShrinkGrid

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I J : Type} [Fintype I] [Fintype J]
  {x : I → Point d} {c : J → Point d} {ρ : J → ℝ} {t : ℝ}
variable {W : Type} [Fintype W] {q : W → Cube d h} {r k : ℝ}

def tiled (t : ℝ) (q : W → Cube d h) (x : I → Point d) (z : W × I) :=
  place t (q z.1) (x z.2)

theorem tile_count (tp : 0 < t) (w : W) (p : Point d) (s : ℝ) :
    (univ.filter fun i => sqdist (x i) p < s).card ≤
      (univ.filter fun z => sqdist (tiled t q x z) (place t (q w) p) < t^2*s).card := by
  apply card_le_card_of_injOn (Prod.mk w)
  · intro i m
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    change sqdist (place t (q w) (x i)) _ < _
    rw [place_dist]
    exact mul_lt_mul_of_pos_left (mem_filter.mp m).2 (pow_pos tp _)
  · exact fun _ _ _ _ e => congrArg Prod.snd e

theorem tile_entropy [Nonempty W] [Nonempty I] (iq : Function.Injective q) :
    entropy (pushed (equidistributed (W × I)) (q ∘ Prod.fst)).mass ≤
      log ((Fintype.card (Cube d h):ℝ)/Fintype.card W) := by
  apply small_fibers _ Fintype.card_pos
  intro z
  rw [Fintype.card_prod]
  apply Nat.mul_le_mul_left
  let A := univ.filter fun u : W × I => q u.1 = z
  have inj : Set.InjOn Prod.snd (↑A : Set (W × I)) := by
    intro u a v b e
    exact Prod.ext (iq ((mem_filter.mp a).2.trans (mem_filter.mp b).2.symm)) e
  convert (card_image_of_injOn inj).ge.trans (card_le_univ _) using 1
  congr 1
  ext x; simp [A]

omit [Fintype J] in
theorem tile_bill (m : TinyCopy x c ρ t) (iq : Function.Injective q) (pos : ∀ j, 0 < ρ j)
    (hard : Needs x c ρ (Fintype.card W / r) k) {U : Finset (W × I)}
    (hit : UniformHits (tiled t q x) r U) :
    (Fintype.card W:ℝ)*k ≤ U.card := by
  let cut := fun w => U.filter fun u => u.1 = w
  have bound (w : W) (_ : w ∈ univ) : k ≤ ((cut w).card:ℝ) := by
    apply le_trans _ (Nat.cast_le.mpr (card_image_le (s:=cut w) (f:=Prod.snd)))
    apply hard
    intro j h
    have b := (tile_count (x:=x) (q:=q) m.1 w (c j) (ρ j))
    have threshold := h.le.trans (Nat.cast_le.mpr b)
    rw [div_mul_eq_mul_div,← Nat.cast_mul,← Fintype.card_prod] at threshold
    obtain ⟨⟨z,i⟩,l,u⟩ := hit _ _ (mul_pos (pow_pos m.1 _) (pos _)) threshold
    obtain ⟨e,a⟩ := only_local m (w:=q w) (v:=q z) i j u
    exact ⟨i,mem_image.mpr ⟨(z,i),mem_filter.mpr ⟨l,iq e⟩,rfl⟩,a⟩
  have v := sum_le_sum bound
  have sz : ∑ w,(cut w).card = U.card := by
    unfold cut
    simpa using sum_card_fiberwise_eq_card_filter U univ Prod.fst
  rwa [sum_const,card_univ,nsmul_eq_mul,← Nat.cast_sum,sz] at v

end
end EpsNets3D.Transversals.GridEntropy
