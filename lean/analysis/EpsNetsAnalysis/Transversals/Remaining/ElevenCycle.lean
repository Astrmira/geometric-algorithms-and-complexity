module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenWheel

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}
variable {a b : I} {s : ℝ} {r : ℕ → I} {m i j k : ℕ}

omit [Fintype I] in
theorem delta_rot (v : I → Space 4) (a b : I) (s : ℝ) (x y z : I) :
    delta v a b s x y z = delta v a b s y z x := by
  unfold delta
  rw [br_swap3 v a b y x z,br_swap2 v a b x y z,neg_neg]

omit [Fintype I] in
theorem delta_rev (v : I → Space 4) (a b : I) (s : ℝ) (x y z : I) :
    delta v a b s x z y = -delta v a b s x y z := by
  unfold delta
  rw [br_swap3 v a b x y z,mul_neg]

theorem Wheel.inj (w : Wheel v a b s r m) (hi : i < m) (hj : j < m) (e : r i = r j) :
    i = j := by
  rcases lt_trichotomy i j with h|h|h
  · exact (w.distinct _ _ h hj e).elim
  · exact h
  exact (w.distinct _ _ h hi e.symm).elim

theorem Wheel.cover (w : Wheel v a b s r m) (h : x ∈ rim v a b) :
    ∃ i < m, r i = x := by
  have sub : (range m).image r ⊆ rim v a b := by
    intro i hi
    obtain ⟨k,hk,rfl⟩ := mem_image.mp hi
    exact w.inside _ (mem_range.mp hk)
  have eq : (range m).image r = rim v a b := by
    apply eq_of_subset_of_card_le sub
    rw [card_image_of_injOn (fun i hi j hj e => w.inj (mem_range.mp hi) (mem_range.mp hj) e),
      card_range,w.size]
  rw [← eq] at h
  simpa using h

theorem Wheel.nonzero (w : Wheel v a b s r m) (hi : i < m) (hj : j < m)
    (hk : k < m) (ik : i ≠ k) (jk : j ≠ k) :
    r k ∉ ({a,b,r i,r j} : Finset I) := by
  have h := rim_out (w.inside _ hk)
  simp [h.1,h.2,show r k ≠ r i from fun e => ik (w.inj hi hk e.symm),
    show r k ≠ r j from fun e => jk (w.inj hj hk e.symm)]

theorem Wheel.consecutive (w : Wheel v a b s r m) (g : Hull v) (l : i < j) (hj : j < m)
    (e : Face v {a,b,r i,r j}) : j = i+1 ∨ (i = 0 ∧ j+1 = m) := by
  by_contra! h
  have hi : i < m := by omega
  obtain ⟨k,hk,ord⟩ : ∃ k < m, k < i ∨ j < k := by
    by_cases iz : i = 0
    · exact ⟨j+1,by omega,Or.inr (by omega)⟩
    exact ⟨0,by omega,Or.inl (by omega)⟩
  have side := (g.one_side a b (r i) (r j)
    (rim_triple w.ab (w.inside _ hi) (w.inside _ hj) (w.distinct _ _ l hj))).mp e
    (r (i+1)) (w.nonzero hi hj (by omega) (by omega) (by omega))
    (r k) (w.nonzero hi hj hk (by omega) (by omega))
  have p : 0 < delta v a b s (r i) (r j) (r k) := by
    rcases ord with o|o
    · rw [← delta_rot]
      exact w.orient _ _ _ o l hj
    exact w.orient _ _ _ l o hk
  have n : delta v a b s (r i) (r j) (r (i+1)) < 0 := by
    rw [delta_rev];exact neg_neg_of_pos (w.orient _ _ _ (by omega) (by omega) hj)
  apply (mul_neg_of_neg_of_pos n p).not_ge
  unfold delta
  convert mul_nonneg (sq_nonneg s) side.le using 1
  ring

end
end EpsNets3D.Transversals.Eleven
