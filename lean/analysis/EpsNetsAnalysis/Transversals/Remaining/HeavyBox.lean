module

public import EpsNetsAnalysis.Transversals.Remaining.LocalLevel

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I : Type} {X : I → Point d} {f : I → Cube d h}
  {S : Finset I} {j : Level h}
variable [Fintype I] {P : Law I} {r : ℝ} {T : Finset I}

theorem fan_pos (d : ℕ) : 0 < fan d := pow_pos (by unfold period;omega) _

theorem heavy_piece {J : Type} [DecidableEq J] {b : ℕ} (bp : 0 < b) (rp : 0 < r)
    (g : I → J) (cnt : (T.image g).card ≤ b) (heavy : 1/r ≤ mass P T) :
    ∃ q, 1/(b*r) ≤ mass P (T.filter (fun i => g i = q)) := by
  have pos : 0 < mass P T := (by positivity : 0 < 1/r).trans_le heavy
  have ne : T.Nonempty := by
    by_contra z
    rw [not_nonempty_iff_eq_empty.mp z,mass,sum_empty] at pos
    exact lt_irrefl _ pos
  let amt := fun q => mass P (T.filter (fun i => g i = q))
  obtain ⟨q,_,maxi⟩ := exists_max_image _ amt (ne.image g)
  have s : ∑ y ∈ T.image g, amt y = mass P T :=
    sum_fiberwise_of_maps_to (g:=g) (fun i m => mem_image_of_mem g m) P.mass
  have a := sum_le_sum maxi
  rw [s,sum_const,nsmul_eq_mul] at a
  have v : 0 ≤ amt q := sum_nonneg fun i _ => P.nonneg i
  have l := heavy.trans (a.trans (mul_le_mul_of_nonneg_right (Nat.cast_le.mpr cnt) v))
  refine ⟨q,?_⟩
  rw [mul_comm,← div_div,div_le_iff₀ (by positivity),mul_comm]
  exact l

def ClosedTrace (X : I → Point d) (T : Finset I) :=
  ∃ c ρ, ∀ i, i ∈ T ↔ sqdist (X i) c ≤ ρ

theorem heavy_box (D : 1 ≤ d) (fit : ∀ i, Inside (f i) (X i)) (seed : Seed f S)
    (rp : 0 < r) (trace : ClosedTrace X T) (heavy : 1/r ≤ mass P T)
    (miss : ∀ i ∈ S, i ∉ T) :
    ∃ z, 1/(fan d*r) ≤ mass P (T ∩ pull f (rim X f S z)) := by
  obtain ⟨c,ρ,eq⟩ := trace
  obtain ⟨j,u⟩ := level_for d h ρ
  let g := fun i => parent j (f i)
  have inj : Set.InjOn (binCode (d:=d) (k:=h-j.val)) (↑(T.image g) : Set (Cube d (h-j.val))) := by
    intro l a r b e
    obtain ⟨i,ii,rfl⟩ := mem_image.mp a
    obtain ⟨y,yy,rfl⟩ := mem_image.mp b
    exact one_bin D (fit i) (fit y) u ((eq _).mp ii) ((eq _).mp yy) e
  have cnt : (T.image g).card ≤ fan d := by
    rw [← card_image_of_injOn inj]
    apply (card_le_univ _).trans
    simp [fan]
  obtain ⟨q,l⟩ := heavy_piece (fan_pos _) rp g cnt heavy
  refine ⟨⟨j,q⟩,l.trans ?_⟩
  apply sum_le_sum_of_subset_of_nonneg _ (fun i _ _ => P.nonneg i)
  intro i m
  obtain ⟨b,p⟩ := mem_filter.mp m
  refine mem_inter.mpr ⟨b,(pull_iff ..).mpr (mem_filter.mpr ⟨mem_univ _,p,?_⟩)⟩
  rcases u.2 with a|a
  · exact Or.inl a
  · exact Or.inr (exposed_of_miss D fit seed ((eq i).mp b) a
      (fun y h => lt_of_not_ge (fun z => miss y h ((eq y).mpr z))))

end
end EpsNets3D.Transversals.GridEntropy
