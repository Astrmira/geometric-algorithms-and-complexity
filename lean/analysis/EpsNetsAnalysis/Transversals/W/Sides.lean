module

public import EpsNetsAnalysis.Transversals.W.Portions

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def diag (g : Scene I) (T S : I) :=
  g.In S (g.X.lo T) (g.Y.lo T) ∨ g.In S (g.X.hi T) (g.Y.hi T)

def side (z : Stops l) (k : ℕ) (T S : I) :=
  z.idx S ≤ k ∧ Stops.Close l k T S ∧ diag g T S

variable {k : ℕ} {S T : I} {μ : Money I} {d : Bool}

omit [Fintype I] in
/-- 非交叉的跨越包含目标的一整条边，必触及预先固定的一条对角线的端点。 -/
theorem side_or_cross (o : g.Over d S T) : diag g T S ∨ g.Cross d S T := by
  rcases near_cases (near_swap o.2) with f|h|h
  · exact Or.inr ⟨o.1,f⟩
  · left;left
    cases d
    · exact ⟨o.1.has (lo_mem _ _),h⟩
    · exact ⟨h,o.1.has (lo_mem _ _)⟩
  · left;right
    cases d
    · exact ⟨o.1.has (hi_mem _ _),h⟩
    · exact ⟨h,o.1.has (hi_mem _ _)⟩

theorem side_bound (z : Stops l) (k : ℕ) (T : I) :
    (univ.filter (side z k T)).card ≤ 64*width k := by
  let U := univ.filter (side z k T)
  let hit := fun x y S => g.In S x y
  have lim (x y) : (U.filter (hit x y)).card ≤ 32*width k := by
    apply z.local_depth (t := T) (x := x) (y := y)
    · exact fun i h => (mem_filter.mp (mem_filter.mp h).1).2.1
    · exact fun i h => (mem_filter.mp h).2
    · exact fun i h => (mem_filter.mp (mem_filter.mp h).1).2.2.1
  apply le_trans (cover2 U (hit (g.X.lo T) (g.Y.lo T)) (hit (g.X.hi T) (g.Y.hi T))
    (fun _ h => (mem_filter.mp h).2.2.2))
  apply le_trans (Nat.add_le_add (lim _ _) (lim _ _))
  omega

theorem once {P : Bool → Prop} {a : ℝ} (ha : 0 ≤ a)
    (exclusive : P true → P false → False) : (∑ d, gate (P d) a) ≤ a := by
  rw [Fintype.sum_bool]
  by_cases h : P true
  · rw [gate_on h,gate_off (exclusive h),add_zero]
  · rw [gate_off h,zero_add]
    exact gate_le _ ha

theorem split_load (m : Wallet z k μ) (T : I) :
    (∑ d, load z k μ T d) ≤ 64*(width k:ℝ) + ∑ d, crossing z k μ T d := by
  have unit (S : I) (p : Kind) :
      (∑ d, gate (eligible z k T d S p) (μ S p)) ≤
        gate (side z k T S) (μ S p) +
        ∑ d, gate (g.Cross d S T ∧ eligible z k T d S p) (μ S p) := by
    by_cases yes : side z k T S
    · rw [gate_on yes]
      apply le_add_of_le_of_nonneg _ (sum_nonneg fun _ _ => gate_nonneg _ (m.pos S p))
      apply once (m.pos S p)
      exact fun h e => h.1.only e.1.1
    · rw [gate_off yes,zero_add]
      rcases (m.pos S p).eq_or_lt with e|pos
      · simp [← e]
      refine sum_le_sum fun d _ => gate_implies (m.pos S p) fun h => ⟨⟨?_,h⟩,le_rfl⟩
      exact (side_or_cross h.1).resolve_left
        (fun a => yes ⟨m.live S p pos,close h.2.1,a⟩)
  have step (S) :
      (∑ d, ∑ p, gate (eligible z k T d S p) (μ S p)) ≤
      gate (side z k T S) 1 + ∑ d, ∑ p, gate (g.Cross d S T ∧ eligible z k T d S p) (μ S p) := by
    rw [sum_comm]
    apply le_trans (sum_le_sum (s := univ) fun p _ => unit S p)
    rw [sum_add_distrib,← gate_sum,sum_comm (s := (univ : Finset Kind))]
    exact add_le_add_left (gate_implies zero_le_one (fun h => ⟨h,m.unit _⟩)) _
  have total := sum_le_sum (s := univ) fun S _ => step S
  rw [sum_add_distrib,sum_gate,mul_one,sum_comm] at total
  unfold load crossing
  apply total.trans
  apply add_le_add
  · exact_mod_cast side_bound z k T
  · rw [sum_comm]

