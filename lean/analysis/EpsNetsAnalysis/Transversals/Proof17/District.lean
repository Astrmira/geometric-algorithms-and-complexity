module

public import EpsNetsAnalysis.Transversals.Proof17.Chart

@[expose] public section
namespace EpsNets3D.Transversals.Records.Atlas
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} (w : A → Axes →ₗ[ℝ] ℝ) {i j k : A} {x : Axes}

def region (i : A) : Set Axes := {x | ∀ j, j ≠ i → w j x < w i x}
def district (i : A) : Set Plane := lift ⁻¹' region w i

theorem convex_region (i : A) : Convex ℝ (region w i) := by
  intro x u y v a b ha hb t j n
  simp only [map_add,map_smul,smul_eq_mul]
  rcases ha.eq_or_lt with h|h
  · subst a
    simpa [show b = 1 by linarith] using v j n
  exact add_lt_add_of_lt_of_le (mul_lt_mul_of_pos_left (u j n) h)
    (mul_le_mul_of_nonneg_left (v j n).le hb)

theorem open_region [Fintype A] (i : A) : IsOpen (region w i) := by
  unfold region
  simp only [Set.ofPred_forall]
  exact isOpen_iInter_of_finite fun j => isOpen_iInter_of_finite fun _ =>
    isOpen_lt (w j).continuous_of_finiteDimensional (w i).continuous_of_finiteDimensional

theorem apart (i j : A) (t : (district w i ∩ district w j).Nonempty) : i = j := by
  by_contra n
  obtain ⟨x,h,r⟩ := t
  exact (h j (Ne.symm n)).not_ge (r i n).le

theorem region_density (h : (region w i).Nonempty) (t : ∀ j, w j x ≤ w i x) :
    x ∈ closure (region w i) := by
  obtain ⟨y,b⟩ := h
  have m : Tendsto (fun a : ℝ => x + a • y) (𝓝[>] 0) (𝓝 x) := by
    have c : Continuous (fun a : ℝ => x + a • y) := by fun_prop
    simpa using (c.continuousWithinAt (x:=(0:ℝ)) (s:=Set.Ioi 0)).tendsto
  refine mem_closure_of_tendsto m ?_
  filter_upwards [self_mem_nhdsWithin] with a p j n
  simp only [map_add,map_smul,smul_eq_mul]
  exact add_lt_add_of_le_of_lt (t j) (mul_lt_mul_of_pos_left (b j n) p)

theorem visible (x : Axes) (u : 0 < radius x) (i : A) :
    proj x ∈ district w i ↔ x ∈ region w i := by
  change (∀ j, j ≠ i → w j (lift (proj x)) < w i (lift (proj x))) ↔ _
  conv_rhs => rw [← chart_eq u]
  simp only [region,Set.mem_ofPred_eq,map_smul,smul_eq_mul,mul_lt_mul_iff_right₀ u]

theorem image (i : A) (t : ∀ y ∈ region w i, 0 < radius y) :
    proj '' region w i = district w i := by
  exact Set.Subset.antisymm (Set.image_subset_iff.mpr fun y m => (visible w y (t y m) i).mpr m)
    fun p e => ⟨lift p,e,right p⟩

theorem boundary (i : A) (t : ∀ y ∈ region w i, 0 < radius y) (h : (region w i).Nonempty)
    (u : 0 < radius x) :
    proj x ∈ closure (district w i) ↔ ∀ j, w j x ≤ w i x := by
  constructor
  · intro l j
    have r : district w i ⊆ {p | w j (lift p) ≤ w i (lift p)} := by
      intro p b
      change w j (lift p) ≤ w i (lift p)
      rcases eq_or_ne j i with e|e
      · exact e ▸ le_rfl
      exact (b j e).le
    have a : w j (lift (proj x)) ≤ w i (lift (proj x)) :=
      (isClosed_le ((w j).continuous_of_finiteDimensional.comp lift_cont)
        ((w i).continuous_of_finiteDimensional.comp lift_cont)).closure_subset (closure_mono r l)
    rw [← chart_eq u,map_smul,map_smul]
    exact mul_le_mul_of_nonneg_left a u.le
  intro r
  rw [← image w i t]
  exact mem_closure_image (proj_cont u) (region_density w h r)

end
end EpsNets3D.Transversals.Records.Atlas
