module

public import EpsNetsAnalysis.Transversals.Lattice.Composition

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

/-- 一位对应一列。外部位图只含通向其他活跃源而又不属于指定端口的列。 -/
structure Chart where
  width : ℕ
  base : ℕ
  rows : List ℕ
  outside : ℕ
  ports : List ℕ
  off : List ℕ
  on : List ℕ
  dual : List (ℕ × List ℕ)

namespace Chart

/-- 同一个列编号可在若干行中出现，用两个位图累计一次、两次的占用。 -/
def tally (D : Chart) (i : ℕ) : ℕ → ℕ → List ℕ → Bool
  | u, v, [] => (v &&& D.outside == 0) &&
      D.ports.all (fun j => j == i || (!(u.testBit j) && !(v.testBit j)))
  | u, v, r :: rs => (v &&& r == 0) &&
      D.tally i (u ||| r) (v ||| (u &&& r)) rs

def dualTest (D : Chart) (i : ℕ) (ids : List ℕ) : Bool :=
  (ids.length == 2 * D.base) && ids.all (fun k => decide (k < D.rows.length)) &&
    D.tally i 0 0 (ids.map fun k => D.rows[k]?.getD 0)

def primalTest (D : Chart) (cost : ℕ) (inside active : List ℕ) : Bool :=
  (inside.length == cost) &&
    inside.all (fun j => decide (j < D.width) && decide (j ∉ D.ports) && !(D.outside.testBit j)) &&
    D.rows.all (fun r => (inside ++ active).any (fun j => r.testBit j))

def check (D : Chart) : Bool :=
  D.ports.all (fun i => decide (i < D.width) &&
    D.dual.any (fun p => p.1 == i && D.dualTest i p.2)) &&
  D.primalTest D.base D.off [] && D.primalTest (D.base - 1) D.on D.ports

def load (rows : List ℕ) (j : ℕ) : ℕ :=
  (rows.map fun r => (r.testBit j).toNat).sum

/-- 非端口列的价格以半条边为单位。 -/
def price (D : Chart) (j : ℕ) : ℕ :=
  if j ∈ D.ports then 0 else if D.outside.testBit j then 1 else 2

private theorem no_both {a b : ℕ} (h : a &&& b = 0) (j : ℕ) :
    (a.testBit j && b.testBit j) = false := by
  rw [← Nat.testBit_and, h]
  simp

private theorem add_bit (u v r : Bool) (h : (v && r) = false) :
    u.toNat + v.toNat + r.toNat =
      (u || r).toNat + (v || (u && r)).toNat := by
  cases u <;> cases v <;> cases r <;> simp_all

theorem tally_sound (D : Chart) (i u v : ℕ) (rows : List ℕ)
    (h : D.tally i u v rows = true) (j : ℕ) :
    (u.testBit j).toNat + (v.testBit j).toNat + load rows j ≤
      D.price j + if j = i then 2 else 0 := by
  induction rows generalizing u v with
  | nil =>
    simp only [tally, Bool.and_eq_true, beq_iff_eq, List.all_eq_true] at h
    simp only [load, List.map_nil, List.sum_nil, Nat.add_zero, price]
    split_ifs with h1 h2 h3 h4
    · cases u.testBit j <;> cases v.testBit j <;> decide
    · have q := h.2 j h1
      simp [h2] at q
      simp [q]
    all_goals
      have q := no_both h.1 j
      cases hu : u.testBit j <;> cases hv : v.testBit j <;> simp_all
  | cons r rs ih =>
    simp only [tally, Bool.and_eq_true, beq_iff_eq] at h
    have e := ih _ _ h.2
    rw [Nat.testBit_or, Nat.testBit_or, Nat.testBit_and,
      ← add_bit _ _ _ (no_both h.1 j)] at e
    simpa only [load, List.map_cons, List.sum_cons, Nat.add_assoc] using e

theorem dual_witness {D : Chart} (h : D.check = true) {i : ℕ} (hi : i ∈ D.ports) :
    i < D.width ∧ ∃ w : List ℕ, w.length = 2 * D.base ∧ (∀ r ∈ w, r ∈ D.rows) ∧
      ∀ j, load w j ≤ D.price j + if j = i then 2 else 0 := by
  simp only [check, Bool.and_eq_true] at h
  have q := List.all_eq_true.mp h.1.1 i hi
  simp only [Bool.and_eq_true, decide_eq_true_eq, List.any_eq_true, beq_iff_eq] at q
  obtain ⟨lt, ⟨j, ids⟩, _, eq, test⟩ := q
  change j = i at eq
  subst j
  simp only [dualTest, Bool.and_eq_true, beq_iff_eq, List.all_eq_true,
    decide_eq_true_eq] at test
  refine ⟨lt, ids.map (fun k => D.rows[k]?.getD 0), ?_, ?_, ?_⟩
  · simpa using test.1.1
  · intro r hr
    obtain ⟨k, hk, rfl⟩ := List.mem_map.mp hr
    rw [List.getElem?_eq_getElem (test.1.2 k hk)]
    exact List.getElem_mem _
  · intro j
    simpa using D.tally_sound i _ _ _ test.2 j

