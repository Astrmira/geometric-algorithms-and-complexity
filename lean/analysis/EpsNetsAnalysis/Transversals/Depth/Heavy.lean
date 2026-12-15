module

public import EpsNetsAnalysis.Transversals.Depth.Cover

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


/-- 任取六个位置，前五个中有一对无法被单独截出。 -/
theorem forced (v : Fin 6 → Space 3) :
    ∃ i j, i ≠ j ∧ ∀ a : Form 3, eval a (v i) ≤ 0 → eval a (v j) ≤ 0 →
      ∃ k, i ≠ k ∧ j ≠ k ∧ eval a (v k) ≤ 0 := by
  by_contra! t
  apply sixth (I:=Fin 5) (by simp) (fun i => v i.castSucc) (v (Fin.last 5))
  intro i j l
  obtain ⟨a,r,s,h⟩ := t i.castSucc j.castSucc (by simpa using l)
  obtain ⟨f,m⟩ := shift v a
  have z (k) (p : i.castSucc ≠ k) (q : j.castSucc ≠ k) : eval f (v k) < 0 :=
    lt_of_le_of_ne (not_lt.mp (mt (m k).1.mp (h k p q).not_ge)) (m k).2
  exact ⟨f,z _ (Fin.castSucc_ne_last _) (Fin.castSucc_ne_last _),(m _).1.mpr r,(m _).1.mpr s,
    fun k a b => z _ (by simpa using a.symm) (by simpa using b.symm)⟩

variable {J : Type} {R : I → J → Prop} {w : I → ℝ}

theorem six_heavy (t : opt R = 3) (v : I → Space 3)
    (e : ∀ j, ∃ f : Form 3, ∀ i, R i j ↔ 0 < eval f (v i))
    (b : Feasible R w) (x : Fin 6 ↪ I) (u : ∀ i, β ≤ w (x i)) :
    1 + 3*β ≤ ∑ i, w i := by
  obtain ⟨i,j,l,h⟩ := forced (v ∘ x)
  have r : ¬Cover R {x i,x j} := by
    intro c
    have a := c.opt_le.trans (card_insert_le _ _)
    rw [card_singleton] at a
    omega
  unfold Cover at r
  push Not at r
  obtain ⟨q,y⟩ := r
  obtain ⟨f,g⟩ := e q
  have z (a) (p : a ∈ ({x i,x j}:Finset I)) : eval f (v a) ≤ 0 :=
    not_lt.mp (mt (g a).mpr (y a p))
  obtain ⟨k,ik,jk,d⟩ := h f (z _ (by simp)) (z _ (by simp))
  have n : ¬ R (x k) q := fun w => d.not_gt ((g _).mp w)
  let U := univ.filter fun a => ¬ R a q
  have sub : ({x i,x j,x k} : Finset I) ⊆ U := by
    have p := y (x i) (by simp)
    have o := y (x j) (by simp)
    simp [U,Finset.subset_iff]
    grind
  have s := sum_le_sum_of_subset_of_nonneg (f:=w) sub (fun _ _ _ => b.lo _)
  rw [sum_insert (by simp [x.injective.eq_iff,l,ik]),sum_insert (by simp [x.injective.eq_iff,jk]),
    sum_singleton] at s
  have m : load R w q + ∑ a ∈ U, w a = ∑ a,w a := sum_filter_add_sum_filter_not _ _ _
  linarith [b.hit q,u i,u j,u k]

theorem heavy_gap (t : opt R = 3) (v : I → Space 3)
    (e : ∀ j, ∃ f : Form 3, ∀ i, R i j ↔ 0 < eval f (v i))
    (b : Feasible R w) (c : ∑ i, w i = lp R)
    (x : Fin 6 ↪ I) (u : ∀ i, lp R/9 ≤ w (x i)) : gap R ≤ 2 := by
  have l := six_heavy t v e b x u
  rw [c] at l
  rw [gap,t,div_le_iff₀ (by linarith : 0 < lp R)]
  norm_num
  linarith

end
end EpsNets3D.Transversals.Depth
