module

public import EpsNetsAnalysis.Transversals.Nodes.Base

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

/-- 取整在相距 h 的节点上造成的倍率，可用一个望远镜乘积控制。 -/
def drift (m h : ℕ) :=
  ((h:ℝ)+1)*(h+(m:ℝ))/((h:ℝ)*(h+m+1:ℝ))

theorem drift_one (m : ℕ) (z : 1 ≤ i) : 1 ≤ drift m i := by
  have l : 0 < (i:ℝ) := Nat.cast_pos.mpr z
  rw [drift,one_le_div (by positivity)]
  linarith [Nat.cast_nonneg (α:=ℝ) m]

theorem drift_prod (m b : ℕ) :
    ∏ i ∈ Icc 1 b,drift m i = ((b:ℝ)+1)*(m+1:ℝ)/(b+m+1:ℝ) := by
  induction b with
  | zero => simp;field_simp
  | succ n ih =>
    rw [prod_Icc_succ_top (by omega),ih,drift]
    push_cast
    field_simp
    ring

theorem drift_subset (m : ℕ) (s : A ⊆ Icc 1 b) :
    (∏ i ∈ A,drift m i) ≤ (m:ℝ)+1 := by
  apply (prod_le_prod_of_subset_of_one_le₀ s
    (fun i h => zero_le_one.trans (drift_one m (mem_Icc.mp (s h)).1))
    (fun i t _ => drift_one m (mem_Icc.mp t).1)).trans
  rw [drift_prod,div_le_iff₀ (by positivity)]
  nlinarith [Nat.cast_nonneg (α:=ℝ) m]

def delta (i j : ℕ) := i-j+(j-i)

theorem delta_left (h : i < j) : delta i j=j-i := by unfold delta;omega
theorem delta_right (h : j < i) : delta i j=i-j := by unfold delta;omega

theorem drift_total (m b j : ℕ) (g : j ≤ b) (u : A ⊆ (Icc 1 b).erase j) :
    (∏ i ∈ A,drift m (delta i j)) ≤ ((m:ℝ)+1)^2 := by
  · let L := A.filter fun i => i < j
    let H := A.filter fun i => ¬ i < j
    have l : (∏ i ∈ L,drift m (delta i j)) ≤ (m:ℝ)+1 := by
      let f := fun i => delta i j
      rw [←prod_image (f:=drift m) (g:=f) (by
        intro x a y c a'
        have lx := (mem_filter.mp a).2
        have ly := (mem_filter.mp c).2
        unfold f at a'
        rw [delta_left lx,delta_left ly] at a';omega)]
      refine drift_subset (b:=b) m ?_
      intro x t
      obtain ⟨i,k,rfl⟩ := mem_image.mp t
      rw [mem_Icc]
      unfold f
      have h := (mem_filter.mp k).2
      rw [delta_left h];omega
    have r : (∏ i ∈ H,drift m (delta i j)) ≤ (m:ℝ)+1 := by
      have z (i) (h : i ∈ H) : j < i := by
        obtain ⟨a,c⟩ := mem_filter.mp h
        have := (mem_erase.mp (u a)).1
        omega
      let f := fun i => delta i j
      rw [←prod_image (f:=drift m) (g:=f) (by
        intro x a y c a';unfold f at a'
        rw [delta_right (z x a),delta_right (z y c)] at a'
        have := z x a;have := z y c;omega)]
      refine drift_subset (b:=b) m ?_
      intro x t
      obtain ⟨i,k,rfl⟩ := mem_image.mp t
      rw [mem_Icc]
      unfold f
      have h := z _ k
      have := (mem_Icc.mp (mem_erase.mp (u (mem_filter.mp k).1)).2).2
      rw [delta_right h];omega
    have bnd (i) (k : i ∈ A) : 0 ≤ drift m (delta i j) := by
      have := (mem_erase.mp (u k)).1
      exact zero_le_one.trans (drift_one _ (by unfold delta;omega))
    rw [←prod_filter_mul_prod_filter_not A (fun i => i < j),sq]
    exact mul_le_mul l r (prod_nonneg fun i h => bnd _ (mem_filter.mp h).1) (by positivity)

end
end EpsNets3D.Transversals.Rank