theorem primal_witness {D : Chart} (h : D.check = true) (active : Finset ℕ) :
    ∃ inside : List ℕ,
      inside.length = D.base - (if ∀ j ∈ D.ports, j ∈ active then 1 else 0) ∧
      (∀ j ∈ inside, j < D.width ∧ j ∉ D.ports ∧ D.outside.testBit j = false) ∧
      ∀ r ∈ D.rows, ∃ j, (j ∈ inside ∨ j ∈ active) ∧ r.testBit j = true := by
  simp only [check, Bool.and_eq_true] at h
  obtain ⟨⟨_, ho⟩, hn⟩ := h
  simp only [primalTest, Bool.and_eq_true, List.all_eq_true, List.any_eq_true,
    decide_eq_true_eq, beq_iff_eq, Bool.not_eq_true',
    List.mem_append, List.append_nil] at ho hn
  split_ifs with he
  · refine ⟨D.on, hn.1.1, ?_, ?_⟩
    · intro j hj
      exact ⟨(hn.1.2 j hj).1.1, (hn.1.2 j hj).1.2, (hn.1.2 j hj).2⟩
    · intro r hr
      obtain ⟨j, hj, hit⟩ := hn.2 r hr
      exact ⟨j, hj.imp_right (he j), hit⟩
  · refine ⟨D.off, ho.1.1, ?_, ?_⟩
    · intro j hj
      exact ⟨(ho.1.2 j hj).1.1, (ho.1.2 j hj).1.2, (ho.1.2 j hj).2⟩
    · intro r hr
      obtain ⟨j, hj, hit⟩ := ho.2 r hr
      exact ⟨j, Or.inl hj, hit⟩


/-- 实权允许任意分数解。行的位图可省略其尾部的零列。 -/
def covers (D : Chart) (x : ℕ → ℝ) : Prop :=
  ∀ r ∈ D.rows, 1 ≤ ∑ j ∈ range D.width, (↑(r.testBit j).toNat : ℝ) * x j

def charge (D : Chart) (x : ℕ → ℝ) : ℝ :=
  (∑ j ∈ range D.width, (D.price j : ℝ) * x j) / 2

private theorem count_rows (D : Chart) (x : ℕ → ℝ) (h : D.covers x)
    (w : List ℕ) (hw : ∀ r ∈ w, r ∈ D.rows) :
    (w.length : ℝ) ≤ ∑ j ∈ range D.width, (load w j : ℝ) * x j := by
  induction w with
  | nil => simp [load]
  | cons r w ih =>
    have a := h r (hw r (by simp))
    have b := ih (fun t ht => hw t (by simp [ht]))
    simp only [load, List.map_cons, List.sum_cons, Nat.cast_add, add_mul,
      sum_add_distrib, List.length_cons, Nat.cast_one]
    rw [add_comm (w.length : ℝ)]
    exact add_le_add a b

/-- 每个端口对应一份对偶证书。相加后，端口费用与分摊费用至少达到基线。 -/
theorem lower {D : Chart} (cert : D.check = true) (x : ℕ → ℝ)
    (pos : ∀ j, 0 ≤ x j) (h : D.covers x) {i : ℕ} (hi : i ∈ D.ports) :
    (D.base : ℝ) ≤ D.charge x + x i := by
  obtain ⟨lt, w, len, rows, caps⟩ := dual_witness cert hi
  have low := count_rows D x h w rows
  have bound : (∑ j ∈ range D.width, (load w j : ℝ) * x j) ≤
      ∑ j ∈ range D.width, ((D.price j : ℝ) * x j + (if j = i then 2 * x j else 0)) := by
    refine sum_le_sum fun j _ => ?_
    have q := caps j
    by_cases eq : j = i
    · simp only [ite_eq_left eq] at q ⊢
      rw [← add_mul]
      exact mul_le_mul_of_nonneg_right (by exact_mod_cast q) (pos _)
    · simp only [ite_eq_right eq, add_zero] at q ⊢
      exact mul_le_mul_of_nonneg_right (by exact_mod_cast q) (pos _)
  rw [sum_add_distrib, sum_ite_eq' _ i, ite_eq_left (mem_range.mpr lt)] at bound
  rw [len, Nat.cast_mul, Nat.cast_ofNat] at low
  unfold charge
  linarith

end Chart

end
end EpsNets3D.Transversals.Lattice
