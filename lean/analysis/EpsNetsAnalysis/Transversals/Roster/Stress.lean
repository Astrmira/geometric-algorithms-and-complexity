module

public import EpsNetsAnalysis.Transversals.Roster.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open Finset FiniteBallTables

/-- 一组仿射测试只列出需要用到的标号与站点对。整数向量直接以带符号的权重存放。 -/
structure Chart (n m : ℕ) where
  query : Fin m → Fin 7 × Fin 7
  base : Fin m
  trial : Fin n → Fin m
  loc : Fin n → Fin 21
  w : Fin n → ℤ
  D : ℤ
  dual : Fin m → Fin 3 → Fin n → ℤ

def xyz {α : Type} (x : α × α × α) : Fin 3 → α :=
  ![x.1,x.2.1,x.2.2]

def zsum {n : ℕ} (f : Fin n → ℤ) : ℤ := (List.ofFn f).sum

theorem zsum_eq {n : ℕ} (f : Fin n → ℤ) :
    (zsum f : ℝ) = ∑ i, (f i : ℝ) := by
  unfold zsum
  rw [List.sum_ofFn]
  push_cast
  rfl

namespace Chart

variable {n m : ℕ} (c : Chart n m)

def balance (v : Fin n → ℤ) (target : Fin m → Fin 3 → ℤ) : Prop :=
  (∀ u, zsum (fun i => if c.loc i = u then v i else 0) = 0) ∧
  (∀ q, zsum (fun i => if c.trial i = q then v i else 0) = 0) ∧
  ∀ q k, zsum (fun i =>
    if c.trial i = q then v i * xyz (site (c.loc i)) k else 0) = target q k

instance (v : Fin n → ℤ) (t : Fin m → Fin 3 → ℤ) : Decidable (c.balance v t) := by
  unfold balance
  infer_instance

def slot (q : Fin m) (k : Fin 3) (r : Fin m) (l : Fin 3) : ℤ :=
  if l = k then (if r = q then c.D else 0) - (if r = c.base then c.D else 0) else 0

def load (i j : Fin n) : ℤ :=
  |c.w i| * zsum (fun k => |c.dual (c.trial i) k j|)

def prices : Prop :=
  (0 < c.D) ∧ (∃ i, 0 < c.w i) ∧
  (∀ i, if hit (c.query (c.trial i)).1 (c.query (c.trial i)).2 (c.loc i)
    then 0 < c.w i else c.w i < 0) ∧
  ∀ j, 1021 * zsum (fun i => c.load i j) ≤ 10 * c.D * |c.w j|

instance : Decidable c.prices := by unfold prices; infer_instance

def checked : Prop := c.prices ∧ c.balance c.w (fun _ _ => 0) ∧
  ∀ q k, c.balance (c.dual q k) (c.slot q k)

instance : Decidable c.checked := by unfold checked; infer_instance

def raw (p : Fin 21 → Fin 3 → ℝ) (a : Fin m → Fin 3 → ℝ)
    (b : Fin m → ℝ) (h : Fin 21 → ℝ) (i : Fin n) : ℝ :=
  b (c.trial i) - h (c.loc i) + ∑ k, a (c.trial i) k * p (c.loc i) k

def ground (u : Fin 21) (k : Fin 3) : ℝ := ((xyz (site u) k : ℤ) : ℝ)

theorem contraction {α : Type} [Fintype α] [DecidableEq α] (u : Fin n → α)
    (v : Fin n → ℤ) (f : α → ℝ) (t : α → ℤ)
    (h : ∀ a, zsum (fun i => if u i = a then v i else 0) = t a) :
    (∑ i, (v i : ℝ) * f (u i)) = ∑ a, (t a : ℝ) * f a := by
  simp_rw [← h, zsum_eq, sum_mul]
  rw [sum_comm (s:=univ (α:=α))]
  simp

theorem evaluate (a : Fin m → Fin 3 → ℝ) (b : Fin m → ℝ) (h : Fin 21 → ℝ)
    {v : Fin n → ℤ} {t : Fin m → Fin 3 → ℤ}
    (e : c.balance v t) :
    (∑ i, (v i : ℝ) * c.raw ground a b h i) =
      ∑ k, ∑ q, (t q k : ℝ) * a q k := by
  obtain ⟨es,et,ep⟩ := e
  have sb := contraction c.trial v b (fun _ => 0) et
  have sh := contraction c.loc v h (fun _ => 0) es
  simp only [Int.cast_zero, zero_mul, sum_const_zero] at sb sh
  simp only [raw, mul_add, mul_sub, mul_sum, sum_add_distrib, sum_sub_distrib,
    sb,sh, sub_zero, zero_add]
  rw [sum_comm]
  apply sum_congr rfl
  intro k _
  rw [← contraction c.trial (fun i => v i * xyz (site (c.loc i)) k)
    (fun q => a q k) (fun q => t q k) (fun q => ep q k)]
  exact sum_congr rfl fun i _ => by unfold ground; push_cast; ring

theorem extract (a : Fin m → Fin 3 → ℝ) (b : Fin m → ℝ) (h : Fin 21 → ℝ)
    (ok : c.checked) (q : Fin m) (k : Fin 3) :
    (c.D : ℝ) * (a q k - a c.base k) =
      ∑ i, (c.dual q k i : ℝ) * c.raw ground a b h i := by
  rw [c.evaluate a b h (ok.2.2 q k)]
  simp [slot, sub_mul, sum_sub_distrib, mul_sub, ite_mul]

end Chart

end
end EpsNets3D.Transversals.Roster