def relay (z : Stops l) (k : ℕ) (T : I) (d : Bool) (R : I) :=
  z.idx R ≤ k ∧ g.Cross d R T ∧ ahead d (width k) (l.val R) (l.val T)

theorem base_charge (m : Wallet z k μ) (T : I) :
    (∑ S, ∑ d, gate (g.Cross d S T ∧ eligible z k T d S none) (μ S none)) ≤
      64*(width k:ℝ) := by
  have step (S : I) :
      (∑ d, gate (g.Cross d S T ∧ eligible z k T d S none) (μ S none)) ≤
        gate (0 < k ∧ z.BaseCross k T S) 1 := by
    rw [Fintype.sum_bool]
    have no : ¬(g.Cross false S T ∧ eligible z k T false S none) := by
      rintro ⟨c,e⟩
      have h : true = false := cross_sign c e
      contradiction
    rw [gate_off no, add_zero]
    rcases (m.pos S none).eq_or_lt with eq|pos
    · rw [← eq,gate_zero]
      exact gate_nonneg _ zero_le_one
    apply gate_implies zero_le_one
    intro h
    have lim : μ S none ≤ 1 :=
      (single_le_sum (f := μ S) (fun p _ => m.pos S p) (mem_univ none)).trans (m.unit S)
    have h' : l.val S < l.val T ∧ l.val T < l.val S + width k := h.2.2.1
    have kp : 0 < k := by
      by_contra! le
      have eq : k = 0 := by omega
      rw [eq,w0] at h';omega
    exact ⟨⟨kp,m.base S pos,h.1,h'.1,h'.2,h.2.2.2 rfl kp rfl⟩,lim⟩
  apply le_trans (sum_le_sum (s := univ) fun S _ => step S)
  by_cases e : 0 < k
  · simp only [e,true_and]
    rw [sum_gate,mul_one]
    exact_mod_cast z.base_limit T k e
  · simp [gate,e]

theorem split_cross (m : Wallet z k μ) (T : I) :
    (∑ d, crossing z k μ T d) ≤ 64*(width k:ℝ) +
      ∑ d, ∑ S, gate (relay z k T d S) (μ S (some d)) := by
  have step (d : Bool) (S : I) :
      (∑ p, gate (g.Cross d S T ∧ eligible z k T d S p) (μ S p)) ≤
        gate (g.Cross d S T ∧ eligible z k T d S none) (μ S none) +
        gate (relay z k T d S) (μ S (some d)) := by
    rw [Fintype.sum_option]
    apply add_le_add_right
    rw [sum_eq_single d]
    · rcases (m.pos S (some d)).eq_or_lt with eq|pos
      · rw [← eq,gate_zero,gate_zero]
      apply gate_implies (m.pos S (some d))
      exact fun h => ⟨⟨m.live _ _ pos,h.1,h.2.2.1⟩,le_rfl⟩
    · intro i _ ne
      exact gate_off (fun h => ne (cross_sign (p := some i) (d := d) h.1 h.2)) _
    · simp
  unfold crossing
  apply le_trans (sum_le_sum (s := univ) fun d _ =>
    sum_le_sum (s := univ) fun S _ => step d S)
  simp only [sum_add_distrib]
  apply add_le_add_left
  rw [sum_comm]
  exact base_charge m T

end
end EpsNets3D.Transversals.W
