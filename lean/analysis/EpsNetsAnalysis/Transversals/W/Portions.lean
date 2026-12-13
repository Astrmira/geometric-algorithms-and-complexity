module

public import EpsNetsAnalysis.Transversals.W.Base

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

def gate (p : Prop) (a : ℝ) : ℝ := if p then a else 0

theorem gate_on {p : Prop} (hp : p) (a : ℝ) : gate p a = a := ite_eq_left hp
theorem gate_off {p : Prop} (hp : ¬p) (a : ℝ) : gate p a = 0 := ite_eq_right hp

@[simp] theorem gate_zero (p : Prop) : gate p 0 = 0 := by simp [gate]
theorem gate_nonneg (p : Prop) {a} (h : 0 ≤ a) : 0 ≤ gate p a := by
  unfold gate;split <;> first | assumption | exact le_rfl
theorem gate_le (p : Prop) {a} (h : 0 ≤ a) : gate p a ≤ a := by
  unfold gate;split <;> first | assumption | exact le_rfl
theorem gate_implies {p q : Prop} {a b : ℝ} (hb : 0 ≤ b) (h : p → q ∧ a ≤ b) :
    gate p a ≤ gate q b := by
  by_cases e : p
  · rw [gate_on e,gate_on (h e).1]; exact (h e).2
  rw [gate_off e];exact gate_nonneg _ hb
theorem gate_sum {α : Type} (p : Prop) (s : Finset α) (f : α → ℝ) :
    gate p (∑ i ∈ s, f i) = ∑ i ∈ s, gate p (f i) := by
  by_cases h : p <;> simp [gate,h]
theorem gate_mul (p : Prop) (a b : ℝ) : gate p (a*b) = gate p a * b := by
  by_cases h : p <;> simp [gate,h]
theorem mul_gate (p : Prop) (a b : ℝ) : a * gate p b = gate p (a*b) := by
  by_cases h : p <;> simp [gate,h]
theorem gate_and (p q : Prop) (a : ℝ) : gate p (gate q a) = gate (p ∧ q) a := by
  by_cases h : p <;> simp [gate,h]
theorem sum_gate {α : Type} (s : Finset α) (p : α → Prop) [DecidablePred p] (a : ℝ) :
    (∑ i ∈ s, gate (p i) a) = ((s.filter p).card:ℝ) * a := by
  have e : (∑ i ∈ s, gate (p i) a) = ∑ _ ∈ s.filter p, a := by
    rw [sum_filter]
    apply sum_congr rfl
    intro i _
    by_cases h : p i <;> simp [gate,h]
  rw [e,sum_const,nsmul_eq_mul]

/-- 在同一尺度上只有移除份额和沿两个方向转移的份额。 -/
abbrev Kind := Option Bool

def sign (p : Kind) : Bool := p.getD true

abbrev Money (I : Type) := I → Kind → ℝ

def paid {I} (μ : Money I) (S : I) := ∑ p, μ S p

def ahead (e : Bool) (w a b : ℕ) :=
  if e then a < b ∧ b < a+w else b < a ∧ a < b+w

def band (e : Bool) (w a b : ℕ) :=
  if e then 16*a + 3*w ≤ 16*b ∧ 16*b ≤ 16*a + 9*w
    else 16*b + 3*w ≤ 16*a ∧ 16*a ≤ 16*b + 9*w

theorem band_ahead {e : Bool} {w a b : ℕ} (pos : 0 < w) (h : band e w a b) :
    ahead e w a b := by
  cases e <;> simp [ahead,band] at h ⊢ <;> omega

theorem far_stable {e : Bool} {k a b c : ℕ} (h : band e (width (k+3)) a b)
    (u : b < c + width k) (v : c < b + width k) : ahead e (width (k+3)) a c := by
  rw [w3] at h ⊢
  have := wp k
  cases e <;> simp [ahead,band] at h ⊢ <;> omega

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def unmarked (z : Stops l) (k : ℕ) (S T : I) (p : Kind) (d : Bool) :=
  p = none → 0 < k → d = true → ¬Has g.Y T (z.y S)

def eligible (z : Stops l) (k : ℕ) (T : I) (d : Bool) (S : I) (p : Kind) :=
  g.Over d S T ∧ ahead (sign p) (width k) (l.val S) (l.val T) ∧ unmarked z k S T p d

def inner (z : Stops l) (k : ℕ) (T : I) (d : Bool) (S : I) (p : Kind) :=
  g.Over d S T ∧ band (sign p) (width k) (l.val S) (l.val T) ∧ unmarked z k S T p d

def load (z : Stops l) (k : ℕ) (μ : Money I) (T : I) (d : Bool) :=
  ∑ S, ∑ p, gate (eligible z k T d S p) (μ S p)

def center (z : Stops l) (k : ℕ) (μ : Money I) (T : I) (d : Bool) :=
  ∑ S, ∑ p, gate (inner z k T d S p) (μ S p)

def crossing (z : Stops l) (k : ℕ) (μ : Money I) (T : I) (d : Bool) :=
  ∑ S, ∑ p, gate (g.Cross d S T ∧ eligible z k T d S p) (μ S p)

structure Wallet (z : Stops l) (k : ℕ) (μ : Money I) : Prop where
  pos : ∀ S p, 0 ≤ μ S p
  unit : ∀ S, paid μ S ≤ 1
  live : ∀ S p, 0 < μ S p → z.idx S ≤ k
  base : ∀ S, 0 < μ S none → z.idx S = k
  scale : ∀ S p, 0 < μ S p → 4*width k ≤ g.D

structure Budget (z : Stops l) (k : ℕ) (μ : Money I) : Prop where
  wallet : Wallet z k μ
  all : ∀ T, z.idx T ≤ k → (∑ d, load z k μ T d) ≤ 192*(width k:ℝ)
  cross : ∀ T, z.idx T ≤ k → (∑ d, crossing z k μ T d) ≤ 128*(width k:ℝ)

variable {k : ℕ} {μ : Money I} {S T : I} {d : Bool} {p : Kind}

theorem inner_eligible (h : inner z k T d S p) : eligible z k T d S p :=
  ⟨h.1,band_ahead (wp _) h.2.1,h.2.2⟩

theorem close (h : ahead (sign p) (width k) (l.val S) (l.val T)) :
    Stops.Close l k T S := by
  unfold Stops.Close
  unfold ahead at h
  split at h <;> omega

theorem load_pos (m : Wallet z k μ) (T d) : 0 ≤ load z k μ T d :=
  sum_nonneg fun S _ => sum_nonneg fun p _ => gate_nonneg _ (m.pos S p)

theorem center_pos (m : Wallet z k μ) (T d) : 0 ≤ center z k μ T d :=
  sum_nonneg fun S _ => sum_nonneg fun p _ => gate_nonneg _ (m.pos S p)

theorem center_le (m : Wallet z k μ) (T d) : center z k μ T d ≤ load z k μ T d :=
  sum_le_sum fun S _ => sum_le_sum fun p _ =>
    gate_implies (m.pos S p) fun h => ⟨inner_eligible h,le_rfl⟩

theorem cross_sign (c : g.Cross d S T) (h : eligible z k T d S p) : sign p = d := by
  have e := h.2.1
  unfold ahead at e
  cases d
  · have a := l.increasing c.rev
    cases eq : sign p <;> simp [eq] at e ⊢
    omega
  · have a := l.increasing c
    cases eq : sign p <;> simp [eq] at e ⊢
    omega

end
end EpsNets3D.Transversals.W
