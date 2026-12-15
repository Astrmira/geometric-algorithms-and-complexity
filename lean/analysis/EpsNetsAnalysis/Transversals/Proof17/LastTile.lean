module

public import EpsNetsAnalysis.Transversals.Proof17.Stress

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

omit [Fintype A] [Fintype B] in
theorem Gallery.last_eq (G : Gallery A B d) {i} (n : (G.lower i).card = d) :
    G.lower i = G.tile i :=
  eq_of_subset_of_card_le (G.sub i) (by rw [G.size,n])

omit [Fintype A] [Fintype B] in
theorem Gallery.last_only (G : Gallery A B d) {i j}
    (s : (G.lower i).card = d) (t : (G.lower j).card = d) : i = j := by
  have p := G.down (i:=i) (j:=j) (by simp [G.last_eq s])
  have q := G.down (i:=j) (j:=i) (by simp [G.last_eq t])
  exact p.resolve_right (fun r => q.elim (fun e => r.ne (congrArg G.height e)) r.not_gt)

omit [Fintype B] in
theorem Stress.linear (h : Stress G θ k V) (q : Stress G θ k W) (a : K) :
    Stress G θ k (fun M => W M - a * V M) := by
  constructor
  · intro M n p
    by_contra f
    exact p (by rw [show W M = 0 from Classical.byContradiction fun r => f (q.face M n r),
      show V M = 0 from Classical.byContradiction fun r => f (h.face M n r),mul_zero,sub_zero])
  intro M n i
  simp_rw [mul_sub,mul_left_comm (θ i _) a]
  rw [sum_sub_distrib,← mul_sum,q.balance M n,h.balance M n,mul_zero,sub_zero]

theorem proportional (c : FreeCols θ) (h : Stress G θ d V) (q : Stress G θ d W)
    (f : ∀ i, V (G.tile i).val ≠ 0) :
    ∃ a : K, ∀ M : Multiset A, M.card = d → W M = a * V M := by
  have t : ∃ a : K, ∀ i, (G.lower i).card = d → W (G.lower i).val - a * V (G.lower i).val = 0 := by
    by_cases z : ∃ i, (G.lower i).card = d
    · obtain ⟨i,u⟩ := z
      refine ⟨W (G.tile i).val / V (G.tile i).val,fun j t => ?_⟩
      rw [G.last_only t u,G.last_eq u,div_mul_cancel₀ _ (f i),sub_self]
    exact ⟨0,fun i b => (z ⟨i,b⟩).elim⟩
  obtain ⟨a,y⟩ := t
  exact ⟨a,fun M n => sub_eq_zero.mp (detect c (h.linear q a) y M n)⟩

omit [Fintype B] in
theorem Stress.shift (h : Stress G θ d V) (S : Multiset A) (n : S.card+k=d) :
    Stress G θ k (fun M => V (S+M)) := by
  constructor
  · intro M r u
    obtain ⟨i,b⟩ := h.face (S+M) (by rw [Multiset.card_add,r,n]) u
    rw [Multiset.toFinset_add] at b
    exact ⟨i,subset_union_right.trans b⟩
  intro M r i
  simp_rw [← add_assoc]
  exact h.balance _ (by rw [Multiset.card_add];omega) i

omit [Fintype B] in
theorem Stress.combo {I : Type} [Fintype I] {U : I → Multiset A → K}
    (b : ∀ i, Stress G θ k (U i)) (f : I → K) :
    Stress G θ k (fun M => ∑ i, f i * U i M) := by
  constructor
  · intro M n t
    by_contra h
    refine t (sum_eq_zero fun i _ => ?_)
    rw [show U i M = 0 from Classical.byContradiction fun a => h ((b i).face M n a),mul_zero]
  intro M n r
  simp_rw [mul_sum,mul_left_comm (θ r _) (f _)]
  rw [sum_comm]
  exact sum_eq_zero fun i _ => by rw [← mul_sum,(b i).balance M n,mul_zero]

end
end EpsNets3D.Transversals.Records.Stair
