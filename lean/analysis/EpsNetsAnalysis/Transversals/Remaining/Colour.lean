module

public import Mathlib.Data.Finset.Card
public import Mathlib.Data.Finset.Filter
public import Mathlib.Data.Nat.Basic

@[expose] public section
namespace EpsNets3D.Transversals.CliqueMask
open Finset

-- 一个顶点可以是矩形编号。允许自环，但染色时也必须验证无自环。
def bit (x : ℕ) := 1 <<< x
def adj (G : List ℕ) (x : ℕ) := G[x]?.getD 0
def remove (v mask : ℕ) := v ^^^ (v &&& mask)
def setMask : List ℕ → ℕ
  | [] => 0
  | i :: r => bit i ||| setMask r

theorem bit_spec (i j : ℕ) :
    (bit i).testBit j = true ↔ i = j := by
  rw [bit,Nat.shiftLeft_eq,Nat.one_mul,Nat.testBit_two_pow,decide_eq_true_eq]

theorem mem_spec (ids : List ℕ) (i : ℕ) :
    (setMask ids).testBit i = true ↔ i ∈ ids := by
  induction ids with
  | nil => simp [setMask]
  | cons x xs ih =>
    rw [setMask,Nat.testBit_or,Bool.or_eq_true,bit_spec,ih,List.mem_cons,eq_comm (a:=x)]

theorem retained {v m i : ℕ} (h : v.testBit i = true) (n : m.testBit i ≠ true) :
    (remove v m).testBit i = true := by
  rw [remove,Nat.testBit_xor,Nat.testBit_and,h,Bool.eq_false_iff.mpr n]
  rfl

def independent (G : List ℕ) (ids : List ℕ) :=
  ids.all (fun i => (adj G i &&& setMask ids) == 0)

theorem separate {G ids : List ℕ} (h : independent G ids = true) {i j : ℕ}
    (mi : (setMask ids).testBit i = true) (mj : (setMask ids).testBit j = true)
    (e : (adj G i).testBit j = true) : False := by
  have eq : adj G i &&& setMask ids = 0 :=
    eq_of_beq (List.all_eq_true.mp h i ((mem_spec ids i).mp mi))
  have f := congrArg (fun a : ℕ => a.testBit j) eq
  simp only [Nat.testBit_and,e,mj,Nat.zero_testBit] at f
  contradiction

inductive Proof where
  | stop
  | color (ids : List ℕ) (rest : Proof)
  | split (i : ℕ) (yes no : Proof)

def accepts (G : List ℕ) : Proof → ℕ → ℕ → Bool
  | .stop, v, _ => v == 0
  | .color ids rest, v, k =>
      decide (0 < k) && independent G ids &&
        accepts G rest (remove v (setMask ids)) (k-1)
  | .split i yes no, v, k =>
      decide (0 < k) && accepts G yes (v &&& adj G i) (k-1) &&
        accepts G no (remove v (bit i)) k

variable {α : Type} {G : List ℕ} {f : α → ℕ}
def Realizes (G : List ℕ) (f : α → ℕ) (P : Finset α) :=
  ∀ p ∈ P, ∀ q ∈ P, p ≠ q → (adj G (f p)).testBit (f q) = true

theorem shrink {P Q : Finset α} (r : Realizes G f P) (h : Q ⊆ P) : Realizes G f Q :=
  fun p a q b ne => r p (h a) q (h b) ne

def Eligible (f : α → ℕ) (P : Finset α) (v : ℕ) :=
  ∀ p ∈ P, v.testBit (f p) = true

theorem bound {P : Finset α} {k v : ℕ} (r : Realizes G f P)
    (e : Eligible f P v) (t : Proof) (h : accepts G t v k = true) : P.card ≤ k := by
  classical
  induction t generalizing P v k with
  | stop =>
    rw [accepts,beq_iff_eq] at h
    subst v
    have z : P = ∅ := by
      apply eq_empty_iff_forall_notMem.mpr
      intro p m
      have := e p m
      rw [Nat.zero_testBit] at this
      contradiction
    simp [z]
  | color ids rest ih =>
    rw [accepts,Bool.and_eq_true,Bool.and_eq_true,decide_eq_true_eq] at h
    let good (p : α) := (setMask ids).testBit (f p) = true
    have l : (P.filter good).card ≤ 1 := by
      apply card_le_one.mpr
      intro p mp q mq
      obtain ⟨a,b⟩ := mem_filter.mp mp
      obtain ⟨c,d⟩ := mem_filter.mp mq
      by_contra ne
      exact separate h.1.2 b d (r _ a _ c ne)
    have s : P.filter (fun p => ¬good p) ⊆ P := filter_subset ..
    have b := ih (shrink r s)
      (fun p m => retained (e p (s m)) (mem_filter.mp m).2) h.2
    have a := card_filter_add_card_filter_not (s:=P) good
    omega
  | split i yes no iy ino =>
    rw [accepts,Bool.and_eq_true,Bool.and_eq_true,decide_eq_true_eq] at h
    by_cases p : ∃ x ∈ P, f x = i
    · obtain ⟨x,m,rfl⟩ := p
      have b := iy (shrink r (erase_subset x P)) (by
        intro q mq
        obtain ⟨ne,l⟩ := mem_erase.mp mq
        rw [Nat.testBit_and,e q l,r x m q l ne.symm]
        rfl) h.1.2
      have c := card_erase_add_one m
      omega
    · apply ino r _ h.2
      intro q m
      apply retained (e q m)
      exact fun a => p ⟨q,m,((bit_spec _ _).mp a).symm⟩

end EpsNets3D.Transversals.CliqueMask
