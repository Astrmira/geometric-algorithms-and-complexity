module

public import EpsNetsAnalysis.Transversals.Progress.Greedy

@[expose] public section
namespace EpsNets3D.Transversals.Cube
noncomputable section
open Finset Nav
open scoped Classical

variable {I : Type} {x : I → Space 3} {G : Finset I}

def Run (x : I → Space 3) (G : Finset I) :=
  (∀ j, ∃ i ∈ G, Eucl x i j ∧ ‖x i‖ ≤ ‖x j‖) ∧
  (∀ i ∈ G, ∀ j ∈ G, i ≠ j →
    (‖x i‖ ≤ ‖x j‖ ∧ ¬ Eucl x i j) ∨ (‖x j‖ ≤ ‖x i‖ ∧ ¬ Eucl x j i))

def Apart (p q : Space 3) :=
  2*inner ℝ p q ≤ ‖p‖^2 ∧ 2*inner ℝ p q ≤ ‖q‖^2

theorem separated (run : Run x G) {i j : I} (hi : i ∈ G) (hj : j ∈ G) (ne : i ≠ j) :
    Apart (x i) (x j) := by
  rcases run.2 i hi j hj ne with ⟨a,b⟩|⟨a,b⟩
  · exact ⟨not_lt.mp b,(not_lt.mp b).trans (pow_le_pow_left₀ (norm_nonneg _) a 2)⟩
  · unfold Eucl edge at b
    rw [real_inner_comm] at b
    exact ⟨(not_lt.mp b).trans (pow_le_pow_left₀ (norm_nonneg _) a 2),not_lt.mp b⟩

-- 此陈述只涉及一个首点、一个候选和一组向量，不要求它们来自任何贪心运行。
def LocalCap : Prop :=
  ∀ (h w : Space 3) (P : Finset (Space 3)), h ≠ 0 → w ≠ 0 → edge h w → ‖h‖ ≤ ‖w‖ →
    (∀ p ∈ P, ‖h‖ ≤ ‖p‖ ∧ edge w p ∧ ¬ edge h p) →
    (∀ p ∈ P, ∀ q ∈ P, p ≠ q → Apart p q) →
    P.card ≤ if edge w h then 5 else 6

theorem local_bound (ok : Valid x) (run : Run x G) (cap : LocalCap) (w : I) :
    (G.filter (Eucl x w)).card ≤ 6 := by
  obtain ⟨i,hi,vi,li⟩ := run.1 w
  let H := G.filter fun i => Eucl x i w
  have mi : i ∈ H := mem_filter.mpr ⟨hi,vi⟩
  obtain ⟨h,mh,first⟩ := exists_min_image H (fun j => ‖x j‖) ⟨i,mi⟩
  obtain ⟨gh,eh⟩ := mem_filter.mp mh
  have lw := (first i mi).trans li
  let F := G.filter (Eucl x w)
  let S := F.erase h
  have subset : S ⊆ G := (erase_subset _ _).trans (filter_subset ..)
  have inj : Set.InjOn x S := by
    intro a ha b hb eq
    by_contra ne
    have r := (separated run (subset ha) (subset hb) ne).1
    rw [eq] at r
    exact (edge_self (ok b)).not_ge r
  have data (p) (mp : p ∈ S) : ‖x h‖ ≤ ‖x p‖ ∧ edge (x w) (x p) ∧ ¬ edge (x h) (x p) := by
    obtain ⟨ne,mf⟩ := mem_erase.mp mp
    obtain ⟨gp,cov⟩ := mem_filter.mp mf
    refine ⟨?_,cov,not_lt.mpr (separated run gh gp ne.symm).1⟩
    by_cases ll : ‖x p‖ ≤ ‖x w‖
    · have v : Eucl x p w := by
        unfold Eucl edge
        rw [real_inner_comm]
        exact (pow_le_pow_left₀ (norm_nonneg _) ll 2).trans_lt cov
      exact first p (mem_filter.mpr ⟨gp,v⟩)
    · exact lw.trans (not_le.mp ll).le
  have a : (S.image x).card ≤ if edge (x w) (x h) then 5 else 6 := by
    apply cap _ _ _ (ok h) (ok w) eh lw
    · intro p mp
      obtain ⟨j,mj,rfl⟩ := mem_image.mp mp
      exact data j mj
    · intro p mp q mq ne
      obtain ⟨j,mj,rfl⟩ := mem_image.mp mp
      obtain ⟨k,mk,rfl⟩ := mem_image.mp mq
      exact separated run (subset mj) (subset mk) (fun eq => ne (congrArg x eq))
  rw [card_image_of_injOn inj] at a
  change F.card ≤ 6
  unfold S at a
  split at a
  · have := card_le_card (show F ⊆ insert h (F.erase h) from fun j hj => by
      by_cases e : j = h
      · exact mem_insert.mpr (.inl e)
      · exact mem_insert.mpr (.inr (mem_erase.mpr ⟨e,hj⟩)))
    have := card_insert_le h (F.erase h)
    omega
  · rename_i no
    have absent : h ∉ F := fun m => no (mem_filter.mp m).2
    rwa [erase_eq_of_notMem absent] at a

theorem greedy_bound [Fintype I] (ok : Valid x) (run : Run x G) (cap : LocalCap) :
    (G.card : ℝ) ≤ 6*lp (Eucl x) ∧ G.card ≤ 6*opt (Eucl x) :=
  Six.charge ok.solvable G (local_bound ok run cap)

-- 分别缩放两个立方体代表元，保留长度比例约束和夹角约束。
theorem pair {p q : Space 3} {s t : ℝ} (hs : 0 < s) (ht : 0 < t)
    (sep : Apart p q) :
    let u := (2*s) • p
    let v := (2*t) • q
    2*inner ℝ u v ≤ ‖u‖*‖v‖ ∧
    2*inner ℝ u v*s ≤ ‖u‖^2*t ∧ 2*inner ℝ u v*t ≤ ‖v‖^2*s := by
  have h : 2*inner ℝ p q ≤ ‖p‖*‖q‖ := by
    rcases le_total ‖p‖ ‖q‖ with e|e
    · nlinarith [sep.1,norm_nonneg p]
    · nlinarith [sep.2,norm_nonneg q]
  dsimp only
  rw [real_inner_smul_left,real_inner_smul_right,norm_smul,norm_smul,
    Real.norm_eq_abs,Real.norm_eq_abs,abs_of_pos (by positivity : 0 < 2*s),
    abs_of_pos (by positivity : 0 < 2*t)]
  exact ⟨by linarith only [mul_le_mul_of_nonneg_left h (by positivity : 0 ≤ s*t)],
    by linarith only [mul_le_mul_of_nonneg_left sep.1 (by positivity : 0 ≤ s^2*t)],
    by linarith only [mul_le_mul_of_nonneg_left sep.2 (by positivity : 0 ≤ t^2*s)]⟩

end
end EpsNets3D.Transversals.Cube
