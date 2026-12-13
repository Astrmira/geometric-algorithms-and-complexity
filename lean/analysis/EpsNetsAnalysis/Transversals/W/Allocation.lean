module

public import EpsNetsAnalysis.Transversals.W.Grant

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

abbrev Book (I : Type) := ℕ → Money I

def reserve (D : ℕ) (m : Book I) (k : ℕ) (S : I) : ℝ :=
  1 - ∑ j ∈ Ico k D, paid (m j) S

structure Stage (z : Stops l) (m : Book I) (b : ℕ) : Prop where
  budget : ∀ k, b ≤ k → Budget z k (m k)
  rest : ∀ k, b ≤ k → ∀ S, 0 ≤ reserve g.D m k S
  done : ∀ k, b ≤ k → ∀ S, k ≤ z.idx S → reserve g.D m k S = 0
  rule : ∀ k, b ≤ k → k < g.D →
    m k = grant z k (m (k+3)) (reserve g.D m (k+1))

variable {m : Book I} {b : ℕ}

omit [Fintype I] in
theorem reserve_step (m : Book I) (S : I) {b D : ℕ} (h : b < D) :
    reserve D m b S = reserve D m (b+1) S - paid (m b) S := by
  unfold reserve
  rw [sum_Ico_eq_add_neg _ h.le,sum_Ico_eq_add_neg _ h,sum_range_succ]
  ring

theorem Stage.upper (a : Stage z m b) (S : I) : reserve g.D m b S ≤ 1 := by
  unfold reserve
  exact sub_le_self _ (sum_nonneg fun j hj => sum_nonneg
    fun p _ => (a.budget j (mem_Ico.mp hj).1).wallet.pos S p)

theorem stage_top (z : Stops l) : Stage z (fun _ _ _ => 0) g.D := by
  refine ⟨fun k _ => empty_budget z k,fun k h S => ?_,fun k h S hs => ?_,fun k h hk => ?_⟩
  · simp [reserve,Ico_eq_empty_of_le h]
  · have := z.before_end S
    omega
  · omega

theorem Stage.next (a : Stage z m (b+1)) (hb : b < g.D) :
    ∃ f, Stage z f b := by
  let r := reserve g.D m (b+1)
  let ν := m (b+3)
  let f := fun j => if j = b then grant z b ν r else m j
  have hf : f b = grant z b ν r := ite_eq_left rfl
  have keep (k) (h : b < k) : f k = m k := ite_eq_right (ne_of_gt h)
  have same (k) (h : b < k) : reserve g.D f k = reserve g.D m k := by
    funext S
    unfold reserve
    congr 1
    exact sum_congr rfl fun j hj => by rw [keep j (lt_of_lt_of_le h (mem_Ico.mp hj).1)]
  have prev : Budget z (b+3) ν := a.budget _ (by omega)
  have step (S) : reserve g.D f b S = r S - paid (grant z b ν r) S := by
    rw [reserve_step f S hb,same _ (by omega),hf]
  have nonneg : ∀ S, 0 ≤ r S := a.rest _ le_rfl
  refine ⟨f,?_,?_,?_,?_⟩
  · intro k h
    rcases h.eq_or_lt with rfl|lt
    · rw [hf];exact grant_budget prev nonneg a.upper
    rw [keep _ lt];exact a.budget k lt
  · intro k h S
    rcases h.eq_or_lt with rfl|lt
    · rw [step];exact sub_nonneg.mpr (paid_grant prev (nonneg S)).1
    rw [same _ lt];exact a.rest k lt S
  · intro k h S hs
    rcases h.eq_or_lt with rfl|lt
    · rw [step]
      rcases hs.eq_or_lt with eq|lt
      · exact sub_eq_zero.mpr ((paid_grant prev (nonneg S)).2 eq.symm).symm
      rw [grant_cut _ _ _ _ lt,sub_zero]
      exact a.done _ le_rfl S lt
    rw [same _ lt];exact a.done k lt S hs
  · intro k h hk
    rw [same _ (by omega),keep (k+3) (by omega)]
    rcases h.eq_or_lt with rfl|lt
    · exact hf
    rw [keep _ lt];exact a.rule k lt hk

/-- 所有尺度上的非负分配，每个矩形恰好一单位。 -/
structure Plan (z : Stops l) (m : Book I) : Prop where
  budget : ∀ k, Budget z k (m k)
  total : ∀ S, (∑ k ∈ range g.D, paid (m k) S) = 1
  far : ∀ k, k < g.D → ∀ T d,
    (∑ j ∈ range (k+1), paid (m j) T) * center z (k+3) (m (k+3)) T d =
      m k T (some d) * (192*(width (k+3):ℝ))

theorem plan_exists (z : Stops l) : ∃ m, Plan z m := by
  have ex : ∃ m, Stage z m 0 :=
    Nat.decreasingInduction' (motive := fun k => ∃ m, Stage z m k)
      (fun _ h _ ⟨_,a⟩ => a.next h) (Nat.zero_le _) ⟨_,stage_top z⟩
  obtain ⟨m,a⟩ := ex
  have all (S) : (∑ k ∈ range g.D, paid (m k) S) = 1 := by
    have h := a.done _ le_rfl S (Nat.zero_le _)
    rw [reserve,sum_Ico_eq_add_neg _ (Nat.zero_le _),range_zero,sum_empty,neg_zero,add_zero] at h
    exact (sub_eq_zero.mp h).symm
  refine ⟨m,fun k => a.budget k (Nat.zero_le _),all,?_⟩
  intro k hk T d
  have e : (∑ j ∈ range (k+1), paid (m j) T) = reserve g.D m (k+1) T := by
    unfold reserve
    exact eq_sub_iff_add_eq.mpr ((sum_range_add_sum_Ico _ hk).trans (all T))
  rw [e,a.rule k (Nat.zero_le _) hk,grant_rule]
  by_cases h : z.idx T ≤ k
  · rw [gate_on h]
  rw [a.done _ (Nat.zero_le _) T (by omega),zero_mul,gate_zero]

theorem Plan.pos (a : Plan z m) (k S p) : 0 ≤ m k S p := (a.budget k).wallet.pos S p

theorem Plan.nonneg (a : Plan z m) (k S) : 0 ≤ paid (m k) S :=
  sum_nonneg fun p _ => a.pos k S p

end
end EpsNets3D.Transversals.W
