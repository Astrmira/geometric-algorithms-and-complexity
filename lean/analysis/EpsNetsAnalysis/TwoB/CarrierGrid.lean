module

public import EpsNetsAnalysis.TwoB.CarrierZeros

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper

variable {X : Type} {W G : Finset X} {z : X → ℝ} {k D : ℕ}
  {A : Set ℝ} {f : ℝ → ℝ} {ε : ℝ}

def index (Z : Finset ℝ) (x : ℝ) := (Z.filter (fun t => t ≤ x)).card

theorem same_gap {Z : Finset ℝ} (o : A.OrdConnected) (c : ContinuousOn f A)
    (q : ∀ t ∈ A, f t = 0 → t ∈ Z) {u v x : ℝ} (ha : u ∈ A) (hb : x ∈ A)
    (a : u ≤ x) (b : x ≤ v) (h : index Z u = index Z v) (e : f u < 0) : f x < 0 := by
  by_contra! m
  have d := o.out ha hb
  obtain ⟨t,j,g⟩ := intermediate_value_Icc a (c.mono d) (show (0 : ℝ) ∈ Set.Icc (f u) (f x)
    from ⟨e.le,m⟩)
  have n : u < t := j.1.lt_of_ne (by rintro rfl; exact e.ne g)
  have k : Z.filter (fun y => y ≤ u) ⊂ Z.filter (fun y => y ≤ v) := by
    refine ⟨fun _ w => mem_filter.mpr ⟨(mem_filter.mp w).1,(mem_filter.mp w).2.trans (a.trans b)⟩,
      fun s => ?_⟩
    exact n.not_ge (mem_filter.mp (s (mem_filter.mpr ⟨q t (d j) g,j.2.trans b⟩))).2
  exact (card_lt_card k).ne h

theorem large_fiber {T : Finset X} (g : X → ℕ) (z : ∀ x ∈ T, g x ≤ D)
    (w : k ≤ T.card) : ∃ j, k ≤ (D+1)*(T.filter fun x => g x = j).card := by
  by_contra! a
  let L := range (D+1)
  have q : T.filter (fun x => g x ∈ L) = T :=
    filter_true_of_mem (fun x h => mem_range.mpr (Nat.lt_succ_of_le (z x h)))
  have b : ∑ j ∈ L, (D+1)*(T.filter fun x => g x = j).card < ∑ _j ∈ L, k :=
    sum_lt_sum_of_nonempty (nonempty_range_add_one) (fun i _ => a i)
  rw [← mul_sum,sum_const,smul_eq_mul,sum_card_fiberwise_eq_card_filter,q] at b
  simp only [L,card_range] at b
  exact b.not_ge (Nat.mul_le_mul_left _ w)

theorem grid_hits (u : Grid W G z k (D+1)) (s : G ⊆ W)
    (v : ∀ x ∈ W, z x ∈ A) (o : A.OrdConnected) (c : ContinuousOn f A)
    (q : few A f D) (m : k ≤ (W.filter fun x => f (z x) < 0).card) :
    ∃ x ∈ G, f (z x) < 0 := by
  obtain ⟨Z,b,h⟩ := q
  obtain ⟨j,e⟩ := large_fiber (index Z ∘ z)
    (fun x _ => (card_le_card (filter_subset _ Z)).trans b) m
  obtain ⟨x,p,a,y,d,t,l,r⟩ := u _ (fun _ y => (mem_filter.mp (mem_filter.mp y).1).1) e
  obtain ⟨ya,ma⟩ := mem_filter.mp y
  obtain ⟨wa,fa⟩ := mem_filter.mp ya
  exact ⟨x,p,same_gap o c h (v _ wa) (v _ (s p)) l r (ma.trans (mem_filter.mp t).2.symm) fa⟩

theorem small_grid (W : Finset X) (p : W.Nonempty) (z : X → ℝ) (D : ℕ) (e : 0 < ε) :
    ∃ G ⊆ W, (G.card:ℝ) ≤ ((D:ℝ)+1)/ε ∧ Grid W G z ⌈ε*W.card⌉₊ (D+1) := by
  have q : (0:ℝ) < W.card := by exact_mod_cast card_pos.mpr p
  obtain ⟨G,s,h,b⟩ := grid W z (Nat.one_le_ceil_iff.mpr (mul_pos e q)) (D+1)
  refine ⟨G,s,?_,b⟩
  have w : (G.card:ℝ)*⌈ε*W.card⌉₊ ≤ ((D:ℝ)+1)*W.card := by exact_mod_cast h
  rw [le_div_iff₀ e]
  apply le_of_mul_le_mul_right _ q
  rw [mul_assoc]
  exact le_trans (mul_le_mul_of_nonneg_left (Nat.le_ceil _) (Nat.cast_nonneg _)) w

end
end EpsNets3D.TwoB.Carrier
