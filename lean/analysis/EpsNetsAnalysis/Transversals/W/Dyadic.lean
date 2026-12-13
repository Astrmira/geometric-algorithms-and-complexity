module

public import EpsNetsAnalysis.Transversals.Thinning

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

/-- 尺度从小到大编号，算法按编号递减运行。 -/
def width (k : ℕ) := 2^k

theorem wp (k : ℕ) : 0 < width k := pow_pos (by decide) _

theorem w0 : width 0 = 1 := rfl

theorem w1 (k : ℕ) : width (k+1) = 2*width k := pow_succ' _ _

theorem w2 (k : ℕ) : width (k+2) = 4*width k := by rw [w1,w1];omega

theorem w3 (k : ℕ) : width (k+3) = 8*width k := by rw [w1,w2];omega

theorem wm {i j : ℕ} (h : i ≤ j) : width i ≤ width j :=
  Nat.pow_le_pow_right (by decide : 0 < 2) h

theorem wg (j : ℕ) : j < width j := Nat.lt_two_pow_self

def start (k n : ℕ) := width k * (n / width k)

theorem aligned (k n : ℕ) : width k ∣ start k n := dvd_mul_right _ _

theorem bounds (k n : ℕ) : start k n ≤ n ∧ n < start k n + width k := by
  unfold start
  constructor
  · rw [mul_comm];exact Nat.div_mul_le_self _ _
  · simpa only [mul_add,mul_one] using Nat.lt_mul_div_succ n (wp k)

theorem gap {w a b : ℕ} (ha : w ∣ a) (hb : w ∣ b) (lt : a < b) : a+w ≤ b := by
  obtain ⟨j,rfl⟩ := ha
  obtain ⟨k,rfl⟩ := hb
  simpa only [Nat.mul_succ] using
    Nat.mul_le_mul_left w (Nat.succ_le_of_lt (lt_of_mul_lt_mul_left lt (Nat.zero_le w)))

theorem same_cell {k n a : ℕ} (div : width k ∣ a) (l : a ≤ n) (u : n < a+width k) :
    start k n = a := by
  have h := bounds k n
  have d := aligned k n
  rcases lt_trichotomy a (start k n) with e|e|e
  · have := gap div d e; omega
  · exact e.symm
  · have := gap d div e; omega

/-- 任一长度不超过胞宽的区间只需两个相邻格。 -/
theorem two_cells {k n a : ℕ} (l : a ≤ n) (u : n < a+width k) :
    start k n = start k a ∨ start k n = start k a + width k := by
  have h := bounds k a
  by_cases e : n < start k a + width k
  · exact Or.inl (same_cell (aligned k a) (h.1.trans l) e)
  · exact Or.inr (same_cell (dvd_add (aligned k a) (dvd_refl _)) (by omega) (by omega))

theorem cell_bounds {k n a : ℕ} (e : start k n = a) : a ≤ n ∧ n < a + width k :=
  e ▸ bounds k n

theorem nested_cell {k n m : ℕ} (e : start k n = start k m) :
    start (k+1) n = start (k+1) m := by
  have h (u : ℕ) : start (k+1) u = start (k+1) (start k u) := by
    have a := bounds k u
    have b := bounds (k+1) u
    have d : width k ∣ start (k+1) u :=
      (Nat.pow_dvd_pow 2 (Nat.le_succ k)).trans (aligned _ _)
    symm
    apply same_cell (aligned (k+1) u) _ (a.1.trans_lt b.2)
    by_contra! lt
    have := gap (aligned k u) d lt
    omega
  rw [h n,h m,e]

/-- 等价地采用沿二叉搜索路径通过的所有左端点测试。 -/
def Feasible (d : ℕ → ℕ) (n : ℕ) :=
  ∀ k a : ℕ, width k ∣ a → a ≤ n → n < a + width k → a ≤ d a

theorem feasible_zero (d) : Feasible d 0 := fun _ _ _ h _ => h.trans (Nat.zero_le _)

theorem Feasible.self {d n} (h : Feasible d n) : n ≤ d n :=
  h 0 n (one_dvd _) le_rfl (by rw [w0];omega)

theorem Feasible.step {d e : ℕ → ℕ} {n} (h : Feasible d n)
    (sub : ∀ a, d a ≤ e a) (more : n < e (n+1)) : Feasible e (n+1) := by
  intro k a div l u
  by_cases b : a = n+1
  · subst a; exact more
  · exact (h k a div (by omega) (by omega)).trans (sub _)

/-- 若同格过密，则连下下格的起点也可行。 -/
theorem Feasible.jump {d e : ℕ → ℕ} {n k} (h : Feasible d n)
    (sub : ∀ a, d a ≤ e a)
    (more : ∀ b, start k n + width k ≤ b → start k n + 2*width k ≤ e b) :
    Feasible e (start k n + 2*width k) := by
  intro j b div l u
  by_cases high : start k n + width k ≤ b
  · exact l.trans (more _ high)
  have bound := bounds k n
  have kj : k ≤ j := by
    by_contra! hj
    have := wm hj.le
    omega
  have db := (Nat.pow_dvd_pow 2 kj).trans div
  have bn : b ≤ n := by
    by_contra! lt
    have := gap (aligned k n) db (bound.1.trans_lt lt)
    omega
  exact (h j b div bn (by omega)).trans (sub _)

end
end EpsNets3D.Transversals.W
