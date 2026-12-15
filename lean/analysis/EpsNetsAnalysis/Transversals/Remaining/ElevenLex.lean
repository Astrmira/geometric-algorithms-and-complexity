module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenRename
public import EpsNetsAnalysis.Transversals.Remaining.ElevenDegrees

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

theorem Board.original (q : Board m W n) (k : ℕ) (h : W k < bit (m+2)) :
    wordAt q.v q.f m W k ↔ q.F (W k) := by
  have w := q.wheel
  unfold Start at w
  have u := w.upper
  unfold wordAt F sel
  rw [cut_pick h (show m+2 ≤ 11 by omega)]

theorem Board.transformed (q : Board m W n) (t k : ℕ) (p : t/4 < m) :
    wordAt q.v (q.f ∘ rename m t) m W k ↔ q.F (permBits m t (W k) (m+2)) := by
  have w := q.wheel
  unfold Start at w
  unfold wordAt F
  rw [perm_table q.f m t _ _ w.upper p le_rfl]

theorem Board.beginning (q : Board m W n) (t : ℕ) : q.same t 0 :=
  fun _ h => (Nat.not_lt_zero _ h).elim

theorem Board.skip (q : Board m W n) (t i j : ℕ) (p : t/4 < m)
    (h : skips m t W i (j-i) = true) (a : q.same t i) : q.same t j := by
  intro k hk
  by_cases l : k < i
  · exact a k l
  have st := no_change h (le_of_not_gt l) (by omega)
  simp only [stays,Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq] at st
  rw [q.original k st.1,q.transformed t k p,st.2]

-- 同一字典序约束对全部镜像、旋转和端点交换成立。
theorem Board.dominates (q : Board m W n) (t k : ℕ) (p : t/4 < m)
    (hn : k < n) (h : W k < bit (m+2)) (a : q.same t k)
    (bad : ¬q.F (W k)) (y : q.F (permBits m t (W k) (m+2))) : False := by
  obtain ⟨u,e⟩ := q.wheel.renamed t p
  apply bad
  exact (q.original k h).mp (rank_first (q.best _ u e) a hn
    ((q.transformed t k p).mpr y))

theorem Board.next_same (q : Board m W n) (t k : ℕ) (p : t/4 < m)
    (h : W k < bit (m+2)) (a : q.same t k) (b : Bool)
    (base : Truth b (q.F (W k))) (rot : Truth b (q.F (permBits m t (W k) (m+2)))) :
    q.same t (k+1) := by
  intro i hi
  rcases Nat.eq_or_lt_of_le (Nat.le_of_lt_succ hi) with rfl|l
  · rw [q.original _ h,q.transformed _ _ p]
    cases b <;> simp [Truth] at base rot <;> simp [base,rot]
  exact a i l

end
end EpsNets3D.Transversals.Eleven
