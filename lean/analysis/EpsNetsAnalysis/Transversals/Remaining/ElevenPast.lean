module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSigns

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

-- 二进制掩码的数值序等于反向索引元组的字典序。核验相邻三元组间的空隙。
def noThree (A : ℕ) : ℕ → Bool
  | 0 => true
  | d+1 => noThree A d && !(weight (A+d) 11 == 3)

theorem noThree_ex {d : ℕ} (h : noThree A d = true) (lo : A ≤ i)
    (hi : i < A+d) (t : weight i 11 = 3) : False := by
  induction d with
  | zero => omega
  | succ d ih =>
    rw [noThree,Bool.and_eq_true] at h
    by_cases e : i = A+d
    · subst i;simp [t] at h
    exact ih h.1 (by omega)

theorem Board.past_self (q : Board m W n) (j A : ℕ)
    (hj : j < 11) (wt : weight A 11 = 3) (h : q.F (Nat.lor (bit j) A)) : q.past j A := by
  unfold F at h
  rw [sel_put _ hj] at h
  exact ⟨A,le_rfl,wt,h⟩

theorem Board.initial_past (q : Board m W n) (j A : ℕ)
    (hj : j < 11) (h : noThree 0 A = true) (t : q.past j A) :
    q.F (Nat.lor (bit j) A) := by
  obtain ⟨B,b,w,u⟩ := t
  have eq : B = A := by
    by_contra e
    exact noThree_ex h (Nat.zero_le B) (by omega) w
  unfold F
  rwa [sel_put _ hj,← eq]

theorem Board.past_advance (q : Board m W n) (j A B : ℕ)
    (u : A ≤ B) (t : q.past j A) : q.past j B := by
  obtain ⟨D,d,w,e⟩ := t
  exact ⟨D,d.trans u,w,e⟩

theorem Board.past_previous (q : Board m W n) (j A B : ℕ)
    (hj : j < 11) (h : noThree (A+1) (B-(A+1)) = true) (p : q.past j B)
    (bad : ¬ q.F (Nat.lor (bit j) B)) : q.past j A := by
  obtain ⟨D,d,w,e⟩ := p
  have ne : D ≠ B := by
    rintro rfl; apply bad; unfold F;rwa [sel_put _ hj]
  refine ⟨D,?_,w,e⟩
  by_contra! l
  exact noThree_ex h l (by omega) w

theorem Board.past_other (q : Board m W n) (j k A : ℕ)
    (lo : m+2 ≤ j) (lt : j < k) (hk : k < 11) (ha : A < bit j)
    (wt : weight A 11 = 3) (f : q.F (Nat.lor (bit k) A)) : q.past j A := by
  apply (q.greedy j lo (lt.trans hk)).2 A ha wt (q.f k)
  · intro t
    obtain ⟨i,h,e⟩ := mem_image.mp t
    have l := mem_range.mp h
    have r := q.uniq i k (by omega) hk e
    omega
  rwa [← sel_put q.f hk]

theorem Board.past_last (q : Board m W n) (j A : ℕ)
    (lo : m+2 ≤ j) (hj : j < 11) (h : noThree (A+1) (bit j-(A+1)) = true) : q.past j A := by
  obtain ⟨B,b,D,d,w,e⟩ := (q.greedy j lo hj).1
  refine ⟨D,?_,w,e⟩
  by_contra! l
  exact noThree_ex h l (by omega) w

theorem Board.ring_face (q : Board m W n) (i j : ℕ)
    (hi : i < m) (hj : j < m) (h : Near m i j) :
    q.F (M4 0 1 (i+2) (j+2)) := by
  have w := q.wheel
  unfold Start at w
  have u := w.upper
  unfold F
  rw [q.s4 (by decide) (by decide) (by omega) (by omega)]
  exact w.facet q.hull hi hj h

theorem Board.ring_sign (q : Board m W n) (i j k : ℕ)
    (ij : i < j) (jk : j < k) (km : k < m) :
    0 < q.D 0 1 (i+2) (j+2) (k+2) := by
  have w := q.wheel
  unfold Start at w
  exact w.orient i j k ij jk km

end
end EpsNets3D.Transversals.Eleven
